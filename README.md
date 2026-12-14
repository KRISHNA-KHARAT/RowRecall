# RowRecall

**Catch a column sorted on its own before the wrong parcel leaves the warehouse.**

[Download the runnable ZIP](https://github.com/KRISHNA-KHARAT/RowRecall/archive/refs/heads/main.zip) · [Codex evidence](EVIDENCE.md) · [Design brief](BRIEF.md)

Extract the whole ZIP and open index.html in a modern browser. Keep engine.js beside it. No account, server, build, API key or installation required.

## One-minute demo

1. Open **Rotated bins**. All three orders and all three bin labels survive. Follow K41 → K42 → K43 → K41. A2 used to belong to K41 and now belongs to K42. Check the other two assignments in the table.
2. Choose **Safe reorder**. The records changed position together, so the result is clear.
3. Choose **Lost zeros**. The SKU 0017 became 17. The field is compared as text.
4. Choose **Save counts** to share a summary without the keys or values.

## Use your own snapshots

Clear both examples. Paste two comma-separated exports with distinct headers. Match by an unchanged, unique column and choose one field to compare. Repeat for other fields. Keep the original and verify any flagged changes before dispatch. Demo buttons replace pasted data.

The engine indexes exact keys and maps unique field values to their old and new owners. A closed walk identifies a permutation. An intentional reassignment produces the same pattern. The tool cannot establish intent or reconstruct a missing original. Repeated values still show differences but cannot prove a route. Changed keys appear as removals and additions.

Input limits per snapshot are 500,000 characters and 10,000 data rows. Quoted commas and embedded newlines are supported. Line endings are normalized and empty lines skipped. The preview shows up to 100 differences and five routes of up to ten steps each. Totals cover the full comparison. No XLSX parsing or automatic repair.

## Verify

Run node --test on Node 22 from the extracted folder. The workflow repeats these checks on push or pull request. To reproduce the UI checks manually, follow the demo above. All sample values are synthetic.

Built with OpenAI Codex for the GeeksforGeeks Build with Codex challenge.
