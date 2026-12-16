import { mitutoyoProducts } from "./mitutoyo";
import { insizeExtra } from "./insize-extra";

export const company = {
  name: "Al Kufah Hardware Trdg. L.L.C",
  short: "Al Kufah Hardware",
  street: "Shop No. 11, Latifa Bldg",
  area: "Industrial Area No. 2, Sharjah, UAE",
  mobile: "+971 55 237 3623",
  mobile2: "+971 55 237 3622",
  phone: "+971 6 539 6952",
  tel2: "+971 6 539 7866",
  fax: "+971 6 539 8110",
  email: "Alkufah@emirates.net.ae",
  email2: "alkufah@gmail.com",
  whatsapp: "971552373623",
  map: "https://www.google.com/maps?cid=9844171817193774699",
};

export const tel = (n: string) => `tel:${n.replace(/\s/g, "")}`;
export const waTo = (number: string, text: string) => `https://wa.me/${number.replace(/\D/g, "")}?text=${encodeURIComponent(text)}`;
export const wa = (text: string) => `https://wa.me/${company.whatsapp}?text=${encodeURIComponent(text)}`;

/* ───────── Categories ───────── */
export type CategoryId =
  | "digital-calipers" | "vernier-calipers" | "dial-calipers" | "outside-micrometers" | "inside-micrometers"
  | "depth-thickness" | "height-gauges" | "indicators" | "magnetic-stands" | "squares-protractors" | "gauges" | "threading-tools";

export const categories: { id: CategoryId; name: string; line: string }[] = [
  { id: "digital-calipers", name: "Digital calipers", line: "Direct digital readout, 0.01 mm" },
  { id: "vernier-calipers", name: "Vernier calipers", line: "No battery, workshop tough" },
  { id: "dial-calipers", name: "Dial calipers", line: "Shockproof dial, stainless steel" },
  { id: "outside-micrometers", name: "Outside micrometers", line: "Mechanical and digital, 0 to 800 mm" },
  { id: "inside-micrometers", name: "Inside micrometers", line: "Tubular, for large bores" },
  { id: "depth-thickness", name: "Depth and thickness gauges", line: "Vernier depth, dial and digital thickness" },
  { id: "height-gauges", name: "Height gauges", line: "Vernier and digital, up to 1000 mm" },
  { id: "indicators", name: "Dial and test indicators", line: "Dial, digital, advanced digital and lever test" },
  { id: "magnetic-stands", name: "Magnetic stands", line: "Switchable base for indicators" },
  { id: "squares-protractors", name: "Squares and protractors", line: "Combination set, bevel edge, digital, vernier" },
  { id: "gauges", name: "Gauges", line: "Bore, telescoping, welding, wet film, sheet metal" },
  { id: "threading-tools", name: "Taps and dies", line: "Hand taps, dies and thread cutting sets" },
];

/* ───────── Products ───────── */
export type BrandId = "insize" | "mitutoyo" | "volkel";
export type SizeGroup = { label: string; short: string; note?: string; sizes: string[] };

export type Product = {
  id: string;           // also the image file name
  code: string;         // maker model number
  brand?: BrandId;      // missing means Insize
  name: string;
  cat: CategoryId;
  short: string;
  sizes?: string[];
  sizeGroups?: SizeGroup[];   // thread type, then the sizes of that type
  features?: string[];
  specs?: [string, string][];
  img?: string;
  imgs?: string[];      // extra gallery images
  tags?: string[];
  about?: string[];                 // longer description, one paragraph each
  uses?: [string, string][];        // typical applications: [title, text]
};

/* Card thumbnail: same 4:3 canvas and margin for every product (public/products/card). */
export const thumb = (p: { img?: string }) => (p.img ? p.img.replace("/products/", "/products/card/") : undefined);

export const brandName = (p: { brand?: BrandId }) => (p.brand === "mitutoyo" ? "Mitutoyo" : p.brand === "volkel" ? "Völkel" : "Insize");

/* Brand colours, from each maker's logo. Set on a wrapper so bg-accent / text-accent take the brand colour. */
export const brandColors: Record<BrandId, { accent: string; soft: string }> = {
  insize: { accent: "#006848", soft: "#dcefe7" },
  mitutoyo: { accent: "#d94a00", soft: "#fdeadc" },
  volkel: { accent: "#0b6fb3", soft: "#dcebf6" },
};
export const brandInfo: Record<BrandId, { name: string; logo: string; origin: string; line: string; text: string }> = {
  insize: { name: "Insize", logo: "/brands/insize.png", origin: "Authorized Insize dealer in the UAE", line: "Precision measuring tools", text: "Calipers, micrometers, indicators, height and bore gauges, squares, protractors and welding gauges. Genuine Insize stock at our Sharjah shop, with same-day quotes." },
  mitutoyo: { name: "Mitutoyo", logo: "/brands/mitutoyo.png", origin: "Made in Japan", line: "Japanese precision measuring tools", text: "Absolute Digimatic calipers, micrometers, bore gauges, dial and test indicators, height gauges and magnetic stands. Ask us for price and stock, with same-day quotes." },
  volkel: { name: "Völkel", logo: "/brands/volkel.png", origin: "Made in Germany", line: "Threading tools", text: "Hand taps, machine taps, dies, tap and die handles and complete sets in metric, imperial and pipe threads. Ask us for price and stock, with same-day quotes." },
};

export const brandVars = (p: { brand?: BrandId }) => {
  const c = brandColors[p.brand ?? "insize"];
  return { "--color-accent": c.accent, "--color-accent-soft": c.soft } as Record<string, string>;
};

const img = (k: string) => `/products/${k}.jpg`;

const caliperBrief = [
  "Inside and outside jaws, so one caliper measures external size, internal bores and depths",
  "Stainless steel body for workshop use",
  "Satin chrome reading surface cuts glare",
];

