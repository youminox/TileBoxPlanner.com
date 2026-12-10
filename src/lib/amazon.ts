export const AMAZON_TAG_US = "tileboxplanner-20";
export const AMAZON_TAG_ES = "tileboxplanner-21";

export type AmazonStoreRegion = "US" | "ES";

export interface AmazonProductRecommendation {
  id: string;
  badge: string;
  title: string;
  subtitle: string;
  features: string[];
  cluster: string;
  asinUS?: string;
  asinES?: string;
  queryUS: string;
  queryES: string;
  ctaLabel: string;
}

/**
 * Generates an official Amazon Affiliate link with automatic geolocation store support:
 * - USA & International (US): amazon.com with tag=tileboxplanner-20
 * - Spain & Europe (ES): amazon.es with tag=tileboxplanner-21
 */
export function buildAmazonUrl(
  product: Pick<AmazonProductRecommendation, "queryUS" | "queryES" | "asinUS" | "asinES">,
  region: AmazonStoreRegion
): string {
  if (region === "ES") {
    if (product.asinES) {
      return `https://www.amazon.es/dp/${product.asinES}?tag=${AMAZON_TAG_ES}`;
    }
    return `https://www.amazon.es/s?k=${encodeURIComponent(product.queryES)}&tag=${AMAZON_TAG_ES}`;
  }
  if (product.asinUS) {
    return `https://www.amazon.com/dp/${product.asinUS}?tag=${AMAZON_TAG_US}`;
  }
  return `https://www.amazon.com/s?k=${encodeURIComponent(product.queryUS)}&tag=${AMAZON_TAG_US}`;
}

export function buildAmazonSearchUrl(
  queryUS: string,
  region: AmazonStoreRegion,
  queryES?: string
): string {
  if (region === "ES") {
    return `https://www.amazon.es/s?k=${encodeURIComponent(queryES || queryUS)}&tag=${AMAZON_TAG_ES}`;
  }
  return `https://www.amazon.com/s?k=${encodeURIComponent(queryUS)}&tag=${AMAZON_TAG_US}`;
}

export function detectUserAmazonRegion(): AmazonStoreRegion {
  if (typeof window === "undefined") return "US";
  try {
    const tz = Intl.DateTimeFormat().resolvedOptions().timeZone || "";
    const lang = (navigator.language || "").toLowerCase();
    if (
      tz === "Europe/Madrid" ||
      tz === "Atlantic/Canary" ||
      tz === "Europe/Ceuta" ||
      lang === "es-es" ||
      tz.startsWith("Europe/")
    ) {
      return "ES";
    }
    return "US";
  } catch {
    return "US";
  }
}

