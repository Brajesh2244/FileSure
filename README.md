# FileSure • A Company’s Story

FileSure is a read-only React dashboard that turns the supplied company filing extract into an explainable financial story. It preserves the original evidence, makes normalization decisions visible, and separates reported values from derived calculations and review signals.

## Features

- Company overview with a short, data-driven business narrative.
- Indian currency formatting for revenue, profit/loss and margins.
- Interactive revenue and profit/loss views with chart/table switching, year selection and unavailable-value states.
- Chronological filing journey grouped by filing date.
- Data-quality findings with certainty, evidence references and handling decisions.
- Expandable source records containing all 19 original rows in source order.
- Responsive navigation and layouts for narrow and desktop viewports.
- Keyboard-friendly native buttons, links and disclosure controls, visible focus styles and reduced-motion support.

## Technology and architecture

- React 19 with TypeScript 6
- Vite 8
- Vitest 4
- Inter variable font and local SVG artwork
- No charting or UI framework dependency. Charts are accessible CSS column plots backed by the same report model as the table.

The data path is deliberately small:

`data/filings.json` → `src/data/source.ts` → `src/data/report.ts` → presentation helpers → React components

`src/data/finance.ts` contains unit conversion, margins and period changes. `src/data/filings.ts` validates and normalizes each filing. `src/data/report.ts` selects annual accounts, produces gaps and findings, and never depends on React. `src/components/Performance.tsx` and `src/components/Evidence.tsx` render that model without duplicating financial logic.

## Local installation and execution

All project files and caches are intended to remain on the D drive.

```powershell
cd D:\FileSure
$env:npm_config_cache = 'D:\FileSure-cache\npm'
$env:TEMP = 'D:\FileSure-cache\temp'
$env:TMP = 'D:\FileSure-cache\temp'
npm.cmd install
npm.cmd run dev
```

Open `http://127.0.0.1:5173/` for the development view. The production bundle can be built with `npm.cmd run build` and previewed with `npm.cmd run preview`.

## Data inconsistencies and handling

The original extract is unchanged. It contains 19 rows and 18 unique filing IDs.

- S1081 appears twice with equivalent fields after date normalization. Both source rows remain visible; one normalized observation is used.
- The day-first S1081 date is normalized to sort the timeline while its original value is preserved.
- Two filing-order reversals are disclosed. The separate timeline is chronological; source order remains intact.
- S1190 repayment precedes S1102 registration by 204 days for the same lender and amount. Both events are shown; no loan identity or balance is inferred.
- FY 2021–22 retains S1166 and prefers the later explicitly revised S1171.
- FY 2020–21 is represented as a missing year. It is not treated as zero and comparisons across the gap are withheld.
- S1239 is retained as filed in lakhs (₹8,91,000 revenue and ₹77,000 profit). Its scale is a suspected review signal, not a correction. Comparisons involving that year are withheld.
- Mixed rupees, lakhs and crores are converted to integer-paise precision and displayed in INR. Invalid, missing or unsafe amounts remain unavailable.

The report currently produces 10 structured findings: 8 confirmed observations and 2 suspected observations (S1239’s unit and the opening-period duration).

## Financial calculation methodology

All account amounts are converted to INR before calculations:

- rupees × 1
- lakhs × 100,000
- crores × 10,000,000

Margins are `profit / revenue × 100` and are rounded to two decimal places only at the display boundary. Revenue growth, signed profit changes and margin changes are computed only for adjacent, comparable years. Missing years, unresolved conflicts, and the suspected S1239 unit issue suppress dependent comparisons. The latest selected account is FY 2024–25: revenue ₹11,24,60,000, profit ₹1,02,30,000 and margin 9.10%.

## Testing and verified results

```powershell
npm.cmd test
npm.cmd run typecheck
npm.cmd run build
```

Verified locally:

- 33/33 Vitest tests passed, including duplicate, revision, missing-year, invalid-input and 100,000-character raw-field cases.
- TypeScript checks passed.
- Vite production build passed.
- Browser checks passed at 360, 390, 768, 1366 and 1440 px without document-level horizontal overflow.
- Chart/table switching, unavailable-year state, timeline disclosure, every finding disclosure, source-record expansion, deep-link navigation, mobile menu, Escape focus return and keyboard activation were exercised.
- Browser diagnostics reported no console errors or warnings during the QA run.
- Independent JSON arithmetic matched the 10 raw account rows, the 8 selected financial years, the 9-year span and the expected latest figures.

## Design decisions and known limitations

The approved hybrid uses Concept A’s dashboard structure with Concept B’s storytelling approach. The visual system is black (`#000000`), near-black sections (`#0A0A0A`), card surfaces (`#0F0F0F`), subtle `#141414`–`#1F1F1F` gradients, red accent (`#FF2A2A`) and Inter typography. CSS transitions are restrained and disabled for users who request reduced motion.

The app is a bundled, read-only report. It does not expose a file upload or free-text input control, so malformed, empty and long-input behavior is verified at the parser/test boundary rather than through a public upload form. Physical devices, screen readers, formal WCAG tooling, and a timed one-minute user study remain outside this local QA pass.

## Genuine AI-generated mistakes corrected

- An early financial test assumed one invalid finding per synthetic row. A row with both an unknown form and a missing date correctly produced two findings. The assertion was changed to verify the exact evidence rows and explanations.
- The first long-input QA assertion looked for a nested `raw` property on an original source row. The report contract keeps original rows in `records` and the normalized wrapper in `normalized`; the assertion was corrected to inspect `normalized[0].raw` without changing application behavior.

## Final delivery checklist

- Live website: [https://filesure-six.vercel.app/](https://filesure-six.vercel.app/)
- Public GitHub repository: [https://github.com/Brajesh2244/FileSure](https://github.com/Brajesh2244/FileSure)
- Application delivery commit: `4af5d94aa5815f22b4ff1667e48d22f345587de`; latest documentation/ignore update: `038b77608fce6f92ea28643e198b6d371ed5ad1a`
- AI-chat archive: retain the original unedited conversation separately on D drive as required by the assignment. Do not publish private chat attachments or credentials.
- Video requirement: record the requested walkthrough independently if the assignment form requires one. No video was fabricated or submitted by this project.
- Final checks: 33/33 tests, TypeScript, production build, local browser QA and public desktop/mobile verification passed.
- Known limitations: no public upload form, formal screen-reader audit, physical-device certification or timed reader study.

