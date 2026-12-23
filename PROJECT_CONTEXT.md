# A Company's Story • Cumulative project context

**FileSure India | AI Builder Internship | 23 December 2026 IST**  
**Current phase — Phase 5 frontend complete.** See section 13 for the interactive report, checks and remaining review.

**Phase 1 record — Workspace setup, data analysis and independent review.** The documentation and numerical review are complete. Development is paused for human review. No application exists yet.

## Review summary

Tarangini Packaging Private Limited is fictional. Its first supplied accounts show a loss of INR 310,000. It then reported two profitable years before a loss of INR 2,260,000 in 2019-20. The next available accounts, revised for 2021-22, show profit of INR 2,980,000. The exact year of recovery is unknown. The 2024-25 accounts show the highest reported revenue (INR 112,460,000) and profit (INR 10,230,000) in the extract, with a 9.10% margin.

**Main review decision** — S1239's declared lakhs imply revenue of INR 891,000 between INR 63,800,000 and INR 112,460,000. A different unit could explain the swing. The file cannot establish that correction. Retain the declared amounts and flag comparisons. The two loan filings also fail to establish a reliable debt balance.

**Status key** — Verified items were observed in the workspace, source or calculations. Proposed choices are used to illustrate a reviewable interpretation, with no code or source edits implementing them. Assumptions remain open until confirmed.

## 1. Assignment, goals and limits

Build a single polished, responsive webpage that tells a fictional Indian company's story year by year from statutory filings. A business owner should be able to understand the story within one minute. The experience should also suit chartered accountants and lawyers. The project must be easy to explain in a live technical interview and proportionate to a three-hour assignment.

- Visualize changes in revenue and profit, including losses. Connect financial years with material business events. Surface hidden problems and explain how each was handled in plain language with original evidence.
- Give design and engineering equal weight. Support desktop and mobile equally. Handle empty, incorrect and excessively long inputs. The input mechanism and UI references have not been agreed.
- Eventually maintain a public GitHub repository and deploy publicly with free hosting. Preserve original, unedited AI conversations separately for the mandatory submission. Keep credentials, sensitive information and private access links out of logs and public materials.
- Work incrementally with readable, reusable code, minimal dependencies and no unrelated refactoring. Minimize repeated modifications, test assumptions, explain key decisions and retain genuine mistakes and their corrections. Use meaningful milestone commits later. Never rewrite Git history to conceal development.
- Use the existing local Windows machine and D drive only for project work, dependencies, build outputs, temporary files and configurable package caches. Preserve files and the dataset. No cloud or virtual workspace, project writes on C or changes to global configuration.
- **Phase 1 boundary** — No installation, upgrade, scaffolding, UI implementation, new Git repository, commit, push, deployment or new development. Prompt 01A requested setup, analysis and documentation. The follow-up, logged as 01B, requested this self-contained report, an updated log and opening its folder in Explorer. Stop for review.

## 2. Workspace and file inventory • verified

At the initial check, `D:\` was a ready, fixed NTFS drive and `D:\FileSure` did not exist. The source was verified before the local project directory was created. The follow-up arrived during initialization, before a previous context file existed. Both requests are covered by this single cumulative file. No earlier project content was overwritten.

```text
D:\FileSure\
├── AGENTS.md
├── PROJECT_CONTEXT.md
├── data\
│   └── filings.json
└── docs\
    ├── DATA_ANALYSIS.md
    └── PROMPT_LOG.md
