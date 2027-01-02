// Projects shown on projects.html and projects/*.html, in display order.
// After editing, run `node scripts/build.mjs` to regenerate the pages.
window.PROJECT_GROUPS = [
  {
    name: "Multimodal Reasoning & Document AI",
    navLabel: "Multimodal & Document AI"
  },
  {
    name: "Foundation Models and Adaptation",
    navLabel: "Foundation Models",
    intro: "In parallel with my research on multimodal evidence systems, I contributed to Korean and multilingual foundation models across academic, industrial, and consortium settings, including the Adapter-based architecture introduced in Exobrain WiseQA that grounded my later work on structured evidence."
  },
  {
    name: "Additional Projects",
    navLabel: "Additional Projects",
    intro: "Earlier applied AI collaborations spanning Korean speech, education, and geoscience."
  }
];

window.PROJECTS = [
  {
    slug: "video-curation-system",
    title: "Video Curation System",
    period: "Jul 2025 - Present",
    affiliation: "Korea University",
    group: "Multimodal Reasoning & Document AI",
    cardSummary: "Finding the moments in a long video that answer a question, including later events that change the answer.",
    cardChips: [
      { tone: "scope", text: "Video QA" }
    ],
    question: "When does a later event change the answer to a question about a video?",
    description: "Imagine a package arriving at a loading dock. Someone later moves it to a shelf. The first clip answers “Where did the package arrive?” but can mislead someone asking “Where was it last seen?” We retrieve relevant clips from long videos and use their order to interpret what happened.",
    role: "I lead the Video Curation System project at Korea University. I study how to select evidence for video questions and when an agent should revisit an answer it remembers.",
    workflow: ["Ask a question about the video", "Retrieve relevant clips", "Interpret events in time order"],
    related: ["admit", "pilar"],
    relatedNote: "These papers on document QA inform how I think about evidence and memory in video.",
    outlook: "I’m exploring how an agent can distinguish a past observation from the current state of a scene. In the longer term, I want to study how a robot can tell when it needs to look again."
  },
  {
    slug: "docgraph-copilot",
    title: "DocGraph Copilot",
    period: "Jan 2025 - Present",
    affiliation: "Korea University",
    group: "Multimodal Reasoning & Document AI",
    cardSummary: "Recovering relationships among text, figures, and tables so that retrieved passages retain their context.",
    cardChips: [
      { tone: "output", text: "EMNLP 2025" },
      { tone: "output", text: "CVPR 2026" }
    ],
    question: "How can we recover the dependencies among text, tables, and figures in an industrial document?",
    description: "MultiDocFusion reconstructs a document’s section hierarchy from visual layout and text. With M3DocDep, we extended dependency parsing from words in a sentence to elements in a document. We use the resulting tree to group related material for retrieval, even across page boundaries.",
    role: "I led the design and development of both chunking methods and was first author on MultiDocFusion and M3DocDep.",
    architecture: "m3docdep",
    related: ["multidocfusion", "m3docdep"],
    application: "A manual may cover several models of the same machine. Returning the section heading alongside a procedure helps an engineer check whether it applies to the model at hand."
  },
  {
    slug: "korean-llm-rag-science-domain",
    title: "Development of a Korean LLM & RAG Pipeline Specialized for the Science Domain",
    cardTitle: "Science-Domain Korean LLM & RAG Pipeline",
    period: "Feb 2024 - Dec 2024",
    affiliation: "Korea University",
    group: "Multimodal Reasoning & Document AI",
    cardSummary: "Helping engineers search Korean technical manuals while keeping the original section structure intact.",
    cardChips: [
      { tone: "output", text: "EMNLP 2024 Industry" },
      { tone: "recognition", text: "2 Transfers" }
    ],
    question: "How can engineers search Korean maintenance manuals without losing the context of a procedure?",
    description: "Our StyleDFS method uses the formatting of a document to identify headings, subsections, and lists. It groups passages with their parent headings before retrieval. An on-site language model then uses the retrieved passages to answer the engineer’s question.",
    role: "I led data preprocessing and the development of the document chunking method. I was co-first author on the StyleDFS paper.",
    architecture: "styledfs",
    related: ["styledfs"],
    impact: "The project led to two technology transfers. The system was designed for on-site use so that technical manuals could stay within the plant."
  },
  {
    slug: "synerpeace-pilot",
    title: "Synerpeace Pilot — Industrial Document QA",
    cardTitle: "Synerpeace Pilot",
    period: "Jul 2023 - Jan 2024",
    affiliation: "Korea University",
    group: "Multimodal Reasoning & Document AI",
    cardSummary: "A document QA pilot that helped staff find answers in long, complex documents.",
    cardChips: [
      { tone: "partner", text: "Samsung Fire & Marine Insurance" },
      { tone: "recognition", text: "~40% Less Manual Search Time" }
    ],
    question: "How can staff find a rule in a long document and still see the conditions and exceptions that determine when it applies?",
    description: "We built an application that retrieves passages from industrial documents and uses a language model to answer staff questions. The pilot showed why retrieval needs to preserve the connections between a rule and its exceptions.",
    role: "I led the research and developed the model for the pilot with Samsung Fire & Marine Insurance.",
    workflow: ["Staff question", "Retrieve passages from industrial documents", "Generate an answer from the passages"],
    related: ["multidocfusion", "m3docdep"],
    relatedNote: "The pilot informed my later work on how to divide documents for retrieval.",
    impact: "From July 2023 to January 2024, staff used our QA application to look up rules and exceptions in industrial documents. During this pilot, they spent an estimated 40% less time on manual document searches. The project also received an award and secured investment."
  },
  {
    slug: "multilingual-medical-synapse",
    title: "Development of an LLM-Based Multilingual Medical Consultation Service (Synapse)",
    cardTitle: "Synapse",
    period: "Jun 2023 - Present",
    affiliation: "Korea University",
    group: "Multimodal Reasoning & Document AI",
    cardSummary: "Multilingual LLM-based medical consultation chatbot; selected for the KU-Grant research commercialization program.",
    cardChips: [
      { tone: "scope", text: "Medical AI" },
      { tone: "recognition", text: "KU-Grant Track" }
    ],
    description: "Developed an LLM-based multilingual medical consultation chatbot and admin page.",
    role: "LLM-based AI chatbot development, admin page implementation.",
    tools: "LangChain (AI), React (Frontend), Express (Backend), PostgreSQL (DB).",
    achievements: "Selected for the KU-Grant Program's Excellent Technology Track."
  },
  {
    slug: "national-representative-k-ai-research-team",
    title: "National Representative K-AI Research Team (National Foundation Model Project)",
    cardTitle: "National Representative K-AI Research Team",
    period: "Aug 2025 - Jan 2026",
    affiliation: "Korea University (NC AI Consortium)",
    cardAffiliation: "Korea University",
    group: "Foundation Models and Adaptation",
    cardSummary: "Building data pipelines and evaluating multilingual models with the NC AI Consortium.",
    cardChips: [
      { tone: "partner", text: "NC AI Consortium" },
      { tone: "recognition", text: "National Project" }
    ],
    question: "How can we prepare multilingual data for a shared foundation model and evaluate its performance across languages?",
    description: "Korea University joined the NC AI Consortium for the National Foundation Model Project. University researchers worked with ETRI and industry partners on multilingual language models, from data preparation through post-training and evaluation.",
    role: "I built the raw data processing pipeline, prepared data for training, and contributed to model evaluation.",
    workflow: ["Process multilingual source data", "Prepare training inputs", "Evaluate model outputs"]
  },
  {
    slug: "ko-gemma",
    title: "Ko-Gemma",
    period: "Feb 2024 - Mar 2024",
    affiliation: "Korea University",
    group: "Foundation Models and Adaptation",
    cardSummary: "Korean adaptation of Google's Gemma model; contributed Korean-focused data adaptation and Korean benchmark evaluation.",
    cardChips: [
      { tone: "scope", text: "Gemma Adaptation" },
      { tone: "scope", text: "Evaluation" }
    ],
    description: "Contributed to the development of Ko-Gemma, a Korean Gemma variant improved with Korean-focused data and evaluation.",
    role: "Korean-focused adaptation and evaluation.",
    tools: "Model adaptation and Korean benchmark analysis.",
    achievements: "Korean-adapted Gemma contribution."
  },
  {
    slug: "kullm",
    title: "KULLM",
    period: "Dec 2023 - Feb 2024",
    affiliation: "Korea University",
    group: "Foundation Models and Adaptation",
    cardSummary: "Korean LLM initiative developed at Korea University; contributed instruction-following tuning and benchmark evaluation.",
    cardChips: [
      { tone: "scope", text: "Academic LLM" },
      { tone: "scope", text: "Benchmarking" }
    ],
    description: "Contributed to KULLM, a Korean large language model initiative developed through Korea University.",
    role: "Post-training and benchmarking.",
    tools: "Instruction-following tuning and benchmark evaluation.",
    achievements: "Academic Korean LLM contribution."
  },
  {
    slug: "plc-assistant-hyundai-mobis",
    title: "GPT-Based PLC Programming Assistant Technology POC Development (Hyundai Mobis)",
    cardTitle: "Robot Process Automation – PLC Control-Code Generation",
    period: "Sep 2023 - Feb 2024",
    affiliation: "Korea University",
    group: "Foundation Models and Adaptation",
    cardSummary: "GPT-based assistant that generates PLC control code for smart-factory robot process automation, in collaboration with Hyundai Mobis.",
    cardChips: [
      { tone: "partner", text: "Hyundai Mobis" },
      { tone: "scope", text: "Smart Factory" }
    ],
    description: "Established an LLM-based smart factory system for process automation in collaboration with Hyundai Mobis.",
    role: "Development of a code auto-generation model based on Code Llama."
  },
  {
    slug: "mideum-k-1-0",
    title: "Mi:deum K 1.0",
    period: "Dec 2021 - Dec 2022",
    affiliation: "KT",
    cardAffiliation: "Pusan National University",
    group: "Foundation Models and Adaptation",
    cardSummary: "Contributed to KT's Korean LLM ecosystem for enterprise generative AI; led model adaptation and Korean-targeted post-training evaluation.",
    cardChips: [
      { tone: "partner", text: "KT" },
      { tone: "scope", text: "Enterprise LLM" },
      { tone: "scope", text: "Evaluation" }
    ],
    description: "Contributed to KT's Korean language model ecosystem for enterprise generative AI applications.",
    role: "Model adaptation and evaluation.",
    tools: "Korean-focused post-training and evaluation workflows.",
    achievements: "Enterprise Korean LLM contribution."
  },
  {
    slug: "exobrain-wiseqa-etri",
    title: "Exobrain Division 1 - Development of the Intelligent Evolutionary WiseQA Platform Technology for Human Knowledge Augmentation Services (ETRI)",
    cardTitle: "Exobrain WiseQA (ETRI)",
    period: "Sep 2020 - Nov 2022",
    affiliation: "Pusan National University (AI Lab)",
    cardAffiliation: "Pusan National University",
    group: "Foundation Models and Adaptation",
    cardSummary: "Table QA and neural-symbolic Korean sentence analysis for the national Exobrain project; an Adapter-based architecture unifying text/table embedding models reduced QA model parameter size by about 50%.",
    cardChips: [
      { tone: "partner", text: "ETRI" },
      { tone: "scope", text: "Adapter Architecture" }
    ],
    description: "Developed a table-based question-answering system and a neural-symbolic model for Korean sentence analysis in collaboration with ETRI as part of the national Exobrain research project."
  },
  {
    slug: "tts-prosodic-boundary-kt",
    title: "Research and Development of Deep Learning-Based TTS Prosodic Boundary Prediction (KT)",
    cardTitle: "TTS Prosodic Boundary Prediction (KT)",
    period: "Dec 2021 - Dec 2022",
    affiliation: "Pusan National University (AI Lab)",
    cardAffiliation: "Pusan National University",
    group: "Additional Projects",
    cardSummary: "Sentence analysis and prosodic boundary prediction for Korean TTS quality improvement (92.13%).",
    cardChips: [
      { tone: "partner", text: "KT" },
      { tone: "scope", text: "TTS" }
    ],
    description: "Developed a Korean sentence analysis system and a prosodic phrase boundary prediction system for KT AIX2L Research Institute to improve the quality of their TTS systems."
  },
  {
    slug: "tts-pronunciation-sequence-kt",
    title: "Deep Learning-Based TTS Pronunciation Sequence Development (KT)",
    cardTitle: "TTS Pronunciation Sequence (KT)",
    period: "Dec 2022 - Mar 2023",
    affiliation: "Pusan National University (AI Lab)",
    cardAffiliation: "Pusan National University",
    group: "Additional Projects",
    cardSummary: "Korean phoneme sequence generation for higher-quality TTS systems, deployed in KT GiGA Genie.",
    cardChips: [
      { tone: "partner", text: "KT" },
      { tone: "scope", text: "TTS" }
    ],
    description: "Developed a Korean phoneme sequence generation system for KT AIX2L Lab to improve the quality of their TTS systems."
  },
  {
    slug: "tts-navigation-navice",
    title: "Development of a TTS System for Navigation Pronunciation Systems (Navice)",
    cardTitle: "Navigation TTS System (Navice)",
    period: "Feb 2021 - Dec 2021",
    affiliation: "Pusan National University (AI Lab)",
    cardAffiliation: "Pusan National University",
    group: "Additional Projects",
    cardSummary: "Korean phoneme-based navigation TTS system developed with Navice, deployed in BMW and Mercedes-Benz vehicles.",
    cardChips: [
      { tone: "partner", text: "Navice" },
      { tone: "scope", text: "BMW / Mercedes-Benz" }
    ],
    description: "Developed a Korean phoneme-based TTS system for navigation in collaboration with Navice."
  },
  {
    slug: "ai-online-judge-coding-education",
    title: "Development of an AI-Based Online Judge Program for Software Coding Education",
    cardTitle: "AI Online Judge for Coding Education",
    period: "Apr 2020 - Sep 2020",
    affiliation: "Pusan National University",
    group: "Additional Projects",
    cardSummary: "AI-based online judge system deployed in the PNU SW curriculum with NextStage.",
    cardChips: [
      { tone: "partner", text: "NextStage" },
      { tone: "scope", text: "Education AI" }
    ],
    description: "Developed an online judge program for AI-based software coding education in collaboration with NextStage and the Pusan National University Software Education Center."
  },
  {
    slug: "mineral-location-kigam",
    title: "Establishment of an AI-Based Mineral Location Prediction System (KIGAM)",
    cardTitle: "AI Mineral Location Prediction (KIGAM)",
    period: "Jun 2023 - Jan 2024",
    affiliation: "Korea University",
    group: "Additional Projects",
    cardSummary: "Geoscience AI system for mineral location prediction and domain-specific feature engineering.",
    cardChips: [
      { tone: "partner", text: "KIGAM" },
      { tone: "scope", text: "Geoscience AI" }
    ],
    description: "Established an AI-based mineral location prediction system in collaboration with the Korea Institute of Geoscience and Mineral Resources (KIGAM).",
    role: "Proposal planning and drafting, mineral resource data EDA (Exploratory Data Analysis), and feature engineering."
  }
];
