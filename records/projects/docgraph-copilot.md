# DocGraph Copilot

- Type: Project
- Slug: docgraph-copilot
- Period: Jan 2025 - Present
- Affiliation: Korea University
- Group: Multimodal Reasoning & Document AI
- Role: I led the design and development of both chunking methods and was first author on MultiDocFusion and M3DocDep.
- Detail Page: projects/docgraph-copilot.html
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
