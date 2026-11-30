export interface ServiceMode {
  id: "repair" | "replace" | "insurance";
  label: string;
  eyebrow: string;
  headline: string;
  summary: string;
  bullets: string[];
  fieldNote: string;
  docTitle: string;
  docId: string;
  lineItems: { item: string; detail: string; figure: string }[];
  totalLabel: string;
  totalFigure: string;
  imageSrc: string;
  imageAlt: string;
  stampText: string;
}

export interface ProcessStep {
  step: number;
  tag: string;
  title: string;
  myth: string;
  truth: string;
  detail: string;
}

export interface ProjectCase {
  id: string;
  category: string;
  location: string;
  title: string;
  description: string;
  specs: string[];
  priceTag: string;
  imageSrc: string;
  imageAlt: string;
}

export interface FieldPhoto {
  id: string;
  title: string;
  location: string;
  tag: string;
  imageSrc: string;
  imageAlt: string;
}

export interface ReviewItem {
  id: string;
  author: string;
  source: "Facebook Recommend" | "Google 5-Star" | "Community Client";
  category: "repair" | "insurance" | "replacement";
  date: string;
  location: string;
  quote: string;
  highlight: string;
}

export const BUSINESS = {
  name: "Valor Roofing LLC",
  shortName: "Valor Roofing",
  slogan: "Built with Honor.",
  motto: "Repair when possible. Replace when necessary.",
  intro: "Serving North East & Central Arkansas",
  phoneDisplay: "(870) 316-8800",
  phoneHref: "tel:+18703168800",
  facebookUrl:
    "https://www.facebook.com/profile.php?id=61577900033970",
  messengerUrl:
    "https://www.facebook.com/messages/t/61577900033970/",
  ratingText: "100% Recommend (9 Reviews)",
  followersText: "529+ Local Followers",
  leadContact: "Nik (Nicholas)",
  cities: ["Paragould, AR", "Jonesboro, AR", "Northeast Arkansas", "Central Arkansas"],
};

export const PROCESS_STEPS: ProcessStep[] = [
  {
    step: 1,
    tag: "01 — Honest Field Check",
    title: "We climb up and inspect everything first.",
    myth: "Sell a $14,000 tear-off from the driveway",
    truth: "Full exterior photo report—with pipe boots and exposed nails sealed on the spot.",
    detail:
      "Every inspection includes documented photos of decking, flashing, valleys, and penetrations so you see exactly what we see, with zero obligation.",
  },
  {
    step: 2,
    tag: "02 — Repair-First Honesty",
    title: "Repair when possible. Never upsell.",
    myth: "Claim every leak requires a brand-new roof",
    truth: "Practical repairs—like our real $480 decking & shingle fix—when your roof still has years left.",
    detail:
      "Missing shingles, loose siding, animal entry holes, pipe boots, or soft decking sections don't always require a full replacement. We fix what's needed.",
  },
  {
    step: 3,
    tag: "03 — Storm Advocacy & 1-Day Builds",
    title: "Replace when necessary—built to stay dry.",
    myth: "Leave homeowners fighting adjusters alone",
    truth: "We meet your adjuster, document storm damage, and finish most replacements in a single day.",
    detail:
      "From IKO Cambridge architectural shingles to standing-seam metal and flat commercial membranes, we schedule around weather and leave your yard spotless.",
  },
];

