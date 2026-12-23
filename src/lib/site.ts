export const SITE_NAME = "TileBoxPlanner";
export const SITE_DOMAIN = "TileBoxPlanner.com";
export const SITE_URL = "https://tileboxplanner.com";
export const SITE_TAGLINE = "Tile Box Calculator, Cut-Waste Margin & 2-Product Cost Comparison";
export const ADSENSE_CLIENT = "ca-pub-1070738569472471";

export const LEGAL_OWNER = {
  name: "CARLOS EDEN LINGAN BORJA",
  location: "Lima, Peru",
  email: "info@charlielingan.com",
};

export interface ClusterDef {
  id: string;
  name: string;
  shortName: string;
  description: string;
  transactionalTarget: number;
  informationalTarget: number;
}

export const CLUSTERS: ClusterDef[] = [
  {
    id: "manual-tile-cutters",
    name: "Manual Score-and-Snap Tile Cutters",
    shortName: "Manual Cutters",
    description:
      "Heavy-duty manual rail cutters for porcelain, ceramic, and large-format slabs—plus scoring pressure guides and snap-cut math.",
    transactionalTarget: 7,
    informationalTarget: 150,
  },
  {
    id: "wet-tile-saws-blades",
    name: "Electric Wet Tile Saws & Diamond Blades",
    shortName: "Wet Saws & Blades",
    description:
      "Sliding-table, bridge, and tabletop wet tile saws paired with continuous-rim diamond blades for chip-free porcelain and stone cuts.",
    transactionalTarget: 7,
    informationalTarget: 150,
  },
  {
    id: "tile-leveling-systems",
    name: "Tile Leveling Systems: Clips, Wedges & Spin Caps",
    shortName: "Leveling Systems",
    description:
      "Lippage-free leveling clip kits, reusable spin caps, pliers, and clip-count estimation tables for 12x24 and 24x48 tile floors.",
    transactionalTarget: 6,
    informationalTarget: 150,
  },
  {
    id: "tile-spacers-alignment",
    name: "Tile Spacers, Shims & Alignment Tools",
    shortName: "Spacers & Alignment",
    description:
      "Hard and flexible spacers (1/16, 1/8, 3/16 in), horseshoe wall shims, T-spacers, and grout-joint width impact on box coverage.",
    transactionalTarget: 5,
    informationalTarget: 150,
  },
  {
    id: "trowels-floats-grouting",
    name: "Notched Trowels, Grout Floats & Mixing Tools",
    shortName: "Trowels & Grouting",
    description:
      "Square, U-notch, and Euro-notch stainless trowels, gum-rubber grout floats, mortar paddles, and thinset bag coverage calculators.",
    transactionalTarget: 5,
    informationalTarget: 150,
  },
  {
    id: "hole-saws-nippers-trim",
    name: "Diamond Hole Saws, Nippers, Grinders & Edge Trim",
    shortName: "Hole Saws & Trim",
    description:
      "Vacuum-brazed diamond core bits, compound tile nippers, 45-degree miter chamfer guides, and aluminum L-angle/bullnose trim profiles.",
    transactionalTarget: 5,
    informationalTarget: 150,
  },
  {
    id: "waterproofing-underlayment",
    name: "Uncoupling Membranes, Backer Boards & Waterproofing",
    shortName: "Underlayment & Prep",
    description:
      "Crack-isolation uncoupling mats, liquid-applied shower membranes, seam banding, and subfloor flatness preparation guides.",
    transactionalTarget: 4,
    informationalTarget: 150,
  },
  {
    id: "measuring-laser-layout",
    name: "Laser Distance Measurers, Angle Finders & Layout Tools",
    shortName: "Measuring & Layout",
    description:
      "Laser tape measurers, 360-degree cross-line floor lasers, digital bevel gauges, and step-by-step irregular room measurement math.",
    transactionalTarget: 4,
    informationalTarget: 150,
  },
  {
    id: "floor-wall-tile-packs",
    name: "Floor & Wall Tile Box Packs by Format & Coverage",
    shortName: "Tile Box Packs",
    description:
      "Boxed porcelain, ceramic subway, mosaic sheet, and interlocking tile packs compared by true full-box rounding and overage cost.",
    transactionalTarget: 4,
    informationalTarget: 150,
  },
  {
    id: "tool-comparisons-kits",
    name: "Head-to-Head Tool Comparisons & Complete Tile Kits",
    shortName: "X vs Y & Kits",
    description:
      "Side-by-side comparisons (manual cutter vs wet saw, clip wedges vs spin caps) and complete DIY bathroom and kitchen tiling kits.",
    transactionalTarget: 3,
    informationalTarget: 150,
  },
];

export const INFO_PER_HUB_PAGE = 25;

export function getClusterById(id: string): ClusterDef | undefined {
  return CLUSTERS.find((c) => c.id === id);
}
