# Prompt log • A Company's Story

Append entries in receipt order. Times use India Standard Time (UTC+05:30). The two prompts arrived during the same turn, so their work overlaps. The original chat is retained separately.

## Prompt 01A • Phase 1

**Verified turn start** — 2026-12-23 14:47:45 IST from local session metadata. The first workspace check was recorded at 14:48:07 IST. The exact message send time is unavailable.

### Original user prompt (Pasted text.txt)

```text
I am building a take-home assignment for the AI Builder
Internship at FileSure India.

Project Title: A Company's Story

I want to develop this project incrementally, following
professional engineering practices while keeping the
implementation simple, maintainable and easy to explain
during a live technical interview.

PHASE 1 — Workspace Setup and Data Analysis

1. WORKSPACE CONFIGURATION

Create and use the following directory on my local
Windows machine:

D:\FileSure

All project-related files, dependencies, build outputs
and configurable package caches should remain on D drive.

- Do not create project files on C drive.
- Do not create a virtual or cloud workspace.
- Do not modify global system configurations.
- Preserve existing project files.
- Verify local D drive access before proceeding.

If the directory already exists, inspect it and continue
without unnecessarily recreating files.

2. PROJECT REQUIREMENTS

FileSure provides statutory filings of a fictional Indian
company in JSON format.

The objective is to transform these raw filings into a
single, visually appealing, responsive webpage that a
business owner can understand within one minute.

The application must:

- Tell the company's story year by year.
- Visualize revenue and profit changes.
- Identify hidden problems in the supplied dataset.
- Explain transparently how each problem was handled.
- Work equally well on mobile and desktop.
- Handle empty, incorrect and excessively long inputs.
- Provide a professional experience suitable for chartered
  accountants, lawyers and business owners.

Design quality is equally important as code quality.

The final application will be deployed publicly using
free hosting and maintained in a public GitHub repository.

3. PERSISTENT PROJECT CONTEXT

Create the following project structure:

D:\FileSure
    AGENTS.md
    PROJECT_CONTEXT.md
    data\
        filings.json
    docs\
        PROMPT_LOG.md
        DATA_ANALYSIS.md

AGENTS.md:

Maintain permanent working instructions for this project.
Require every future session to read PROJECT_CONTEXT.md
before continuing development.

PROJECT_CONTEXT.md:

Maintain a cumulative project context containing:

- Project overview
- Original requirements
- Development constraints
- Current development phase
- Technology decisions and justification
- Project structure
- Completed tasks
- Pending tasks
- Known issues
- Errors and corrections
- Verification results
- Next recommended steps

Keep this document updated after each meaningful phase
so that development can resume without losing context.

PROMPT_LOG.md:

Maintain an append-only chronological record containing:

- Prompt number
- Original user prompt
- Verified date and time when available
- Objective
- Actions performed
- Files created or modified
- Verification results
- Problems encountered
- Decisions made
- Remaining work

Include this initial prompt as well.

Never fabricate previous prompts, timestamps, results
or completed work. Do not record credentials, private
access links or sensitive information.

Preserve the original AI conversations separately for
the assignment's mandatory unedited chat submission.

DATA_ANALYSIS.md:

Document the complete independent analysis of the
provided dataset.

4. DATASET MANAGEMENT

Locate the attached filings.json file or its original
downloaded copy and save an unchanged copy inside:

D:\FileSure\data\filings.json

Verify the copied file against this original fingerprint:

File size: 3164 bytes

SHA-256:
ba2e47f2f4185975d3f34483f1397baf8e0a6db06c57d84d1baddd862dadff1c

If it does not match, report the discrepancy before
proceeding.

Never modify the original dataset.

5. INDEPENDENT DATA ANALYSIS

Examine every record in the supplied JSON file.

Do not assume the data is accurate, complete, consistent
or chronologically ordered.

Independently investigate:

- Dataset structure and field definitions
- Company history and significant business events
- Financial reporting periods
- Monetary units and conversions
- Duplicate and conflicting information
- Chronological inconsistencies
- Missing information
- Unexpected financial variations
- Potentially misleading financial interpretations
- Edge cases affecting calculations and visualization
- Any additional hidden data quality problems

For every issue identified, document:

- Exact filing IDs
- Original values
- Description of the issue
- Business impact
- Proposed handling strategy
- Justification
- Whether the issue is confirmed or suspected

Prepare a normalized year-wise financial table containing:

- Financial year
- Filing ID
- Original monetary unit
- Revenue in INR
- Profit or loss in INR
- Profit margin
- Data quality observations

Independently verify all financial calculations.

Never silently correct suspicious data, invent missing
values or discard relevant records.

6. TECHNICAL APPROACH

Potential technology stack:

- React
- TypeScript
- Vite
- Tailwind CSS
- Recharts
- Lucide React
- Vitest
- GitHub
- Vercel

These are proposed technologies. We will finalize the
stack after reviewing the requirements and UI references.

Avoid unnecessary backend services, databases,
authentication, microservices and runtime AI integrations.

Keep the architecture proportional to a three-hour
take-home assignment.

7. DEVELOPMENT RULES

- Follow incremental development.
- Avoid unnecessary complexity.
- Prefer readable and reusable code.
- Avoid unnecessary dependencies.
- Minimize repeated file modifications.
- Avoid unrelated refactoring.
- Do not blindly accept assumptions.
- Explain important technical decisions.
- Preserve genuine mistakes and their corrections.
- Use meaningful milestone-based Git commits later.
- Never rewrite Git history to conceal development changes.

8. ENVIRONMENT VERIFICATION

Check and report the installed versions of:

- Node.js
- npm
- Git

Do not install or upgrade anything during this phase.

9. EXPECTED OUTPUT

Provide a concise summary containing:

- Verified local project path
- Created folder structure
- Dataset fingerprint verification
- Environment verification
- Dataset overview
- Identified data quality problems
- Normalized financial table
- Recommended handling strategies
- Decisions requiring review
- Next recommended development phase

Do not scaffold the application.
Do not install dependencies.
Do not implement UI components.
Do not create a remote GitHub repository.
Do not commit, push or deploy anything.

Complete only workspace initialization, documentation
and independent dataset analysis.

Stop and wait for my review before proceeding.
```