const insizeProducts: Product[] = [
  {
    id: "1108", code: "1108", name: "Digital vernier caliper", cat: "digital-calipers", img: img("1108"), imgs: [img("1108-3"), img("1108-2")],
    short: "The everyday digital caliper for toolroom, inspection and maintenance.",
    sizes: ["1108-150 (0 to 150 mm / 6 in)", "1108-200 (0 to 200 mm / 8 in)", "1108-300 (0 to 300 mm / 12 in)"],
    features: ["Meets DIN 862", ...caliperBrief, "Reads to 0.001 in / 0.02 mm"],
    specs: [["Standard", "DIN 862"], ["Material", "Stainless steel"], ["Graduation", "0.001 in / 0.02 mm"]],
    tags: ["outside", "inside", "depth", "step", "diameter"],
  },
  {
    id: "1205", code: "1205", name: "Vernier caliper", cat: "vernier-calipers", img: img("1205"), imgs: [img("1205-2")],
    short: "Mechanical vernier caliper. Nothing to charge, nothing to replace.",
    sizes: ["1205-1502S (6 in)", "1205-2002S (8 in)", "1205-3002S (12 in)"],
    features: ["Meets DIN 862", ...caliperBrief, "Graduation 0.02 mm / 0.05 mm"],
    specs: [["Standard", "DIN 862"], ["Material", "Stainless steel"], ["Graduation", "0.02 / 0.05 mm"]],
    tags: ["outside", "inside", "depth", "step", "diameter"],
  },
  {
    id: "1312", code: "1312", name: "Dial caliper", cat: "dial-calipers", img: img("1312"), imgs: [img("1312-4"), img("1312-3")],
    short: "Shockproof dial indicator for quick, glanceable readings.",
    sizes: ["1312-150A (6 in)", "1312-200A (8 in)", "1312-300A (12 in)"],
    features: ["Shockproof dial indicator", "Made of stainless steel", "Dial graduation 0.02 mm"],
    specs: [["Graduation", "0.02 mm"], ["Material", "Stainless steel"]],
    tags: ["outside", "inside", "depth", "step", "diameter"],
  },
  {
    id: "1240", code: "1240", name: "Vernier depth gauge", cat: "depth-thickness", img: img("1240"), imgs: [img("1240-2"), img("1240-3"), img("1240-4")],
    short: "Reads the depth of holes, slots, steps and recesses without a battery.",
    sizes: ["1240-1501 (0 to 150 mm)", "1240-2001 (0 to 200 mm)", "1240-3001 (0 to 300 mm)"],
    features: ["Vernier scale gives a direct depth reading", "Wide flat base sits across the feature while the rod drops to the bottom", "Three ranges to suit different part sizes"],
    specs: [["Type", "Vernier depth gauge"], ["Ranges", "150, 200, 300 mm"]],
    tags: ["depth"],
  },
  {
    id: "3203", code: "3203", name: "Outside micrometer", cat: "outside-micrometers", img: img("3203"), imgs: [img("3203-2")],
    short: "Mechanical outside micrometer, 0.01 mm graduation, in 25 mm steps from 0 to 800 mm.",
    sizes: ["0 to 25 mm", "25 to 50 mm", "50 to 75 mm", "75 to 100 mm", "100 to 125 mm", "125 to 150 mm", "150 to 175 mm", "175 to 200 mm", "200 to 225 mm", "225 to 250 mm", "250 to 275 mm", "275 to 300 mm", "300 to 400 mm", "400 to 500 mm", "500 to 600 mm", "600 to 700 mm", "700 to 800 mm", "0 to 100 mm", "100 to 200 mm", "0 to 150 mm", "0 to 1 in", "1 to 2 in", "2 to 3 in", "3 to 4 in", "0 to 6 in"],
    features: ["Graduation 0.01 mm", "Carbide measuring faces", "Supplied with setting standards (except 0 to 25 mm and 0 to 1 in)"],
    specs: [["Graduation", "0.01 mm"], ["Faces", "Carbide"]],
    tags: ["outside", "diameter", "thickness"],
  },
  {
    id: "3109", code: "3109", name: "Digital outside micrometer", cat: "outside-micrometers", img: img("3109"), imgs: [img("3109-2")],
    short: "Digital readout outside micrometer with ON/OFF and ABS/INC buttons.",
    sizes: ["0 to 25 mm", "25 to 50 mm", "50 to 75 mm", "75 to 100 mm", "100 to 125 mm", "125 to 150 mm"],
    features: ["Digital readout to 0.001 mm / 0.00005 in", "ABS/INC and unit buttons on the frame", "Carbide measuring faces", "Setting standards supplied (except 0 to 25 mm)", "Basic type, no data output"],
    specs: [["Resolution", "0.001 mm / 0.00005 in"], ["Faces", "Carbide"]],
    tags: ["outside", "diameter", "thickness"],
  },
  {
    id: "3222", code: "3222", name: "Tubular inside micrometer", cat: "inside-micrometers", img: img("3222"), imgs: [img("3222-3"), img("3222-2")],
    short: "Measures the internal diameter of bores and cylinders beyond the range of a standard inside micrometer.",
    sizes: ["50 to 150 mm", "50 to 300 mm", "50 to 500 mm", "50 to 1000 mm", "50 to 1500 mm"],
    features: ["13 mm head travel, extended in stages by the rods", "Extension rods 13, 25 and 50 mm", "0.01 mm graduation", "Carbide measuring faces", "Supplied with setting standards"],
    specs: [["Head travel", "13 mm"], ["Graduation", "0.01 mm"], ["Accuracy", "(3 + n + L/50) micrometre"], ["Faces", "Carbide"]],
    tags: ["inside", "bore", "diameter"],
  },
  {
    id: "2301", code: "2301-10", name: "Dial indicator", cat: "indicators", img: img("2301"), imgs: [img("2301-2")],
    short: "Basic dial indicator, 10 mm range, jeweled bearing.",
    features: ["Meets DIN 878", "Jeweled bearing", "Supplied with limit hands and bezel clamp", "Flat back (2301-10F) or lug back with spare flat back (2301-10)"],
    specs: [["Range", "10 mm"], ["Graduation", "0.01 mm"], ["Accuracy", "17 micrometre"]],
    tags: ["runout", "flatness", "alignment", "comparison"],
  },
  {
    id: "2380", code: "2380-08", name: "Dial test indicator", cat: "indicators", img: img("2380"), imgs: [img("2380-4"), img("2380-3")],
    short: "Lever-type test indicator for runout, alignment and setup work.",
    features: ["Jeweled bearing", "Carbide contact point", "Anti-magnetic body", "Supplied with two clamps"],
    specs: [["Graduation", "0.01 mm"], ["Standard", "DIN 2270"]],
    tags: ["runout", "alignment", "setup"],
  },
  {
    id: "2104", code: "2104", name: "Digital dial indicator", cat: "indicators", img: img("2104"), imgs: [img("2104-2")],
    short: "Digital indicator with data transmission button and signal light.",
    features: ["Digital LCD display", "Transmission button and signal light", "SPC data output", "Switchable measuring direction", "ABS/INC zero-set", "CR2032 battery, auto power-off"],
    specs: [["Resolution", "0.001 mm / 0.00005 in"]],
    tags: ["runout", "flatness", "alignment", "comparison", "data"],
  },
  {
    id: "2103", code: "2103", name: "Advanced digital dial indicator", cat: "indicators", img: img("2103"), imgs: [img("2103-2")],
    short: "Rotatable digital and analogue display with go/no-go tolerance indication.",
    features: ["Digital reading plus analogue bar graph", "Display rotates 320 degrees", "Go/no-go tolerance indication", "SPC data output", "Meets ASME B89.1.10M-2001", "CR2032 battery, auto power-off"],
    specs: [["Resolution", "0.001 mm / 0.00005 in"]],
    tags: ["runout", "flatness", "alignment", "comparison", "data"],
  },
  {
    id: "2871", code: "2871-10", name: "Digital thickness gauge", cat: "depth-thickness", img: img("2871"), imgs: [img("2871-2"), img("2871-3")],
    short: "Digital thickness gauge, 0 to 10 mm, with data output.",
    features: ["On/off, inch/mm, zero and data preset buttons", "Switchable measuring direction, absolute and incremental", "Preset data kept after restart", "CR2032 battery, automatic power-off", "Data output"],
    specs: [["Range", "0 to 10 mm / 0 to 0.4 in"], ["Resolution", "0.01 mm / 0.0005 in"], ["Accuracy", "0.02 mm"]],
    tags: ["thickness"],
  },
  {
    id: "2862", code: "2862-101", name: "Dial thickness gauge", cat: "depth-thickness", img: img("2862"), imgs: [img("2862-2"), img("2862-3")],
    short: "Dial thickness gauge for sheet, film, paper and tube walls.",
    specs: [["Range", "0 to 10 mm"], ["Graduation", "0.05 mm"], ["Accuracy", "0.1 mm"]],
    tags: ["thickness"],
  },
  {
    id: "1150", code: "1150", name: "Digital height gauge", cat: "height-gauges", img: img("1150"), imgs: [img("1150-2")],
    short: "Digital height gauge for layout and inspection on a surface plate.",
    sizes: ["1150-300 (300 mm / 12 in)", "1150-500 (500 mm / 20 in)", "1150-600 (600 mm / 24 in)", "1150-1000 (1000 mm / 40 in)"],
    tags: ["height", "layout"],
  },
  {
    id: "1250", code: "1250", name: "Vernier height gauge", cat: "height-gauges", img: img("1250"), imgs: [img("1250-2")],
    short: "Mechanical vernier height gauge for marking and measuring height.",
    sizes: ["1250-300 (300 mm / 12 in)", "1250-600 (600 mm / 24 in)"],
    tags: ["height", "layout"],
  },
  {
    id: "6208", code: "6208-80A", name: "Universal magnetic stand", cat: "magnetic-stands", img: img("6208"), imgs: [img("6208-2")],
    short: "Articulated stand with fine adjustment for digital and dial indicators and test indicators.",
    specs: [["Magnetic force", "80 kgf"], ["Holding stem", "8 mm"], ["Extras", "Fine adjustment and dovetail groove"]],
    tags: ["runout", "setup", "alignment"],
  },
  {
    id: "6201", code: "6201-60", name: "Magnetic stand", cat: "magnetic-stands", img: img("6201"), imgs: [img("6201-2"), img("6201-3")],
    short: "Bench stand that holds dial indicators and test indicators on any ferrous surface.",
    features: ["60 kgf switchable magnetic base", "Fine adjustment for precise positioning", "3/8 in clamp hole with 8 mm sleeve, lug back or flat back indicators", "Switch off to reposition, on to lock"],
    specs: [["Magnetic force", "60 kgf"], ["Base", "60 x 50 x 55 mm"]],
    tags: ["runout", "setup", "alignment", "flatness"],
  },
  {
    id: "2274", code: "2274", name: "Combination square set", cat: "squares-protractors", img: img("2274"), imgs: [img("2274-3"), img("2274-2")],
    short: "Square head, centre head and protractor head on one 300 mm blade.",
    features: ["Square head checks 90 and 45 degrees", "Cast iron centre head finds the centre of round stock", "0 to 180 degree protractor head", "Blade graduated 0.5 mm / 1/32 in and 1 mm / 1/64 in"],
    specs: [["Blade", "300 mm / 12 in"]],
    tags: ["square", "angle", "centre", "marking"],
  },
  {
    id: "4790", code: "4790", name: "Beveled edge square", cat: "squares-protractors", img: img("4790"), imgs: [img("4790-3"), img("4790-2")],
    short: "Precision stainless steel toolmaker's square for 90 degree checks.",
    sizes: ["100 mm", "150 mm"],
    features: ["Precision grade accuracy", "Beveled edge for fine line contact", "Stainless steel, stable over time", "Suitable as a master reference square"],
    specs: [["Grade", "Precision (00/0)"], ["Material", "Stainless steel"]],
    tags: ["square"],
  },
  {
    id: "2176", code: "2176", name: "Digital protractor", cat: "squares-protractors", img: img("2176"), imgs: [img("2176-2")],
    short: "Digital angle readout from 0 to 360 degrees on a graduated blade.",
    sizes: ["200 mm", "300 mm"],
    features: ["0 to 360 degree digital range", "Zero at any position for relative angles", "Clamping screw locks the blade", "Blade doubles as a ruler in mm and inch"],
    specs: [["Range", "0 to 360 degrees"], ["Resolution", "0.1 degree"]],
    tags: ["angle"],
  },
  {
    id: "4799", code: "4799", name: "Bevel protractor", cat: "squares-protractors", img: img("4799"), imgs: [img("4799-2")],
    short: "Mechanical vernier bevel protractor. No battery needed.",
    features: ["Vernier dial scale reads finer than whole degrees", "Sliding blade doubles as a ruler", "Clamping screw locks the angle", "Several blade lengths available, ask for yours"],
    specs: [["Type", "Bevel protractor (vernier)"]],
    tags: ["angle"],
  },
  {
    id: "2322", code: "2322", name: "Bore gauge", cat: "gauges", img: img("2322"), imgs: [img("2322-2"), img("2322-3")],
    short: "Dial bore gauge with interchangeable rods for holes, cylinders and pipes.",
    sizes: ["18 to 35 mm", "35 to 60 mm", "50 to 160 mm", "150 to 250 mm", "250 to 450 mm"],
    features: ["Ceramic and steel measuring faces", "Interchangeable rods cover a wide range of diameters", "Accuracy 0.018 mm, repeatability 0.003 mm", "Self-centring contact points"],
    specs: [["Accuracy", "0.018 mm"], ["Repeatability", "0.003 mm"]],
    tags: ["bore", "inside", "diameter"],
  },
  {
    id: "4206", code: "4206", name: "Telescoping gauge set", cat: "gauges", img: img("4206"), imgs: [img("4206-2"), img("4206-3")],
    short: "Transfers a bore or slot width to an outside micrometer. Range 5/16 in to 6 in.",
    features: ["Spring-loaded telescoping arms", "Hardened contact points", "Lock screw holds the measured width", "Works with an outside micrometer for the final reading"],
    specs: [["Range", "5/16 in to 6 in"], ["Material", "Hardened steel"]],
    tags: ["bore", "inside", "slot"],
  },
  {
    id: "4830", code: "4830", name: "Welding gauge", cat: "gauges", img: img("4830"), imgs: [img("4830-2")],
    short: "Checks fillet size, throat thickness and joint preparation angles on the shop floor.",
    features: ["Crown height 0 to 8 mm, fillet throat 0 to 20 mm", "Angle checks at 60, 70, 80 and 90 degrees", "Hardened steel, corrosion resistant finish", "Clearly marked scales"],
    specs: [["Material", "Hardened steel"]],
    tags: ["weld", "fillet", "angle"],
  },
  {
    id: "4839", code: "4839", name: "Pipe welding gauge", cat: "gauges", img: img("4839"), imgs: [img("4839-2")],
    short: "Verifies weld dimensions and joint geometry against fabrication drawings.",
    features: ["Several common weld checks in one tool", "Hardened steel body", "Clearly marked scales"],
    specs: [["Material", "Hardened steel"]],
    tags: ["weld", "pipe"],
  },
  {
    id: "4835", code: "4835", name: "Bridge cam welding gauge", cat: "gauges", img: img("4835"), imgs: [img("4835-2")],
    short: "Measures weld reinforcement height, undercut depth and joint preparation angle.",
    features: ["Bridge cam design combines several weld checks", "Measures reinforcement and undercut", "Angle slots for joint preparation", "Hardened steel"],
    specs: [["Material", "Hardened steel"]],
    tags: ["weld", "undercut", "reinforcement", "angle"],
  },
  {
    id: "4832", code: "4832", name: "Fillet welding gauge", cat: "gauges", img: img("4832"), imgs: [img("4832-3"), img("4832-2")],
    short: "Quick check of convex and concave fillet weld leg size and throat.",
    features: ["Throat sizes 4 to 12 mm, leg lengths 4 to 18 mm", "Checks convex and concave profiles", "Hardened steel, compact flat design"],
    specs: [["Throat", "4 to 12 mm"], ["Leg", "4 to 18 mm"]],
    tags: ["weld", "fillet"],
  },
  {
    id: "4845", code: "4845", name: "Wet film gauge", cat: "gauges", img: img("4845"), imgs: [img("4845-2")],
    short: "Press and read: checks paint and coating thickness right after application.",
    features: ["Stainless steel comb, no batteries", "Range 25 to 3000 micron across the series", "Meets ISO 2808 and ASTM D4414"],
    specs: [["Range", "25 to 3000 micron"], ["Standard", "ISO 2808 / ASTM D4414"]],
    tags: ["coating", "paint", "thickness"],
  },
  {
    id: "4809", code: "4809", name: "US standard sheet metal gauge", cat: "gauges", img: img("4809"), imgs: [img("4809-2")],
    short: "36-leaf disc for identifying sheet, plate and wire thickness at a glance.",
    features: ["Covers US Standard gauge 0 to 36", "Hardened, satin chrome finish", "Each slot marked in mm and inch"],
    specs: [["Range", "Gauge 0 to 36"]],
    tags: ["sheet", "thickness", "plate"],
  },
];

