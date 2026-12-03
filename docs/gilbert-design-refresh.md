# Gilbert Devlyn Design Refresh - Updated November 26, 2026

The single task list is section 23 of `Gilbert_Devlyn_Website_SOP.md`. This document records implementation choices and test evidence, not a second backlog. Enrique remains credited as the source of the supplied design feedback; Gilbert Devlyn is the website/client name.

## Implemented

- Shared Inter typography and the supplied teal, sage, blue and purple palette.
- New navigation, responsive menu, language controls and footer.
- Home V2 layout, experience grid, credentials, focus illustrations, assessment entry and service overview.
- About V1 layout, shorter biography, experience, qualifications and discreet assessment invitation.
- Services V1 layout and illustrations. Retained the correct existing 1:1 copy and correctly paired the help/outcome labels.
- Self-Assessment V1 introduction, privacy explanation, process and contact CTA.
- Profile modal connected to the existing validation, consent, draft and assessment logic.
- Equivalent English and Spanish content. Public subpages preserve their language on refresh and in new tabs.
- Extracted portraits, wordmarks, institution logos and illustrations from Enrique's supplied PDFs into `public/brand`.
- Replaced empty image placeholders with existing project imagery. Omitted the sample phone number.
- November 12 fixes: one phone focus boundary, responsive country menu, keyboard dismissal/focus return, mobile process disclosure, persistent privacy-policy access after errors, and a separate close toolbar.
- November 12 polish: navigation/button type scale, semantic success/error feedback, intact assessment headline, privacy emphasis, fact separators and a left-aligned contact strip.

## Review Decisions

- The November 19 feedback removes the duplicate plain Self-Assessment navigation link. Desktop keeps one purple assessment CTA; mobile keeps one assessment entry in its menu. Footer contact links and conversation CTAs still open email to `info@gilbertdevlyn.com`; no separate Contact page or booking integration was supplied.
- The PDFs disagree on FFI membership/certification wording. The site uses certification wording, not the unconfirmed Fellow claim.
- The supplied Denver degree label differs from existing site content. The existing IMBA and Management/Marketing wording is retained pending Enrique's confirmation.
- The new Home reference has no video section. The implementation follows the new reference; a real Gilbert video remains a separate content decision.
- November 26 feedback supersedes the November 19 approval of recreated consultation images. Both Home placements now use real Pexels photographs by Vlada Karpovich and Mikhail Nilov. Bilingual alternative text does not claim the subjects are Gilbert or his clients. Provenance is recorded in `docs/image-credits.md`; publication of this replacement revision is pending.
- The white-to-sage gradient is restored on all four public page heroes. The enlarged logo tagline spans the wordmark width. Phone layouts retain readable typography, compact disclosures and accessible controls.

## November 19 Document Corrections

November 26 photo follow-up: replaced only the two Home consultation photographs, preserved the full group-photo frame, and adjusted the portrait crop for desktop/tablet/phone. `npm run verify` passed. Browser review covered English and Spanish, 320px/390px phones, 768px tablet and 1440px desktop with both images loaded and no horizontal overflow. Physical-device testing and publication remain pending; scoring, email and database code were not changed.

