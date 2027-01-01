# Development of a Korean LLM & RAG Pipeline Specialized for the Science Domain

- Type: Project
- Slug: korean-llm-rag-science-domain
- Period: Feb 2024 - Dec 2024
- Affiliation: Korea University
- Group: Multimodal Reasoning & Document AI
- Role: I led data preprocessing and the development of the document chunking method. I was co-first author on the StyleDFS paper.
- Detail Page: projects/korean-llm-rag-science-domain.html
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
