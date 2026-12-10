#!/usr/bin/env node
/**
 * Deep Anti-Cannibalization & Zero-Orphan SEO Plan Auditor for TileBoxPlanner.com
 */
import fs from "node:fs";
import path from "node:path";

const PLAN_PATH = path.join(process.cwd(), "data", "seo-plan.json");
const plan = JSON.parse(fs.readFileSync(PLAN_PATH, "utf8"));

const EXPECTED_TRANS = 50;
const EXPECTED_INFO = 1500;

const errors = [];
const trans = plan.filter((i) => i.type === "transactional");
const info = plan.filter((i) => i.type === "informational");

if (trans.length !== EXPECTED_TRANS) {
  errors.push(`Expected ${EXPECTED_TRANS} transactional items, found ${trans.length}`);
}
if (info.length !== EXPECTED_INFO) {
  errors.push(`Expected ${EXPECTED_INFO} informational items, found ${info.length}`);
}

const slugs = new Set();
const keywords = new Set();
const tokenBags = new Set();
const titles = new Set();
const descs = new Set();
const inboundCounts = new Map();

function normalizeBag(kw) {
  return kw
    .toLowerCase()
    .replace(/[^a-z0-9\s]/g, " ")
    .split(/\s+/)
    .filter((w) => w && !["a", "an", "the", "for", "of", "to", "in", "on", "with", "and", "or"].includes(w))
    .sort()
    .join("|");
}

for (const item of plan) {
  inboundCounts.set(item.slug, 0);
}

for (const item of plan) {
  if (slugs.has(item.slug)) errors.push(`Duplicate slug: ${item.slug}`);
  slugs.add(item.slug);

  const kw = item.primaryKeyword.toLowerCase().trim();
  if (keywords.has(kw)) errors.push(`Duplicate primaryKeyword: ${kw}`);
  keywords.add(kw);

  const bag = `${item.type}::${normalizeBag(kw)}`;
  if (tokenBags.has(bag)) errors.push(`SERP token-bag overlap: ${item.slug} (${kw})`);
  tokenBags.add(bag);

  if (titles.has(item.title)) errors.push(`Duplicate title: ${item.title}`);
  titles.add(item.title);

  if (descs.has(item.metaDescription)) errors.push(`Duplicate metaDescription: ${item.slug}`);
  descs.add(item.metaDescription);

  if (item.type === "informational") {
    if (item.requiresImage !== false || item.uniqueVisualBrief !== null) {
      errors.push(`Informational item must have requiresImage=false & uniqueVisualBrief=null: ${item.slug}`);
    }
    if (/\bbest\b/i.test(item.title)) {
      errors.push(`Informational title must not use commercial 'Best': ${item.slug}`);
    }
    if (item.minWords < 850) {
      errors.push(`Informational minWords < 850: ${item.slug}`);
    }
  } else {
    if (item.requiresImage !== true || !item.uniqueVisualBrief) {
      errors.push(`Transactional item must have requiresImage=true & uniqueVisualBrief: ${item.slug}`);
    }
    if (item.minWords < 1100) {
      errors.push(`Transactional minWords < 1100: ${item.slug}`);
    }
  }

  for (const rel of item.relatedClusterSlugs || []) {
    if (!inboundCounts.has(rel)) {
      errors.push(`Broken relatedClusterSlug ${rel} referenced by ${item.slug}`);
    } else {
      inboundCounts.set(rel, (inboundCounts.get(rel) || 0) + 1);
    }
  }
}

let orphans = 0;
for (const [slug, count] of inboundCounts.entries()) {
  if (count === 0) {
    orphans++;
    errors.push(`Orphan page (0 inbound internal links): ${slug}`);
  }
}

if (errors.length > 0) {
  console.error(`SEO PLAN VALIDATION FAILED (${errors.length} issues):`);
  for (const e of errors.slice(0, 30)) console.error(" -", e);
  process.exit(1);
}

console.log(
  `SEO PLAN AUDIT PASS: ${plan.length} URLs (${trans.length} transactional, ${info.length} informational), 0 duplicate slugs/keywords/titles/descriptions, 0 SERP overlap, ${orphans} orphan pages.`
);
