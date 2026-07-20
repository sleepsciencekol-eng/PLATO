# PLATO-11 — Data Entry

**P**atient-Reported **L**ongitudinal **A**ssessment **T**ool for **O**SA

A single-page HTML form for capturing patient-reported outcomes (daytime symptoms,
nighttime symptoms, and overall sleep quality) and saving each submission as a row
in a Google Sheet.

## Interface

Built for in-clinic and patient-mobile use: large tappable answer chips instead of
small radio dots, a sticky progress tracker across the four sections, an accessible
error summary with jump-links to any unanswered question, and an upfront note on
how responses are used. No build step — it's still plain HTML/CSS/JS, so the setup
below is unchanged.

## How it works

```
index.html  →  fetch(SCRIPT_URL, POST)  →  Google Apps Script (code.gs)  →  Google Sheet
```

- `index.html` — the form itself (no build step, plain HTML/CSS/JS)
- `config.js` — holds `SCRIPT_URL`, the endpoint the form submits to (git-ignored, see below)
- `config.example.js` — template for `config.js`, safe to commit
- `code.gs` — Google Apps Script backend that writes each submission as a new row

## Setup

### 1. Create the Google Sheet

Create a new Google Sheet and add a header row (row 1) with these exact column
names, in any order:

```
Timestamp | Patient Name | Date of Assessment | C1 Sleep quality (0-10)
A1 Felt tired | A2 Felt sleepy | A3 Felt exhausted | A4 Felt irritable
A5 Morning headaches | A6 Nodded off during activity
A7 Nodded off sitting quietly | A8 Difficult to concentrate
B1 Told that I snored | B2 Difficulty staying asleep
```

### 2. Deploy the Apps Script backend

1. In the Sheet: **Extensions → Apps Script**
2. Delete the placeholder code and paste in the contents of `code.gs`
3. **Deploy → New deployment → Web app**
   - Execute as: **Me**
   - Who has access: **Anyone**
4. Copy the resulting `/exec` URL

Any time you edit `code.gs`, redeploy (**Manage deployments → Edit → New version**)
for changes to take effect on the live URL.

### 3. Wire up the form

```bash
cp config.example.js config.js
```

Open `config.js` and paste your `/exec` URL as `SCRIPT_URL`.

`config.js` is listed in `.gitignore`, so your live endpoint won't be pushed to
GitHub if you fork or clone this repo publicly.

## Hosting on GitHub Pages

1. Push this repo to GitHub
2. Repo **Settings → Pages**
3. Source: **Deploy from a branch** → branch `main`, folder `/ (root)`
4. Save — GitHub will publish at `https://<username>.github.io/<repo-name>/`

**Important:** since `config.js` is git-ignored, it won't exist on the deployed
site by default and the form will show *"Cannot submit — Google Sheet connection
not configured."* You have two options:

- **Simplest:** remove `config.js` from `.gitignore` and commit it with your real
  `SCRIPT_URL`. The URL isn't a secret key — it's a public endpoint anyone with
  the form can already POST to — but treat it as sensitive if patient data will
  flow through it, and restrict/rotate it if it leaks.
- **Safer:** keep it git-ignored and deploy the site through a CI step or hosting
  provider that injects `config.js` at build/deploy time instead of committing it.

Given this form is likely used in a single research setting rather than forked
publicly, committing `config.js` directly is usually fine — just be deliberate
about it.

## Data & privacy note

This form can carry patient-identifiable information (name, symptom responses).
The Apps Script Web App endpoint is set to "Anyone" access so the form can POST
without a login prompt — that also means the URL itself is the only thing
gatekeeping submissions. Before using this with real patients:

- Check your institute's data governance / ethics policy for PHI handling in
  third-party tools like Google Sheets
- Consider restricting Sheet sharing/access to the study team only
- Consider whether patient names should be replaced with de-identified study IDs

## Local development

Just open `index.html` in a browser, or serve the folder locally:

```bash
python3 -m http.server 8000
```

Then visit `http://localhost:8000`.
