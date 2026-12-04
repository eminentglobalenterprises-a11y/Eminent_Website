// All site copy and data. Adding a venture, founder or expertise row means adding one entry here.

export type Icon = "shoe" | "screen" | "bottle" | "ring" | "plus";
export type Group = "all" | "retail" | "svc" | "brand";

export type Venture = {
  id: string;
  name: string;
  category: string;
  locations?: string;
  icon: Icon;
  group: Group;
  year: number;
};

export const VENTURES: Venture[] = [
  { id: "happenstance", name: "Happenstance Outlets", category: "Franchisee outlets of Happenstance footwear", locations: "Kochi · Calicut. Soon: Kottayam, Trivandrum, Triprayar Y Mall", icon: "shoe", group: "retail", year: 2026 },
  { id: "studio", name: "Eminent Business Studio", category: "Marketing agency", icon: "screen", group: "svc", year: 2026 },
  { id: "perfume", name: "Perfume trade", category: "Import & distribution of Middle Eastern perfume brands", locations: "In the pipeline, launching soon", icon: "bottle", group: "brand", year: 2026 },
  { id: "eufora", name: "Eufora Silver", category: "Premium silver jewellery", locations: "Launching soon", icon: "ring", group: "brand", year: 2026 },
];

export const PIPELINE = { name: "In the pipeline", category: "More ventures coming", icon: "plus" as Icon };

export const GROUPS: [Group, string][] = [
  ["all", "All"],
  ["retail", "Retail & franchise"],
  ["svc", "Services"],
  ["brand", "Brands & trade"],
];

const SOON = "Coming soon";

export type Block =
  | { title: [string, string]; kind: "list"; items: [string, string][]; note?: string }
  | { title: [string, string]; kind: "places"; items: [string, string][]; note?: string }
  | { title: [string, string]; kind: "stats"; items: [string, string][]; note?: string }
  | { title: [string, string]; kind: "steps"; items: [string, string][]; note?: string }
  | { title: [string, string]; kind: "photos"; count: number; note?: string }
  | { title: [string, string]; kind: "cases"; items: { client: string; type: string; rows: [string, string][] }[]; note?: string }
  | { title: [string, string]; kind: "charts"; items: { heading: string; sub: string; max: number; bars: [string, number, string][] }[]; note?: string };

export type VentureDetail = { about: string; facts: [string, string][]; blocks: Block[] };

