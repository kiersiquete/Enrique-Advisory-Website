# Gilbert Devlyn Website

The bilingual consulting website and family-enterprise self-assessment for **Gilbert Devlyn**. Enrique is the design/review collaborator, not the website's client name.

- Live website: [gilbertdevlyn.com](https://gilbertdevlyn.com)
- Latest deployed code checkpoint recorded here: `541a442`, November 12, 2026.
- GitHub: [Gilbert website repository](https://github.com/kiersiquete/Enrique-Advisory-Website). Its existing remote name is retained to avoid changing integrations.
- Documentation organized: November 14, 2026. This organization does not change application behavior or deploy anything.

## Start Here

1. [Documents index](docs/README.md): the project documents in one place.
2. [Project SOP and task tracker](Gilbert_Devlyn_Website_SOP.md): section 23 is the single task list. Earlier sections include historical requirements, not a claim that every feature is implemented.
3. [Design and verification record](docs/gilbert-design-refresh.md): implementation choices, supplied designs, completed checks and limitations.
4. [Assessment architecture](ASSESSMENT_ARCHITECTURE.md): technical/product specification; read together with the later SOP decisions and current code.

## Work Included

- Home, About, Services and Self-Assessment pages in English and Spanish.
- Gilbert's supplied branding, portraits, institution logos and illustrations; photograph attribution in [image credits](docs/image-credits.md).
- Privacy notice, profile validation, 50-question assessment, saved drafts, scoring, results chart and topic summaries.
- Result persistence, individual/advisor emails, PDF report generation and group/invitation endpoints.
- Responsive navigation, intake, question controls and results for phone, landscape, tablet and desktop.
- Automated scoring, configuration, UI, persistence, API, serverless and report-language checks; browser verification scripts.

This is an inventory of the code, not a declaration that all requirements are finished. The task tracker retains open email-delivery feedback/retry issues, invitation-email configuration checks, consultation workflow decisions, comparison access/reporting work and final content/privacy approval.

## Code Map

| Location | Contents |
| --- | --- |
| `src/components/WebsitePages.jsx`, `src/website.css` | Public pages, header/footer and profile dialog |
| `src/App.jsx`, `src/data/assessment.js` | Assessment flow, bilingual copy and results UI |
| `src/components/RadarPanel.jsx` | Results radar chart |
| `src/utils/results.js`, `server/scoring.js` | Scoring and results calculations |
| `api/` | Deployed serverless endpoints |
| `server/` | Local API, Airtable, email and PDF/report helpers |
| `public/` | Website images and brand assets |
| `scripts/` | Automated checks and browser QA |
| `docs/` | Design record, privacy draft and image sources |

## Local Development

```sh
npm ci
npm run dev
```

The normal web address is `http://127.0.0.1:5173`; Vite may choose another port if it is occupied. API configuration is separate: use `.env.example` as the variable-name reference, never as production credentials. Do not copy an old archive's `.env` into this project without checking that it is still the intended configuration.

```sh
npm run verify
npm run build
```

Browser checks require a running local site, Chrome and Playwright. Set `PLAYWRIGHT_MODULE` to an existing Playwright installation if it is not installed locally, then run:

```sh
node scripts/verify-profile-browser.mjs
node scripts/verify-mobile-browser.mjs
```

The mobile suite intercepts API calls. Fixture/browser checks do not prove live delivery; authorized production delivery evidence is recorded separately in the design record and task tracker.

## Naming and Archives

Use **Gilbert Devlyn Website** for new project folders and documents. Keep Enrique's name in historical meeting attribution and feedback credits. The existing GitHub remote, Vercel configuration and active C: workspace path were deliberately not renamed.

The organized E: collection includes the six November design PDFs, original meeting/review notes, selected QA screenshots and clearly labeled older local versions. It is a local project collection, not a public/client-shareable export: the historical archive can contain private configuration and test data.
