# RowRecall · Codex evidence pack

**Build with Codex | 14 December 2026 | Solo project**

[Run the release](https://github.com/KRISHNA-KHARAT/RowRecall/archive/refs/heads/main.zip) · [Instructions](README.md) · [Commit history](https://github.com/KRISHNA-KHARAT/RowRecall/commits/main/)

## Model and decisions

OpenAI Codex · GPT-6 across all eight stages. The participant reported **Extra high** in the session picker. This is a session-level report. No per-stage switches, token measurements or cost comparisons were recorded.

The hard decision was when a visible change justified drawing a movement route. A repeated label can connect several orders, so selecting the first matching row could give a convincing but false explanation. Codex implemented a uniqueness check in both directions and tested uncertain cases. Routine checks use deterministic Node assertions. No model runs on the operator's data.

The participant chose the spreadsheet export problem. Codex proposed the dispatch example, wrote the code and tests, reviewed the results, prepared documentation and published through GitHub. All examples are synthetic. No user study or production impact is claimed.

## Eight stages with reproducible evidence

| Stage | Codex capability and decision | Evidence |
|---|---|---|
| Understand | Read the challenge captures using the PDF skill and inspect the live requirements. Narrow the task to a single-column sort that preserves row counts. | [Problem and acceptance criteria](BRIEF.md) |
| Plan | Specify stable keys, literal strings and a refusal to infer ambiguous moves. Establish local-only development rules. | [Agent instructions](AGENTS.md) |
| Build | Write a quoted CSV parser, two key indexes and a directed graph of unique ownership changes. Render input as text and export counts only. | [Engine](engine.js) and [interface](index.html) |
| Test | Execute Node tests on Windows with Node 22.14.0. Check malformed records, key changes, repeated values, partial moves and a 10,000-row rotation. | [10 tests](engine.test.js) |
| Review | Inspect the demo output in a simulated DOM. The first pass showed “1 differences” and “1 closed routes”. Fix both, recheck the demo and clear state. | [UI implementation](index.html) and replay below |
| Document | Write setup, controls, assumptions, preview limits and failure cases. | [README](README.md) |
| Ship | Publish a new repository with individual commits. Download and extract the public main ZIP and rerun tests and DOM checks on that copy. | [Source archive](https://github.com/KRISHNA-KHARAT/RowRecall/archive/refs/heads/main.zip) |
| Automate | Configure read-only GitHub Actions for pushes, pull requests and manual runs. Verify the hosted result. | [Workflow](.github/workflows/test.yml) and [successful run 1](https://github.com/KRISHNA-KHARAT/RowRecall/actions/runs/49219228553) |

## Replay the evidence

Extract the ZIP and run **node --test** from the project root. Observed on the downloaded build at commit 37eb428 — 10 passed, 0 failed, 0 skipped. Open index.html and reproduce these checks. The development smoke check used jsdom 26 outside the release. It exercised the page logic, without measuring visual layout.

| Action | Observed result |
|---|---|
| Rotated bins | 3 differences, one closed route K41 → K42 → K43 → K41 |
| Safe reorder | 0 differences and no route |
| Lost zeros | 1 difference, SKU 0017 became 17 |
| Clear both | Prior results cleared and original CSV prompt shown |

**Counterexample.** Change the original and exported third bin to A2, with the first two bins swapping A2 and B7. The two changes remain visible but no route should appear because A2 has two possible owners. The duplicate-value regression test covers this case.

## Limits

Two snapshots prove a difference, not its cause. The operator must verify intent. A larger evaluation would compare seeded rotations against authorized reassignments and measure how often operators can resolve the alert correctly.
