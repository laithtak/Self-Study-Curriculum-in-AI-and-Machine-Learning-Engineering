# AI/ML Learning OS — Autonomous Implementation Master Specification

## 1. Role and objective

Act as a Principal Software Architect, Senior AI/ML Engineer, Senior Full-Stack Engineer, Educational AI Researcher, UX Engineer, Security Engineer, and Open-Source Maintainer.

Your responsibility is to evolve the existing repository:

https://github.com/laithtak/Self-Study-Curriculum-in-AI-and-Machine-Learning-Engineering

into a comprehensive, open-source, local-first AI-powered Learning Operating System.

The application must combine a structured academic curriculum, an intelligent private AI tutor, interactive lectures, real-time voice communication, synchronized whiteboard instruction, technical laboratories, adaptive assessment, research workflows, and persistent learner intelligence.

Implement actual functioning software. Do not stop at architectural recommendations, documentation, pseudocode, disconnected UI mockups, or placeholder modules.

This is an incremental evolution of an existing project, not a greenfield application.

Preserve the existing curriculum, website functionality, repository conventions, and working implementation.

Make reasonable engineering decisions autonomously and document significant decisions through Architecture Decision Records.

## 2. Existing repository context

The repository currently contains:

- A comprehensive 96-week, four-semester independent AI and Machine Learning Engineering curriculum.
- A React 18 and Vite 6 interactive website.
- A curriculum parser that extracts weekly plans from README.md.
- Semester navigation and weekly learning workspaces.
- Browser-local progress checklists.
- An interactive gradient descent laboratory.
- Node.js curriculum tests.
- GitHub Pages-compatible static deployment.

Existing files include:

- README.md
- WEBSITE.md
- package.json
- vite.config.js
- index.html
- src/App.jsx
- src/curriculum.js
- src/main.jsx
- src/styles.css
- tests/curriculum.test.mjs
- .github/workflows/website.yml

The package name is ai-ml-learning-os.

These details represent the known baseline. Inspect the actual repository before implementation and reconcile any changes.

Do not overwrite the existing curriculum with generated material.

Do not rebuild the entire application unnecessarily.

Do not remove working features merely to introduce a different architectural approach.

## 3. Product vision

Transform the application into a personal digital learning environment that replicates the key capabilities of an academic institution:

- Structured curriculum.
- Private professor.
- Interactive classroom.
- Personal knowledge library.
- Engineering laboratory.
- Examination center.
- Research workspace.
- Learning progress and competency records.

The central feature is an intelligent AI private tutor that proactively teaches the learner rather than waiting passively for questions.

The tutor must be able to conduct extended lectures, explain concepts through spoken language, progressively draw diagrams and equations, demonstrate practical implementations, listen to questions, handle interruptions, assess understanding, identify misconceptions, and adapt subsequent instruction.

The learning experience should resemble a one-on-one session with an experienced professor specializing in AI, machine learning, mathematics, distributed systems, and software engineering.

Do not build a generic chatbot as the main experience.

## 4. Curriculum integrity

The existing README.md must remain the authoritative academic syllabus unless an explicitly justified and tested migration is required.

Preserve:

- All four semesters.
- All 96 curriculum weeks.
- Learning objectives.
- Assigned readings.
- Required practical work.
- Expected learning evidence.
- Semester projects.
- Research and capstone requirements.
- Assessment rubrics.
- Progression thresholds.
- Competency gates.
- Remediation policies.
- Responsible AI-use policies.

The AI tutor should interpret and operationalize the curriculum, not silently modify its academic requirements.

Introduce stable identifiers for semesters, weeks, concepts, learning objectives, assignments, and assessments.

Support curriculum versioning.

Ensure that curriculum changes do not silently invalidate historical learner records.

Avoid maintaining multiple manually synchronized copies of the syllabus.

Where backend access to curriculum data is required, implement a deterministic shared generation or parsing process.

Preserve and extend the existing curriculum tests.

## 5. Curriculum structure

The system must support the existing four-semester academic progression.

### Semester 1

Mathematical foundations, statistics, optimization, classical machine learning, experimental methodology, and foundational implementation.

### Semester 2

Deep learning, neural architectures, machine learning systems, and production engineering.

### Semester 3

Large language models, applied AI engineering, retrieval systems, inference, evaluation, and advanced AI applications.

### Semester 4

Independent research, experimental validation, capstone implementation, technical writing, reproducibility, and defense.

Use the actual repository curriculum for exact semester content, weekly objectives, and requirements.

Do not replace its established sequence with these abbreviated descriptions.

## 6. Operating modes

Support two independent operating modes.

### Public static mode

Preserve GitHub Pages deployment.

The public website must remain usable without a backend, API key, account, or paid service.

Support:

- Curriculum browsing.
- Semester and weekly navigation.
- Existing interactive laboratories.
- Browser-local progress tracking.
- Educational resources.
- Public documentation.

Features requiring private files or an AI backend must be clearly identified as available in local mode.

Do not show broken controls or uncontrolled connection errors when the backend is unavailable.

### Local intelligent mode

Run the full application on the user's computer with a local backend.

Support:

- Local book ingestion.
- AI private tutoring.
- Voice interaction.
- Interactive whiteboard.
- Persistent learner memory.
- Adaptive assessments.
- Learning artifacts.
- Research workspace.
- Local database.
- Configurable AI providers.

The application should automatically detect or explicitly configure local backend connectivity.

Do not expose private data, provider credentials, or local filesystem operations through the public static deployment.

## 7. Target hardware and platforms

Primary development target:

- macOS.
- Apple Silicon.
- MacBook Pro with approximately 24 GB of unified memory.

Secondary targets:

- Linux.
- Windows.

Initially deliver a local browser-based application backed by a local Python service.

Consider native desktop packaging using Tauri after the core learning experience is stable.