const volkelProducts: Product[] = [
{
  "id": "volkel-hand-taps",
  "code": "",
  "brand": "volkel",
  "name": "Hand tap sets",
  "cat": "threading-tools",
  "short": "Precision hand taps for cutting internal threads in steel, stainless steel, aluminium, brass and copper. 3-piece and 2-piece sets in metric, imperial and pipe threads.",
  "about": [
    "Völkel hand tap sets are made for accurate internal thread cutting in steel, stainless steel, aluminium, brass, copper and other machinable metals. They are built for professional engineering and industrial work: reliable cutting, accurate thread profiles and consistent results in the workshop, in maintenance and on the production floor.",
    "The range covers Metric, Metric Fine, UNC, UNF, UNEF, BSW, BSF, BSP, BSPT, NPT and PG threads, plus left-hand versions in selected standards. Pick a thread type below to see the sizes we can quote, and add the one you need to your quote list."
  ],
  "features": [
    "Metric and imperial thread coverage: Standard, coarse, fine and extra-fine pitches in one range",
    "Accurate, consistent internal threads: Ground profiles for repeatable results",
    "2-piece and 3-piece sets: Taper, second and bottoming taps, or roughing and finishing taps",
    "Through holes and blind holes: Choose the tap style that suits the hole",
    "Several cutting grades: HSS, HSS-G and HSS-E (cobalt) depending on the series",
    "Left-hand threads: Available in selected metric, metric fine, UNC and UNF sizes",
    "Single taps on request: Individual taps are available in selected sizes and standards"
  ],
  "specs": [
    [
      "Set types",
      "3-piece and 2-piece sets"
    ],
    [
      "Thread types",
      "11, from Metric to PG"
    ],
    [
      "Tool grades",
      "HSS, HSS-G, HSS-E"
    ],
    [
      "Left-hand",
      "Selected standards"
    ],
    [
      "3-piece set",
      "Taper, second, bottoming"
    ],
    [
      "2-piece set",
      "Roughing, finishing"
    ],
    [
      "Cuts in",
      "Steel, stainless, aluminium, brass, copper"
    ],
    [
      "Origin",
      "Made in Germany"
    ]
  ],
  "uses": [
    [
      "General engineering",
      "Mechanical workshops and general engineering."
    ],
    [
      "Automotive",
      "Vehicle and automotive component manufacturing."
    ],
    [
      "Machinery maintenance",
      "Industrial machinery and equipment upkeep."
    ],
    [
      "Hydraulics and pneumatics",
      "Threads in hydraulic and pneumatic equipment."
    ],
    [
      "Manufacturing",
      "Production industries and metal fabrication."
    ],
    [
      "Machining and toolrooms",
      "Machining shops, toolrooms and maintenance departments."
    ],
    [
      "Electrical",
      "Cable gland and conduit threads (PG)."
    ],
    [
      "Pipe fittings",
      "Industrial fluid systems and pipe threads (BSP, BSPT, NPT)."
    ]
  ],
  "tags": [
    "tap",
    "taps",
    "hand tap",
    "thread",
    "threading",
    "tapping",
    "volkel",
    "völkel",
    "metric",
    "UNC",
    "BSP",
    "NPT"
  ],
  "img": "/products/volkel-hand-taps.jpg",
  "imgs": [
    "/products/volkel-hand-taps-2.jpg"
  ],
  "sizeGroups": [
    {
      "label": "Metric Coarse (M)",
      "short": "Metric Coarse",
      "note": "ISO metric thread, standard coarse pitch. Range runs from M1 to M110 depending on the series.",
      "sizes": [
        "M2",
        "M3",
        "M3.5",
        "M4",
        "M4.5",
        "M5",
        "M6",
        "M7",
        "M8",
        "M9",
        "M10",
        "M11",
        "M12",
        "M14",
        "M16",
        "M18",
        "M20",
        "M22",
        "M24",
        "M25",
        "M26",
        "M27",
        "M28",
        "M30",
        "M32",
        "M33",
        "M35",
        "M36",
        "M38",
        "M39",
        "M40",
        "M42",
        "M45",
        "M48",
        "M50",
        "M52",
        "M56",
        "M60"
      ]
    },
    {
      "label": "Metric Fine (MF)",
      "short": "Metric Fine",
      "note": "Fine pitch metric thread.",
      "sizes": [
        "M3 × 0.35",
        "M4 × 0.5",
        "M5 × 0.5",
        "M6 × 0.5",
        "M6 × 0.75",
        "M8 × 0.75",
        "M8 × 1.0",
        "M10 × 0.75",
        "M10 × 1.0",
        "M12 × 1.0",
        "M12 × 1.25",
        "M14 × 1.0",
        "M14 × 1.25",
        "M16 × 1.0",
        "M16 × 1.5",
        "M18 × 1.0",
        "M18 × 1.5",
        "M20 × 1.0",
        "M20 × 1.5",
        "M22 × 1.0",
        "M22 × 1.5",
        "M24 × 1.0",
        "M24 × 1.5"
      ]
    },
    {
      "label": "UNC",
      "short": "UNC",
      "note": "Unified National Coarse.",
      "sizes": [
        "No. 1-64",
        "No. 2-56",
        "No. 3-48",
        "No. 4-40",
        "No. 5-40",
        "No. 6-32",
        "No. 8-32",
        "No. 10-24",
        "No. 12-24",
        "1/4\"-20",
        "5/16\"-18",
        "3/8\"-16",
        "7/16\"-14",
        "1/2\"-13",
        "9/16\"-12",
        "5/8\"-11",
        "3/4\"-10",
        "7/8\"-9",
        "1\"-8"
      ]
    },
    {
      "label": "UNF",
      "short": "UNF",
      "note": "Unified National Fine.",
      "sizes": [
        "No. 1-72",
        "No. 2-64",
        "No. 3-56",
        "No. 4-48",
        "No. 5-44",
        "No. 6-40",
        "No. 8-36",
        "No. 10-32",
        "No. 12-28",
        "1/4\"-28",
        "5/16\"-24",
        "3/8\"-24",
        "7/16\"-20",
        "1/2\"-20",
        "9/16\"-18",
        "5/8\"-18",
        "3/4\"-16",
        "7/8\"-14",
        "1\"-12"
      ]
    },
    {
      "label": "UNEF",
      "short": "UNEF",
      "note": "Unified National Extra Fine. Other sizes are available on request.",
      "sizes": [
        "1/4\"-32",
        "5/16\"-32",
        "3/8\"-32",
        "7/16\"-28",
        "1/2\"-28",
        "9/16\"-24",
        "5/8\"-24",
        "3/4\"-20"
      ]
    },
    {
      "label": "BSW",
      "short": "BSW",
      "note": "British Standard Whitworth, imperial coarse thread.",
      "sizes": [
        "1/8\"",
        "3/16\"",
        "1/4\"",
        "5/16\"",
        "3/8\"",
        "7/16\"",
        "1/2\"",
        "9/16\"",
        "5/8\"",
        "3/4\"",
        "7/8\"",
        "1\"",
        "1-1/8\"",
        "1-1/4\""
      ]
    },
    {
      "label": "BSF",
      "short": "BSF",
      "note": "British Standard Fine, imperial fine pitch thread.",
      "sizes": [
        "1/4\"",
        "5/16\"",
        "3/8\"",
        "7/16\"",
        "1/2\"",
        "9/16\"",
        "5/8\"",
        "3/4\"",
        "7/8\"",
        "1\""
      ]
    },
    {
      "label": "BSP / G",
      "short": "BSP (G)",
      "note": "British Standard Pipe, parallel.",
      "sizes": [
        "1/8\"",
        "1/4\"",
        "3/8\"",
        "1/2\"",
        "5/8\"",
        "3/4\"",
        "1\"",
        "1-1/4\"",
        "1-1/2\"",
        "2\"",
        "2-1/2\"",
        "3\""
      ]
    },
    {
      "label": "BSPT",
      "short": "BSPT",
      "note": "British Standard Pipe, taper. Other sizes are available on request.",
      "sizes": [
        "1/8\"",
        "1/4\"",
        "3/8\"",
        "1/2\"",
        "3/4\"",
        "1\"",
        "1-1/4\"",
        "1-1/2\"",
        "2\""
      ]
    },
    {
      "label": "NPT",
      "short": "NPT",
      "note": "National Pipe Taper.",
      "sizes": [
        "1/16\"",
        "1/8\"",
        "1/4\"",
        "3/8\"",
        "1/2\"",
        "3/4\"",
        "1\"",
        "1-1/4\"",
        "1-1/2\"",
        "2\"",
        "2-1/2\"",
        "3\""
      ]
    },
    {
      "label": "PG",
      "short": "PG",
      "note": "Panzer-Gewinde, for cable glands and conduit.",
      "sizes": [
        "PG7",
        "PG9",
        "PG11",
        "PG13.5",
        "PG16",
        "PG21",
        "PG29",
        "PG36",
        "PG42"
      ]
    }
  ]
}
];