export const DETAILS: Record<string, VentureDetail> = {
  happenstance: {
    about: "Happenstance is a comfort footwear brand from Kerala. Eminent owns and runs franchisee outlets of the brand across the state.",
    facts: [["Brand", "Happenstance footwear"], ["Open", "Kochi, Calicut"], ["Coming soon", "Kottayam, Trivandrum, Triprayar Y Mall"], ["Started", "2026"]],
    blocks: [
      { title: ["The", "brand"], kind: "list", items: [["Comfort footwear", "Sandals, casual shoes, formal shoes and kids' footwear."], ["Made in Kerala", "By Happenstance Global, Thalassery. Launched in 2019."], ["Built for comfort", "In-house materials such as Knitfit, Fluffium and Shocksorb."]], note: "Brand details from happenstance.com." },
      { title: ["Our", "outlets"], kind: "places", items: [["Kochi", "Open"], ["Calicut", "Open"], ["Kottayam", SOON], ["Trivandrum", SOON], ["Triprayar Y Mall", SOON]] },
      { title: ["The", "numbers"], kind: "stats", items: [["2", "outlets open"], ["3", "opening soon"], ["5", "outlets in Kerala"], ["2026", "first outlet"]] },
      { title: ["Milestones", ""], kind: "steps", items: [["2026", "Kochi outlet opens"], ["2026", "Calicut outlet opens"], [SOON, "Kottayam, Trivandrum and Triprayar Y Mall"]] },
    ],
  },
  studio: {
    about: "Eminent Business Studio is the group's marketing agency. We grow brands with performance marketing, SEO, social media, websites, content and influencers.",
    facts: [["Venture", "Marketing agency"], ["Clients", "ScentYes, Happenstance outlets"], ["Best result", "3x+ sales in 6 months"], ["Started", "2026"]],
    blocks: [
      { title: ["What we", "do"], kind: "list", items: [["Performance marketing", "Google Ads and Meta Ads, tracked to sales."], ["SEO", "Getting found on search."], ["Social media handling", "Running brand pages day to day."], ["Website development", "Building and optimising websites."], ["Content creation", "Photo, video and social content."], ["Influencer marketing", "Campaigns with creators."]] },
      { title: ["Our", "clients"], kind: "list", items: [["ScentYes", "Our first client. A Middle Eastern perfume store in Kochi, selling across India. We built their website and run all their marketing. scentyes.com"], ["Happenstance outlets", "The group's own Happenstance footwear stores in Kerala."]] },
      { title: ["Results", "achieved"], kind: "stats", items: [["3x+", "ScentYes sales growth"], ["6", "months to get there"], ["~20", "return on ad spend (ROAS)"], ["2", "clients"]], note: "ROAS: sales earned for every rupee spent on ads." },
      {
        title: ["ScentYes", "growth"], kind: "charts",
        items: [
          { heading: "Sales in 6 months", sub: "Indexed: sales before we started = 1x", max: 3, bars: [["Before", 1, "1x"], ["After 6 months", 3, "3x+"]] },
          { heading: "Return on ad spend", sub: "Sales earned for every ₹1 of ads", max: 20, bars: [["Ad spend", 1, "₹1"], ["Sales", 20, "~₹20"]] },
        ],
        note: "Built from the two figures we have. Send monthly sales and the chart can show the full curve.",
      },
      {
        title: ["Case", "studies"], kind: "cases",
        items: [
          { client: "ScentYes", type: "Online perfume store", rows: [["The client", "A Kochi store selling Middle Eastern perfumes across India."], ["What we did", "Everything: website development and optimisation, performance marketing (Google and Meta ads), SEO, social media handling, content creation and influencer marketing."], ["Result", "Sales up 3x+ within 6 months, at a ROAS of about 20."]] },
          { client: "Happenstance outlets", type: "Footwear franchise stores", rows: [["The client", "The group's Happenstance footwear outlets in Kerala."], ["What we did", "Content creation, performance marketing and influencer marketing."], ["Goal", "Making the stores known in their markets."]] },
        ],
      },
      { title: ["Milestones", ""], kind: "steps", items: [["2026", "Eminent Business Studio starts"], ["2026", "ScentYes comes on as our first client"], ["2026", "Happenstance outlets come on as clients"], ["2026", "ScentYes sales up 3x+ in 6 months"]] },
    ],
  },
  perfume: {
    about: "Eminent is setting up to import famous perfumes under Middle Eastern brands and act as their distribution channel. Talks are under way, and it will be fully running soon.",
    facts: [["Venture", "Import & distribution"], ["Brands", "Middle Eastern perfume houses"], ["Status", "In discussion"], ["Started", "2026"]],
    blocks: [
      { title: ["What we", "do"], kind: "list", items: [["Import", "Bringing in famous perfumes under Middle Eastern brands."], ["Distribution", "Acting as the distribution channel for these brands."], ["Status", "Under discussion, soon fully running."]] },
      { title: ["Milestones", ""], kind: "steps", items: [["2026", "Venture starts, talks with brands begin"], [SOON, "Fully running"]] },
    ],
  },
  eufora: {
    about: "Eufora Silver is a premium silver jewellery brand for men and women: lightweight, unique pieces. Launching soon.",
    facts: [["Venture", "Own brand"], ["Category", "Premium silver jewellery"], ["For", "Men and women"], ["Launch", "Coming soon"]],
    blocks: [
      { title: ["What makes", "it"], kind: "list", items: [["Premium", "Silver jewellery made to a high standard."], ["Lightweight", "Easy to wear every day."], ["Unique", "Designs you won't see everywhere."]] },
      { title: ["The", "collections"], kind: "photos", count: 3, note: "Collection photos after the shoot." },
      { title: ["Where to", "buy"], kind: "list", items: [["Online", "Link at launch"], ["In store", "Stockists at launch"]] },
      { title: ["Milestones", ""], kind: "steps", items: [["2026", "Eufora Silver starts"], [SOON, "Launch"]] },
    ],
  },
};

export const TODAY: [string, string][] = [["4", "ventures in the group"], ["4", "founders"], ["2", "Happenstance outlets"], ["3", "outlets opening soon"]];

export const EXPERTISE: [string, string][] = [
  ["Franchise operations", "Opening and running outlets to a brand standard, from site to staff."],
  ["Brand building", "Creating brands from a name to a shelf, like Eufora."],
  ["Digital marketing", "Performance marketing, SEO, social media, websites, content and influencers through Eminent Business Studio."],
  ["Trade & distribution", "Importing famous Middle Eastern perfume brands and acting as their distribution channel."],
];

export type Founder = { name: string; role: string; expertise: string[] };

export const FOUNDERS: Founder[] = [
  { name: "Aadil Kather", role: "Co-founder", expertise: ["Handles the creative side of the group", "Coordinating the upcoming businesses"] },
  { name: "Mohammed Faizal", role: "Co-founder", expertise: ["Business development", "Partner coordination", "Consultations", "Business acquisitions"] },
  { name: "Shamil Rahiman", role: "Co-founder & CFO", expertise: ["HR, accounts and finance", "Content creation", "On-site operations and setups", "Administration"] },
  { name: "Vishnu Surendran", role: "Co-founder, CTO & COO", expertise: ["Day-to-day operation of the outlets and other ventures", "Technology: websites and software", "Tech consultations"] },
];

// the four names flown in as 3D letters: [word, x, y (share of the free band), depth, tilt]
export const HERO_WORDS: [string, number, number, number, number][] = [
  ["HAPPENSTANCE", -0.42, 0.58, -2.4, 0.07],
  ["BUSINESS STUDIO", 0.38, 0.36, -3.6, -0.05],
  ["PERFUME TRADE", -0.36, -0.04, -3, -0.06],
  ["EUFORA SILVER", 0.42, -0.34, -1.8, 0.05],
];
