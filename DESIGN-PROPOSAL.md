# Eminent Global Enterprises LLP — Website Design Proposal

Reference document for the Eminent Global website. Status as of 3 Dec 2026: structure proposed, **colour theme approved**, build not started. Further changes and updates will be added here before the build begins.

- Live design mock: https://claude.ai/artifact/H6asZm2EAASqjYixgCHbnD (switch at the bottom of the page opens "Proposal & tech stack")
- Local source of the mock: `proposal/index.html`
- Product facts: `PRODUCT.md`
- Visual reference: https://landonorris.com/ (structure, 3D, motion and type mix; not its assets)

---

## 1. Summary

One long, 3D scrolling portfolio page that follows the structure of landonorris.com. The business names fly into the hero as black 3D letters, the ventures replace the helmet hall, the founders replace the social cards, and a scroll-driven timeline tells how the group grew. The site is a portfolio and information piece with no sales funnel; contact details are present but are not the focus. It must work equally well on phones and desktops.

Recommended build: Next.js + React Three Fiber + GSAP, hosted on Vercel. About 6 weeks from content sign-off.

---

## 2. Starter identity

### Mark (chosen 3 Dec 2026: "Ramp")
A solid E whose three arms end on one rising slope, so the right side reads as a single climbing edge: a group that keeps growing. Chosen over the first-round concepts and the other Ascent refinements. In 3D it is cast in polished silver, a nod to Eufora.

SVG path (viewBox `10 10 82 80`):
```
M10 10H92L84.35 28H30V41H79.9L72.2 59H30V72H65.6L58 90H10Z
```

Lockup: the mark beside "EMINENT" in Archivo Expanded ExtraBold (width 125, weight 800), with "GLOBAL ENTERPRISES LLP" in Archivo SemiBold, letter-spaced so both lines are the same width. Text is converted to outlines in the logo files, so they need no font installed.

Logo files in `logo/final/`:
- Mark: `eminent-mark-cobalt.svg`, `-ink.svg`, `-white.svg`
- Horizontal lockup: `eminent-logo-horizontal-color.svg` (cobalt mark, ink text), `-ink.svg`, `-white.svg`
- Stacked lockup: `eminent-logo-stacked-color.svg`, `-ink.svg`, `-white.svg`
- App icon: `eminent-app-icon.svg` (white mark on a cobalt rounded square)
- Transparent PNGs of all of the above in `logo/final/png/` (lockups 2400 px wide, mark 1000 px, icon 1024 px)
- Overview sheet: `logo/final/Eminent-Logo-Sheet.pdf`

Use the colour lockup on white and stone, the white lockup on cobalt and ink, and the ink lockup for one-colour printing.

Website wordmark: the website header uses the same outlined lockup. Website headlines keep the Instrument Serif + Archivo mix described under Type.

### Colour (approved)

| Name | Hex | Use |
|---|---|---|
| Cobalt | `#2F3BFF` | Main signal colour. Preloader, full panels (Ventures split, Expertise band), headline accent words on light grounds |
| Cobalt light | `#8A91FF` | Accent words and highlights on dark sections (cobalt itself is too dark to read there) |
| Ink | `#111216` | Dark sections, footer panel, body text on light |
| Ink 2 / Ink 3 | `#1B1C21` / `#26272D` | Cards and surfaces on dark sections |
| Stone | `#E9E6DF` | Main light ground |
| Stone 2 | `#DCD8CF` | Secondary light surface |
| Silver | `#C9CCD3` (chrome gradient `#F4F5F8 → #9EA3AE → #5B606C → #D7DAE1`) | 3D material, object line drawings on dark |
| Muted text | `#4A4742` on light, `#A9A69F` on dark | Secondary text |

Cobalt plays the role lime plays on the reference. Blue reads as trustworthy to investors without being corporate navy.

### Type

| Role | Font | Setting |
|---|---|---|
| Accent words, serif half of headlines | Instrument Serif | Uppercase in headlines; italic allowed for emphasis |
| Heavy display half of headlines, labels | Archivo | Width 125 (Expanded), weight 800, uppercase |
| Body | Archivo | Normal width, 400, 16–17px |

Both are free Google Fonts and will be self-hosted. Headlines mix the two faces word by word, as the reference does (e.g. *BUILDING* in serif cobalt, **BRANDS** in heavy sans).