export const products: Product[] = [...insizeProducts.map((p) => ({ ...p, ...insizeExtra[p.id] })), ...mitutoyoProducts, ...volkelProducts];

export const byId = (id: string) => products.find((p) => p.id === id)!;

/* ───────── Brands ───────── */
export type Brand = { id: string; name: string; logo?: string; live?: boolean };
export const brands: Brand[] = [
  { id: "insize", name: "Insize", logo: "/brands/insize.png", live: true },
  { id: "mitutoyo", name: "Mitutoyo", logo: "/brands/mitutoyo.png", live: true },
  { id: "volkel", name: "Völkel", logo: "/brands/volkel.png", live: true },
  { id: "mitsubishi", name: "Mitsubishi", logo: "/brands/mitsubhishi.jpg" },
  { id: "kyocera", name: "Kyocera", logo: "/brands/kyocera.jpg" },
  { id: "loctite", name: "Loctite", logo: "/brands/loctite.jpg" },
  { id: "kprix", name: "KPRIX", logo: "/brands/kprix.jpg" },
  { id: "kristeel", name: "Kristeel", logo: "/brands/kristeel.jpg" },
  { id: "lyon", name: "Lyon", logo: "/brands/lyon.jpg" },
  { id: "magicut", name: "Magicut", logo: "/brands/magicut.jpg" },
  { id: "miranda", name: "Miranda", logo: "/brands/miranda.jpg" },
];

