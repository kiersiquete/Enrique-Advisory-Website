import assert from "node:assert/strict";
import { existsSync, readFileSync } from "node:fs";
import { WEBSITE_COPY } from "../src/data/website.js";
import { COPY } from "../src/data/assessment.js";

const files = ["src/App.jsx", "src/data/assessment.js", "src/components/WebsitePages.jsx", "src/data/website.js"];
const bannedPatterns = [
  /download detailed pdf/i,
  /detailed pdf report/i,
  /reporte pdf detallado/i,
  /DetailedInputComparison/,
  /answer-by-answer table/i,
  /for the demo/i,
  /para el demo/i,
  /showDetailedReport/,
  /optionalReview/i,
  /view full review/i,
  /ver revisión completa/i
];

for (const file of files) {
  const source = readFileSync(file, "utf8");
  for (const pattern of bannedPatterns) {
    assert.equal(
      pattern.test(source),
      false,
      `${file} contains stale user-facing results/comparison copy: ${pattern}`
    );
  }
}

const appSource = readFileSync("src/App.jsx", "utf8");
const copySource = readFileSync("src/data/assessment.js", "utf8");
const storedResultSource = appSource.slice(
  appSource.indexOf("function browserStoredResult"),
  appSource.indexOf("function getInviteUrl")
);
assert.doesNotMatch(appSource, /fetch\(["']\/api\/invitations/, "invitations must use the visitor's email client");
assert.doesNotMatch(appSource, /view=admin-comparison|\/api\/comparison\?data=/, "advisor comparisons must not have a public browser route");
assert.match(appSource, /crypto\.getRandomValues/, "group and participant IDs must use Web Crypto");
assert.match(appSource, /expiresAt:\s*Date\.now\(\) \+ ttlMs/, "browser records must have an expiry");
assert.match(appSource, /browserStoredResult/, "completed browser results must be minimized");
assert.doesNotMatch(storedResultSource, /\b(profile|answers|groupId|participantId):/, "stored results must omit PII, answers, and bearer IDs");
assert.match(appSource, /ENABLE_MOCK_ROUTES\s*=\s*import\.meta\.env\.DEV/, "mock routes must be development-only");
assert.match(appSource, /en:\s*["']\/english["']/, "English must have a direct public route");
assert.match(appSource, /es:\s*["']\/spanish["']/, "Spanish must have a direct public route");
assert.match(appSource, /useState\(routeLanguageFromLocation\)/, "the initial language must come from the public route");
assert.match(copySource, /I understand and agree - begin/, "privacy acceptance must be explicit");
assert.match(copySource, /Open invitation email/, "invitation copy must describe the client-side mail action");

assert.deepEqual(Object.keys(WEBSITE_COPY.en).sort(), Object.keys(WEBSITE_COPY.es).sort(), "website translations must stay in sync");
for (const language of ["en", "es"]) {
  const website = WEBSITE_COPY[language];
  assert.equal(website.focusTitles.length, COPY[language].home.challengeItems.length);
  assert.equal(website.serviceTitles.length, COPY[language].services.items.length);
  assert.equal(website.servicePreviewTitles.length, website.serviceTitles.length);
  assert.equal(website.experience.length, 6);
  assert.equal(website.qualifications.length, 5);
  assert.equal(website.qualifications[1], "Board Director Diploma");
  assert.equal(website.qualifications[3], "Certified Professional Coach");
  assert.ok(COPY[language].about.educationItems.includes("Board Director Diploma · IMD"));
  assert.doesNotMatch(website.experience[1], /C-Suite/i);
  assert.equal(website.serviceHeroTitle, COPY[language].services.title);
  assert.equal(website.steps.length, 3);
  assert.equal(website.journey.length, 3);
  for (const value of Object.values(website)) assert.ok(value?.length, `empty ${language} website copy`);
  assert.notEqual(COPY[language].services.items[1].summary, COPY[language].services.items[3].summary, "1:1 advisory must not duplicate board services");
}
for (const asset of ["portrait-home", "portrait-about", "wordmark", "wordmark-white", "ffi", "imd", "denver", "ipec", ...Array.from({ length: 6 }, (_, i) => `focus-${i + 1}`), ...Array.from({ length: 4 }, (_, i) => `service-${i + 1}`)]) {
  assert.ok(existsSync(`public/brand/${asset}.webp`), `missing design asset: ${asset}`);
}
const websiteSource = readFileSync("src/components/WebsitePages.jsx", "utf8");
const draftVideoSource = websiteSource.slice(websiteSource.indexOf("function DraftVideo("), websiteSource.indexOf("export function HomePage("));
assert.doesNotMatch(draftVideoSource, /import\.meta\.env\.DEV|\/output\//, "approved draft previews must work in production");
assert.match(draftVideoSource, /preload="none"/, "draft videos must not download before playback");
assert.match(draftVideoSource, /\bcontrols\b/, "draft videos need playback controls");
assert.match(draftVideoSource, /\bplaysInline\b/, "phone playback must stay inline");
assert.doesNotMatch(draftVideoSource, /\bautoPlay\b/, "draft videos must not autoplay");
assert.match(draftVideoSource, /const revision = "\?v=20261203";/, "all six revised videos must use the new cache version");
assert.ok(draftVideoSource.includes('const file = topic === "assessment" ? "services" : topic;'), "assessment must reuse the revised Services source");
assert.ok(draftVideoSource.includes('const start = topic === "assessment" ? `#t=${language === "es" ? 59 : 45}` : "";'), "assessment must start at 45 seconds in English and 59 seconds in Spanish");
assert.ok(draftVideoSource.includes(".mp4${revision}${start}"), "video cache versions must precede assessment time fragments");
assert.ok(draftVideoSource.includes(".jpg${revision}"), "revised video posters must also bypass the old cache");
for (const topic of ["home", "about", "services", "assessment"]) {
  assert.ok(websiteSource.includes(`<DraftVideo topic="${topic}" language={language} />`), `missing localized ${topic} video preview`);
  for (const language of ["en", "es"]) {
    assert.ok(existsSync(`public/videos/drafts/${topic}-${language}.jpg`), `missing ${topic} ${language} poster`);
    const video = topic === "assessment" ? "services" : topic;
    assert.ok(existsSync(`public/videos/drafts/${video}-${language}.mp4`), `missing ${topic} ${language} video`);
  }
}
for (const photo of ["home-notes-kelly-sikkema.jpg", "home-reflection-lisanto.jpg"]) {
  assert.ok(websiteSource.includes(`/brand/${photo}`), `Home must use the real photograph: ${photo}`);
  assert.ok(existsSync(`public/brand/${photo}`), `missing real photograph: ${photo}`);
}
assert.match(websiteSource, /className="assessment-photo"\s+src="\/brand\/home-reflection-lisanto\.jpg"/, "Home self-assessment must use Enrique's hand photo");
assert.match(websiteSource, /src="\/brand\/home-notes-kelly-sikkema\.jpg"\s+alt=\{text.advisoryImageAlt\}/, "Home services preview must use Enrique's note-taking photo");
assert.doesNotMatch(websiteSource, /gilbert-consultation-(landscape|portrait)\.webp/, "Home must not display the rejected AI consultation images");
for (const language of ["en", "es"]) {
  for (const key of ["assessmentImageAlt", "advisoryImageAlt"]) {
    assert.doesNotMatch(WEBSITE_COPY[language][key], /Gilbert|client/i, "Stock photo descriptions must not imply Gilbert or his clients are pictured");
  }
}
assert.doesNotMatch(websiteSource, /logo: "icf"/, "do not claim a direct ICF credential");
assert.doesNotMatch(websiteSource, /family-governance-roundtable\.png/, "Home must not reference the replaced AI-generated image");
assert.doesNotMatch(websiteSource, /555.?123|123.?4567|Family Business.*Fellow/, "do not publish placeholder phone numbers or unconfirmed qualifications");
assert.match(websiteSource, /FULL_QUESTIONS\[language\]\.length/, "question count must come from the assessment data");
assert.match(websiteSource, /PILLARS\.length/, "topic count must come from the assessment data");
assert.match(websiteSource, /dialog\.showModal\(\)/, "the profile must use an accessible modal dialog");

console.log("UI copy verification passed.");