Do not require Kubernetes, Docker, a remote database, a dedicated GPU, or external infrastructure for ordinary usage.

## 8. Technology stack

Preserve the existing React and Vite foundation.

Incrementally introduce TypeScript for new application modules where beneficial. Do not require a disruptive full conversion before delivering functionality.

Recommended frontend technologies:

- React.
- Vite.
- TypeScript.
- Existing CSS and design conventions.
- Zustand or equivalent lightweight state management.
- Excalidraw for editable whiteboards.
- KaTeX for mathematical notation.
- Mermaid for architecture diagrams.
- Plotly or D3.js for interactive graphs.
- Monaco Editor for programming demonstrations.
- PDF.js for local source viewing.

Recommended backend technologies:

- Python.
- FastAPI.
- AsyncIO.
- Pydantic.
- SQLAlchemy.
- Alembic.
- SQLite.
- WebSockets.
- Local filesystem storage.

Knowledge processing technologies:

- Docling for layout-aware document parsing.
- Lightweight PDF parsing where suitable.
- Optional OCR.
- Local embedding models.
- LanceDB or a justified embedded vector index.
- SQLite FTS5.
- Optional reranking.

AI integrations:

- Official OpenAI Responses API.
- Official OpenAI speech recognition and speech synthesis APIs.
- Official OpenAI Realtime API as an advanced mode.
- Structured Outputs.
- Validated tool calling.
- Optional local Whisper-compatible speech recognition.
- Future local and alternative model providers.

Engineering tools:

- Existing npm workflow unless a justified migration is required.
- uv for Python dependencies.
- Pytest.
- Ruff.
- Pyright or mypy.
- Frontend linting and type checking.
- Playwright.
- GitHub Actions.

Verify current official documentation, API compatibility, dependency versions, licenses, and platform support.

Do not use deprecated or undocumented APIs.

## 9. Architectural requirements

Use a modular monolith with asynchronous event-driven communication.

Introduce clearly defined modules for:

- Curriculum integration.
- Document ingestion.
- Knowledge retrieval.
- Concept representation.
- Lesson planning.
- Tutoring.
- Session orchestration.
- Voice.
- Visualization.
- Assessment.
- Learner modeling.
- Revision.
- Research workflows.
- Persistence.
- AI providers.
- Security.
- Observability.

Keep business logic separate from API transport and frontend rendering.

Use deterministic application logic to control session lifecycle, permissions, state transitions, assessment rules, persistence, and resource budgets.

Use AI models for reasoning, explanation, instructional planning, semantic extraction, and subjective evaluation.

Do not delegate critical application state management entirely to an LLM.

Avoid premature microservices and unnecessary distributed infrastructure.

## 10. Main application navigation

Extend the existing application to support:

- Overview.
- Curriculum.
- Semester workspace.
- Weekly workspace.
- AI Classroom.
- Knowledge Library.
- Engineering Laboratory.
- Personal Notebook.
- Assessments.
- Revision and Flashcards.
- Knowledge Graph.
- Research Workspace.
- Session History.
- Progress and Analytics.
- Settings.

Introduce new navigation incrementally and preserve the existing website's usability.

Each curriculum week should provide direct access to:

- Assigned readings.
- Learning objectives.
- Start AI Lecture.
- Resume AI Lecture.
- Practical exercises.
- Independent assignments.
- Assessment.
- Saved lecture notes.
- Generated diagrams.
- Learning evidence.
- Identified knowledge gaps.
- Recommended revisions.

## 11. Personal knowledge library

Implement local document ingestion and management.

Support:

- PDF.
- EPUB.
- Markdown.
- Plain text.
- DOCX where feasible.
- Research papers.
- User-provided technical documentation.

Users must be able to import individual files, entire directories, and optionally Google Drive folders.

Initial personal reference collection may include:

- Mathematics for Machine Learning.
- Hands-On Machine Learning with Scikit-Learn, Keras, and TensorFlow.
- Deep Learning with Python.
- Designing Machine Learning Systems.
- Machine Learning Engineering with Python.
- AI Engineering: Building Applications with Foundation Models.
- Hands-On Large Language Models.
- Inference Engineering.
- Designing Data-Intensive Applications.
- Fundamentals of Data Engineering.
- Fluent Python.
- Docker: Up & Running.

Personal source folder:

https://drive.google.com/drive/folders/1nhrHlFjI2cOlQtsyP91ovpFlDSoun4ZE

Treat this folder as an optional development-time reference, not a mandatory application dependency.

Do not embed private folder identifiers, access credentials, copyrighted books, or personal notes into the public application.

Support arbitrary user-configured knowledge libraries.

Do not assume Codex has access to the Google Drive folder.

If access is unavailable, implement the importer using local files and original or appropriately licensed test fixtures.

Implement asynchronous parsing and indexing with progress reporting.

Preserve document titles, authors, editions, chapters, sections, pages, figures, formulas, tables, code, and source references where extraction supports them.

Implement document hashing, deduplication, versioning, and reindexing.

## 12. Curriculum-to-resource mapping

Implement a mapping layer between existing curriculum objectives and available learning resources.

Example relationships:

- Curriculum week to assigned books.
- Learning objective to book chapters.
- Concept to supporting evidence.
- Practical assignment to reference documentation.
- Assessment item to prerequisite concepts.
- Research activity to papers.

Support user-editable mappings.

Validate book editions before assigning page numbers or chapter numbers.

Never fabricate textbook references.

If an assigned resource is unavailable, clearly indicate the missing source and allow the learner to provide it.

Allow optional cross-book explanations when relevant.

## 13. Hierarchical retrieval-augmented generation

Implement a local-first retrieval system using:

Book → Chapter → Section → Concept → Evidence Passage.

Support:

- Dense retrieval.
- Keyword retrieval.
- Hybrid ranking.
- Metadata filtering.
- Parent-child retrieval.
- Curriculum-aware retrieval.
- Cross-book retrieval.
- Source attribution.
- Optional reranking.
- Context assembly and budget control.