export const comingSoon = [
  { name: "Gear cutters", img: "/img/GEAR-CUTTER.png" },
  { name: "Tool bits and holders", img: "/img/TOOL-BIT-HOLDER-SLR.png" },
  { name: "Parting tools", img: "/img/PARTING-TOOL-BIT.png" },
  { name: "Drill chucks", img: "/img/drill-chucks.png" },
  { name: "Chuck jaws", img: "/img/4-jaw-self-centering.png" },
  { name: "Drill bits", img: "/img/yg1drill_869x869-2-600x600.png" },
  { name: "Reamers", img: "/img/hand-reamer.png" },
  { name: "Carbide tools", img: "/img/CARBIDE_TOOL_BIT-removebg-preview.png" },
];
export const comingSoonCategories = comingSoon.map((c) => c.name);

/* ───────── Hero ───────── */
export const heroPicks = ["3203", "1108", "2103", "6201", "1312", "3109"];

/* ───────── Which tool ───────── */
export const finder: { q: string; ids: string[]; tip: string }[] = [
  { q: "Outside diameter of a shaft", ids: ["3203", "3109", "1108"], tip: "A micrometer reads finer than a caliper (0.01 mm against 0.02 mm). Pick the 25 mm range that covers your size." },
  { q: "Bore or inside diameter", ids: ["2322", "3222", "4206"], tip: "Bore gauge for repeat checks, tubular micrometer for big bores, telescoping gauge to transfer a size to a micrometer." },
  { q: "Quick size on the shop floor", ids: ["1108", "1312", "1205"], tip: "A caliper does outside, inside, depth and step with one tool. Digital for quick reading, dial for rough handling, vernier if you want no battery." },
  { q: "Depth of a hole, slot or step", ids: ["1240", "1108", "1205"], tip: "A depth gauge sits flat on the top of the feature and drops a rod to the bottom." },
  { q: "Height and layout on a surface plate", ids: ["1150", "1250"], tip: "Digital for direct reading, vernier for no battery. Choose a range above your tallest part." },
  { q: "Runout, flatness and alignment", ids: ["2380", "2301", "2103", "6201"], tip: "Pair an indicator with a magnetic stand. A lever test indicator reaches tight spots." },
  { q: "Thickness of sheet, plate or film", ids: ["2871", "2862", "4809"], tip: "Dial or digital thickness gauge for accuracy, the sheet metal gauge for a fast identification." },
  { q: "Angles and squareness", ids: ["2274", "4790", "2176", "4799"], tip: "Beveled edge square for 90 degrees, protractors for other angles." },
  { q: "Weld size and preparation", ids: ["4832", "4830", "4835", "4839"], tip: "Fillet gauge for leg size, welding gauge for throat and angle, bridge cam for reinforcement and undercut." },
  { q: "Paint and coating thickness", ids: ["4845"], tip: "A wet film comb checks the coat right after it is applied, before it cures." },
];