export const SERVICE_MODES: ServiceMode[] = [
  {
    id: "repair",
    label: "Repair",
    eyebrow: "Targeted Craftsmanship",
    headline: "Practical repairs that actually stop the leak.",
    summary:
      "Not every roof needs a replacement. Sometimes you just need a contractor willing to replace rotted decking, match missing shingles, seal pipe boots, and keep your home dry.",
    bullets: [
      "Rotted roof decking, rafters & framing repairs",
      "Missing shingles, valley & chimney flashing fixes",
      "Pipe boot replacements & exposed nail sealing",
      "High-wall siding & wildlife entry repairs",
    ],
    fieldNote:
      "Community promise: Ask about our complimentary small-repair drives (under $1,000) when helping neighbors stay dry through winter.",
    docTitle: "Completed Field Repair",
    docId: "CASE #VR-0480",
    lineItems: [
      { item: "Exterior Inspection & Photo Report", detail: "Full roof & flashing check", figure: "$0.00" },
      { item: "Damaged Decking & Shingle Repair", detail: "Actual completed project scope", figure: "$480.00" },
      { item: "Pipe Boots & Exposed Nails", detail: "Sealed & weatherproofed", figure: "Included" },
    ],
    totalLabel: "Example Completed Repair",
    totalFigure: "$480.00*",
    imageSrc: "/images/fb-valley-repair.jpg",
    imageAlt: "Valor Roofing technician sealing valley and flashing between shingle and low-slope roof",
    stampText: "REPAIRED",
  },
  {
    id: "replace",
    label: "Replace",
    eyebrow: "Shingle, Metal & Flat Systems",
    headline: "Architectural roofs built for Arkansas weather.",
    summary:
      "When a roof has reached the end of its life, we install durable IKO Cambridge architectural shingles, standing-seam or ribbed metal, and clean flat-roof systems—often completed in a single day.",
    bullets: [
      "IKO Cambridge architectural asphalt shingle systems",
      "Charcoal & burgundy standing-seam / ribbed metal roofs",
      "Porches, new additions, shops, barns & outbuildings",
      "Cold-weather hand-sealing & weather-safe scheduling",
    ],
    fieldNote:
      "Zero exposed tear-offs on rainy forecast days—we plan every build week around Arkansas weather windows so your attic stays dry.",
    docTitle: "Full System Build Spec",
    docId: "SPEC #VR-1DAY",
    lineItems: [
      { item: "Tear-Off & Decking Audit", detail: "Rotted wood replaced cleanly", figure: "Verified" },
      { item: "IKO Cambridge / Metal System", detail: "Ridge vents & starter strips", figure: "Turnkey" },
      { item: "Full Magnet Sweep & Cleanup", detail: "Typical turnaround: 1 day", figure: "Included" },
    ],
    totalLabel: "Inspection & Quote",
    totalFigure: "$0.00",
    imageSrc: "/images/fb-iko-black.jpg",
    imageAlt: "Completed IKO Dual Black architectural shingle roof with matte-black turbine vents",
    stampText: "1-DAY BUILD",
  },
  {
    id: "insurance",
    label: "Insurance",
    eyebrow: "Storm & Hail Advocacy",
    headline: "We meet your adjuster and handle the proof.",
    summary:
      "Hail and wind claims shouldn't turn into a second job for your family. Nik documents every chalked hit, provides water-test evidence, tarps urgent leaks, and walks the roof with your adjuster.",
    bullets: [
      "Chalk-marked hail & wind damage photo documentation",
      "Emergency leak tarping while awaiting carrier approval",
      "On-roof adjuster walkthroughs in NEA & Central AR",
      "Honest local storm tracking—no fake hail fearmongering",
    ],
    fieldNote:
      "We never market Central or Southern Arkansas hailstorms as a North East Arkansas event. Just honest inspections where storms actually hit.",
    docTitle: "Adjuster Field Packet",
    docId: "CLAIM #VR-NEA",
    lineItems: [
      { item: "Chalk Hail & Slope Mapping", detail: "All elevations photographed", figure: "$0.00" },
      { item: "Temporary Storm Leak Tarping", detail: "Interior protected pre-build", figure: "Priority" },
      { item: "On-Site Adjuster Walkthrough", detail: "Direct scope verification", figure: "Included" },
    ],
    totalLabel: "Out-of-Pocket Check",
    totalFigure: "$0.00",
    imageSrc: "/images/fb-brick-shingle.jpg",
    imageAlt: "Completed dark charcoal architectural shingle roof on a multi-gable brick home",
    stampText: "APPROVED",
  },
];