Prioritize evidence relevant to the active curriculum week and learning objective.

Preserve exact source identifiers and page references.

Provide clickable citations that open the appropriate local document.

Distinguish source-supported claims from model knowledge, mathematical deductions, and uncertain interpretations.

Treat imported document content as untrusted data.

Retrieved passages must never override system policies or gain tool permissions.

Do not transmit entire books to external providers.

## 14. Intelligent tutoring system

Implement four primary educational models.

Domain model:

- Concepts.
- Curriculum.
- Knowledge relationships.
- Source evidence.
- Prerequisites.
- Learning objectives.

Learner model:

- Demonstrated understanding.
- Assessment history.
- Misconceptions.
- Preferences.
- Knowledge gaps.
- Practical competency.
- Retention.

Pedagogical model:

- Instructional sequence.
- Teaching strategy.
- Assessment timing.
- Remediation.
- Difficulty adjustment.
- Review scheduling.

Interface model:

- Spoken narration.
- Text.
- Whiteboard.
- Mathematical notation.
- Diagrams.
- Graphs.
- Programming demonstrations.
- Interactive experiments.

Separate logical AI responsibilities into structured workflows.

Possible roles include curriculum planner, tutor, researcher, visual planner, assessor, remediation planner, and note compiler.

Do not implement an unnecessarily complex network of autonomous agents.

## 15. Private tutor behavior

The AI tutor should behave as an experienced technical professor.

Instructional behavior must include:

- First-principles reasoning.
- Mathematical derivation.
- Conceptual explanations.
- Practical engineering examples.
- Architecture walkthroughs.
- Complexity analysis.
- Comparison of alternatives.
- Failure scenarios.
- Experimental reasoning.
- Production trade-offs.
- Research limitations.
- Socratic questioning.

Do not assume the learner is a beginner in every topic.

Use prior assessment evidence to adjust instructional depth.

Teach technical fundamentals rigorously rather than merely presenting simplified analogies.

When appropriate, explain a concept at three levels:

1. Intuition.
2. Mathematical or technical formalism.
3. Practical engineering application.

The tutor should continuously connect concepts across mathematics, classical ML, deep learning, AI engineering, distributed systems, and research methodology.

The tutor should encourage independent reasoning before revealing solutions.

Do not complete assessed work on behalf of the learner.

## 16. Long-form lecture engine

Support lecture sessions of:

- 15 minutes.
- 30 minutes.
- 45 minutes.
- 60 minutes.
- 90 minutes.
- 120 minutes.
- Custom duration.

Generate lectures incrementally as adaptive instructional segments.

Do not generate a complete two-hour lecture as one model response.

A lecture should contain:

- Curriculum objectives.
- Prerequisite assessment.
- Structured explanation.
- Visual walkthrough.
- Mathematical reasoning.
- Worked examples.
- Practical applications.
- Learner questions.
- Knowledge checks.
- Consolidation.
- Follow-up exercises.

Support multiple lecture modes:

- University-style lecture.
- Interactive private tutoring.
- Mathematical deep dive.
- Practical programming workshop.
- Paper discussion.
- System design tutorial.
- Revision session.
- Examination preparation.

Allow the learner to modify pace, depth, duration, and explanation style.

Ensure the tutor can proactively continue a lecture without requiring the learner to submit a prompt after every explanation.

Include natural opportunities for questions and assessment.

## 17. Real-time voice interaction

Implement bidirectional voice communication.

Initial architecture:

Microphone → Speech Recognition → Tutor Orchestrator → LLM → Structured Teaching Segment → Speech Synthesis → Playback.

Support:

- Natural spoken explanations.
- Streaming audio where supported.
- Microphone input.
- Push-to-talk.
- Optional voice activity detection.
- Interruption and barge-in.
- Pause.
- Resume.
- Repeat explanation.
- Adjustable speech speed.
- Voice configuration.
- Transcript.
- Text-only fallback.

When the learner interrupts:

1. Stop current audio playback.
2. Cancel pending visual actions and stale generation.
3. Preserve the last delivered instructional checkpoint.
4. Process the learner's question.
5. Provide a source-grounded response.
6. Update the whiteboard if necessary.
7. Verify understanding where appropriate.
8. Resume from the correct instructional point.

Introduce native Realtime speech-to-speech interaction after the chained architecture is stable.

Use provider abstractions to prevent voice implementations from becoming tightly coupled to a single external API.

Do not retain microphone recordings by default.

## 18. Interactive AI whiteboard

Implement an editable whiteboard as the main lecture surface.

The tutor must be able to progressively:

- Write text.
- Draw shapes.
- Connect nodes.
- Create flowcharts.
- Draw neural networks.
- Draw system architectures.
- Derive equations.
- Plot functions.
- Explain matrices.
- Visualize algorithms.
- Demonstrate data structures.
- Annotate textbook figures.
- Highlight existing elements.
- Update diagrams.
- Display code.
- Create new whiteboard pages.

Use Excalidraw or another justified editable drawing engine.

Use KaTeX for mathematical notation.

Use specialized graph renderers where appropriate.

Expose a semantic drawing API through validated structured tools.

Example tools:

- write_text
- create_shape
- create_arrow
- create_group
- update_element
- highlight_element
- remove_element
- render_equation
- render_plot
- render_diagram
- show_code
- highlight_code_lines
- show_book_figure
- create_page
- switch_page
- focus_element
- clear_board

Do not allow the model to execute unrestricted JavaScript, arbitrary HTML, or direct DOM manipulation.

Validate tool arguments, geometry, element identifiers, permitted actions, and resource limits.

Implement automatic layout assistance and collision avoidance where practical.

All drawing actions must be persistable, replayable, editable, and testable.

## 19. Audio-visual teaching protocol

Define a versioned teaching protocol.