/* ───────── Guides ───────── */
export const guides = [
  {
    title: "Digital, vernier or dial caliper",
    body: [
      "All three measure outside, inside, depth and step with the same jaws. The difference is how you read them.",
      "Digital: easiest to read, switches between mm and inch, zeros anywhere, needs a battery. Dial: quick to glance at and built shockproof, so it suits a busy bench. Vernier: no battery and very robust, but it takes practice to read.",
      "For general workshop use most buyers pick digital. For rough environments, dial or vernier.",
    ],
  },
  {
    title: "Choosing a micrometer range",
    body: [
      "Outside micrometers come in 25 mm steps: 0 to 25, 25 to 50, 50 to 75 and so on. The part you measure must fall inside the range printed on the frame.",
      "A 0 to 25 mm micrometer cannot measure a 30 mm shaft. For a mixed job, buy a set of ranges or a caliper for the rough size and a micrometer for the final dimension.",
      "For bores wider than a standard inside micrometer, use a tubular inside micrometer with extension rods.",
    ],
  },
  {
    title: "Which weld gauge for which check",
    body: [
      "Fillet gauge: leg size and throat of a fillet weld, convex or concave. Fastest check for repeated fillet welds.",
      "Welding gauge: crown height, fillet throat and joint preparation angles in one tool. Bridge cam gauge: reinforcement height and undercut depth, plus angle slots.",
      "Match the gauge to the weld specification on the drawing, and handle it by the body so the edges stay true.",
    ],
  },
];

