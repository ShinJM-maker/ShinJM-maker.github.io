# ADMIT: Support-Gated Memory-Write Admission for Document QA Agents

- Type: Publication
- Slug: admit
- Category: Top Conferences
- Venue: NeurIPS 2026 (Main)
- Date: Sep 2026
- Authors: Joongmin Shin*, Gyuho Shim, Hyeonseok Moon, Jaehyung Seo
- Role: First Author
- Status: Accepted
- Keywords: agent memory, memory-write safety, document QA
- Paper URL: https://neurips.cc/virtual/2026/poster/155533
- OpenReview: https://openreview.net/forum?id=4sP52RCwde
- arXiv: 2612.18217
- Code: https://github.com/ShinJM-maker/ADMIT
- Detail Page: publications/admit.html
- Source: `publications-data.js`

## Abstract
ADMIT treats memory writes by document QA agents as an admission decision rather than a default side effect. Candidate memory entries are gated by whether they are supported by the document evidence the agent actually used, reducing unsupported or unsafe content that persists into later reasoning.

## Contribution
Support-gated admission control that decides what a document QA agent is allowed to commit to memory.