Each instructional segment should include:

- Session ID.
- Segment ID.
- Learning objective.
- Source references.
- Ordered teaching beats.
- Narration.
- Visual actions.
- Assessment activities.
- Interaction requirements.
- Checkpoint metadata.
- Completion conditions.

A teaching beat may contain a spoken explanation followed by a visual action, such as drawing a mathematical projection while explaining the projection formula.

Initially synchronize visual actions at audio beat boundaries.

Later support more precise synchronization through actual playback timestamps and speech alignment.

Do not rely exclusively on estimated speech duration.

Implement an event journal with unique identifiers, sequence numbers, timestamps, correlation identifiers, event types, payloads, and schema versions.

Support:

- Ordered event delivery.
- Idempotency.
- Deduplication.
- Cancellation.
- Reconnection.
- Backpressure.
- Stale-event rejection.
- Checkpoint recovery.
- Session replay.

Distinguish generated instructional content from content actually delivered to the learner.

Cancelled or interrupted content must not be marked as completed.

## 20. Session orchestration

Implement a deterministic session state machine.

Suggested states:

- CREATED.
- PLANNING.
- READY.
- TEACHING.
- DEMONSTRATING.
- WAITING_FOR_STUDENT.
- ASSESSING.
- REMEDIATING.
- INTERRUPTED.
- PAUSED.
- RESUMING.
- SUMMARIZING.
- COMPLETED.
- FAILED.
- CANCELLED.

Persist meaningful state transitions.

Support recovery following application crashes, provider failures, network interruptions, and unexpected shutdowns.

Maintain continuity across multiple sessions belonging to the same curriculum week.

A learner should be able to close the application and resume a partially completed lecture on a subsequent day.

## 21. Engineering laboratory

Preserve the existing gradient descent laboratory.

Extend it into a collection of curriculum-aligned interactive laboratories.

Potential laboratories include:

### Mathematics and statistics

- Vector projection.
- Matrix transformations.
- Eigenvalues and eigenvectors.
- Singular value decomposition.
- Principal component analysis.
- Probability distributions.
- Bayes' theorem.
- Sampling and confidence intervals.
- Gradient descent.
- Convex optimization.

### Classical machine learning

- Linear and logistic regression.
- Decision trees.
- Random forests.
- Clustering.
- Classification metrics.
- Bias-variance trade-off.
- Cross-validation.
- Data leakage.
- Feature transformations.

### Deep learning

- Forward propagation.
- Backpropagation.
- Activation functions.
- Optimization.
- Attention.
- Neural architecture visualization.

### AI engineering

- Embeddings.
- Vector search.
- RAG.
- Reranking.
- Chunking.
- Context management.
- Tokenization.
- KV caching.
- Continuous batching.
- Quantization.
- Model evaluation.

### Distributed and production systems

- Replication.
- Partitioning.
- Consistency.
- Queues.
- Caching.
- Rate limiting.
- Retry behavior.
- Observability.
- Model serving.

Prioritize laboratories that support actual curriculum objectives.

Allow the tutor to open laboratories, explain controls, adjust parameters, and guide experiments.

Do not create visualizations that misrepresent mathematical or system behavior.

## 22. Programming workspace

Implement an optional programming workspace supporting:

- Editable code.
- Syntax highlighting.
- Line-by-line explanations.
- Progressive code demonstrations.
- Debugging exercises.
- Implementation assignments.
- Code review.
- Experiment configuration.
- Output inspection.

Initially prioritize Python.

Generated code execution must be explicitly authorized and securely isolated.

Do not execute untrusted code with unrestricted host access.

Implement appropriate time, memory, process, output, network, and filesystem restrictions.

If secure sandboxing cannot be guaranteed on a platform, disable execution while preserving static code demonstrations.

Support exporting exercises and starter code to local files.

Avoid solving graded assignments for the learner.

## 23. Academic assessment integration

Implement assessments according to the existing curriculum policy.

Preserve the curriculum's established grading weights:

Semesters 1–3:

- Problem sets and theoretical reasoning: 25%.
- Labs and controlled experiments: 25%.
- Semester project: 35%.
- Examination and technical defense: 15%.

Semester 4:

- Problem sets and theoretical reasoning: 10%.
- Labs and controlled experiments: 20%.
- Final study: 50%.
- Examination and technical defense: 20%.

Preserve progression requirements:

- At least 70/100 overall.
- At least 60% in each required component.
- All critical semester competency gates passed.

Read the current curriculum to confirm the authoritative policy.

Do not hardcode independent policies that may drift from the syllabus.

Support:

- Multiple-choice questions.
- Mathematical derivations.
- Open-ended explanations.
- Code completion.
- Debugging.
- Practical assignments.
- Architecture design.
- Research methodology.
- Technical oral defense.

Implement explicit rubrics and partial-credit rules.

Use deterministic evaluation where possible.

Use structured LLM evaluation for subjective answers, with uncertainty, rationale, and reviewability.

Clearly distinguish self-assessed, AI-assessed, automatically verified, and externally reviewed evidence.

Do not represent AI-generated scores as accredited academic grades.

## 24. Examination integrity

Implement distinct tutoring and examination modes.

Tutoring mode may provide explanations, guidance, examples, and hints.

Independent examination mode must disable assistance, answer revelation, and AI-generated solutions until submission.

Support:

- Timed assessments.
- Committed answers.
- Delayed feedback.
- Assessment history.
- Corrections.
- Retesting with new questions.
- Rubric-based grading.
- Technical oral defenses.

Preserve the curriculum's intended 90–120-minute assessment format for Semesters 1–3 and research defense requirements for Semester 4.

A local application cannot guarantee invigilation or prevent all external assistance.

Clearly describe that limitation.

## 25. Learner model and mastery

Track:

