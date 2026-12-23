# A Company's Story • UI and UX plan

**Phase 2 · 23 December 2026 IST · Proposed for design review**  
Tarangini Packaging Private Limited · Fictional company and figures · FY 2016–17 to 2024–25

**Recommendation** — Open with the short account of loss and recovery from B, place A’s latest results directly alongside it, then use A’s paired charts. Let readers open B’s figures as the accessible table under the chart. Keep the FY 2023–24 warning visible before anyone compares years. This puts the story, the outcome and the most important uncertainty within the first scan. Build one page after approval. There is no need for a mode switch between concepts.

| Review the actual layouts | Desktop | Mobile |
|---|---|---|
| A · Financial dashboard | [1440 px preview](previews/A-desktop.png) | [390 px preview](previews/A-mobile.png) |
| B · Company story | [1440 px preview](previews/B-desktop.png) | [360 px preview](previews/B-mobile.png) |

The PNGs are independent static layouts for comparison. They show the opening sections and entry points to detail. Buttons, focus, disclosures and touch behavior are proposals. They do not demonstrate a running application. The recommended combination is specified below. No third visual variant or duplicate page is required.

## 1. What a reader should learn in 60 seconds

| Time budget | Reader's question | Answer and location |
|---|---|---|
| 0–10 s | Which company, how recent, is this real? | Full name, fictional-data label, incorporation filing and latest reporting FY in the header. |
| 10–20 s | How did it end up? | FY 2024–25 revenue ₹11.25 Cr, profit ₹1.02 Cr, margin 9.10%. Eight of nine years have accounts. |
| 20–35 s | What changed? | Two losses, then reported profits after a gap. Charts share the year positions. FY 2020–21 has no accounts here. |
| 35–45 s | Can I trust the trend? | The FY 2023–24 unit needs checking. No headline growth percentage. The loan chronology is unresolved. |
| 45–60 s | What supports that? | Jump to the dated journey, the explanation for a flag or its original filing. |

**Suggested opening copy**

> Tarangini lost ₹3.1 lakh in its first reported year. After two profitable years it lost ₹22.6 lakh in FY 2019–20. The next available accounts show a profit of ₹29.8 lakh in FY 2021–22. The missing year leaves the timing of the recovery unclear.

**Visible warning**