export const PROJECT_CASES: ProjectCase[] = [
  {
    id: "case-shingle",
    category: "Full Replacement",
    location: "Jonesboro & Paragould, AR",
    title: "IKO Cambridge Architectural Shingle Builds",
    description:
      "Full tear-offs, rotted decking replacement, clean ridge ventilation, and cold-weather hand-sealing discipline—most residential roofs completed in a single day.",
    specs: ["IKO Cambridge Shingles", "Ridge & Turbine Venting", "1-Day Clean Turnaround"],
    priceTag: "Free Quote",
    imageSrc: "/images/fb-brick-shingle.jpg",
    imageAlt: "Completed dark charcoal architectural shingle roof on an Arkansas brick home",
  },
  {
    id: "case-metal",
    category: "Metal & Additions",
    location: "Northeast & Central AR",
    title: "Standing Seam, Ribbed Metal & Commercial Flat",
    description:
      "Charcoal and burgundy metal roofs for homes, shops, barns, and new additions—plus commercial storefront mansards and flat membrane roofs around HVAC curbs.",
    specs: ["Standing Seam & Ribbed", "Porches & Outbuildings", "Flat Membrane Systems"],
    priceTag: "Custom Spec",
    imageSrc: "/images/fb-metal-roof.jpg",
    imageAlt: "Completed matte-black charcoal ribbed metal roof with sealed pipe boot flashing",
  },
  {
    id: "case-repair",
    category: "Repair-First Honor",
    location: "Paragould, AR",
    title: "Targeted $480-Class Decking & Leak Repairs",
    description:
      "Replacing compromised decking, matching missing shingles, sealing pipe boots, fixing siding, and hosting complimentary small-repair drives so neighbors stay dry.",
    specs: ["Decking & Shingle Patch", "Pipe Boots & Flashing", "No-Upsell Guarantee"],
    priceTag: "$480 Example*",
    imageSrc: "/images/fb-decking-paragould.jpg",
    imageAlt: "Valor Roofing crew fitting new OSB roof decking over exposed rafters in Paragould, AR",
  },
];

export const FIELD_GALLERY: FieldPhoto[] = [
  {
    id: "fb-1",
    title: "Dark Charcoal Shingle Build",
    location: "Northeast Arkansas",
    tag: "Residential",
    imageSrc: "/images/fb-brick-shingle.jpg",
    imageAlt: "Completed residential dark charcoal architectural shingle roof on multi-gable brick home",
  },
  {
    id: "fb-2",
    title: "Charcoal Ribbed Metal Roof",
    location: "Northeast Arkansas",
    tag: "Metal System",
    imageSrc: "/images/fb-metal-roof.jpg",
    imageAlt: "Finished matte-black ribbed metal roof with crisp ridge cap and pipe boot flashing",
  },
  {
    id: "fb-3",
    title: "IKO Dual Black & Turbine Vents",
    location: "NEA Build",
    tag: "IKO Shingles",
    imageSrc: "/images/fb-iko-black.jpg",
    imageAlt: "IKO Dual Black architectural shingle roof with matte-black turbine vents and chimney flashing",
  },
  {
    id: "fb-4",
    title: "Downtown Storefront Mansard",
    location: "Piggott, AR",
    tag: "Commercial",
    imageSrc: "/images/fb-commercial-piggott.jpg",
    imageAlt: "Freshly installed matte-black architectural shingle mansard roof on a commercial storefront in Piggott, AR",
  },
  {
    id: "fb-5",
    title: "Structural Decking Replacement",
    location: "Paragould, AR",
    tag: "Carpentry & Repair",
    imageSrc: "/images/fb-decking-paragould.jpg",
    imageAlt: "Crew member cutting and fitting new OSB plywood roof decking over rafters in Paragould, AR",
  },
  {
    id: "fb-6",
    title: "Valley & Low-Slope Tie-In",
    location: "Northeast Arkansas",
    tag: "Leak Sealing",
    imageSrc: "/images/fb-valley-repair.jpg",
    imageAlt: "Crew technician sealing roof valley and flashing between architectural shingles and low-slope roof",
  },
];