### Work record

- **Objective** — Establish the local workspace, preserve original evidence and independently analyze the fictional filings. Stop at review.
- **Actions and files** — Verified D and checked the source first. Created `D:\FileSure`, `data` and `docs`. Copied `data\filings.json` byte for byte. Created `AGENTS.md`, `docs\DATA_ANALYSIS.md` and this append-only log. The single `PROJECT_CONTEXT.md` is shared with the overlapping follow-up. Saved the available conversation in `D:\FileSure-private\chat-01.txt` outside the future repository.
- **Checks** — Source and copy matched 3,164 bytes and SHA-256 `ba2e47f2f4185975d3f34483f1397baf8e0a6db06c57d84d1baddd862dadff1c`, including a direct byte comparison. Node.js v24.13.0, npm 11.6.2 and Git 2.52.0.windows.1 responded. Decimal and integer calculations agreed. The worksheet passed checks against all 19 rows, nine FY slots and six annual changes.
- **Problems and corrections** — The version check generated 72 Node cache files on D. Automatic approval review blocked recursive deletion by policy. Preserved them instead in `D:\FileSure-cache\node-compile-cache` and disabled compile caching in subsequent analysis processes. The fixture contains an equivalent duplicate, a revision, period gaps, date ordering issues, an unresolved loan sequence and a possible unit anomaly.
- **Decisions** — Count S1081 once for analysis, use S1171 provisionally, retain all originals, leave 2020-21 empty and keep S1239 as stated. No software installed, repository created or application work started.
- **Remaining** — Review the proposed handling, choose the stack and input scope later and verify the complete original chat before submission. The partial archive cannot contain the final reply of an active turn.

## Prompt 01B • Independent technical review

**Verified check time** — 2026-12-23 14:55:05 IST from the local system clock. The separate message receipt time is unavailable. “01B” is the chronological label assigned to this follow-up.

### Original user prompt