> FY 2023–24 revenue was filed as ₹8.91 lakh. The unit needs checking, so we’ve left out growth rates for both comparisons involving that year. [See S1239](#evidence)

The above link leads to the review notes in this document. On the page it should open the relevant evidence. State that reported **profit** is used. The file does not specify tax treatment.

## 2. Design research

I reviewed public page content, company profile examples, product descriptions, design articles and component documentation on 23 December 2026. I did not sign in to private dashboards or measure live CSS, fonts or mobile breakpoints. All dimensions, colors, layouts and wording in the concepts are original proposals. Examples informed individual choices. No proprietary screenshots, logos, code or assets were imported.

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

Public documentation supplied the evidence for Stripe and Vercel. An initial Vercel dashboard URL was unavailable, so the published navigation update and typography reference above supplied the usable evidence. Tremor’s bar chart page was available directly. No authenticated product testing was performed.

## 3. Two directions for review

### A · Financial dashboard

**Order.** Company identity → latest results → paired charts and interpretation → selected journey events → handling notes → source records.

- **Desktop.** A white navigation bar sits above a lightly tinted canvas. Use a centered 1,200 px content width. The heading and filing metadata align with one four-part results strip. Below, a 782 px chart and 394 px notes column share a 24 px gap. The side column combines one business insight with unit and loan warnings. A short horizontal timeline leads to all records.
- **Mobile.** Replace the link row with Sections. Wrap the full name, use two columns for the four metrics, then show the unit warning, full-width chart pair, summary and stacked disclosures. No carousel.
- **Visual language.** Background `#F5F7FB`, surfaces `#FFFFFF`, ink `#18243B`, secondary text `#526079`, violet `#6044C3`, border `#DDE2EC`. Positive profit `#087453`, loss `#B33843`, warning `#8C500D` on `#FFF5E1`. Use Segoe UI or system sans with tabular figures. Company name 34/42 desktop and 26/32 mobile. Figures 34/42 and 24/30. Body 16/24. Labels 14/20. Measurements are size/line height in px.
- **Chart.** Two vertically aligned column plots share nine financial-year slots with different, clearly labeled y scales. A gap, revision and questioned unit have persistent markers. See section 5.
- **Fit.** Strong for accountants checking results quickly. The dashboard makes the latest performance and two risks easy to scan. A reader may skip the early story, especially on mobile, and small amounts need a table.

### B · Narrative company profile

**Order.** Company identity → short story and latest figures → year-by-year results → explanation of the unusual dip → dated journey → data notes and originals.

- **Desktop.** A compact editorial masthead and thin rules frame a 1,128 px page. Set the story on the left with a narrow, right-aligned financial summary. Under it, give every FY a full row, including the gap. Keep filing notes aligned in a final column. This direction uses whitespace and rules in place of separate panels.
- **Mobile.** Start with a Data notes shortcut, name and short paragraphs. Follow with the result strip and three columns for FY, revenue and profit. Move filing notes under the rows or to explained symbols. The narrative leads even when the chart is below the first screen.
- **Visual language.** Warm paper `#FFFEFC`, white detail surface `#FFFFFF`, ink `#202638`, secondary `#555C6D`, plum `#614692`, rules `#DEDFE4`. Profit `#087453`, loss `#B33843` and warning `#8C500D` on `#FFF5E1`. Georgia for the name at 43/52 or 29/36 and section titles at 30/38 or 23/30. Segoe UI for 18–21 px desktop story text, 17/24 mobile, 14–16 px tabular amounts.
- **Chart.** Small horizontal bars inside separate revenue and profit columns. Each row has its own printed values. Profit bars extend left for losses and right for profits. Compare lengths within each column. At the narrowest widths, keep the numbers and drop decorative bars if they crowd them.
- **Fit.** Strongest storytelling and precise year lookup. This takes longer to scan for changes and places the unit explanation relatively late. Tiny values can disappear visually in narrow bars.

**Selection.** Use A’s visual language, paired charts and concise navigation, B’s opening story and B’s year rows as an optional exact-value table. On desktop, align story and results in the first row. Place an amber note directly above the charts. On mobile show the name, latest results, warning, narrative and chart in that order. Keep the opening under 60 words. This retains the professional tone and avoids maintaining two designs.

## 4. Single-page reading order and data rules

**Navigation.** Overview · Performance · Journey · Data quality · Sources. Use real section anchors, a skip link and one H1. A source link should expand its target, scroll to it and move focus to the relevant heading. Normal browser Back should return to the prior location. The mobile Sections control reveals the same links inline. Keep the main warning visible even when every disclosure is closed.

**Company overview.** Display Tarangini Packaging Private Limited and “Fictional company and figures”. Use “Incorporation filed 11 July 2016” for S1001. Only a filing date is available. Coverage is FY 2016–17 to 2024–25. The last accounts were filed on 30 October 2025. There are 19 raw records and 18 different IDs. The count of eight years with accounts is a coverage measure, not a compliance score.

**Executive summary.** Derive a few plain sentences from the selected accounts sorted by FY. Use the earliest signed result, count consecutive reported profitable years until a loss or gap, find the next reported profit after the loss, and mention any intervening gap. If the pattern differs, use the latest complete year and the available coverage. Do not force a recovery story. Never infer causes. Generate the unit warning and loan note from validation findings. Skip unavailable claims, avoid annual growth for questionable pairs and avoid runtime AI.

**Financial highlights.** Select one FY for the entire strip. If the latest year has an unavailable amount, show that field as unavailable with its reason. Never borrow the prior year's amount. For S1266, ₹11,24,60,000 revenue and ₹1,02,30,000 profit become **₹11.25 Cr** and **₹1.02 Cr** for scanning. Margin uses the exact amounts, giving **9.10%**. The count reads **8 of 9** years. No growth arrow.

**Formatting.** Use Indian digit grouping via `en-IN`, ₹ before the amount, a true minus sign before ₹ for a loss and full FY ranges in detail. Use Cr for crore and spell out lakh. Show up to two decimal places for compact amounts, two for margins and enough precision to avoid showing a nonzero amount as zero. Prefer exact rupees for small amounts. One lakh is ₹1,00,000 and one crore is ₹1,00,00,000. Do not scale fields already in INR.

## 5. Financial performance

**Preferred chart.** Revenue and profit are annual totals. Grouping both on one linear axis would make a ₹3.1 lakh loss hard to see against revenue of ₹1,124.6 lakh. Two aligned column charts give each measure a visible zero and an explicit scale while retaining the same year slots. A dual-axis overlay invites false comparisons. A continuous line can imply values between missing observations. Stacking profit onto revenue suggests they should be added.

- For this extract use ₹ lakh in both plots. Revenue ticks at 0, 600 and 1,200. Profit ticks at −30, 0, 60 and 120. Recalculate ranges if data change. Keep zero in view, allow headroom and handle flat or entirely negative series. Maintain a linear scale. Columns can be short. Avoid minimum-height bars that exaggerate small values.
- Label the x-axis “Financial year end”. Desktop 2017…2025, mobile ’17…’25. Accessible labels and selected-year detail always use the full FY. Both panels share the same centerlines. Use signs, below-zero position and the word “loss” alongside color.
- FY 2020–21 gets a labeled hatched slot in both panels without a data mark. FY 2021–22 has a Revised marker linking to S1171 and S1166. FY 2023–24 has a warning symbol, light background and an explicit note. A locator dot distinguishes a tiny observed value from the missing slot. FY 2024–25 detail repeats the prior-year warning. Do not attach a gain badge.
- Desktop hover or focus shows a shared, bounded detail panel with FY, exact revenue, profit or loss, computed margin, source ID and any note. An example for FY 2023–24 is “Revenue ₹8,91,000 · Profit ₹77,000 · Margin 8.64% · S1239 · Check unit”. Use one active FY across both charts. Place the panel on the side with room. Keep it open while hovered or focused and dismiss with Escape.
- On touch, a tap selects the nearest year and shows an inline description below the plot without covering data. Supply Previous year and Next year buttons with 44 px targets. The plot is an optional shortcut, since nine independent 44 px buttons cannot fit a phone. Use the same controls from a keyboard with visible focus. Announce deliberate changes politely. Keep hover from flooding a live region.
- **View data table** expands a native, captioned table with scoped headers, signed numbers and links. Include a row for every FY. On small screens use FY, revenue and profit in lakh, then a full-width detail row for exact rupees, margin, flags and source links. Do not hide warnings in tooltips. Offer the table even if chart rendering fails. See [W3C guidance for complex images](https://www.w3.org/WAI/tutorials/images/complex/).

### Table and chart acceptance values

| FY | Revenue in ₹ lakh | Profit in ₹ lakh | Margin | Source and state |
|---|---:|---:|---:|---|
| 2016–17 | 18.4 | −3.1 | −16.85% | S1014 · opening period length unknown |
| 2017–18 | 96.4 | 4.1 | 4.25% | S1042 · first reported profit |
| 2018–19 | 214.7 | 18.2 | 8.48% | S1081 · two rows counted once |
| 2019–20 | 198.3 | −22.6 | −11.40% | S1129 · loss |
| 2020–21 | — | — | — | No accounts supplied |
| 2021–22 | 412.9 | 29.8 | 7.22% | S1171 · revised from S1166 |
| 2022–23 | 638 | 54 | 8.46% | S1204 · converted from crores |
| 2023–24 | 8.91 | 0.77 | 8.64% | S1239 · stated unit retained |
| 2024–25 | 1,124.6 | 102.3 | 9.10% | S1266 · uncertain comparison base |

## 6. Company journey

Sort by parsed **filing date**. Label the rail “Filed on” and attach an FY tag only where supplied. The chart uses FY order independently. A highlighted four-event summary can expand to all dated entries. Keep same-day items together. The compact outline below groups some adjacent filings for planning.

| Filed on | Journey copy and source |
|---|---|
| 11 Jul 2016 | Incorporation filed with Meera Joshi and Arvind Rao, ₹1 lakh capital (S1001). |
| 28 Oct and 26 Nov 2017 | FY 2016–17 loss of ₹3.1 lakh (S1014). Annual return reports two shareholders (S1015). |
| 30 Oct and 29 Nov 2018 | First reported profit of ₹4.1 lakh for FY 2017–18 (S1042). Two shareholders (S1043). |
| 15 Feb 2019 | 15,000 shares allotted, ₹45 lakh raised (S1077). |
| 30 Jun 2019 | Sample Bank repayment filing for ₹1.2 Cr (S1190). Flag loan sequence. |
| 29 Oct 2019 | FY 2018–19 profit ₹18.2 lakh (S1081, two source rows). |
| 20 Jan 2020 | Sample Bank registration filing for ₹1.2 Cr (S1102). Link to both loan records. |
| 2 Dec 2020 | Arvind Rao left and Farah Khan joined (S1130, S1131). No sequence within the day inferred. |
| 12 Jan 2021 | FY 2019–20 accounts report a ₹22.6 lakh loss (S1129). This does not fill FY 2020–21. |
| 27 Oct and 15 Dec 2022 | FY 2021–22 profit reported as ₹31.5 lakh (S1166), revised to ₹29.8 lakh (S1171). |
| 29 Oct and 28 Nov 2023 | FY 2022–23 profit ₹54 lakh (S1204). Annual return reports five shareholders (S1205). |
| 30 Oct 2024 | FY 2023–24 revenue ₹8.91 lakh as filed, unit uncertain (S1239). |
| 30 Oct 2025 | FY 2024–25 revenue ₹11.25 Cr and profit ₹1.02 Cr, rounded (S1266). |

<a id="evidence"></a>

## 7. Data quality and source records

Keep two open questions visible at the section entrance. Put confirmed processing details below them. Use “Needs review”, “Missing”, “Revised” and “Counted once” as text labels. A gap in this extract is not proof of a compliance failure. Each note links to source positions. The actions below describe proposed display behavior.

| Evidence and certainty | Why it matters | Handling for the reader |
|---|---|---|
| **Needs review** · S1204 → S1239 → S1266. The middle filing states 8.91 / 0.77 lakhs. The swing is confirmed, the unit error is suspected. | A mechanical fall of 98.60% and rise of 12,521.77% could dominate the story. Margin alone cannot validate a unit. | Keep stated figures. Flag both comparisons. Omit those growth rates from the page. Keep the hypothetical crore scenario in Phase 1 analysis only. |
| **Needs review** · S1190 precedes S1102 by 204 days. Same lender and ₹1.2 Cr. No facility ID. | Matching them could suggest a false balance or repayment history. | Show both dates and IDs with a cross-link. Do not assert they represent the same loan or any current balance. |
| **Counted once** · S1081 rows 7 and 8 differ only in date notation. | Counting both doubles the year. | Parse `29/10/2019` and `2019-10-29` explicitly. Match all fields after parsing and retain both original rows. |
| **Revised** · S1166 and S1171 report different numbers for FY 2021–22. | The later filing increases revenue by ₹10 lakh and reduces profit by ₹1.7 lakh. | Prefer the later explicitly revised S1171. Show both versions and explain the selection. No formal supersession link exists. |
| **Missing** · No FY 2020–21 accounts between S1129 and S1166/S1171. | Recovery timing cannot be established. | Leave a gap and skip growth into and out of it. Never treat it as zero. |
| **Units converted** · S1014 rupees, S1204 crores, remaining Accounts in lakhs. | Raw magnitudes are incomparable. | Normalize both amounts to INR and retain the original scale beside the source. |
| **Date order** · S1129 before S1130/S1131 in the file, S1190 after S1171. | Source order can misstate the sequence. | Parse dates and stable-sort a copy by date and source position. Keep null FY for events. |
| **Limits of interpretation** · S1001 and S1014 give no operating duration. S1015, S1043, S1205 give only three holder snapshots. S1077 and both loan entries record financing. | Annualizing, inferring current ownership or adding financing to sales would mislead. | Qualify the first year. Keep shareholder counts on their own FY. Separate financing from operating results. |

**Source records (19).** A native disclosure opens a list in original order. Each summary shows row number, ID, form and raw date. Expansion reveals all raw fields including nulls and original spelling. Show normalized values and the selection reason in a clearly separate area. Use row number for unique anchors, including separate anchors for S1081 rows 7 and 8. S1166 should remain available from S1171. Show raw text as plain escaped content. No editing, external lookup, download or upload feature is required for this review.

## 8. Responsive behavior and accessibility

These are planned layout checks. Only the four static preview sizes above were drawn. Use content-driven grid wrapping, no fixed page height, and test the proposed layouts again with real browser text.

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

## 9. Empty, unusual and invalid input

Treat the bundled file as the input unless a separate interactive input is requested. Preserve unaffected valid rows. Never display an invented sample result in an error state.

| Condition | What the reader sees and how data are handled |
|---|---|
| Empty file or empty filings | “No filings available.” Retain a valid company name and hide charts and highlights. With only valid events, show the journey and “No accounts supplied.” |
| Malformed JSON or invalid root | “We couldn’t read the filings. Check the JSON file.” Provide a short reason without a stack trace. Keep this distinct from an empty, valid array. |
| Missing field, null or zero | Show “Unavailable” for an absent metric, preserving its valid partner. Zero profit is valid. With missing or zero revenue, margin is unavailable. |
| Negative values | Keep signed loss labels and below-zero bars. Flag negative revenue for review and suppress unreliable ratios. |
| Unknown unit or invalid number | Keep the original value and recommend checking the unit. Exclude the affected amount from INR comparisons. Do not infer rupees or coerce strings. |
| Very large figures | Check precision before conversion and reject unsafe values from calculations. Use compact labels with exact figures in detail where reliable. Never show Infinity, NaN or a silently rounded input as exact. |
| Long text and unusual names | Wrap names and IDs. Collapse long notes with a labeled expansion. Escape markup. Do not let one string widen the page. |
| Missing FY or invalid FY label | Preserve a missing slot between known valid years. Keep an invalid label in the evidence list. Never derive an accounts FY from a filing timestamp. Avoid generating thousands of blank slots for an implausible range. |
| Conflicting filings | Collapse only fully equivalent records. Prefer an explicit, unambiguous revision. Otherwise show “Conflicting records” with both sources and withhold the contested point. |
| Impossible or ambiguous date | Accept only calendar-valid ISO and documented day-first dates. Show “Date unverified” in an undated group, preserving the raw string. A valid FY can still support analysis when selection does not depend on that date. |
| One period or all-zero series | Show the exact figures and a zero baseline. Omit trend language and avoid dividing by a zero range. |

## 10. Technical recommendation for later approval

**Smallest practical choice for this React proposal** — React and React DOM at runtime. Use TypeScript, Vite, the React integration and relevant type declarations in development. Add Vitest for the financial regression suite. Use CSS, semantic HTML and simple inline SVG for the two fixed column plots. This keeps decisions about the gap, tiny points and year selection explicit. The chart and table must consume the same data. No packages were installed or finalized.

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

**Data flow proposed for implementation**

1. Load the unchanged file as text so invalid JSON can produce a useful page state. Parse once, verify the root and validate each form. Carry original position, unmodified row and issues forward.
2. Parse dates and FY separately. Normalize monetary scales with decimal digit shifting or checked scaled integers. Use signed full-precision amounts for ratios and round only for display.
3. Compare equivalent rows, record conflicts and revisions, and generate a bounded FY sequence with explicit gaps. Preserve all 19 source rows. Maintain a separate stable list ordered by filing date.
4. Derive one view model with company, selected accounts, chronological events, source references, flags, exact highlights and deterministic sentences. Flag S1239 as a review case grounded in the supplied evidence. Avoid a general rule that relabels outliers as errors.
5. Present the model. Keep only active year and disclosure state in the UI. Never recalculate money in a tooltip or maintain a second series for the table.

**Small component boundary.** An App composes CompanyOverview (including Story and Highlights), Performance (two plots, YearDetail and FinancialTable), Journey, DataQuality and SourceRecords. Keep validation, financial math, filing selection and narrative decisions in pure functions apart from rendering. Shared formatting belongs in one place. One component per section is enough. No backend, external AI, login, database or analytics service.

## 11. Review and acceptance

**Phase 1 rechecked.** The source and copy match the expected 3,164 bytes and SHA-256. Both prior reports reconcile to 19 raw rows, nine FY slots and six valid adjacent pairs. See [the independent worksheet](DATA_ANALYSIS.md) for the underlying evidence. All conclusions here preserve the original unit and chronology uncertainties.

**Checks after design approval**

- Verify the nine expected rows above, every margin, both S1081 sources, the two 2021–22 versions, absence of growth around gaps or suspect years, signs on both losses and all 19 source anchors. Include synthetic test fixtures for the error states in section 9. Leave the original file unchanged.
- Walk all five viewport widths with real text, keyboard only, touch and a screen reader. Check negative values, tiny amounts, long names, table reading order, focus return and no accidental horizontal scroll.
- Give a fresh reader 60 seconds without coaching. Ask for the latest profit, the missing FY, why FY 2023–24 needs care and where to find the record. If the reader treats the dip as verified business collapse or the gap as zero, revise the copy and placement. No timed user trial has been conducted.

**Approval requested before implementation.** Choose A, B or the recommended combination. Confirm the supplied-file-only scope, proposed stack and treatment of uncertain data. After approval, first verify the fingerprint again, then test the data transformations before building the page. No implementation, repository action or deployment is authorized by this document.