```

| Path relative to the project | Phase 1 action and purpose |
|---|---|
| `AGENTS.md` | Created standing instructions. Every session must read this context before development. |
| `PROJECT_CONTEXT.md` | Created this cumulative handoff and incorporated 01B here. Keep this as the sole progress report. |
| `data\filings.json` | Created an unchanged copy. Never edit it. |
| `docs\DATA_ANALYSIS.md` | Created the requested independent audit worksheet with the record registers, calculations, proposed handling and verification procedure. |
| `docs\PROMPT_LOG.md` | Created an append-only chronological log for original prompts, actions, decisions, checks and outstanding work. |

**Other locations** — The source `D:\DATA\PHOTOS\OSC1\Downloads\filings.json` and the original pasted attachment were read only. `D:\FileSure-private\chat-01.txt` is a private snapshot of the available user and assistant messages with the original pasted request, outside the project. Keep the original conversation for submission. The snapshot cannot include this turn's final reply in advance. `D:\FileSure-cache\node-compile-cache` holds only generated Node cache files from the tool check. Neither external folder belongs in the public repository.

### Tool checks

| Tool | Observed version | Check |
|---|---|---|
| Node.js | v24.13.0 | `node.exe --version` |
| npm | 11.6.2 | `npm.cmd --version` |
| Git | 2.52.0.windows.1 | `git.exe --version` |
| PowerShell | 7.6.9 | `$PSVersionTable.PSVersion`, analysis environment |

These are existing executables. No installs, upgrades, package manifests, lockfiles, dependencies, build products or Git changes were made. Version output does not establish future dependency compatibility, Git identity, hosting access or deployment readiness.

## 3. Complete data review

### Source structure and coverage

The root object has `company` = “Tarangini Packaging Private Limited”, `note` = “This company and every figure are made up.” and `filings` = an array. All 19 rows have a string `id`, a `form` discriminator, a `filed` date string and a `financial_year` string or explicit null. Row numbers below are **one-based source positions**. Together the two registers account for every row and every form-specific field.

- 19 rows, 18 distinct IDs, 8 form types. Ten Accounts rows, three Annual returns and six one-off events. Nine distinct Accounts IDs cover eight different FY labels across a nine-year span.
- The ten Accounts rows each have a recognized `unit`, numeric `revenue` and signed `profit`. Only S1171 has a filing-level `note`. No revenue is zero or negative. No financial amount is missing within these rows. Profit type, tax treatment and audit status are unspecified.
- Thirteen rows carry FY labels. Six event rows have null FY. The earliest and latest filing dates are 2016-07-11 and 2025-10-30. No event has a separate effective date. A filing date is evidence of a filing, not necessarily the underlying transaction date.

### Accounts register • all ten source rows

The two raw numeric columns use the original unit. INR and margin are derived. “Use” identifies a **proposed** display choice for this analysis only.

| Row | ID | Filed as supplied | FY | Unit | Raw revenue | Raw profit | Revenue INR | Profit INR | Margin | Use |
|---:|---|---|---|---|---:|---:|---:|---:|---:|---|
| 2 | S1014 | 2017-10-28 | 2016-17 | rupees | 1840000 | -310000 | 1,840,000 | -310,000 | -16.85% | First loss |
| 4 | S1042 | 2018-10-30 | 2017-18 | lakhs | 96.4 | 4.1 | 9,640,000 | 410,000 | 4.25% | Profit |
| 7 | S1081 | 29/10/2019 | 2018-19 | lakhs | 214.7 | 18.2 | 21,470,000 | 1,820,000 | 8.48% | Same filing as row 8 |
| 8 | S1081 | 2019-10-29 | 2018-19 | lakhs | 214.7 | 18.2 | 21,470,000 | 1,820,000 | 8.48% | One observation across both rows |
| 10 | S1129 | 2021-01-12 | 2019-20 | lakhs | 198.3 | -22.6 | 19,830,000 | -2,260,000 | -11.40% | Loss |
| 13 | S1166 | 2022-10-27 | 2021-22 | lakhs | 402.9 | 31.5 | 40,290,000 | 3,150,000 | 7.82% | Retain for comparison |
| 14 | S1171 | 2022-12-15 | 2021-22 | lakhs | 412.9 | 29.8 | 41,290,000 | 2,980,000 | 7.22% | Later, note = “Revised” |
| 16 | S1204 | 2023-10-29 | 2022-23 | crores | 6.38 | 0.54 | 63,800,000 | 5,400,000 | 8.46% | Convert crores |
| 18 | S1239 | 2024-10-30 | 2023-24 | lakhs | 8.91 | 0.77 | 891,000 | 77,000 | 8.64% | Flag declared scale |
| 19 | S1266 | 2025-10-30 | 2024-25 | lakhs | 1124.6 | 102.3 | 112,460,000 | 10,230,000 | 9.10% | Flag base-year comparison |

### Returns and events • nine other source rows, ordered by filing date

| Row | ID | Filed | FY | Form | Original form-specific evidence |
|---:|---|---|---|---|---|
| 1 | S1001 | 2016-07-11 | null | Incorporation | directors = [Meera Joshi, Arvind Rao], capital_inr = 100000 |
| 3 | S1015 | 2017-11-26 | 2016-17 | Annual return | shareholders = 2 |
| 5 | S1043 | 2018-11-29 | 2017-18 | Annual return | shareholders = 2 |
| 6 | S1077 | 2019-02-15 | null | Share allotment | shares = 15000, raised_inr = 4500000 |
| 15 | S1190 | 2019-06-30 | null | Loan repaid | lender = Sample Bank, amount_inr = 12000000 |
| 9 | S1102 | 2020-01-20 | null | Loan registered | lender = Sample Bank, amount_inr = 12000000 |
| 11 | S1130 | 2020-12-02 | null | Director left | name = Arvind Rao |
| 12 | S1131 | 2020-12-02 | null | Director joined | name = Farah Khan |
| 17 | S1205 | 2023-11-28 | 2022-23 | Annual return | shareholders = 5 |

## 4. Financial calculations

### Normalized year-wise financial table

Use the stated unit for both amounts. Multiply rupees by 1, lakhs by 100,000 and crores by 10,000,000. Fields ending in `_inr` are already rupees. Margin = 100 × signed profit ÷ revenue. Round only the displayed percentages to two decimals, with halfway cases rounded away from zero. A dash denotes unavailable data. The table is a provisional reading of the filings, with one observation per FY where possible.

| FY | Filing ID | Original unit | Revenue INR | Profit / loss INR | Margin | Data quality observation |
|---|---|---|---:|---:|---:|---|
| 2016-17 | S1014 | rupees | 1,840,000 | -310,000 | -16.85% | Loss, possibly short first period |
| 2017-18 | S1042 | lakhs | 9,640,000 | 410,000 | 4.25% | Change of scale, first reported profit |
| 2018-19 | S1081 | lakhs | 21,470,000 | 1,820,000 | 8.48% | Two equivalent records counted once |
| 2019-20 | S1129 | lakhs | 19,830,000 | -2,260,000 | -11.40% | Loss, filed in January 2021 |
| 2020-21 | — | — | — | — | — | No accounts supplied |
| 2021-22 | S1171 | lakhs | 41,290,000 | 2,980,000 | 7.22% | Revised, S1166 retained separately |
| 2022-23 | S1204 | crores | 63,800,000 | 5,400,000 | 8.46% | Only crore-denominated filing |
| 2023-24 | S1239 | lakhs | 891,000 | 77,000 | 8.64% | As filed, unit requires review |
| 2024-25 | S1266 | lakhs | 112,460,000 | 10,230,000 | 9.10% | Previous year's scale affects growth |

### Changes between adjacent reported years

Revenue change (%) = 100 × (current revenue − prior revenue) ÷ prior revenue. Profit change uses signed INR because percentages across losses can reverse the apparent direction. Margin change in percentage points (pp) uses unrounded margins. No annual comparison exists for the first observation, the gap or the first year after it.

| FY ending | Compared IDs | Δ Revenue INR | Δ Revenue % | Δ Profit INR | Δ Margin pp | Interpretation |
|---|---|---:|---:|---:|---:|---|
| 2018 | S1014 → S1042 | +7,800,000 | +423.91% | +720,000 | +21.10 | Caution on opening base |
| 2019 | S1042 → S1081 | +11,830,000 | +122.72% | +1,410,000 | +4.22 | Growth after conversion |
| 2020 | S1081 → S1129 | -1,640,000 | -7.64% | -4,080,000 | -19.87 | Reversal to loss |
| 2023 | S1171 → S1204 | +22,510,000 | +54.52% | +2,420,000 | +1.25 | Uses revised prior figures |
| 2024 | S1204 → S1239 | -62,909,000 | -98.60% | -5,323,000 | +0.18 | Mechanical result, scale uncertain |
| 2025 | S1239 → S1266 | +111,569,000 | +12,521.77% | +10,153,000 | +0.45 | Mechanical result, base uncertain |

## 5. Problems, uncertainty and handling

### Findings, business impact and proposed treatment

The registers above give the original fields for each ID. **Confirmed** refers to what the file or arithmetic establishes. **Suspected** refers to a possible explanation. Each recommendation below is a proposal for review. No records were changed and no product behavior has been implemented.

1. **Two representations of S1081 · confirmed.** Rows 7 and 8 have the same FY, form, ID and 214.7 / 18.2 lakhs. `29/10/2019` can only mean 29 October in the supported day-first format. It matches `2019-10-29`. The rows differ as strings but match on every field after parsing. Summing them would double revenue and profit. Accept only explicit, calendar-valid formats, preserve both source positions and display a single observation with a duplicate note. Never deduplicate on ID alone. Surface any mismatched payload as a conflict. Use a source position alongside the ID for raw row identity.

2. **Two versions for 2021-22 · confirmed, precedence proposed.** S1166 on 2022-10-27 reports 402.9 / 31.5 lakhs. S1171 on 2022-12-15 reports 412.9 / 29.8 lakhs with `note = Revised`. The revision raises revenue by INR 1,000,000 (+2.48%) while reducing profit by INR 170,000 and margin by 0.60 pp, from 7.82% to 7.22%. Picking the first filing overstates profitability. Use S1171 because of both its explicit label and later date. Expose S1166 and the difference. Neither sum nor average versions. There is no explicit supersedes ID. If revision evidence is ambiguous, flag it for review.

3. **Missing accounts for 2020-21 · confirmed coverage gap.** S1129 (2019-20, filed 2021-01-12) is followed in FY terms by S1166 and S1171 (2021-22). No ID or amounts exist for the missing FY. S1130 and S1131 are director events, not accounts. A zero, interpolation or a connecting line would invent performance. Show a labeled break and omit annual growth for 2020-21 and 2021-22. The extract cannot establish whether a filing was legally due, filed elsewhere or omitted.

4. **Mixed scales · confirmed.** S1014 uses rupees. S1042, both S1081 rows, S1129, S1166, S1171, S1239 and S1266 use lakhs. S1204 alone uses crores. Comparing 412.9 with 6.38 directly would turn actual reported growth of 54.52% into an apparent decline. Convert both amounts to a common INR basis before calculations, label chart units consistently and preserve raw numbers in the detail view. Reject unknown units as unresolved. Do not assume rupees.

5. **S1239 outlier · confirmed swing, suspected unit error only.** S1204 reports 6.38 / 0.54 crores, S1239 reports 8.91 / 0.77 lakhs, and S1266 reports 1124.6 / 102.3 lakhs. The stated scales produce a 98.60% revenue fall and then 12,521.77% growth. Margins remain 8.46%, 8.64% and 9.10%. A shared scale factor cancels from the margin, so this pattern cannot prove the unit is wrong. A genuine change also remains possible. Keep S1239 at its declared values with a prominent flag on both it and the subsequent comparison. Avoid collapse or rebound claims and headline growth rates dependent on it. Seek source clarification.
   
   **Sensitivity only, excluded from the baseline.** If *both* S1239 figures meant crores, they would become INR 89,100,000 and INR 7,700,000, each 100 times the stated result. Growth into and out of that year would be +39.66% and +26.22%. Margin would still be 8.64%. A smoother curve is insufficient evidence to relabel a filing.

6. **Loan sequence · confirmed dates, suspected relationship.** S1190 “Loan repaid” on 2019-06-30 precedes S1102 “Loan registered” on 2020-01-20 by 204 days. Both state Sample Bank and INR 12,000,000. There is no facility ID, transaction date or balance. They may relate to different loans or to different filing delays. Show both in filed-date order with a warning. Do not move a date, match solely on amount and lender, net the entries or claim the company became debt-free.

7. **Source order and date ties · confirmed.** The file reverses date order at rows 10→11 (S1129, 2021-01-12 → S1130, 2020-12-02) and 14→15 (S1171, 2022-12-15 → S1190, 2019-06-30). S1131 also predates S1129. S1130 and S1131 share 2020-12-02. IDs and positions do not establish event order. Sort a derived event list by calendar date with a stable source-position tie break. Group the two director changes on one day without claiming an intraday order or formal replacement. Keep date-only labels free of timezone shifts.

8. **Reporting periods differ from filing dates · confirmed, boundaries assumed.** S1001, S1077, S1102, S1130, S1131 and S1190 explicitly have null FY. Treat this as expected for these forms. Use their filing dates, leaving FY null. Group Accounts and Annual returns by their explicit FY start year. S1129 belongs to 2019-20 despite the January 2021 filing, later in the calendar than the other October or December account filings relative to FY end. All 13 FY-bearing rows are dated after the corresponding assumed 31 March close. No filing deadline or reason for the timing is given. Avoid any claim of noncompliance.

9. **Opening period and profit reversals · confirmed values, causes unknown.** S1001 was filed 2016-07-11, partway through a conventional April–March year. S1014 may cover fewer than 12 months. Exact operating dates are absent. Avoid annualizing or treating S1042's +423.91% growth as like-for-like without qualification. S1014 (−310,000 INR) becomes S1042 (+410,000 INR). S1081 (+1,820,000 INR) becomes S1129 (−2,260,000 INR) despite only a 7.64% revenue decline. Keep both losses, show a visible zero line and report signed changes. There is no evidence explaining expenses, a pandemic effect, borrowing impact or management causality.

10. **Shareholder coverage · confirmed sparse snapshots.** S1015 and S1043 report 2 each for 2016-17 and 2017-18. S1205 reports 5 for 2022-23. No Annual return is supplied for 2018-19, 2019-20, 2020-21, 2021-22, 2023-24 or 2024-25. The three additional holders are a net difference between observations. Do not fill intermediate years, describe five as the current count or attribute the change to S1077. Directors, shares and holders are different measures.

11. **Financing versus operations · confirmed distinction.** S1001 records capital INR 100,000, S1077 records 15,000 shares and INR 4,500,000 raised, and S1102 / S1190 each state INR 12,000,000. Adding these to sales would distort revenue. Show financing separately. There is insufficient information to infer a capital balance, ownership percentages, cash flow or outstanding debt. Use the source label “profit” without implying net profit after tax.

### Proposed validation and visualization safeguards

- Distinguish no dataset, an empty array, malformed JSON, an invalid record and an unknown form. Give an actionable message, retain the raw row reference and let valid unrelated records remain inspectable. Only expect fields appropriate to the form. Avoid coercing null, blank or invalid numeric text into zero.
- Validate dates, year syntax and consecutive FY suffixes, finite numeric values, recognized units and safe precision after scaling. Use exact decimal conversion or scaled integers. For zero or missing revenue, leave margin unavailable. For a missing, non-positive or non-adjacent base, suppress growth and explain why. Review negative revenue separately. Keep zero profit distinct from missing profit.
- Keep missing years and negative values visible. Use aligned scales or separate labeled panels so small profits and S1239 remain legible beside S1266. Include exact values in an accessible table. Use labels in addition to color and ensure mobile users can access every warning without hovering.
- Treat source text as plain text. Wrap long company names, IDs and notes. Provide expandable detail rather than losing evidence. If input is user-supplied, agree on supported formats and size limits before parsing. Do not assume the assignment requires a public uploader or invent a limit. Empty, invalid and long-input behavior is untested.

## 6. Engineering decisions and assumptions

**In effect.** The raw copy remains immutable. Analysis ran in memory using the existing local tools. The chronological and FY views are derived independently. The log records the two actual prompts and the context is the single resumption point. No implementation stack has been chosen.

**Proposed for later review.** A static client-side page with a small pure transformation step should suffice for 19 records. Separate parsing and validation, normalization, disclosure of issues and rendering so the financial logic can be tested without a browser. Preserve all source positions in the derived data. Avoid a database, authentication, backend services, microservices and runtime AI unless the brief changes.

| Candidate | Rationale and decision still needed |
|---|---|
| React, TypeScript, Vite | A small component model, typed filing variants and a static build could simplify the page. Confirm the combination after design review. |
| Tailwind CSS, Recharts, Lucide React | Optional styling, chart and icon tools. Check actual layout, accessible gap handling, negative values and mobile behavior before choosing each dependency. |
| Vitest | Candidate for regression tests against the expected numerical results and malformed fixtures. No tests installed. |
| GitHub, Vercel | A public GitHub repository is a future requirement. Vercel is one possible free hosting choice. No remote, account access or hosting terms verified. |

**Unverified assumptions.** The April–March FY convention is used only for interpreting labels and checking timing. The precise first reporting duration is unknown. S1171 probably supersedes S1166. S1239 may have an incorrect scale. S1190 and S1102 might concern the same loan. There is no basis for inventing unseen filings, dates, shareholder counts or explanations. A static supplied dataset may suffice, but the expected inputs need clarification.

## 7. Verification record and corrections

| Check actually run | Result |
|---|---|
| Local drive and access | D ready, fixed NTFS. Directory creation, copying, writing and reading succeeded. |
| Source and copy | Both 3,164 bytes. Both match the supplied SHA-256 below. Direct byte sequence comparison returned true. |
| JSON structure | Parsed successfully. 19 rows, 18 IDs, 8 form types, 10 Accounts, 3 Annual returns, 6 event rows, 8 reported FY labels in 9 slots. |
| Date checks | 18 ISO strings, one day-first string, all 19 calendar-valid. Two source-order reversals. Loan dates 204 days apart. The two normalized S1081 objects matched field for field. |
| Monetary checks | PowerShell Decimal multiplication and separate Node.js BigInt decimal shifting agreed for every Accounts row, including both S1081 rows and both 2021-22 filings. All ten margins, six adjacent-year comparisons and one revision comparison agreed. |
| Hypothetical unit check | Both methods yielded INR 89,100,000 and INR 7,700,000, 8.64% margin and changes of +39.66% and +26.22% for the alternative. No source correction applied. |
| Worksheet read-back | An independent comparison of saved tables with the JSON passed for all 19 source positions, all nine annual slots and all six adjacent-year comparisons. Margin was also recomputed from raw amounts without unit conversion. |
| Not tested | No application, UI, build, package installation, device, accessibility, end-user comprehension, hosting or deployment checks. These remain future work. |

**Expected and observed SHA-256**  
`ba2e47f2f4185975d3f34483f1397baf8e0a6db06c57d84d1baddd862dadff1c`

**Repeat the checks.** In PowerShell, use the following read-only commands. Stop and report any size or hash mismatch before further analysis. Check the source rows against sections 3–4 and use the same unit factors and signed margin formula. For an independent check, shift the raw decimal point by 0, 5 or 7 places and divide raw profit by raw revenue before rounding. Select the comparable FY rows only after reviewing duplicate and revision evidence.

```powershell
Set-Location -LiteralPath 'D:\FileSure'
$source = 'D:\DATA\PHOTOS\OSC1\Downloads\filings.json'
$copy = 'D:\FileSure\data\filings.json'
Get-Item -LiteralPath $source,$copy | Select-Object FullName,Length
Get-FileHash -LiteralPath $source,$copy -Algorithm SHA256
[System.Linq.Enumerable]::SequenceEqual([IO.File]::ReadAllBytes($source),[IO.File]::ReadAllBytes($copy))
$rows = (Get-Content -LiteralPath $copy -Raw -Encoding UTF8 | ConvertFrom-Json -DateKind String).filings
$rows | Group-Object form | Select-Object Name,Count
$rows | Group-Object id | Where-Object Count -gt 1
```

**Errors and corrections.** The version probe created a Node compile cache under the project because its temporary path was set to D. Automatic approval review rejected recursive removal as blocked by policy. The generated contents were checked and preserved in the dedicated D-drive cache directory instead (72 files, 249,608 bytes). Later analysis disabled Node compile caching per process. This kept the project tree clean without changing global settings. No source fingerprint failure or numerical disagreement occurred. The requested “existing” context had not yet been written when 01B arrived, so the two requests were consolidated without replacing a prior report.

## 8. Progress checklist and dependencies

### Completed for 01A and 01B

- [x] Verify local D access, inspect the initial state and create the requested directories.
- [x] Preserve the original and verify the unchanged local copy against both fingerprint criteria.
- [x] Check Node.js, npm and Git without changing installations.
- [x] Examine every record, document the company story, financial history, source anomalies and potential interpretation errors.
- [x] Produce normalized figures, preserve conflicting evidence and independently verify the arithmetic.
- [x] Establish permanent working instructions, cumulative context, data worksheet and chronological prompt log.
- [x] Incorporate the follow-up into this report. Keep all proposed handling distinguishable from completed work.

### Partial, blocked or pending

- [ ] **Partial** — A separate local conversation snapshot exists. The full unedited submission requires the original conversation including replies and any later sessions. Verify it at submission time.
- [ ] **Blocked on evidence** — S1239's intended unit, loan identity and event timing, missing years, the exact first period and a formal revision link cannot be independently established from this extract. Proceed later with disclosed uncertainty if no further evidence exists.
- [ ] **Waiting on review** — Approve or adjust the proposed decisions below. New development is paused by request. No technical blocker remains for reviewing Phase 1.
- [ ] **Future work** — Stack selection, input design, application development, testing, accessibility and responsive review, public repository, free deployment and final submission. No work on those phases has begun.

## 9. Human review and exact next steps

1. **Review the financial interpretation first.** Confirm counting S1081 once, preferring S1171 with S1166 visible, leaving 2020-21 blank and keeping S1239 as filed with both affected comparisons flagged. Decide whether the hypothetical scenario should remain analysis-only. The recommended default is analysis-only.
2. **Review the timeline.** Confirm use of explicit FY labels for accounts, filed dates for events, separate unresolved loan entries and sparse shareholder snapshots. Request source clarification for material uncertainties if available.
3. **Define the next phase after approval.** Review UI references and agree on the one-minute reading order, user input surface, mobile layout, chart units, warnings and accessible detail. Resolve whether input validation applies to a supplied file, pasted JSON, search or another control.
4. **Choose the minimum stack.** Compare the candidates against the agreed design and three-hour budget. Confirm the D-drive cache, temporary and build paths before package commands. Keep the current boundary until development is authorized.
5. **Only in a later authorized build phase**, verify the fingerprint again, then build and test normalization before the UI. Use the figures above as regression expectations. Include invalid dates, mismatched duplicate IDs, ambiguous revisions, missing and zero denominators, losses, extreme values, empty and long inputs. Keep synthetic cases separate from the source.
6. **Later delivery checks** should cover the one-minute story, mobile and desktop readability, keyboard access, financial accuracy, public-file privacy and the unedited conversation archive. Obtain authorization for repository and deployment actions. Append each prompt and update this file at each meaningful milestone.

**Stop here for Phase 1 review.**

## 10. Phase 2 • UI/UX research and design planning

**23 December 2026 IST · Prompts 02 and 02B · Planning complete, design approval pending.** Sections 1–9 preserve the Phase 1 record. The user authorized research, proposals, static previews and this cumulative handoff. **Delivered work** consists of documentation and four static designs. No application code was written. The proposed visual system, technology stack and data-handling rules have not been approved or implemented.

### 10.1 Requirements and completion

| Requirement | Actual result | Still to verify or decide |
|---|---|---|
| Explain the company, financial results and uncertainty to a business owner within 60 seconds | A timed reading sequence, sample copy and review questions are documented. | No timed reader trial yet. |
| Research eight design references and propose two original concepts | All eight public sources reviewed. Both concepts have a desktop and a mobile PNG. | User choice of A, B or the combination. |
| Plan overview, deterministic narrative, highlights, performance, journey, data quality and source records | All seven areas specified with filing examples and proposed interactions. | Approve the input scope and how to handle uncertainty. |
| Cover five screen widths, inclusive access and unusual input | Layouts, selected contrast calculations and failure states documented. | Real device, keyboard, assistive technology and reflow testing require an application. |
| Evaluate the proposed stack and separate calculations from presentation | Candidate tools assessed and a small component structure proposed. | No stack selected or installed. |
| Maintain the project record | Prompt 02 created the plan and previews. Prompt 02B expands section 10 and records the review in the log. | Wait for approval before development. |

### 10.2 Delivered files

- [Design plan](docs/UI_UX_PLAN.md) includes the timed reading sequence, eight reference families and direct URLs, two original design directions, the recommended combination, source-linked handling of uncertainty, responsive behavior, input states, proposed architecture and acceptance checks.
- [A desktop](docs/previews/A-desktop.png) (1440 × 1162) and [A mobile](docs/previews/A-mobile.png) (390 × 1350) use a results strip, aligned revenue and profit charts and filing warnings.
- [B desktop](docs/previews/B-desktop.png) (1440 × 1324) and [B mobile](docs/previews/B-mobile.png) (360 × 1560) lead with the business story and show labeled horizontal bars within a financial table.
- **Modified in both Phase 2 requests** — `D:\FileSure\PROJECT_CONTEXT.md` is the single cumulative handoff. `D:\FileSure\docs\PROMPT_LOG.md` records the original requests and work results in order. The second request changed only these two documents.
- **Preserved** — `AGENTS.md`, `docs\DATA_ANALYSIS.md`, `data\filings.json` and the original download. All new project files stayed under `D:\FileSure`. No package, repository or deployment changes.

### 10.3 Public research findings and reference URLs

The observations below come from the public material reviewed for Prompt 02. The last column describes proposed adaptations. Private dashboards, live CSS values and device-specific behavior were not inspected. No proprietary code, artwork or branding was copied.

| Public material reviewed | Evidence from the reference | Decision for this project |
|---|---|---|
| [FileSure company profile walkthrough](https://www.filesure.in/) | Its company example separates overview, directors, financials, charges, documents and annual filings. It distinguishes computed totals from filing data. | Start with company identity. Label margin as calculated in the detail. Link unusual values to the actual records. Keep the five destinations that matter here. |
| [Screener company page](https://www.screener.in/company/TCS/consolidated/) | Compact section links lead from summary to statements and documents. The profit and loss table declares its currency scale and aligns periods. | Always show the unit and reporting window. Put years down the table so nine years fit on a phone. Omit trading controls and peer comparisons. |
| [Tofler public company example](https://www.tofler.in/tata-electronics-private-limited/company/U31100KA2020PTC133739) | A short profile places incorporation, capital and directors alongside company identity. | Use the incorporation filing as context. Put directors and capital in the journey. Do not invent a CIN, status, address or current board. |
| [Stripe Dashboard guide](https://docs.stripe.com/dashboard/basics) | The documented Home view pairs performance charts with important notices. | Place the unit warning next to the figures it qualifies. Keep explanations available without a modal or hover. |
| [Vercel dashboard navigation](https://vercel.com/changelog/dashboard-navigation-redesign-rollout) and [Geist typography](https://vercel.com/geist/typography) | Navigation prioritizes frequent tasks and adapts for one-handed mobile use. Type roles combine size, weight, tracking and leading. | Desktop section links become one reachable Sections disclosure on narrow screens. Use a few repeatable text roles. A persistent sidebar would use space needed by the figures. |
| [Linear redesign account](https://linear.app/now/how-we-redesigned-the-linear-ui) | The design team aligned icons, tabs and labels and refined the hierarchy of surfaces. | Share left edges, align amount baselines, keep separators subtle and reserve stronger emphasis for decisions and selected years. |
| [shadcn/ui charts](https://ui.shadcn.com/docs/components/base/chart) and [typesetting](https://ui.shadcn.com/docs/typeset) | The examples establish container height, tick formatting, accessibility options, tooltip content and consistent text spacing. | Give the chart a predictable height and unify the value, label and unit in the tooltip. Keep a separate semantic table and visible notes. |
| [Tremor bar chart examples](https://www.tremor.so/docs/visualizations/bar-chart) | Examples demonstrate category series, custom value formatters, axis labels and compact ticks. | Use one Indian currency formatter, shortened FY ticks and exact amounts in year details. Nine fixed periods do not justify a full dashboard library. |

### 10.4 Proposed concepts and visual system

#### A · Financial dashboard

**Order.** Company identity → latest results → paired charts and interpretation → selected journey events → handling notes → source records.

- **Desktop.** A white navigation bar sits above a lightly tinted canvas. Use a centered 1,200 px content width. The heading and filing metadata align with one four-part results strip. Below, a 782 px chart and 394 px notes column share a 24 px gap. The side column combines one business insight with unit and loan warnings. A short horizontal timeline leads to all records.
- **Mobile.** Replace the link row with Sections. Wrap the full name, use two columns for the four metrics, then show the unit warning, full-width chart pair, summary and stacked disclosures. No carousel.
- **Visual language.** Background `#F5F7FB`, surfaces `#FFFFFF`, ink `#18243B`, secondary text `#526079`, violet `#6044C3`, border `#DDE2EC`. Positive profit `#087453`, loss `#B33843`, warning `#8C500D` on `#FFF5E1`. Use Segoe UI or system sans with tabular figures. Company name 34/42 desktop and 26/32 mobile. Figures 34/42 and 24/30. Body 16/24. Labels 14/20. Measurements are size/line height in px.
- **Chart.** Two vertically aligned column plots share nine financial-year slots with different, clearly labeled y scales. A gap, revision and questioned unit have persistent markers. See section 10.5.
- **Fit.** Strong for accountants checking results quickly. The dashboard makes the latest performance and two risks easy to scan. A reader may skip the early story, especially on mobile, and small amounts need a table.