```text
Update the existing PROJECT_CONTEXT.md file located at:

D:\FileSure\PROJECT_CONTEXT.md

Prepare a comprehensive, self-contained progress report
for independent technical review.

Include the following:

1. Complete project overview and requirements.
2. Current development phase.
3. Verified local workspace and folder structure.
4. Installed development tools and versions.
5. Requirements completed from Prompt 01A.
6. Partially completed, pending and blocked tasks.
7. All files created or modified.
8. Complete dataset analysis and findings.
9. All identified data inconsistencies with filing IDs.
10. Normalized financial calculations and tables.
11. Proposed handling strategies and justification.
12. Technical decisions and assumptions.
13. Errors encountered and corrections made.
14. Actual verification results.
15. Remaining decisions requiring human review.
16. Progress checklist.
17. Exact next recommended steps.

Clearly distinguish between completed work, proposed
solutions and unverified assumptions.

Preserve all relevant numerical values, original evidence
and previous findings.

Update docs/PROMPT_LOG.md accordingly.

Maintain a single cumulative PROJECT_CONTEXT.md file.
Do not generate unnecessary duplicate reports.

Ensure the context is sufficient for another AI assistant
to understand, verify and continue the project without
requiring the entire conversation.

Do not begin any new development work.

Once completed, confirm the absolute path of the updated
Markdown file and open its containing folder in Windows
File Explorer if available.
```

### Work record

- **Objective** — Consolidate all Phase 1 evidence in one cumulative context suitable for independent review and resumption, update the prompt log and open the project folder.
- **Actions and files** — Incorporated the full progress report into `D:\FileSure\PROJECT_CONTEXT.md`, appended this entry to `docs\PROMPT_LOG.md` and extended the private, in-progress message snapshot on D. The report includes every raw record, the nine-year table, six valid adjacent comparisons, assumptions, unresolved evidence, proposed decisions, a checklist and an ordered next phase. No additional progress report produced.
- **Verified results** — Both saved Markdown tables matched 19/19 source rows, 9/9 FY slots and 6/6 adjacent comparisons. File inventory showed exactly the five requested files. Rechecked the original and local dataset for byte equality, 3,164 bytes and the expected SHA-256. File Explorer is available.
- **Problems and decisions** — No previous context file existed when this prompt arrived during setup. Created the single cumulative file directly with both prompts in scope. No application development, package installation, repository operation or deployment performed.
- **Remaining** — Open the containing folder after writing this entry, verify the saved log and stop for human review. Confirm the intended units and timeline policy if possible. Complete the private transcript only once the full conversation is available.

**Completion check • 2026-12-23 14:55:41 IST** — The four project Markdown files and private message snapshot matched their intended text on read-back. Both original prompts were preserved. Windows File Explorer reported a visible D:\FileSure folder with PROJECT_CONTEXT.md selected. The remaining work is human review and later completion of the conversation archive.

## Prompt 02 • UI/UX research and design planning

**Verified work times** — 23 December 2026, 15:04:56 IST for the initial fingerprint check and 15:13:19 IST for the design verification read-back. These are local machine times. Exact prompt receipt time was not recorded.

### Original user prompt (Pasted text.txt)

