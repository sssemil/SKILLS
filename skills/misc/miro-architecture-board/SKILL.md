---
name: miro-architecture-board
description: Create or revise a Miro-style architecture whiteboard from code, a spec, or a design discussion. Use for "my usual Miro diagram", interactive standalone HTML system maps, service topology, data flows, and design boards with working notes. No Miro account or hosted board needed.
---

# Miro architecture board

Deliver a spatial map someone could use to reason about a system with a teammate. Start with the question the arrows should answer. A reader should be able to point at the machine that owns a file, trace a request, or explain what happens after a worker stops responding.

## Pick a reference before drawing

View the closest PNG below. Add a second only if the brief needs another pattern. Prefer the user's current examples. Borrow composition and notation only. Omit screenshot chrome, account details, popups, unrelated names and data.

| Question | Reference and layout |
|---|---|
| Which service calls what? | [Services](references/services.png) — one long request path, nearby stores and queues, schemas on the perimeter |
| What are we still figuring out? | [Workshop](references/workshop.png) — loose device sketch, grouped sticky notes for problems, options and concrete examples |
| Which parts do we operate? | [Stacks](references/stacks.png) — adjacent cloud and local frames with plain ownership sentences. Leave intentional empty space |
| How does assignment work? | [Scheduler](references/scheduler.png) — repeated regional rows, detail views of the state each participant sees, callouts for ranking rules |
| What runs inside the deployment? | [Deployment](references/deployment.png) — box the runtime, put operator steps and short responsibility lists beside it, questions above |
| What happens during failure? | [Failover](references/failover.png) — parallel service columns, shared dependencies above, dashed backup paths and labeled cross-region links |
| Where does a write land? | [Regional](references/regional.png) — clients below, regional networks in the middle, workers above, authoritative store at top, separate boot read |
| Who controls each key or action? | [Ownership](references/ownership.png) — thin lines divide trust domains. Name what crosses each line and who can authorize it |
| What changes a job’s state? | [Lifecycle](references/lifecycle.png) — records, workers and queues on the left, branching checks with explicit outcomes on the right |
| How does a message become a reply? | [Agents](references/agents.png) — fan inputs into a log, separate context from action, route the response back to the originating channel |

## Map the system

1. Read the relevant source or brief. Distinguish current behavior from proposals. Keep actual service names, event names and fields where they help someone locate code. Skip invented infrastructure, measurements, compliance promises and unconfirmed guarantees.
2. Sketch one real operation end to end. Identify actor, request, authority, work, durable change, response, and the most useful exception. Draw only the relevant pieces. Put verbs on wires ("append update", "restore on boot"). Label a branch with the condition that changes the outcome. Split read and write paths when semantics differ.
3. Lay out at fixed coordinates on one wide, pale gray square grid. Let the subject determine direction. Reserve wire corridors before placing notes. Align repeated peers, leave open space between clusters, and use an ellipsis for fleets. Group only where a boundary means something. A tiny subsystem can occupy a small fraction of the canvas.
4. Use small white boxes with thin charcoal outlines and centered names. Use upright cylinders for stores, horizontal cylinders for topics, clouds for networks, diamonds for decisions, slanted boxes for state changes. Use thin mostly orthogonal arrows with clear heads. Route long returns around the perimeter. Use dashes for a named secondary meaning. Label colored paths so meaning survives grayscale.
5. Keep the voice of a working session. Write "What if the laptop is asleep?" next to the route. Put constraints in a white speech bubble pointing to the affected step. Use yellow notes for questions, coral for blockers, lime for ideas and cyan for examples when useful. Put longer explanations in nearby plain text. Avoid filling every node with a paragraph, adding a hero or KPI strip, or making a scrolling grid of feature cards.

## Give the overview depth

For an end-to-end architecture request, use one journey to orient the reader, then draw the mechanisms that explain it. A single chain of labeled features leaves the hard questions unanswered. Pick the most revealing details from the source.

