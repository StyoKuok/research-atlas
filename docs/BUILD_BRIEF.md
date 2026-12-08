# Product brief and acceptance contract

This implementation follows the author's supplied Physical Intelligence Atlas brief (9 December 2026). The brief is a product specification; its illustrative scientific claims are checked against primary project/paper sources before use.

## Information architecture

One spatial knowledge graph, observed through six lenses:

1. **Overview**: a compact research argument and optional guided journey.
2. **Field**: paradigms → routes → mechanisms/papers → assumptions and tests.
3. **Lab**: selected, evidence-grounded AutoMan/Synergy history, recent directions and collaborator-led developments.
4. **Personal**: project → initial question → method → experiment/finding → next question.
5. **Agenda**: three connected aims, dependencies, controls, failure conditions and gated four-year milestones.
6. **Evidence**: searchable/filterable primary records and source-depth labels.

These are lenses onto the same node identities, relationships and saved coordinates. They are not six disconnected pages. A source link may open a primary paper; exploration otherwise remains within the graph.

## Visual and interaction contract

- Full-viewport continuous canvas; background pan, cursor-centered zoom, arbitrary node drag and moving edge endpoints.
- A readable main spine at entry; the full paper catalog is not dumped onto the opening scene.
- Local proximity magnification; one-hop highlighting; click-to-pin detail; draggable floating inspector.
- Double-click a cluster to expand it in place. Opening a route adjusts the camera; it does not navigate to a separate page.
- Directional edges expose semantic meaning, evidence category and source links.
- Guided paths explain why the question advances at each step. Paths are research arguments, not invented chronological or citation relationships.
- Search and filters locate papers, methods, projects and questions by topic, year, type, status and source depth.
- Three aims connect back to field, lab and personal evidence. Proposed experiments are not presented as completed results.
- Project experiments separate observed results from clearly labeled illustrative interactive examples.
- View, selected node, expanded branches and path can be shared by URL.

## Data model

`atlas.json` stores research nodes, sources, papers, topic routes, lab directions, aims, paths and typed edges. `journeys.json` curates the three question-led introductions. Rendering uses the same records in guided and free exploration. Node status and relationship provenance are separate from color/position.

Required research fields are populated only when supported. Missing full-method verification is labeled explicitly; bibliography-only records do not receive fabricated experimental settings.

## Page-level wireframe

```text
┌ research identity ─ lens controls ─ search / filters ─ proposal ┐
│                                                               │
│         one continuous, progressively disclosed graph          │
│         main spine → branches → local paper / method            │
│                                                               │
│  path caption                              floating inspector │
│  [previous / next]                         (movable / pinnable) │
│                                                               │
└ zoom / reset / export ─ research-path selector ─ minimap ──────┘
```

## Build order

1. Grounded graph/schema and source audit.
2. Continuous interaction prototype and visual QA.
3. Progressive disclosure, lenses, relationship provenance and guided paths.
4. Project experiment panels and evidence anchors.
5. Agenda aims, controls and roadmap.
6. Responsive/accessibility checks and public deployment.

The current implementation uses React, React Flow and Vite. The default entry introduces three questions before revealing representative papers. The free mode is a semantic relationship network rather than a rigid tree. Circular marks and open labels replace the earlier boxed-node prototypes. The source records remain independent of components.
