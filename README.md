# No Usage Limits — Free Local AI Setup Guide

A static, mobile-first guide that shows how to keep Claude Code, Antigravity, Grok Bot and Codex working on an uncensored local model (via Ollama) when their usage hits 100%. Curated by Ruth 🌹 (`@Ruth_Celyn`).

The guide is an independent, re-organised summary of [nolimitai.app/limits](https://nolimitai.app/limits/), which is credited and linked inside the unlocked view.

## Run locally

```bash
python3 -m http.server 4173 --bind 127.0.0.1
```

Open `http://127.0.0.1:4173`.

## Deploy to Render

Create a **Static Site** from this repository. Leave the build command empty (`buildCommand: ""`) and set the publish directory to `.` (`publishPath: "."`). No build step is needed.

## Unlock gate

The guide stays behind a two-step X unlock:

1. Follow `@Ruth_Celyn` on X.
2. Paste a post link from `@Ruth_Celyn` (`x.com/Ruth_Celyn/status/…` or `twitter.com/Ruth_Celyn/status/…`, case-insensitive).

The unlocked state is stored in `localStorage` under `ruth_nolimits_unlocked`. Like the reference site, the gate checks the link format only; it cannot confirm from the browser that someone actually followed.

## Unlocked features

- "Open nolimitai.app/limits" button that links to the live source page.
- Windows / Mac-Linux toggle and a selected-model chip.
- **01 · Pick your agent**: tabs for Claude Code, Antigravity, Grok Bot and Codex, each with numbered setup steps and copy buttons on every command.
- **02 · Pick your model by RAM**: 10 local models with RAM filters (All, 8, 16, 32, 64 GB), specs, pull commands with copy buttons, and **Use this model**, which fills the chosen model into every command.
- **03 · FAQ**: five collapsible questions.
- Source credit for nolimitai.app/limits.

## Files

- `index.html`: page structure (top bar, hero, gate, guide)
- `styles.css`: dark glass theme
- `app.js`: gate logic, guide data and rendering
- `assets/avatar.jpg`: @Ruth_Celyn profile photo (400×400)
