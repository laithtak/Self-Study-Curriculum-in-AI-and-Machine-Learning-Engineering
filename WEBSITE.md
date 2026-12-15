# Interactive learning website

This is the interactive companion to the [original 96-week curriculum](README.md). The original README remains the complete, authoritative syllabus. The website parses the four weekly-plan tables at build time so content changes are reflected without duplicating the curriculum.

## Develop locally

\`\`\`bash
npm install
npm run dev
\`\`\`

Open the local address printed by Vite.

## Validation

\`\`\`bash
npm test
npm run build
\`\`\`

## Features

- Responsive, dark-mode-first overview and semester navigation.
- All 96 weekly assignments extracted from the original curriculum.
- Browser-local checklists for the five weekly evidence criteria.
- Searchable weekly workspace and per-semester roadmap.
- Interactive gradient descent lab: experiment with learning rate, steps, convergence and divergence.

Progress is local to the browser, not synchronized to GitHub or across devices. Clearing site storage resets the saved checkboxes. Assessment checkboxes are self-reported, not independently graded.

## Deploy

Run \`GITHUB_PAGES=true npm run build\` for GitHub Pages under the repository subpath, or \`npm run build\` on a host that serves from the domain root. Deploy the resulting \`dist/\` directory to your static hosting provider. A GitHub Pages deployment is not automatically enabled by this branch.

## Curriculum integrity

The application uses \`src/curriculum.js\` to extract the weekly table content from \`README.md\`. Keep table columns in the order \`Week | Focus and reading | Required practical work | Evidence to commit\`. The accompanying tests assert 24 weeks in each semester.

## Potential extensions

Add evidence links and reviewer feedback, accessible graphical knowledge maps, unit-tested PCA/attention visualizations, progress export/import, and cross-device account synchronization if needed. Avoid implying that self-completed checklists establish accreditation or mastery.

## Private classroom on Linux

Use Node 22, Python 3.12, Poppler's pdftotext and util-linux prlimit. Run from the checkout with GITHUB_PAGES unset.

```sh
npm install --no-package-lock
npm run build
python -m venv .venv
source .venv/bin/activate
python -m pip install -r requirements.txt
python -m uvicorn classroom:app --host 127.0.0.1 --port 8765 --no-access-log
```

Open the server's numeric loopback address on the same computer. Choose Weekly learning → Semester 1 → Week 6. Link a trusted text PDF covering gradient descent. Only one source per week is supported. Select Start guided lecture. Work through each activity for 4–6 minutes, annotate the board, ask about a term like “gradient”, then continue. Save notes before leaving. Choose the same week after restart to recover. Export checkpoint includes private excerpts, labels and saved notes. It is a readable JSON record, not a database backup.

For optional Start AI Lecture, configure OPENAI_API_KEY through the server environment before starting, then explicitly enable paid explanations. Never put the key in Vite or Git. Each matched step or question sends an objective, up to 650 characters of PDF text and the board prompt or question to OpenAI. Check rights and privacy first. Requests use store=false, a 400 output token limit and a 20-attempt cap per process including failures. Restart resets the cap. No price guarantee. Disable the option to retry offline. Verify answers against the displayed source. Read-aloud needs an installed local English browser voice.

Transfer self-reported progress via Weekly learning → Transfer self-reported progress. Export on the original site, then merge that JSON locally. Merge this browser restores saved checks and adds current browser checks. Merges only add completions. Browser changes otherwise remain browser-local.

Stop the server before backing up the private ~/.learning-os/study.sqlite file. It contains unencrypted extracted pages, questions and revision history. Protect it like the original documents. Do not expose the server to a network. Use only trusted PDFs. Process limits do not provide a full sandbox.

### Developer checks

Install requirements-test.txt in the same virtual environment. Use system Chromium or run python -m playwright install chromium. Leave ports 8765 and 8877 free.

```sh
npm test
python -m unittest discover -s tests
GITHUB_PAGES=true npm run build
npm run build
PYTHONPATH=. python tests/smoke.py
```

The browser test generates its own two-page document and uses a disposable home directory.
