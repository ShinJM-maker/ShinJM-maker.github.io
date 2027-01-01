// Site-wide content that is not a publication or a project.
// After editing, run `node scripts/build.mjs` to regenerate the pages.
window.SITE = {
  name: "Joongmin Shin",
  url: "https://shinjm-maker.github.io",
  email: "tlswndals13@korea.ac.kr",
  links: {
    scholar: "https://scholar.google.com/citations?user=KKzAjXAAAAAJ",
    github: "https://github.com/shinjm-maker",
    linkedin: "https://www.linkedin.com/in/shinjm-maker",
    cv: "CV/Curriculum_Vitae_Joongmin_Shin.pdf",
    kudoc: "https://kudocai.github.io/index.html"
  },

  stats: {
    kudocPublications: 15,
    transfers: 3,
    industryProjects: 4
  },

  // Newest first. The home page shows the latest five milestones.
  news: [
    { date: "Jan 2027", html: '<a href="reflections/2026-in-review.html"><strong>Four Papers, One Question</strong></a> — A look back at my research in 2026 and what I’m taking into video understanding.' },
    { date: "Dec 2026", html: 'Our <strong>NeurIPS 2026</strong> paper <a href="https://arxiv.org/abs/2612.18217">ADMIT</a> is now on arXiv. The <a href="https://github.com/ShinJM-maker/ADMIT">code and evaluation artifacts</a> are available on GitHub.' },
    { date: "Oct 2026", html: '<a href="https://aclanthology.org/2026.findings-emnlp.128/">PILAR</a> appeared in <strong>Findings of EMNLP 2026</strong>. The <a href="https://github.com/ShinJM-maker/PILAR">code</a> is available on GitHub.' },
    { date: "Sep 2026", html: '<a href="publications/admit.html">ADMIT</a> was accepted at <strong>NeurIPS 2026</strong> (Main, first author).' },
    { date: "Aug 2026", html: '<a href="publications/pilar.html">PILAR</a> was accepted at <strong>EMNLP 2026</strong> (Findings, first author).' },
    { date: "Apr 2026", html: '<a href="publications/hikey.html">HiKEY</a> was accepted at <strong>ACL 2026</strong> (Main, Oral, first author).' },
    { date: "Feb 2026", html: '<a href="publications/m3docdep.html">M3DocDep</a> was accepted at <strong>CVPR 2026</strong> (Main, first author).' },
    { date: "Aug 2025", html: '<a href="publications/multidocfusion.html">MultiDocFusion</a> was accepted at <strong>EMNLP 2025</strong> (Main, first author).' },
    { date: "Aug 2025", html: 'Appointed to the National Representative <strong>K-AI Research Team</strong> (with NC AI).' },
    { date: "Oct 2024", html: '<a href="publications/styledfs.html">StyleDFS</a> was accepted at <strong>EMNLP 2024</strong> (Industry, co-first author).' }
  ],

  selectedResearch: [
    { slug: "admit", question: "Which answers should an agent remember?" },
    { slug: "pilar", question: "Which page supports each claim?" },
    { slug: "hikey", question: "How can document structure guide retrieval?" },
    { slug: "m3docdep", question: "What links evidence across documents?" },
    { slug: "multidocfusion", question: "How can page layout guide document chunking?" },
    { slug: "styledfs", question: "How can engineers query plant manuals on site?" }
  ],

  selectedProjects: [
    { slug: "docgraph-copilot", text: "DocGraph uses page layouts to keep tables, figures and text connected in industrial documents." },
    { slug: "video-curation-system", text: "This system retrieves clips from long videos to answer questions about what happened and when." },
    { slug: "national-representative-k-ai-research-team", text: "I worked with the NC AI consortium to develop multilingual language models." }
  ],

  patents: [
    { title: "Hierarchical Multimodal Retrieval for Open-Domain Document Question Answering", meta: "Korea · Pending · 2026 · Related to HiKEY (ACL 2026)" },
    { title: "Multi-modal, Multi-page, Multi-document Dependency Chunking with Large Vision-Language Models", meta: "Korea · Pending · 2026 · Related to M3DocDep (CVPR 2026)" },
    { title: "Device and Method for Document Chunking, and Question-Answering Device and Method Using the Same", meta: "Korea · DP-2025-0093 · Pending · 2025" },
    { title: "Rule Filtering Techniques and Methods for Knowledge Inference Systems Based on Deep Learning", meta: "Korea · P2022-0340-KR00 · Registered · Feb 2023" },
    { title: "AI-Based Adaptive Problem Recommendation System and Method for Learner-Level Assessment", meta: "Korea · 10-2022-0068075 · Registered · Nov 2022" }
  ],

  // Old URLs that should keep working.
  redirects: {
    "research-map.html": "about.html#research-map",
    "profile.html": "experience.html",
    "publications/under-review-executable-plan-representation.html": "../publications.html",
    "publications/under-review-consumed-evidence-audit.html": "../publications.html",
    "publications/under-review-error-propagation.html": "../publications.html"
  },

  researchDirections: "Current research directions include actionable ontologies for multimodal agent memory, video-structured memory for long-horizon reasoning, and planning over structured world representations."
};
