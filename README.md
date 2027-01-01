# VibeBIMAtlas

An open catalogue of 199 BIM, CAD and geometry tools for people and AI agents: agent access, MCP servers, formats, licences. 185 of 199 tools were compared with their sources; 14 could not be verified.

**Site:** https://atlas.vibebim.org/ · **Version:** 0.16.0 · **Date:** 2027-01-01

Measured results: [VibeBIMBench](https://bench.vibebim.org/)

## Files

| File | Content |
|---|---|
| [`registry/v0/all.json`](registry/v0/all.json) | 199 tools, 43 public projects and 58 sources of test models; `check.status` says which are checked |
| [`registry/v0/tools/<id>.json`](registry/v0/tools/) | one tool, stable id |
| [`registry/v0/mcp-servers.json`](registry/v0/mcp-servers.json) | MCP servers |
| [`registry/v0/all-tools.json`](registry/v0/all-tools.json) | 4,028 entries from public lists and this catalogue, mostly not checked |
| [`registry/v0/cad.json`](registry/v0/cad.json) | CAD tools and their functions |
| [`registry/v0/gis.json`](registry/v0/gis.json) | GIS tools and their functions |
| [`registry/v0/functions.json`](registry/v0/functions.json) | Checked tools and the 12 areas they cover |
| [`registry/v0/modelling.json`](registry/v0/modelling.json) | Modelling operations per tool, partly without a source |
| [`registry/v0/formats.json`](registry/v0/formats.json) | Who reads and writes which format |
| [`registry/v0/georeferencing.json`](registry/v0/georeferencing.json) | Georeferencing per tool, standards and pitfalls, partly without a source |
| [`registry/v0/exchange.json`](registry/v0/exchange.json) | connections between formats and tools, and what happens to a model on the way, with sources where found |
| [`registry/v0/network.json`](registry/v0/network.json) | which checked tools share a technology, vendor or format |
| [`registry/v0/organisations.json`](registry/v0/organisations.json), [`media.json`](registry/v0/media.json), [`skills.json`](registry/v0/skills.json), [`benchmarks.json`](registry/v0/benchmarks.json) | 44 organisations, 20 media, 59 agent skill packages, 98 related benchmarks, not checked one by one |
| [`registry/v0/timeline.json`](registry/v0/timeline.json) | the 185 checked tools by date of their latest version |
| [`data/*.csv`](data/) | the same as tables |
| [`llms.txt`](llms.txt) | entry point for AI agents |

## Missing or outdated?

[Report it](https://github.com/max-sternal/atlas.vibebim/issues/new/choose) with a link to the source, see [CONTRIBUTING.md](CONTRIBUTING.md). The files here are generated, so no pull requests against `registry/`, `data/` or the HTML pages.

## Licence

Data: [CC BY 4.0](LICENSE-DATA). Code: [MIT](LICENSE). Source lists and their licences: [NOTICE](NOTICE). Names and trademarks belong to their owners.

---

**Deutsch:** Offener Katalog von 199 Werkzeugen für BIM, CAD und Geometrie, für Menschen und KI-Agenten. Die Seite gibt es auf Deutsch und Englisch: https://atlas.vibebim.org/?lang=de. Fehlt ein Werkzeug oder ist eine Angabe veraltet? [Bitte melden](https://github.com/max-sternal/atlas.vibebim/issues/new/choose), mit Link zur Quelle.
