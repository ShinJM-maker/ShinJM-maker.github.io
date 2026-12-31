# Publications

Total items: 21

## ADMIT: Support-Gated Memory-Write Admission for Document QA Agents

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
- Per-item Markdown: publications/admit.md
- Source: `publications-data.js`

## Abstract
ADMIT treats memory writes by document QA agents as an admission decision rather than a default side effect. Candidate memory entries are gated by whether they are supported by the document evidence the agent actually used, reducing unsupported or unsafe content that persists into later reasoning.

## Contribution
Support-gated admission control that decides what a document QA agent is allowed to commit to memory.

## PILAR: A Page-Grounded Unified Evidence Representation via an Entity-Linked Assertion Graph for Open-Domain QA Agents over Multimodal Document Corpora

- Slug: pilar
- Category: Top Conferences
- Venue: EMNLP 2026 (Findings)
- Date: Aug 2026
- Authors: Joongmin Shin*, Gyuho Shim, Jung-Hun Lee, Jaehyung Seo
- Role: First Author
- Status: Accepted
- Keywords: evidence graphs, multimodal QA, entity linking
- Paper URL: https://aclanthology.org/2026.findings-emnlp.128/
- DOI: https://doi.org/10.18653/2026.findings-emnlp.128
- arXiv: 2609.32895
- Code: https://github.com/ShinJM-maker/PILAR
- Figure: paper_figure/PILAR_architecture.png
- Detail Page: publications/pilar.html
- Per-item Markdown: publications/pilar.md
- Source: `publications-data.js`

## Abstract
Open-domain question answering (ODQA) over multimodal document corpora requires linking evidence scattered across text, tables, and figures. Existing systems often store these sources separately or retrieve only coarse pages, which weakens global evidence linking. We present PILAR, a page-grounded unified evidence representation instantiated as an entity-linked assertion graph. PILAR maps sentence-, table-, and figure-derived facts into a common assertion space and uses the graph as a controlled linking layer over robust page retrieval. In a shared-reader evaluation with four agent frameworks, fourteen retrieval backends, and two benchmarks, PILAR achieves the best end-to-end EM/ANLS. Gains are largest on compositional, cross-document, and multimodal questions, with a single-shot improvement of +1.6 EM over flat retrieval, rising to +2.9 on compositional and +5.9 on 3-hop questions. Ablations show that current gains are driven mainly by the text-instantiated slice of the framework, while visual assertions help only after locality-aware filtering. We therefore position PILAR as a unified evidence representation for multimodal ODQA rather than a standalone visual-reasoning module.

## Contribution
Entity-linked assertion graphs unify text, tables, and figures into a single page-grounded evidence representation for open-domain multimodal QA agents.

## HiKEY: Hierarchical Multimodal Retrieval for Open-Domain Document Question Answering

- Slug: hikey
- Category: Top Conferences
- Venue: ACL 2026 (Main)
- Date: Mar 2026
- Authors: Joongmin Shin*, Gyuho Shim, Jeongbae Park, Jaehyung Seo, Heuiseok Lim
- Role: First Author
- Status: Accepted
- Keywords: hierarchical retrieval, multimodal QA, evidence assembly
- Paper URL: https://aclanthology.org/2026.acl-long.818/
- DOI: https://doi.org/10.18653/v1/2026.acl-long.818
- arXiv: 2605.29606
- Figure: paper_figure/HiKEY_architecture.png
- Detail Page: publications/hikey.html
- Per-item Markdown: publications/hikey.md
- Source: `publications-data.js`