#### B · Narrative company profile

**Order.** Company identity → short story and latest figures → year-by-year results → explanation of the unusual dip → dated journey → data notes and originals.

- **Desktop.** A compact editorial masthead and thin rules frame a 1,128 px page. Set the story on the left with a narrow, right-aligned financial summary. Under it, give every FY a full row, including the gap. Keep filing notes aligned in a final column. This direction uses whitespace and rules in place of separate panels.
- **Mobile.** Start with a Data notes shortcut, name and short paragraphs. Follow with the result strip and three columns for FY, revenue and profit. Move filing notes under the rows or to explained symbols. The narrative leads even when the chart is below the first screen.
- **Visual language.** Warm paper `#FFFEFC`, white detail surface `#FFFFFF`, ink `#202638`, secondary `#555C6D`, plum `#614692`, rules `#DEDFE4`. Profit `#087453`, loss `#B33843` and warning `#8C500D` on `#FFF5E1`. Georgia for the name at 43/52 or 29/36 and section titles at 30/38 or 23/30. Segoe UI for 18–21 px desktop story text, 17/24 mobile, 14–16 px tabular amounts.
- **Chart.** Small horizontal bars inside separate revenue and profit columns. Each row has its own printed values. Profit bars extend left for losses and right for profits. Compare lengths within each column. At the narrowest widths, keep the numbers and drop decorative bars if they crowd them.
- **Fit.** Strongest storytelling and precise year lookup. This takes longer to scan for changes and places the unit explanation relatively late. Tiny values can disappear visually in narrow bars.

