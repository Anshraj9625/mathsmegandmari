# GANDMARI MATHS

Interactive single-file practice and quiz app for **Semester 1 Discrete Mathematics** mock prep. Built with plain HTML, CSS, and vanilla JavaScript — no build step or dependencies required.

## Topics covered

1. Mixture constraints and probability
2. Differentiation and energy area
3. Logic circuits and Boolean minimization
4. Computability and Cantor diagonalization
5. Formal proofs and edge cases
6. Advanced counting and inclusion–exclusion
7. Recurrences and induction
8. Generating functions and constraints

Each topic includes a concept summary, a worked mock-question solution, and **20 practice questions** (160 total).

## Features

- **Practice & question navigator:** Jump directly to any question (1–20) with mastered/flagged indicators
- **Quiz modes:** Topic quiz, mixed 10-question quiz, **timed mock (15m)**, and **review flagged** mode
- **Topic breakdown:** Per-topic accuracy bars and a **Retry missed** action at the end of every quiz
- **Formula cheat sheet:** One-page revision guide covering all 8 core methods
- **Search & filter:** Filter all 160 questions by keyword, topic, or status (`Unseen`, `Review again`, `Mastered`)
- **Theme toggle:** Dark ink-slate mode and warm-paper light mode (`localStorage` persisted)
- **Progress management:** XP tracking plus **Export**, **Import**, and two-step **Reset** in the footer

## Keyboard shortcuts

Available in Practice and Quiz views:

| Key | Action |
| --- | --- |
| `R` or `Space` | Reveal / hide solution |
| `G` | Mark as **I got it** (in Quiz mode, after revealing) |
| `F` | Mark as **Review later** (in Quiz mode, after revealing) |
| `←` / `→` | Previous / next question (Practice view) |

## Run locally

Open `index.html` directly in your browser, or serve the folder locally:

```bash
python3 -m http.server 8000
```

Then visit `http://127.0.0.1:8000/`.

## Contributing

Everything lives in `index.html`. To add questions or topics, follow the existing `add(title, subtitle, lesson, mock, questions)` pattern inside the `<script>` tag. Keep changes self-contained with no external build tools, test in a browser, and open a pull request.
