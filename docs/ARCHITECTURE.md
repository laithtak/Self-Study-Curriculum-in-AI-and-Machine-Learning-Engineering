# Architecture

The README supplies weekly objectives to the React workspace through src/parse.js and to classroom.py through a separate table reader. The production parser regression test exercises the actual browser parsing function. Future changes should unify both readers.

FastAPI serves dist/assets and injects a random process capability only into the local index. Host, origin, capability and body size checks protect local operations from other browser origins. This assumes a trusted single-user computer. Any local program can fetch the index. CSP restricts local network sources and framing. No generated code or tools execute.

GET /api/{week} reads the latest checkpoint. PUT accepts a PDF body and name query parameter. POST accepts revision, command, text and optional cloud flag. SQLite uses unique week/revision pairs to reject stale changes. The initial schema is created on first access. Extracted text is searched in overlapping 650-character windows by distinct term overlap. Page numbers refer to physical pages. Citations establish provenance only. Guided content and generated commentary are distinguished in the transcript. POST /progress merges positive self-reports separately.

See [ADR 001](adr/001-local.md) and [operating guide](../WEBSITE.md).
