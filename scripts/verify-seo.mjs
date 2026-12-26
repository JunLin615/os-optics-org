import fs from "node:fs";
import path from "node:path";

const DIST = path.resolve("dist");
const CJK_RE = /[\u4e00-\u9fff\u3400-\u4dbf]/;

function walk(dir) {
  const files = [];
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) files.push(...walk(full));
    else files.push(full);
  }
  return files;
}

const errors = [];
const warnings = [];

// 1. Required machine-readable endpoints
for (const req of ["robots.txt", "llms.txt", "sitemap-index.xml", path.join("patents", "index.json")]) {
  const full = path.join(DIST, req);
  if (!fs.existsSync(full)) {
    errors.push(`Missing required output artifact: ${req}`);
  }
}

// Validate patents/index.json parses cleanly
const indexJsonPath = path.join(DIST, "patents", "index.json");
if (fs.existsSync(indexJsonPath)) {
  try {
    const parsed = JSON.parse(fs.readFileSync(indexJsonPath, "utf8"));
    if (!Array.isArray(parsed.patents)) {
      errors.push("patents/index.json missing 'patents' array");
    }
  } catch (err) {
    errors.push(`patents/index.json invalid JSON: ${err.message}`);
  }
}

// 2. Inspect every generated HTML page (excluding 404.html)
const htmlFiles = walk(DIST).filter(
  (f) => f.endsWith(".html") && path.basename(f) !== "404.html"
);

if (htmlFiles.length === 0) {
  errors.push("No HTML pages found in dist/");
}

for (const file of htmlFiles) {
  const rel = path.relative(DIST, file).replace(/\\/g, "/");
  const html = fs.readFileSync(file, "utf8");

  const titleMatch = html.match(/<title[^>]*>([^<]+)<\/title>/i);
  if (!titleMatch || !titleMatch[1].trim()) {
    errors.push(`[${rel}] Missing or empty <title>`);
  } else {
    const t = titleMatch[1].trim();
    if (/\bos[\s-]?optics\b.*\|\s*os[\s-]?optics/i.test(t)) {
      errors.push(`[${rel}] Duplicate brand suffix in <title>: "${t}"`);
    }
  }

  const isZhPage = /<meta\s+name="os-optics:lang"\s+content="zh-Hans"/i.test(html);
  const descMatch = html.match(/<meta\s+name="description"\s+content="([^"]*)"/i);
  const minDescLen = isZhPage ? 25 : 40;
  if (!descMatch || descMatch[1].trim().length < minDescLen) {
    errors.push(`[${rel}] Missing or too-short meta description`);
  }

  const h1Matches = html.match(/<h1\b[^>]*>/gi) || [];
  if (h1Matches.length !== 1) {
    errors.push(`[${rel}] Expected strictly 1 <h1>, found ${h1Matches.length}`);
  }

  const jsonLdMatches = [
    ...html.matchAll(/<script\s+type="application\/ld\+json"[^>]*>([\s\S]*?)<\/script>/gi),
  ];
  if (jsonLdMatches.length === 0) {
    errors.push(`[${rel}] Missing JSON-LD structured data`);
  } else {
    for (const m of jsonLdMatches) {
      try {
        JSON.parse(m[1]);
      } catch (err) {
        errors.push(`[${rel}] Invalid JSON-LD syntax: ${err.message}`);
      }
    }
  }

  // Strip scripts/styles and check visible HTML text for accidental CJK characters
  const htmlWithoutTaggedZh = isZhPage
    ? html
    : html
        .replace(/<blockquote\b[^>]*lang="zh-Hans"[^>]*>[\s\S]*?<\/blockquote>/gi, "")
        .replace(/<(?:a|span)\b[^>]*lang="zh-Hans"[^>]*>[\s\S]*?<\/(?:a|span)>/gi, "");
  const stripped = html
    .replace(/<script[\s\S]*?<\/script>/gi, "")
    .replace(/<style[\s\S]*?<\/style>/gi, "")
    .replace(/<[^>]+>/g, " ");
  const strippedForCjk = htmlWithoutTaggedZh
    .replace(/<script[\s\S]*?<\/script>/gi, "")
    .replace(/<style[\s\S]*?<\/style>/gi, "")
    .replace(/<[^>]+>/g, " ");
  if (!isZhPage && CJK_RE.test(strippedForCjk)) {
    errors.push(`[${rel}] Found CJK characters in English-only site`);
  }

  // Redline & internal-leak check: never leak [protected], internal SEO rules, or discontinued products
  const forbiddenPatterns = [
    { re: /\[protected\]/i, label: "[protected]" },
    { re: /zero hidden text/i, label: "internal SEO rule ('Zero Hidden Text')" },
    { re: /\bphase\s+[0-3]\b/i, label: "internal rollout phase ('Phase 0-3')" },
    { re: /\bcloudflare\s+r2\b/i, label: "internal storage vendor ('Cloudflare R2')" },
    { re: /\bweb\s+designer\b/i, label: "discontinued product ('Web Designer')" },
    { re: /\bcanonical\s+benchmark\s+page\b/i, label: "internal SEO jargon ('canonical benchmark page')" },
  ];
  for (const { re, label } of forbiddenPatterns) {
    if (re.test(stripped)) {
      errors.push(`[${rel}] Forbidden/internal phrase leaked to public HTML: ${label}`);
    }
  }

  // Warn if title exceeds 70 chars (Starlight appends "| OS Optics")
  if (titleMatch && titleMatch[1].trim().length > 75) {
    warnings.push(`[${rel}] Title length ${titleMatch[1].trim().length} > 75: "${titleMatch[1].trim()}"`);
  }
}

console.log(`Checked ${htmlFiles.length} HTML pages + machine-readable endpoints.`);
if (warnings.length > 0) {
  console.warn("Warnings:");
  for (const w of warnings) console.warn("  -", w);
}
if (errors.length > 0) {
  console.error("SEO/GEO verification FAILED:");
  for (const e of errors) console.error("  -", e);
  process.exit(1);
}
console.log("SEO/GEO verification PASSED.");