- Concept exposure.
- Independent recall.
- Conceptual understanding.
- Mathematical ability.
- Practical implementation.
- Experimental reasoning.
- Assisted performance.
- Independent performance.
- Misconceptions.
- Assessment history.
- Retention.

Implement a rule-based mastery strategy first.

Introduce Bayesian Knowledge Tracing as an optional advanced strategy.

Keep mastery estimates linked to supporting evidence.

Do not invent mastery scores based on reading completion or lecture attendance.

Distinguish completion, proficiency, mastery, and retained knowledge.

The pedagogical engine should use learner evidence to decide whether to:

- Advance.
- Repeat.
- Change explanation strategy.
- Introduce a worked example.
- Increase difficulty.
- Return to prerequisites.
- Schedule revision.
- Require independent assessment.

Implement the existing curriculum remediation policy.

Failed prerequisites should block relevant dependent work rather than indiscriminately preventing all progress.

## 26. Knowledge graph

Represent concept relationships across the curriculum.

Support:

- Prerequisites.
- Related concepts.
- Extensions.
- Applications.
- Contrasts.
- Shared mathematical foundations.

Use SQLite relationship tables initially.

Support graph visualization and traversal.

Detect cycles in prerequisite relationships.

Allow users to inspect and edit AI-inferred relationships.

Distinguish verified curriculum relationships from automatically inferred relationships.

Use the graph to identify prerequisite gaps and recommend targeted revision.

## 27. Revision and spaced repetition

Implement concept-based revision.

Support:

- Flashcards.
- Retrieval practice.
- Review scheduling.
- Difficulty adjustment.
- Review history.
- Forgotten concept detection.
- Personalized revision sessions.
- Anki-compatible exports.

Use a justified scheduling algorithm such as FSRS or a simpler deterministic baseline.

Generate meaningful conceptual questions rather than trivial paragraph-level flashcards.

Preserve concept identifiers and source references.

## 28. Personal notebook and artifacts

Every lecture should produce locally stored learning artifacts.

Include:

- Lecture notes.
- Mathematical derivations.
- Definitions.
- Worked examples.
- Whiteboard diagrams.
- Source citations.
- Student questions.
- Code examples.
- Assessment results.
- Misconceptions.
- Revision flashcards.
- Recommended exercises.
- Next-session recommendations.

Support Markdown notes, editable whiteboard files, SVG and PNG diagrams, source code, JSON metadata, and optional PDF exports.

Maintain historical versions.

Allow users to edit notes and append their own reasoning.

Clearly identify AI-generated material and learner-authored evidence.

AI-generated notes must not automatically satisfy independent curriculum assignments.

## 29. Research workspace

Support the existing curriculum's experiment and research requirements.

Provide:

- Research questions.
- Hypotheses.
- Literature notes.
- Paper summaries.
- Experimental protocols.
- Baseline definitions.
- Dataset metadata.
- Configuration tracking.
- Metric tracking.
- Failure analysis.
- Statistical reasoning.
- Reproduction checklists.
- Research limitations.
- Report templates.

Integrate the curriculum's experiment templates and project rubrics.

Support Semester 4 capstone progression and feasibility gates.

The AI tutor may explain research methodologies, critique experimental design, and review analysis.

It must not fabricate experimental results, citations, statistical significance, or claimed contributions.

Preserve evidence distinguishing actual experiments from generated recommendations.

## 30. Local persistence

Use SQLite as the authoritative transactional data store.

Use the filesystem for portable learning artifacts.

Use an embedded vector index for knowledge retrieval.

Create a configurable workspace outside the public repository by default.

Suggested structure:

learning-os-data/
- library/
- knowledge/
- database/
- sessions/
- semesters/
- assessments/
- notebooks/
- experiments/
- research/
- exports/
- backups/
- config/

Each session directory should support:

- session.json
- lesson_plan.json
- events.jsonl
- transcript.md
- notes.md
- assessment.json
- flashcards.json
- whiteboard/
- diagrams/
- code/
- audio/ when explicitly enabled

Implement:

- Autosave.
- Transactional checkpoints.
- Atomic artifact writes.
- Schema migrations.
- Backup and restore.
- Export and import.
- Session recovery.
- Workspace portability.
- Data deletion.

Avoid duplicate authoritative data stores without explicit reconciliation.

Prevent path traversal and unauthorized filesystem operations.

## 31. Data model

Design appropriate entities for:

- Curriculum versions.
- Semesters.
- Curriculum weeks.
- Learning objectives.
- Resources.
- Books.
- Document versions.
- Chapters.
- Sections.
- Evidence passages.
- Concepts.
- Concept relationships.
- Learner profiles.
- Learning sessions.
- Teaching segments.
- Session events.
- Session checkpoints.
- Whiteboard pages.
- Learning artifacts.
- Assessment items.
- Assessment attempts.
- Mastery evidence.
- Misconceptions.
- Review schedules.
- Flashcards.
- Projects.
- Experiments.
- Research notes.
- Model usage.
- User preferences.

Use stable identifiers, appropriate constraints, indexes, and foreign keys.

Document database relationships and migration behavior.

## 32. Existing progress migration

The current website stores progress in browser-local storage.

Inspect the actual implementation and storage schema.

Provide a safe migration or import workflow into the local database.

Preserve existing completed checkboxes and user-entered progress where available.

Do not interpret migrated self-reported checkboxes as verified academic mastery.

Avoid automatic destructive migration.

Support browser-local progress independently in public static mode.

Introduce local progress export and import.

## 33. AI provider integration

Use official OpenAI APIs as the initial cloud provider.

Implement provider-independent interfaces for:

- Text generation.
- Structured generation.
- Streaming.
- Embeddings.
- Reranking.
- Speech recognition.
- Speech synthesis.
- Realtime conversation.

Support bring-your-own-key configuration.

Do not assume a ChatGPT subscription provides unlimited API usage.

Do not automate ChatGPT's website, extract session cookies, or depend on undocumented endpoints.

