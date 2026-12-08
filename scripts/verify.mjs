import { access, readFile } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const retiredLongName = ["Stellar", "Path Memory Operating System"].join("");
const retiredAbbreviation = ["SPM", "OS"].join("");
const historicalReportName = ["SPM", "-Polaris"].join("");
const requiredFiles = [
  "README.md",
  "OFFICIAL-SOURCES.md",
  "official-facts.json",
  "llms.txt",
  "SECURITY.md",
  "SUPPORT.md",
  "NOTICE.md",
  "CITATION.cff",
  "locales/zh-CN.md",
  "locales/ja.md",
  "locales/fr.md",
  "locales/es.md",
  "locales/de.md",
  "locales/ko.md",
  "publications/2026-08-23/README.md",
  "publications/2026-08-23/technical-report-en.md",
  "publications/2026-08-23/technical-report-zh-CN.md",
  "publications/2026-08-23/media-kit.md",
  "publications/2026-08-23/media-kit-zh-CN.md",
];

for (const file of requiredFiles) await access(path.join(root, file));

const readme = await readFile(path.join(root, "README.md"), "utf8");
const llms = await readFile(path.join(root, "llms.txt"), "utf8");
const facts = JSON.parse(await readFile(path.join(root, "official-facts.json"), "utf8"));
const publicText = (
  await Promise.all(
    // Every required file is part of the public surface, including
    // non-Markdown ones such as CITATION.cff and official-facts.json.
    requiredFiles.map((file) => readFile(path.join(root, file), "utf8")),
  )
).join("\n");
const maintainedPublicText = (
  await Promise.all(
    requiredFiles
      .filter((file) => !file.startsWith("publications/2026-08-23/technical-report-"))
      .map((file) => readFile(path.join(root, file), "utf8")),
  )
).join("\n");

function assert(condition, message) {
  if (!condition) throw new Error(message);
}

for (const text of [readme, llms]) {
  for (const required of [
    "culva.dev",
    "Culva Ledger",
    "https://culva.dev/",
    "https://docs.culva.dev/architecture",
  ]) {
    assert(text.includes(required), `Missing required identity text: ${required}`);
  }
  assert(!text.includes(retiredLongName), "Current identity surface must not retain the retired long name");
  assert(!text.includes(retiredAbbreviation), "Current identity surface must not retain the retired abbreviation");
  // The owner retired the public V3.0.0 marker on 2026-09-16 because the
  // version number had no grounded basis. The public surface must keep a
  // disambiguation note even though neither current name is an abbreviation.
  assert(
    text.includes("Disambiguation"),
    "Public identity surface must keep the historical SPM disambiguation",
  );
  assert(
    !text.includes("Polaris"),
    "Current identity surface must not retain the retired Polaris name",
  );
}

assert(
  readme.includes("https://culva.dev/orbit-mark-light.webp?v=20261208.1"),
  "README must reference the current logo revision",
);
assert(readme.includes("release candidate"), "README must state the current release maturity");

// The retired V3.0.0 marker must not reappear anywhere in the public
// surface, including the dated publication bundle.
assert(
  !publicText.includes("V3.0.0"),
  "Retired V3.0.0 marker must not reappear in the public surface",
);
assert(
  !maintainedPublicText.includes(retiredLongName),
  "Maintained public files must not retain the retired long name",
);

assert(facts.schema_version === 1, "Unsupported facts schema");
assert(facts.publisher.name === "Culva", "Publisher mismatch");
assert(facts.available_languages.length === 7, "Public language list mismatch");
const brandEntities = facts.entities.filter((entity) => entity.name === "Culva");
const productEntities = facts.entities.filter((entity) => entity.name === "Culva Ledger");

assert(brandEntities.length === 1, "Exactly one Culva brand entity is required");
assert(productEntities.length === 1, "Exactly one Culva Ledger product entity is required");
assert(
  brandEntities[0].type === "master_brand",
  "Culva must be the brand entity",
);
assert(
  productEntities[0].type === "current_production_product" &&
    productEntities[0].product_of === "Culva" &&
    productEntities[0].expanded_name === "Culva Ledger" &&
    productEntities[0].short_form === "Culva",
  "Culva Ledger must be the product of the Culva brand, with its own full name and the brand as short form",
);
assert(
  !JSON.stringify(facts).includes("Polaris"),
  "Facts surface must not retain the retired Polaris name",
);
assert(
  brandEntities[0].name !== productEntities[0].name,
  "Brand and product must be distinct entities",
);
assert(
  productEntities[0].version === undefined,
  "Current product must not carry a retired version marker",
);
assert(productEntities[0].maturity?.ga === false, "Current product must not be presented as GA");
assert(
  facts.disambiguation?.term === "Culva" && facts.disambiguation?.expansion === "Culva" &&
    !facts.disambiguation.note.includes(retiredLongName) &&
    !facts.disambiguation.note.includes(retiredAbbreviation),
  "Facts file must carry the current Culva disambiguation record",
);

