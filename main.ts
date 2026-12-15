// One Spreadsheet Formula That Saves an Hour: unpaid-invoice finder.
// Gate-checked at 985/1000 characters; keep the entry text verbatim.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const entry = [
  "Find every unpaid invoice (Google Sheets)",
  "",
  "1) Formula - paste in C2:",
  '=IFERROR(SORT(UNIQUE(FILTER(A2:A,(A2:A<>"")*ISNA(MATCH(A2:A,B2:B,0))))),"All matched")',
  "",
  "2) Example:",
  "Invoiced (A) | Paid (B) | Result (C2)",
  "INV-104 | INV-101 | INV-102",
  "INV-101 | INV-103 | INV-104",
  "INV-103 | |",
  "INV-102 | |",
  "INV-104 | |",
  "",
  "3) When to use: reconciling 800 invoiced IDs against payments - one paste, no drag-down, replaces Ctrl+F on every row; new rows update it, duplicates/blanks removed, sorted.",
  "",
  "4) Error checklist:",
  "- Wrong range: start at row 2, skipping headers (A/B swapped reverses the answer); formula goes in empty C2, never A/B - clear C3:C or the spill shows #REF!.",
  '- Text vs number: "104" will not match 104, and "INV-104 " will not match "INV-104" - match types (VALUE/format), trim stray spaces.',
  '- Empty cells: blank A rows are ignored; if nothing is missing you get "All matched", not #N/A.',
  "- Keep the ,0 in MATCH for exact match; in semicolon locales, swap the formula's commas for semicolons.",
].join("\n");

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), entry + "\n", "utf8");
console.log(entry);