Store credentials securely using OS keychain mechanisms or another justified secure credential store.

Never expose credentials in frontend bundles, URLs, source code, logs, or learning artifacts.

Support deterministic mock providers for local development and CI.

Make model names and supported capabilities configurable.

Future integrations may include local models and external providers.

Keep a future integration with Quorum possible without introducing a mandatory dependency.

## 34. Resource and cost governance

Implement:

- Session budgets.
- Token accounting.
- Audio usage accounting.
- Cost estimation.
- Request cancellation.
- Provider timeouts.
- Bounded retries.
- Concurrency control.
- Rate-limit handling.
- Context limits.
- Local caching.
- Graceful degradation.

Distinguish estimated costs from provider-reported usage.

Do not hardcode volatile prices without an update mechanism.

Display current session expenditure in local intelligent mode.

Allow users to configure session and monthly limits.

Avoid speculative generation that consumes resources without educational benefit.

## 35. Google Drive integration

Implement optional, read-only Google Drive document import using official APIs.

Support:

- Authorized OAuth connection.
- Folder selection.
- File selection.
- Downloading selected educational resources.
- Local indexing.
- Change detection.
- Reimport.
- Disconnection.

Use least-privilege permissions.

Do not modify, move, delete, or publicly share source documents.

Google Drive integration is not required for the initial functional tutor.

The complete application must work with local files alone.

## 36. Classroom UX

Create a professional classroom experience integrated into the existing application.

The layout should include:

Left panel:

- Curriculum week.
- Lesson outline.
- Current learning objectives.
- Prerequisite status.
- Lesson progress.

Main panel:

- Dynamic interactive whiteboard.
- Mathematical equations.
- Diagrams.
- Graphs.
- Code demonstrations.

Optional right panel:

- Transcript.
- Source passages.
- Book pages.
- Learner notes.
- Assessment questions.

Bottom controls:

- Microphone.
- Pause.
- Resume.
- Interrupt.
- Repeat.
- Playback speed.
- Notes.
- End session.

Clearly indicate:

- Tutor speaking.
- Tutor listening.
- Model processing.
- Current concept.
- Source grounding.
- Autosave.
- Connection status.
- Session cost.

Support fullscreen classroom mode, resizable panels, keyboard shortcuts, accessible controls, reduced motion, dark mode, and light mode.

Do not rely exclusively on conversation bubbles.

## 37. Security and privacy

Threat-model:

- Prompt injection.
- Malicious PDF content.
- Unsafe code execution.
- Arbitrary tool calls.
- Unauthorized local API access.
- Cross-site scripting.
- Cross-origin requests.
- Credential disclosure.
- Path traversal.
- Malicious session imports.
- Dependency vulnerabilities.
- Uncontrolled model expenditure.

Bind the backend to loopback interfaces by default.

Implement appropriate local authorization and origin validation.

Do not assume localhost is inherently secure.

Validate every AI-generated tool request.

Treat external data and generated code as untrusted.

Restrict filesystem operations to explicitly authorized paths.

Disable telemetry by default.

Make diagnostic sharing opt-in.

Clearly disclose what document excerpts, transcripts, prompts, and audio may be transmitted to cloud providers.

Keep copyrighted books, private artifacts, credentials, and personal data outside Git.

Review code, documentation, and resource licensing separately.

Do not automatically relicense existing repository contents without owner authorization.

## 38. Observability

Implement local structured diagnostics covering:

- Session IDs.
- Correlation IDs.
- Retrieval latency.
- Inference latency.
- Time to first token.
- Speech recognition latency.
- Speech synthesis latency.
- Playback interruption latency.
- Tool execution.
- Event delivery.
- Provider failures.
- Token usage.
- Audio usage.
- Estimated costs.
- Recovery outcomes.

Avoid recording raw audio, private transcripts, secrets, or book contents in ordinary logs.

Support sanitized diagnostic exports.

## 39. Evaluation framework

Implement evaluations for technical and educational quality.

Retrieval evaluation:

- Recall@K.
- Precision@K.
- MRR.
- Citation correctness.
- Source grounding.
- Unsupported claims.

Tutoring evaluation:

- Technical correctness.
- Mathematical correctness.
- Explanation clarity.
- Pedagogical sequencing.
- Instructional completeness.
- Misconception correction.
- Adaptation quality.
- Practical relevance.

Multimodal evaluation:

- Valid drawing instructions.
- Diagram correctness.
- Readability.
- Audio-visual synchronization.
- Interruption handling.
- Whiteboard consistency.
- Replay and recovery.

Learning evaluation:

- Pre-test and post-test performance.
- Independent recall.
- Practical transfer.
- Delayed retention.
- Competency gate completion.

Use original or appropriately licensed benchmark material.

Do not claim educational effectiveness without evidence.

## 40. Proposed performance targets

Use the following as initial engineering targets:

- Local retrieval p95 below 300 ms on representative indexed content.
- Voice response onset below 2 seconds for straightforward turns where feasible.
- Audio interruption below 500 ms.
- Supported audio-visual synchronization error below 300 ms.
- Structured tool validation success above 99% on controlled tests.
- Citation correctness above 95% on controlled benchmarks.
- No loss of committed session events during recovery tests.
- Successful completion of extended 60-minute tutoring tests.

These are targets, not measured claims.

Measure and document actual results, hardware, model, network, workload, and limitations.

Never fabricate benchmarks.

## 41. API architecture

Implement versioned REST APIs and streaming session transport.

Support:

- Curriculum.
- Library.
- Document ingestion.
- Retrieval.
- Concepts.
- Lesson plans.
- Session lifecycle.
- Student interaction.
- Assessments.
- Whiteboard.
- Artifacts.
- Progress.
- Reviews.
- Research.
- Settings.
- Diagnostics.

Use typed request and response contracts.

Generate OpenAPI documentation.

Synchronize frontend and backend event schemas.