### 10.5 Recommended experience and financial presentation

**Combine B’s opening story and year table with A’s navigation, results strip and paired charts.** A makes the latest results easy to compare, but its story can be missed on a phone. B makes the recovery gap understandable, but its unit warning comes late. Bringing the warning forward and offering the table on demand preserves both a quick scan and an exact reading. The four PNGs show the two alternatives. The combination is a recommendation only.

| Time budget | Reader's question | Answer and location |
|---|---|---|
| 0–10 s | Which company, how recent, is this real? | Full name, fictional-data label, incorporation filing and latest reporting FY in the header. |
| 10–20 s | How did it end up? | FY 2024–25 revenue ₹11.25 Cr, profit ₹1.02 Cr, margin 9.10%. Eight of nine years have accounts. |
| 20–35 s | What changed? | Two losses, then reported profits after a gap. Charts share the year positions. FY 2020–21 has no accounts here. |
| 35–45 s | Can I trust the trend? | The FY 2023–24 unit needs checking. No headline growth percentage. The loan chronology is unresolved. |
| 45–60 s | What supports that? | Jump to the dated journey, the explanation for a flag or its original filing. |

**Proposed page structure**

1. **Overview and summary.** Display the full legal name and a clear fictional-data label, “Incorporation filed 11 July 2016”, FY 2016–17 through FY 2024–25 and the latest filing date, 30 October 2025. Keep the opening under 60 words. Generate sentences deterministically from ordered signed results, consecutive profitable years and gaps. Do not infer causes or call an external AI API.
2. **Highlights.** For S1266 show revenue ₹11.25 Cr, profit ₹1.02 Cr, calculated margin 9.10% and 8 of 9 years reported. Use exact ₹11,24,60,000 revenue and ₹1,02,30,000 profit to calculate the ratio. Use `en-IN` grouping in detail. Never mix years in one set of figures. Place the S1239 warning ahead of any comparison.
3. **Performance.** Use separate vertically aligned revenue and profit columns in ₹ lakh. The common nine FY positions make changes comparable while independent labeled scales keep small losses visible. A shared scale would compress a ₹3.1 lakh loss against ₹1,124.6 lakh of revenue. Start revenue at zero with ticks 0, 600 and 1,200. For profit use −30, 0, 60 and 120, with signed losses below zero. Avoid dual-axis overlays, inflated minimum bar heights and lines crossing the missing year.
4. **Detail.** On pointer hover or keyboard focus, show the full FY, exact values, margin, filing IDs and warning for both plots together. Support Escape. On phones show an inline selection with previous and next year buttons. The expandable semantic table contains every year including the gap, signed values, margin, status and source links. It remains available if the chart fails. See [W3C guidance on complex images](https://www.w3.org/WAI/tutorials/images/complex/) for equivalent text and tabular detail.
5. **Journey.** Sort a copy by calendar filing date, using original position for ties. Keep reporting FY separate. Include incorporation, accounts, annual returns, share allotment, both loan filings and the same-day director changes. Keep shareholder snapshots separate from operating performance. Do not label an incorporation filing as proof of an effective date.
6. **Data quality and sources.** Show what was found, its business impact, how it was handled and a link to evidence. Keep both open questions visible. Provide a compact disclosure for all 19 raw records in original order with unique row anchors, IDs, raw fields and a separate normalized explanation. Do not hide essential warnings behind hover.

| Evidence | Proposed visible treatment |
|---|---|
| **Suspected unit problem** · S1239 between S1204 and S1266 | Retain ₹8.91 lakh revenue and ₹0.77 lakh profit. Add a symbol and “Check unit”. Withhold both growth rates. Keep the hypothetical crore scenario in analysis only. |
| **Unresolved loan identity** · S1190 and S1102 | Display both dates and the 204-day reversal. Matching lender and amount cannot establish outstanding debt. |
| **Confirmed duplicate and date variation** · S1081 rows 7 and 8 | Match all normalized fields, count once and expose both original date strings. |
| **Confirmed revision, proposed precedence** · S1166 and S1171 | Label FY 2021–22 “Revised”. Show the later S1171 with S1166 available and explain revenue rose ₹10 lakh while profit fell ₹1.7 lakh between versions. |
| **Coverage gap** · no FY 2020–21 accounts | Show a hatched slot with “No accounts supplied”. Never plot zero, connect across the gap or infer when profit returned. |
| **Confirmed mixed scales and ordering** · S1014, S1204, other accounts, S1129, S1130, S1131, S1190 | Convert declared rupees, lakhs and crores consistently. Preserve the raw scale and sort parsed dates separately from FY labels. |

### 10.6 Responsive, accessibility and input proposals

For the combined direction, desktop places the story beside the latest results with a full-width warning above performance. Mobile orders the full name, latest figures, warning, narrative and charts vertically. Use a light neutral background and white surfaces with restrained accents, borders and limited shadows. No decorative animation, glass effects or oversized headings.

| Viewport | Layout decision | Check |
|---|---|---|
| 360 px | 16 px side margins, 328 px usable. Two-by-two highlights. One chart column and compact year-end labels. B uses 18 px margins and a three-column ledger. | Test the full company name, three-line warning, negative sign and exact rupee amounts. Replace crowded bars with text. |
| 390 px | 16 px margins, 358 px usable. One column with 16 px panel padding. Inline year readout and two large navigation controls. | Verify the last year and selected note stay inside the viewport. |
| 768 px | 24 px margins, 720 px usable. Story then results, four results across if they fit. Full-width chart pair. Journey and notes stack. | Switch to the Sections disclosure whenever links wrap. Return to a two-by-two strip at larger text sizes. |
| 1366 px | Center up to 1,200 px with 83 px outer margins. Story and results share the first row. Use a roughly two-thirds chart column with notes alongside. | At 768 px height, keep the key figures and warning near the top. Allow natural scrolling to the journey. |
| 1440 px and up | Cap A at 1,200 px, B at 1,128 px. Maintain text measure near 60–70 characters. Use four milestone columns above the full date list. | Wider screens add margins. Avoid stretching text and charts indefinitely. |

- Use a 4 px spacing base with 8, 12, 16, 24, 32 and 48 px steps. Panel padding 16–28 px, 1 px borders and 10–14 px radii for A. Use whitespace and rules for B. No decorative motion or elevation. Use small original line icons with accompanying text. Decorative icons are hidden from assistive technology.
- Set grid children to shrink, wrap unbroken text, let the company name grow without clipping, and use flexible headings and right-aligned tabular numbers. Break long figures onto their own line before reducing type size. Do not force the document to scroll horizontally. Test at 320 CSS px and 200% text zoom too.
- Use native headings, buttons, links, table headers and disclosure summaries. Preserve reading order across layouts. Give controls 44 × 44 px where practical, a visible 2 px focus ring with separation and enough offset below any header. Provide keyboard access to the same evidence as pointer users. No color-only state or hover-only content.
- Follow [WCAG 2.2 quick reference](https://www.w3.org/WAI/WCAG22/quickref/) as an implementation target. Aim for at least 4.5:1 normal text and 3:1 for meaningful graphics, controls and large text. **Calculated palette samples** on white for A are ink 15.51:1, violet 6.75:1, profit 5.78:1 and loss 5.89:1. Secondary text on A’s canvas is 5.92:1. Amber on cream is 5.94:1. B’s ink, secondary and plum on warm paper are 14.93:1, 6.64:1 and 7.44:1. These checks cover selected color pairs. Browser focus, touch, reflow and screen-reader behavior remain untested.

**Input behavior.** A valid empty extract shows “No filings available”. Malformed JSON gets a distinct plain-language error. Retain useful valid events and rows. Leave missing amounts unavailable and treat zero as a real value. Preserve losses. Omit margin for missing or zero revenue. Quarantine unknown scales, unsafe numbers and unresolved conflicts from calculations and keep their raw evidence. Put invalid dates in a separate undated group. Wrap long names and IDs and expand long notes as escaped text. Flat series and single years require a zero baseline without fabricated trends. The public input surface remains undecided.

### 10.7 Proposed stack, architecture and boundaries

| Candidate | Recommendation and trade-off |
|---|---|
| React | Keep for shared selected-year state, coordinated highlights and disclosures. A router and global state store offer little value on one page. |
| TypeScript | Keep to distinguish filing types, missing observations and unresolved values. Validate unknown input at runtime. |
| Vite | Keep for a small static build. Run type checking separately because [Vite transpiles TypeScript](https://vite.dev/guide/features.html#typescript). |
| Tailwind CSS | Defer. A single stylesheet with named color, spacing and type variables is sufficient for this design. |
| Recharts | Defer initially. Nine slots and two linear plots need few shapes. Reconsider if responsive axes, keyboard interaction or tooltip layout cannot be completed reliably within the time budget. Do not build a general chart framework. |
| Lucide React | Defer. Use labeled native disclosures and a few original inline symbols. Revisit if the icon set grows. |
| Vitest | Use as the test-only dependency for high-risk calculations and selection rules. Its [Vite integration](https://vitest.dev/guide/why.html) allows shared tooling. |
| Vercel | Possible later static hosting. Recheck [Hobby eligibility and limits](https://vercel.com/docs/plans/hobby) for the actual submission before choosing a free plan. No hosting decision or deployment in this phase. |

**Proposed data flow.** Read the bundled JSON as text → parse and validate form-specific fields while retaining row positions → parse filing dates and FY independently → convert units with checked, precise arithmetic → compare duplicate payloads, resolve revisions and insert gaps → derive the FY series and a separate event chronology → compute highlights, plain-language statements, warnings and source links once. Keep financial rules and formatting in testable functions. Round only for display. Pass the same model to the chart, table and year detail.

| Proposed component | Responsibility |
|---|---|
| `App` | Compose one page and coordinate the selected FY and disclosures. No router or global state library. |
| `CompanyOverview` | Render the fictional-data notice, identity, `Story` and `Highlights`. |
| `Performance` | Render two simple inline SVG plots, `YearDetail` and `FinancialTable`. Use CSS and native controls. |
| `Journey` | Present events in filing order and label FY separately. |
| `DataQuality` | Show confirmed observations and open questions, their impact and handling. |
| `SourceRecords` | Reveal the original record behind each disclosure, including duplicate rows. |

React and React DOM would be the only planned runtime packages. TypeScript, Vite, the React integration, type declarations and Vitest would be development tools. No backend, database, login, external AI or analytics service is proposed. No component named here exists in production code.

### 10.8 Verified results and limitations

- Reverified the original and local JSON fingerprints and both Phase 1 reports against the data. The Phase 2 table passed all nine period checks, including eight reported revenue/profit pairs, eight margins and one gap. Every ID appears in the plan. All four PNGs passed integrity and dimension checks.
- Public material from FileSure, Screener, Tofler, Stripe, Vercel, Linear, shadcn/ui and Tremor was reviewed. Dashboard research relied on public documentation. An unavailable Vercel route was replaced with the public navigation release and design system. No signed-in account access or pixel inspection of those products.
- An early web result reader expected structured content and was adjusted to read the returned text. A console probe could not print ₹ with the default encoding. Process-local UTF-8 resolved this. Initial A mockups crowded the profit heading against the first tick. The label and chart spacing were corrected and inspected. B’s final section was given more bottom space.
- Selected text color pairs exceed 4.5:1 by calculation. Previews are static. No keyboard, screen reader, device, touch, browser reflow, build or timed comprehension test has occurred. The tablet and laptop treatments at 768 and 1366 px are specifications only.
- The prior private snapshot outside the project was left untouched per the current path restriction. Retain the original Codex conversation. The complete unedited submission still needs verification at the end of the project.

The documentation follow-up rechecked both 3,164-byte files, their SHA-256 and byte equality, both Phase 1 tables against 19 records, nine FY slots and six adjacent changes, the Phase 2 figures and all four PNGs. Prompt 02 was found verbatim in the existing log. No independent review by customers or approval of the recommendations has been recorded.

### 10.9 Decisions awaiting approval

- **Design** — Choose A, B or the recommended combined direction, including the chart pair, visible warning and optional exact-value table.
- **Input scope** — Confirm a bundled extract only or identify any intended user input. No public upload is assumed.
- **Evidence handling** — Confirm the proposed revision precedence, duplicate and missing-year display, stated-unit warning and unresolved loan presentation. Approval of display rules cannot establish the intended unit or loan identity.
- **Tooling** — Confirm the minimum React and TypeScript stack above. Free hosting and any public repository operations remain separate later decisions.

### 10.10 Exact next phase • Phase 3 — Project setup and tested financial data processing

**Proposed next milestone, awaiting explicit implementation approval.** No Phase 3 action has started.

1. Re-read the standing instructions and this handoff, verify D-drive paths, package caches and the unchanged fingerprint, then record the approved scope and stack.
2. Once authorized, initialize only the agreed local tooling, with project files, temporary files and configurable caches on D. Keep both source files immutable.
3. Build and test the pure data pipeline first. Use section 4 and the design plan’s acceptance table as expected outputs. Include both S1081 sources, the revision, missing FY, negative values, uncertain unit, loan order, invalid inputs and long text.
4. Demonstrate one consistent model with 19 traceable records, nine annual slots, eight reported results, correct margins and warnings, and no fabricated comparisons. Record test evidence and open issues in this context and append the prompt log.

**Exit criterion** — An independently checkable data model and passing agreed tests before visual implementation. Interface construction, real-device accessibility checks, the 60-second reader trial and public delivery remain later milestones. Stop now for user review.

## 11. Phase 3 • Dashboard foundation, navigation and responsive layout

**23 December 2026 IST · Prompt 03 · Local visual review ready.** This request supersedes the proposed Phase 3 scope in section 10.10. The user selected Concept A’s dashboard and Concept B’s storytelling. They authorized React, TypeScript, Vite and the page foundation only. Financial processing, charts and remaining product features were deferred. The Phase 2 plan and PNGs remain the original design record.

### 11.1 Decisions and implementation

- **Reference actually inspected** — [User’s React portfolio](https://my-portfolio-seven-teal-k006lqfw94.vercel.app/), including its hero and Skills section. Adapted bold Inter typography, a compact sticky header, active red underline, dark surfaces, pill-shaped navigation, gentle transitions and restrained red light. The carton illustration and geometric mark are original local SVGs. No personal portfolio content or third-party brand assets were embedded.
- **Approved palette** — Primary `#FF2A2A`, page `#000000`, sections `#0A0A0A`, cards `#0F0F0F`, gradient `#141414` to `#1F1F1F`. Central CSS variables also define neutral text colors, a lighter red for small highlights, focus, spacing, radius and timing. Inter variable Latin is served locally with system fallbacks for uncovered glyphs.
- **Shell** — A single-page layout presents the company opening and a compact financial snapshot, followed by space for a journey, data quality and source records. Overview, Financials, Journey, Data quality and Source records are working fragment links. The active style reflects the selected URL fragment. A skip link and Back to top support keyboard navigation. The mobile disclosure closes on section selection, Escape, outside pointer or focus change. Escape returns focus to its button.
- **Adaptation** — Desktop uses a two-column opening and four-column snapshot. Below 56rem the menu collapses and the snapshot becomes two columns. Below 44rem the opening and lower panels stack. The menu can scroll on low-height screens. Smooth scrolling, the entrance effect and transitions respect reduced motion.
- **Static preview boundary** — `src/preview.ts` contains hand-selected text and example figures from the verified worksheet for sizing and visual review. The visible layout notice identifies the fictional preview. The page does not import or parse the JSON, calculate results, draw financial charts, generate narrative, construct an interactive timeline, process data issues or expose a record viewer. The source link goes to a summary slot. Current figures do not update if the JSON changes. The underlying data interpretations remain provisional.

### 11.2 Files and environment

| New path under `D:\FileSure` | Purpose |
|---|---|
| `package.json`, `package-lock.json` | Scripts, pinned direct packages and reproducible dependency resolution |
| `tsconfig.json`, `vite.config.ts`, `index.html`, `.gitignore` | Strict TypeScript, local Vite configuration, document shell and generated-file exclusions |
| `src/main.tsx`, `src/App.tsx` | React root, Overview, Snapshot and reusable StoryPanel composition |
| `src/components/Header.tsx`, `src/components/Icon.tsx` | Responsive header, hash navigation and reusable line icons |
| `src/preview.ts`, `src/styles.css` | Replaceable static copy and centralized responsive styles |
| `src/assets/carton.svg`, `public/mark.svg` | Original packaging artwork and site mark |
| `node_modules/`, `node_modules/.vite/`, `dist/` | Local dependencies, Vite cache and verified build output, excluded from Git |

**Modified existing files** — Only this cumulative context and the append-only `docs/PROMPT_LOG.md`. Source data, `AGENTS.md`, the data worksheet, design plan and early previews were retained. No global settings were changed. No commit, push, remote setup or deployment.

**Installed** — React and React DOM 19.3.1, @fontsource-variable/inter 5.3.2, TypeScript 6.0.3, Vite 8.4.5, @vitejs/plugin-react 6.4.0, @types/react 19.3.4 and @types/react-dom 19.3.0. No chart, router, CSS framework, animation library, external AI service or test runner was added.

### 11.3 Local review and verification

[Open the running preview](http://127.0.0.1:5173/). Vite was started on loopback only. Check availability before launching a new process in a future session. The current development session is temporary. To restart if needed, use these process-local PowerShell settings from the existing installation. Use `npm.cmd run build` in the same environment to type-check and build.

```powershell
Set-Location -LiteralPath 'D:\FileSure'
$env:npm_config_cache = 'D:\FileSure-cache\npm'
$env:TEMP = 'D:\FileSure-cache\temp'
$env:TMP = $env:TEMP
$env:NODE_DISABLE_COMPILE_CACHE = '1'
npm.cmd run dev -- --port 5173 --strictPort
```

- Both `npm.cmd run build` runs passed, including `tsc --noEmit` and Vite production bundling. The final build transformed 20 modules and emitted the HTML, CSS, JS, local font and artwork in `dist`. The running dev server returned HTTP 200. The package tree was checked with `npm.cmd ls --depth=0`.
- In-browser checks at 360, 390, 768, 1366 and 1440 px and 667 × 320 landscape found no document-level horizontal overflow. Tested all five fragment destinations and their active states, mobile menu opening and closing, Escape focus return, Back to top and access to the last menu item on a short viewport. Browser logs showed no errors or warnings during the check. These were browser viewport tests. Physical device, screen reader, formal accessibility and timed reader testing remain pending.
- Source and project JSON still match by byte sequence and supplied SHA-256. The original instructions, worksheet and design plan retained their pre-phase hashes.
- **Issues and corrections** — The text-only portfolio lookup failed, so the live site was reviewed visually in the browser. The installed font package did not contain a standalone `latin.css`. A local `@font-face` rule loads its actual WOFF2 file. The desktop opening left a single trailing word during review. Shortened the paragraph and enabled better line wrapping. Added vertical menu scrolling and checked that Source records remained reachable at a height of 320 px.

### 11.4 Next phase proposed, awaiting authorization

Review the rendered shell first. Phase 4 should replace static preview values with a tested, read-only financial model before implementing charts. Confirm the supplied-file scope and proposed handling of S1081, S1166/S1171, FY 2020–21, S1239 and the loan chronology. Verify the fingerprint and D-drive process settings first. Cover all 19 rows, 9 FY slots, 8 results and margins, invalid values and conflicts. Defer chart rendering, full journey and source inspection until their respective implementation steps. Continue the unedited conversation archive requirement separately. No commit, push or deployment is authorized.

## 12. Phase 4 • Filing validation and financial calculations

**23 December 2026 IST · Prompt 04 · Implemented and verified in isolation.** The user authorized the calculation layer and focused Vitest tests. They explicitly deferred dashboard work, charts and delivery actions. The earlier suggestion to replace the preview is deferred until UI integration is authorized.

### 12.1 Entry points and files

| File | Work completed |
|---|---|
| `src/data/source.ts` | `loadCompanyReport()` reads the original `data/filings.json` through Vite’s raw-text import. The adapter has no React dependency. |
| `src/data/report.ts` | `parseFilings(json)` handles text. `processFilings(input)` handles unknown parsed input. Returns source rows, normalized records, a dated timeline, undated filings, FY selections, quality findings, counts and the latest FY. |
| `src/data/filings.ts` | Typed variants for the eight forms, field and calendar checks, FY parsing and structured findings. |
| `src/data/finance.ts` | Unit validation, INR conversion, signed margins and period changes. |
| `src/data/report.test.ts` | 32 Vitest cases using the real file and synthetic edge cases. |
| `package.json` and `package-lock.json` | Added Vitest 4.1.12 as a development dependency and scripts `npm.cmd test` and `npm.cmd run typecheck`. No new runtime package. |
| `PROJECT_CONTEXT.md` and `docs/PROMPT_LOG.md` | Updated current status, recorded decisions, checks, error correction and the original prompt. |

Local dependencies and generated caches remained on D. The production build regenerated `dist/`. The browser shell still consumes `src/preview.ts`. The data module is exercised through tests and a separate Vite module run. The existing webpage does not yet display live calculations.

### 12.2 Processing decisions and evidence

- **Validation.** Malformed text raises a JSON syntax error. An invalid root raises TypeError. An empty filings array yields no years and a null latest result. Invalid rows remain in `records` with one-based references. Multiple findings can describe one row. An invalid date can leave an otherwise usable FY statement in `undated`. Invalid amounts are null independently. A missing or invalid unit withholds both INR amounts. No string-to-number or blank-to-zero coercion.
- **Calendar and source order.** Parse strict ISO and day-first calendar dates. FY suffixes must follow the start year. Order a separate timeline by date and original position, keeping the two 2 December 2020 events stable. Preserve source positions and explicitly distinguish filing date from FY.
- **Duplicates and revisions.** Compare the full payload after normalizing the date. S1081 rows 7 and 8 remain inspectable and contribute one observation. Conflicting IDs are withheld. For a contested year, select only a uniquely latest dated statement explicitly marked Revised when all dates are known. FY 2021–22 uses S1171 and retains S1166 in `candidates`. Unresolved choices remain conflicts.
- **Coverage.** Generate slots between valid account FYs. FY 2020–21 has status `missing` and null values. An FY with a selected statement counts as reported even when one field is unavailable. A span over 100 years is flagged and kept sparse to limit placeholder allocation. Sparse output counts materialized slots and never compares nonadjacent years.
- **Money.** Convert rupees, lakhs and crores by decimal shifting to integer paise. Reject nonfinite, unsafe or sub-paise results. Use integer arithmetic for differences and ratios, rounding percentages to two places with ties away from zero. Margin requires positive revenue. Profit changes use signed INR. Margin changes use unrounded margins and are expressed in percentage points. These functions operate on parsed JavaScript numbers and cannot recover precision already lost in a supplied numeric literal.
- **Comparability.** Withhold year-over-year results on both sides of a gap, unresolved conflict or suspected unit problem. A missing metric invalidates only dependent calculations. A nonpositive revenue base suppresses growth. FY 2017–18 carries an opening-period caution because the incorporation filing falls within the first FY. The assumed April–March convention does not prove the first operating duration.
- **Unit review.** A heuristic checks an interior year with adjacent accounts and an alternative lakh/crore unit present in a neighbor. Only flag it if rescaling both revenue and profit by 100 or 0.01 would put each between half and twice its counterpart in both neighbors. This is a review signal, not proof. It can miss other anomalies. No ID or expected output is embedded in production selection logic. S1239 remains at ₹8,91,000 revenue and ₹77,000 profit in the stated lakhs. The flagged comparisons into FY 2023–24 and FY 2024–25 are withheld. The latest amounts and margin remain usable.
- **Loan chronology.** For matching lender and INR amount, identify a repayment filed before a subsequent registration. S1190 precedes S1102 by 204 days. The sequence is confirmed. Loan identity and balance are unknown. No amounts are netted.

The current file generates **10 findings**. Each has a code, certainty, row and ID references, explanation and handling. Eight confirmed observations cover one date variant, two ordering reversals, one duplicate, the loan date sequence, mixed scales, the revision and the coverage gap. Two suspected observations concern S1239’s unit and the opening period’s length. These are observations, not ten confirmed errors.

### 12.3 Actual results and corrections

| Acceptance measure | Observed | Result |
|---|---:|---|
| Original source records | 19 | Match |
| Unique filing IDs | 18 | Match |
| FY coverage | 8 of 9 | Match |
| FY 2024–25 revenue | ₹11,24,60,000 | Match |
| FY 2024–25 profit | ₹1,02,30,000 | Match |
| FY 2024–25 margin | 9.10% | Match |

- First Vitest run passed 29 of 30. A synthetic record with an unknown form also lacked a date. The test expected six invalid findings for six affected rows, but there were seven valid findings. Changed the assertion to verify the exact row sequence and both explanations. No financial expectation was changed. Added coverage for invalid values passed directly into finance helpers and evidence on both sides of a multi-year gap.
- Final `npm.cmd test` passed **32/32**. Standalone `npm.cmd run typecheck` and `npm.cmd run build` both passed. Vite transformed 20 modules. The UI bundle filenames matched Phase 3.
- A separate Vite module run loaded the source adapter and matched the previously verified worksheet for all ten raw account statements, nine annual slots and all six mechanical adjacent changes. Four qualified comparisons remain in the model, including the opening caution. The two involving the suspect unit were checked arithmetically but withheld as planned. No requested result differed.
- The project JSON and original download retain the expected SHA-256 and size. Hash comparison also confirmed that existing UI sources, artwork, index, TypeScript and Vite configuration, standing instructions and analysis/design documents were unchanged.

### 12.4 Suggested Phase 5 • Connect the verified model after approval

First review the unit heuristic and disclosure rules. Then connect `loadCompanyReport()` to the existing shell in place of static sample data. Add deliberate loading or error behavior where relevant, currency formatting, unavailable-value states and visible evidence links. Keep computations independent of presentation. Charts and additional interactions remain deferred until requested. No commit, push or deployment took place.

## 13. Phase 5 • Interactive company report

**Completed 23 December 2026 IST.** The local dashboard at [127.0.0.1:5173](http://127.0.0.1:5173/) reads the bundled filings through `loadCompanyReport()`. The static Phase 3 preview file is no longer imported. The approved black and red layout, Inter and packaging artwork carry through to the report.

### Reading and checking results

- Company identity, incorporation filing, coverage, opening narrative, snapshot and page title come from the report. Compact Indian amounts appear alongside exact rupees. Percentages and changes come from the tested model.
- Revenue and signed profit use two aligned interactive column charts with independent scales, zero lines and full year selection. Hover, focus or tap a slot to inspect it. A year selector also provides access to the exact readout. The table includes every FY, exact figures, margin, comparable changes, warnings and filing links.
- Filing dates determine the expandable journey. Calendar year groups contain dated events, with undated events grouped separately. Each event links to its original source position.
- All generated findings show their certainty, explanation, handling and evidence links. A prominent unit notice flags the relevant financial years. The supplied extract has ten findings. All 19 original rows are available in original order, including both copies of S1081 and both statements for FY 2021–22.
- Missing records, unavailable amounts, unresolved conflicts, malformed input and valid empty extracts have distinct fallback presentations. Filing values are rendered as plain text. Responsive layout uses the existing menu and reduced-motion rules. Tables can scroll within their own container on narrow screens.

### Changes and verification

Updated `src/App.tsx`, `src/components/Header.tsx`, `src/main.tsx` and `index.html`. Added `src/presentation.ts`, `src/components/Performance.tsx`, `src/components/Evidence.tsx` and `src/report.css`. Updated this context and the prompt log. Added no dependencies and made no changes to the money calculations or source JSON.

- Final Vitest run passed 32/32. Standalone TypeScript check and Vite production build passed. Browser checks used the running local Vite server.
- Tested chart hover, missing-year tooltip, year selection, chart/table toggle, exact latest revenue, direct opening of S1171, chronological disclosure, original-row and finding counts, mobile navigation and document overflow at widths 360, 390, 768, 1366 and 1440. Empty JSON dataset, malformed text and invalid-record examples were provided only to the test browser. No page exceptions were observed.
- The development server from Phase 3 was still running and served the updated application. An initially combined shell verification and conditional server launch was rejected before execution. Tests, build and server availability were checked separately.
- Next step is the planned 60-second reader trial and final device and accessibility review before public delivery. Publication and repository work remain pending.

## 14. Phase 6 • Comprehensive quality assurance review

**Completed 23 December 2026, 18:18 IST.** This phase reviewed the existing application against the assignment requirements and made only small, evidence-based test and documentation changes. No new feature implementation, dependency installation, commit, push or deployment was performed in this phase.

### 14.1 Verified state

- The project remains in `D:\FileSure`; the local Vite server returns HTTP 200 at `http://127.0.0.1:5173/`.
- `data\filings.json` remains byte-for-byte unchanged at 3,164 bytes. The source download and project copy both match SHA-256 `BA2E47F2F4185975D3F34483F1397BAF8E0A6DB06C57D84D1BADDD862DADFF1C`.
- The financial model still reports 19 original records, 18 unique IDs, 8 reported years across 9 FY slots, FY 2024–25 revenue ₹11,24,60,000, profit ₹1,02,30,000 and margin 9.10%.

### 14.2 Functional checks

| Area | Result |
|---|---|
| Navigation fragments and active section states | Passed for overview, financials, journey, quality and sources |
| Financial view switch | Passed; chart and table are mutually exclusive and table renders 9 FY rows |
| Chart year selection | Passed; selected values update and FY 2020–21 exposes unavailable revenue, profit and margin |
| Chart readability | Passed; separate scales, zero line, missing-year marker, revised marker and unit-review marker visible |
| Timeline disclosures | Passed; filing-date groups expand and show source evidence |
| Quality disclosures | Passed; all 10 findings expand with explanations, handling and references |
| Source records | Passed; parent disclosure exposes all 19 original rows and the 18-ID summary |
| Evidence deep links | Passed; source links update the hash and expand the target record |
| Mobile navigation and keyboard | Passed; menu opens, closes, Escape returns focus, and Enter activates the menu |
| Empty, malformed and invalid extracts | Passed in parser tests and prior browser fixtures with distinct fallback states |
| Excessively long input | Passed at the parser boundary with a 100,000-character raw field preserved without changing normalized finance |

### 14.3 Responsive, accessibility and visual review

Browser viewport checks at 360, 390, 768, 1366 and 1440 px found no document-level horizontal overflow. Desktop and mobile screenshots were visually inspected for spacing, alignment, hierarchy, chart readability and black/red palette consistency. Native controls expose names and state, focus-visible styling is present, disclosure controls are keyboard-activatable, and reduced-motion CSS remains enabled. Browser diagnostics returned no console errors or warnings during the review.

Formal screen-reader testing, physical-device testing, automated WCAG tooling and a timed one-minute business-owner study remain unverified. The report is intentionally read-only and has no public upload or free-text input surface, so malformed and long-input checks cover the parser contract rather than an input form.

### 14.4 Independent data cross-check

The source JSON was independently enumerated outside the UI. The 10 account rows convert to the same INR values used by the report, including S1081’s single normalized observation, S1171 as the selected revision and S1239 at its filed scale. Independent margin calculations match the report’s eight selected margins: -16.85%, 4.25%, 8.48%, -11.40%, 7.22%, 8.46%, 8.64% and 9.10%. No financial discrepancy was found.

### 14.5 Files changed in this phase

- Created `README.md` with overview, architecture, setup, handling decisions, methodology, verified checks, limitations and genuine mistake corrections.
- Modified `src/data/report.test.ts` with the focused excessively-long raw-field test.
- Updated this context and the prompt log.
- Preserved `data\filings.json`, existing UI and financial processing, and original conversation records.

### 14.6 Genuine mistakes and corrections

- An earlier synthetic validation test assumed one invalid finding per row. A row with two independent problems correctly generated two findings. The assertion was changed to verify exact rows and explanations.
- The new long-input test initially inspected a nested `raw` property on an original source row. The report contract stores original rows in `records` and normalized wrappers in `normalized`; the assertion was corrected to inspect `normalized[0].raw`. Application behavior did not change.

### 14.7 Readiness and next phase

Completed: functional regression, independent arithmetic cross-check, responsive viewport review, keyboard interaction review, console diagnostics, test suite, TypeScript check, production build and README documentation.

Pending human review: formal assistive-technology and physical-device checks, timed comprehension trial, repository target selection, GitHub authentication/remote setup, Vercel project selection or creation, public URL verification and assignment submission packaging.

The exact next phase is **Phase 7 — final delivery after repository and hosting targets are confirmed**. It includes one meaningful commit, push to the selected public repository, deployment to the selected Vercel project, public desktop/mobile verification and the final submission checklist. No repository or deployment target was silently created because the connected GitHub account has no existing FileSure repository and the user has not supplied a target name.

## 15. Phase 7 • Public delivery

**Completed 23 December 2026, 18:27 IST.** The user authorized creation of the public repository and Vercel project. The existing application commit `4af5d94aa5815f22b4ff1667e48d22f345587de` was pushed without rewriting history. Documentation and ignore-rule follow-ups are in `7f89df6` and `038b776`.

### Delivery links

- GitHub: [Brajesh2244/FileSure](https://github.com/Brajesh2244/FileSure)
- Production website: [filesure-six.vercel.app](https://filesure-six.vercel.app/)
- Vercel project: [h-ad1d/filesure](https://vercel.com/h-ad1d/filesure)
- Deployment inspector: [4BTjRB9CUojbtDTNQYtuzzvQcQsN](https://vercel.com/h-ad1d/filesure/4BTjRB9CUojbtDTNQYtuzzvQcQsN)

Vercel project names are lowercase by platform rules, so the authorized FileSure project is represented as `filesure`. The production deployment reached `READY` and was aliased to `https://filesure-six.vercel.app/`.

### Public verification

- `Invoke-WebRequest` returned HTTP 200 and the expected FileSure HTML title.
- Browser verification at desktop and mobile viewport overrides loaded the complete report, latest revenue ₹11,24,60,000, 10 findings and no document-level horizontal overflow.
- Public chart/table switching rendered 9 table rows and returned no browser console errors or warnings.
- No assignment form was submitted.

### Cleanup and final checklist

- Removed the generated `.env.local` containing only the temporary Vercel OIDC token, plus local `node_modules`, `dist`, npm/temp caches and Node compile cache after deployment. `.vercel` remains as ignored project linkage metadata.
- `.gitignore` excludes dependencies, build output, local env files, Vercel metadata and logs. No secrets or debug files are tracked.
- Preserve the original unedited AI conversation archive separately on D drive for submission. Any required video walkthrough must be recorded by the user according to the assignment instructions; none was invented or submitted here.
- Known limitations remain: no public upload form, formal screen-reader audit, physical-device certification or timed comprehension study.

The public project is ready for human submission review. The FileSure assignment form remains intentionally untouched.