/* ───────── Industries ───────── */
export const industries = [
  { name: "Machine shops and toolrooms", text: "Calipers, micrometers and indicators for turned and milled parts.", ids: ["1108", "3203", "2103"] },
  { name: "Welding and fabrication", text: "Weld gauges, squares and protractors for fit-up and inspection.", ids: ["4832", "4835", "2274"] },
  { name: "Quality control and inspection", text: "Height gauges, indicators, stands and bore gauges for first-article and incoming checks.", ids: ["1150", "6201", "2322"] },
  { name: "Coating and sheet metal", text: "Wet film gauges and thickness gauges for paint, plate and sheet.", ids: ["4845", "2871", "4809"] },
];

/* ───────── Testimonials: add real ones here ───────── */
export type Testimonial = { quote: string; name: string; company?: string; when?: string };
/* Taken word for word from public Google reviews of the shop (Google Maps, 4.2 stars from 51 reviews) */
export const reviewStats = { rating: "4.2", count: 51 };
export const testimonials: Testimonial[] = [
  { quote: "Excellent tooling and CNC tools shop price also good", name: "Burhanuddin Faiyaz Patva", when: "2 months ago" },
  { quote: "They are the king of metal cutting tolls with variety of brand and quality and budget. . I loved dealing with them and their solution providing also", name: "Faizul Haque", when: "2 years ago" },
  { quote: "One of the best Machinery equipment suppliers. They stock all sizes of Drill, taps, cutting tools.", name: "Rajneesh Rehncy", company: "Local Guide", when: "3 years ago" },
  { quote: "Available all types of tools use for medium mechanical jobs.", name: "Muhammad Azeem", company: "Local Guide", when: "8 years ago" },
];