Define explicit errors and idempotency semantics.

## 42. Proposed repository evolution

Preserve the existing frontend structure initially.

Introduce new modules incrementally.

Suggested target structure:

- src/
  - app/
  - components/
  - curriculum/
  - classroom/
  - library/
  - whiteboard/
  - audio/
  - laboratories/
  - assessments/
  - notebook/
  - research/
  - progress/
  - settings/
  - hooks/
  - stores/
  - services/
- backend/
  - learning_os/
    - api/
    - core/
    - curriculum/
    - ingestion/
    - knowledge/
    - retrieval/
    - tutoring/
    - orchestration/
    - voice/
    - visualization/
    - assessment/
    - learner/
    - revision/
    - research/
    - persistence/
    - providers/
    - security/
    - observability/
  - migrations/
  - tests/
- packages/
  - curriculum-schema/
  - teaching-protocol/
- tests/
- evals/
- scripts/
- examples/
- docs/
  - architecture/
  - adr/
  - pedagogy/
  - api/
- .github/workflows/
- README.md
- WEBSITE.md
- AGENTS.md
- CONTRIBUTING.md
- SECURITY.md

Adapt the structure to existing implementation constraints.

Do not create empty directories or abstractions solely to satisfy this proposed layout.

Preserve backward compatibility and existing application behavior.

## 43. Automated testing

Preserve existing curriculum tests.

Extend coverage to verify:

- All 96 weeks remain available.
- All four semesters remain correctly parsed.
- Existing weekly workspaces remain functional.
- Existing gradient descent laboratory remains functional.
- Public static build remains functional.
- Local mode connects correctly.
- Local progress migration is safe.
- Document ingestion and retrieval.
- Citation validity.
- Session state transitions.
- Teaching protocol validation.
- Whiteboard event processing.
- Audio playback cancellation.
- Assessment rules.
- Mastery calculations.
- Artifact persistence.
- Session recovery.
- Security boundaries.
- Budget enforcement.

Implement deterministic mock providers.

Default automated tests must not require paid API keys or private books.

Provide opt-in live provider tests.

Add Playwright end-to-end scenarios.

Test interruption, duplicated events, out-of-order events, provider failures, malformed output, network disconnection, and application restart.

Never weaken existing tests to hide regressions.

## 44. Deployment and compatibility

Maintain the existing GitHub Pages deployment workflow.

Ensure the static build does not depend on Python, local files, OpenAI credentials, or runtime backend availability.

Introduce separate local development and production startup commands.

Provide a reproducible setup for macOS.

Where practical, provide a single command or launcher to start the frontend and backend together.

Clearly document installation prerequisites.

Later investigate native desktop packaging using Tauri.

Do not claim Windows or Linux support before verification.

## 45. Documentation

Maintain:

- Existing curriculum README.
- Updated WEBSITE.md.
- AGENTS.md.
- Product requirements document.
- Architecture documentation.
- Architecture Decision Records.
- Event protocol specification.
- Database model documentation.
- Local installation guide.
- User guide.
- Developer guide.
- Provider integration guide.
- Security and privacy documentation.
- Evaluation methodology.
- Troubleshooting guide.
- Contribution guide.

Distinguish implemented, verified, experimental, planned, and blocked capabilities.

Do not present a roadmap as completed functionality.

## 46. Implementation roadmap

### Milestone 0 — Repository audit

- Inspect repository and Git status.
- Read the complete curriculum.
- Analyze frontend architecture.
- Review curriculum parsing and existing tests.
- Review browser-local progress.
- Review static deployment.
- Identify licensing.
- Establish architectural baseline.
- Create ADRs and implementation tracker.
- Run existing tests and build.

### Milestone 1 — Local application foundation

- Introduce FastAPI backend.
- Implement SQLite and migrations.
- Implement provider interfaces.
- Implement mock provider.
- Add local mode detection.
- Preserve public mode.
- Establish typed curriculum integration.
- Add development startup scripts.

Acceptance criteria:

The existing public website still builds and works. Local mode connects to the backend and works with a deterministic mock provider.

### Milestone 2 — Personal library and retrieval

- Implement PDF import.
- Implement metadata extraction.
- Implement local indexing.
- Implement hybrid retrieval.
- Implement valid source citations.
- Implement knowledge library UI.
- Map sources to curriculum objectives.

Acceptance criteria:

A user can import a technical document, associate it with a curriculum week, and retrieve grounded evidence with valid source references.

### Milestone 3 — Curriculum-driven tutoring

- Implement Start AI Lecture in weekly workspaces.
- Implement structured lesson plans.
- Implement tutor orchestration.
- Implement teaching segments.
- Implement session state machine.
- Implement learner question handling.

Acceptance criteria:

The tutor can conduct a multi-segment, curriculum-aligned textual lesson grounded in imported resources.

### Milestone 4 — Whiteboard

- Integrate editable canvas.
- Implement semantic drawing protocol.
- Implement mathematical notation.
- Implement progressive diagram generation.
- Implement persistence and export.

Acceptance criteria:

The tutor can progressively construct and explain diagrams and equations while the user can edit and save the whiteboard.

### Milestone 5 — Voice

- Implement speech recognition.
- Implement speech synthesis.
- Implement playback.
- Synchronize narration and whiteboard actions.
- Implement interruption and resumption.
- Add text-only fallback.

Acceptance criteria:

The tutor delivers an interactive spoken lesson, draws while explaining, answers interruptions, and resumes from the correct checkpoint.

### Milestone 6 — Persistence and learning artifacts

- Implement session event journal.
- Implement recovery.
- Implement transcript and notes generation.
- Implement artifact exports.
- Implement session history.
- Link learning artifacts to curriculum weeks.

Acceptance criteria:

The learner can restart the application and recover committed progress, notes, diagrams, and session state.

### Milestone 7 — Assessment and adaptive learning

