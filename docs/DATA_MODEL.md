# Data and interaction model

`data/atlas.json` is the portable source of truth. It contains:

- `nodes`: field routes, lab lines, project stages, agenda stages, authors and papers. `parent` records a catalog relationship; it does not constrain the live graph to a unique-parent tree. Four semantic roles distinguish field, laboratory, personal research and proposed work.
- `edges`: typed, directed relationships with a mandatory `why`. A directional relationship is distinct from verified `coauthor` membership.
- `papers`: primary URL, normalized authors, year, route, method, implication, reading scope, venue/status and optional source abstract/boundaries.
- `directions`: the established route, technical tension, proposed test, supporting papers and project/agenda targets.
- `paths`: curated scientific-question paths through a common graph.
- `aims` and `roadmap`: proposed methods, baselines, controls, evaluation, failure conditions and gated milestones.
- `sources`: linked primary references for project and non-paper nodes.
- `policy`: interpretation and source-depth rules displayed in the interface.

`data/references.bib` is a portable discovery catalog. Its generic `misc` records do not replace publisher-specific citation formatting. Follow the primary record for complete publication details and latest version.

## Product introduction

`data/journeys.json` defines three scientific questions with five layers each: question, field route, laboratory research, applicant evidence and future agenda. The opening shows only the central question and the three entry topics. A journey selects a small set of canonical graph identities; it does not create a second paper or project database. Curated guide edges are labeled as research synthesis.

## Network geometry and interaction

React Flow manages the freely draggable nodes, pointer-centered pan/zoom, minimap and moving edge endpoints. Research objects are circular marks with open text labels. Soft spatial anchors and deterministic spring/collision relaxation keep overlapping conceptual neighborhoods readable without making the relationships a rigid tree. Local user positions override layout suggestions.

Semantic expansion reveals connected objects and project details; gathering removes that expansion's disclosure while preserving objects exposed through another neighborhood. The graph permits cycles and multiple incoming/outgoing academic links. Selecting an edge exposes its explanation and a draggable curve-bend control. Dragging changes geometry, never the underlying research claim.

Search locates papers, authors, methods, projects or questions in the same network. The outline provides an alternative object browser. URLs preserve mode, journey/layer, selected note, expansion and scientific path where relevant. No analytics or visitor account is required.
