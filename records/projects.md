# Projects

Total items: 16

## Video Curation System

- Slug: video-curation-system
- Period: Jul 2025 - Present
- Affiliation: Korea University
- Group: Multimodal Reasoning & Document AI
- Role: I lead the Video Curation System project at Korea University. I study how to select evidence for video questions and when an agent should revisit an answer it remembers.
- Detail Page: projects/video-curation-system.html
- Per-item Markdown: projects/video-curation-system.md
- Source: `projects-data.js`

## Research Question
When does a later event change the answer to a question about a video?

## Approach
Imagine a package arriving at a loading dock. Someone later moves it to a shelf. The first clip answers “Where did the package arrive?” but can mislead someone asking “Where was it last seen?” We retrieve relevant clips from long videos and use their order to interpret what happened.

## Workflow
Ask a question about the video → Retrieve relevant clips → Interpret events in time order

## Related Publications
These papers on document QA inform how I think about evidence and memory in video.

publications/admit.html, publications/pilar.html

## Research Direction
I’m exploring how an agent can distinguish a past observation from the current state of a scene. In the longer term, I want to study how a robot can tell when it needs to look again.

## DocGraph Copilot

- Slug: docgraph-copilot
- Period: Jan 2025 - Present
- Affiliation: Korea University
- Group: Multimodal Reasoning & Document AI
- Role: I led the design and development of both chunking methods and was first author on MultiDocFusion and M3DocDep.
- Detail Page: projects/docgraph-copilot.html
- Per-item Markdown: projects/docgraph-copilot.md
- Source: `projects-data.js`

## Research Question
How can we recover the dependencies among text, tables, and figures in an industrial document?

## Approach
MultiDocFusion reconstructs a document’s section hierarchy from visual layout and text. With M3DocDep, we extended dependency parsing from words in a sentence to elements in a document. We use the resulting tree to group related material for retrieval, even across page boundaries.

## Architecture
publications/m3docdep.html

## Related Publications
publications/multidocfusion.html, publications/m3docdep.html

## Industrial Application
A manual may cover several models of the same machine. Returning the section heading alongside a procedure helps an engineer check whether it applies to the model at hand.

## Development of a Korean LLM & RAG Pipeline Specialized for the Science Domain

- Slug: korean-llm-rag-science-domain
- Period: Feb 2024 - Dec 2024
- Affiliation: Korea University
- Group: Multimodal Reasoning & Document AI
- Role: I led data preprocessing and the development of the document chunking method. I was co-first author on the StyleDFS paper.
- Detail Page: projects/korean-llm-rag-science-domain.html
- Per-item Markdown: projects/korean-llm-rag-science-domain.md
- Source: `projects-data.js`

## Research Question
How can engineers search Korean maintenance manuals without losing the context of a procedure?

## Approach
Our StyleDFS method uses the formatting of a document to identify headings, subsections, and lists. It groups passages with their parent headings before retrieval. An on-site language model then uses the retrieved passages to answer the engineer’s question.

## Architecture
publications/styledfs.html

## Related Publications
publications/styledfs.html

## Industrial Impact
The project led to two technology transfers. The system was designed for on-site use so that technical manuals could stay within the plant.

## Synerpeace Pilot — Industrial Document QA

- Slug: synerpeace-pilot
- Period: Jul 2023 - Jan 2024
- Affiliation: Korea University
- Group: Multimodal Reasoning & Document AI
- Role: I led the research and developed the model for the pilot with Samsung Fire & Marine Insurance.
- Detail Page: projects/synerpeace-pilot.html
- Per-item Markdown: projects/synerpeace-pilot.md
- Source: `projects-data.js`

## Research Question
How can staff find a rule in a long document and still see the conditions and exceptions that determine when it applies?

## Approach
We built an application that retrieves passages from industrial documents and uses a language model to answer staff questions. The pilot showed why retrieval needs to preserve the connections between a rule and its exceptions.

