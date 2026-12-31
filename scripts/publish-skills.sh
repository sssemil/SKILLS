#!/usr/bin/env bash
set -euo pipefail

REPO_SLUG="${SKILLS_REPO:-sssemil/SKILLS}"
AGENT="${SKILLS_AGENT:-claude-code}"
MODE="dry-run"
INCLUDE_INDEXED=0
INCLUDE_DELETED=0

usage() {
  cat <<'EOF'
Usage: scripts/publish-skills.sh [options]

Audits our tracked skills under skills/ against origin/main and skills.sh,
and optionally triggers skills.sh indexing via a clean temporary install.

Options:
  --dry-run          Preview what would be published (default)
  --publish          Install target skills into a temp dir via `npx skills add`
                     (sends anonymous install telemetry to skills.sh), then clean up
  --include-indexed  Also include skills already listed on skills.sh
  --include-deleted  Also include skills still on origin/main that are deleted locally
  --repo <owner/rep> GitHub repo slug (default: sssemil/SKILLS)
  --agent <name>     Agent target for temp project install (default: claude-code)
  -h, --help         Show this help
EOF
}

while [[ $# -gt 0 ]]; do
  case "$1" in
    --dry-run) MODE="dry-run"; shift ;;
    --publish) MODE="publish"; shift ;;
    --include-indexed) INCLUDE_INDEXED=1; shift ;;
    --include-deleted) INCLUDE_DELETED=1; shift ;;
    --repo) REPO_SLUG="$2"; shift 2 ;;
    --agent) AGENT="$2"; shift 2 ;;
    -h|--help) usage; exit 0 ;;
    *) echo "Unknown option: $1" >&2; usage >&2; exit 2 ;;
  esac
done

REPO_ROOT="$(git rev-parse --show-toplevel)"
cd "$REPO_ROOT"

python3 - "$REPO_SLUG" "$MODE" "$INCLUDE_INDEXED" "$INCLUDE_DELETED" "$AGENT" <<'PY'
import json
import os
import re
import shlex
import shutil
import subprocess
import sys
import tempfile
import urllib.request
from pathlib import Path

repo_slug, mode, include_indexed, include_deleted, agent = sys.argv[1:6]
include_indexed = include_indexed == "1"
include_deleted = include_deleted == "1"
repo_source_lower = repo_slug.lower()


def extract_skill_name(text: str, fallback: str) -> str:
    m = re.match(r"^---\s*\n(.*?)\n---", text, re.S)
    if m:
        for line in m.group(1).splitlines():
            km = re.match(r"^\s*name\s*:\s*['\"]?([^'\"#]+?)['\"]?\s*$", line)
            if km:
                return km.group(1).strip()
    return fallback


def list_tree_skills(ref: str) -> dict[str, str]:
    """Return {skill_name: path} for non-shadowed skills under skills/ in git ref."""
    out = subprocess.check_output(
        ["git", "ls-tree", "-r", "--name-only", ref, "--", "skills"],
        text=True,
    )
    paths = sorted(p for p in out.splitlines() if p.endswith("/SKILL.md"))
    kept_dirs: list[str] = []
    skills: dict[str, str] = {}
    for p in paths:
        parent = str(Path(p).parent)
        # Skip nested skills shadowed by a shallower SKILL.md (matches skills CLI)
        if any(parent.startswith(d + "/") for d in kept_dirs):
            continue
        kept_dirs.append(parent)
        blob = subprocess.check_output(["git", "show", f"{ref}:{p}"], text=True)
        name = extract_skill_name(blob, Path(parent).name)
        skills[name] = p
    return skills


def list_worktree_skills() -> dict[str, str]:
    """Return {skill_name: path} for non-shadowed skills currently under ./skills/."""
    root = Path("skills")
    if not root.exists():
        return {}
    paths = sorted(str(p) for p in root.rglob("SKILL.md"))
    kept_dirs: list[str] = []
    skills: dict[str, str] = {}
    for p in paths:
        parent = str(Path(p).parent)
        if any(parent.startswith(d + "/") for d in kept_dirs):
            continue
        kept_dirs.append(parent)
        name = extract_skill_name(Path(p).read_text(encoding="utf-8"), Path(parent).name)
        skills[name] = p
    return skills


def fetch_indexed_skills() -> dict[str, int]:
    owner = repo_slug.split("/")[0]
    url = f"https://skills.sh/api/search?q={owner}"
    req = urllib.request.Request(url, headers={"User-Agent": "publish-skills-script/1.0"})
    with urllib.request.urlopen(req, timeout=15) as resp:
        data = json.loads(resp.read().decode("utf-8"))
    indexed: dict[str, int] = {}
    for item in data.get("skills", []):
        if str(item.get("source", "")).lower() == repo_source_lower:
            indexed[item["skillId"]] = int(item.get("installs", 0))
    return indexed


remote_skills = list_tree_skills("origin/main")
local_skills = list_worktree_skills()
indexed_skills = fetch_indexed_skills()

already_indexed = sorted(s for s in remote_skills if s in indexed_skills)
deleted_locally = sorted(s for s in remote_skills if s not in local_skills)
unpushed_locally = sorted(s for s in local_skills if s not in remote_skills)

targets: list[str] = []
for name in sorted(remote_skills):
    if not include_indexed and name in indexed_skills:
        continue
    if not include_deleted and name not in local_skills:
        continue
    targets.append(name)

print(f"Repo: {repo_slug} (scope: skills/ only)")
print(f"Mode: {mode}")
print()

print(f"Already visible on skills.sh ({len(already_indexed)}):")
for name in already_indexed:
    print(f"  - {name} ({indexed_skills[name]} installs)")
if not already_indexed:
    print("  (none)")
print()

print(f"Skipped — deleted locally but still on origin/main ({len(deleted_locally)}):")
for name in deleted_locally:
    print(f"  - {name} ({remote_skills[name]})")
if not deleted_locally:
    print("  (none)")
print()

print(f"Skipped — local only under skills/, push first to publish ({len(unpushed_locally)}):")
for name in unpushed_locally:
    print(f"  - {name} ({local_skills[name]})")
if not unpushed_locally:
    print("  (none)")
print()

print(f"Target skills to publish ({len(targets)}):")
for name in targets:
    print(f"  - {name} ({remote_skills[name]})")
if not targets:
    print("  (none)")
    sys.exit(0)
print()

cmd = [
    "npx", "--yes", "skills", "add", repo_slug,
    "--project",
    "--agent", agent,
    "-y",
    "--no-lockfile",
    "--no-gitignore",
    "--skill", *targets,
]

print("Command:")
print(" ", " ".join(shlex.quote(c) for c in cmd))

if mode == "dry-run":
    print("\nDry run complete. Re-run with --publish to execute in a temporary directory.")
    sys.exit(0)

if os.environ.get("DISABLE_TELEMETRY") or os.environ.get("DO_NOT_TRACK"):
    print(
        "\nWarning: DISABLE_TELEMETRY or DO_NOT_TRACK is set; "
        "skills.sh will not record installs unless those are unset.",
        file=sys.stderr,
    )

tmpdir = tempfile.mkdtemp(prefix="skills-publish-")
try:
    print(f"\nRunning in temporary directory: {tmpdir}")
    subprocess.run(cmd, cwd=tmpdir, check=True)
finally:
    shutil.rmtree(tmpdir, ignore_errors=True)
    print(f"Cleaned up temporary directory: {tmpdir}")
PY
