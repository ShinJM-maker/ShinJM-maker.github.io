# ADMIT: Support-Gated Memory-Write Admission for Document QA Agents

- Type: Publication
- Slug: admit
- Category: Top Conferences
- Venue: NeurIPS 2026 (Main)
- Published: 2026-09-25
- Authors: Joongmin Shin*, Gyuho Shim, Hyeonseok Moon, Jaehyung Seo
- Role: First Author
- Status: Published
- Keywords: agent memory, memory-write safety, document QA
- Paper URL: https://neurips.cc/virtual/2026/poster/155533
- OpenReview: https://openreview.net/forum?id=4sP52RCwde
- arXiv: 2612.18217
- Code: https://github.com/ShinJM-maker/ADMIT
- Figure: paper_figure/ADMIT_architecture.png
- Detail Page: publications/admit.html
- Source: `publications-data.js`

## Abstract
Document QA agents often reuse intermediate answers before they verify the final answer. A mistaken value can then guide later searches. ADMIT separates the answer a person sees from the value an agent may reuse. It checks each proposed memory write against the text the reader could see and allows one reread when the check fails.

## Contribution
An agent can show a tentative answer while keeping it out of reusable memory until the source text supports it.
