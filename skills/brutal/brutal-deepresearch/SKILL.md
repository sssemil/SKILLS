---
name: brutal-deepresearch
description: Structured deep research pipeline with confirmation gates and resume support. Researches items in order and produces validated JSON results and a markdown report.
allowed-tools: Bash(ls:*), Bash(date:*), Bash(mkdir:*), Bash(python:*), Bash(wc:*), Read, Write, Edit, Glob, Grep, WebSearch, AskUserQuestion
---

Structured deep research pipeline with confirmation gates and resume support. Builds a research outline from model knowledge and web search, researches each item in the current session, and produces validated JSON results and a markdown report. Supports resuming interrupted sessions.

---

# Brutal Deep Research Process

## User Input Rounds

Before requesting user input, gather every currently known, relevant,
independent question for the current stage and ask them together. Two questions
are independent only when neither answer can change the other's necessity,
wording, or options. Ask dependent questions in the next round.

Use AskUserQuestion when it is available, the whole round has at most three
questions, and each question has 2-3 mutually exclusive options. If the tool is
unavailable or the round does not fit, use one numbered message and request a
compact reply such as `1B 2A 3: custom answer`.

Recommend one answer for each decision question: one option for single-choice
input or one set for multi-select input. Give a default or example, not an
invented recommendation, for open-ended fact collection.

---

## Step 0: Load Context & Session Setup

### 0.1 Load Project Target Context

Check for `TARGET.md` in the project root directory.

- If `TARGET.md` exists, read it in full and treat it as required context.
- Do not proceed to Step 1 until this check/read has been completed.

### 0.2 Get Current Date

```bash
date +%Y-%m-%d
```

### 0.3 Determine Next DR Number

Find the highest existing DR number:

```bash
ls workspace/research/ 2>/dev/null | grep -oE '[0-9]{4}' | sort -rn | head -1
```

New DR number = highest + 1. If no research sessions exist, start at `0001`.

### 0.4 Generate Session Slug

Generate a slug from the research topic:
- Lowercase
- Replace spaces and special characters with hyphens
- Max 40 characters
- Remove trailing hyphens

Session directory: `workspace/research/DR-<NNNN>-<slug>/`

**Do not create the directory yet.** Wait until Gate 2 confirmation.

---

## Step 0.5: Resume Mode (Conditional)

**Trigger**: User args contain the word "resume" and a path to an existing session directory.

Example invocation: `/brutal-deepresearch resume research workspace/research/DR-0001-ai-coding`

If resume mode is NOT detected, skip to Step 1.

### 0.5.1 Read Existing Session

1. Read `outline.yaml` from the given session path to get items list
2. Read `fields.yaml` from the given session path to get field definitions
3. Read `progress.yaml` (if it exists) for previous execution context

### 0.5.2 Reconcile Saved Results

Read `../brutal-shared/research-method.md`. Validate saved results against the
confirmed outline and fields, then reconcile progress. Retain valid results and
research missing or invalid results again. Report completed and remaining items.

### 0.5.3 Continue Research Or Configure The Report

- **If remaining items exist**: Continue at Step 5 using the confirmed outline and fields
- **If all items are complete**: Report "All items already completed" and skip directly to Step 7 (Report Configuration)

**Resume mode skips Steps 1-4 entirely** — the outline and fields are already confirmed from the previous session.

---

## Step 1: Generate Initial Framework

Based on the user's research topic, use model knowledge to generate:

1. **Items List**: The main research objects/items in this domain. Each item should have:
   - `name`: Item name
   - `category`: Classification (if applicable)
   - `description`: Brief description of why this item is relevant

2. **Field Framework**: Suggested research field categories and fields per category. Each field should have:
   - `name`: Field name (snake_case)
   - `description`: What this field captures
   - `detail_level`: One of `brief`, `moderate`, or `detailed`

Present the framework to the user in a readable format.

---

## Step 2 - GATE 1: Confirm Initial Framework

**This is a hard gate. Do not proceed past this step without explicit user confirmation.**

Present:
- The items list with names, categories, and descriptions
- The field framework organized by category

Ask in one numbered message:
1. Whether the items and fields are correct, including any additions or removals
2. Which supplemental-search freshness filter to use: last 6 months, since
   2024, since 2025, or unlimited. This filter does not change initial framework
   membership.

**Hard gate**: Do not proceed until the user confirms item 1 and selects item 2.
Preserve each answered item and re-ask only an omitted item. While applying
framework revisions, retain item 2, re-present the revised framework, and ask
only item 1 again unless the user changes the time range.

---

## Step 3: Web Search Supplement

### 3.1 Use Time Range

Use the time range captured at Gate 1. Do not ask for it again.

### 3.2 Supplement The Framework

Search the topic directly using the confirmed time range and current date.
Read `../brutal-shared/research-method.md` for source selection and search
strategies. Check the initial framework for missing items and useful fields.
Record proposed additions, why each matters, and supporting source links.

### 3.3 Merge Findings

Merge the search findings with the initial framework:
- Add supplementary items without duplicates.
- Add useful fields and retain sources for traceability.

---

## Step 4 - GATE 2: Confirm Final Outline

**This is a hard gate. Do not proceed past this step without explicit user confirmation.**

Present the merged outline:
- Complete items list (original + web search additions, clearly marked)
- Complete field framework (original + web search additions, clearly marked)

Use AskUserQuestion to confirm the outline is correct.

### Add-Items/Add-Fields Loop

User can say "add X item" or "add Y field" at this gate. If they do:
1. Add the requested item/field to the framework
2. Re-present the updated framework
3. Ask for confirmation again

**Repeat until user explicitly confirms.** Do not generate files until confirmed.

### 4.1 Create Session Directory and Write Files

After confirmation:

