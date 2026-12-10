# AWS SAA-C03 Mobile Study App

A single-file mobile web app for studying the AWS Solutions Architect Associate (SAA-C03) exam.
Works offline after the first load. No build step required.

## Project structure

```
aws-SA/
├── index.html          # App shell and main script
├── data/
│   └── day1.js         # Day 1 course data (window.DAYS[1])
├── vendor/
│   └── tailwind.js     # No longer used by index.html (styles are now plain CSS)
└── README.md
```

## Run locally

```bash
# Clone the repo
git clone https://github.com/Pilths/saa-c03-study.git
cd saa-c03-study

# Serve with Python (any machine with Python 3)
python3 -m http.server 8080
```

Open http://localhost:8080 in your browser.

## Run on Termux (Android)

```bash
# Install git and Python if not already present
pkg install git python

# Clone the repo
git clone https://github.com/Pilths/saa-c03-study.git
cd saa-c03-study

# Pull latest changes
git pull

# Start the server
python3 -m http.server 8080
```

Open http://localhost:8080 in your phone's browser. The app is designed for mobile viewports.

## Features

- **Learn** tab — each lesson is a clickable flowchart; tap a box to see its plain explanation, with a Simple / Full switch for the extra detail
- **Compare** tab — pick-X-over-Y decision cards with wrong-answer explanations
- **Quiz** tab — scenario-based multiple-choice questions; wrong answers saved to Weak Spots
- **Weak Spots** tab — review and retest missed questions; two correct retests in a row clears an item
- Day picker (D1–D14) — days without data show a "not ready" card
- Light and dark theme, phone and desktop layouts
- Plain CSS in index.html, no external files — works without internet access

## Adding more days

Create `data/day2.js` with the same shape as `day1.js`:

```js
window.DAYS = window.DAYS || {};
window.DAYS[2] = {
  day: 2,
  lessons: [ ... ],
  compare: [ ... ],
  quiz: [ ... ]
};
```

Then add `<script src="data/day2.js"></script>` before the main script in `index.html`.

## MCP server (Kiro)

The project includes `.kiro/settings/mcp.json` with the AWS Documentation MCP server.
Requires [uv](https://docs.astral.sh/uv/) installed. The server fetches official AWS docs
to verify content accuracy during development.

## Accuracy rules

See `.kiro/steering/accuracy.md` — every AWS claim in lesson text must be verified against
the AWS Documentation MCP server.