export const CLUSTER_AMAZON_PRODUCTS: Record<string, AmazonProductRecommendation> = {
  "manual-tile-cutters": {
    id: "amz-manual-cutter",
    badge: "Top Pick · Manual Cutter",
    title: "24–48\" Heavy-Duty Manual Porcelain Tile Cutter",
    subtitle: "Dual-rail or single-rail tungsten-carbide scoring wheel with magnetic breaker foot",
    features: [
      "Clean straight & diagonal snaps on dense porcelain up to 15 mm thick",
      "Zero water mess or indoor dust — ideal for apartment and bath remodels",
      "Laser-line guide and side outrigger arms for 12×24 and 24×48 slabs",
    ],
    cluster: "manual-tile-cutters",
    queryUS: "heavy duty manual porcelain tile cutter 24 inch 48 inch",
    queryES: "cortadora manual azulejos porcelanato profesional",
    ctaLabel: "Check Price on Amazon",
  },
  "wet-tile-saws-blades": {
    id: "amz-wet-saw",
    badge: "Top Pick · Wet Tile Saw",
    title: "7\" & 10\" Sliding-Table Wet Tile Saw with Diamond Blade",
    subtitle: "Continuous-rim wet diamond saw for L-cuts, miter bevels, and thick natural stone",
    features: [
      "Recirculating water tray suppresses silica dust and cools glazed edges",
      "Sliding rip table handles 24-inch porcelain plunges and 45-degree bevels",
      "Direct-drive motor rated for continuous porcelain, travertine, and glass cuts",
    ],
    cluster: "wet-tile-saws-blades",
    queryUS: "wet tile saw sliding table diamond blade porcelain",
    queryES: "cortadora de azulejos electrica agua disco diamante",
    ctaLabel: "Check Price on Amazon",
  },
  "tile-leveling-systems": {
    id: "amz-leveling-system",
    badge: "Top Pick · Leveling Kit",
    title: "Tile Leveling System Kit (1/16\" or 1/8\" Clips + Wedges + Pliers)",
    subtitle: "Eliminates lippage on large-format porcelain floors and shower walls",
    features: [
      "300–500 disposable spacer clips with reusable locking wedges & pliers",
      "Pulls adjacent tiles flush within ANSI A108.02 1/32-inch lippage tolerance",
      "Clean break-off below the grout joint with a rubber mallet after curing",
    ],
    cluster: "tile-leveling-systems",
    queryUS: "tile leveling system kit 1/8 clips wedges pliers",
    queryES: "sistema nivelacion azulejos cuñas calzos alicates",
    ctaLabel: "Check Price on Amazon",
  },
  "tile-spacers-alignment": {
    id: "amz-spacers",
    badge: "Top Pick · Spacers & Shims",
    title: "Hard-Plastic Tile Spacers & Horseshoe Wall Shims Pack",
    subtitle: "Color-coded 1/16\", 1/8\", and 3/16\" spacers that never compress under heavy wall tile",
    features: [
      "Non-compressible solid polypropylene holds uniform grout lines on vertical walls",
      "U-shaped horseshoe shims slide out cleanly without digging into wet thinset",
      "Includes 500–1,000 pieces to cover full bathrooms, kitchens, and hallways",
    ],
    cluster: "tile-spacers-alignment",
    queryUS: "horseshoe tile spacers shims 1/8 1/16 assortment",
    queryES: "crucetas separadores azulejos herradura 2mm 3mm",
    ctaLabel: "Check Price on Amazon",
  },
  "trowels-floats-grouting": {
    id: "amz-trowel-float",
    badge: "Top Pick · Trowel & Float",
    title: "Stainless Steel Notched Trowel & Gum-Rubber Grout Float Set",
    subtitle: "1/4\"×3/8\" and 1/2\"×1/2\" square-notch trowels for 80–95% thinset transfer",
    features: [
      "Tempered stainless blade resists rust and holds crisp notch geometry",
      "Ergonomic soft-grip handle reduces wrist fatigue on full-floor spreads",
      "Beveled gum-rubber grout float packs sanded and unsanded grout without scratching",
    ],
    cluster: "trowels-floats-grouting",
    queryUS: "stainless steel notched tile trowel 1/2 x 1/2 grout float",
    queryES: "llana dentada acero inoxidable alicatado llana goma",
    ctaLabel: "Check Price on Amazon",
  },
  "hole-saws-nippers-trim": {
    id: "amz-hole-saws",
    badge: "Top Pick · Drilling & Trim",
    title: "Vacuum-Brazed Diamond Tile Hole Saw Kit & Compound Nippers",
    subtitle: "Chip-free plumbing cutouts for shower valves, toilet bolts, and pipe flanges",
    features: [
      "Dry-or-wet diamond grit bores through Grade-5 porcelain without cracking",
      "Common plumbing diameters from 1/4\" anchor holes up to 2-1/2\" shower valves",
      "Carbide-wheel nippers trim curved mosaic and outlet notch edges cleanly",
    ],
    cluster: "hole-saws-nippers-trim",
    queryUS: "diamond tile hole saw kit porcelain ceramic drill bits",
    queryES: "coronas diamante brocas porcelanato gres azulejos",
    ctaLabel: "Check Price on Amazon",
  },
  "waterproofing-underlayment": {
    id: "amz-underlayment",
    badge: "Top Pick · Underlayment",
    title: "Uncoupling Crack-Isolation Membrane & Shower Waterproofing Kit",
    subtitle: "Protects tile floors from subfloor movement and keeps wet zones watertight",
    features: [
      "Decouples porcelain tile from plywood shrinkage and concrete hairline cracks",
      "Grid cavities lock thinset mortar securely while keeping floor build-up slim",
      "Waterproof seam banding seals shower corners, niches, and drain flanges",
    ],
    cluster: "waterproofing-underlayment",
    queryUS: "tile uncoupling membrane roll waterproofing shower kit",
    queryES: "lamina desacoplamiento impermeabilizante suelo ducha",
    ctaLabel: "Check Price on Amazon",
  },
  "measuring-laser-layout": {
    id: "amz-laser-layout",
    badge: "Top Pick · Measuring & Laser",
    title: "Digital Laser Distance Meter & Self-Leveling Cross-Line Tile Laser",
    subtitle: "Accurate room sq ft measurements and dead-square 90° layout reference lines",
    features: [
      "Measures length, width, and net area instantly to +/- 1/16 inch accuracy",
      "Green cross-line floor laser exposes out-of-square walls before dry-laying",
      "Eliminates tape-sag errors when pricing full tile boxes and cut waste",
    ],
    cluster: "measuring-laser-layout",
    queryUS: "laser distance measure cross line floor tile laser level",
    queryES: "medidor laser distancia nivel laser lineas cruzadas",
    ctaLabel: "Check Price on Amazon",
  },
  "floor-wall-tile-packs": {
    id: "amz-tile-packs",
    badge: "Top Pick · Boxed Tile Packs",
    title: "Porcelain, Subway Ceramic & Peel-and-Stick Tile Box Packs",
    subtitle: "Compare sq ft coverage per carton and order matching dye-lot boxes together",
    features: [
      "Clearly labeled box coverage (sq ft & pieces/carton) for exact box math",
      "Available in matte porcelain, glossy subway wall tile, and mesh mosaics",
      "Order 10%–20% overage in one shipment so every carton shares one shade code",
    ],
    cluster: "floor-wall-tile-packs",
    queryUS: "porcelain ceramic floor wall tile box pack sq ft",
    queryES: "caja azulejos porcelanico ceramica pared suelo m2",
    ctaLabel: "Check Price on Amazon",
  },
  "tool-comparisons-kits": {
    id: "amz-tile-kit",
    badge: "Top Pick · Complete Kit",
    title: "Complete DIY Tile Installation Tool Kit (Cutter, Trowel, Float & Levelers)",
    subtitle: "All-in-one bathroom floor and kitchen backsplash installation bundle",
    features: [
      "Bundles notched trowel, rubber grout float, grout sponge, and spacer clips",
      "Saves 20%–35% compared to purchasing individual installation tools separately",
      "Ready for weekend subway backsplash, laundry floor, and entryway projects",
    ],
    cluster: "tool-comparisons-kits",
    queryUS: "complete tile installation tool kit trowel float spacers",
    queryES: "kit completo herramientas instalacion azulejos alicatado",
    ctaLabel: "Check Price on Amazon",
  },
};

export function getClusterAmazonProduct(clusterId: string): AmazonProductRecommendation {
  return CLUSTER_AMAZON_PRODUCTS[clusterId] || CLUSTER_AMAZON_PRODUCTS["manual-tile-cutters"];
}
