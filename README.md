# EduPredict AI

## Live app and project guide

- [Open the published Vercel app](https://edupredict-ai-two.vercel.app/)
- [Download the Word project report](./docs/project-report.docx?raw=true)


Explore how attendance and assessment trends can guide a supportive classroom conversation. This demo does not predict outcomes or use real student records.

## Run

Open `index.html` in a modern browser, or host the four static site files on an HTTPS static host. No packages, backend, API keys or sign-in are required. Opening the page never calls an external service.

## Try it

Select Orchid, then change the window to two weeks. Compare the average with the first and last weekly attendance values. Cedar and Orchid are invented class labels. Summaries are aggregate descriptive statistics, not individual profiles or recommendations about eligibility.

## Files

- `index.html`: Accessible page and controls.
- `style.css`: Responsive styling.
- `fixtures.js`: Fictional/illustrative example data.
- `script.js`: Local project behavior.
- `verify.py`: Browser smoke test. Requires Python Playwright and Chromium; run `python verify.py` (or set `CHROME_PATH` for a custom Chromium binary).

Developed by Mr E HEMANATHAN