/* ───────── FAQ ───────── */
export const faqs = [
  { q: "How do I get a price?", a: "Add the tools to your quote list and send it on WhatsApp or by email. Prices depend on the size and stock, so we reply with a price and availability the same working day." },
  { q: "Do you deliver?", a: "Yes, across the UAE. Orders above AED 500 are delivered free. You are also welcome to collect from our shop in Sharjah." },
  { q: "Where is the shop?", a: "Shop No. 11, Latifa Building, Industrial Area No. 2, Sharjah. Call +971 6 539 6952 or WhatsApp +971 55 237 3623 before you come." },
  { q: "Is every size listed on the site?", a: "No. We list the common sizes for each model. If your size is not shown, send us the model code or the range you need and we will check stock." },
  { q: "Do instruments come with a calibration certificate?", a: "Some Insize models are supplied with the manufacturer's inspection certificate. It is marked on the maker's data sheet. Ask us when you request the quote and we will confirm for your model." },
  { q: "Can you help me choose the right tool?", a: "Yes. Use the Which tool do you need finder on this page, or send us what you are measuring and the tolerance, and we will suggest a model." },
  { q: "Which other brands will you list?", a: "We are adding our other brands to this site: Mitsubishi, Kyocera, Loctite, KPRIX and more. Ask us now if you need something from them." },
];



/* ───────── Al Faiz-style home content ───────── */
export const site = {
  phone: company.phone,
  phoneHref: tel(company.phone),
  mobile: company.mobile,
  email: company.email,
  since: "2002",
};

export const announcements = [
  "Insize and Mitutoyo measuring tools from Sharjah. Same-day quotes.",
  "Free delivery across the UAE on orders over AED 500.",
  "More brands coming soon: Mitsubishi, Kyocera, Loctite and more.",
];

export const heroSlides = [
  { image: "/banners/insize.webp", mobile: "/banners/insize-m.webp", brand: "insize", soon: false, label: "Authorized Insize dealer in UAE", title1: "Genuine Insize tools,", title2: "authorized UAE dealer", text: "Calipers, micrometers, indicators, gauges and more. Genuine Insize stock at our Sharjah shop, with same-day quotes.", name: "Insize products", pid: "1108" },
  { image: "/banners/mitutoyo.webp", mobile: "/banners/mitutoyo-m.webp", brand: "mitutoyo", soon: false, label: "Mitutoyo, made in Japan", title1: "Mitutoyo measuring", title2: "tools, now in Sharjah", text: "Digimatic calipers, micrometers, bore gauges, indicators and height gauges. Ask us for price and stock, with same-day quotes.", name: "Mitutoyo products", pid: "mitutoyo-500-196-30" },
  { image: "", mobile: "", brand: "", soon: true, label: "Next brand", title1: "Next brand", title2: "coming soon", text: "We are adding more brands to this website. Ask us on WhatsApp for anything you need today.", name: "new brands", pid: "" },
];

export const features = [
  { title: "Genuine Insize stock", short: "Supplied by Al Kufah, a dealer since 2002.", icon: "shield" as const },
  { title: "Same-day quotes", short: "Send a list before noon, get a price the same day.", icon: "clock" as const },
  { title: "Help choosing a tool", short: "Tell us what you measure and we suggest the model.", icon: "help" as const },
];

export const featuredIds = ["1108", "3203", "2103", "6201", "2322", "1150", "4832", "2274", "mitutoyo-500-196-30", "mitutoyo-103-137", "mitutoyo-511-723", "mitutoyo-570-402"];

export const brandEdit = [
  { brand: "insize", name: "Insize", tag: "Genuine range", note: "Precision measuring tools: calipers, micrometers, gauges and indicators.", ids: [["1108", "Digital calipers 150 to 300 mm"], ["3203", "Outside micrometers 0 to 800 mm"], ["2103", "Digital dial indicator"]] as [string, string][], live: true },
  { brand: "mitutoyo", name: "Mitutoyo", tag: "Now on this site", note: "Japanese calipers, micrometers, bore gauges, indicators and height gauges. Ask us for price and stock.", ids: [["mitutoyo-500-196-30", "Absolute Digimatic calipers 150 to 300 mm"], ["mitutoyo-103-137", "Outside micrometers 0 to 100 mm"], ["mitutoyo-511-723", "Bore gauges 10 to 250 mm"]] as [string, string][], live: true },
  { brand: "volkel", name: "Völkel", tag: "Now on this site", note: "German threading tools: hand taps in metric, imperial and pipe threads. More of the range is being added.", ids: [["volkel-hand-taps", "Hand tap sets, 11 thread types"]] as [string, string][], live: true },
  { brand: "mitsubishi", tag: "Coming soon", name: "Mitsubishi", note: "Carbide inserts and cutting tools. Being added to this site.", ids: [] as [string, string][], live: false },
  { brand: "kyocera", tag: "Coming soon", name: "Kyocera", note: "Turning and milling inserts. Being added to this site.", ids: [] as [string, string][], live: false },
  { brand: "loctite", tag: "Coming soon", name: "Loctite", note: "Industrial adhesives and sealants. Being added to this site.", ids: [] as [string, string][], live: false },
];

export const industryCards = [
  { title: "Manufacturing", text: "Measuring tools for turned and milled parts.", image: "/photo/ind-manufacturing.jpg" },
  { title: "Machine shops", text: "Calipers, micrometers and indicators for the toolroom.", image: "/photo/ind-machine-shops.jpg" },
  { title: "Fabrication", text: "Weld gauges, squares and protractors for fit-up.", image: "/photo/ind-fabrication.jpg" },
  { title: "Construction", text: "Gauges and tools for site and structural work.", image: "/photo/ind-construction.jpg" },
];

export const guideRows = [
  { q: "Digital, vernier or dial caliper?", a: "Digital for easy reading, dial for rough handling, vernier if you want no battery." },
  { q: "Which micrometer range do I need?", a: "Pick the 25 mm step that covers your size: 0 to 25, 25 to 50, and so on." },
  { q: "Which weld gauge for which check?", a: "Fillet gauge for leg size, welding gauge for throat and angle, bridge cam for reinforcement and undercut." },
  { q: "How do I measure a large bore?", a: "Tubular inside micrometer with extension rods, or a bore gauge for repeat checks." },
  { q: "What holds an indicator on the bench?", a: "A magnetic stand: 60 kgf for bench work, the articulated 80 kgf stand for awkward angles." },
];