```text
Continue the FileSure project from Phase 1.

Before proceeding, read:

- AGENTS.md
- PROJECT_CONTEXT.md
- docs/DATA_ANALYSIS.md
- data/filings.json

Verify that Phase 1 has been completed successfully.
Preserve all existing work and decisions.

PHASE 2 — UI/UX Research and Design Planning

OBJECTIVE

Design a professional financial storytelling webpage
that allows a business owner to understand the company's
history, financial performance and data quality issues
within 60 seconds.

The experience should feel like a thoughtfully designed
financial intelligence product suitable for FileSure's
actual customers.

1. DESIGN RESEARCH

If internet access is available, research relevant
design patterns from:

- FileSure (filesure.in)
- Screener.in
- Tofler
- Stripe Dashboard
- Vercel Dashboard
- Linear
- shadcn/ui
- Tremor

Study their information hierarchy, financial charts,
typography, spacing, navigation and responsive layouts.

Provide reference URLs and explain which design patterns
would benefit our application.

Do not directly copy proprietary designs, branding,
source code or assets.

If browsing is unavailable, explicitly mention this.
Do not claim to have researched websites you cannot access.

2. DESIGN DIRECTION

I prefer a professional, modern and minimal financial
intelligence interface.

Consider:

- Light theme with subtle neutral backgrounds.
- White content surfaces.
- Deep navy or charcoal typography.
- Restrained purple accents inspired by FileSure.
- Green and red for financial performance.
- Amber for data quality warnings.
- Consistent spacing and alignment.
- Refined typography using Inter or a suitable alternative.
- Subtle borders and minimal shadows.
- Professional icons instead of emojis.
- Consistent Indian currency formatting.

Avoid excessive gradients, decorative animations,
oversized headings, unnecessary glassmorphism,
generic AI-generated layouts and excessive cards.

Every visual element should serve a meaningful purpose.

3. INFORMATION ARCHITECTURE

Propose a single-page experience containing the following
sections where appropriate.

A. Company Overview

- Company name
- Incorporation date
- Available company information
- Reporting period
- Clear fictional-data disclaimer

B. Executive Summary

A short, plain-language business narrative explaining
the company's journey, major financial changes and
important uncertainties.

Generate insights deterministically from the dataset.
Do not require external AI APIs.

C. Financial Highlights

Consider displaying:

- Latest reported revenue
- Latest reported profit
- Profit margin
- Available financial years

Avoid misleading growth percentages when underlying
financial records are unreliable.

D. Financial Performance

Design a clear visualization of revenue and profit
across financial years.

Consider:

- Interactive tooltips
- Clearly distinguishable financial metrics
- Negative profit representation
- Missing financial year representation
- Revised filing indicators
- Suspicious financial value annotations
- Accessible alternative data table

Ensure the chart remains readable despite large differences
between revenue and profit values.

Explain which chart type is most appropriate and why.

E. Company Journey

Design a chronological timeline covering:

- Incorporation
- Financial milestones
- Share allotments
- Director changes
- Loan-related filings
- Annual returns
- Other significant events

Keep financial years separate from actual filing dates.

F. Data Quality and Transparency

Provide a clearly discoverable section explaining:

- Duplicate records
- Revised financial statements
- Missing financial periods
- Inconsistent date formats
- Mixed monetary units
- Suspicious financial values
- Unusual loan filing chronology
- Additional verified data issues

Each issue should communicate:

- What was found
- Why it matters
- How it was handled
- Relevant source filing IDs

Distinguish confirmed errors from suspected anomalies.

G. Source Records

Consider a compact expandable section for users who
want to inspect original filing information.

Keep technical details secondary to the business story.

4. RESPONSIVE DESIGN

Plan layouts for:

- Mobile: 360px and 390px
- Tablet: 768px
- Laptop: 1366px
- Desktop: 1440px and above

Ensure:

- No unintended horizontal scrolling.
- Readable financial figures.
- Touch-friendly interactions.
- Responsive charts and tooltips.
- Proper handling of long company names.
- Keyboard accessibility.
- Sufficient colour contrast.
- Information is understandable without relying on colour alone.

5. EDGE CASE DESIGN

Explain how the interface will handle:

- Empty datasets
- Malformed JSON
- Missing financial values
- Negative financial values
- Unknown monetary units
- Extremely large figures
- Very long text
- Missing financial years
- Conflicting records
- Invalid dates

6. TECHNOLOGY AND ARCHITECTURE

Evaluate the following proposed stack:

- React
- TypeScript
- Vite
- Tailwind CSS
- Recharts
- Lucide React
- Vitest
- Vercel

Recommend the smallest practical dependency set.

Propose a simple component structure and data-processing
architecture that separates financial calculations,
data validation and presentation.

Avoid overengineering.

7. DESIGN DELIVERABLES

Prepare two distinct design concepts:

Concept A:
A modern financial intelligence dashboard.

Concept B:
A narrative-first company storytelling experience.

For each concept, provide:

- Proposed visual hierarchy
- Desktop layout
- Mobile layout
- Colour palette with HEX codes
- Typography
- Component arrangement
- Chart recommendations
- Advantages and disadvantages
- Suitability for the official assignment

Recommend the strongest approach or a justified
combination of both concepts.

If visual preview capabilities are available, create
lightweight desktop and mobile design mockups using
the actual supplied company data for review.

Save design documentation in:

docs/UI_UX_PLAN.md

Keep all project-related files inside D:\FileSure.

8. RESTRICTIONS

Do not implement the production application yet.
Do not install dependencies.
Do not scaffold the frontend.
Do not modify the original JSON.
Do not commit, push or deploy anything.
Do not introduce unnecessary features.

Stop after completing design research, design proposals,
architecture planning and any available design previews.

Wait for my design approval before implementation.
```

### Work record

