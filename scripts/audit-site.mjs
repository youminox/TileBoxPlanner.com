#!/usr/bin/env node
/**
 * Per-Batch & Final Full-Site Content & Asset Auditor for TileBoxPlanner.com
 * Checks word count gates, < 100 KB WebP on transactional, 0 images on informational,
 * banned AI clichés, valid internal links, and status consistency.
 */
import fs from "node:fs";
import path from "node:path";

const ROOT = process.cwd();
const PLAN_PATH = path.join(ROOT, "data", "seo-plan.json");
const ARTICLES_DIR = path.join(ROOT, "src", "content", "articles");
const IMAGES_DIR = path.join(ROOT, "public", "images", "articles");
const MAX_IMAGE_BYTES = 100 * 1024;

const BANNED_PHRASES = [
  "in today's fast-paced world",
  "delve into",
  "whether you're a seasoned pro or a beginner",
  "in conclusion",
  "game-changer",
  "look no further",
];

const plan = JSON.parse(fs.readFileSync(PLAN_PATH, "utf8"));
const validSlugs = new Set(plan.map((i) => i.slug));
const completed = plan.filter((i) => i.status === "completed");

const errors = [];
let infoChecked = 0;
let transChecked = 0;
let minInfoWords = Infinity;
let maxInfoWords = 0;
let minTransWords = Infinity;
let maxTransWords = 0;
let maxImgBytes = 0;

for (const item of completed) {
  const artPath = path.join(ARTICLES_DIR, `${item.slug}.json`);
  if (!fs.existsSync(artPath)) {
    errors.push(`Missing article JSON for completed item: ${item.slug}`);
    continue;
  }
  const raw = fs.readFileSync(artPath, "utf8");
  const lower = raw.toLowerCase();
  for (const phrase of BANNED_PHRASES) {
    if (lower.includes(phrase)) {
      errors.push(`Banned AI cliché "${phrase}" found in ${item.slug}`);
    }
  }

  const art = JSON.parse(raw);

  if (!art.title || !art.metaDescription || !art.directAnswer) {
    errors.push(`Missing core SEO fields (title/metaDescription/directAnswer) in ${item.slug}`);
  }
  for (const rel of art.relatedSlugs || []) {
    if (!validSlugs.has(rel)) {
      errors.push(`Invalid relatedSlug "${rel}" in ${item.slug}`);
    }
  }

  if (item.type === "informational") {
    infoChecked++;
    minInfoWords = Math.min(minInfoWords, art.wordCount);
    maxInfoWords = Math.max(maxInfoWords, art.wordCount);
    if (art.wordCount < 850) {
      errors.push(`Informational wordCount < 850 (${art.wordCount}): ${item.slug}`);
    }
    if (art.image) {
      errors.push(`Informational article must NOT have image field: ${item.slug}`);
    }
    const strayImg = path.join(IMAGES_DIR, `${item.slug}.webp`);
    if (fs.existsSync(strayImg)) {
      errors.push(`Stray image exists for informational article: ${item.slug}.webp`);
    }
  } else {
    transChecked++;
    minTransWords = Math.min(minTransWords, art.wordCount);
    maxTransWords = Math.max(maxTransWords, art.wordCount);
    if (art.wordCount < 1100) {
      errors.push(`Transactional wordCount < 1100 (${art.wordCount}): ${item.slug}`);
    }
    const imgPath = path.join(IMAGES_DIR, `${item.slug}.webp`);
    if (!fs.existsSync(imgPath)) {
      errors.push(`Missing WebP image for transactional article: ${item.slug}.webp`);
    } else {
      const sz = fs.statSync(imgPath).size;
      maxImgBytes = Math.max(maxImgBytes, sz);
      if (sz === 0 || sz >= MAX_IMAGE_BYTES) {
        errors.push(`Image size out of bounds (${sz} bytes) for ${item.slug}.webp`);
      }
    }
  }
}

if (errors.length > 0) {
  console.error(`AUDIT FAILED (${errors.length} errors):`);
  for (const e of errors.slice(0, 30)) console.error(" -", e);
  process.exit(1);
}

console.log(
  `AUDIT PASS: ${completed.length}/${plan.length} completed | Transactional: ${transChecked} (${minTransWords === Infinity ? 0 : minTransWords}–${maxTransWords} words, max WebP ${(maxImgBytes / 1024).toFixed(1)} KB) | Informational: ${infoChecked} (${minInfoWords === Infinity ? 0 : minInfoWords}–${maxInfoWords} words, 0 images).`
);
