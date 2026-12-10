#!/usr/bin/env node
/**
 * Builds the 1,550-URL semantic SEO plan for TileBoxPlanner.com:
 * - Exact 50 transactional articles (requiresImage: true, minWords: 1100, targetWords: "1200-1800")
 * - Exact 1,500 informational articles (requiresImage: false, minWords: 850, targetWords: "900-1300")
 * - Compact 1-line-per-object JSON array in data/seo-plan.json
 * - Zero keyword cannibalization, zero duplicate slugs/titles/descriptions, zero orphan pages
 */
import fs from "node:fs";
import path from "node:path";

const ROOT = process.cwd();
const OUT_PATH = path.join(ROOT, "data", "seo-plan.json");
fs.mkdirSync(path.dirname(OUT_PATH), { recursive: true });

function slugify(str) {
  return str
    .toLowerCase()
    .replace(/['"]/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

function fitTitle(raw, max = 60) {
  let t = raw.trim();
  if (t.length <= max) return t;
  const cut = t.slice(0, max - 1);
  const lastSpace = cut.lastIndexOf(" ");
  return (lastSpace > 24 ? cut.slice(0, lastSpace) : cut).replace(/[:,\-–&]+$/, "").trim();
}

function makeInfoTitle(subject, topicShort) {
  const cap = (s) => s.charAt(0).toUpperCase() + s.slice(1);
  const cleanSub = cap(subject)
    .replace(/\bfloor tile in a\b/gi, "in")
    .replace(/\bporcelain tile in a\b/gi, "in")
    .replace(/\blarge-format slab in a\b/gi, "Slab")
    .replace(/\bwood-look plank in a\b/gi, "Plank")
    .replace(/\bwood-look porcelain in a\b/gi, "Plank")
    .replace(/\bwall tile in a\b/gi, "Wall")
    .replace(/\brectified wall tile in a\b/gi, "Wall")
    .replace(/\bceramic floor tile in a\b/gi, "Floor")
    .replace(/\btextured tile in a\b/gi, "Tile")
    .replace(/\bporcelain floor tile\b/gi, "Porcelain")
    .replace(/\bceramic wall tile\b/gi, "Ceramic Wall")
    .replace(/\bgrout joints on\b/gi, "Joints:")
    .replace(/\bsquare-notch trowel on\b/gi, "Trowel")
    .replace(/\bU-notch trowel on\b/gi, "U-Trowel")
    .replace(/\bV-notch trowel on\b/gi, "V-Trowel")
    .replace(/\bcutout in\b/gi, "in")
    .trim();
  const full = `${cleanSub} — ${cap(topicShort)}`;
  if (full.length <= 60) return full;
  const maxSub = Math.max(16, 57 - topicShort.length);
  return fitTitle(`${fitTitle(cleanSub, maxSub)} — ${cap(topicShort)}`, 60);
}

function fitDesc(raw) {
  let d = raw.trim();
  if (d.length > 155) {
    const cut = d.slice(0, 152);
    const sp = cut.lastIndexOf(" ");
    d = (sp > 110 ? cut.slice(0, sp) : cut).replace(/[,;:\-]+$/, "") + ".";
  }
  return d;
}

// =========================================================================
// 50 HAND-CRAFTED TRANSACTIONAL PAGES (EXACT CLUSTER DISTRIBUTION)
// 7 + 7 + 6 + 5 + 5 + 5 + 4 + 4 + 4 + 3 = 50
// =========================================================================
const TRANSACTIONAL_SPECS = [
  // 1. manual-tile-cutters (7)
  {
    cluster: "manual-tile-cutters",
    slug: "best-manual-tile-cutters-for-porcelain",
    primaryKeyword: "best manual tile cutters for porcelain",
    title: "Best Manual Tile Cutters for Porcelain: Tested Picks",
    metaDescription: "Compare the best manual score-and-snap tile cutters for dense porcelain. Side-by-side rail rigidity, breaker force, and chip-free snap tests.",
    amazonProductFocus: "heavy duty manual porcelain tile cutter",
    uniqueVisualBrief: "Heavy-duty dual-rail manual porcelain tile cutter snapping a thick matte 12x24 porcelain floor tile",
    secondaryKeywords: ["porcelain snap cutter", "tungsten scoring wheel cutter", "manual rail tile cutter", "porcelain breaker foot"],
  },
  {
    cluster: "manual-tile-cutters",
    slug: "best-48-inch-manual-tile-cutters-large-format",
    primaryKeyword: "best 48 inch manual tile cutters for large format",
    title: "Best 48-Inch Manual Tile Cutters for Large-Format Tile",
    metaDescription: "Top 48-inch manual rail cutters built for 24x48 porcelain slabs and wood-look planks. Compare single-rail vs twin-rail rigidity and side wings.",
    amazonProductFocus: "48 inch manual large format tile cutter",
    uniqueVisualBrief: "Extra-long 48-inch manual rail tile cutter with fold-out support arms cutting a 24x48 porcelain slab",
    secondaryKeywords: ["24x48 tile snap cutter", "large format manual rail cutter", "48 inch porcelain cutter", "outrigger tile support"],
  },
  {
    cluster: "manual-tile-cutters",
    slug: "best-24-inch-manual-tile-cutters-for-diy",
    primaryKeyword: "best 24 inch manual tile cutters for diy",
    title: "Best 24-Inch Manual Tile Cutters for DIY Remodels",
    metaDescription: "Compare compact 24-inch manual tile cutters ideal for 12x24 bathroom floors and subway walls. Clean dust-free cuts without renting a wet saw.",
    amazonProductFocus: "24 inch manual tile cutter diy porcelain",
    uniqueVisualBrief: "Compact 24-inch manual tile cutter positioned beside ceramic wall tiles on a bright bathroom floor",
    secondaryKeywords: ["24 inch ceramic tile cutter", "diy bathroom tile cutter", "compact score and snap cutter", "12x24 floor tile cutter"],
  },
  {
    cluster: "manual-tile-cutters",
    slug: "best-budget-manual-tile-cutters-under-100",
    primaryKeyword: "best budget manual tile cutters under 100",
    title: "Best Budget Manual Tile Cutters Under $100 Reviewed",
    metaDescription: "Affordable manual tile cutters under $100 that still snap ceramic and subway tile cleanly. See which entry-level rails avoid flexing.",
    amazonProductFocus: "manual tile cutter under 100 ceramic subway",
    uniqueVisualBrief: "Affordable compact manual ceramic tile cutter scoring glossy white subway tiles on a clean workbench",
    secondaryKeywords: ["cheap ceramic tile cutter", "entry level snap cutter", "subway tile manual cutter", "budget tile scoring tool"],
  },
  {
    cluster: "manual-tile-cutters",
    slug: "best-single-rail-manual-tile-cutters",
    primaryKeyword: "best single rail manual tile cutters",
    title: "Best Single-Rail Manual Tile Cutters for Clear Sightlines",
    metaDescription: "Compare top single-rail I-beam manual tile cutters offering unobstructed wheel visibility and high breaking power on thick rectified porcelain.",
    amazonProductFocus: "single rail professional manual tile cutter",
    uniqueVisualBrief: "Professional single-rail I-beam tile cutter showing clear wheel sightline along a penciled porcelain cut mark",
    secondaryKeywords: ["single bar tile cutter", "monorail porcelain cutter", "high visibility scoring wheel", "pro snap cutter"],
  },
  {
    cluster: "manual-tile-cutters",
    slug: "best-manual-tile-cutters-for-glass-and-mosaic",
    primaryKeyword: "best manual tile cutters for glass and mosaic",
    title: "Best Manual Tile Cutters for Glass & Mosaic Sheets",
    metaDescription: "Prevent flaking on glass backsplash tile with specialized scoring wheels and cushioned breaker pads. Compare top manual cutters for glass tile.",
    amazonProductFocus: "manual glass tile cutter mosaic scoring tool",
    uniqueVisualBrief: "Precision manual glass tile cutter and wheeled glass mosaic nippers beside translucent sage glass tiles",
    secondaryKeywords: ["glass backsplash cutter", "mosaic sheet scoring cutter", "non-chip glass tile cutter", "carbide glass scoring wheel"],
  },
  {
    cluster: "manual-tile-cutters",
    slug: "best-manual-tile-cutters-for-wood-look-planks",
    primaryKeyword: "best manual tile cutters for wood look tile planks",
    title: "Best Manual Tile Cutters for Wood-Look Tile Planks",
    metaDescription: "Long 6x36 and 8x48 wood-look porcelain planks need zero-flex rails and wide lateral stops. Compare the best manual cutters for plank rips.",
    amazonProductFocus: "36 inch manual tile cutter wood look porcelain planks",
    uniqueVisualBrief: "36-inch manual tile cutter cleanly ripping a textured oak-look porcelain floor plank on a jobsite mat",
    secondaryKeywords: ["6x36 tile plank cutter", "36 inch porcelain snap cutter", "wood plank ceramic cutter", "long rip manual cutter"],
  },

  // 2. wet-tile-saws-blades (7)
  {
    cluster: "wet-tile-saws-blades",
    slug: "best-7-inch-wet-tile-saws-for-homeowners",
    primaryKeyword: "best 7 inch wet tile saws for homeowners",
    title: "Best 7-Inch Wet Tile Saws for Homeowners & Remodels",
    metaDescription: "Compare portable 7-inch tabletop and sliding-table wet tile saws for kitchen backsplashes and bathrooms. Motor amps, splash control, and rip limits.",
    amazonProductFocus: "7 inch wet tile saw sliding table porcelain",
    uniqueVisualBrief: "Portable 7-inch tabletop wet tile saw with stainless water tray cutting a ceramic backsplash tile cleanly",
    secondaryKeywords: ["tabletop wet tile saw", "portable 7 inch tile saw", "diy electric tile saw", "homeowner wet saw"],
  },
  {
    cluster: "wet-tile-saws-blades",
    slug: "best-10-inch-sliding-table-wet-tile-saws",
    primaryKeyword: "best 10 inch sliding table wet tile saws",
    title: "Best 10-Inch Sliding-Table Wet Tile Saws Compared",
    metaDescription: "Contractor-grade 10-inch sliding-table wet saws tested for 24-inch porcelain rip capacity, plunge cuts, miter bevels, and spray containment.",
    amazonProductFocus: "10 inch wet tile saw with stand sliding table",
    uniqueVisualBrief: "Contractor 10-inch sliding-table wet tile saw on a folding steel stand slicing a 24-inch stone tile",
    secondaryKeywords: ["pro 10 inch wet saw", "sliding tray tile saw", "24 inch rip wet saw", "heavy duty electric tile saw"],
  },
  {
    cluster: "wet-tile-saws-blades",
    slug: "best-diamond-blades-for-porcelain-tile",
    primaryKeyword: "best diamond blades for porcelain tile",
    title: "Best Diamond Blades for Porcelain Tile: Zero-Chip Picks",
    metaDescription: "Compare ultra-thin mesh-rim and continuous-rim diamond blades that cut Grade-5 porcelain without chipping glaze or wandering off line.",
    amazonProductFocus: "7 inch 10 inch diamond porcelain tile saw blade",
    uniqueVisualBrief: "Close-up of ultra-thin mesh-rim and continuous-rim diamond porcelain saw blades arranged on a tile workbench",
    secondaryKeywords: ["chip free porcelain blade", "mesh rim diamond blade", "thin kerf tile blade", "wet saw porcelain disc"],
  },
  {
    cluster: "wet-tile-saws-blades",
    slug: "best-glass-tile-wet-saw-blades",
    primaryKeyword: "best diamond blades for glass tile wet saw",
    title: "Best Diamond Blades for Glass Tile Wet Saws Reviewed",
    metaDescription: "Stop backing-paint chipping on glass subway and mosaic tiles. Compare fine-grit continuous-rim wet saw blades engineered specifically for glass.",
    amazonProductFocus: "glass tile wet saw diamond blade continuous rim",
    uniqueVisualBrief: "Fine-grit continuous-rim glass diamond blade mounted beside beveled blue-gray glass subway tiles",
    secondaryKeywords: ["continuous rim glass blade", "non chipping glass saw blade", "7 inch glass tile blade", "mosaic wet saw blade"],
  },
  {
    cluster: "wet-tile-saws-blades",
    slug: "best-bridge-wet-tile-saws-large-format",
    primaryKeyword: "best bridge wet tile saws for large format tile",
    title: "Best Bridge Wet Tile Saws for Large-Format Slabs",
    metaDescription: "Overhead-rail bridge wet saws for 36-inch and 48-inch porcelain slabs and heavy travertine pavers. Compare plunge accuracy and bevel tilt.",
    amazonProductFocus: "overhead rail bridge wet tile saw large format",
    uniqueVisualBrief: "Overhead-rail bridge wet tile saw making an exact miter cut along a large-format limestone slab",
    secondaryKeywords: ["overhead rail tile saw", "bridge saw for porcelain", "large slab wet saw", "45 degree miter wet saw"],
  },
  {
    cluster: "wet-tile-saws-blades",
    slug: "best-cordless-handheld-wet-tile-saws",
    primaryKeyword: "best cordless handheld wet tile saws",
    title: "Best Cordless & Handheld Wet Tile Saws for Tight Jobs",
    metaDescription: "Compare 4-inch and 5-inch handheld masonry and tile saws with water-feed lines for quick outlet cutouts, plunge cuts, and field trims.",
    amazonProductFocus: "handheld wet tile saw 4 inch 5 inch diamond",
    uniqueVisualBrief: "Compact handheld masonry wet tile saw with water feed tube making a straight plunge cut on a stone tile",
    secondaryKeywords: ["portable handheld tile saw", "4 inch wet masonry saw", "cordless tile cutter saw", "plunge cut tile saw"],
  },
  {
    cluster: "wet-tile-saws-blades",
    slug: "best-budget-wet-tile-saws-under-200",
    primaryKeyword: "best budget wet tile saws under 200",
    title: "Best Budget Wet Tile Saws Under $200 for DIYers",
    metaDescription: "Dependable wet tile saws under $200 for bathroom floors, tub surrounds, and kitchen backsplashes. Compare bevel guides and motor torque.",
    amazonProductFocus: "budget wet tile saw under 200 7 inch",
    uniqueVisualBrief: "Compact budget 7-inch electric wet tile saw set up on sawhorses in a bright residential garage",
    secondaryKeywords: ["affordable wet tile saw", "entry level electric tile saw", "diy backsplash wet saw", "under 200 tile saw"],
  },

  // 3. tile-leveling-systems (6)
  {
    cluster: "tile-leveling-systems",
    slug: "best-tile-leveling-systems-for-12x24-porcelain",
    primaryKeyword: "best tile leveling systems for 12x24 porcelain",
    title: "Best Tile Leveling Systems for 12×24 Porcelain Floors",
    metaDescription: "Eliminate lippage on 12x24 rectified porcelain floors. Compare clip-and-wedge vs spin-cap leveling kits by break-off cleanly and cost per sq ft.",
    amazonProductFocus: "tile leveling system kit 12x24 porcelain clips wedges",
    uniqueVisualBrief: "Freshly laid 12x24 gray porcelain floor tiles locked flat with red leveling wedges and white spacer clips",
    secondaryKeywords: ["12x24 lippage system", "porcelain leveling clips", "wedge tile leveler kit", "floor tile leveling system"],
  },
  {
    cluster: "tile-leveling-systems",
    slug: "best-spin-cap-tile-leveling-systems",
    primaryKeyword: "best spin cap tile leveling systems",
    title: "Best Spin-Cap Tile Leveling Systems: Tool-Free Picks",
    metaDescription: "Hand-tightened spin-cap leveling systems require zero pliers and protect glossy tile surfaces. Compare top reusable screw-cap leveling kits.",
    amazonProductFocus: "spin doctor tile leveling system caps posts",
    uniqueVisualBrief: "Threaded spin-cap tile leveling posts and blue rotating caps installed across glossy marble-look wall tiles",
    secondaryKeywords: ["twist tile leveling caps", "screw tile leveling system", "no pliers tile leveler", "reusable spin leveling caps"],
  },
  {
    cluster: "tile-leveling-systems",
    slug: "best-1-16-inch-tile-leveling-clips",
    primaryKeyword: "best 1/16 inch tile leveling clips",
    title: "Best 1/16-Inch Tile Leveling Clips for Rectified Tile",
    metaDescription: "Tight 1/16-inch grout joints demand crisp, snap-clean clip bases that never leave plastic tabs behind. Compare top 1/16-inch leveling clip packs.",
    amazonProductFocus: "1/16 inch tile leveling spacer clips bulk pack",
    uniqueVisualBrief: "Close-up of narrow 1/16-inch white tile leveling clips seated cleanly between rectified porcelain edges",
    secondaryKeywords: ["1.5mm tile leveling clips", "rectified tile leveling clips", "narrow joint leveling clips", "clean break tile clips"],
  },
  {
    cluster: "tile-leveling-systems",
    slug: "best-1-8-inch-tile-leveling-clips-and-wedges",
    primaryKeyword: "best 1/8 inch tile leveling clips and wedges",
    title: "Best 1/8-Inch Tile Leveling Clips & Wedges Reviewed",
    metaDescription: "1/8-inch leveling clips are the universal standard for floor and wall ceramic tile. Compare bulk clip-and-wedge kits for strength and value.",
    amazonProductFocus: "1/8 inch tile leveling clips wedges kit 500",
    uniqueVisualBrief: "Bulk organizer box of 1/8-inch tile leveling clips, serrated wedges, and steel tightening pliers on a tiled floor",
    secondaryKeywords: ["3mm leveling clips", "1/8 grout joint levelers", "bulk tile wedges", "universal tile leveling kit"],
  },
  {
    cluster: "tile-leveling-systems",
    slug: "best-reusable-t-pin-tile-leveling-systems",
    primaryKeyword: "best reusable t pin tile leveling systems",
    title: "Best Reusable T-Pin Tile Leveling Systems Evaluated",
    metaDescription: "Compare steel T-needle reusable tile levelers for budget-conscious DIYers. Learn when reusable T-pins shine and when disposable clips win.",
    amazonProductFocus: "reusable tile leveling system steel t pin wrench",
    uniqueVisualBrief: "Reusable stainless steel T-pin tile levelers and tightening wrench positioned across ceramic floor joints",
    secondaryKeywords: ["reusable steel pin leveler", "t-lock tile levelers", "washable tile leveling kit", "budget reusable tile levelers"],
  },
  {
    cluster: "tile-leveling-systems",
    slug: "best-tile-leveling-pliers-and-starter-kits",
    primaryKeyword: "best tile leveling pliers and starter kits",
    title: "Best Tile Leveling Pliers & Complete Starter Kits",
    metaDescription: "Ergonomic metal leveling pliers prevent over-tensioning and hand fatigue. Compare adjustable-stop pliers and complete starter buckets.",
    amazonProductFocus: "tile leveling pliers adjustable wedge starter kit",
    uniqueVisualBrief: "Ergonomic adjustable tile leveling pliers clamping a wedge firmly over a freshly set porcelain floor joint",
    secondaryKeywords: ["adjustable tile wedge pliers", "tile leveling starter bucket", "metal floor leveling pliers", "ergonomic clip pliers"],
  },

  // 4. tile-spacers-alignment (5)
  {
    cluster: "tile-spacers-alignment",
    slug: "best-horseshoe-tile-spacers-for-wall-tile",
    primaryKeyword: "best horseshoe tile spacers for wall tile",
    title: "Best Horseshoe Tile Spacers & Shims for Wall Tile",
    metaDescription: "Hard U-shaped horseshoe shims never compress under heavy shower wall tiles. Compare color-coded 1/16, 1/8, and 3/16-inch packs on Amazon.",
    amazonProductFocus: "horseshoe tile spacers shims 1/8 1/16 wall tile",
    uniqueVisualBrief: "Color-coded blue and red U-shaped horseshoe tile shims supporting heavy rectangular shower wall tiles",
    secondaryKeywords: ["u shaped tile shims", "non compressible wall spacers", "shower wall tile spacers", "heavy tile shims"],
  },
  {
    cluster: "tile-spacers-alignment",
    slug: "best-1-8-inch-hard-plastic-tile-spacers",
    primaryKeyword: "best 1/8 inch hard plastic tile spacers",
    title: "Best 1/8-Inch Hard-Plastic Tile Spacers for Floors",
    metaDescription: "Rigid 1/8-inch cross spacers hold dead-straight grout lines without squishing. Compare easy-pull tombstone and standard cross-style packs.",
    amazonProductFocus: "1/8 inch hard plastic tile spacers bulk pack",
    uniqueVisualBrief: "Rigid 1/8-inch cross-style hard plastic tile spacers aligned evenly across a newly laid ceramic floor",
    secondaryKeywords: ["rigid 1/8 tile spacers", "leave-in vs pull-out spacers", "floor grout spacers", "cross tile spacers 1/8"],
  },
  {
    cluster: "tile-spacers-alignment",
    slug: "best-1-16-inch-tile-spacers-for-subway-tile",
    primaryKeyword: "best 1/16 inch tile spacers for subway tile",
    title: "Best 1/16-Inch Tile Spacers for Subway Backsplashes",
    metaDescription: "Achieve crisp 1/16-inch grout joints on handmade and bevel-edge subway tile. Compare rigid T-spacers, leave-in crosses, and rubber wedges.",
    amazonProductFocus: "1/16 inch tile spacers subway backsplash",
    uniqueVisualBrief: "Glossy white 3x6 subway kitchen backsplash tiles spaced evenly with 1/16-inch spacers and rubber wedges",
    secondaryKeywords: ["subway tile 1/16 spacers", "narrow backsplash spacers", "t spacers for brick layout", "micro tile wedges"],
  },
  {
    cluster: "tile-spacers-alignment",
    slug: "best-tile-wedges-for-uneven-walls-and-ledgers",
    primaryKeyword: "best tile wedges for uneven walls",
    title: "Best Tile Wedges for Uneven Walls & Handmade Tile",
    metaDescription: "Micro-adjustable tile wedges compensate for slight size variation in zellige and handmade ceramic tiles. Compare bulk wedge bags and tubs.",
    amazonProductFocus: "plastic tile wedges micro adjustment handmade tile",
    uniqueVisualBrief: "Tapered plastic tile adjustment wedges fine-tuning horizontal grout lines on handmade zellige wall tile",
    secondaryKeywords: ["handmade tile spacing wedges", "zellige grout shims", "tapered wall tile wedges", "micro tile level shims"],
  },
  {
    cluster: "tile-spacers-alignment",
    slug: "best-t-spacers-for-brick-and-offset-patterns",
    primaryKeyword: "best t spacers for brick and offset tile patterns",
    title: "Best T-Spacers for Brick & 1/3-Offset Tile Patterns",
    metaDescription: "Three-way T-spacers keep running-bond and 1/3-offset joints clean without blocking adjacent edges. Compare top 1/16, 1/8, and 3/16 T-spacer kits.",
    amazonProductFocus: "t shaped tile spacers brick offset pattern",
    uniqueVisualBrief: "Three-way T-shaped tile spacers cleanly positioned at running-bond intersections on a tiled kitchen wall",
    secondaryKeywords: ["3-way tile spacers", "running bond tile spacers", "offset porcelain spacers", "t-shaped grout spacers"],
  },

  // 5. trowels-floats-grouting (5)
  {
    cluster: "trowels-floats-grouting",
    slug: "best-notched-trowels-for-large-format-tile",
    primaryKeyword: "best notched trowels for large format tile",
    title: "Best Notched Trowels for Large-Format Porcelain Tile",
    metaDescription: "Compare 1/2x1/2 square-notch, U-notch, and Euro slant-notch stainless trowels designed to hit 95% thinset coverage under 12x24 and 24x48 tile.",
    amazonProductFocus: "1/2 x 1/2 stainless steel notched tile trowel",
    uniqueVisualBrief: "Stainless steel 1/2x1/2 square-notch tile trowel combing uniform parallel mortar ridges across a floor",
    secondaryKeywords: ["1/2 x 1/2 notched trowel", "euro slant notch trowel", "stainless thinset trowel", "large format mortar trowel"],
  },
  {
    cluster: "trowels-floats-grouting",
    slug: "best-grout-floats-for-sanded-and-epoxy-grout",
    primaryKeyword: "best grout floats for sanded and epoxy grout",
    title: "Best Grout Floats for Sanded, Unsanded & Epoxy Grout",
    metaDescription: "Pure gum-rubber vs green urethane epoxy floats compared. See which beveled edges pack joints full without scratching glass or polished marble.",
    amazonProductFocus: "gum rubber grout float epoxy urethane tile float",
    uniqueVisualBrief: "Beveled gum-rubber grout float pressing gray sanded grout diagonally across freshly set porcelain tiles",
    secondaryKeywords: ["gum rubber tile float", "epoxy grout float", "non-marring grout float", "beveled grout spreader"],
  },
  {
    cluster: "trowels-floats-grouting",
    slug: "best-thinset-mortar-mixing-paddles-and-drills",
    primaryKeyword: "best thinset mortar mixing paddles and drills",
    title: "Best Thinset Mortar Mixing Paddles & Low-RPM Drills",
    metaDescription: "Avoid air-entrained weak mortar with low-RPM high-torque mixers and ribbon paddles. Compare the best thinset mixing setups for floor jobs.",
    amazonProductFocus: "thinset mortar mixing paddle low rpm mud mixer drill",
    uniqueVisualBrief: "Heavy-duty spiral mortar mixing paddle attached to a low-RPM drill beside a clean 5-gallon thinset bucket",
    secondaryKeywords: ["thinset mixer drill", "ribbon mortar paddle", "tile adhesive mixer", "zero air bubble mortar paddle"],
  },
  {
    cluster: "trowels-floats-grouting",
    slug: "best-grout-wash-bucket-systems-and-sponges",
    primaryKeyword: "best grout wash bucket systems and sponges",
    title: "Best Grout Wash Bucket Systems & Hydro Sponges",
    metaDescription: "Roller wash buckets keep grout water clean and prevent hazy films on dark porcelain. Compare top wash-boy buckets and hydrophilic sponges.",
    amazonProductFocus: "tile grout wash bucket roller sponge kit",
    uniqueVisualBrief: "Rolling tile grout wash bucket with twin wringer rollers and yellow hydrophilic grout sponge on a tiled floor",
    secondaryKeywords: ["washboy grout bucket", "hydrophilic tile sponge", "grout haze cleanup kit", "roller grout bucket"],
  },
  {
    cluster: "trowels-floats-grouting",
    slug: "best-margin-trowels-and-bucket-scoops-for-tiling",
    primaryKeyword: "best margin trowels and bucket scoops for tiling",
    title: "Best Margin Trowels & Curved Bucket Scoops for Tiling",
    metaDescription: "Curved stainless bucket scoops and 5x2 margin trowels speed up back-buttering and cut mortar waste. Compare top ergonomic stainless picks.",
    amazonProductFocus: "stainless steel tile margin trowel bucket scoop",
    uniqueVisualBrief: "Curved stainless mortar bucket scoop and 5x2 flat-nose margin trowel resting beside a porcelain floor tile",
    secondaryKeywords: ["back buttering margin trowel", "curved thinset scoop", "stainless tile scoop", "ergonomic margin trowel"],
  },

  // 6. hole-saws-nippers-trim (5)
  {
    cluster: "hole-saws-nippers-trim",
    slug: "best-diamond-hole-saw-kits-for-porcelain-tile",
    primaryKeyword: "best diamond hole saw kits for porcelain tile",
    title: "Best Diamond Hole Saw Kits for Porcelain Tile Tested",
    metaDescription: "Drill clean shower valve and plumbing cutouts in Grade-5 porcelain without cracking. Compare vacuum-brazed dry/wet diamond core bit kits.",
    amazonProductFocus: "vacuum brazed diamond tile hole saw kit porcelain",
    uniqueVisualBrief: "Aluminum case of vacuum-brazed diamond porcelain hole saws arranged beside a cleanly drilled ceramic wall tile",
    secondaryKeywords: ["porcelain core bit kit", "shower valve hole saw", "dry diamond tile drill bits", "ceramic plumbing hole saw"],
  },
  {
    cluster: "hole-saws-nippers-trim",
    slug: "best-compound-tile-nippers-for-ceramic-and-mosaic",
    primaryKeyword: "best compound tile nippers for ceramic and mosaic",
    title: "Best Compound Tile Nippers for Ceramic & Mosaic Cuts",
    metaDescription: "Carbide-tipped compound tile nippers shape curved toilet-flange and pipe notches effortlessly. Compare wheeled glass vs flat-jaw ceramic nippers.",
    amazonProductFocus: "compound carbide tile nippers ceramic glass mosaic",
    uniqueVisualBrief: "Compound-action carbide tile nippers trimming a curved plumbing notch into a glazed ceramic floor tile",
    secondaryKeywords: ["wheeled glass tile nippers", "carbide ceramic nippers", "mosaic shaping pliers", "curved cut tile nippers"],
  },
  {
    cluster: "hole-saws-nippers-trim",
    slug: "best-45-degree-tile-chamfering-miter-tools",
    primaryKeyword: "best 45 degree tile chamfering miter tools",
    title: "Best 45-Degree Tile Chamfering & Miter Grinder Stands",
    metaDescription: "Create seamless mitered outside corners on shower niches without metal trim. Compare angle-grinder 45-degree chamfering stands and polishing pads.",
    amazonProductFocus: "45 degree tile chamfering tool angle grinder stand",
    uniqueVisualBrief: "Angle grinder mounted in a stainless 45-degree chamfering sled beveling the edge of a porcelain niche tile",
    secondaryKeywords: ["porcelain miter attachment", "grinder tile bevel stand", "45 degree ceramic chamfer", "shower niche miter tool"],
  },
  {
    cluster: "hole-saws-nippers-trim",
    slug: "best-diamond-polishing-pads-and-rubbing-stones",
    primaryKeyword: "best diamond polishing pads and rubbing stones for tile",
    title: "Best Diamond Polishing Pads & Dressing Stones for Tile",
    metaDescription: "Smooth factory-sharp cut edges on exposed porcelain and bullnose trims in seconds. Compare 60–400 grit hand diamond pads and dressing stones.",
    amazonProductFocus: "diamond hand polishing pads tile edge rubbing stone",
    uniqueVisualBrief: "Color-coded diamond hand polishing pads and silicon-carbide rubbing stone smoothing a cut porcelain edge",
    secondaryKeywords: ["tile edge sanding pad", "diamond foam polishing block", "wet saw blade dressing stone", "porcelain edge smoother"],
  },
  {
    cluster: "hole-saws-nippers-trim",
    slug: "best-metal-tile-edge-trim-profiles-for-showers",
    primaryKeyword: "best metal tile edge trim profiles for showers",
    title: "Best Metal Tile Edge Trim Profiles for Showers & Walls",
    metaDescription: "Compare anodized aluminum and stainless steel L-angle, bullnose, and square-edge tile trims by tile thickness (8mm, 10mm, 12mm) and finish.",
    amazonProductFocus: "aluminum tile edge trim profile 10mm 12mm shower",
    uniqueVisualBrief: "Brushed brass and matte black aluminum L-shaped tile edge trim profiles framing a tiled shower niche",
    secondaryKeywords: ["10mm tile edging trim", "shower niche metal trim", "l-profile tile edging", "anodized aluminum tile trim"],
  },

  // 7. waterproofing-underlayment (4)
  {
    cluster: "waterproofing-underlayment",
    slug: "best-uncoupling-membranes-for-porcelain-tile-floors",
    primaryKeyword: "best uncoupling membranes for porcelain tile floors",
    title: "Best Uncoupling Membranes for Porcelain Tile Floors",
    metaDescription: "Stop cracked grout and tented tiles over wood or concrete subfloors. Compare top uncoupling membrane rolls by coverage sq ft and thickness.",
    amazonProductFocus: "tile uncoupling membrane roll crack isolation floor",
    uniqueVisualBrief: "Bright orange dimpled uncoupling membrane roll being pressed into thinset mortar on a plywood subfloor",
    secondaryKeywords: ["crack isolation floor mat", "ditra style underlayment", "porcelain floor membrane", "plywood tile underlayment"],
  },
  {
    cluster: "waterproofing-underlayment",
    slug: "best-liquid-waterproofing-membranes-for-showers",
    primaryKeyword: "best liquid waterproofing membranes for showers",
    title: "Best Liquid Waterproofing Membranes for Showers",
    metaDescription: "Roll-on elastomeric waterproofing membranes protect shower walls and niches against vapor and leaks. Compare gallon coverage and dry times.",
    amazonProductFocus: "liquid waterproofing membrane shower tile redgard aquadefense",
    uniqueVisualBrief: "Roller applying seamless waterproof liquid membrane across cement backer board inside a walk-in shower",
    secondaryKeywords: ["roll on shower waterproofing", "elastomeric tile membrane", "shower wall waterproof coat", "liquid crack isolation"],
  },
  {
    cluster: "waterproofing-underlayment",
    slug: "best-waterproof-seam-tape-and-shower-corner-kits",
    primaryKeyword: "best waterproof seam tape and shower corner kits",
    title: "Best Waterproof Seam Tape & Shower Corner Kits",
    metaDescription: "Seal inside corners, outside niche edges, and pipe penetrations reliably. Compare fleece-backed waterproofing bands and preformed corner kits.",
    amazonProductFocus: "waterproof shower seam tape inside outside corners kit",
    uniqueVisualBrief: "Fleece-backed waterproof seam band and preformed shower corner seals laid out beside thinset tools",
    secondaryKeywords: ["shower corner waterproofing band", "pipe seal flange tile", "kerdi band style seam tape", "niche waterproofing kit"],
  },
  {
    cluster: "waterproofing-underlayment",
    slug: "best-self-leveling-underlayment-kits-for-tile",
    primaryKeyword: "best self leveling underlayment kits and tools for tile",
    title: "Best Self-Leveling Underlayment Tools & Primers",
    metaDescription: "Large-format 12x24 and 24x48 tiles require floors flat within 1/8 inch over 10 ft. Compare gauge rakes, spiked rollers, and leveling primers.",
    amazonProductFocus: "self leveling concrete gauge rake spiked roller tile primer",
    uniqueVisualBrief: "Spiked aeration roller and gauge rake smoothing fresh self-leveling floor compound before porcelain tiling",
    secondaryKeywords: ["floor leveler spiked roller", "self leveling primer tile", "subfloor flatness prep", "thinset floor leveler tools"],
  },

  // 8. measuring-laser-layout (4)
  {
    cluster: "measuring-laser-layout",
    slug: "best-laser-distance-measurers-for-tile-estimating",
    primaryKeyword: "best laser distance measurers for tile estimating",
    title: "Best Laser Distance Measurers for Tile Box Estimating",
    metaDescription: "Calculate exact room square footage in seconds with +/- 1/16 inch precision. Compare top laser distance meters with built-in area math.",
    amazonProductFocus: "laser distance measure area calculator ft m2",
    uniqueVisualBrief: "Compact digital laser distance measurer resting on a tiled floor measuring across a bright bathroom",
    secondaryKeywords: ["digital laser tape measure", "room sq ft laser meter", "tile area estimator tool", "laser measure for remodeling"],
  },
  {
    cluster: "measuring-laser-layout",
    slug: "best-floor-tile-laser-levels-90-degree-square",
    primaryKeyword: "best 90 degree floor tile laser levels",
    title: "Best 90-Degree Floor Tile Laser Levels & Cross-Lines",
    metaDescription: "Expose out-of-square walls before spreading thinset. Compare green 90-degree floor layout lasers and 360-degree cross-line wall levels.",
    amazonProductFocus: "90 degree floor tile laser level green cross line",
    uniqueVisualBrief: "Green 90-degree floor laser level projecting crisp perpendicular layout lines over a clean bathroom subfloor",
    secondaryKeywords: ["green floor tile laser", "90 degree layout square laser", "360 cross line wall laser", "tile grid alignment laser"],
  },
  {
    cluster: "measuring-laser-layout",
    slug: "best-contour-gauges-and-angle-finders-for-tile-cuts",
    primaryKeyword: "best contour gauges and angle finders for tile cuts",
    title: "Best Contour Gauges & Multi-Angle Rulers for Tile Cuts",
    metaDescription: "Transfer door jambs, curved tub aprons, and odd wall angles onto tile without guesswork. Compare locking contour gauges and aluminum templates.",
    amazonProductFocus: "locking contour gauge tile multi angle ruler template",
    uniqueVisualBrief: "Locking contour profile gauge and aluminum six-sided angle template transferring a door casing cutout onto tile",
    secondaryKeywords: ["tile profile duplicator", "six sided tile angle ruler", "door jamb contour gauge", "outlet cutout template tool"],
  },
  {
    cluster: "measuring-laser-layout",
    slug: "best-chalk-lines-and-framing-squares-for-tiling",
    primaryKeyword: "best chalk lines and squares for tile layout",
    title: "Best Chalk Lines & Layout Squares for Tile Grids",
    metaDescription: "Non-staining white/blue chalk reels and large aluminum framing squares keep long floor runs dead straight. Compare top layout tools.",
    amazonProductFocus: "non staining chalk line reel tile layout framing square",
    uniqueVisualBrief: "Metal chalk line reel with fine blue chalk and a large anodized aluminum square laid on a dry-fitted tile floor",
    secondaryKeywords: ["tile layout chalk reel", "non permanent tiling chalk", "aluminum tile square", "dry lay reference line"],
  },

  // 9. floor-wall-tile-packs (4)
  {
    cluster: "floor-wall-tile-packs",
    slug: "best-porcelain-floor-tile-boxes-by-coverage-value",
    primaryKeyword: "best porcelain floor tile boxes by coverage value",
    title: "Best Porcelain Floor Tile Boxes by Coverage & Value",
    metaDescription: "Compare boxed porcelain floor tiles sold on Amazon by true sq ft per carton, PEI durability rating, and full-box cost efficiency.",
    amazonProductFocus: "porcelain floor tile box pack 12x24 matte sq ft",
    uniqueVisualBrief: "Open cardboard boxes of matte stone-look porcelain floor tiles displayed beside a measuring tape",
    secondaryKeywords: ["boxed porcelain floor tile", "12x24 porcelain carton", "pei 4 floor tile packs", "porcelain tile box coverage"],
  },
  {
    cluster: "floor-wall-tile-packs",
    slug: "best-ceramic-subway-wall-tile-boxes-for-backsplashes",
    primaryKeyword: "best ceramic subway wall tile boxes for backsplashes",
    title: "Best Ceramic Subway Wall Tile Boxes for Backsplashes",
    metaDescription: "Compare 3x6 and 3x12 glazed ceramic subway tile cartons by exact sq ft coverage per box, shade consistency, and edge finish.",
    amazonProductFocus: "ceramic subway wall tile box 3x6 3x12 kitchen backsplash",
    uniqueVisualBrief: "Neatly packed boxes of glossy white 3x12 ceramic subway wall tiles arranged beside a kitchen countertop",
    secondaryKeywords: ["3x6 subway tile carton", "3x12 ceramic wall tile box", "kitchen backsplash tile pack", "glossy subway tile boxes"],
  },
  {
    cluster: "floor-wall-tile-packs",
    slug: "best-mesh-mounted-mosaic-tile-packs-for-showers",
    primaryKeyword: "best mesh mounted mosaic tile packs for showers",
    title: "Best Mesh-Mounted Mosaic Tile Packs for Shower Floors",
    metaDescription: "Slip-resistant 2x2 porcelain, hexagon, and pebble mosaic sheet boxes compared by sheets per box, DCOF wet grip, and waste math.",
    amazonProductFocus: "mesh mounted porcelain mosaic tile box shower floor",
    uniqueVisualBrief: "Boxed mesh-mounted matte hexagon porcelain mosaic sheets laid out on a dry shower pan mockup",
    secondaryKeywords: ["shower floor mosaic box", "hexagon porcelain sheet pack", "dcof slip resistant mosaic", "2x2 mosaic tile carton"],
  },
  {
    cluster: "floor-wall-tile-packs",
    slug: "best-peel-and-stick-vinyl-and-stone-tile-boxes",
    primaryKeyword: "best peel and stick floor and wall tile boxes",
    title: "Best Peel-and-Stick Floor & Wall Tile Boxes Compared",
    metaDescription: "Renter-friendly peel-and-stick tile boxes compared by sq ft per pack, adhesive tack, thickness, and true cost per finished room.",
    amazonProductFocus: "peel and stick floor wall tile box pack thick waterproof",
    uniqueVisualBrief: "Boxed thick peel-and-stick marble-look tile planks stacked cleanly beside a utility knife and steel straightedge",
    secondaryKeywords: ["self adhesive tile box", "renter floor tile pack", "waterproof peel stick tile", "peel and stick box coverage"],
  },

  // 10. tool-comparisons-kits (3)
  {
    cluster: "tool-comparisons-kits",
    slug: "manual-tile-cutter-vs-wet-tile-saw-comparison",
    primaryKeyword: "manual tile cutter vs wet tile saw comparison",
    title: "Manual Tile Cutter vs. Wet Tile Saw: Which to Buy?",
    metaDescription: "Compare cut speed, L-cut capability, silica dust, porcelain chipping, and total tool cost between manual snap cutters and electric wet saws.",
    amazonProductFocus: "manual tile cutter wet tile saw porcelain",
    uniqueVisualBrief: "Side-by-side comparison of a manual score-and-snap rail cutter and a 7-inch electric wet tile saw on a workbench",
    secondaryKeywords: ["snap cutter vs wet saw", "porcelain cutter comparison", "best tool for cutting porcelain", "manual vs electric tile saw"],
  },
  {
    cluster: "tool-comparisons-kits",
    slug: "wedge-clips-vs-spin-cap-tile-leveling-comparison",
    primaryKeyword: "wedge clips vs spin cap tile leveling systems",
    title: "Wedge Clips vs. Spin-Cap Tile Leveling Systems",
    metaDescription: "Compare installation speed, cost per 100 sq ft, surface scratching risk, and lippage control between clip-and-wedge and screw-cap levelers.",
    amazonProductFocus: "tile leveling system wedge clips vs spin caps",
    uniqueVisualBrief: "Side-by-side layout of wedge-and-clip tile levelers next to threaded spin-cap tile levelers on porcelain tile",
    secondaryKeywords: ["clips vs spin levelers", "lash clips vs spin doctor", "fastest tile leveling system", "porcelain leveling comparison"],
  },
  {
    cluster: "tool-comparisons-kits",
    slug: "best-complete-diy-tile-installation-tool-kits",
    primaryKeyword: "best complete diy tile installation tool kits",
    title: "Best Complete DIY Tile Installation Tool Kits Reviewed",
    metaDescription: "Save 25% over buying tools piecemeal. Compare all-in-one DIY tiling bundles with notched trowels, grout floats, sponges, and spacers.",
    amazonProductFocus: "complete diy tile installation tool kit trowel float spacers",
    uniqueVisualBrief: "Complete DIY tile installation tool kit neatly laid out with notched trowel, grout float, sponge, and spacer tub",
    secondaryKeywords: ["all in one tiling kit", "beginner bathroom tile kit", "diy backsplash tool bundle", "tile setting starter kit"],
  },
];

// =========================================================================
// 1,500 INFORMATIONAL ARTICLES (EXACT 150 PER CLUSTER x 10 CLUSTERS)
// Orthogonal, non-overlapping educational, calculation & troubleshooting topics
// =========================================================================

function buildInformationalSpecs() {
  const specs = [];

  // Cluster 1: manual-tile-cutters (150)
  // 15 tile formats x 10 distinct technical/scoring angles = 150
  {
    const formats = [
      ["12x24 porcelain floor tile", "12x24-porcelain"],
      ["24x24 rectified floor tile", "24x24-rectified"],
      ["24x48 large-format porcelain slab", "24x48-slab"],
      ["6x36 wood-look porcelain plank", "6x36-plank"],
      ["8x48 matte wood-grain plank", "8x48-plank"],
      ["3x6 glossy ceramic subway tile", "3x6-subway"],
      ["3x12 elongated backsplash tile", "3x12-subway"],
      ["4x16 beveled ceramic wall tile", "4x16-wall"],
      ["8x8 encaustic cement-look tile", "8x8-encaustic"],
      ["12x12 glazed ceramic floor tile", "12x12-ceramic"],
      ["16x16 rustic terracotta tile", "16x16-terracotta"],
      ["18x18 quarry floor tile", "18x18-quarry"],
      ["10mm rectified wall porcelain", "10mm-wall-porcelain"],
      ["12mm heavy-duty commercial porcelain", "12mm-commercial"],
      ["6mm slim porcelain wall panel", "6mm-slim-panel"],
    ];
    const angles = [
      ["how to set scoring pressure on", "scoring-pressure", "Dialing in single-pass tungsten wheel pressure to prevent micro-chipping and ragged snaps."],
      ["how to cut narrow perimeter strips from", "narrow-strip-cuts", "Calculating minimum snap-off strip width and keeping edge waste below 10%."],
      ["how to make clean 45-degree diagonal snaps on", "diagonal-snap-cuts", "Using the swivel miter gauge and budgeting 15% diagonal cut waste."],
      ["why snapping breaks unevenly on", "uneven-snap-fix", "Diagnosing dull scoring wheels, double-scoring mistakes, and rail flex."],
      ["what carbide wheel diameter fits", "scoring-wheel-size", "Matching 6mm, 8mm, 10mm, and 22mm titanium/carbide wheels to glaze texture."],
      ["how to reduce cut-waste loss when snapping", "cut-waste-reduction", "Batching offcut reuse along closets and baseboards to save full boxes."],
      ["how to position the breaker foot on", "breaker-foot-placement", "Placing the magnet breaker 1 inch from the edge for clean tension release."],
      ["how to square and calibrate cutter rails for", "rail-calibration", "Verifying 90-degree stop accuracy before committing to full-room cuts."],
      ["how to handle textured glaze when scoring", "textured-glaze-scoring", "Preventing wheel skip across matte, slip-resistant, and structured surfaces."],
      ["when to switch from snap cutting to wet sawing for", "snap-vs-saw-threshold", "Identifying L-cuts, U-notches, and dense body limits that require a wet blade."],
    ];
    for (const [fmt, fmtSlug] of formats) {
      for (const [verb, angSlug, intent] of angles) {
        const slug = `manual-cutter-${angSlug}-${fmtSlug}`;
        const pk = `${verb} ${fmt}`;
        specs.push({
          cluster: "manual-tile-cutters",
          slug,
          primaryKeyword: pk,
          title: makeInfoTitle(fmt, angSlug.replace(/-/g, " ")),
          metaDescription: fitDesc(`Step-by-step guide on ${pk}. ${intent} Includes cut-waste math and full-box planning tips.`),
          searchIntentSummary: intent,
          amazonProductFocus: `manual tile cutter ${fmt}`,
          secondaryKeywords: [`${fmt} snap cutting`, `${angSlug.replace(/-/g, " ")} tile`, "porcelain scoring guide", "tile cut margin"],
        });
      }
    }
  }

  // Cluster 2: wet-tile-saws-blades (150)
  // 15 materials/cuts x 10 technical wet-saw topics = 150
  {
    const materials = [
      ["rectified porcelain floor tile", "rectified-porcelain"],
      ["glazed ceramic wall tile", "glazed-ceramic"],
      ["glass subway backsplash tile", "glass-subway"],
      ["honed marble wall tile", "honed-marble"],
      ["tumbled travertine floor tile", "tumbled-travertine"],
      ["natural slate floor tile", "natural-slate"],
      ["granite entryway tile", "granite-tile"],
      ["handmade zellige ceramic tile", "zellige-tile"],
      ["dense quarry kitchen tile", "quarry-tile"],
      ["thick 20mm outdoor porcelain paver", "20mm-paver"],
      ["mesh-mounted pebble mosaic", "pebble-mosaic"],
      ["herringbone porcelain plank", "herringbone-plank"],
      ["bullnose ceramic trim piece", "bullnose-trim"],
      ["limestone fireplace surround tile", "limestone-tile"],
      ["polished quartz floor tile", "polished-quartz"],
    ];
    const topics = [
      ["how to prevent glaze chipping when wet cutting", "prevent-chipping", "Adjusting feed speed, relief cuts, and continuous-rim blades for crisp edges."],
      ["how to cut clean L-notches around door jambs in", "l-notch-cuts", "Marking, plunging, and finishing inside-corner L-cuts without stress fractures."],
      ["how to make 45-degree miter bevel cuts on", "miter-bevel-cuts", "Setting wet-saw tilt tables and polishing fragile mitered outside corners."],
      ["how to calculate blade kerf loss on", "kerf-loss-math", "Accounting for 1/16 to 3/32 inch diamond blade kerf across tight layouts."],
      ["how to dress a glazed diamond blade for", "blade-dressing", "Restoring cutting speed with a dressing stone to stop burning and wandering."],
      ["how to make safe plunge cuts for outlets in", "plunge-cut-outlets", "Executing controlled mid-tile plunge cuts for electrical boxes and valves."],
      ["what feed rate prevents corner cracking on", "feed-rate-control", "Slowing final-inch exit pressure to eliminate corner blowouts and extra box loss."],
      ["how to set water pump flow when cutting", "water-flow-setup", "Maintaining blade cooling and silica dust suppression throughout long runs."],
      ["how to align a sliding wet-saw fence for", "fence-alignment", "Squaring the rip fence and table tracks so long strips stay parallel."],
      ["how to budget extra breakage boxes when wet sawing", "wet-saw-overage", "Estimating realistic breakage margins for fragile stone, glass, and thin tiles."],
    ];
    for (const [mat, matSlug] of materials) {
      for (const [verb, topSlug, intent] of topics) {
        const slug = `wet-saw-${topSlug}-${matSlug}`;
        const pk = `${verb} ${mat}`;
        specs.push({
          cluster: "wet-tile-saws-blades",
          slug,
          primaryKeyword: pk,
          title: makeInfoTitle(mat, `Wet Saw ${topSlug.replace(/-/g, " ")}`),
          metaDescription: fitDesc(`Learn ${pk} with chip-free diamond blade technique. ${intent}`),
          searchIntentSummary: intent,
          amazonProductFocus: `wet tile saw diamond blade ${mat}`,
          secondaryKeywords: [`wet cutting ${mat}`, `${topSlug.replace(/-/g, " ")}`, "diamond saw kerf", "tile wet saw guide"],
        });
      }
    }
  }

  // Cluster 3: tile-leveling-systems (150)
  // 15 room/size combinations x 10 leveling calculation & technique topics = 150
  {
    const scenarios = [
      ["12x24 floor tile in a 60 sq ft bathroom", "12x24-60-sqft"],
      ["12x24 floor tile in a 120 sq ft kitchen", "12x24-120-sqft"],
      ["12x24 floor tile in a 250 sq ft living area", "12x24-250-sqft"],
      ["24x24 porcelain tile in a 150 sq ft foyer", "24x24-150-sqft"],
      ["24x24 porcelain tile in a 400 sq ft open floor", "24x24-400-sqft"],
      ["24x48 large-format slab in a 100 sq ft shower", "24x48-100-sqft"],
      ["24x48 large-format slab in a 300 sq ft room", "24x48-300-sqft"],
      ["6x36 wood-look plank in a 180 sq ft hallway", "6x36-180-sqft"],
      ["6x36 wood-look plank in a 500 sq ft main floor", "6x36-500-sqft"],
      ["8x48 wood-look porcelain in a 220 sq ft bedroom", "8x48-220-sqft"],
      ["12x24 wall tile in a 90 sq ft tub surround", "12x24-wall-90-sqft"],
      ["12x36 rectified wall tile in a 110 sq ft shower", "12x36-shower-110-sqft"],
      ["18x18 ceramic floor tile in a 160 sq ft dining room", "18x18-160-sqft"],
      ["16x32 porcelain tile in a 200 sq ft sunroom", "16x32-200-sqft"],
      ["8x24 textured tile in a 140 sq ft mudroom", "8x24-140-sqft"],
    ];
    const topics = [
      ["how many leveling clips you need for", "clip-count", "Calculating exact clip quantities per tile edge plus 10% spare clips."],
      ["how many reusable leveling wedges fit", "wedge-count", "Sizing daily wedge batches based on how many sq ft you set per session."],
      ["how to place clips for 1/3-offset layout on", "offset-clip-placement", "Positioning clips 2 inches from corners to control center-bow warpage."],
      ["how to check ANSI lippage tolerances on", "lippage-tolerance", "Verifying 1/32-inch rectified flatness before thinset skins over."],
      ["how to prevent premature clip breakage on", "prevent-clip-snaps", "Setting pliers tension stops and keeping mortar out of clip slots."],
      ["how to remove leveling clips cleanly from", "clip-removal-timing", "Timing rubber-mallet kick-off parallel to joints without chipping edges."],
      ["how to avoid hollow voids when leveling", "prevent-hollow-voids", "Why clips level surfaces but never replace proper trowel ridge collapse."],
      ["how to budget leveling system cost per box for", "leveling-budget-math", "Adding per-sq-ft clip consumable costs into your total tile box estimate."],
      ["how to combine leveling clips with wall shims on", "clips-with-shims", "Maintaining crisp horizontal wall lines while pulling vertical faces flush."],
      ["how to fix a stuck plastic clip tab in", "stuck-clip-fix", "Safely extracting broken clip bases before grouting so joints stay uniform."],
    ];
    for (const [sc, scSlug] of scenarios) {
      for (const [verb, topSlug, intent] of topics) {
        const slug = `leveling-${topSlug}-${scSlug}`;
        const pk = `${verb} ${sc}`;
        specs.push({
          cluster: "tile-leveling-systems",
          slug,
          primaryKeyword: pk,
          title: makeInfoTitle(sc, topSlug.replace(/-/g, " ")),
          metaDescription: fitDesc(`Exact calculation and installation guide: ${pk}. ${intent}`),
          searchIntentSummary: intent,
          amazonProductFocus: `tile leveling clips wedges ${sc.split(" ")[0]}`,
          secondaryKeywords: ["tile clip calculator", "lippage control guide", `${topSlug.replace(/-/g, " ")}`, "leveling wedge math"],
        });
      }
    }
  }

  // Cluster 4: tile-spacers-alignment (150)
  // 15 tile/joint combinations x 10 spacer & alignment topics = 150
  {
    const combos = [
      ["1/16-inch grout joints on rectified 12x24 porcelain", "1-16-rectified-12x24"],
      ["1/8-inch grout joints on 12x24 floor porcelain", "1-8-floor-12x24"],
      ["3/16-inch grout joints on non-rectified ceramic floor", "3-16-ceramic-floor"],
      ["1/16-inch grout joints on 3x6 glossy subway wall", "1-16-subway-3x6"],
      ["1/8-inch grout joints on 3x12 kitchen backsplash", "1-8-subway-3x12"],
      ["1/8-inch grout joints on 6x36 wood-look planks", "1-8-wood-planks"],
      ["3/16-inch grout joints on rustic 16x16 terracotta", "3-16-terracotta"],
      ["1/4-inch grout joints on 12x12 quarry floor tile", "1-4-quarry-floor"],
      ["1/16-inch grout joints on 24x48 polished slabs", "1-16-slab-24x48"],
      ["1/8-inch grout joints on 8x8 patterned cement tile", "1-8-patterned-8x8"],
      ["1/16-inch grout joints on honed marble shower walls", "1-16-marble-shower"],
      ["1/8-inch grout joints on 4x16 stacked vertical walls", "1-8-stacked-4x16"],
      ["1/8-inch grout joints on hexagon floor porcelain", "1-8-hex-porcelain"],
      ["1/16-inch grout joints on handmade zellige wall tile", "1-16-zellige-wall"],
      ["3/16-inch grout joints on tumbled travertine floors", "3-16-travertine"],
    ];
    const topics = [
      ["how many tile spacers to buy for", "spacer-quantity", "Estimating 2 to 4 spacers per tile across 50 to 500 sq ft rooms."],
      ["how grout joint width changes box coverage for", "joint-box-coverage", "Why nominal vs actual tile sizes affect total boxes needed."],
      ["how to calculate grout bag weight for", "grout-yield-math", "Converting tile thickness, length, and joint width into pounds of grout."],
      ["how to keep straight vertical courses with", "vertical-alignment", "Using ledger boards, horseshoe shims, and laser checks against wall sag."],
      ["why leave-in spacers cause grout cracks in", "leave-in-spacer-risk", "Proper removal timing so grout fills full joint depth without thin spots."],
      ["how to absorb tile size variation with", "size-variation-spacing", "Using tapered micro-wedges when baked ceramic tiles vary by 1–2mm."],
      ["how to plan perimeter expansion gaps for", "perimeter-expansion", "Leaving 1/4-inch movement joints along walls per TCNA EJ171."],
      ["how to align floor-to-wall grout lines with", "floor-wall-alignment", "Matching wall-course module grids to floor joints cleanly."],
      ["how to clean thinset squeeze-out from", "thinset-squeeze-cleanup", "Keeping joints clear before mortar hardens to avoid uneven grout color."],
      ["how to choose sanded vs unsanded grout for", "sanded-vs-unsanded", "Matching joint width and polished-stone scratch risk to the right grout."],
    ];
    for (const [cb, cbSlug] of combos) {
      for (const [verb, topSlug, intent] of topics) {
        const slug = `spacers-${topSlug}-${cbSlug}`;
        const pk = `${verb} ${cb}`;
        specs.push({
          cluster: "tile-spacers-alignment",
          slug,
          primaryKeyword: pk,
          title: makeInfoTitle(cb, topSlug.replace(/-/g, " ")),
          metaDescription: fitDesc(`Technical tiling guide explaining ${pk}. ${intent}`),
          searchIntentSummary: intent,
          amazonProductFocus: `tile spacers shims ${cb.split(" ")[0]}`,
          secondaryKeywords: ["tile spacer math", "grout joint width guide", `${topSlug.replace(/-/g, " ")}`, "horseshoe shims"],
        });
      }
    }
  }

  // Cluster 5: trowels-floats-grouting (150)
  // 15 trowel/mortar scenarios x 10 coverage & technique topics = 150
  {
    const trowels = [
      ["3/16x5/32 V-notch trowel on ceramic backsplash", "v-notch-backsplash"],
      ["1/4x1/4 square-notch trowel on 4x12 wall tile", "quarter-square-wall"],
      ["1/4x3/8 square-notch trowel on 8x8 floor tile", "quarter-3-8-floor"],
      ["1/2x1/2 square-notch trowel on 12x24 porcelain", "half-inch-12x24"],
      ["1/2x1/2 U-notch trowel on 24x24 floor tile", "half-u-notch-24x24"],
      ["3/4x9/16 U-notch trowel on 24x48 heavy slabs", "three-quarter-24x48"],
      ["Euro slant-notch trowel on large-format planks", "euro-notch-planks"],
      ["3/16x1/4 V-notch trowel on glass mosaic sheets", "v-notch-glass-mosaic"],
      ["1/4x1/4 square-notch trowel on 2x2 shower mosaics", "quarter-shower-mosaic"],
      ["3/8x3/8 square-notch trowel on 12x12 stone tile", "three-eighth-stone"],
      ["1/2x1/2 square-notch trowel on 6x36 wood tile", "half-inch-wood-plank"],
      ["1/4x3/8 U-notch trowel on uncoupling membrane", "u-notch-membrane"],
      ["1/4x1/4 square-notch trowel on shower wall tile", "quarter-shower-wall"],
      ["1/2x1/2 square-notch trowel on uneven concrete", "half-inch-concrete"],
      ["3/16x3/16 square-notch trowel on pebble sheets", "three-sixteenth-pebble"],
    ];
    const topics = [
      ["how many sq ft a 50-lb thinset bag covers using", "thinset-bag-coverage", "Exact square-foot yield per 50-lb bag plus back-buttering allowance."],
      ["how to hold a 45-degree trowel angle with", "trowel-angle-guide", "Keeping consistent ridge height so mortar collapses to 80–95% contact."],
      ["how directional troweling removes air pockets using", "directional-troweling", "Combing parallel straight ridges instead of swirls to eliminate voids."],
      ["how much extra mortar back-buttering adds to", "back-buttering-math", "Budgeting 15%–25% additional thinset bags when skim-coating tile backs."],
      ["how to check thinset transfer coverage with", "transfer-coverage-test", "Pulling test tiles to confirm 95% wet-area and 80% dry-area bond."],
      ["how to mix polymer-modified mortar for", "mortar-mixing-ratio", "Water ratio, slaking time, and pot-life management for strong adhesion."],
      ["how to prevent thinset skinning over when using", "prevent-mortar-skinning", "Sizing spread zones to match setting speed in dry or warm rooms."],
      ["how to replace worn trowel notches on", "worn-notch-impact", "Why 1/16-inch notch wear cuts mortar bed depth and risks loose tiles."],
      ["how to float and strike clean grout joints after", "grout-float-technique", "Diagonal 45-degree float passes and clean sponge timing to avoid haze."],
      ["how to calculate mortar and grout budget alongside boxes for", "mortar-grout-budget", "Combining tile box totals with exact thinset bag and grout box counts."],
    ];
    for (const [tr, trSlug] of trowels) {
      for (const [verb, topSlug, intent] of topics) {
        const slug = `trowel-${topSlug}-${trSlug}`;
        const pk = `${verb} ${tr}`;
        specs.push({
          cluster: "trowels-floats-grouting",
          slug,
          primaryKeyword: pk,
          title: makeInfoTitle(tr, topSlug.replace(/-/g, " ")),
          metaDescription: fitDesc(`Practical mortar and grouting math: ${pk}. ${intent}`),
          searchIntentSummary: intent,
          amazonProductFocus: `notched tile trowel grout float ${tr.split(" ")[0]}`,
          secondaryKeywords: ["thinset coverage calculator", "notched trowel size chart", `${topSlug.replace(/-/g, " ")}`, "grout float guide"],
        });
      }
    }
  }

  // Cluster 6: hole-saws-nippers-trim (150)
  // 15 cutout/trim scenarios x 10 technical topics = 150
  {
    const scenarios = [
      ["shower mixing valve cutout in porcelain wall tile", "shower-valve-porcelain"],
      ["1/2-inch shower arm pipe hole in glazed ceramic", "shower-arm-ceramic"],
      ["toilet flange curved cutout in 12x24 floor tile", "toilet-flange-12x24"],
      ["vanity drain stub-out hole in porcelain wall", "vanity-drain-porcelain"],
      ["grab-bar anchor holes in Grade-5 shower porcelain", "grab-bar-porcelain"],
      ["glass shower door hinge holes in marble tile", "shower-door-marble"],
      ["kitchen electrical outlet cutout in subway tile", "outlet-subway-tile"],
      ["floor HVAC vent register cutout in plank tile", "floor-vent-plank"],
      ["curved tub-apron edge cuts in ceramic floor tile", "tub-apron-ceramic"],
      ["outside shower niche corners with 10mm L-trim", "niche-10mm-l-trim"],
      ["exposed backsplash end edge with 8mm metal trim", "backsplash-8mm-trim"],
      ["45-degree mitered niche edges in rectified porcelain", "mitered-niche-porcelain"],
      ["floor-to-hardwood doorway transition with metal strip", "doorway-transition-trim"],
      ["tub-surround perimeter edging with bullnose trim", "tub-surround-bullnose"],
      ["half-wall pony cap finishing with square trim", "pony-wall-square-trim"],
    ];
    const topics = [
      ["how to measure and mark exact centerlines for", "measure-mark-cutout", "Transferring plumbing and wall coordinates without cumulative tape error."],
      ["what diamond bit diameter and RPM works for", "bit-rpm-guide", "Starting at a 45-degree angle and oscillating to keep diamond grit cool."],
      ["how to prevent tile cracking during", "prevent-cutout-cracks", "Relieving corner stress with starter holes before nipping or grinding."],
      ["how to calculate linear feet of metal trim for", "trim-linear-foot-math", "Counting 8-foot trim sticks and mitered corner waste accurately."],
      ["how to match metal trim profile depth to", "trim-depth-sizing", "Adding 1–2mm over nominal tile thickness to account for the thinset bed."],
      ["how to polish sharp cut ceramic edges on", "edge-polishing-steps", "Progressing from 60-grit to 200-grit diamond pads for factory-smooth edges."],
      ["how to miter aluminum tile trim cleanly for", "miter-aluminum-trim", "Using a fine-tooth hacksaw and miter box for burr-free 45-degree joints."],
      ["how to budget spare tiles for complex cutouts in", "cutout-waste-allowance", "Why plumbing walls and curved flanges require 15%–20% extra tile."],
      ["how to nip small curved relief shapes for", "nipping-curved-shapes", "Taking small 1/8-inch bites to prevent hairline cracks across tile bodies."],
      ["how to drill glass and porcelain safely without templates for", "safe-drilling-setup", "Using painter's tape, water spray, and suction guides for zero wander."],
    ];
    for (const [sc, scSlug] of scenarios) {
      for (const [verb, topSlug, intent] of topics) {
        const slug = `cutout-trim-${topSlug}-${scSlug}`;
        const pk = `${verb} ${sc}`;
        specs.push({
          cluster: "hole-saws-nippers-trim",
          slug,
          primaryKeyword: pk,
          title: makeInfoTitle(sc, topSlug.replace(/-/g, " ")),
          metaDescription: fitDesc(`Detailed step-by-step guide: ${pk}. ${intent}`),
          searchIntentSummary: intent,
          amazonProductFocus: `diamond tile hole saw trim ${sc.split(" ")[0]}`,
          secondaryKeywords: ["drilling porcelain tile", "tile trim length calculator", `${topSlug.replace(/-/g, " ")}`, "tile cutout guide"],
        });
      }
    }
  }

  // Cluster 7: waterproofing-underlayment (150)
  // 15 wet/subfloor assemblies x 10 prep & quantity topics = 150
  {
    const assemblies = [
      ["3x5 walk-in tile shower", "3x5-walk-in-shower"],
      ["4x6 double-head master shower", "4x6-master-shower"],
      ["standard 60-inch tub surround", "60-inch-tub-surround"],
      ["80 sq ft plywood bathroom floor", "80-sqft-plywood-bath"],
      ["150 sq ft plywood kitchen floor", "150-sqft-plywood-kitchen"],
      ["250 sq ft concrete slab living floor", "250-sqft-concrete-living"],
      ["120 sq ft basement concrete bathroom", "120-sqft-basement-bath"],
      ["45 sq ft laundry room over OSB subfloor", "45-sqft-osb-laundry"],
      ["180 sq ft heated radiant floor tile zone", "180-sqft-radiant-floor"],
      ["curbless wet-room bathroom floor", "curbless-wet-room"],
      ["recessed 14x24 tiled shower niche", "14x24-shower-niche"],
      ["built-in corner tiled shower bench", "corner-shower-bench"],
      ["90 sq ft mudroom over tongue-and-groove subfloor", "90-sqft-mudroom-wood"],
      ["300 sq ft open-concept concrete foyer", "300-sqft-concrete-foyer"],
      ["60 sq ft second-floor half-bath floor", "60-sqft-second-floor-bath"],
    ];
    const topics = [
      ["how many sq ft of uncoupling membrane you need for a", "membrane-sq-ft", "Sizing 54, 108, and 323 sq ft rolls with 10% trim allowance."],
      ["how many gallons of liquid waterproofing cover a", "liquid-gallon-math", "Calculating two cross-rolled wet-mil coats per manufacturer coverage."],
      ["how many linear feet of waterproof seam tape fit a", "seam-tape-linear-ft", "Measuring wall-to-wall corners, floor transitions, and curb overlaps."],
      ["how many cement backer board sheets you need for a", "backer-board-sheets", "Converting net wall or floor area into 3x5-ft boards with stagger cuts."],
      ["how to check subfloor flatness within 1/8 inch over 10 ft for a", "subfloor-flatness", "Using a 10-ft straightedge to avoid lippage on large-format porcelain."],
      ["how to calculate self-leveling compound bags for a", "leveler-bag-math", "Estimating 50-lb bags by average pour depth in inches across the room."],
      ["how to verify joist deflection L/360 before tiling a", "joist-deflection-check", "Confirming wood subfloor stiffness for ceramic vs L/720 natural stone."],
      ["what modified vs unmodified thinset goes over membrane in a", "membrane-thinset-type", "Matching ANSI A118.4 and A118.11 mortars to fleece-backed membranes."],
      ["how to flood-test and inspect waterproofing seams in a", "flood-test-guide", "24-hour standing water verification before committing tile boxes."],
      ["how floor build-up height affects door clearance in a", "height-buildup-math", "Adding underlayment, thinset bed, and tile thickness for flush transitions."],
    ];
    for (const [asmb, asmbSlug] of assemblies) {
      for (const [verb, topSlug, intent] of topics) {
        const slug = `prep-${topSlug}-${asmbSlug}`;
        const pk = `${verb} ${asmb}`;
        specs.push({
          cluster: "waterproofing-underlayment",
          slug,
          primaryKeyword: pk,
          title: makeInfoTitle(asmb, topSlug.replace(/-/g, " ")),
          metaDescription: fitDesc(`Material quantity and substrate prep guide: ${pk}. ${intent}`),
          searchIntentSummary: intent,
          amazonProductFocus: `tile uncoupling membrane waterproofing ${asmb.split(" ")[0]}`,
          secondaryKeywords: ["tile underlayment math", "shower waterproofing calculator", `${topSlug.replace(/-/g, " ")}`, "subfloor prep"],
        });
      }
    }
  }

  // Cluster 8: measuring-laser-layout (150)
  // 15 room geometries x 10 measurement & layout math topics = 150
  {
    const rooms = [
      ["L-shaped kitchen floor", "l-shaped-kitchen-floor"],
      ["small 5x8 full bathroom floor", "5x8-bathroom-floor"],
      ["master bathroom with double vanity", "master-bath-double-vanity"],
      ["walk-in shower with recessed niche", "walk-in-shower-niche"],
      ["galley kitchen backsplash with cabinets", "galley-kitchen-backsplash"],
      ["U-shaped kitchen backsplash with window", "u-shaped-backsplash-window"],
      ["long narrow hallway with doorway offsets", "narrow-hallway-doorways"],
      ["open-plan living and dining room", "open-plan-living-dining"],
      ["foyer entryway with angled staircase", "foyer-angled-staircase"],
      ["laundry room with closet alcove", "laundry-room-alcove"],
      ["powder room with pedestal sink", "powder-room-floor"],
      ["fireplace surround with raised hearth", "fireplace-surround-hearth"],
      ["tiled stair risers and treads", "tiled-stair-risers"],
      ["mudroom with built-in bench cutout", "mudroom-bench-cutout"],
      ["sunroom floor with bay window angles", "sunroom-bay-window"],
    ];
    const topics = [
      ["how to measure net square footage of a", "measure-net-sqft", "Breaking irregular shapes into rectangles and verifying wall runs twice."],
      ["when to deduct obstacles vs keep full area in a", "deduct-obstacles-rule", "Why small cutouts under 10 sq ft rarely reduce full tile box orders."],
      ["how to find the true center layout line of a", "center-layout-line", "Balancing opposite wall cuts so no perimeter sliver is under half a tile."],
      ["how to square out-of-plumb walls using 3-4-5 math in a", "square-walls-3-4-5", "Checking diagonal corner-to-corner lengths and setting a laser baseline."],
      ["how to dry-lay tile to prevent skinny edge cuts in a", "dry-lay-edge-cuts", "Shifting the starting grid by half a tile width to eliminate awkward slivers."],
      ["what cut-waste percentage fits a straight lay in a", "straight-waste-pct", "Why perimeter complexity pushes some rectangular rooms from 10% to 13%."],
      ["what cut-waste percentage fits a diagonal 45-degree lay in a", "diagonal-waste-pct", "Budgeting triangular perimeter drops and corner offcuts accurately."],
      ["what cut-waste percentage fits a herringbone lay in a", "herringbone-waste-pct", "Calculating 18%–20% waste and aligning the center herringbone spine."],
      ["how to convert imperial feet and inches to sq ft for a", "feet-inches-to-sqft", "Converting fractional inches cleanly before dividing by carton coverage."],
      ["how to convert metric meters to full tile boxes for a", "metric-m2-to-boxes", "Translating m² room totals into 1.0, 1.44, and 1.62 m² European boxes."],
    ];
    for (const [rm, rmSlug] of rooms) {
      for (const [verb, topSlug, intent] of topics) {
        const slug = `measure-${topSlug}-${rmSlug}`;
        const pk = `${verb} ${rm}`;
        specs.push({
          cluster: "measuring-laser-layout",
          slug,
          primaryKeyword: pk,
          title: makeInfoTitle(rm, topSlug.replace(/-/g, " ")),
          metaDescription: fitDesc(`Step-by-step room measurement and layout math: ${pk}. ${intent}`),
          searchIntentSummary: intent,
          amazonProductFocus: `laser distance measure tile layout ${rm.split(" ")[0]}`,
          secondaryKeywords: ["how to measure room for tile", "tile layout waste math", `${topSlug.replace(/-/g, " ")}`, "dry lay tile grid"],
        });
      }
    }
  }

  // Cluster 9: floor-wall-tile-packs (150)
  // 15 exact room sq ft sizes x 10 box coverage / waste / A-vs-B rounding scenarios = 150
  {
    const areas = [40, 55, 75, 90, 110, 135, 160, 195, 240, 300, 360, 420, 500, 600, 750];
    const boxScenarios = [
      ["10.76 sq ft boxes with 10% waste", "10-76-box-10pct", 10.76, 10],
      ["12.5 sq ft boxes with 10% waste", "12-5-box-10pct", 12.5, 10],
      ["15.36 sq ft boxes with 10% waste", "15-36-box-10pct", 15.36, 10],
      ["16 sq ft boxes with 12% offset waste", "16-box-12pct", 16.0, 12],
      ["17.4 sq ft boxes with 15% diagonal waste", "17-4-box-15pct", 17.4, 15],
      ["10.76 sq ft boxes with 15% diagonal waste", "10-76-box-15pct", 10.76, 15],
      ["15.36 sq ft boxes with 20% herringbone waste", "15-36-box-20pct", 15.36, 20],
      ["8.5 sq ft subway boxes with 12% brick waste", "8-5-subway-12pct", 8.5, 12],
      ["10.76 vs 15.36 sq ft boxes cost comparison", "compare-10-76-vs-15-36", 15.36, 12],
      ["12.5 vs 17.4 sq ft boxes cost comparison", "compare-12-5-vs-17-4", 17.4, 12],
    ];
    for (const area of areas) {
      for (const [label, scSlug, cov, waste] of boxScenarios) {
        const isCompare = scSlug.startsWith("compare-");
        const boxes = Math.ceil((area * (1 + waste / 100)) / cov);
        const slug = isCompare
          ? `tile-box-cost-${area}-sqft-${scSlug}`
          : `how-many-tile-boxes-for-${area}-sqft-${scSlug}`;
        const pk = isCompare
          ? `${area} sq ft tile project ${label}`
          : `how many ${label} for ${area} sq ft`;
        const title = isCompare
          ? fitTitle(`${area} Sq Ft Tile Budget: ${label.replace("cost comparison", "Box Comparison")}`)
          : fitTitle(`How Many Tile Boxes for ${area} Sq Ft (${cov} Sq Ft/Box, ${waste}% Waste)`);
        const metaDescription = isCompare
          ? fitDesc(`Compare two box presentations for a ${area} sq ft tile project (${label}). See exact full-box rounding, leftovers, and lowest total cost.`)
          : fitDesc(`A ${area} sq ft surface with ${waste}% cut waste requires ${boxes} full boxes at ${cov} sq ft/box. See full rounding math, leftover sq ft, and tool checklist.`);
        specs.push({
          cluster: "floor-wall-tile-packs",
          slug,
          primaryKeyword: pk,
          title,
          metaDescription,
          searchIntentSummary: isCompare
            ? `Comparing full-box rounding and total project cost across two carton sizes for ${area} sq ft.`
            : `Calculating exact full boxes (${boxes} cartons) and spare coverage for ${area} sq ft at ${cov} sq ft/box and ${waste}% waste.`,
          amazonProductFocus: `porcelain floor tile box ${cov} sq ft`,
          secondaryKeywords: [`${area} sq ft tile boxes`, `${cov} sq ft per box math`, `${waste}% tile waste calculator`, "tile box rounding"],
        });
      }
    }
  }

  // Cluster 10: tool-comparisons-kits (150)
  // 15 project types x 10 budgeting, rental-vs-buy, and workflow comparison guides = 150
  {
    const projects = [
      ["35 sq ft kitchen subway backsplash", "35-sqft-backsplash"],
      ["50 sq ft guest bathroom floor", "50-sqft-guest-bath"],
      ["85 sq ft master bathroom floor", "85-sqft-master-bath"],
      ["100 sq ft walk-in shower walls", "100-sqft-shower-walls"],
      ["120 sq ft kitchen floor remodel", "120-sqft-kitchen-floor"],
      ["65 sq ft entryway foyer tile", "65-sqft-foyer"],
      ["150 sq ft mudroom and laundry tile", "150-sqft-mudroom"],
      ["220 sq ft basement floor tiling", "220-sqft-basement"],
      ["320 sq ft open living room floor", "320-sqft-living-room"],
      ["450 sq ft whole-home wood-look tile", "450-sqft-whole-home"],
      ["75 sq ft tub surround remodel", "75-sqft-tub-surround"],
      ["40 sq ft fireplace hearth and face", "40-sqft-fireplace"],
      ["180 sq ft sunroom porcelain floor", "180-sqft-sunroom"],
      ["260 sq ft rental unit kitchen and bath", "260-sqft-rental-unit"],
      ["95 sq ft covered patio porcelain floor", "95-sqft-covered-patio"],
    ];
    const workflows = [
      ["buying vs renting a wet tile saw for a", "buy-vs-rent-wet-saw", "Break-even rental-day math versus owning a manual cutter or tabletop saw."],
      ["complete material and tool budget breakdown for a", "full-budget-breakdown", "Itemizing tile boxes, waste allowance, thinset, grout, spacers, and tools."],
      ["how many days DIY installation takes for a", "diy-timeline-guide", "Realistic prep, dry-lay, setting, curing, and grouting schedule."],
      ["when leveling clips pay for themselves on a", "leveling-roi-check", "Evaluating clip consumable cost against lippage rework risk."],
      ["how to store leftover attic-stock tile boxes from a", "attic-stock-storage", "Labeling dye-lot codes, caliber numbers, and dry vertical storage."],
      ["how to verify matching dye-lot codes across cartons for a", "dye-lot-verification", "Inspecting shade and caliber stamps before opening sealed tile boxes."],
      ["how to avoid running one box short mid-job on a", "avoid-short-box", "Buffer rules for stair-stepped deliveries, fragile corners, and offcuts."],
      ["manual cutter vs angle grinder workflow for a", "cutter-vs-grinder", "Pairing dust-free straight snaps with quick grinder L-notches."],
      ["how to return unopened leftover tile boxes after a", "leftover-box-returns", "Retailer restocking windows and how many spare tiles to keep permanently."],
      ["step-by-step tool checklist before starting a", "pre-start-tool-checklist", "Verifying every measuring, cutting, setting, and grouting tool on site."],
    ];
    for (const [proj, projSlug] of projects) {
      for (const [verb, wfSlug, intent] of workflows) {
        const slug = `plan-${wfSlug}-${projSlug}`;
        const pk = `${verb} ${proj}`;
        specs.push({
          cluster: "tool-comparisons-kits",
          slug,
          primaryKeyword: pk,
          title: makeInfoTitle(proj, wfSlug.replace(/-/g, " ")),
          metaDescription: fitDesc(`Complete planning guide: ${pk}. ${intent}`),
          searchIntentSummary: intent,
          amazonProductFocus: `diy tile installation tool kit ${proj.split(" ")[2] || "floor"}`,
          secondaryKeywords: ["tile project budget", "diy tiling checklist", `${wfSlug.replace(/-/g, " ")}`, "tile overage planning"],
        });
      }
    }
  }

  return specs;
}

const infoSpecs = buildInformationalSpecs();

const allRaw = [
  ...TRANSACTIONAL_SPECS.map((s) => ({
    ...s,
    type: "transactional",
    targetWords: "1200-1800",
    minWords: 1100,
    requiresImage: true,
    searchIntentSummary: `Commercial buyer comparison and specification review for ${s.primaryKeyword}.`,
  })),
  ...infoSpecs.map((s) => ({
    ...s,
    type: "informational",
    targetWords: "900-1300",
    minWords: 850,
    requiresImage: false,
    uniqueVisualBrief: null,
  })),
];

// Build deterministic zero-orphan interlinking per cluster
const byCluster = new Map();
for (const item of allRaw) {
  if (!byCluster.has(item.cluster)) byCluster.set(item.cluster, { trans: [], info: [] });
  const bucket = byCluster.get(item.cluster);
  if (item.type === "transactional") bucket.trans.push(item.slug);
  else bucket.info.push(item.slug);
}

const finalPlan = allRaw.map((item, idx) => {
  const bucket = byCluster.get(item.cluster);
  const related = [];

  if (item.type === "transactional") {
    const tPos = bucket.trans.indexOf(item.slug);
    for (let offset = 1; offset <= Math.min(2, bucket.trans.length - 1); offset++) {
      related.push(bucket.trans[(tPos + offset) % bucket.trans.length]);
    }
    const iStart = (tPos * 3) % bucket.info.length;
    related.push(bucket.info[iStart], bucket.info[(iStart + 1) % bucket.info.length]);
  } else {
    const iPos = bucket.info.indexOf(item.slug);
    // Link every informational article to 1-2 transactional pages in its cluster + 2 ring neighbors (guarantees 0 orphans)
    related.push(bucket.trans[iPos % bucket.trans.length]);
    if (bucket.trans.length > 1) {
      related.push(bucket.trans[(iPos + 1) % bucket.trans.length]);
    }
    related.push(bucket.info[(iPos + 1) % bucket.info.length]);
    related.push(bucket.info[(iPos + 2) % bucket.info.length]);
  }

  return {
    id: idx + 1,
    type: item.type,
    cluster: item.cluster,
    slug: item.slug,
    primaryKeyword: item.primaryKeyword,
    secondaryKeywords: item.secondaryKeywords,
    searchIntentSummary: item.searchIntentSummary,
    title: item.title,
    metaDescription: item.metaDescription,
    relatedClusterSlugs: [...new Set(related)].filter((s) => s !== item.slug),
    amazonProductFocus: item.amazonProductFocus,
    targetWords: item.targetWords,
    minWords: item.minWords,
    requiresImage: item.requiresImage,
    uniqueVisualBrief: item.uniqueVisualBrief || null,
    status: "pending",
  };
});

// Preserve already-completed statuses if re-run
if (fs.existsSync(OUT_PATH)) {
  try {
    const prev = JSON.parse(fs.readFileSync(OUT_PATH, "utf8"));
    const prevStatus = new Map(prev.map((p) => [p.slug, p.status]));
    for (const item of finalPlan) {
      if (prevStatus.get(item.slug) === "completed") {
        item.status = "completed";
      }
    }
  } catch {
    // fresh write
  }
}

const lines = [
  "[",
  ...finalPlan.map((it, i) => `  ${JSON.stringify(it)}${i < finalPlan.length - 1 ? "," : ""}`),
  "]",
];
fs.writeFileSync(OUT_PATH, lines.join("\n") + "\n", "utf8");

const transCount = finalPlan.filter((x) => x.type === "transactional").length;
const infoCount = finalPlan.filter((x) => x.type === "informational").length;
console.log(`Built data/seo-plan.json: ${finalPlan.length} total (${transCount} transactional, ${infoCount} informational).`);
