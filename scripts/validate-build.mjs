import { access, readFile, readdir } from "node:fs/promises";
import path from "node:path";

const dist = path.join(process.cwd(), "dist");
const SITE_URL = "https://ueiindia.com";
const EXPECTED_PAGES = 18;
const EM_DASH = String.fromCharCode(8212);
const failures = [];
const canonicalOwners = new Map();

const expect = (condition, message) => {
  if (!condition) failures.push(message);
};
const read = (name) => readFile(path.join(dist, name), "utf8");
const exists = (name) =>
  access(path.join(dist, name)).then(
    () => true,
    () => false,
  );
const match = (html, pattern) => html.match(pattern)?.[1] ?? "";

async function htmlFiles(dir, base = "") {
  const files = [];
  for (const entry of await readdir(dir, { withFileTypes: true })) {
    const relative = path.posix.join(base, entry.name);
    if (entry.isDirectory()) files.push(...(await htmlFiles(path.join(dir, entry.name), relative)));
    else if (entry.name.endsWith(".html")) files.push(relative);
  }
  return files;
}

const pages = await htmlFiles(dist);
expect(
  pages.length === EXPECTED_PAGES,
  `Expected ${EXPECTED_PAGES} HTML pages, found ${pages.length}`,
);

for (const file of pages) {
  const html = await read(file);
  const title = match(html, /<title>(.*?)<\/title>/s).replace(/&amp;/g, "&");
  const description = match(html, /<meta name="description" content="(.*?)"/s);

  expect(title.length > 0, `${file}: title is missing`);
  expect(title.length <= 60, `${file}: title is ${title.length} characters (maximum 60)`);
  expect(description.length > 0, `${file}: meta description is missing`);
  expect(
    description.length <= 160,
    `${file}: description is ${description.length} characters (maximum 160)`,
  );
  expect((html.match(/<h1[\s>]/g) ?? []).length === 1, `${file}: expected exactly one <h1>`);
  expect(!html.includes(EM_DASH), `${file}: contains an em dash`);
  expect(!/<img(?![^>]*\salt[\s=>])[^>]*>/.test(html), `${file}: an image has no alt attribute`);

  // Every internal link and asset must exist in the build.
  for (const [, target] of html.matchAll(/(?:href|src|poster)="(\/[^"#?]*)/g)) {
    const resolved = target.endsWith("/") ? `${target}index.html` : target;
    expect(await exists(resolved), `${file}: broken internal link ${target}`);
  }

  if (file === "404.html") {
    expect(html.includes('content="noindex, nofollow"'), `${file}: must be noindex`);
    continue;
  }

  const canonical = match(html, /<link rel="canonical" href="(.*?)"/s);
  expect(canonical.startsWith(SITE_URL), `${file}: canonical URL is missing or off-site`);
  expect(canonical.endsWith("/"), `${file}: canonical URL has no trailing slash`);
  expect(
    !canonicalOwners.has(canonical),
    `${file}: canonical duplicates ${canonicalOwners.get(canonical)}`,
  );
  canonicalOwners.set(canonical, file);

  const blocks = [...html.matchAll(/<script type="application\/ld\+json">(.*?)<\/script>/gs)];
  expect(blocks.length > 0, `${file}: JSON-LD is missing`);
  for (const [, json] of blocks) {
    try {
      JSON.parse(json);
    } catch (error) {
      failures.push(`${file}: JSON-LD is invalid: ${error.message}`);
    }
  }
}

for (const asset of [
  "robots.txt",
  "llms.txt",
  "sitemap-index.xml",
  "_redirects",
  "_headers",
  "og.jpg",
  "media/hero.mp4",
  "media/hero-poster.jpg",
]) {
  expect(await exists(asset), `${asset} is missing from dist/`);
}

if (await exists("index.html")) {
  const home = await read("index.html");
  expect(home.includes("<video"), "index.html: hero video is missing");
  expect(
    /rel="preload"[^>]*hero-poster\.jpg/.test(home),
    "index.html: hero poster is not preloaded",
  );
  expect(
    !/<video[^>]*\sautoplay/.test(home),
    "index.html: hero video must start from script, so reduced motion is respected",
  );
}

if (failures.length > 0) {
  console.error("Build validation failed:");
  for (const failure of failures) console.error(`  - ${failure}`);
  process.exit(1);
}
console.log(`All ${pages.length} pages passed build validation.`);