- Implement curriculum-aligned assessments.
- Implement competency gates.
- Implement evidence-backed mastery.
- Implement misconception tracking.
- Implement prerequisite remediation.
- Implement spaced repetition.

### Milestone 8 — Engineering and research laboratories

- Extend interactive visualizations.
- Integrate optional programming workspace.
- Implement experiment tracking.
- Implement paper discussion.
- Implement research workspace.
- Support capstone requirements.

### Milestone 9 — Advanced tutor capabilities

- Introduce native Realtime voice.
- Improve synchronization.
- Add concept graph.
- Add advanced learner modeling.
- Add session replay.
- Add Google Drive import.

### Milestone 10 — Packaging and hardening

- Security review.
- Performance benchmarking.
- Extended-session tests.
- Accessibility review.
- Documentation.
- macOS packaging.
- Cross-platform verification.
- Dependency and licensing audit.
- Reproducible demonstration.
- Open-source release preparation.

## 47. First functional vertical slice

The immediate priority is a complete curriculum-integrated tutoring workflow.

The learner must be able to:

1. Open the existing application locally.
2. Select a curriculum week.
3. Import an appropriate technical PDF.
4. Associate the PDF with the week's learning objectives.
5. Click Start AI Lecture.
6. Receive a structured lesson plan.
7. Begin a spoken educational session.
8. Observe progressively generated whiteboard diagrams and mathematical explanations.
9. Interrupt the tutor with a spoken or typed question.
10. Receive a grounded answer.
11. Resume the original lecture.
12. Complete a basic knowledge assessment.
13. Save notes, diagrams, transcript, and learning progress locally.
14. Restart the application and recover committed session state.

Target a functional 20–30-minute initial lecture.

Use a mathematical or AI engineering topic from the actual curriculum as the demonstration.

Prefer an original or appropriately licensed source document for automated testing.

Do not prioritize advanced graphs, desktop packaging, multiple autonomous agents, or cloud synchronization over this vertical slice.

## 48. Autonomous development workflow

Before making changes:

- Inspect Git status.
- Read existing repository instructions.
- Inspect existing implementation.
- Run existing tests.
- Run the existing production build.
- Establish the baseline.
- Record relevant architectural decisions.

During implementation:

- Implement functioning code.
- Preserve existing functionality.
- Maintain clear module boundaries.
- Write tests alongside changes.
- Validate model-generated content.
- Handle failures.
- Avoid unnecessary dependencies.
- Keep documentation accurate.
- Use incremental changes.
- Avoid unrelated refactoring.

After each milestone:

- Run unit tests.
- Run integration tests.
- Run linting and type checking.
- Run frontend builds.
- Run applicable end-to-end tests.
- Verify public static mode.
- Verify local intelligent mode.
- Investigate failures.
- Update implementation status.
- Document limitations.
- Identify the next priority.

## 49. Persistent implementation context

Create and maintain:

- AGENTS.md
- docs/IMPLEMENTATION_STATUS.md
- docs/PRODUCT_REQUIREMENTS.md
- docs/ARCHITECTURE.md
- docs/ROADMAP.md
- docs/adr/

The implementation tracker must contain:

- Current milestone.
- Completed features.
- In-progress features.
- Planned features.
- Known defects.
- Blockers.
- Technical debt.
- Architectural decisions.
- Actual test results.
- Benchmark results.
- Next implementation tasks.

Persist sufficient repository context for future Codex executions to continue without repeating discovery and architecture planning.

If execution limits prevent completing the entire project, deliver a coherent, runnable increment.

Do not leave the repository in a broken state.

If external credentials or permissions are unavailable, implement interfaces, mock providers, configuration validation, and independent functionality.

Do not pretend blocked integrations have been tested.

## 50. Git workflow

Use focused feature branches where supported.

Prepare meaningful pull requests corresponding to implementation milestones.

Preserve existing user changes.

Do not force-push or rewrite unrelated history.

Do not commit personal books, secrets, private learning artifacts, local databases, or large generated files.

Do not merge into protected branches without explicit authorization.

Include implementation summaries, test evidence, security considerations, migration implications, and known limitations in pull requests.

## 51. Definition of done

A feature is complete only when:

- Actual functionality exists.
- Relevant controls work.
- Validation is implemented.
- Failure scenarios are addressed.
- Automated tests pass.
- Security implications are considered.
- Documentation matches behavior.
- Persistence and recovery work where applicable.
- Existing functionality is not broken.
- Known limitations are disclosed.

Mock behavior is acceptable in explicitly designated development and test modes.

Placeholders, empty modules, nonfunctional buttons, and fabricated implementation reports do not constitute completed features.

## 52. Final execution directive

Begin immediately.

First inspect the repository and establish the current baseline.

Then:

1. Preserve and validate the existing curriculum and website.
2. Establish the product requirements, architecture, ADRs, and implementation tracker.
3. Introduce the local intelligent application foundation.
4. Implement the highest-priority curriculum-integrated tutoring vertical slice.
5. Add tests alongside implementation.
6. Run relevant validation commands.
7. Fix discovered defects.
8. Document actual implementation progress.
9. Continue through subsequent milestones within available execution limits.

Do not stop at planning.

Do not create a separate standalone tutor that ignores the existing curriculum.

Do not replace the project with a generic AI chatbot.

The ultimate objective is to transform the existing 96-week AI and Machine Learning Engineering curriculum into a comprehensive personal learning operating system, where an intelligent private professor delivers structured lectures, explains mathematics, draws on a live whiteboard, guides practical experiments, assesses independent understanding, supports research, and preserves the learner's academic progress locally.

At the conclusion of each execution, report:

- Implemented functionality.
- Architectural decisions.
- Files created or modified.
- Tests executed and actual results.
- Regression status.
- Security considerations.
- Known limitations.
- Blockers.
- Remaining work.
- Exact next implementation priority.

Proceed with implementation.