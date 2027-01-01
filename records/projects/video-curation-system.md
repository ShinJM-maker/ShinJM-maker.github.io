# Video Curation System

- Type: Project
- Slug: video-curation-system
- Period: Jul 2025 - Present
- Affiliation: Korea University
- Group: Multimodal Reasoning & Document AI
- Role: I lead the Video Curation System project at Korea University. I study how to select evidence for video questions and when an agent should revisit an answer it remembers.
- Detail Page: projects/video-curation-system.html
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