### Signature texture
Thin concentric ripple lines behind the hero, timeline and founders sections (our equivalent of the reference's contour lines).

---

## 3. Page structure (one long scroll)

| # | Section | On the reference | For Eminent | Motion |
|---|---|---|---|---|
| 1 | Preloader | Lime screen, animated mark | Cobalt screen; the E builds itself arm by arm | Arms slide in, screen wipes up |
| 2 | Hero | 3D head and helmet, contour lines | The four business names as black 3D letters in Archivo Expanded ExtraBold, in a tilted collage at different depths over the contour lines; "Parent of 10+ ventures" badge bottom-right; one line: "The parent company behind Happenstance, Eufora, Eminent Business Studio and a growing family of businesses." | On load every letter flies in from a random direction and lands in its word; words drift and shift with the cursor; scroll lifts them at different speeds |
| 3 | Founders' word | Signature over photo, quote marquee | Four founders' signatures drawn over their group photo; two marquee rows: "One group, many businesses" / "Four founders. One story." | Signatures draw on entry; rows scroll in opposite directions and speed up with scrolling speed, easing back when scrolling stops |
| 4 | Statement | Mixed serif/sans manifesto | "Building brands, backing businesses, bringing it all under one roof." | Words rise in line by line |
| 5 | Moments | Scattered photo gallery | Outlet, product and team photos with place and year captions | Parallax at different speeds |
| 6 | Split | On Track / Off Track | Our Ventures (cobalt) / Our Expertise (ink) | Hovered panel widens |
| 7 | Ventures | Helmets Hall of Fame | Dark grid of every business, each with its own 3D object, name, category, year; filters: All, Retail & franchise, Services, Brands & trade; last card "In the pipeline" in cobalt, same size as the others | Objects rotate on hover; filter re-flows the grid |
| 8 | Timeline | Season-by-season story | Year-by-year horizontal track ending in a "Today" column with real numbers | Pinned; scroll moves it sideways. Vertical list on phones |
| 9 | Expertise | Partners strip | Full cobalt band of capability rows | Rows slide and reveal detail on hover (always visible on phones) |
| 10 | Founders | Fanned social cards | Four fanned founder cards; picking one shows name, role and expertise below | Cards fan out and straighten when picked. Swipe row on phones |
| 11 | Footer | Dark notched panel, 3D helmet | "Always building what's next.", silver E, page links, venture list, Business enquiries button, ventures marquee, © Eminent Global Enterprises LLP | E rises into view |

Fixed top bar on every section: wordmark top-left, small E mark top-centre, menu button top-right.

### Ventures (current list)

| Venture | Category | Filter group | 3D object idea |
|---|---|---|---|
| Happenstance | Franchisee outlets of Happenstance comfort footwear. Open: Kochi, Calicut. Soon: Kottayam, Trivandrum, Triprayar Y Mall | Retail & franchise | Shoe |
| Eminent Business Studio | Marketing agency: performance marketing (Google, Meta), SEO, social media, websites, content, influencers. Clients: ScentYes, Happenstance outlets | Services | Screen with growth chart |
| Perfume trade | Import & distribution of famous perfumes under Middle Eastern brands; in discussion, launching soon | Brands & trade | Bottle |
| Eufora Silver | Premium lightweight silver jewellery for men and women; launching soon | Brands & trade | Ring |
| In the pipeline | More ventures coming | — | Plus |

Kept off the site for now (not in the page or its source): the digital marketing & business academy, investments, real estate, other franchise outlets, own brands, and e-commerce brands. Add them back when they go public.

### Expertise rows
Franchise operations · Brand building · Digital marketing · Trade & sourcing

---

## 4. Tech stack

| Layer | Choice | Why |
|---|---|---|
| Framework | Next.js (App Router) + TypeScript | Fast first load, good SEO, room for per-venture pages later |
| 3D | Three.js via React Three Fiber + Drei | Standard for award-level 3D sites. Models in Blender, exported as compressed glTF (Draco/Meshopt, KTX2 textures) |
| Animation | GSAP + ScrollTrigger, Lenis smooth scroll | Pinned timeline, signature drawing, text reveals. GSAP and its plugins are free |
| Styling | Tailwind CSS with design tokens | Identity colours and type in one place |
| Content | Typed content files now; optional Sanity CMS later | Adding a venture or a year is one entry, no redesign |
| Hosting | Vercel (Cloudflare Pages as a free alternative) | Global CDN, preview link for every change |
| Fonts & analytics | Self-hosted fonts; Vercel Analytics or GA4 | No layout jump while fonts load |

**Mobile and performance**
- Lighter 3D model and fewer effects on phones.
- Still image of the E if WebGL can't run.
- All motion off for visitors who choose reduced motion.
- Targets: main content visible in under 2.5 s on 4G; 3D files under 1.5 MB total.

---

## 5. Plan

| When | Work |
|---|---|
| Week 1 | Identity and content sign-off |
| Weeks 2–3 | 3D models, hero and core sections |
| Weeks 3–5 | Ventures, timeline, founders, footer |
| Week 6 | Phone testing, speed, launch |

---

## 6. Decisions and content still needed

- [x] Colour theme: cobalt / ink / stone / silver (approved 3 Dec 2026)
- [ ] Approval of the page structure above
- [x] Founders: Aadil Kather, Mohammed Faizal, Shamil Rahiman (CFO), Vishnu Surendran (CTO, COO) (received 4 Dec 2026)
- [x] Founder expertise received
- [ ] Job titles for Aadil Kather and Mohammed Faizal, if they use one
- [ ] Start year (and month if known) for each business
- [ ] Numbers that can be shown publicly (outlets, students trained, clients, cities, etc.)
- [ ] Name of the perfume brand, if it may be shown
- [ ] Which ventures have their own websites to link to
- [x] Contact details: phone, email, website, registered address, LLPIN, GSTIN (received 4 Dec 2026)
- [ ] Photos (founders and businesses) after the shoot. Until then, 3D objects and colour panels fill the photo slots

Nothing on the site may invent numbers, dates, founder bios, testimonials or client names. All placeholders in the mock are labelled.

---

## 7. Change log

| Date | Change |
|---|---|
| 3 Dec 2026 | First proposal written; colour theme approved |
| 3 Dec 2026 | A4 letterhead designed in the same identity: `letterhead/index.html`, print PDF `letterhead/Eminent-Letterhead-A4.pdf`, online at https://claude.ai/artifact/KPSod5A9zDSir2geqnDmKV. Contact details, address, LLPIN and GSTIN are placeholders |
| 3 Dec 2026 | Letterhead corner lines changed from circles to wavy contour lines |
| 3 Dec 2026 | Six new logo concepts drawn (Summit, Ascent, The One That Leads, Stacked Ventures, Contour, Global E): `logo/index.html`, online at https://claude.ai/artifact/KE6rg2M8HrX8fGaaJs2F4K |
| 3 Dec 2026 | User prefers Ascent, "with some uniqueness". Five refinements drawn (Next Step, Ramp, Forward, Leap, Rising Cut): `logo/ascent.html` |
| 3 Dec 2026 | **Ramp chosen as the logo "for now".** Final files made in `logo/final/`. Letterhead and website design updated to the new logo. Note for the build: the header logo uses colour inversion, which turns yellowish over cobalt panels; give it a white version over cobalt sections |
| 4 Dec 2026 | Letterhead: "Our businesses" line removed |
| 4 Dec 2026 | Letterhead: real phone (+91 90373 10880), registered office (Door No 9/894, Mudickal, Perumbavoor, Ernakulam, Kerala 683547), LLPIN ACX-1886 and GSTIN 32AAMFE9501G1ZL added. Email and website still placeholders |
| 4 Dec 2026 | Letterhead Word file made: `letterhead/Eminent-Letterhead-A4.docx` (full-page 300 dpi letterhead image behind the text, repeats on every page; typing area 18 mm sides, starts 58 mm from top, ends 42 mm from bottom). Rebuild it from the HTML whenever details change |
| 4 Dec 2026 | Letterhead: email eminentglobalenterprises@gmail.com (user typed "enterpeises"; corrected to match the website, needs confirming) and website www.eminentglobalenterprises.com. All letterhead details now real. PDF and Word file rebuilt |
| 4 Dec 2026 | Letterhead page no longer remembers typed details in the browser; it always shows the details saved in the file. Build scripts moved into the project: `letterhead/build.sh` rebuilds the PDF and Word file from `letterhead/index.html`; `logo/build_logo.py` (with `logo/font/Archivo.ttf`) rebuilds the logo SVGs |
| 4 Dec 2026 | Website mock: venture cards show "Year TBC" instead of sample years. The timeline section keeps its sample years, labelled as placeholders |
| 4 Dec 2026 | Website mock: ripple lines (hero, founders' word, moments, timeline, founders) changed from plain rings to wavy contour lines that slowly sway, each ring on its own rhythm. They stay still for visitors who turn off motion |
| 4 Dec 2026 | Website mock: contour lines redone to match the reference. Sparse topographic lines drawn live (WebGL) that keep flowing and changing shape, instead of fixed rings that sway. Each section shows its own patch of the terrain; only sections on screen animate; still for reduced motion |
| 4 Dec 2026 | Contour lines made Eminent's own rather than a copy of the reference: they lean along the Ramp logo's rising slope and flow up it (growth), and one contour is drawn in cobalt as a signature accent |
| 4 Dec 2026 | Academy, investments and real estate hidden from the site (removed from the page and its source, filters and expertise). Happenstance described as franchisee outlets of the Happenstance brand with locations. Cosmetics trade renamed Perfume trade (import & export of a leading perfume brand, distribution coming soon). Founder names and known roles added. Counts now 7 ventures, 2 outlets open, 3 opening soon |
| 4 Dec 2026 | Other franchise outlets, own brands and e-commerce brands hidden from the site too. "In the pipeline" card now the same size as the others. Venture count now 4 (Happenstance, Eminent Business Studio, Perfume trade, Eufora Silver) |
| 4 Dec 2026 | Hero redesigned: the chrome E is replaced by the four ventures as silver 3D objects on a slow orbit, each with a cobalt detail, named when in front or hovered. Without 3D, the four line icons show instead. The chrome E stays in the footer |
| 4 Dec 2026 | Hero: the four business names added as black 3D letters in the brand font (Archivo Expanded ExtraBold), scattered as a tilted collage at different depths behind the venture objects and drifting slowly. On first load every letter flies in as a separate fragment from a random direction and lands in its word. Letter outlines come from `proposal/build_words.py` |
| 4 Dec 2026 | Hero: the silver venture objects removed; the black 3D word collage now carries the hero alone. Without 3D, the names show as large type |
| 4 Dec 2026 | Hero: "Featured venture" card removed. Founders' word marquee now speeds up with scroll speed and eases back when scrolling stops |
| 4 Dec 2026 | Venture pages added: clicking a venture card (or a footer venture link) opens its own page in the same style, at `#v/happenstance`, `#v/studio`, `#v/perfume`, `#v/eufora`. Each has a title, short intro, key facts, sections and milestones, and a link to the next venture. Happenstance: outlets with open / coming-soon status and numbers. Studio: services, client logos, results achieved, case studies. Perfume trade: import, export, distribution. Eufora: collections and where to buy. Only facts already given are filled in; clients, results, dates and photos are labelled slots |
| 4 Dec 2026 | Real venture details. Happenstance is a comfort footwear brand (details from happenstance.com), so the coffee cup icon became a shoe and the filter "Food & franchise" became "Retail & franchise". Studio: six services, clients ScentYes and Happenstance outlets, results 3x+ ScentYes sales in 6 months at ROAS ~20, two case studies. Perfume trade: import and distribution of Middle Eastern perfume brands, in discussion. Eufora Silver: premium lightweight silver for men and women, launching soon. All ventures started 2026: cards, timeline and milestones show 2026 |
| 4 Dec 2026 | Hero line now reads "The parent company behind Happenstance Outlets in Kerala, Eufora, Eminent Business Studio and a growing family of businesses." |
| 4 Dec 2026 | Studio page: ScentYes is the first client (then Happenstance outlets); we built their website and run all their marketing. New "ScentYes growth" charts: sales before vs after 6 months (1x to 3x+) and return on ad spend (₹1 to ~₹20), bars grow in on load. Charts use only the two given figures; a monthly curve needs real monthly sales |
| 4 Dec 2026 | Founder expertise filled in. Aadil: creative side, coordinating upcoming businesses. Faizal: business development, partner coordination, consultations, acquisitions. Shamil: HR, accounts and finance, content creation, on-site operations and setups, administration. Vishnu: day-to-day operation of the outlets and other ventures, websites and software, tech consultations. Academy work left off because the academy is hidden |
| 4 Dec 2026 | Venture renamed "Happenstance Outlets" on its card, page title, timeline and footer link |
| 4 Dec 2026 | Phone fixes. Hero words no longer run off the screen edges (each word is kept fully inside the screen). Venture cards are one per row with the icon on the left, so they are short. Touch screens get the hover animations as scroll animations: venture cards lift, expertise rows slide and timeline years turn cobalt as they pass the middle of the screen. Chart bars now grow when the chart scrolls into view, on all screens |
| 4 Dec 2026 | Hero: the 3D words now share the space between the header and the sub text, with a gap above the sub text, so they never cover it on any screen size |
| 4 Dec 2026 | Founders on phones: the fanned swipe row became a stack of four compact cards (small portrait, name, role) with each founder's expertise listed inside the card; cards slide up as they scroll in; arrows and the separate detail panel hidden on phones. Founders intro now only asks for portraits. "Enquire" button removed from the top bar (business enquiries stay in the footer) |
| 4 Dec 2026 | Site built in the planned stack, in `web/`: Next.js 16 (App Router, TypeScript), React Three Fiber for the 3D hero words, GSAP ScrollTrigger for the pinned timeline, Lenis smooth scroll, Tailwind v4 tokens, self-hosted fonts. All copy in one typed file (`web/lib/content.ts`); one static page per venture. Looks and behaves like the approved mock. Drei left out (not needed yet); analytics and CMS not added yet |
| 4 Dec 2026 | Case-study cards now share the full row when there are fewer than four clients (two clients = two wide cards), instead of sitting in narrow tall columns. On phones they stack one per row |
| 4 Dec 2026 | Footer brand strip lists only the four ventures; "In the pipeline" removed from it |
| 4 Dec 2026 | Footer contact filled in: eminentglobalenterprises@gmail.com, +91 90373 10880 (tap to call), Kochi. "Business enquiries" button now opens an email |
| | *(Further changes and updates to be added here)* |