## Abstract
Retrieval-augmented generation (RAG) for document-based open-domain question answering (ODQA) over large industrial corpora faces two core bottlenecks: routing to the correct document and combining scattered evidence. Flat text chunks and page-level images often fail to (i) identify the right document among thousands of candidates and (ii) connect multimodal evidence, such as tables and figures, within a fixed token budget. We propose HiKEY, a hierarchical tree-based multimodal retrieval framework that treats document hierarchy as a first-class retrieval signal. Rather than simply chunking text, HiKEY uses Document Hierarchical Parsing (DHP) to reconstruct a logical heterogeneous graph with explicit parent–child relations. At query time, HiKEY follows a hierarchical coarse-to-fine process: it first performs global routing with hierarchical indexes to prune the corpus, and then ranks sections with a multimodal fusion strategy that selects the most discriminative evidence. It finally builds a token-efficient evidence subgraph through hybrid structural–semantic packing. Experiments on ODQA benchmarks show that HiKEY outperforms page- and chunk-based baselines, improving retrieval recall by up to 12.9 points and end-to-end QA by up to 6.8 points.

## Contribution
Hierarchical retrieval for multimodal document QA with structured evidence assembly.

## M3DocDep: Multi-modal, Multi-page, Multi-document Dependency Chunking with Large Vision-Language Models

- Slug: m3docdep
- Category: Top Conferences
- Venue: CVPR 2026 (Main)
- Date: Feb 2026
- Authors: Joongmin Shin*, Jeongbae Park, Jaehyung Seo, Heuiseok Lim
- Role: First Author
- Status: Accepted
- Keywords: document structure, LVLM, chunking, retrieval
- Paper URL: https://openaccess.thecvf.com/content/CVPR2026/html/Shin_M3DocDep_Multi-modal_Multi-page_Multi-document_Dependency_Chunking_with_Large_Vision-Language_Models_CVPR_2026_paper.html
- arXiv: 2605.18774
- Figure: paper_figure/M3DocDep_architecture_preview.png
- Detail Page: publications/m3docdep.html
- Per-item Markdown: publications/m3docdep.md
- Source: `publications-data.js`

## Abstract
In long, multi-page industrial documents, retrieval-augmented generation (RAG) depends heavily on whether chunk boundaries follow the document’s true structure. Existing text-centric chunkers and generative hierarchy parsers often miss cross-page parent–child relations, figure/table–caption bindings, and boundary cues, which leads to fragmented or redundant chunks and degrades both retrieval and answer quality. We propose M3DocDep, an LVLM-based pipeline that first recovers block-level dependencies and then constructs chunks along the recovered document tree. The pipeline uses SharedDet as a common DP+OCR preprocessing layer, extracts multi-modal block embeddings with boundary-aware SoftROI pooling, scores candidate parent–child edges with a biaffine head, decodes a globally valid dependency tree with MST constraints, and builds tree-guided chunks annotated with section paths and page ranges. Under a shared-block evaluation protocol, M3DocDep improves STEDS by +28.5–39.6% on DHP benchmarks, retrieval nDCG by +1.1–15.3%, and QA ANLS by +4.5–15.3% on corpus-level RAG benchmarks. These results show that recovering document dependencies before chunking yields more coherent retrieval units for long, multi-page multi-modal documents.

## Contribution
LVLM-based dependency chunking that reconstructs cross-page structure for long-document retrieval and QA.

## MultiDocFusion: Hierarchical and Multimodal Chunking Pipeline for Enhanced RAG on Long Industrial Documents

- Slug: multidocfusion
- Category: Top Conferences
- Venue: EMNLP 2025 (Main)
- Date: Aug 2025
- Authors: Joongmin Shin*, Chanjun Park, Jeongbae Park, Jaehyung Seo, Heuiseok Lim
- Role: First Author
- Status: Published
- Keywords: hierarchical chunking, multimodal, RAG, industrial
- Paper URL: https://aclanthology.org/2025.emnlp-main.1062/
- DOI: https://doi.org/10.18653/v1/2025.emnlp-main.1062
- arXiv: 2604.12352
- Figure: paper_figure/MultiDocFusion_architecture.png
- Detail Page: publications/multidocfusion.html
- Per-item Markdown: publications/multidocfusion.md
- Source: `publications-data.js`