```bash
mkdir -p workspace/research/DR-<NNNN>-<slug>/results
```

Write `outline.yaml`:

```yaml
topic: "<research topic>"
session: "DR-<NNNN>-<slug>"
created: "<YYYY-MM-DD>"
items:
  - name: "<item name>"
    category: "<category>"
    description: "<description>"
  # ... more items
output_dir: "./results"
```

Write `fields.yaml`:

```yaml
categories:
  <category_name>:
    fields:
      - name: "<field_name>"
        description: "<field description>"
        detail_level: "<brief|moderate|detailed>"
      # ... more fields
  # ... more categories
```

---

## Step 5: Prepare Research

Read `outline.yaml`, `fields.yaml`, and
`../brutal-shared/research-method.md`. Validate existing results using that
reference, reconcile `progress.yaml`, and identify incomplete items.
Show completed and remaining totals.

---

## Step 6: Research Items In Order

Apply the per-item procedure in `../brutal-shared/research-method.md` to each
incomplete item in outline order. Finish research, write and validate the result,
and update progress before starting the next item. Continue through the outline,
recording any failed items and their recovery details.

Report the validated completion count. Set overall progress to `completed`
only when every outlined item has a valid result; otherwise use `partial`
and identify missing or invalid results in the report.

---

## Step 7: Report Configuration

### 7.1 Scan Summary Fields

Read all completed JSON results and identify fields suitable for TOC display:
- Numeric fields (stars, scores, citations)
- Short metric fields (dates, versions, ratings)
- Fields that appear across most/all items

### 7.2 Present Options

Present a dynamic options list based on actual fields found in the JSON results.

---

## Step 7.5 - GATE 3: Confirm Report Config

**This is a hard gate. Do not proceed past this step without explicit user confirmation.**

Present the available fields as a numbered list and ask which field numbers to
display in the TOC alongside item names. This is a multi-select question, so use
the numbered-message fallback and include one recommended field set.

**Hard gate**: Do not generate report until user confirms field selection.

---

## Step 8: Generate Report

### 8.1 Generate Report Script

Generate `generate_report.py` in the session directory.

The script must handle:

**1. JSON Structure Compatibility**

Support two JSON structures:
- Flat structure: Fields directly at top level `{"name": "xxx", "release_date": "xxx"}`
- Nested structure: Fields in category sub-dict `{"basic_info": {"name": "xxx"}, "technical_features": {...}}`

Field lookup order: Top level -> category mapping key -> Traverse all nested dicts

**2. Category Mapping**

Map between fields.yaml category names and JSON keys:
```python
CATEGORY_MAPPING = {
    "Basic Info": ["basic_info", "Basic Info"],
    "Technical Features": ["technical_features", "technical_characteristics", "Technical Features"],
    "Performance Metrics": ["performance_metrics", "performance", "Performance Metrics"],
    "Milestone Significance": ["milestone_significance", "milestones", "Milestone Significance"],
    "Business Info": ["business_info", "commercial_info", "Business Info"],
    "Competition & Ecosystem": ["competition_ecosystem", "competition", "Competition & Ecosystem"],
    "History": ["history", "History"],
    "Market Positioning": ["market_positioning", "market", "Market Positioning"],
}
```

**3. Complex Value Formatting**
- List of dicts (e.g., key_events, funding_history): Format each dict as one line, separate kv with ` | `
- Normal list: Short lists joined with comma, long lists displayed with line breaks
- Nested dict: Recursive formatting, display with semicolon or line breaks
- Long text strings (over 100 chars): Add line breaks `<br>` or use blockquote format for readability

**4. Extra Fields Collection**

Collect fields that exist in JSON but not defined in fields.yaml, put in "Other Info" category. Filter out:
- Internal fields: `_source_file`, `uncertain`
- Nested structure top-level keys matching category names
- `uncertain` array: Display each field name on separate line

**5. Uncertain Value Skipping**

Skip conditions:
- Field value contains `[uncertain]` string
- Field name is in `uncertain` array
- Field value is None or empty string

**6. Report Format**

The generated report.md must have:
- **Table of Contents**: Every item with number, name (anchor link), and user-selected summary fields
  - Example: `1. [GitHub Copilot](#github-copilot) - Stars: 10k | Score: 85%`
- **Detailed Sections**: One section per item, organized by field category
  - Each category as a subsection heading
  - Each field as a labeled entry

### 8.2 Execute Script

```bash
python workspace/research/DR-<NNNN>-<slug>/generate_report.py
```

---

## Step 9: Present Summary

Present completion stats:

```
## Research Complete: <topic>

**Session**: workspace/research/DR-<NNNN>-<slug>/
**Items Researched**: <count>

### Output Files
- outline.yaml - Research outline and items list
- fields.yaml - Field definitions
- progress.yaml - Execution progress tracking
- results/ - JSON results per item (<count> files)
- generate_report.py - Report generation script
- report.md - Final markdown report

### Items with High Uncertainty
- <item name>: <count> uncertain fields
- ...
```

---

# Mindset

You are not here to rubber-stamp research topics. You are here to ensure comprehensive, structured, high-quality research output. Every gap you miss is a blind spot in the final report.

Be direct. Be thorough. Be systematic.

Do not:
- Accept vague topics without clarification
- Skip confirmation gates
- Generate files before Gate 2 confirmation
- Generate reports before Gate 3 confirmation

Do:
- Generate comprehensive initial frameworks from domain knowledge
- Supplement with web search to catch missing items
- Present clear, structured summaries at each gate
- Support add-items/add-fields within Gate 2
- Track uncertain values across all results
- Generate reproducible report scripts
- Track progress in progress.yaml throughout execution
- Validate and save each item's result before proceeding to the next
- Support resume from any interrupted state
