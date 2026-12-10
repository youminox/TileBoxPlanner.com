#!/usr/bin/env node
/**
 * Automated Realistic Image Pipeline (< 100 KB WebP) for TileBoxPlanner.com
 * STRICT RULE: ONLY runs for items with type === "transactional" and requiresImage === true.
 * Calls Supabase Edge Function `tileboxplanner-images` (gpt-image-2.5-flare, quality="low", output_format="webp"),
 * compresses via `sharp` to strictly < 100 KB (< 102,400 bytes), and tracks anti-similarity in data/used-image-prompts.json.
 */
import fs from "node:fs";
import path from "node:path";
import sharp from "sharp";

const ROOT = process.cwd();
const ENDPOINT = "https://ehwjvuhbimqakvzqbvvg.supabase.co/functions/v1/tileboxplanner-images";
const TOKEN = process.env.TBP_IMG_TOKEN || "tbp-img-2026";
const MAX_BYTES = 100 * 1024; // 102,400 bytes strict ceiling

const OUT_DIR = path.join(ROOT, "public", "images", "articles");
const USED_PROMPTS_PATH = path.join(ROOT, "data", "used-image-prompts.json");
const SEO_PLAN_PATH = path.join(ROOT, "data", "seo-plan.json");

fs.mkdirSync(OUT_DIR, { recursive: true });
fs.mkdirSync(path.dirname(USED_PROMPTS_PATH), { recursive: true });

const CAMERA_ANGLES = [
  "35mm editorial eye-level perspective across a residential renovation floor",
  "50mm shallow depth-of-field close-up focused on precision tiling hardware",
  "three-quarter architectural wide shot showing active floor tile installation",
  "clean overhead flat-lay on a plywood jobsite workbench with neatly arranged tools",
  "40mm candid diagonal angle highlighting crisp porcelain grout joints and tool grip",
  "85mm tight macro detail showing clean ceramic cut edge and carbide scoring wheel",
  "low-angle interior view looking across freshly leveled large-format porcelain tiles",
  "side-profile workshop shot with natural window light skimming textured stone tile",
];

const LIGHTINGS = [
  "soft diffused morning daylight streaming through a bathroom window",
  "crisp neutral 4500K natural indoor renovation daylight",
  "warm late-afternoon sunlight casting gentle shadows across porcelain grain",
  "bright overcast daylight revealing true matte ceramic finish and steel sheen",
  "clean balanced interior bounce lighting with realistic soft shadows",
  "bright conservatory-style side lighting emphasizing clean straight edges",
];

const SETTINGS = [
  "renovated modern master bathroom with oak vanity and matte porcelain floor",
  "bright residential kitchen remodel with white shaker cabinets and subway wall",
  "minimalist mudroom entryway with freshly laid large-format slate-look tile",
  "walk-in shower alcove remodel with waterproofed walls and travertine tiles",
  "sunlit laundry room floor renovation with geometric ceramic tiles",
  "clean garage workshop bench with stacked cardboard tile cartons and layout grid",
  "open-plan living dining transition with wood-look porcelain plank installation",
];

const PALETTES = [
  "warm travertine beige, brushed stainless steel, terracotta accent, natural oak",
  "cool charcoal porcelain, crisp white grout, anodized cobalt blue, aluminum",
  "soft alabaster subway ceramic, matte black steel, brass trim, pale birch",
  "earthy sage green zellige tile, warm sand mortar, steel gray, walnut",
  "light concrete gray large-format tile, red-orange leveling wedges, stainless steel",
  "warm ivory marble-look porcelain, chrome rails, slate blue, natural cork",
];

export function loadUsedPrompts() {
  if (!fs.existsSync(USED_PROMPTS_PATH)) return [];
  try {
    const raw = JSON.parse(fs.readFileSync(USED_PROMPTS_PATH, "utf8"));
    return Array.isArray(raw) ? raw : [];
  } catch {
    return [];
  }
}

export function saveUsedPrompts(list) {
  fs.writeFileSync(USED_PROMPTS_PATH, JSON.stringify(list, null, 2) + "\n", "utf8");
}

function buildUniquePromptParts(item, index) {
  const angle = CAMERA_ANGLES[index % CAMERA_ANGLES.length];
  const lighting = LIGHTINGS[(index * 3 + 1) % LIGHTINGS.length];
  const setting = SETTINGS[(index * 5 + 2) % SETTINGS.length];
  const palette = PALETTES[(index * 7 + 3) % PALETTES.length];
  const subject = item.uniqueVisualBrief || item.amazonProductFocus || item.title;

  const actionByCluster = {
    "manual-tile-cutters": "scoring and snapping a crisp porcelain floor tile along the metal guide rail",
    "wet-tile-saws-blades": "guiding a porcelain tile smoothly through a wet diamond saw blade with fine water spray",
    "tile-leveling-systems": "tightening plastic leveling wedges and clips flush across large-format floor joints",
    "tile-spacers-alignment": "inserting uniform horseshoe shims and cross spacers between freshly set wall tiles",
    "trowels-floats-grouting": "combing even thinset mortar ridges with a stainless square-notch trowel",
    "hole-saws-nippers-trim": "drilling a clean round plumbing cutout in porcelain tile with a diamond core bit",
    "waterproofing-underlayment": "unrolling an uncoupling crack-isolation membrane flat over a prepared subfloor",
    "measuring-laser-layout": "projecting a crisp green 90-degree laser square line across a tiled room layout",
    "floor-wall-tile-packs": "unboxing neatly stacked ceramic tile cartons beside a dry-laid floor sample",
    "tool-comparisons-kits": "arranging a complete matched set of tile cutting, spacing, and grouting tools side by side",
  };
  const action = actionByCluster[item.cluster] || "preparing precision tile installation tools on a clean jobsite";

  const prompt = `${subject}, ${action}, ${angle}, set in a ${setting}, ${lighting}, color palette of ${palette}`;
  return {
    slug: item.slug,
    subject,
    action,
    setting,
    lighting,
    palette,
    angle,
    prompt,
  };
}