## Abstract
RAG-based QA has emerged as a powerful method for processing long industrial documents. However, conventional text chunking approaches often neglect the complex structures of long industrial documents, causing information loss and reduced answer quality. To address this, we introduce MultiDocFusion, a multimodal chunking pipeline that integrates: (i) detection of document regions using vision-based document parsing, (ii) text extraction from these regions via OCR, (iii) reconstruction of document structure into a hierarchical tree using large language model (LLM)-based document section hierarchical parsing (DSHP-LLM), and (iv) construction of hierarchical chunks through DFS-based Grouping. Extensive experiments across industrial benchmarks demonstrate that MultiDocFusion improves retrieval precision by 8–15% and ANLS QA scores by 2–3% compared to baselines, emphasizing the critical role of explicitly leveraging document hierarchy for multimodal document-based QA. These significant performance gains underscore the necessity of structure-aware chunking in enhancing the fidelity of RAG-based QA systems.

## Contribution
A hierarchical multimodal chunking pipeline that preserves layout and improves evidence composition in industrial RAG.

## Intelligent Predictive Maintenance RAG Framework for Power Plants: Enhancing QA with StyleDFS and Domain Specific Instruction Tuning

- Slug: styledfs
- Category: Top Conferences
- Venue: EMNLP 2024 (Industry Track)
- Date: Oct 2024
- Authors: Seongtae Hong*, Joongmin Shin*, Jaehyung Seo, Taemin Lee, Jeongbae Park, Cho Man Young, Byeongho Choi, Heuiseok Lim
- Role: Co-First Author
- Status: Accepted
- Keywords: domain RAG, industrial QA, technology transfer
- Paper URL: https://aclanthology.org/2024.emnlp-industry.61/
- DOI: https://doi.org/10.18653/v1/2024.emnlp-industry.61
- Figure: paper_figure/StyleDFS_architecture_preview.png
- Detail Page: publications/styledfs.html
- Per-item Markdown: publications/styledfs.md
- Source: `publications-data.js`

## Abstract
Process plants are complex large-scale industrial facilities that convert raw materials or intermediate products into final products, requiring continuous processes with high safety and efficiency standards. In particular, in nuclear process plants, Predictive Maintenance System (PMS) plays a critical role in predicting equipment anomalies and performing preventive maintenance. However, current PMS relies heavily on the experience of a few experts, leading to knowledge loss upon their retirement and difficulty in swift response. Existing off-premise Question-Answering (QA) systems based on Large Language Models (LLM) face issues such as data leakage and challenges in domain-specific tuning. To address these problems, this study proposes an on-premise intelligent PMS framework utilizing a new chunking method, StyleDFS, which effectively reflects the structural information of documents. Additionally, we demonstrate that Instruction tuning using relevant domain-specific data improves LLM performance even under limited data conditions.

## Contribution
Domain-specific RAG framework for scientific and industrial QA; led to two technology transfers.

## Evaluating the Practical Utility of Agentic Memory

- Slug: ur-iclr-agentic-memory-utility
- Category: Under Review
- Venue: ICLR 2027
- Authors: Anonymous (Under review)
- Role: First Author
- Status: Under Review
- Detail Page: publications/ur-iclr-agentic-memory-utility.html
- Per-item Markdown: publications/ur-iclr-agentic-memory-utility.md
- Source: `publications-data.js`

## Citation Grounding for Video Question Answering

- Slug: ur-iclr-video-citation
- Category: Under Review
- Venue: ICLR 2027
- Authors: Anonymous (Under review)
- Role: First Author
- Status: Under Review
- Detail Page: publications/ur-iclr-video-citation.html
- Per-item Markdown: publications/ur-iclr-video-citation.md
- Source: `publications-data.js`

## Evidence Auditing and Support-Sensitive Evaluation for Multimodal QA

