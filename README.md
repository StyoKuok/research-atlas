# Physical Intelligence Atlas

**[Explore the website](https://styokuok.github.io/research-atlas/)** · [Research policy](docs/RESEARCH_POLICY.md) · [Directional analyses](docs/DIRECTIONAL_ANALYSIS.md)

A source-grounded research agenda by **Zhenghe Guo**. The guiding question is how physical interaction experience becomes knowledge that supports a new action.

## Start with three questions

The opening contains four nodes, not the full research graph:

1. **Prediction → usable knowledge:** what makes a prediction useful for action?
2. **Contact → worthwhile evidence:** when does another interaction repay its cost?
3. **Adaptation → validated reuse:** what should persist after adaptation?

Each journey reveals five layers: **question → field route → lab research → applicant evidence → future agenda**. The same paper, project and question identities remain connected to the full network. Primary-paper details are written in English, with methods separated from applicant interpretation.

## Explore freely

The free network uses circular research marks and open labels, not text cards or a unique-parent tree. It contains **116 selected papers, 11 research routes, six collaborator directions and project-internal methods/findings**. Shared authorship, methodological relationships and proposed extensions have distinct meanings.

- Drag any node; connected curves follow. Pan empty space and zoom at the pointer.
- Hover enlarges the local mark and emphasizes its one-hop relationships.
- Use **+ / −** to explore or gather a node's semantic neighborhood. An object can appear in several related contexts without being duplicated.
- Click a node for a research note; click a line for its rationale and evidence provenance. A selected line has a draggable bend control.
- Search papers, authors, methods or questions; filter by topic, year and object status.
- Follow a curated research path or explore a laboratory/project neighborhood directly.
- Open interactive explanations of Visual Physical Systems, ObjectTwin, magnetic world-model interfaces, residual correction interfaces and sparse pressure conditioning. Constructed examples are explicitly labeled; they do not replace the primary experiment reports.
- Share a direct location or save the local view. Layout changes are stored in the browser; research relationships are not overwritten. No telemetry is collected.

## Research boundaries

The included proposal is the **8 December 2026 draft**. Literature and analysis incorporate additional records checked on **9 December 2026**. Proposed joint training is an applicant-authored research opportunity, not an agreed supervision arrangement.

Reading depths distinguish targeted primary-method reading, original abstracts and bibliographic-only records. The atlas does not claim every paper was read cover to cover. A curated directional connection is not an invented citation or a claim that one paper experimentally validated another.

## Run and build

Node.js 22.18+:

```sh
npm ci
npm run dev
npm run build
```

Open `http://127.0.0.1:5173/`. Production output is `dist/`. The site uses React 19, React Flow 13 and Vite. It is an independent application and repository. Its source, data, Vite cache and deployment are separate from other websites.

```sh
python tests/validate.py
```

Browser regression scripts are `tests/journey.cjs` and `tests/network.cjs`. They use Playwright via `PLAYWRIGHT_MODULE` or a normal local installation. Set `ATLAS_URL` to test a deployed build. They check entry disclosure, research layers, English paper notes, free-network drag/relationships, neighborhood expansion, paths, experiment feedback and mobile overflow. Generated screenshots are ignored by Git.

## Content and implementation

| File | Role |
| --- | --- |
| `data/atlas.json` | Papers, sources, semantic relationships, projects, methods, findings, aims and roadmap |
| `data/journeys.json` | Three editorial research journeys and five-layer arguments |
| `src/model.js` | Semantic neighborhood expansion and soft-anchor spring layout |
| `src/App.jsx` | Research nodes, relationships, inspector, introduction and experiments |
| `src/style.css` | Modern system-sans design and responsive spatial interface |
| `public/assets/research-proposal.pdf` | Linked research-proposal draft |
| `public/data/` | Downloadable research data and reference catalog |

## Credits

[Lumina Flow](https://github.com/0717lee/lumina-flow), [SEN Mind Map](https://github.com/sen-ltd/mind-map), [yFiles Mind Map](https://yfiles.dev/demos/showcase/mindmap/), [Kumu](https://kumu.io/markets/network-mapping), [Distill](https://distill.pub/) and [scroll-remote](https://github.com/shizaishiwo323/scroll-remote) informed interaction/design analysis. [Unslop](https://github.com/heydamir/unslop) by Damir Sokolovsky (CC BY 4.0) informed content-led visual review. The implementation is original; no code from the reference products is embedded.

Original website code is MIT licensed. Original research notes are CC BY 4.0; cite Zhenghe Guo and link to the atlas. Publications and source abstracts retain their respective rights. Inclusion does not imply endorsement.
