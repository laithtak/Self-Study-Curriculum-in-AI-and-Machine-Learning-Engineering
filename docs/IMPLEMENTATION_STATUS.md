# Local classroom increment

Current milestone is curriculum-driven tutoring (partial milestones 1–6). Branch feature/local-classroom.

Baseline had four passing README tests and a successful build but no weeks in Chromium. Fixed double escaping in the production parser. The syllabus itself is unchanged. Both modes now expose Week 6. Existing progress remains browser-local with optional additive migration.

Delivered one linked text PDF per week, lexical evidence with page references, five checkpoints, typed interruptions, local speech synthesis controls, annotations, JSON export, SQLite recovery and practice recall. Semester 1 Week 6 has curated quadratic optimization instruction and an SVG. Other weeks have generic guided reading activities based on syllabus fields. Optional cloud commentary uses Responses. See ADR 001.

Validation on Linux with Node 22 and Python 3.12 passed 5 Node tests, 5 Python tests, Ruff, TypeScript checkJs on Classroom.jsx and parse.js, root and Pages builds and a Chromium smoke test covering static navigation, local PDF workflow and process restart. Root build took 2.05 seconds and emitted 76.46 kB gzip JS on this machine. No latency, lesson duration or learning efficacy benchmark yet. Starlette warns about TestClient using httpx.

No live API key was available. Provider tests simulated the response. Voice quality, real 20–30 minute delivery, microphone interruption, macOS and deployment are unverified. No full security or license audit. No repository-wide license was identified. No licensing changes.

Known limitations include a single nonreplaceable PDF per week, no OCR, lexical misses, repeated excerpts across steps, no undo of checklist merges, unbounded snapshot history, and no full editable drawing canvas. Explicitly saved notes survive restart. The current step replays from its beginning. Checkpoints are practice records only.

Next implement source replacement with archived session references and per-step retrieval with relevance tests. Then validate live generation with consent and add speech interruption. See ROADMAP.md.