- Slug: under-review-consumed-evidence-audit
- Category: Under Review
- Venue: TACL
- Authors: Anonymous (Under review)
- Role: First Author
- Status: Under Review
- Keywords: evidence auditing, multimodal QA, evaluation
- Detail Page: publications/under-review-consumed-evidence-audit.html
- Per-item Markdown: publications/under-review-consumed-evidence-audit.md
- Source: `publications-data.js`

## Abstract
Anonymous manuscript on consumed-evidence auditing for multimodal QA.

## Contribution
A matched-reader audit framework separates real evidence use from evaluation illusions in multimodal QA.

## Error Propagation Diagnostics for PDF-to-RAG Pipelines Across Representation Families

- Slug: under-review-error-propagation
- Category: Under Review
- Venue: IEEE TPAMI
- Authors: Anonymous (Under review)
- Role: First Author
- Status: Under Review
- Keywords: error propagation, PDF-to-RAG, diagnostics
- Detail Page: publications/under-review-error-propagation.html
- Per-item Markdown: publications/under-review-error-propagation.md
- Source: `publications-data.js`

## Abstract
Anonymous manuscript on error propagation and recoverability in PDF-to-RAG pipelines.

## Contribution
A matched-intervention diagnostic framework analyzing how upstream parsing uncertainty propagates across PDF-to-RAG representation families.

## Distance Based Korean WordNet (alias. KorLex) Embedding Model

- Slug: korlex-embeddings
- Category: Journals
- Venue: Applied Artificial Intelligence 38(1), Taylor & Francis
- Date: Sep 2024
- Authors: SeongReol Park*, Joongmin Shin, Sanghyun Cho, Hyuk-Chul Kwon, Jung-Hun Lee
- Role: Co-Author
- Status: Published
- Keywords: knowledge graph, embedding, Korean NLP
- Paper URL: https://www.tandfonline.com/doi/full/10.1080/08839514.2024.2398920
- Figure: paper_figure/Distance Based Korean WordNet(alias. KorLex) Embedding Model_architecture.png
- Detail Page: publications/korlex-embeddings.html
- Per-item Markdown: publications/korlex-embeddings.md
- Source: `publications-data.js`

## Abstract
This paper maps KorLex lexical knowledge into vector space to inject graph-aware semantics into representation learning. The approach improves lexical similarity behavior compared with purely distributional baselines.

## Contribution
Graph-aware lexical embedding model that injects structured knowledge into vector representations.

## Multi-Paragraph Machine Reading Comprehension with Hybrid Reader over Tables and Text

- Slug: hybrid-reader-tables-text
- Category: Journals
- Venue: Applied Artificial Intelligence 38(1), Taylor & Francis
- Date: Jun 2024
- Authors: Sanghyun Cho*, SeongReol Park, Hye-Lynn Kim, Jung-Hun Lee, Joongmin Shin, Hyuk-Chul Kwon
- Role: Co-Author
- Status: Published
- Keywords: table QA, reading comprehension, hybrid model
- Paper URL: https://www.tandfonline.com/doi/full/10.1080/08839514.2024.2367820
- Figure: paper_figure/Multi-Paragraph Machine Reading Comprehension_architecture.png
- Detail Page: publications/hybrid-reader-tables-text.html
- Per-item Markdown: publications/hybrid-reader-tables-text.md
- Source: `publications-data.js`

## Abstract
Research on a hybrid reader model capable of processing both text and tables, enabling effective handling of both types of data while maintaining the performance of existing pre-trained models.

## Contribution
Hybrid reader model that jointly processes text and tables for multi-paragraph machine reading comprehension.

## Search-Based Generation Techniques for Improving LLM Responses: A Comparative Study of Zero-shot and RAG on GPT-3.5 and GPT-4

- Slug: retrieval-generation-techniques-llms
- Category: Domestic Conferences & Theses
- Venue: KIICE 2023
- Date: Oct 2023
- Authors: Joongmin Shin*, SeongReol Park, Jung-Hun Lee
- Role: First Author
- Status: Published
- Keywords: RAG, LLM, comparative study
- Detail Page: publications/retrieval-generation-techniques-llms.html
- Per-item Markdown: publications/retrieval-generation-techniques-llms.md
- Source: `publications-data.js`