## Workflow
Staff question → Retrieve passages from industrial documents → Generate an answer from the passages

## Related Publications
The pilot informed my later work on how to divide documents for retrieval.

publications/multidocfusion.html, publications/m3docdep.html

## Industrial Impact
From July 2023 to January 2024, staff used our QA application to look up rules and exceptions in industrial documents. During this pilot, they spent an estimated 40% less time on manual document searches. The project also received an award and secured investment.

## Development of an LLM-Based Multilingual Medical Consultation Service (Synapse)

- Slug: multilingual-medical-synapse
- Period: Jun 2023 - Present
- Affiliation: Korea University
- Group: Multimodal Reasoning & Document AI
- Role: LLM-based AI chatbot development, admin page implementation.
- Tools: LangChain (AI), React (Frontend), Express (Backend), PostgreSQL (DB).
- Achievements: Selected for the KU-Grant Program's Excellent Technology Track.
- Detail Page: projects/multilingual-medical-synapse.html
- Per-item Markdown: projects/multilingual-medical-synapse.md
- Source: `projects-data.js`

## Description
Developed an LLM-based multilingual medical consultation chatbot and admin page.

## National Representative K-AI Research Team (National Foundation Model Project)

- Slug: national-representative-k-ai-research-team
- Period: Aug 2025 - Jan 2026
- Affiliation: Korea University (NC AI Consortium)
- Group: Foundation Models and Adaptation
- Role: I built the raw data processing pipeline, prepared data for training, and contributed to model evaluation.
- Detail Page: projects/national-representative-k-ai-research-team.html
- Per-item Markdown: projects/national-representative-k-ai-research-team.md
- Source: `projects-data.js`

## Research Question
How can we prepare multilingual data for a shared foundation model and evaluate its performance across languages?

## Approach
Korea University joined the NC AI Consortium for the National Foundation Model Project. University researchers worked with ETRI and industry partners on multilingual language models, from data preparation through post-training and evaluation.

## Workflow
Process multilingual source data → Prepare training inputs → Evaluate model outputs

## Ko-Gemma

- Slug: ko-gemma
- Period: Feb 2024 - Mar 2024
- Affiliation: Korea University
- Group: Foundation Models and Adaptation
- Role: Korean-focused adaptation and evaluation.
- Tools: Model adaptation and Korean benchmark analysis.
- Achievements: Korean-adapted Gemma contribution.
- Detail Page: projects/ko-gemma.html
- Per-item Markdown: projects/ko-gemma.md
- Source: `projects-data.js`

## Description
Contributed to the development of Ko-Gemma, a Korean Gemma variant improved with Korean-focused data and evaluation.

## KULLM

- Slug: kullm
- Period: Dec 2023 - Feb 2024
- Affiliation: Korea University
- Group: Foundation Models and Adaptation
- Role: Post-training and benchmarking.
- Tools: Instruction-following tuning and benchmark evaluation.
- Achievements: Academic Korean LLM contribution.
- Detail Page: projects/kullm.html
- Per-item Markdown: projects/kullm.md
- Source: `projects-data.js`

## Description
Contributed to KULLM, a Korean large language model initiative developed through Korea University.

## GPT-Based PLC Programming Assistant Technology POC Development (Hyundai Mobis)

- Slug: plc-assistant-hyundai-mobis
- Period: Sep 2023 - Feb 2024
- Affiliation: Korea University
- Group: Foundation Models and Adaptation
- Role: Development of a code auto-generation model based on Code Llama.
- Detail Page: projects/plc-assistant-hyundai-mobis.html
- Per-item Markdown: projects/plc-assistant-hyundai-mobis.md
- Source: `projects-data.js`

## Description
Established an LLM-based smart factory system for process automation in collaboration with Hyundai Mobis.

## Mi:deum K 1.0