- **Objective** — Continue after Phase 1 through design review only. Research eight references, compare two concepts, prepare static mobile and desktop previews and propose a small architecture.
- **Actions** — Read the standing instructions, cumulative context, worksheet, latest log entry and raw data. Rechecked Phase 1. Studied public pages and documentation for all eight references. Designed both concepts around the actual accounts, documented five target widths and compared chart and stack choices.
- **Files** — Created `docs\UI_UX_PLAN.md` and `docs\previews\A-desktop.png`, `A-mobile.png`, `B-desktop.png` and `B-mobile.png`. Updated `PROJECT_CONTEXT.md` and appended this record. Kept all new files inside `D:\FileSure`.
- **Verification** — Both JSON files match the supplied 3,164-byte fingerprint. Both Phase 1 reports passed 19 source row, nine FY slot and six adjacent change checks. The plan’s eight amount pairs and margins and one gap matched. All four previews passed PNG integrity and dimension checks. Checked selected color pairs numerically and inspected the layouts.
- **Problems and corrections** — Adjusted web result parsing to the actual text response. Used accessible public documentation when guessed routes failed. Used process-local UTF-8 after a console encoding error. Corrected a crowded chart label in A and added bottom space in B.
- **Decision proposed** — B’s opening story and readable data table with A’s visual system, latest metrics and coordinated charts. Retain the Phase 1 handling of missing, revised, duplicate and questionable records. No new development or dependency changes.
- **Remaining** — Await design approval before implementation. Real device, keyboard, assistive technology and 60-second tests are pending. Retain the original conversation for eventual unedited submission. The prior external snapshot remains unchanged.

### Prompt 02 • Follow-up verification of the original design request

The first Phase 2 request and its execution record remain above, verbatim and in their original order. At 15:17:32 IST on 23 December 2026, the original pasted request was found exactly once. At 15:17:50 IST the two JSON fingerprints and byte comparison, both Phase 1 reports, the Phase 2 financial table and all four static previews passed repeat checks. The design work produced proposals and PNGs only. The final review recommended a combination of A and B. Design approval and implementation remain pending.

## Prompt 02B • Cumulative Phase 2 handoff

**Verified turn start** — 23 December 2026, 15:17:19 IST from session metadata. The number 02B identifies the follow-up to the existing Prompt 02.

### Original user prompt

```text
Update the existing PROJECT_CONTEXT.md with all completed
work from Phase 2.

Preserve the previous dataset analysis, project requirements
and confirmed decisions.

Include:

- Phase 2 requirements and completion status.
- Design references actually researched.
- Reference URLs.
- Both proposed design concepts.
- Recommended design direction and justification.
- Colour palette and typography.
- Proposed desktop and mobile layouts.
- Financial visualization strategy.
- Data quality presentation strategy.
- Responsive and accessibility decisions.
- Recommended technology stack.
- Proposed component architecture.
- Files created or modified.
- Design preview locations, if generated.
- Pending decisions requiring my approval.
- Exact next development phase.

Clearly distinguish researched findings, recommendations
and implemented work.

Update docs/PROMPT_LOG.md with both Phase 2 prompts
and their actual execution results.

Maintain one cumulative PROJECT_CONTEXT.md file.

Do not begin implementation, install dependencies,
commit, push or deploy anything.

Confirm the absolute path of PROJECT_CONTEXT.md and
open its containing folder in Windows File Explorer
if available.
```

### Work record

- **Objective** — Make the existing context self-contained for design review and handoff, preserve all prior evidence, account for both Phase 2 prompts and open the project folder.
- **Actions and files** — Expanded section 10 in `D:\FileSure\PROJECT_CONTEXT.md`. Appended this record and the verification note above to `D:\FileSure\docs\PROMPT_LOG.md`. Preserved sections 1–9 and all earlier log entries. No new project files were needed.
- **Results** — Recorded all eight design references, both concepts, the recommended combination, visual specifications, data presentation, accessibility, proposed stack and components, file locations, open decisions and the proposed Phase 3 boundary. Confirmed all 15 URLs from the plan were present and all six local link occurrences resolved. The two prior reports again passed checks for 19 source rows, nine FY slots and six annual changes. At 15:20:07 IST Explorer reported a visible `D:\FileSure` window with `PROJECT_CONTEXT.md` selected.
- **Problems and corrections** — The first comparison found a missing W3C chart accessibility reference. Automatic approval review blocked a combined edit, verification and Explorer command by policy. Separate operations succeeded. A stale character-count check stopped a write before changes. The current text was compared directly before adding the missing link and checking the saved result.
- **Decisions and remaining work** — No new design or technology approval inferred. Await the user's selection of layout, input scope, handling of uncertainty and tooling. Phase 3 is proposed as local setup and tested financial data processing after authorization. No implementation, dependency installation, Git operation or deployment occurred.