## Abstract
A comparative study on zero-shot versus retrieval-augmented generation setups for GPT-3.5 and GPT-4. The analysis outlines reliability and practical implementation benefits of evidence-grounded generation.

## Contribution
Comparative analysis of zero-shot vs. RAG for GPT models, demonstrating benefits of evidence-grounded generation.

## Comparative Analysis of Korean Quality in Large-Scale Language Models Based on Zero-Shot Learning

- Slug: comparative-korean-llm-quality
- Category: Domestic Conferences & Theses
- Venue: HCLT 2023
- Date: Oct 2023
- Authors: Yunah Huh, Aram So, Taemin Lee, Joongmin Shin, Heuiseok Lim
- Role: Co-Author
- Status: Published
- Keywords: Korean LLM, zero-shot, evaluation
- Detail Page: publications/comparative-korean-llm-quality.html
- Per-item Markdown: publications/comparative-korean-llm-quality.md
- Source: `publications-data.js`

## Abstract
Compared the performance of Korean-based LLMs and English-based LLMs on four KoBEST tasks to investigate whether language influences LLM performance. The results confirmed that adding prior knowledge about Korean affects LLM performance.

## Contribution
Investigated language-specific influences on LLM performance across Korean benchmarks.

## QA Pair Passage RAG-based LLM Korean Chatbot Service

- Slug: qa-pair-passage-rag
- Category: Domestic Conferences & Theses
- Venue: HCLT 2023
- Date: Oct 2023
- Authors: Joongmin Shin*, Jaewwok Lee, Kyungmin Kim, Heuiseok Lim
- Role: First Author
- Status: Published
- Keywords: RAG, chatbot, Korean NLP
- Detail Page: publications/qa-pair-passage-rag.html
- Per-item Markdown: publications/qa-pair-passage-rag.md
- Source: `publications-data.js`

## Abstract
This work introduces QA-pair passage construction for Korean retrieval-augmented chatbot systems. The method improves retrieval relevance and reduces hallucination in domain-specific conversational settings.

## Contribution
QA-pair passage construction method for Korean RAG chatbots, reducing hallucination in domain-specific settings.

## A Neural-Symbolic Model for Overcoming Deep Learning Limitations in Korean Dependency Parsing

- Slug: neural-symbolic-korean-dependency-parsing
- Category: Domestic Conferences & Theses
- Venue: Master's Thesis, Pusan National University
- Date: Feb 2023
- Authors: Joongmin Shin*, Hyuk-Chul Kwon
- Role: First Author
- Status: Published
- Keywords: dependency parsing, neural-symbolic, Korean NLP
- Detail Page: publications/neural-symbolic-korean-dependency-parsing.html
- Per-item Markdown: publications/neural-symbolic-korean-dependency-parsing.md
- Source: `publications-data.js`

## Abstract
Proposed and analyzed a novel neural-symbolic model that controls final probability values based on additional linguistic knowledge to overcome the limitations of overfitting and data scarcity issues arising from deep learning's dependence on datasets.

## Contribution
Neural-symbolic parser integrating linguistic constraints to overcome deep learning limitations in dependency parsing.

## EDT5: Proposed Embedding Model of T5 Encoder-Decoder Structure

- Slug: edt5-embeddings
- Category: Domestic Conferences & Theses
- Venue: KSC 2022
- Date: Dec 2022
- Authors: Joongmin Shin*, Jugyung Jung, Jung-Hun Lee, Sanghyun Cho, Minho Kim, Miyeon Kim, Hyuk-Chul Kwon
- Role: First Author
- Status: Published
- Keywords: T5, embedding, encoder-decoder
- Detail Page: publications/edt5-embeddings.html
- Per-item Markdown: publications/edt5-embeddings.md
- Source: `publications-data.js`

