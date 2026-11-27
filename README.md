# Ahoy Sauce Company — Visual Business Guide

A static, diagram-first website that explains how the Ahoy Sauce Company business works: customers, orders, stock, production, money, people and the owner decisions that are still open.

The guide is written for a business owner, not for engineers. It avoids technical implementation details and uses plain business language.

## What is in the guide

1. **The whole business at a glance** — one ecosystem map connecting people, the online shop, the staff dashboard, orders, stock, production, delivery, payments, accounting, reports and outside services.
2. **How selling works** — guest, business-customer and staff-created journeys, plus the payment options that are actually available.
3. **How an order moves** — the five-step order flow, who acts at each step, automatic cancellation and what happens when an order is cancelled.
4. **Purchasing and inventory** — supplier → purchase order → receiving → warehouse → batch → sale or production; FIFO, expiry, stock locations, transfers, low-stock alerts and supplier balances.
5. **Manufacturing** — recipe → production order → manufacturing → finished goods → close-out; waste, batch cost and manufacturer payables.
6. **Money and accounting** — who pays, who receives, who owes, what gets recorded; five worked examples covering cash, account sales, returns, suppliers/manufacturers and VAT.
7. **Employees and responsibilities** — the seven roles and the approval map.
8. **Owner decisions** — the 15 questions, each shown as **Today → Gap → Decide**. No answers are suggested.
9. **Status and glossary** — a compact board for what works, is switched off, is missing or needs fixing, plus one-line definitions.

Each section is built around one large diagram, with only short labels, key-rule chips and a one-line caption. There are no long report paragraphs or expandable essays.

## Files

```text
.
├── index.html          # All sections and inline SVG diagrams
├── styles.css          # Palette, typography, layout and responsive rules
├── script.js           # Navigation, scrollspy, tabs and back-to-top
├── assets/
│   ├── favicon.svg
│   └── fonts/          # Self-hosted Inter and Source Serif 4
├── .nojekyll           # Keeps GitHub Pages from running Jekyll
└── README.md
```

No build step, framework, backend or external JavaScript library is required. Fonts are self-hosted so the site works without third-party requests.

## View locally

Open `index.html` directly in a browser, or serve the folder:

```bash
python3 -m http.server 8000
```

Then visit `http://localhost:8000/`.

## Content and provenance

Prepared from the internal **System Review** and **Engineer notes** for Ahoy Sauce Company, reviewed 23–24 November 2026. The Decision and Customer notes columns were checked on 27 November 2026 and were blank, so the guide states that no owner decisions have been recorded yet.

The Engineer notes are evidence from a code and documentation snapshot, not proof of live production behaviour. The snapshot and check dates are shown in the hero and footer.

The reviewer’s 194-row table (47 features and 147 rules) is the source for the feature and rule counts. A separate verification table in the Engineer notes records an older audit count of 45 features, 146 rules and 191 rows; the website uses the current 47/147 table. The older count is recorded here only.

## Confidentiality

This repository is intended to be publicly viewable. It therefore contains only business-level explanations. It does **not** include:

- the source Notion documents or the full engineering notes;
- passwords, credentials, API keys or infrastructure details;
- employee, customer or supplier personal information;
- internal system identifiers, source code, repository paths or deployment procedures;
- security vulnerabilities or exploit instructions.

Technical account codes, database names, permission codes and internal identifiers are deliberately translated into business language or omitted.

## Updating the guide

- Each section in `index.html` starts with a comment such as `<!-- 01 — AT A GLANCE -->`.
- Colours and typography are defined once at the top of `styles.css` under `:root`.
- Diagram text is inline SVG, so labels can be edited directly in `index.html`.
- If you add a section, add it to the header navigation and to the scrollspy list in `script.js` (the list is built from the navigation links).
- Keep the five-part status structure: works today, switched off, missing, needs fixing, needs a decision.

## Deployment

The site is designed for GitHub Pages from the repository root:

1. Push the files to the default branch.
2. In the repository settings, choose **Pages → Deploy from a branch**.
3. Select the default branch and the `/ (root)` folder.
4. `.nojekyll` is already present, so the `assets/` folder is served normally.

All paths are relative, so the site also works from a subfolder.
