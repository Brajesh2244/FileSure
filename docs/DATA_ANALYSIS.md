# Data analysis • A Company's Story

**Scope** — Independent review of the unchanged `data\filings.json` extract, 23 December 2026 (IST). This is the data worksheet for the cumulative project context. It contains no application code or edits to the source.

## Business reading

Tarangini started with a reported loss, moved into profit, then reported a larger loss in 2019-20. The next supplied accounts show a profit for 2021-22. The missing year prevents dating the recovery. The latest filing shows the highest reported revenue and profit in this extract. The intervening 2023-24 scale needs verification before interpreting growth. Financing activity, changes in directors and shareholder observations add context without explaining the earnings changes.

## Evidence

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

## Calculations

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

## Interpretation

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

## How to verify independently

1. Check the raw file before parsing. Expect 3,164 bytes and SHA-256 `ba2e47f2f4185975d3f34483f1397baf8e0a6db06c57d84d1baddd862dadff1c`. Compare the rows by source position against the registers. Confirm six explicit null FY values, 18 ISO dates and one day-first date.
2. For each Accounts row, multiply both raw fields by the stated factor. For example, S1129 has 198.3 × 100,000 = 19,830,000 and −22.6 × 100,000 = −2,260,000. Its margin is 100 × (−2,260,000) ÷ 19,830,000 = −11.40% rounded. Recompute margin directly from raw values as a cross-check because the scale cancels.
3. Compare normalized S1081 fields before collapsing. Keep S1166 and S1171 side by side when verifying the revision. Insert an empty 2020-21 FY slot before computing changes. For example, the 2022-23 revenue change is 100 × (63,800,000 − 41,290,000) ÷ 41,290,000 = 54.52% rounded.
4. Recompute the adjacent-year table using the declared units first. Only then test the hypothetical multiplier for S1239. Compute the loan interval from the two calendar dates, leaving linkage unresolved.

**Executed checks.** PowerShell Decimal and a separate Node.js BigInt calculation agreed for 10/10 Accounts conversions and margins, all six adjacent changes and the revision comparison. Both methods also agreed on the hypothetical S1239 amounts and growth rates, and on the 204-day interval. The raw evidence supports arithmetic verification only. It cannot validate business causes, loan identity or intended units.