## Abstract
Analyzed the structure of T5 and proposed a model architecture that uses both the encoder and decoder for embedding, moving beyond the previous approach that only utilized the encoder for embedding and fine-tuning.

## Contribution
Proposed encoder-decoder embedding architecture for T5, improving upon encoder-only approaches.

## Evaluation of Generalization Performance in Korean Table Machine Reading Comprehension across Domain-Specific Datasets

- Slug: korean-table-mrc-generalization
- Category: Domestic Conferences & Theses
- Venue: KSC 2022
- Date: Dec 2022
- Authors: Hyelin Kim*, Sanghyun Cho, Joongmin Shin, Hyuk-Chul Kwon
- Role: Co-Author
- Status: Published
- Keywords: table QA, generalization, evaluation
- Detail Page: publications/korean-table-mrc-generalization.html
- Per-item Markdown: publications/korean-table-mrc-generalization.md
- Source: `publications-data.js`

## Abstract
Identified the limitations of existing tabular machine reading comprehension models in domain generalization through cross-validation, highlighting the importance of constructing tabular datasets across diverse domains.

## Contribution
Identified domain generalization limitations in tabular MRC models through cross-validation analysis.

## A Dependency Parsing Model with Reinforced Head-Dependent Constraint Rules: Combining Deep Learning and Linguistic Knowledge

- Slug: constraint-enhanced-dependency-parsing
- Category: Domestic Conferences & Theses
- Venue: HCLT 2022
- Date: Oct 2022
- Authors: Joongmin Shin*, Hyuk-Chul Kwon
- Role: First Author
- Status: Published
- Keywords: dependency parsing, linguistic constraints, neural-symbolic
- Detail Page: publications/constraint-enhanced-dependency-parsing.html
- Per-item Markdown: publications/constraint-enhanced-dependency-parsing.md
- Source: `publications-data.js`

## Abstract
Through data and error case analysis, expanded the neural symbolic model from two applied rules to 24, developing a state-of-the-art model.

## Contribution
Expanded neural-symbolic constraint rules from 2 to 24, achieving state-of-the-art dependency parsing.

## Rule-Augmented Neural Network-Based Dependency Parsing

- Slug: ann-dependency-parsing-rules
- Category: Domestic Conferences & Theses
- Venue: KCC 2022
- Date: Jun 2022
- Authors: Joongmin Shin*, Sanghyun Cho, Bongwoo Nam, Hyuk-Chul Kwon
- Role: First Author
- Status: Published
- Keywords: dependency parsing, transformer, rule-based
- Detail Page: publications/ann-dependency-parsing-rules.html
- Per-item Markdown: publications/ann-dependency-parsing-rules.md
- Source: `publications-data.js`

## Abstract
Added a transformer layer to existing graph-based dependency parsing models to incorporate additional feature embeddings and address gradient vanishing issues. Proposed a method that controls the final classification probability values according to predefined rules.

## Contribution
Transformer-augmented dependency parser with rule-based probability control for improved parsing accuracy.

## Korean Machine Reading Comprehension Using Continual Learning

- Slug: continual-learning-korean-mrc
- Category: Domestic Conferences & Theses
- Venue: HCLT 2021
- Date: Oct 2021
- Authors: Joongmin Shin*, Sanghyun Cho, Hyuk-Chul Kwon
- Role: First Author
- Status: Published
- Keywords: continual learning, reading comprehension, Korean NLP
- Detail Page: publications/continual-learning-korean-mrc.html
- Per-item Markdown: publications/continual-learning-korean-mrc.md
- Source: `publications-data.js`

## Abstract
Applied Continual Learning to Korean machine reading comprehension to address the issue of deep learning models losing information from previously learned models.

## Contribution
Applied continual learning to Korean MRC, addressing catastrophic forgetting in sequential model training.