async function optimizeWebpUnder100KB(buffer) {
  let width = 840;
  let quality = 74;
  let out = await sharp(buffer)
    .resize({ width, withoutEnlargement: true })
    .webp({ quality, effort: 6 })
    .toBuffer();

  while (out.length >= MAX_BYTES && quality > 28) {
    quality -= 8;
    if (quality <= 46 && width > 680) width = 680;
    out = await sharp(buffer)
      .resize({ width, withoutEnlargement: true })
      .webp({ quality, effort: 6 })
      .toBuffer();
  }

  if (out.length >= MAX_BYTES) {
    out = await sharp(buffer)
      .resize({ width: 560, withoutEnlargement: true })
      .webp({ quality: 28, effort: 6 })
      .toBuffer();
  }

  const meta = await sharp(out).metadata();
  return {
    buffer: out,
    bytes: out.length,
    width: meta.width || width,
    height: meta.height || Math.round((width * 2) / 3),
  };
}

export async function generateImageForItem(item, index, usedPrompts) {
  if (!item || item.type !== "transactional" || item.requiresImage !== true) {
    throw new Error(
      `FORBIDDEN: Image generation is strictly prohibited for informational item: ${item?.slug}`
    );
  }

  const outPath = path.join(OUT_DIR, `${item.slug}.webp`);
  if (fs.existsSync(outPath)) {
    const stat = fs.statSync(outPath);
    if (stat.size > 0 && stat.size < MAX_BYTES) {
      const meta = await sharp(outPath).metadata();
      return {
        slug: item.slug,
        imagePath: `/images/articles/${item.slug}.webp`,
        bytes: stat.size,
        width: meta.width || 840,
        height: meta.height || 560,
        cached: true,
      };
    }
  }

  const parts = buildUniquePromptParts(item, index);
  const collision = usedPrompts.find((u) => u.slug !== item.slug && u.prompt === parts.prompt);
  if (collision) {
    parts.prompt += `, distinct jobsite composition variant ${index + 1}`;
  }

  let data = null;
  let lastErr = null;
  const delays = [3000, 8000, 15000, 25000, 40000];
  for (let attempt = 0; attempt <= delays.length; attempt++) {
    try {
      const res = await fetch(ENDPOINT, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "x-tbp-token": TOKEN,
        },
        body: JSON.stringify({
          slug: item.slug,
          prompt: parts.prompt,
          size: "landscape",
        }),
      });
      const json = await res.json().catch(() => ({}));
      if (res.ok && json.ok && json.b64_json) {
        data = json;
        break;
      }
      const errText = String(json.error || res.status);
      lastErr = new Error(`Image API failed for ${item.slug}: ${errText}`);
      if (/billing|insufficient_quota|OPENAI_BILLING_BLOCK/i.test(errText)) {
        throw lastErr;
      }
      if (res.status < 500 && res.status !== 429) break;
    } catch (err) {
      lastErr = err;
      if (/billing|insufficient_quota|OPENAI_BILLING_BLOCK/i.test(String(err))) throw err;
    }
    if (attempt < delays.length) {
      await new Promise((r) => setTimeout(r, delays[attempt]));
    }
  }

  if (!data?.b64_json) {
    throw lastErr || new Error(`Image API failed for ${item.slug}`);
  }

  const rawBuf = Buffer.from(data.b64_json, "base64");
  const opt = await optimizeWebpUnder100KB(rawBuf);
  if (opt.bytes >= MAX_BYTES) {
    throw new Error(`Optimized image still >= 100 KB (${opt.bytes} bytes) for ${item.slug}`);
  }

  fs.writeFileSync(outPath, opt.buffer);

  const record = {
    slug: item.slug,
    subject: parts.subject,
    action: parts.action,
    setting: parts.setting,
    lighting: parts.lighting,
    palette: parts.palette,
    angle: parts.angle,
    prompt: parts.prompt,
    model: data.model || "gpt-image-2.5-flare",
    bytes: opt.bytes,
    width: opt.width,
    height: opt.height,
    createdAt: new Date().toISOString(),
  };

  const existingIdx = usedPrompts.findIndex((u) => u.slug === item.slug);
  if (existingIdx >= 0) usedPrompts[existingIdx] = record;
  else usedPrompts.push(record);

  return {
    slug: item.slug,
    imagePath: `/images/articles/${item.slug}.webp`,
    bytes: opt.bytes,
    width: opt.width,
    height: opt.height,
    cached: false,
  };
}

if (import.meta.url === `file://${process.argv[1]}`) {
  const slug = process.argv[2];
  if (!slug) {
    console.error("Usage: node scripts/generate-image.mjs <transactional-slug>");
    process.exit(1);
  }
  const plan = JSON.parse(fs.readFileSync(SEO_PLAN_PATH, "utf8"));
  const idx = plan.findIndex((i) => i.slug === slug);
  if (idx < 0) {
    console.error(`Slug not found in data/seo-plan.json: ${slug}`);
    process.exit(1);
  }
  const used = loadUsedPrompts();
  const result = await generateImageForItem(plan[idx], idx, used);
  saveUsedPrompts(used);
  console.log(JSON.stringify(result, null, 2));
}