- Slug: mideum-k-1-0
- Period: Dec 2021 - Dec 2022
- Affiliation: KT
- Group: Foundation Models and Adaptation
- Role: Model adaptation and evaluation.
- Tools: Korean-focused post-training and evaluation workflows.
- Achievements: Enterprise Korean LLM contribution.
- Detail Page: projects/mideum-k-1-0.html
- Per-item Markdown: projects/mideum-k-1-0.md
- Source: `projects-data.js`

## Description
Contributed to KT's Korean language model ecosystem for enterprise generative AI applications.

## Exobrain Division 1 - Development of the Intelligent Evolutionary WiseQA Platform Technology for Human Knowledge Augmentation Services (ETRI)

- Slug: exobrain-wiseqa-etri
- Period: Sep 2020 - Nov 2022
- Affiliation: Pusan National University (AI Lab)
- Group: Foundation Models and Adaptation
- Detail Page: projects/exobrain-wiseqa-etri.html
- Per-item Markdown: projects/exobrain-wiseqa-etri.md
- Source: `projects-data.js`

## Description
Developed a table-based question-answering system and a neural-symbolic model for Korean sentence analysis in collaboration with ETRI as part of the national Exobrain research project.

## Research and Development of Deep Learning-Based TTS Prosodic Boundary Prediction (KT)

- Slug: tts-prosodic-boundary-kt
- Period: Dec 2021 - Dec 2022
- Affiliation: Pusan National University (AI Lab)
- Group: Additional Projects
- Detail Page: projects/tts-prosodic-boundary-kt.html
- Per-item Markdown: projects/tts-prosodic-boundary-kt.md
- Source: `projects-data.js`

## Description
Developed a Korean sentence analysis system and a prosodic phrase boundary prediction system for KT AIX2L Research Institute to improve the quality of their TTS systems.

## Deep Learning-Based TTS Pronunciation Sequence Development (KT)

- Slug: tts-pronunciation-sequence-kt
- Period: Dec 2022 - Mar 2023
- Affiliation: Pusan National University (AI Lab)
- Group: Additional Projects
- Detail Page: projects/tts-pronunciation-sequence-kt.html
- Per-item Markdown: projects/tts-pronunciation-sequence-kt.md
- Source: `projects-data.js`

## Description
Developed a Korean phoneme sequence generation system for KT AIX2L Lab to improve the quality of their TTS systems.

## Development of a TTS System for Navigation Pronunciation Systems (Navice)

- Slug: tts-navigation-navice
- Period: Feb 2021 - Dec 2021
- Affiliation: Pusan National University (AI Lab)
- Group: Additional Projects
- Detail Page: projects/tts-navigation-navice.html
- Per-item Markdown: projects/tts-navigation-navice.md
- Source: `projects-data.js`

## Description
Developed a Korean phoneme-based TTS system for navigation in collaboration with Navice.

## Development of an AI-Based Online Judge Program for Software Coding Education

- Slug: ai-online-judge-coding-education
- Period: Apr 2020 - Sep 2020
- Affiliation: Pusan National University
- Group: Additional Projects
- Detail Page: projects/ai-online-judge-coding-education.html
- Per-item Markdown: projects/ai-online-judge-coding-education.md
- Source: `projects-data.js`

## Description
Developed an online judge program for AI-based software coding education in collaboration with NextStage and the Pusan National University Software Education Center.

## Establishment of an AI-Based Mineral Location Prediction System (KIGAM)

- Slug: mineral-location-kigam
- Period: Jun 2023 - Jan 2024
- Affiliation: Korea University
- Group: Additional Projects
- Role: Proposal planning and drafting, mineral resource data EDA (Exploratory Data Analysis), and feature engineering.
- Detail Page: projects/mineral-location-kigam.html
- Per-item Markdown: projects/mineral-location-kigam.md
- Source: `projects-data.js`

## Description
Established an AI-based mineral location prediction system in collaboration with the Korea Institute of Geoscience and Mineral Resources (KIGAM).