- Show a concrete runtime view. Draw the caller and host separately, with their actual components and local stores. Mark the return path. Show who authorizes a cross-boundary call.
- Add a linked or adjacent close-up where behavior changes. Examples include two writers converging on the same record, the state machine after a lost receipt, or how a replica catches up. Keep the same names in both views.
- Show how a decision is made. Include the input, check, success and failure paths. Preserve significant field names, retry keys and timeouts when verified. Explicitly label unresolved decisions.
- Use the map for structure and selection for deeper context. Provide jump-to-area controls on large maps. A selected component can reveal its contract, limits and source section. Keep the important story visible at fit without requiring clicks.
- For a narrow question, choose one detailed view. Avoid manufacturing subsystems to hit a node count.

## Build an offline HTML file

Choose [the detailed example](assets/detailed.html) for multi-part systems or [the compact example](assets/board.html) for a focused sketch. Copy it to the requested output path and edit the copy. Keep all CSS, JS and SVG inline. The file must open via file:// without an account, network, server, CDN, or host CSS. Preserve user-selected output formats.

- Replace the document title, board heading, frames, all example nodes and WIRES. Remove example-specific overrides and routes that no longer apply. Keep board dimensions consistent across #board, #wires-svg and BOARD_W / BOARD_H.
- In the detailed example, replace the frame, box, db, place and note calls. Replace the area selector options, extra camera destinations, explanations map and all edge calls together. The edge helper takes source ID, target ID, label, two port letters (l/r/t/b), color, optional waypoint builder, zero-based label segment and dashed flag. Use across(x) or along(y) for doglegs. Match frame IDs to selector values. Keep nodes, SVG endpoints and labels inside the canvas at fit.
- In the compact example, each .wb-item needs a unique id, tabindex and explicit left, top, width and height in px. Duplicate the nearest shape or draw a new inline SVG. Use escaped text. Keep frame titles outside wire lanes.
- In the compact example’s WIRES, link(from,to,label,color,direction,both,dashed,idSuffix) supports right, left, up and down. Use charcoal, teal, green, red or orange. For parallel reads and writes, copy the worker/storage customWire pair. Give each path a unique ID, offset both ports separately and recalculate the elbows from both boxes on drag. For angled or inset shapes, terminate on the visible stroke. Check the ready-postgres example. Put labels on clear segments. Use two arrowheads only if both directions are meaningful.
- For an internet or regional network, copy this shape into the compact board and position it in an open lane. Connect at side midpoints.

```html
<div class="wb-item svg-shape-wrap" id="network" tabindex="0" style="left:800px;top:850px;width:200px;height:120px">
  <svg viewBox="0 0 200 120" width="200" height="120">
    <path fill="white" stroke="#333" stroke-width="2" d="M1 60 Q1 33 31 31 Q45 6 72 14 Q100 -12 127 14 Q162 6 169 32 Q199 31 199 60 Q199 87 169 88 Q157 113 126 105 Q100 131 74 105 Q43 113 31 88 Q1 88 1 60Z"/>
    <text x="100" y="66" text-anchor="middle" font-size="18">Internet</text>
  </svg>
</div>
```

- Preserve background pan, cursor zoom, touch navigation, dragging with live wires, selection tracing, Fit and Reset. Maintain the spatial layout on phones. Fit shows the whole map and zoom makes detail readable. Reset restores the initial positions. Edits are session-only unless persistence was requested.

## Check before handing over

For a board derived from either template, run `python3 scripts/check_board.py /absolute/path/to/board.html` from this skill directory. This [smoke test](scripts/check_board.py) uses local Chromium and Python’s standard library. It exercises the controls with synthetic events and checks for external resource references. For a visual check, run `chromium --headless --window-size=1440,900 --screenshot=/tmp/board.png file:///absolute/path/to/board.html`. Use an isolated browser profile. Check actual network requests separately when scripts load resources dynamically.

Open locally. Inspect the complete board at fit and at readable zoom. Check arrowheads, ambiguous crossings, text bounds, detached labels, obscured notes, clipped controls and unused example content. Follow one normal path and one applicable failure path against the source. Exercise pan, zoom, trace, drag, Fit and Reset. Check small screens and network independence. Fix defects and recheck the changed area. Link the standalone HTML and show a preview when supported. Disclose assumptions or checks you could not perform.