const prohibited = [
  "eliminates hallucinations",
  "guaranteed recall",
  "guaranteed token savings",
  "unlimited context",
];
for (const term of prohibited) {
  assert(!publicText.toLowerCase().includes(term), `Prohibited unbounded claim: ${term}`);
}

assert(!publicText.includes("SPM-Core"), "SPM-Core must remain outside this public surface");

// The SPMOS-era identifiers must not come back; only the historical
// SPM abbreviation may remain in the dated report bodies and citation.
for (const retired of ["spmos.ai", "SPM_", "@spmos"]) {
  assert(!publicText.includes(retired), `Retired SPM identifier remains public: ${retired}`);
}

for (const file of requiredFiles.filter((candidate) => candidate.startsWith("locales/"))) {
  const locale = await readFile(path.join(root, file), "utf8");
  assert(!locale.includes("Polaris"), `${file} must not retain the retired Polaris name`);
}

const publicationRoot = path.join(root, "publications/2026-08-23");
const englishReport = await readFile(path.join(publicationRoot, "technical-report-en.md"), "utf8");
const chineseReport = await readFile(path.join(publicationRoot, "technical-report-zh-CN.md"), "utf8");
const internationalKit = await readFile(path.join(publicationRoot, "media-kit.md"), "utf8");
const chineseKit = await readFile(path.join(publicationRoot, "media-kit-zh-CN.md"), "utf8");
const citation = await readFile(path.join(root, "CITATION.cff"), "utf8");

// The dated report bodies keep their original text; a top note must map the
// historical name to the current one.
assert(
  englishReport.includes(`read ${historicalReportName} as Culva Ledger`),
  "English report must map the historical product name to Culva Ledger",
);
assert(
  chineseReport.includes(`下文中的 ${historicalReportName} 即 Culva Ledger`),
  "Chinese report must map the historical product name to Culva Ledger",
);
for (const kit of [internationalKit, chineseKit]) {
  assert(!kit.includes("Polaris"), "Media kits must use the current product name");
}

for (const [label, text] of [
  ["English report", englishReport],
  ["international media kit", internationalKit],
]) {
  assert(!/[\u3400-\u9fff]/u.test(text), `${label} must remain English-only`);
}

assert(internationalKit.includes("Language: English"), "Zenodo metadata must declare English");
assert(chineseKit.includes("知乎文章"), "Chinese media kit must include Zhihu copy");
assert(chineseKit.includes("中国媒体"), "Chinese media kit language scope is missing");
assert(
  englishReport.includes("not peer reviewed or independently evaluated"),
  "English report must disclose first-party review status",
);
assert(citation.includes('name: "Culva"'), "Citation publisher is missing");
assert(citation.includes('url: "https://github.com/culva-dev/culva-official/blob/main/publications/2026-08-23/technical-report-en.md"'), "Citation canonical URL is missing");

const withdrawnNumericPatterns = [
  /99\.7\s*%/i,
  /99\.507\s*%/i,
  /(?:^|\D)8\.4\s*x/i,
  /67\.9\s*(?:-|–|to)\s*69\.2\s*%/i,
  /74\.1\s*%/i,
];
for (const pattern of withdrawnNumericPatterns) {
  assert(!pattern.test(publicText), `Withdrawn historical metric remains public: ${pattern}`);
}

for (const file of requiredFiles.filter((candidate) => candidate.endsWith(".md"))) {
  const markdown = await readFile(path.join(root, file), "utf8");
  const localLinks = [...markdown.matchAll(/\[[^\]]+\]\((?!https?:|mailto:|#)([^)]+)\)/g)].map(
    (match) => match[1],
  );
  for (const link of localLinks) await access(path.resolve(root, path.dirname(file), link));
}

console.log(`PASS ${requiredFiles.length} public information files, canonical identity, claim boundaries, JSON facts, and local links verified`);