## Prompt 03 • React dashboard foundation and local review

**Verified session start** — 23 December 2026, 15:24:50 IST from local thread metadata. The final build and HTTP check were recorded at 15:33:00 IST. The subsequent file check was recorded at 15:33:27 IST.

### Original user prompt

```text
Continue the FileSure project after reading PROJECT_CONTEXT.md,
AGENTS.md and docs/UI_UX_PLAN.md.

I have reviewed both design concepts. Finalize Concept A's
dashboard layout combined with Concept B's storytelling approach.

Use my personal React portfolio as a visual reference:
https://my-portfolio-seven-teal-k006lqfw94.vercel.app/

Maintain the same professional colour grading and smooth
visual interactions using the following palette:

- Primary accent: #FF2A2A
- Background: #000000
- Sections: #0A0A0A
- Cards: #0F0F0F
- Gradients: #141414 to #1F1F1F
- Typography: Inter

Initialize React, TypeScript and Vite inside D:\FileSure.
Create a clean, maintainable project structure with reusable
components, centralized CSS variables, responsive layouts,
subtle gradients, smooth transitions and professional navigation.

Implement only the application foundation, navigation and
overall layout during this phase. Keep financial calculations,
charts and remaining feature implementation for subsequent phases.

Preserve existing files, keep project dependencies and caches
on D drive, verify the build and start the local development
server for visual review.

Do not commit, push or deploy yet.

Update PROJECT_CONTEXT.md and docs/PROMPT_LOG.md with completed
work, decisions, issues and next steps.
```

### Work record

