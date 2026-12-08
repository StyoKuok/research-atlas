# Data and interaction model

`data/atlas.json` is the portable source of truth. It contains:

- `nodes`: field routes, lab lines, project stages, agenda stages, authors and papers. `parent` encodes progressive disclosure; `lane` preserves the four-part argument.
- `edges`: typed, directed relationships with a mandatory `why`. A directional relationship is distinct from verified `coauthor` membership.
- `papers`: primary URL, normalized authors, year, route, method, implication, reading scope, venue/status and optional source abstract/boundaries.
- `directions`: the established route, technical tension, proposed test, supporting papers and project/agenda targets.
- `chapters`: curated reading paths through a common graph.
- `sources`: linked primary references for project and non-paper nodes.
- `policy`: interpretation and source-depth rules displayed in the interface.

`data/references.bib` is a portable discovery catalog. Its generic `misc` records do not replace publisher-specific citation formatting. Follow the primary record for complete publication details and latest version.

## Geometry

SVG nodes have an underlying structured layout. Hover transforms enlarge the card around its center while the graph neighborhood is highlighted. Pointer dragging changes node coordinates; Bézier edges recompute endpoints from the current positions. Selected edges expose a draggable bend handle. Pan and zoom transform the common viewport. Saved coordinates are scoped by view/chapter in local storage, so a personal arrangement does not overwrite the editorial structure for another visitor.

Source search and filters do not rewrite the graph. The accessible library and list view use the same records and inspector. Direct links identify the selected note and view.