export const REVIEWS: ReviewItem[] = [
  {
    id: "rev-karla",
    author: "Karla Wilson-Zimmerman",
    source: "Facebook Recommend",
    category: "insurance",
    date: "Oct 2",
    location: "Northeast AR",
    highlight: "Handled the entire insurance process",
    quote:
      "Nik replaced our roof and managed the whole insurance company process flawlessly—meeting the adjuster, documenting storm damage, keeping leaks covered while waiting on approval, and leaving our yard spotless.",
  },
  {
    id: "rev-fernando",
    author: "Fernando Garcia",
    source: "Facebook Recommend",
    category: "repair",
    date: "Aug 29",
    location: "Northeast AR",
    highlight: "Didn't try to upsell a whole new roof",
    quote:
      "Next-day assessment for a storm leak. They didn't try to upsell me on a whole new roof like some other companies. Instead, they patched the damaged area and checked the rest of the roof for free. Honest, responsive, and professional.",
  },
  {
    id: "rev-matthew",
    author: "Matthew C.",
    source: "Google 5-Star",
    category: "replacement",
    date: "Nov 20",
    location: "Jonesboro, AR",
    highlight: "Finished in a day",
    quote:
      "Replaced my whole roof, fixed other stuff that got damaged, and was finished in a day. If you need a roof in Jonesboro I'd say it's worth calling Nick at Valor before anybody else.",
  },
  {
    id: "rev-velina",
    author: "Velina Crouch",
    source: "Community Client",
    category: "repair",
    date: "Nov 26",
    location: "Paragould, AR",
    highlight: "NO LEAKS AT ALL!!!!",
    quote:
      "This company is for real and I will forever be grateful. Happy Thanksgiving to you and yours—NO LEAKS AT ALL!!!!",
  },
  {
    id: "rev-mikaila",
    author: "Mikaila Wingfield",
    source: "Facebook Recommend",
    category: "repair",
    date: "Jun 22",
    location: "Northeast AR",
    highlight: "Outstanding customer service",
    quote:
      "Had a roof hole where animals were getting in. Nicholas reached out, came within a few days, and fixed it quickly. Outstanding customer service.",
  },
  {
    id: "rev-kelli",
    author: "Kelli Jett",
    source: "Facebook Recommend",
    category: "repair",
    date: "Apr 30",
    location: "Northeast AR",
    highlight: "Very affordable, next-day fix",
    quote:
      "Loose siding at the top of my house—Nicholas came the very next day and fixed it good as new. Didn't even charge me an arm and a leg.",
  },
  {
    id: "rev-brandon",
    author: "Brandon Gramling",
    source: "Facebook Recommend",
    category: "replacement",
    date: "Recent",
    location: "Northeast AR",
    highlight: "10/10 recommend",
    quote:
      "Very professional and courteous. Installed the roofing on a new addition—10/10 recommend.",
  },
  {
    id: "rev-hayden",
    author: "Hayden Wren",
    source: "Facebook Recommend",
    category: "replacement",
    date: "Nov 21",
    location: "Northeast AR",
    highlight: "Great price & quality",
    quote:
      "Post-storm estimate and new roof installed within a couple weeks. Great price and I have had no complaints with the quality.",
  },
  {
    id: "rev-terry",
    author: "Terry Clifford",
    source: "Facebook Recommend",
    category: "insurance",
    date: "Oct 27",
    location: "Northeast AR",
    highlight: "Quick and painless",
    quote:
      "Quick and painless process—helped greatly with the insurance process from start to finish.",
  },
];