- **Objective and scope change** — The user approved A’s dashboard with B’s narrative and specified the dark portfolio-inspired palette and Inter. Foundation, navigation and layout took priority over section 10.10’s previously proposed financial processing milestone.
- **Work** — Reviewed project instructions, the saved context, plan and live portfolio. Initialized the React and TypeScript project with Vite in place. Implemented the responsive shell, desktop and mobile section navigation, focus handling, reduced motion, theme variables, local typography, original SVG packaging artwork and replaceable preview content. Started a loopback-only server and opened the review page.
- **Created** — `package.json`, `package-lock.json`, `tsconfig.json`, `vite.config.ts`, `index.html`, `.gitignore`, `src/main.tsx`, `src/App.tsx`, `src/preview.ts`, `src/styles.css`, `src/components/Header.tsx`, `src/components/Icon.tsx`, `src/assets/carton.svg` and `public/mark.svg`. Generated `node_modules`, Vite caches and `dist` on D. Used `D:\FileSure-cache\npm` and `D:\FileSure-cache\temp` for local npm cache, temporary files and server logs.
- **Updated** — `PROJECT_CONTEXT.md` and this log. All earlier entries, data and design materials preserved.
- **Results** — Type-check and production build passed twice. HTTP 200 at [the local review page](http://127.0.0.1:5173/). All five anchor links and active states worked. Escape returned focus. The menu remained usable in short landscape. No horizontal overflow at 360, 390, 768, 1366, 1440 or 667 px. No browser warnings or errors observed in review. Verified JSON byte equality and original fingerprint.
- **Issues and corrections** — Used the live browser after a failed text-only portfolio lookup. Loaded the actual local Inter WOFF2 after finding no separate Latin CSS entry. Refined opening line wrapping and limited mobile menu height before the final build.
- **Decisions and remaining work** — Values and narrative are static preview material. No financial calculations, charts or data features were implemented. Await visual review, then seek authorization for the validated financial model. No global changes, commit, push or deployment.

## Prompt 04 • Filing validation and financial calculations

**Verified times** — Session start 23 December 2026, 15:35:03 IST. The final test, type-check and build sequence finished at 15:40:08 IST. The separate worksheet comparison ran at 15:40:34 IST.

### Original user prompt

```text
Continue the FileSure project after reading PROJECT_CONTEXT.md,
AGENTS.md and docs/DATA_ANALYSIS.md.

Implement the data processing and financial calculation layer
using the original data/filings.json as the source of truth.

Create reusable, strongly typed TypeScript functions to:

- Validate and normalize incoming filing records.
- Handle inconsistent date formats and chronological ordering.
- Convert rupees, lakhs and crores into a common INR unit.
- Identify duplicates and count S1081 only once.
- Prefer revised filing S1171 while preserving S1166.
- Represent FY 2020-21 as missing without assuming zero.
- Flag S1239's suspicious monetary unit without modifying it.
- Identify the unusual loan filing sequence.
- Calculate revenue, profit, profit margin and meaningful
  year-over-year changes.
- Generate structured data quality findings with filing
  references and explanations.

Keep all calculations dynamic and independent of UI components.
Avoid hardcoding results or creating unnecessary abstractions.

Verify the calculated results against these expected values:

- Original records: 19
- Unique filing IDs: 18
- Reported financial years: 8 of 9
- Latest revenue: ₹11,24,60,000
- Latest profit: ₹1,02,30,000
- Latest profit margin: 9.10%

Write focused Vitest unit tests covering the financial logic,
missing values, duplicate records, invalid inputs, revisions
and edge cases.

Run the tests, TypeScript checks and production build.
Report any discrepancies and explain how they were resolved.

Preserve the existing UI foundation and original JSON.
Do not implement dashboard components, charts, commit,
push or deploy during this phase.

Update PROJECT_CONTEXT.md and docs/PROMPT_LOG.md with completed
work, decisions, issues and next steps.
```

### Work record

- **Objective** — Build the typed financial model directly from the original filings and verify it without changing the dashboard.
- **Actions** — Read the context, instructions and data analysis. Verified the source fingerprint. Added form validation, date and FY handling, unit conversion, duplicate and revision selection, explicit gaps, loan and unit flags, comparable annual changes and structured explanations. Added Vitest as a development dependency.
- **Files** — Created `src/data/finance.ts`, `filings.ts`, `report.ts`, `source.ts` and `report.test.ts` in the same folder. Updated `package.json`, `package-lock.json`, `PROJECT_CONTEXT.md` and this log. Regenerated local dependencies, caches and build output on D.
- **Verified** — All six targets matched. There are 19 original rows, 18 IDs and 8 reported FYs in 9 slots. FY 2024–25 revenue is ₹11,24,60,000, profit ₹1,02,30,000 and margin 9.10%. Final Vitest 32/32, standalone TypeScript and production build passed. Separate worksheet checks matched ten raw accounts, nine annual slots and six arithmetic changes. Existing UI and input hashes were unchanged.
- **Problems and correction** — The initial run passed 29/30. One synthetic row had both an unknown form and an absent date. Corrected the test’s one-finding-per-row assumption and checked both reasons. Added two edge tests. No financial discrepancy was found.
- **Decisions** — No invented amounts, inferred loan balance or unit relabeling. Preserve both S1081 rows and S1166, select S1171 and suppress comparisons across gaps or the S1239 review flag. Use the stated unit and signed INR differences for profit. Ten structured findings include two suspected issues.
- **Remaining** — Await approval to connect the model to the shell. The UI still uses static preview content. No dashboard components, charts, commit, push or deployment in this phase.

## Prompt 05 • Complete the frontend

**Verified execution** — 23 December 2026 IST. Final verification finished at 18:08:13 IST.

### Original user prompt

```text
Continue from PROJECT_CONTEXT.md and use the existing UI
foundation and financial processing layer.

Complete the remaining frontend implementation in this phase.

Follow the approved hybrid design and my portfolio-inspired
black-and-red theme with smooth gradients and transitions.

Implement:

1. Company overview with dynamic business storytelling.
2. Financial summary cards with Indian currency formatting.
3. Interactive revenue and profit/loss charts with tooltips.
4. Chart/Table toggle with detailed financial figures.
5. Expandable chronological company timeline.
6. Data quality section explaining every identified issue.
7. Expandable source records with all original filings.
8. Responsive navigation and mobile-friendly layouts.
9. Empty, invalid and missing data states.
10. Accessible interactions and subtle animations.

Use existing financial functions without duplicating logic.
Ensure every displayed value is dynamically calculated.
Preserve all previously agreed data handling decisions.

Make the application visually polished, professional and
production-ready without unnecessary dependencies.

Run tests, TypeScript checks and production build. Fix any
errors and start the local development server.

Minimize unnecessary tool calls, repeated file inspections
and lengthy explanations to conserve usage.

Do not commit, push or deploy yet.

Update PROJECT_CONTEXT.md and docs/PROMPT_LOG.md with completed
work, decisions, issues and next steps.
```

### Work record

- **Objective and decisions** — Complete the approved dark dashboard using the existing financial model. Use native controls, disclosures and CSS chart columns. Provide a year selector and exact financial table alongside chart interactions.
- **Actions and files** — Connected the report in src/App.tsx, adjusted header navigation and style order, updated the page metadata, added presentation.ts, Performance.tsx, Evidence.tsx and report.css, and updated PROJECT_CONTEXT.md and this log.
- **Verification** — 32 tests, TypeScript and final production build passed. The local server returned HTTP 200. Browser checks covered hover, table, source links, timeline, findings, mobile menu, responsive overflow and empty, malformed and invalid input. No page exceptions were observed.
- **Issues and corrections** — The combined shell check was blocked before execution. Ran verification separately and reused the live local server. A final chart refinement labeled zero explicitly, and the opening narrative handles a latest loss.
- **Remaining work** — Reader comprehension, physical-device and assistive-technology review, then public delivery when authorized.

## Prompt 05B • Continue

### Original user prompt

```text
continue
```

**Result** — Continued the active frontend task through the implementation, browser checks, final build and handoff recorded under Prompt 05. No scope change.

## Prompt 06 • Final end-to-end delivery

### Original user prompt

```text
Complete the FileSure project after reading PROJECT_CONTEXT.md,
AGENTS.md, README.md and the existing source code.

Perform the final end-to-end delivery work:

1. Run tests, TypeScript checks and production build.
2. Fix all functional, responsive, accessibility and console
   errors found during verification.
3. Confirm all financial values and data-quality explanations
   against data/filings.json.
4. Remove unused files, debug code, secrets and temporary caches.
5. Verify .gitignore and preserve the original dataset and
   required documentation.
6. Create one meaningful final Git commit without rewriting
   previous history or force-pushing.
7. Push the complete project to my public GitHub repository.
8. Deploy the application to my Vercel account.
9. Test the public Vercel URL on desktop and mobile.
10. Create a final submission checklist containing:
    - Live website URL
    - Public GitHub URL
    - Required AI-chat links or archive location
    - Video requirements
    - Known limitations
    - Final testing results

Do not submit the FileSure assignment form.

If GitHub or Vercel authentication is required, ask me only
when the login or confirmation is needed. Do not create another
repository or deployment if an existing one can be reused.

Update PROJECT_CONTEXT.md and docs/PROMPT_LOG.md with completed
work, decisions, issues, verification results and final links.
```

**Verified execution** — 23 December 2026 IST. The prompt was received after the Phase 6 QA review.

### Work record so far

- Read the current instructions, cumulative context, README, ignore rules and source tree.
- Re-ran `npm.cmd test` (33/33), `npm.cmd run typecheck` and `npm.cmd run build`; all passed. The local server returned HTTP 200.
- Confirmed the source and project dataset remain 3,164 bytes with the expected SHA-256. Confirmed the independent account arithmetic and latest financial values.
- Inspected the connected GitHub account. It contains no existing repository named or clearly scoped to FileSure. No `.git` directory or remote exists in `D:\FileSure`.
- Added the Phase 6 QA section to `PROJECT_CONTEXT.md` and this Prompt 06 entry. The remaining delivery work is blocked only on selecting or authorizing a public GitHub repository target and the corresponding Vercel project/hosting target. No repository or deployment was silently created.

### Remaining work

### Final execution result

The user authorized creation. Created public GitHub repository [Brajesh2244/FileSure](https://github.com/Brajesh2244/FileSure), pushed application commit `4af5d94aa5815f22b4ff1667e48d22f345587de`, created the Vercel project `filesure` under `h-ad1d`, and deployed production successfully. Documentation and ignore-rule follow-ups were pushed as `7f89df6` and `038b776`. The live URL is [https://filesure-six.vercel.app/](https://filesure-six.vercel.app/). Browser verification passed at desktop and mobile viewport sizes, with HTTP 200, expected financial values, 9 table rows and no console errors or horizontal overflow. The assignment form was not submitted. Generated `.env.local`, dependency/build directories and local caches were removed after deployment. Final URLs and the submission checklist were added to `README.md` and `PROJECT_CONTEXT.md`.
