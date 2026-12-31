"""Smoke-test a trusted local whiteboard in an isolated Chromium profile."""
import argparse
import html
from pathlib import Path
import re
import subprocess
import tempfile

CHECK = """
const byId = id => document.getElementById(id);
function check(ok, message) { if (!ok) throw Error(message); }
function drag(el) {
  // Synthetic pointers have no OS capture.
  el.setPointerCapture = () => {};
  for (const [type,x] of [['pointerdown',30],['pointermove',72],['pointerup',72]]) {
    el.dispatchEvent(new PointerEvent(type, {
      isPrimary:true,clientX:x,clientY:40,bubbles:true
    }));
  }
}
try {
  const board = byId('board'), fit = board.style.transform;
  const rect = board.getBoundingClientRect();
  check(rect.left>=-1 && rect.top>=-1 && rect.right<=innerWidth+1 && rect.bottom<=innerHeight+1,'fit');
  const hud = document.querySelector('.miro-hud').getBoundingClientRect();
  check(hud.left>=0 && hud.right<=innerWidth+1 && hud.bottom<=innerHeight+1,'controls');
  const wires = [...document.querySelectorAll('.wire-path')];
  const ids = new Set();
  for (const wire of wires) {
    const {from,to,wireId} = wire.dataset;
    check(byId(from) && byId(to) && wireId && !ids.has(wireId),'bad wire '+wireId);
    check(wire.getTotalLength()>0 && getComputedStyle(wire).stroke!=='none','invisible '+wireId);
    ids.add(wireId);
  }
  for (const item of document.querySelectorAll('.wb-item')) {
    check(item.scrollWidth<=item.clientWidth+1 && item.scrollHeight<=item.clientHeight+1,'overflow '+item.id);
    check(item.offsetLeft>=0 && item.offsetTop>=0 &&
          item.offsetLeft+item.offsetWidth<=board.offsetWidth &&
          item.offsetTop+item.offsetHeight<=board.offsetHeight,'off board '+item.id);
  }
  const paths = () => [...document.querySelectorAll('.wire-path')].map(w=>w.getAttribute('d')).join('|');
  const original = paths();
  byId('btn-zoom-in').click();
  check(board.style.transform!==fit,'zoom');
  byId('btn-fit').click();
  check(board.style.transform===fit,'refit');
  const node=byId(wires[0].dataset.from);
  node.dispatchEvent(new KeyboardEvent('keydown',{key:'Enter',bubbles:true}));
  check(node.classList.contains('selected') && document.querySelector('.wire-path.highlighted'),'trace');
  drag(byId('viewport'));
  check(board.style.transform!==fit,'pan');
  drag(node);
  check(paths()!==original,'drag');
  byId('btn-reset').click();
  check(paths()===original && board.style.transform===fit && !document.querySelector('.wb-item.selected'),'reset');
  const menu=byId('jump');
  if(menu) for(const option of menu.options) {
    menu.value=option.value;
    menu.dispatchEvent(new Event('change'));
    check(!board.style.transform.includes('NaN'),'area '+option.value);
  }
  parent.document.title='PASS '+wires.length+' wires';
} catch (err) { parent.document.title='FAIL '+err.message; }
"""


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("board", type=Path)
    parser.add_argument("--browser", default="chromium")
    args = parser.parse_args()
    source = args.board.read_text(encoding="utf-8")
    if re.search(r"""(?:src|href)\s*=\s*['"](?!#|data:)|@import|url\(\s*['"]?https?:""", source, re.I):
        raise SystemExit("Review external references before running the local board")
    test = source.replace("</body>", "<script>" + CHECK + "</script></body>")
    failed = False
    with tempfile.TemporaryDirectory() as directory:
        page = Path(directory) / "test.html"
        for width, height in [(360, 800), (728, 510), (1440, 900)]:
            page.write_text(f'<title>waiting</title><iframe width="{width}" height="{height}" srcdoc="{html.escape(test)}"></iframe>', encoding="utf-8")
            result = subprocess.run([
                args.browser, "--headless", "--disable-gpu", "--disable-background-networking",
                "--user-data-dir=" + directory + "/profile", "--dump-dom", page.as_uri()
            ], capture_output=True, text=True, timeout=20, check=True)
            title = re.search(r"<title>(.*?)</title>", result.stdout)
            status = title[1] if title else "Missing test output"
            print(f"{width}×{height} {status}")
            failed |= not status.startswith("PASS ")
    raise SystemExit(int(failed))


if __name__ == "__main__":
    main()