Sources: [Gilbert Devlyn - Live version feedback](https://docs.google.com/document/d/1pB-DoiXkK-Yj-vQUOWPbtzAViNSFpv70EWYyUOZ7kTo/edit) and the supplied `correcciones.docx`. Both are implemented and locally verified, then pushed as `233162d` on November 19. Live deployment verification remains pending.

- All seven visual feedback points: full-width readable tagline; consistent headline/button capitalization; no duplicate desktop assessment link; restored gradients; modal intro divider, outlined steps and result chips; outlined profile-use block and separated actions/consent; approved replacement consultation images.
- All thirteen distinct bilingual copy changes: 5+ years of committee experience; 12+ years operational/executive leadership; iPEC coaching credential; Family Council & Family Agreements; a consistent non-judgmental assessment introduction; revised About headline; Bridging Generations; Confidentiality Throughout; footer description; Services headline; Services introduction; What You Can Expect; Start With A Conversation closing copy.
- The detailed About biography distinguishes committee chairmanship since 2025 from committee membership experience. IMD is described as a Board Director Diploma. Current non-executive board experience is distinct from independent board director services offered. No direct ICF qualification is implied.
- The same assessment-introduction heading is reused on Home, About and the Self-Assessment landing page. Headings/buttons use the requested initial capitals while paragraphs and official institution names retain natural casing.
- The service closing action opens a conversation by email, with assessment secondary. It does not claim to book a calendar appointment.
- Regression coverage: `npm run verify`; eight English/Spanish viewport pairs from 320px through 1440px, including landscape phones; six full 50-question journeys; results charts; refresh/resume; mocked save/retry; eight profile validation/focus/privacy checks. Tests block live writes and email sends. Screenshots are under `output/mobile` and `output/website-review`.
- React Doctor's changed-files scan reported no issues; its remote score endpoint was unavailable. The existing build chunk-size warning remains. Physical iPhone/Android and production delivery were not retested by this revision.

## Phone Polish Follow-up - November 19

- Separate revision after `233162d`, included in the user-approved November 26 publication bundle. Approved bilingual copy, scoring, persistence, email and report-generation logic are unchanged.
- Phone calls to action fill their row; long interior hero headings use a smaller fixed type size; footer navigation uses two columns. On short landscape screens the header scrolls away rather than occupying the reading area.
- The phone About page presents its heading and portrait before the biography, with corrected crop positioning. Desktop presentation remains unchanged.
- The phone profile dialog uses the full viewport with safe-area padding; close, disclosure, country options and privacy links have 44px touch targets. Reduced-height viewport checks exercise country search, invalid inputs, privacy return and focus containment.
- Questions have a more compact progress header and introduction, without repeating the topic name or showing desktop keyboard tips. Selected numeric answers use dark teal with light text; unselected labels also have stronger contrast.
- Phone results omit the duplicate decorative score ring and use a smaller stage heading. Scores, charts, topic details, unknown-answer reporting and report actions retain their behavior.
- `verify-mobile-browser.mjs` passes both languages at 320, 360, 375, 390, 430, 568, 768, 844, 1024, 1280 and 1440px, including landscape phones. Seven route fixtures, all image loads, overflow, six complete 50-question flows, resume, and simulated report failure/retry/success are covered.
- `verify-profile-browser.mjs` passes four widths in both languages, including reduced 430px viewport-height checks on phones. Additional About portrait checks/screenshots cover 320, 390 and 430px in both languages. `npm run verify` passes; the pre-existing bundle-size warning remains.
- React Doctor's changed-files scan reported no issues; its remote numerical score was unavailable.
- These are browser-emulated checks, not physical-device or live delivery tests. Screenshots are in `output/mobile` and `output/website-review`.

## Draft Video Preview - November 26

- The user approved publishing draft videos from the November 12 Frame.io share for Enrique to review their placement. Video editing and final content approval are outside this preview.
- Home uses `home-en.mp4` / `home-es.mp4` (when families seek support); About uses `about-en.mp4` / `about-es.mp4` (who Gilbert is); Services uses `services-en.mp4` / `services-es.mp4` (working with Gilbert).
- The self-assessment introduction uses the Services source starting at 45 seconds in English and 59 seconds in Spanish (English adjusted from 46 seconds with the December 2 delivery). No video is added to questions or results.
- Six 720p review copies and eight poster images live in `public/videos/drafts/`. Native controls, `playsInline`, no autoplay and `preload="none"` preserve the click-to-play preview behavior. Videos now render in production rather than only on localhost.
- November 28 update: replace Spanish About with `ES_Quien_Soy_v3.mp4` (70.571 seconds) and Spanish Services with `ES_¿Cómo se ve trabajar conmigo_V2.mp4` (87.531 seconds), using the unchanged 720p review downloads from the [November 26 Frame.io delivery](https://next.frame.io/share/dfa9f388-a871-4f30-9332-7ceaf3dab4c3/). The Spanish assessment still starts the Services source at 59 seconds, on its assessment title card. Refresh the three Spanish posters and version their media URLs to avoid stale browser caches. English and Home assets are unchanged. This is a user-authorized preview for Enrique, not final editorial approval.
- November 28 verification: `npm run verify` passed, including the production build (existing large-chunk warning). Browser playback checks confirmed the revised sources and durations, assessment playback at 59 seconds, phone-sized layouts without horizontal overflow, and unchanged English/Home URLs. Physical phones and a complete editorial/audio review were not checked. The optional React Doctor command stalled without output and was stopped; no score was available.
- Local browser checks verified all six sources play, language-specific assessment start times, desktop layout and 320/390px phone layouts. Physical-device playback and final audio/content approval remain separate checks.

### December 3 Video Refresh

- User authorized replacing and publishing the full [December 2 Frame.io delivery](https://next.frame.io/share/29c47e09-abc6-4994-bcd6-b8f83caf4d73/), keeping the existing placements.
- English: Home V2 (64.405 seconds), About V3 (91.925 seconds), Services V2 (70.699 seconds). Spanish: Home V2 (69.376 seconds), About V4 (70.571 seconds), Services V2 re-export (87.531 seconds).
- Copy the six supplied 720p H.264/AAC review files without re-encoding and refresh all eight posters. Version every video/poster URL with `v=20261203` so the earlier previews are not reused from browser caches.
- Keep the shared Services source for assessment introductions, starting at 45 seconds in English to include the opening sentence and 59 seconds in Spanish on the assessment title card. Native controls, inline playback, no autoplay and no preloading remain unchanged.
- Verification: `npm run verify` passed, including the production build (existing large-chunk warning). React Doctor reported no issues in changed files; its remote scoring service was unavailable. All six files matched their supplied downloads by SHA256 and decoded fully without errors.
- Chrome browser-tab checks confirmed all six sources play, assessment starts at 45/59 seconds, refreshed posters, and all eight page/language combinations without horizontal overflow at 390px and 1440px viewport widths. Temporary viewport overrides were reset. No assessment submissions were sent; physical-phone playback and a full editorial/audio review remain unverified.

## Verification

- `npm run verify`: scoring, configuration, lockfiles, UI copy/assets, Airtable persistence, API routes, serverless handlers, bilingual reports and production build.
- Browser checks: four pages in both languages at 1440, 1024, 390 and 320 pixels; image loading, overflow and refresh persistence.
- Assessment checks: consent, required fields, invalid email, dialog focus, draft resume, all 50 questions, results, Spanish mobile menu and profile, privacy-policy return and Escape.
- Repeatable profile UI regression: `node scripts/verify-profile-browser.mjs` with a running local site and Chrome. Use a locally installed Playwright module or set `PLAYWRIGHT_MODULE` to the host's bundled Playwright directory; `BASE_URL` defaults to `http://127.0.0.1:5173`. It checks both languages at four widths, captures screenshots, and blocks any attempted API writes.
- Screenshots are stored locally in `output/website-review` (git-ignored).
- Live email and Airtable delivery were not exercised. The restored checkout has no local production credentials; backend verification uses the project's test fixtures.

## Delivery Verification - November 12

- Actual local browser test: completed all 50 questions, then clicked "Save and email me my report" using synthetic data. `/api/results` returned HTTP 500, and the API log identified missing Airtable configuration.
- Local configuration inspection: no project `.env` and no Airtable or SMTP/Resend variables in the process, user or machine environment. The email function explicitly returned `skipped: true, reason: missing-smtp-config`.
- Confirmed in a browser with a simulated API response: `email.sent: false` still produces "Report saved and sent". This is an open product bug, not evidence of a sent email.
- Confirmed with an isolated API fixture: after persistence succeeds but the provider fails, retrying the submission skips mail as a duplicate. Delivery retry handling is an open product bug.
- `verify:airtable`, `verify:api`, `verify:serverless` and `verify:i18n` pass using fixtures. They do not prove production connectivity or inbox receipt.
- Local-only synthetic address: `assessment-qa@example.invalid`. Those local/error-simulation checks created no real provider emails or Airtable records. The later authorized production test is recorded below.
- Reproduction script and screenshots are local, git-ignored artifacts under `output/`. Both bugs and the configuration/live-verification steps are tracked in SOP section 23. No application behavior was changed during this verification.

## Production Verification - November 12

- Design/UI commit `fdda6eef2b11a0d9df203c1b98208797345a89c7` was pushed to `main`. Vercel reported a successful Production deployment; the updated profile controls are present at `https://gilbertdevlyn.com`.
- Live profile/browser checks passed in English and Spanish at 1440, 1024, 390 and 320px. API writes were blocked during those checks.
- A read-only `/api/group-status` lookup using an unused random group returned HTTP 200 and zero participants. Production Airtable read access works; this alone does not verify writes.
- Completed all 50 questions on the live site and reached the results page. An empty `/api/results` request correctly returned HTTP 400 without saving anything.
- Authorized real submission completed at approximately 05:00 UTC (13:00 Manila), labeled `QA TEST - Live verification 2026-11-12T05:00:09.342Z`, with synthetic answers and follow-up contact unchecked. One test assessment was submitted to the approved Gmail recipient.
- `/api/results` returned HTTP 200, `persistence: airtable` and `email: { sent: true, skipped: false }`. A separate group-status read-back returned one participant, confirming the saved session can be retrieved.
- Confirmed the participant report in the intended Gmail Inbox, from `info@gilbertdevlyn.com`, subject "Your self-assessment summary report is ready", at 13:00 Manila. The message contains the exact test label, expected score 60/100 and `gilbert-self-assessment-summary.pdf` attachment.
- The API's email success status is returned after both participant and advisor sends complete, so both messages were accepted by the provider. Gilbert's Outlook inbox receipt/forwarding has not been independently checked.
- One clearly labeled synthetic assessment remains in the production database for verification. No consultation request, extra participant invitation or duplicate test submission was sent.
- The delivered email lacks the Invite Someone action despite a one-person group. Inspect production `PUBLIC_SITE_URL`: the email builder suppresses the invitation when no valid public origin is available. This is a likely configuration cause, not a directly inspected environment value. The false-success/retry bugs also remain open.

## Mobile and Navigation Follow-up - November 12

- Mobile updates were deployed in `99a69b1`; the header Self-Assessment link followed in `541a442`.
- Both languages were checked at eight phone, landscape, tablet and desktop sizes. Six complete 50-question flows covered Back/Next, refresh/resume, unknown answers, readable results and mocked save failure/retry/success. These tests did not create production records or send emails.
- Live mobile navigation was checked in both languages after deployment. Physical-device/client review remains open.
- The user confirmed Gilbert's Outlook report receipt. This supplements provider acceptance and the participant's confirmed receipt; it was not an independent agent inspection of Outlook forwarding settings.

## Reference Files

Six PDFs from the user-provided `Enrique Feedback for Gilbert` folder: Design System V1-1, Home V2, About V1, Services V1, Self-Assessment V1 and Self-Assessment Modal.

The November 12 design refresh was pushed and deployed. The November 19 document corrections were pushed as `233162d`. The subsequent phone-polish revision and draft videos form the user-approved November 26 publication bundle. The delivery-check limitations above remain in effect.
