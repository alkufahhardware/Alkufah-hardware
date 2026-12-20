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
  | "depth-thickness" | "height-gauges" | "indicators" | "magnetic-stands" | "squares-protractors" | "gauges" | "threading-tools" | "end-mills" | "tool-bits" | "reamers" | "drilling-tools";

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
  { id: "end-mills", name: "End mills", line: "HSS cobalt and carbide milling cutters" },
  { id: "tool-bits", name: "Tool bits", line: "HSS and carbide lathe tool bits" },
  { id: "reamers", name: "Reamers", line: "Hand, machine and adjustable reamers" },
  { id: "drilling-tools", name: "Drill bits and chucks", line: "Drill bits, drill chucks and arbors" },
];

/* ───────── Products ───────── */
export type BrandId = "insize" | "mitutoyo" | "volkel" | "edgehoge";
export type SizeGroup = { label: string; short: string; note?: string; sizes: string[]; img?: string };

export type Product = {
  id: string;           // also the image file name
  code: string;         // maker model number
  brand?: BrandId;      // missing means Insize
  name: string;
  cat: CategoryId;
  short: string;
  sizes?: string[];
  groupWord?: string;         // what the first step is called, default "thread type"
  flutes?: string[];           // optional flute count choice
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

export const brandName = (p: { brand?: BrandId }) => (p.brand === "mitutoyo" ? "Mitutoyo" : p.brand === "volkel" ? "Volkel" : p.brand === "edgehoge" ? "Edge Hoge" : "Insize");

/* Brand colours, from each maker's logo. Set on a wrapper so bg-accent / text-accent take the brand colour. */
export const brandColors: Record<BrandId, { accent: string; soft: string }> = {
  insize: { accent: "#006848", soft: "#dcefe7" },
  mitutoyo: { accent: "#d94a00", soft: "#fdeadc" },
  volkel: { accent: "#111111", soft: "#ececec" },
  edgehoge: { accent: "#a67c00", soft: "#fff6b8" },
};
export const brandInfo: Record<BrandId, { name: string; logo: string; origin: string; line: string; text: string }> = {
  insize: { name: "Insize", logo: "/brands/insize.png", origin: "Authorized Insize dealer in the UAE", line: "Precision measuring tools", text: "Calipers, micrometers, indicators, height and bore gauges, squares, protractors and welding gauges. Genuine Insize stock at our Sharjah shop, with same-day quotes." },
  mitutoyo: { name: "Mitutoyo", logo: "/brands/mitutoyo.png", origin: "Made in Japan", line: "Japanese precision measuring tools", text: "Absolute Digimatic calipers, micrometers, bore gauges, dial and test indicators, height gauges and magnetic stands. Ask us for price and stock, with same-day quotes." },
  edgehoge: { name: "Edge Hoge", logo: "/brands/edgehoge.png", origin: "Edge Hoge, cutting tools", line: "Cutting tools", text: "End mills, tool bits, taps, reamers, drill bits and chucks for workshops and machining centres. Ask us for price and stock, with same-day quotes." },
  volkel: { name: "Volkel", logo: "/brands/volkel.png", origin: "Made in Germany", line: "Threading tools", text: "Hand taps, machine taps, dies, tap and die handles and complete sets in metric, imperial and pipe threads. Ask us for price and stock, with same-day quotes." },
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
      "Volkel hand tap sets are made for accurate internal thread cutting in steel, stainless steel, aluminium, brass, copper and other machinable metals. They are built for professional engineering and industrial work: reliable cutting, accurate thread profiles and consistent results in the workshop, in maintenance and on the production floor.",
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
      "volkel",
      "metric",
      "UNC",
      "BSP",
      "NPT"
    ],
    "img": "/products/volkel-hand-taps.jpg",
    "imgs": [
      "/products/volkel-hand-taps-2.jpg",
      "/products/volkel-hand-taps-3.jpg"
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
  },
  {
    "id": "volkel-machine-taps",
    "code": "",
    "brand": "volkel",
    "name": "Machine taps",
    "cat": "threading-tools",
    "short": "Precision machine taps for cutting internal threads on tapping machines, CNC machines, machining centres and drilling machines, in metric, imperial and pipe threads.",
    "about": [
      "Volkel machine taps are made for accurate, efficient internal thread production on tapping machines, CNC machines, machining centres, drilling machines and other industrial equipment. They give consistent thread quality, reliable cutting and good dimensional accuracy.",
      "The range covers Metric, Metric Fine, UNC, UNF, UNEF, BSW, BSF, G (BSP), Rc (BSPT), NPT and PG threads, with left-hand versions in selected standards. They come in different cutting geometries, lengths, tolerances and surface treatments for through holes and blind holes. Pick a thread type below to see the sizes we can quote."
    ],
    "features": [
      "Built for machine use: Tapping machines, CNC, machining centres and drilling machines",
      "Metric and imperial coverage: Coarse, fine and extra-fine pitches in one range",
      "Through holes and blind holes: Different cutting geometries to suit the hole",
      "Consistent thread quality: Reliable cutting and accurate dimensions",
      "Surface treatments: Bright and treated finishes, depending on the series",
      "Left-hand threads: Available in selected standards",
      "Wide size range: M1 × 0.25 up to M52 × 5.0 in metric coarse"
    ],
    "specs": [
      [
        "Machine types",
        "Tapping, CNC, drilling, machining centres"
      ],
      [
        "Thread types",
        "11, from Metric to PG"
      ],
      [
        "Metric range",
        "M1 × 0.25 to M52 × 5.0"
      ],
      [
        "Left-hand",
        "Selected standards"
      ],
      [
        "Holes",
        "Through and blind"
      ],
      [
        "Surface",
        "Bright and treated"
      ],
      [
        "Standards",
        "ISO, DIN, ANSI, BS, JIS"
      ],
      [
        "Origin",
        "Made in Germany"
      ]
    ],
    "uses": [
      [
        "General engineering",
        "Mechanical workshops and production."
      ],
      [
        "Automotive",
        "Vehicle and component manufacturing."
      ],
      [
        "Machining",
        "CNC and machining centre tapping."
      ],
      [
        "Hydraulics and pneumatics",
        "Threads in fluid power equipment."
      ],
      [
        "Metal fabrication",
        "Fabrication and production lines."
      ],
      [
        "Electrical",
        "Cable gland and conduit threads (PG)."
      ],
      [
        "Pipe fittings",
        "Pipe threads (G, Rc, NPT)."
      ],
      [
        "Maintenance",
        "Toolrooms and maintenance departments."
      ]
    ],
    "tags": [
      "tap",
      "taps",
      "machine tap",
      "spiral flute",
      "thread",
      "threading",
      "tapping",
      "volkel",
      "volkel",
      "CNC"
    ],
    "img": "/products/volkel-machine-taps.jpg",
    "imgs": [
      "/products/volkel-machine-taps-2.jpg",
      "/products/volkel-machine-taps-3.jpg"
    ],
    "sizeGroups": [
      {
        "label": "Metric Coarse (M)",
        "short": "Metric Coarse",
        "note": "ISO metric thread, standard coarse pitch. M1 × 0.25 up to M52 × 5.0.",
        "sizes": [
          "M1 × 0.25",
          "M1.1 × 0.25",
          "M1.2 × 0.25",
          "M1.4 × 0.3",
          "M1.6 × 0.35",
          "M1.7 × 0.35",
          "M1.8 × 0.35",
          "M2 × 0.4",
          "M2.3 × 0.4",
          "M2.5 × 0.45",
          "M2.6 × 0.45",
          "M3 × 0.5",
          "M3.5 × 0.6",
          "M4 × 0.7",
          "M4.5 × 0.75",
          "M5 × 0.8",
          "M6 × 1.0",
          "M7 × 1.0",
          "M8 × 1.25",
          "M9 × 1.25",
          "M10 × 1.5",
          "M11 × 1.5",
          "M12 × 1.75",
          "M14 × 2.0",
          "M16 × 2.0",
          "M18 × 2.5",
          "M20 × 2.5",
          "M22 × 2.5",
          "M24 × 3.0",
          "M27 × 3.0",
          "M30 × 3.5",
          "M33 × 3.5",
          "M36 × 4.0",
          "M39 × 4.0",
          "M42 × 4.5",
          "M45 × 4.5",
          "M48 × 5.0",
          "M52 × 5.0"
        ]
      },
      {
        "label": "Metric Fine (MF)",
        "short": "Metric Fine",
        "note": "Fine pitch metric thread.",
        "sizes": [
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
          "M18 × 1.5",
          "M20 × 1.0",
          "M20 × 1.5",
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
        "note": "Unified National Extra Fine.",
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
        "label": "G (BSP)",
        "short": "BSP (G)",
        "note": "British Standard Pipe, parallel.",
        "sizes": [
          "G 1/8",
          "G 1/4",
          "G 3/8",
          "G 1/2",
          "G 5/8",
          "G 3/4",
          "G 1",
          "G 1-1/4",
          "G 1-1/2",
          "G 2"
        ]
      },
      {
        "label": "Rc (BSPT)",
        "short": "BSPT (Rc)",
        "note": "British Standard Pipe, taper.",
        "sizes": [
          "Rc 1/8",
          "Rc 1/4",
          "Rc 3/8",
          "Rc 1/2",
          "Rc 3/4",
          "Rc 1",
          "Rc 1-1/4",
          "Rc 1-1/2"
        ]
      },
      {
        "label": "NPT",
        "short": "NPT",
        "note": "National Pipe Taper. Other sizes are available.",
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
          "2\""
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
  },
  {
    "id": "volkel-dies",
    "code": "",
    "brand": "volkel",
    "name": "Dies",
    "cat": "threading-tools",
    "short": "Round dies and hexagon die nuts for cutting external threads on bolts, rods, shafts and pipes, in metric, imperial and pipe threads.",
    "about": [
      "Volkel dies cut accurate external threads on bolts, rods, shafts, pipes and other round workpieces. They are made for professional engineering, machining, maintenance and industrial work, with reliable cutting and consistent thread profiles.",
      "The range includes solid round dies (Form B), split adjustable round dies (Form A), hexagon die nuts and square dies, in HSS, HSS-E and HSSE-VAP. It covers Metric, Metric Fine, UNC, UNF, UNEF, BSW, BSF, G (BSP), R (BSPT), NPT and PG threads, plus selected left-hand dies. Pick a thread type below to see the sizes we can quote."
    ],
    "features": [
      "Round dies, Form B (solid): General threading and production work",
      "Round dies, Form A (split): Adjust the cutting diameter for finishing and correction",
      "Hexagon die nuts: Turned with a spanner, to repair damaged threads in tight spots",
      "Cutting grades: HSS, HSS-E (cobalt) and HSSE-VAP (steam tempered)",
      "Metric and imperial coverage: Coarse, fine and extra-fine pitches",
      "Pipe and conduit threads: G (BSP), R (BSPT), NPT and PG",
      "Left-hand threads: Selected left-hand dies on request"
    ],
    "specs": [
      [
        "Die types",
        "Round (solid, split), hex nut, square"
      ],
      [
        "Thread types",
        "11, from Metric to PG"
      ],
      [
        "Tool grades",
        "HSS, HSS-E, HSSE-VAP"
      ],
      [
        "Left-hand",
        "Selected sizes"
      ],
      [
        "Metric range",
        "M0.8 to M100"
      ],
      [
        "Standards",
        "DIN 223, DIN EN 22568, DIN 382"
      ],
      [
        "Surface",
        "Bright, steam tempered (VAP)"
      ],
      [
        "Origin",
        "Made in Germany"
      ]
    ],
    "uses": [
      [
        "General engineering",
        "Mechanical workshops and machining."
      ],
      [
        "Automotive",
        "Vehicle and component manufacturing."
      ],
      [
        "Machinery maintenance",
        "Industrial equipment upkeep."
      ],
      [
        "Hydraulics and pneumatics",
        "Threads on fluid power parts."
      ],
      [
        "Metal fabrication",
        "Production and fabrication."
      ],
      [
        "Thread repair",
        "Restoring damaged external threads."
      ],
      [
        "Electrical",
        "Conduit and cable gland threads (PG)."
      ],
      [
        "Pipe fittings",
        "External pipe threads."
      ]
    ],
    "tags": [
      "die",
      "dies",
      "round die",
      "hexagon die",
      "thread",
      "threading",
      "external thread",
      "volkel",
      "volkel",
      "metric",
      "UNC",
      "BSP"
    ],
    "img": "/products/volkel-dies.jpg",
    "imgs": [
      "/products/volkel-dies-2.jpg",
      "/products/volkel-dies-3.jpg"
    ],
    "sizeGroups": [
      {
        "label": "Metric Coarse (M)",
        "short": "Metric Coarse",
        "note": "ISO metric thread. M0.8 to M100 depending on the die series.",
        "sizes": [
          "M0.8",
          "M1",
          "M1.2",
          "M1.4",
          "M1.6",
          "M1.8",
          "M2",
          "M2.2",
          "M2.5",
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
          "M60",
          "M64",
          "M68",
          "M72",
          "M76",
          "M80",
          "M90",
          "M100"
        ]
      },
      {
        "label": "Metric Fine (MF)",
        "short": "Metric Fine",
        "note": "Fine pitch metric thread. Sizes up to M110 × 4.0 on request.",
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
          "M24 × 1.5",
          "M27 × 1.0",
          "M27 × 2.0",
          "M30 × 1.0",
          "M30 × 2.0"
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
        "note": "Unified National Extra Fine.",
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
        "note": "British Standard Whitworth, imperial coarse thread. Larger sizes are available.",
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
        "label": "G (BSP)",
        "short": "BSP (G)",
        "note": "British Standard Pipe, parallel.",
        "sizes": [
          "G 1/8",
          "G 1/4",
          "G 3/8",
          "G 1/2",
          "G 5/8",
          "G 3/4",
          "G 1",
          "G 1-1/4",
          "G 1-1/2",
          "G 2"
        ]
      },
      {
        "label": "R (BSPT)",
        "short": "BSPT (R)",
        "note": "British Standard Pipe, taper.",
        "sizes": [
          "R 1/8",
          "R 1/4",
          "R 3/8",
          "R 1/2",
          "R 3/4",
          "R 1",
          "R 1-1/4",
          "R 1-1/2"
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
          "2\""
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
  },
  {
    "id": "volkel-tap-handles",
    "code": "",
    "brand": "volkel",
    "name": "Tap handles and wrenches",
    "cat": "threading-tools",
    "short": "Adjustable tap wrenches, ratchet tap holders and tap extensions for turning hand taps by hand.",
    "about": [
      "Volkel tap wrenches hold the square shank of a hand tap and give you controlled turning force and good alignment while you cut an internal thread. They are made for workshops, engineering, maintenance and industrial work.",
      "The adjustable tap wrenches follow DIN 1814, in sizes No. 0 to No. 9 for tap squares from 2.0 mm to 50 mm. They come in steel and in lighter zinc die-cast. Ratchet tap holders (square capacity 2.4 to 8.0 mm, for M3 to M12 taps) work in tight spaces, and tap extensions (DIN 377, 2.1 to 32 mm) reach deep or recessed holes. Choose the size below; ask us for ratchet holders and extensions."
    ],
    "features": [
      "Adjustable jaws: Fit different tap square sizes",
      "Steel and zinc die-cast: Robust steel for regular use, lighter zinc for occasional work",
      "Sizes No. 0 to No. 9: Square capacity from 2.0 mm to 50 mm",
      "Ratchet tap holders: For tight spaces, right and left hand, reversible",
      "Tap extensions: DIN 377, to reach deep and recessed holes",
      "Controlled manual operation: Handles made for steady turning",
      "Made to DIN: DIN 1814 wrenches, DIN 377 extensions"
    ],
    "specs": [
      [
        "Wrench sizes",
        "No. 0 to No. 9"
      ],
      [
        "Square capacity",
        "2.0 to 50 mm"
      ],
      [
        "Materials",
        "Steel, zinc die-cast"
      ],
      [
        "Standard",
        "DIN 1814"
      ],
      [
        "Ratchet holder",
        "2.4 to 8.0 mm square"
      ],
      [
        "Extensions",
        "DIN 377, 2.1 to 32 mm"
      ],
      [
        "Taps covered",
        "M1 to M110"
      ],
      [
        "Origin",
        "Made in Germany"
      ]
    ],
    "uses": [
      [
        "Workshops",
        "Mechanical engineering and metalworking."
      ],
      [
        "Automotive",
        "Maintenance and repair."
      ],
      [
        "Machinery maintenance",
        "Industrial equipment upkeep."
      ],
      [
        "Toolrooms",
        "Toolrooms and maintenance departments."
      ],
      [
        "Deep holes",
        "Tap extensions for recessed threads."
      ],
      [
        "Tight spaces",
        "Ratchet holders where a wrench cannot turn."
      ]
    ],
    "tags": [
      "tap wrench",
      "tap handle",
      "t handle",
      "ratchet",
      "tap holder",
      "tap extension",
      "wrench",
      "volkel",
      "volkel",
      "DIN 1814"
    ],
    "img": "/products/volkel-tap-handles.jpg",
    "imgs": [
      "/products/volkel-tap-handles-2.jpg"
    ],
    "groupWord": "material",
    "sizeGroups": [
      {
        "label": "Steel adjustable",
        "short": "Steel wrench",
        "note": "Robust, for regular workshop use and large taps. Suits metric taps as shown.",
        "sizes": [
          "M1–M8 · 130 mm · Art. 14000",
          "M1–M10 · 188 mm · Art. 14010",
          "M1–M12 · 215 mm · Art. 14015",
          "M4–M12 · 280 mm · Art. 14020",
          "M5–M20 · 380 mm · Art. 14030",
          "M11–M27 · 500 mm · Art. 14040",
          "M13–M32 · 700 mm · Art. 14050",
          "M18–M42 · 1,000 mm · Art. 14060",
          "M27–M52 · 1,250 mm · Art. 14070",
          "M27–M64 · 1,250 mm · Art. 14080",
          "M39–M110 · 1,300 mm · Art. 14090"
        ]
      },
      {
        "label": "Zinc die-cast adjustable",
        "short": "Zinc wrench",
        "note": "Lighter, for general and occasional threading. Suits metric taps as shown.",
        "sizes": [
          "M1–M8 · 130 mm · Art. 13000",
          "M1–M10 · 176 mm · Art. 13010",
          "M1–M12 · 176 mm · Art. 13015",
          "M4–M12 · 280 mm · Art. 13020",
          "M5–M20 · 380 mm · Art. 13030",
          "M11–M27 · 505 mm · Art. 13040",
          "M13–M32 (long) · 700 mm · Art. 13050"
        ]
      }
    ]
  },
  {
    "id": "volkel-die-handles",
    "code": "",
    "brand": "volkel",
    "name": "Die handles (die stocks)",
    "cat": "threading-tools",
    "short": "Die stocks that hold round threading dies for cutting external threads by hand, in zinc die-cast, steel and inch sizes.",
    "about": [
      "Volkel die handles, also called die stocks or die holders, hold a round die firmly and guide it while you cut an external thread on a rod, bolt or shaft. They give stable, controlled turning force and good alignment.",
      "The range has zinc die-cast die stocks (DIN 225, 13 metric sizes), steel die stocks for larger dies up to 160 mm, and inch die stocks with 3 clamping screws. They fit round dies made to DIN 223 and DIN EN 22568. Choose the size below."
    ],
    "features": [
      "Zinc die-cast die stocks: Light, for general threading, 16 to 65 mm dies",
      "Steel die stocks: Strong, for large dies from 45 to 160 mm",
      "Inch die stocks: 3 clamping screws, 13/16\" to 4\" dies",
      "Secure clamping: Several fixing screws hold the die",
      "Long handles: For steady manual threading",
      "Made to DIN: DIN 225, DIN EN 22568, DIN 223 dies",
      "Many sizes: 39 die stock sizes listed"
    ],
    "specs": [
      [
        "Types",
        "Zinc die-cast, steel, inch"
      ],
      [
        "Die sizes",
        "16 to 160 mm, 13/16\" to 4\""
      ],
      [
        "Standards",
        "DIN 225, DIN EN 22568"
      ],
      [
        "Fits dies",
        "DIN 223 round dies"
      ],
      [
        "Zinc range",
        "16 × 5 to 65 × 25 mm"
      ],
      [
        "Steel range",
        "45 × 18 to 160 × 25 mm"
      ],
      [
        "Inch range",
        "13/16\" to 4\""
      ],
      [
        "Origin",
        "Made in Germany"
      ]
    ],
    "uses": [
      [
        "Workshops",
        "Engineering and metalworking."
      ],
      [
        "Automotive",
        "Maintenance and repair."
      ],
      [
        "Machinery maintenance",
        "Industrial equipment upkeep."
      ],
      [
        "Manufacturing",
        "Production and assembly."
      ],
      [
        "Toolrooms",
        "Toolrooms and maintenance departments."
      ],
      [
        "Thread repair",
        "Restoring external threads on rods, bolts and shafts."
      ]
    ],
    "tags": [
      "die stock",
      "die handle",
      "die holder",
      "die wrench",
      "thread",
      "external thread",
      "volkel",
      "volkel",
      "DIN 225"
    ],
    "img": "/products/volkel-die-handles.jpg",
    "groupWord": "type",
    "sizeGroups": [
      {
        "label": "Zinc die-cast (DIN 225)",
        "short": "Zinc die stock",
        "note": "Light, for general threading. Die size is diameter × thickness.",
        "sizes": [
          "16 × 5 mm · 160 mm · Art. 15001",
          "20 × 5 mm · 200 mm · Art. 15002",
          "20 × 7 mm · 200 mm · Art. 15003",
          "25 × 9 mm · 224 mm · Art. 15004",
          "30 × 11 mm · 280 mm · Art. 15005",
          "38 × 10 mm · 315 mm · Art. 15006",
          "38 × 14 mm · 315 mm · Art. 15007",
          "45 × 14 mm · 450 mm · Art. 15008",
          "45 × 18 mm · 450 mm · Art. 15009",
          "55 × 16 mm · 560 mm · Art. 15010",
          "55 × 22 mm · 560 mm · Art. 15011",
          "65 × 18 mm · 630 mm · Art. 15012",
          "65 × 25 mm · 630 mm · Art. 15013"
        ]
      },
      {
        "label": "Steel (DIN 225)",
        "short": "Steel die stock",
        "note": "Strong, for large dies. Die size is diameter × thickness.",
        "sizes": [
          "45 × 18 mm · 450 mm · Art. 15209",
          "55 × 22 mm · 560 mm · Art. 15211",
          "65 × 25 mm · 630 mm · Art. 15213",
          "75 × 20 mm · 800 mm · Art. 15214",
          "75 × 30 mm · 800 mm · Art. 15215",
          "90 × 22 mm · 900 mm · Art. 15216",
          "90 × 36 mm · 900 mm · Art. 15217",
          "105 × 22 mm · 975 mm · Art. 15218",
          "105 × 36 mm · 975 mm · Art. 15219",
          "120 × 22 mm · 956 mm · Art. 15220",
          "120 × 36 mm · 956 mm · Art. 15221",
          "130 × 25 mm · 966 mm · Art. 15222",
          "130 × 36 mm · 966 mm · Art. 15223",
          "140 × 22 mm · 976 mm · Art. 15224",
          "150 × 25 mm · 986 mm · Art. 15226",
          "160 × 25 mm · 996 mm · Art. 15228"
        ]
      },
      {
        "label": "Inch, 3 screws",
        "short": "Inch die stock",
        "note": "For inch-size round dies, held with three clamping screws.",
        "sizes": [
          "13/16\" · 200 mm · Art. 15520",
          "1\" · 224 mm · Art. 15525",
          "1-5/16\" · 270 mm · Art. 15533",
          "1-1/2\" · 315 mm · Art. 15538",
          "2\" · 560 mm · Art. 15550",
          "2-1/4\" · 560 mm · Art. 15557",
          "2-1/2\" · 630 mm · Art. 15563",
          "3\" · 900 mm · Art. 15576",
          "3-1/2\" · 900 mm · Art. 15588",
          "4\" · 1,000 mm · Art. 15599"
        ]
      }
    ]
  },
  {
    "id": "volkel-tap-die-sets",
    "code": "",
    "brand": "volkel",
    "name": "Tap and die sets",
    "cat": "threading-tools",
    "short": "Complete thread cutting sets with hand taps, round dies, wrenches and die stock in a storage case, for internal and external threads.",
    "about": [
      "Volkel tap and die sets bring hand taps and round dies, with the holders and accessories you need, into one storage case. Taps cut internal threads in pre-drilled holes and dies cut external threads on rods, shafts and bolts. The sets suit workshops, maintenance departments and engineering shops.",
      "Sets come in metal cases and wooden cases, in three size ranges: M3 to M12, M5 to M20 and M6 to M24. Cutting tools are HSS-G (ground) or HSS-E (cobalt) depending on the set. Ask us for the contents and piece count of the set you need."
    ],
    "features": [
      "Internal and external threading: Hand taps and round dies in one case",
      "Holders included: Adjustable tap wrench and die stock",
      "Two and three-piece tap configurations: Depends on the set",
      "Metric or inch sizes: Depending on the assortment",
      "Precision-ground tools: HSS-G or HSS-E (cobalt)",
      "Organised storage: Metal or wooden case keeps everything together",
      "Three size ranges: M3 to M12, M5 to M20, M6 to M24"
    ],
    "specs": [
      [
        "Size ranges",
        "M3–M12, M5–M20, M6–M24"
      ],
      [
        "Contents",
        "Taps, dies, wrench, die stock"
      ],
      [
        "Tool grades",
        "HSS-G, HSS-E"
      ],
      [
        "Cases",
        "Metal, wooden"
      ],
      [
        "Tap configuration",
        "2-piece or 3-piece"
      ],
      [
        "Thread systems",
        "Metric, inch, pipe (by set)"
      ],
      [
        "Extras",
        "Twist drills in some sets"
      ],
      [
        "Origin",
        "Made in Germany"
      ]
    ],
    "uses": [
      [
        "Workshops",
        "General engineering and metalworking."
      ],
      [
        "Automotive",
        "Mechanical and vehicle repair."
      ],
      [
        "Maintenance",
        "Industrial equipment upkeep."
      ],
      [
        "Assembly",
        "Manufacturing and assembly work."
      ],
      [
        "Thread repair",
        "Worn or damaged threads."
      ],
      [
        "Pipe work",
        "Pipe fitting and installation."
      ]
    ],
    "tags": [
      "tap and die set",
      "tap die set",
      "threading set",
      "thread cutting set",
      "kit",
      "taps",
      "dies",
      "volkel",
      "volkel",
      "M3-M12",
      "M6-M24"
    ],
    "img": "/products/volkel-tap-die-sets.jpg",
    "imgs": [
      "/products/volkel-tap-die-sets-2.jpg",
      "/products/volkel-tap-die-sets-3.jpg"
    ],
    "sizes": [
      "M3–M12 set",
      "M5–M20 set",
      "M6–M24 set"
    ]
  }
];

const edgehogeProducts: Product[] = [
  {
    "id": "edgehoge-hss-co-end-mills",
    "flutes": ["2 flute", "3 flute", "4 flute"],
    "code": "",
    "brand": "edgehoge",
    "name": "HSS cobalt end mills",
    "cat": "end-mills",
    "short": "HSS cobalt end mills in 2, 3 and 4 flute, single-end and flat-end designs, for milling steel, stainless steel and cast iron.",
    "about": [
      "Edge Hoge HSS cobalt end mills are precision milling cutters made from high-speed steel alloyed with cobalt, for good hardness, strength, heat resistance and wear resistance. They are made for demanding metalworking: steady cutting, accurate material removal and dependable performance.",
      "The cobalt makes them suitable for stainless steel, carbon steel, alloy steel, cast iron and other hard-to-machine materials. They come in different diameters, flute counts and cutting designs, for conventional milling machines, CNC machining centres and general workshop use."
    ],
    "features": [
      "Cobalt alloy construction: Better hot hardness, strength and edge wear resistance",
      "Heat resistance: Holds up at high cutting temperatures",
      "2, 3 and 4 flute: 2 flute for chip clearance when slotting, 4 flute for finishing and side milling",
      "Single-end and flat-end designs: Flat cutting end for slots, pockets and square shoulders",
      "Precision cutting: Accurate dimensions and even material removal",
      "Versatile: Slotting, profiling, pocketing, contouring and side milling",
      "Machine compatibility: Conventional milling machines and CNC machining centres"
    ],
    "specs": [
      [
        "Material",
        "HSS with cobalt alloy"
      ],
      [
        "Flutes",
        "2, 3 and 4 flute"
      ],
      [
        "Designs",
        "Single-end, flat-end"
      ],
      [
        "Machines",
        "Milling machines, CNC"
      ],
      [
        "Suits",
        "Steel, stainless, cast iron"
      ],
      [
        "Brand",
        "Edge Hoge"
      ]
    ],
    "uses": [
      [
        "CNC machining",
        "Machining centres and CNC mills."
      ],
      [
        "Conventional milling",
        "Manual and conventional milling machines."
      ],
      [
        "General workshops",
        "Everyday engineering work."
      ],
      [
        "Tool and die",
        "Tool and die manufacturing."
      ],
      [
        "Metal fabrication",
        "Fabricated parts and profiles."
      ],
      [
        "Automotive",
        "Component manufacturing."
      ],
      [
        "Industrial equipment",
        "Machinery and equipment parts."
      ],
      [
        "Maintenance",
        "Maintenance and repair workshops."
      ]
    ],
    "tags": [
      "end mill",
      "endmill",
      "milling cutter",
      "hss",
      "cobalt",
      "hss co",
      "milling",
      "slotting",
      "edge hoge",
      "edgehoge",
      "flute"
    ],
    "img": "/products/edgehoge-hss-co-end-mills.jpg",
    "sizes": [
      "2 mm (5/64\")",
      "3 mm (1/8\")",
      "4 mm (5/32\")",
      "5 mm (3/16\")",
      "6 mm (1/4\")",
      "8 mm (5/16\")",
      "10 mm (3/8\")",
      "12 mm (1/2\")",
      "14 mm (9/16\")",
      "16 mm (5/8\")",
      "18 mm (11/16\")",
      "20 mm (3/4\")",
      "22 mm (7/8\")",
      "25 mm (1\")"
    ]
  },
  {
    "id": "edgehoge-cnc-carbide-end-mills",
  "flutes": ["2 flute", "3 flute", "4 flute", "5 flute", "6 flute"],
    "groupWord": "end mill type",
    "code": "",
    "brand": "edgehoge",
    "name": "CNC carbide end mills",
    "cat": "end-mills",
    "short": "Solid carbide end mills for CNC milling: flat, ball nose, corner radius, roughing, tapered and engraving.",
    "about": [
      "Edge Hoge CNC solid carbide end mills are made for precision milling, profiling, slotting, pocketing, contouring and surface finishing on CNC milling machines and machining centres. Tungsten carbide gives hardness, rigidity, wear resistance and stable dimensions.",
      "The range covers flat, ball nose, corner radius, roughing, tapered and engraving end mills, in 2 to 6 flutes, with TiN and AlTiN coatings."
    ],
    "features": [
      "Flat end mills: Slots, pockets, shoulders and profiles",
      "Ball nose end mills: 3D contours, moulds and curved surfaces",
      "Corner radius end mills: Stronger cutting edge, R0.2 to R2.0",
      "Tapered and engraving: Angled walls, moulds, V-grooves and fine detail",
      "2 to 6 flutes: Chosen by material and chip clearance",
      "Coatings: TiN and AlTiN for wear and heat resistance"
    ],
    "specs": [
      [
        "Material",
        "Solid tungsten carbide"
      ],
      [
        "Types",
        "Flat, ball nose, corner radius, roughing, tapered, engraving"
      ],
      [
        "Flutes",
        "2, 3, 4, 5 and 6 flute"
      ],
      [
        "Coatings",
        "TiN, AlTiN"
      ],
      [
        "Brand",
        "Edge Hoge"
      ]
    ],
    "uses": [
      [
        "CNC machining",
        "Machining centres and CNC mills."
      ],
      [
        "Mould and die",
        "3D contours and cavities."
      ],
      [
        "Precision engineering",
        "Tight-tolerance parts."
      ],
      [
        "Manufacturing",
        "Production milling."
      ],
      [
        "Steel and stainless",
        "With suitable geometry and coating."
      ],
      [
        "Aluminium and plastics",
        "Sharp, polished flutes."
      ]
    ],
    "tags": [
      "end mill",
      "endmill",
      "carbide",
      "solid carbide",
      "cnc",
      "ball nose",
      "milling cutter",
      "edge hoge",
      "edgehoge",
      "corner radius"
    ],
    "img": "/products/edgehoge-carbide-flat.jpg",
    "sizeGroups": [
      {
        "label": "Flat / square end mill",
        "short": "Flat",
        "note": "Cutting diameter. 2 to 6 flute, depending on the series.",
        "sizes": [
          "0.5 mm",
          "1 mm",
          "1.5 mm",
          "2 mm",
          "2.5 mm",
          "3 mm",
          "3.5 mm",
          "4 mm",
          "5 mm",
          "6 mm",
          "7 mm",
          "8 mm",
          "9 mm",
          "10 mm",
          "11 mm",
          "12 mm",
          "14 mm",
          "16 mm",
          "18 mm",
          "20 mm",
          "22 mm",
          "25 mm"
        ],
        "img": "/products/edgehoge-carbide-flat.jpg"
      },
      {
        "label": "Ball nose end mill",
        "short": "Ball nose",
        "note": "Cutting diameter and ball radius (half the diameter).",
        "sizes": [
          "0.5 mm (R0.25)",
          "1 mm (R0.5)",
          "1.5 mm (R0.75)",
          "2 mm (R1)",
          "2.5 mm (R1.25)",
          "3 mm (R1.5)",
          "4 mm (R2)",
          "5 mm (R2.5)",
          "6 mm (R3)",
          "8 mm (R4)",
          "10 mm (R5)",
          "12 mm (R6)",
          "14 mm (R7)",
          "16 mm (R8)",
          "20 mm (R10)"
        ],
        "img": "/products/edgehoge-carbide-ball.jpg"
      },
      {
        "label": "Corner radius end mill",
        "short": "Corner radius",
        "note": "Corner radius. Available radius depends on the cutting diameter and tool design.",
        "sizes": [
          "R0.2",
          "R0.3",
          "R0.5",
          "R0.8",
          "R1.0",
          "R1.5",
          "R2.0"
        ],
        "img": "/products/edgehoge-carbide-corner.jpg"
      }
    ]
  },
{
  "id": "edgehoge-hss-tool-bits",
  "code": "",
  "brand": "edgehoge",
  "name": "HSS tool bits",
  "cat": "tool-bits",
  "short": "HSS square and rectangular tool bit blanks in M2, M35 and M42 grades, for lathe turning, facing, boring, threading and custom tool grinding.",
  "about": [
    "Edge Hoge HSS tool bits are made from high speed steel, which keeps its hardness at high cutting temperatures and gives good wear resistance, toughness and grindability.",
    "They are used on lathes for turning, facing, boring, threading, grooving and parting, and they can be ground into different cutting shapes for the job."
  ],
  "features": [
    "M2 HSS: Standard grade for general-purpose machining",
    "M35 HSS: About 5% cobalt for better hot hardness and wear resistance",
    "M42 HSS: About 8% cobalt for demanding, heat-heavy cutting",
    "Easy to grind: Shape the edge for turning, boring, threading or form tools",
    "Square and rectangular blanks: For lathe tool holders and tool rooms"
  ],
  "specs": [
    [
      "Material",
      "HSS (M2, M35, M42)"
    ],
    [
      "Shapes",
      "Square, rectangular"
    ],
    [
      "Used for",
      "Turning, facing, boring, threading, grooving"
    ],
    [
      "Brand",
      "Edge Hoge"
    ]
  ],
  "uses": [
    [
      "Lathe turning",
      "Conventional and CNC lathes."
    ],
    [
      "Boring",
      "Internal machining and finishing bores."
    ],
    [
      "Threading",
      "Ground to cut internal and external threads."
    ],
    [
      "Form tools",
      "Custom-ground cutting profiles."
    ],
    [
      "Tool rooms",
      "Maintenance and repair."
    ]
  ],
  "tags": [
    "tool bit",
    "hss",
    "lathe",
    "turning",
    "blank",
    "edge hoge",
    "edgehoge"
  ],
  "img": "/products/edgehoge-hss-tool-bits.jpg",
  "sizeGroups": [
    {
      "label": "Square",
      "short": "Square",
      "note": "Section in mm",
      "sizes": [
        "3 × 3 mm",
        "4 × 4 mm",
        "5 × 5 mm",
        "6 × 6 mm",
        "8 × 8 mm",
        "10 × 10 mm",
        "12 × 12 mm",
        "14 × 14 mm",
        "16 × 16 mm",
        "18 × 18 mm",
        "20 × 20 mm",
        "25 × 25 mm"
      ]
    },
    {
      "label": "Rectangular",
      "short": "Rectangular",
      "note": "Section in mm",
      "sizes": [
        "3 × 6 mm",
        "4 × 8 mm",
        "5 × 10 mm",
        "6 × 12 mm",
        "8 × 16 mm",
        "10 × 20 mm",
        "12 × 25 mm"
      ]
    }
  ],
  "groupWord": "shape"
},
{
  "id": "edgehoge-parting-tool-bits",
  "code": "",
  "brand": "edgehoge",
  "name": "Parting tool bits",
  "cat": "tool-bits",
  "short": "HSS and cobalt HSS parting tool blanks for cut-off and grooving on conventional and CNC lathes.",
  "about": [
    "Edge Hoge parting tool bits are made for cutting off finished or semi-finished parts from bar stock on conventional lathes and CNC turning machines.",
    "They also cut narrow grooves. They come in different widths and cutting shapes, in HSS and cobalt HSS (M35, M42) grades."
  ],
  "features": [
    "HSS parting blanks: General-purpose lathe cut-off",
    "Cobalt HSS (M35, M42): Better hot hardness for demanding cuts",
    "Narrow cutting widths: 1 mm to 8 mm",
    "Can be ground and resharpened: Depending on the tool design"
  ],
  "specs": [
    [
      "Material",
      "HSS, cobalt HSS (M35, M42)"
    ],
    [
      "Use",
      "Cut-off, grooving"
    ],
    [
      "Machines",
      "Conventional and CNC lathes"
    ],
    [
      "Brand",
      "Edge Hoge"
    ]
  ],
  "uses": [
    [
      "Cut-off",
      "Separating parts from bar stock."
    ],
    [
      "Rods",
      "Cutting metal rods and round work."
    ],
    [
      "Grooving",
      "External grooves and narrow slots."
    ],
    [
      "Production",
      "General and CNC turning."
    ]
  ],
  "tags": [
    "parting",
    "cut off",
    "tool bit",
    "lathe",
    "groove",
    "edge hoge",
    "edgehoge"
  ],
  "img": "/products/edgehoge-parting-tool-bits.jpg",
  "sizeGroups": [
    {
      "label": "Cutting width",
      "short": "Width",
      "note": "Cutting width in mm",
      "sizes": [
        "1 mm",
        "1.5 mm",
        "2 mm",
        "2.5 mm",
        "3 mm",
        "4 mm",
        "5 mm",
        "6 mm",
        "8 mm"
      ]
    },
    {
      "label": "Blank section",
      "short": "Blank",
      "note": "Width × height in mm",
      "sizes": [
        "3 × 12 mm",
        "4 × 12 mm",
        "5 × 16 mm",
        "6 × 16 mm",
        "8 × 20 mm",
        "10 × 20 mm"
      ]
    }
  ],
  "groupWord": "size type"
},
{
  "id": "edgehoge-round-tool-bits",
  "code": "",
  "brand": "edgehoge",
  "name": "Round tool bits",
  "cat": "tool-bits",
  "short": "Round HSS, cobalt HSS and solid carbide tool blanks for custom tool grinding, form tools and profiling.",
  "about": [
    "Edge Hoge round tool bits are cylindrical cutting-tool blanks for making and grinding your own cutting tools, form tools and profiling tools.",
    "They come in HSS and cobalt HSS (M35, M42) grades, and in solid carbide for precision tooling."
  ],
  "features": [
    "Round HSS: For custom tool grinding and tool rooms",
    "Round cobalt HSS: M35 and M42 for better hot hardness",
    "Round solid carbide blanks: Precision and special tooling",
    "Different diameters and lengths: By grade and specification"
  ],
  "specs": [
    [
      "Material",
      "HSS, cobalt HSS, solid carbide"
    ],
    [
      "Shape",
      "Round blank"
    ],
    [
      "Brand",
      "Edge Hoge"
    ]
  ],
  "uses": [
    [
      "Custom tools",
      "Cutting-tool manufacturing."
    ],
    [
      "Lathe tools",
      "Tool grinding."
    ],
    [
      "Form tools",
      "Profile and contour tools."
    ],
    [
      "Tool rooms",
      "Maintenance and special machining."
    ]
  ],
  "tags": [
    "round tool bit",
    "blank",
    "hss",
    "carbide",
    "form tool",
    "edge hoge",
    "edgehoge"
  ],
  "img": "/products/edgehoge-round-tool-bits.jpg",
  "sizes": [
    "2 mm",
    "3 mm",
    "4 mm",
    "5 mm",
    "6 mm",
    "8 mm",
    "10 mm",
    "12 mm",
    "14 mm",
    "16 mm",
    "18 mm",
    "20 mm",
    "22 mm",
    "25 mm",
    "30 mm",
    "32 mm"
  ]
},
{
  "id": "edgehoge-carbide-tool-bits",
  "code": "",
  "brand": "edgehoge",
  "name": "Carbide tool bits",
  "cat": "tool-bits",
  "short": "Tungsten carbide tool bits for turning steel, stainless steel and cast iron where hardness and long tool life matter.",
  "about": [
    "Edge Hoge carbide tool bits are made for machining that needs high hardness, wear resistance and stable dimensions, with longer cutting-tool life.",
    "Tungsten carbide keeps a sharp edge under demanding machining conditions. Send us your section or grade and we will confirm availability."
  ],
  "features": [
    "High hardness: Holds the cutting edge",
    "Wear resistance: Longer tool life",
    "Dimensional stability: Consistent cutting",
    "For steel, stainless steel and cast iron: With the right grade and conditions"
  ],
  "specs": [
    [
      "Material",
      "Tungsten carbide"
    ],
    [
      "Used for",
      "Turning, boring, profiling"
    ],
    [
      "Brand",
      "Edge Hoge"
    ]
  ],
  "uses": [
    [
      "CNC turning",
      "Production machining."
    ],
    [
      "Turning",
      "Steel, stainless steel and cast iron."
    ],
    [
      "Boring",
      "Internal machining."
    ],
    [
      "Precision",
      "Aerospace and oil and gas parts."
    ]
  ],
  "tags": [
    "carbide",
    "tool bit",
    "turning",
    "tungsten",
    "edge hoge",
    "edgehoge"
  ],
  "img": "/products/edgehoge-carbide-tool-bits.jpg"
},
{
  "id": "edgehoge-hand-taps",
  "code": "",
  "brand": "edgehoge",
  "name": "Hand taps",
  "cat": "threading-tools",
  "short": "Taper, intermediate and bottoming hand taps, sold in 2-piece and 3-piece sets, for cutting internal threads by hand.",
  "about": [
    "Edge Hoge hand taps cut internal threads in pre-drilled holes by hand, using adjustable or ratchet tap wrenches.",
    "A traditional set has three taps: a taper (first) tap with a long lead-in to start the thread, an intermediate (second) tap, and a bottoming (third) tap that cuts close to the bottom of a blind hole."
  ],
  "features": [
    "Taper tap (first): Long chamfer to start threads",
    "Intermediate tap (second): Continues the thread",
    "Bottoming tap (third): Threads close to the bottom of blind holes",
    "Grades: M2 HSS, M35 HSS-E, M42 HSS-E",
    "Used with tap wrenches: Adjustable bar, T-handle or ratchet"
  ],
  "specs": [
    [
      "Type",
      "Taper, intermediate, bottoming"
    ],
    [
      "Sets",
      "2-piece or 3-piece"
    ],
    [
      "Grades",
      "M2 HSS, M35 and M42 HSS-E"
    ],
    [
      "Brand",
      "Edge Hoge"
    ]
  ],
  "uses": [
    [
      "Repair",
      "Thread repair and maintenance."
    ],
    [
      "Workshops",
      "General engineering."
    ],
    [
      "Fabrication",
      "Industrial fabrication."
    ],
    [
      "Hydraulics",
      "Fittings and equipment."
    ]
  ],
  "tags": [
    "tap",
    "hand tap",
    "taps",
    "thread",
    "tap set",
    "taper tap",
    "edge hoge",
    "edgehoge"
  ],
  "img": "/products/edgehoge-hand-taps.jpg",
  "imgs": [
    "/products/edgehoge-hand-taps-2.jpg"
  ],
  "sizeGroups": [
    {
      "label": "Metric Coarse (M)",
      "short": "M",
      "note": "Standard coarse pitch",
      "sizes": [
        "M1 × 0.25",
        "M1.2 × 0.25",
        "M1.4 × 0.30",
        "M1.6 × 0.35",
        "M1.8 × 0.35",
        "M2 × 0.40",
        "M2.5 × 0.45",
        "M3 × 0.50",
        "M3.5 × 0.60",
        "M4 × 0.70",
        "M4.5 × 0.75",
        "M5 × 0.80",
        "M6 × 1.00",
        "M7 × 1.00",
        "M8 × 1.25",
        "M9 × 1.25",
        "M10 × 1.50",
        "M11 × 1.50",
        "M12 × 1.75",
        "M14 × 2.00",
        "M16 × 2.00",
        "M18 × 2.50",
        "M20 × 2.50",
        "M22 × 2.50",
        "M24 × 3.00",
        "M27 × 3.00",
        "M30 × 3.50",
        "M33 × 3.50",
        "M36 × 4.00",
        "M39 × 4.00",
        "M42 × 4.50",
        "M45 × 4.50",
        "M48 × 5.00",
        "M52 × 5.00",
        "M56 × 5.50",
        "M60 × 5.50",
        "M64 × 6.00"
      ]
    },
    {
      "label": "Metric Fine (MF)",
      "short": "MF",
      "note": "Common fine pitch options",
      "sizes": [
        "M2 × 0.25",
        "M2.5 × 0.35",
        "M3 × 0.35",
        "M4 × 0.50",
        "M5 × 0.50",
        "M6 × 0.75",
        "M8 × 1.00 / 0.75",
        "M10 × 1.25 / 1.00 / 0.75",
        "M12 × 1.50 / 1.25 / 1.00",
        "M14 × 1.50 / 1.25 / 1.00",
        "M16 × 1.50 / 1.00",
        "M18 × 2.00 / 1.50 / 1.00",
        "M20 × 2.00 / 1.50 / 1.00",
        "M22 × 2.00 / 1.50 / 1.00",
        "M24 × 2.00 / 1.50 / 1.00",
        "M27 × 2.00 / 1.50 / 1.00",
        "M30 × 2.00 / 1.50 / 1.00",
        "M33 × 2.00 / 1.50",
        "M36 × 3.00 / 2.00 / 1.50"
      ]
    }
  ]
},
{
  "id": "edgehoge-machine-taps",
  "code": "",
  "brand": "edgehoge",
  "name": "Machine taps",
  "cat": "threading-tools",
  "short": "Spiral point, spiral flute, straight flute and forming machine taps for tapping machines, drilling machines and CNC.",
  "about": [
    "Edge Hoge machine taps are made for powered tapping on drilling machines, tapping machines and CNC machining centres, usually cutting the full thread in one pass.",
    "Spiral point (gun) taps push chips forward for through holes. Spiral flute taps pull chips out of blind holes. Straight flute and forming (roll) taps are also in the range."
  ],
  "features": [
    "Spiral point (gun) taps: Through-hole tapping",
    "Spiral flute taps: Blind-hole tapping, in several helix angles",
    "Straight flute taps: General-purpose tapping",
    "Forming (roll) taps: Chipless threads in ductile materials",
    "Long and short series: Extra reach or tight access",
    "TiN coating: On coated series"
  ],
  "specs": [
    [
      "Type",
      "Spiral point, spiral flute, straight flute, forming"
    ],
    [
      "Grades",
      "M2 HSS, M35 and M42 HSS-E, solid carbide"
    ],
    [
      "Machines",
      "Drilling, tapping, CNC"
    ],
    [
      "Brand",
      "Edge Hoge"
    ]
  ],
  "uses": [
    [
      "CNC tapping",
      "Machining centres."
    ],
    [
      "Production",
      "Machine tapping."
    ],
    [
      "Through holes",
      "Spiral point taps."
    ],
    [
      "Blind holes",
      "Spiral flute taps."
    ]
  ],
  "tags": [
    "tap",
    "machine tap",
    "spiral tap",
    "gun tap",
    "thread",
    "forming tap",
    "edge hoge",
    "edgehoge"
  ],
  "img": "/products/edgehoge-machine-taps.jpg",
  "imgs": [
    "/products/edgehoge-machine-taps-2.jpg",
    "/products/edgehoge-machine-taps-3.jpg",
    "/products/edgehoge-machine-taps-4.jpg"
  ],
  "sizeGroups": [
    {
      "label": "Metric Coarse (M)",
      "short": "M",
      "note": "Standard coarse pitch",
      "sizes": [
        "M1 × 0.25",
        "M1.2 × 0.25",
        "M1.4 × 0.30",
        "M1.6 × 0.35",
        "M1.8 × 0.35",
        "M2 × 0.40",
        "M2.5 × 0.45",
        "M3 × 0.50",
        "M3.5 × 0.60",
        "M4 × 0.70",
        "M4.5 × 0.75",
        "M5 × 0.80",
        "M6 × 1.00",
        "M7 × 1.00",
        "M8 × 1.25",
        "M9 × 1.25",
        "M10 × 1.50",
        "M11 × 1.50",
        "M12 × 1.75",
        "M14 × 2.00",
        "M16 × 2.00",
        "M18 × 2.50",
        "M20 × 2.50",
        "M22 × 2.50",
        "M24 × 3.00",
        "M27 × 3.00",
        "M30 × 3.50",
        "M33 × 3.50",
        "M36 × 4.00",
        "M39 × 4.00",
        "M42 × 4.50",
        "M45 × 4.50",
        "M48 × 5.00",
        "M52 × 5.00",
        "M56 × 5.50",
        "M60 × 5.50",
        "M64 × 6.00"
      ]
    },
    {
      "label": "Metric Fine (MF)",
      "short": "MF",
      "note": "Common fine pitch options",
      "sizes": [
        "M2 × 0.25",
        "M2.5 × 0.35",
        "M3 × 0.35",
        "M4 × 0.50",
        "M5 × 0.50",
        "M6 × 0.75",
        "M8 × 1.00 / 0.75",
        "M10 × 1.25 / 1.00 / 0.75",
        "M12 × 1.50 / 1.25 / 1.00",
        "M14 × 1.50 / 1.25 / 1.00",
        "M16 × 1.50 / 1.00",
        "M18 × 2.00 / 1.50 / 1.00",
        "M20 × 2.00 / 1.50 / 1.00",
        "M22 × 2.00 / 1.50 / 1.00",
        "M24 × 2.00 / 1.50 / 1.00",
        "M27 × 2.00 / 1.50 / 1.00",
        "M30 × 2.00 / 1.50 / 1.00",
        "M33 × 2.00 / 1.50",
        "M36 × 3.00 / 2.00 / 1.50"
      ]
    }
  ]
},
{
  "id": "edgehoge-hand-reamers",
  "code": "",
  "brand": "edgehoge",
  "name": "Hand reamers",
  "cat": "reamers",
  "short": "Straight flute, spiral flute, taper and Morse taper hand reamers for finishing holes by hand.",
  "about": [
    "Edge Hoge hand reamers finish pre-drilled and pre-machined holes by hand, using a tap wrench or hand reamer holder.",
    "They are used for precision fitting, repair, dowel pin holes, bush and sleeve fitting and taper pin holes."
  ],
  "features": [
    "Straight flute: General-purpose hole finishing",
    "Spiral flute: Smoother cutting, chip control",
    "Taper and taper pin: For tapered holes and taper pins",
    "Morse taper: Finishing Morse taper sockets",
    "HSS, cobalt HSS and solid carbide: Choose by material"
  ],
  "specs": [
    [
      "Types",
      "Straight, spiral, taper, taper pin, Morse taper"
    ],
    [
      "Materials",
      "HSS, cobalt HSS, solid carbide"
    ],
    [
      "Used with",
      "Tap wrench or reamer holder"
    ],
    [
      "Brand",
      "Edge Hoge"
    ]
  ],
  "uses": [
    [
      "Fitting",
      "Precision fitting and assembly."
    ],
    [
      "Repair",
      "Maintenance and repair."
    ],
    [
      "Dowel holes",
      "Dowel pin hole finishing."
    ],
    [
      "Taper pins",
      "Taper pin hole finishing."
    ]
  ],
  "tags": [
    "reamer",
    "hand reamer",
    "hole finishing",
    "taper reamer",
    "edge hoge",
    "edgehoge"
  ],
  "img": "/products/edgehoge-hand-reamers.jpg",
  "imgs": [
    "/products/edgehoge-hand-reamers-2.jpg",
    "/products/edgehoge-hand-reamers-3.jpg"
  ],
  "sizes": [
    "1 mm",
    "1.5 mm",
    "2 mm",
    "2.5 mm",
    "3 mm",
    "3.5 mm",
    "4 mm",
    "4.5 mm",
    "5 mm",
    "5.5 mm",
    "6 mm",
    "6.5 mm",
    "7 mm",
    "7.5 mm",
    "8 mm",
    "8.5 mm",
    "9 mm",
    "9.5 mm",
    "10 mm",
    "10.5 mm",
    "11 mm",
    "11.5 mm",
    "12 mm",
    "12.5 mm",
    "13 mm",
    "13.5 mm",
    "14 mm",
    "14.5 mm",
    "15 mm",
    "15.5 mm",
    "16 mm",
    "16.5 mm",
    "17 mm",
    "17.5 mm",
    "18 mm",
    "18.5 mm",
    "19 mm",
    "19.5 mm",
    "20 mm",
    "21 mm",
    "22 mm",
    "23 mm",
    "24 mm",
    "25 mm",
    "26 mm",
    "28 mm"
  ]
},
{
  "id": "edgehoge-machine-reamers",
  "code": "",
  "brand": "edgehoge",
  "name": "Machine reamers",
  "cat": "reamers",
  "short": "Straight flute, spiral flute, taper and Morse taper machine reamers for drilling machines, milling machines, lathes and CNC.",
  "about": [
    "Edge Hoge machine reamers finish drilled, bored or machined holes to size and surface finish on drilling machines, milling machines, CNC machining centres and lathes.",
    "They come in different shank designs, flute shapes and cutting materials."
  ],
  "features": [
    "Straight flute machine reamers: General hole finishing",
    "Spiral flute: Smooth cutting in interrupted holes",
    "Machine taper and Morse taper: For taper holes and sockets",
    "Shank options: Straight and taper shanks",
    "HSS, cobalt HSS and solid carbide: Choose by material"
  ],
  "specs": [
    [
      "Types",
      "Straight, spiral, machine taper, Morse taper"
    ],
    [
      "Materials",
      "HSS, cobalt HSS, solid carbide"
    ],
    [
      "Machines",
      "Drilling, milling, CNC, lathe"
    ],
    [
      "Brand",
      "Edge Hoge"
    ]
  ],
  "uses": [
    [
      "CNC",
      "Machining centres."
    ],
    [
      "Production",
      "Hole finishing to size."
    ],
    [
      "Lathes",
      "Turning machines."
    ],
    [
      "Workshops",
      "General engineering."
    ]
  ],
  "tags": [
    "reamer",
    "machine reamer",
    "morse taper reamer",
    "hole finishing",
    "edge hoge",
    "edgehoge"
  ],
  "img": "/products/edgehoge-machine-reamers.jpg",
  "imgs": [
    "/products/edgehoge-machine-reamers-2.jpg"
  ],
  "sizes": [
    "1 mm",
    "1.5 mm",
    "2 mm",
    "2.5 mm",
    "3 mm",
    "3.5 mm",
    "4 mm",
    "4.5 mm",
    "5 mm",
    "5.5 mm",
    "6 mm",
    "6.5 mm",
    "7 mm",
    "7.5 mm",
    "8 mm",
    "8.5 mm",
    "9 mm",
    "9.5 mm",
    "10 mm",
    "10.5 mm",
    "11 mm",
    "11.5 mm",
    "12 mm",
    "12.5 mm",
    "13 mm",
    "13.5 mm",
    "14 mm",
    "14.5 mm",
    "15 mm",
    "15.5 mm",
    "16 mm",
    "16.5 mm",
    "17 mm",
    "17.5 mm",
    "18 mm",
    "18.5 mm",
    "19 mm",
    "19.5 mm",
    "20 mm",
    "21 mm",
    "22 mm",
    "23 mm",
    "24 mm",
    "25 mm",
    "26 mm",
    "28 mm"
  ]
},
{
  "id": "edgehoge-adjustable-reamers",
  "code": "",
  "brand": "edgehoge",
  "name": "Adjustable reamers",
  "cat": "reamers",
  "short": "Adjustable hand reamers with a small range of cutting diameter, for custom hole sizes and repair work.",
  "about": [
    "Edge Hoge adjustable hand reamers are for work that needs a small change of cutting diameter, such as non-standard sizes and repair.",
    "One reamer covers a range of diameters, so you can set it to the hole size you need."
  ],
  "features": [
    "Adjustable cutting diameter: Fine size control",
    "Replaceable blades: Depending on the design",
    "Hand operated: Used with a tap wrench",
    "One tool, several sizes: Useful for repair and maintenance"
  ],
  "specs": [
    [
      "Type",
      "Adjustable hand reamer"
    ],
    [
      "Materials",
      "HSS, cobalt HSS"
    ],
    [
      "Brand",
      "Edge Hoge"
    ]
  ],
  "uses": [
    [
      "Repair",
      "Non-standard hole sizes."
    ],
    [
      "Maintenance",
      "Workshop repair."
    ],
    [
      "Fitting",
      "Custom fits."
    ]
  ],
  "tags": [
    "reamer",
    "adjustable reamer",
    "expansion reamer",
    "hole finishing",
    "edge hoge",
    "edgehoge"
  ],
  "img": "/products/edgehoge-adjustable-reamers.jpg",
  "imgs": [
    "/products/edgehoge-adjustable-reamers-2.jpg"
  ]
},
{
  "id": "edgehoge-tap-handles",
  "code": "",
  "brand": "edgehoge",
  "name": "Tap handles",
  "cat": "threading-tools",
  "short": "Adjustable bar, T-handle and ratchet tap wrenches for holding hand taps in sizes M1 to M36.",
  "about": [
    "Edge Hoge tap handles grip the square shank of hand taps and give you the leverage to cut internal threads by hand.",
    "The handle number sets the tap size range. Capacities are a guide, so always check the square shank of your tap."
  ],
  "features": [
    "Adjustable bar-type: Sliding jaws hold different tap sizes",
    "T-handle: Compact, better control in tight spots",
    "Ratchet: Forward and reverse tapping",
    "Small and long-handle types: For small taps or extra leverage"
  ],
  "specs": [
    [
      "Types",
      "Bar, T-handle, ratchet, small, long handle"
    ],
    [
      "Range",
      "M1 to M36"
    ],
    [
      "Brand",
      "Edge Hoge"
    ]
  ],
  "uses": [
    [
      "Hand tapping",
      "Internal threads."
    ],
    [
      "Maintenance",
      "Thread repair."
    ],
    [
      "Workshops",
      "General engineering."
    ]
  ],
  "tags": [
    "tap handle",
    "tap wrench",
    "handle",
    "ratchet tap wrench",
    "t handle",
    "edge hoge",
    "edgehoge"
  ],
  "img": "/products/edgehoge-tap-handles.jpg",
  "imgs": [
    "/products/edgehoge-tap-handles-2.jpg",
    "/products/edgehoge-tap-handles-3.jpg"
  ],
  "sizes": [
    "No. 0 (M1 – M5)",
    "No. 1 (M1 – M8)",
    "No. 2 (M4 – M12)",
    "No. 3 (M5 – M20)",
    "No. 4 (M9 – M27)",
    "No. 5 (M13 – M36)"
  ]
},
{
  "id": "edgehoge-die-handles",
  "code": "",
  "brand": "edgehoge",
  "name": "Die handles",
  "cat": "threading-tools",
  "short": "Round die stocks and holders for cutting external threads on rods, shafts and bolts, 16 mm to 65 mm.",
  "about": [
    "Edge Hoge die handles hold round dies firmly while you cut external threads on rods, shafts, studs and bolts.",
    "Choose the stock by the outside diameter of your round die."
  ],
  "features": [
    "Fixed round die stock: Simple, rigid holder",
    "Adjustable die stock: Works with adjustable dies",
    "Split die holder: For split round dies",
    "Heavy-duty die stock: For harder work"
  ],
  "specs": [
    [
      "Types",
      "Fixed, adjustable, split, heavy-duty"
    ],
    [
      "Outside diameters",
      "16 to 65 mm"
    ],
    [
      "Brand",
      "Edge Hoge"
    ]
  ],
  "uses": [
    [
      "Rods",
      "External threads on rods."
    ],
    [
      "Bolts and studs",
      "Thread cutting."
    ],
    [
      "Maintenance",
      "Thread repair."
    ]
  ],
  "tags": [
    "die handle",
    "die stock",
    "round die holder",
    "handle",
    "edge hoge",
    "edgehoge"
  ],
  "img": "/products/edgehoge-die-handles.jpg",
  "imgs": [
    "/products/edgehoge-die-handles-2.jpg",
    "/products/edgehoge-die-handles-3.jpg"
  ],
  "sizes": [
    "16 mm",
    "20 mm",
    "25 mm",
    "25.4 mm (1\")",
    "30 mm",
    "38 mm",
    "38.1 mm (1½\")",
    "45 mm",
    "50 mm",
    "55 mm",
    "65 mm"
  ]
},
{
  "id": "edgehoge-drill-chucks",
  "code": "",
  "brand": "edgehoge",
  "name": "Drill chucks",
  "cat": "drilling-tools",
  "short": "Keyed, keyless, heavy-duty and precision drill chucks, with chuck keys and Morse taper, Jacobs taper and threaded arbors.",
  "about": [
    "Edge Hoge drill chucks hold drill bits securely on bench drills, pillar drills, portable drills and industrial drilling machines.",
    "Keyed and keyless chucks come in several gripping capacities. Chuck keys and arbors (Morse taper, Jacobs taper, straight shank and threaded) are available to match."
  ],
  "features": [
    "Keyed chucks: Tightened with a chuck key",
    "Keyless chucks: Single and double sleeve",
    "Heavy-duty and precision chucks: For industrial and toolroom drilling",
    "Chuck keys and arbors: Check the taper and pinion size when ordering",
    "Morse taper MT0 to MT6 and Jacobs taper JT0 to JT6"
  ],
  "specs": [
    [
      "Types",
      "Keyed, keyless, heavy-duty, precision, self-tightening"
    ],
    [
      "Arbors",
      "Morse taper, Jacobs taper, straight shank, threaded"
    ],
    [
      "Brand",
      "Edge Hoge"
    ]
  ],
  "uses": [
    [
      "Drilling machines",
      "Bench and pillar drills."
    ],
    [
      "Portable drills",
      "Keyless chucks."
    ],
    [
      "Workshops",
      "Fabrication and maintenance."
    ],
    [
      "Toolrooms",
      "Precision drilling."
    ]
  ],
  "tags": [
    "drill chuck",
    "chuck",
    "keyless chuck",
    "chuck key",
    "arbor",
    "morse taper",
    "edge hoge",
    "edgehoge"
  ],
  "img": "/products/edgehoge-drill-chucks.jpg",
  "imgs": [
    "/products/edgehoge-drill-chucks-2.jpg",
    "/products/edgehoge-drill-chucks-3.jpg",
    "/products/edgehoge-drill-chucks-4.jpg",
    "/products/edgehoge-drill-chucks-5.jpg",
    "/products/edgehoge-drill-chucks-6.jpg"
  ],
  "sizes": [
    "0.5–6.5 mm (1/64\"–1/4\")",
    "1–10 mm (1/32\"–3/8\")",
    "1–13 mm (1/32\"–1/2\")",
    "1.5–13 mm (1/16\"–1/2\")",
    "3–16 mm (1/8\"–5/8\")",
    "5–20 mm (3/16\"–3/4\")",
    "5–25 mm (3/16\"–1\")"
  ]
},
{
  "id": "edgehoge-hss-drill-bits",
  "code": "",
  "brand": "edgehoge",
  "name": "HSS drill bits",
  "cat": "drilling-tools",
  "short": "HSS twist drill bits from 0.2 mm to 100 mm: ground, jobber, long, extra-long and reduced-shank types.",
  "about": [
    "Edge Hoge HSS drill bits are general-purpose metal-cutting drills made from high speed steel, for drilling holes in steel, stainless steel, cast iron, aluminium and other engineering materials.",
    "The range covers micro drills, standard sizes and large diameters, and different lengths, shanks and point shapes."
  ],
  "features": [
    "HSS-G ground drill bits: Precision-ground edges and flutes",
    "Jobber length (DIN 338): Standard twist drill",
    "Long series (DIN 340) and extra-long: For deep holes",
    "Reduced-shank: Large drills in smaller chucks",
    "Metric, fractional inch, number and letter sizes"
  ],
  "specs": [
    [
      "Material",
      "High speed steel"
    ],
    [
      "Types",
      "Ground, jobber, long, extra-long, reduced shank"
    ],
    [
      "Brand",
      "Edge Hoge"
    ]
  ],
  "uses": [
    [
      "Workshops",
      "Machine drilling."
    ],
    [
      "Fabrication",
      "Metal fabrication."
    ],
    [
      "Maintenance",
      "Repair work."
    ],
    [
      "Industry",
      "Engineering and manufacturing."
    ]
  ],
  "tags": [
    "drill bit",
    "drill",
    "hss drill",
    "twist drill",
    "jobber",
    "edge hoge",
    "edgehoge"
  ],
  "img": "/products/edgehoge-hss-drill-bits.jpg",
  "sizeGroups": [
    {
      "label": "0.2 – 3.0 mm",
      "short": "0.2 – 3.0 mm",
      "sizes": [
        "0.2 mm",
        "0.3 mm",
        "0.4 mm",
        "0.5 mm",
        "0.6 mm",
        "0.7 mm",
        "0.8 mm",
        "0.9 mm",
        "1 mm",
        "1.1 mm",
        "1.2 mm",
        "1.3 mm",
        "1.4 mm",
        "1.5 mm",
        "1.6 mm",
        "1.7 mm",
        "1.8 mm",
        "1.9 mm",
        "2 mm",
        "2.1 mm",
        "2.2 mm",
        "2.3 mm",
        "2.4 mm",
        "2.5 mm",
        "2.6 mm",
        "2.7 mm",
        "2.8 mm",
        "2.9 mm",
        "3 mm"
      ]
    },
    {
      "label": "3.1 – 6.0 mm",
      "short": "3.1 – 6.0 mm",
      "sizes": [
        "3.1 mm",
        "3.2 mm",
        "3.3 mm",
        "3.4 mm",
        "3.5 mm",
        "3.6 mm",
        "3.7 mm",
        "3.8 mm",
        "3.9 mm",
        "4 mm",
        "4.1 mm",
        "4.2 mm",
        "4.3 mm",
        "4.4 mm",
        "4.5 mm",
        "4.6 mm",
        "4.7 mm",
        "4.8 mm",
        "4.9 mm",
        "5 mm",
        "5.1 mm",
        "5.2 mm",
        "5.3 mm",
        "5.4 mm",
        "5.5 mm",
        "5.6 mm",
        "5.7 mm",
        "5.8 mm",
        "5.9 mm",
        "6 mm"
      ]
    },
    {
      "label": "6.1 – 10.0 mm",
      "short": "6.1 – 10.0 mm",
      "sizes": [
        "6.1 mm",
        "6.2 mm",
        "6.3 mm",
        "6.4 mm",
        "6.5 mm",
        "6.6 mm",
        "6.7 mm",
        "6.8 mm",
        "6.9 mm",
        "7 mm",
        "7.1 mm",
        "7.2 mm",
        "7.3 mm",
        "7.4 mm",
        "7.5 mm",
        "7.6 mm",
        "7.7 mm",
        "7.8 mm",
        "7.9 mm",
        "8 mm",
        "8.1 mm",
        "8.2 mm",
        "8.3 mm",
        "8.4 mm",
        "8.5 mm",
        "8.6 mm",
        "8.7 mm",
        "8.8 mm",
        "8.9 mm",
        "9 mm",
        "9.1 mm",
        "9.2 mm",
        "9.3 mm",
        "9.4 mm",
        "9.5 mm",
        "9.6 mm",
        "9.7 mm",
        "9.8 mm",
        "9.9 mm",
        "10 mm"
      ]
    },
    {
      "label": "10.5 – 20 mm",
      "short": "10.5 – 20 mm",
      "sizes": [
        "10.5 mm",
        "11 mm",
        "11.5 mm",
        "12 mm",
        "12.5 mm",
        "13 mm",
        "13.5 mm",
        "14 mm",
        "14.5 mm",
        "15 mm",
        "15.5 mm",
        "16 mm",
        "16.5 mm",
        "17 mm",
        "17.5 mm",
        "18 mm",
        "18.5 mm",
        "19 mm",
        "19.5 mm",
        "20 mm"
      ]
    },
    {
      "label": "21 – 50 mm",
      "short": "21 – 50 mm",
      "sizes": [
        "21 mm",
        "22 mm",
        "23 mm",
        "24 mm",
        "25 mm",
        "26 mm",
        "27 mm",
        "28 mm",
        "29 mm",
        "30 mm",
        "31 mm",
        "32 mm",
        "33 mm",
        "34 mm",
        "35 mm",
        "36 mm",
        "37 mm",
        "38 mm",
        "39 mm",
        "40 mm",
        "41 mm",
        "42 mm",
        "43 mm",
        "44 mm",
        "45 mm",
        "46 mm",
        "47 mm",
        "48 mm",
        "49 mm",
        "50 mm"
      ]
    },
    {
      "label": "51 – 100 mm",
      "short": "51 – 100 mm",
      "sizes": [
        "51 mm",
        "52 mm",
        "53 mm",
        "54 mm",
        "55 mm",
        "56 mm",
        "57 mm",
        "58 mm",
        "59 mm",
        "60 mm",
        "61 mm",
        "62 mm",
        "63 mm",
        "64 mm",
        "65 mm",
        "66 mm",
        "67 mm",
        "68 mm",
        "69 mm",
        "70 mm",
        "71 mm",
        "72 mm",
        "73 mm",
        "74 mm",
        "75 mm",
        "76 mm",
        "77 mm",
        "78 mm",
        "79 mm",
        "80 mm",
        "81 mm",
        "82 mm",
        "83 mm",
        "84 mm",
        "85 mm",
        "86 mm",
        "87 mm",
        "88 mm",
        "89 mm",
        "90 mm",
        "91 mm",
        "92 mm",
        "93 mm",
        "94 mm",
        "95 mm",
        "96 mm",
        "97 mm",
        "98 mm",
        "99 mm",
        "100 mm"
      ]
    }
  ],
  "groupWord": "size range"
},
{
  "id": "edgehoge-cobalt-drill-bits",
  "code": "",
  "brand": "edgehoge",
  "name": "HSS-Co cobalt drill bits",
  "cat": "drilling-tools",
  "short": "M35 (5% cobalt) and M42 (8% cobalt) drill bits for stainless steel, alloy steel and heat-resistant metals.",
  "about": [
    "Edge Hoge HSS-Co cobalt drill bits are made from cobalt-alloyed high speed steel for better hot hardness and cutting performance in demanding drilling.",
    "They suit stainless steel, alloy steel, heat-resistant steel and other tough engineering metals."
  ],
  "features": [
    "M35 (5% cobalt): Better heat resistance than standard HSS",
    "M42 (8% cobalt): For harder and heat-resistant materials",
    "Stainless and alloy steel drilling: Industrial metalworking",
    "Larger, inch, number and letter sizes: Depending on the series"
  ],
  "specs": [
    [
      "Material",
      "HSS-Co (M35, M42)"
    ],
    [
      "Used for",
      "Stainless, alloy steel, heat-resistant steel"
    ],
    [
      "Brand",
      "Edge Hoge"
    ]
  ],
  "uses": [
    [
      "Stainless steel",
      "Heavy-duty drilling."
    ],
    [
      "Alloy steel",
      "Tough materials."
    ],
    [
      "Fabrication",
      "Maintenance and repair."
    ],
    [
      "Machine shops",
      "Production drilling."
    ]
  ],
  "tags": [
    "drill bit",
    "cobalt drill",
    "hss co",
    "m35",
    "m42",
    "stainless",
    "edge hoge",
    "edgehoge"
  ],
  "img": "/products/edgehoge-cobalt-drill-bits.jpg",
  "imgs": [
    "/products/edgehoge-cobalt-drill-bits-2.jpg"
  ],
  "sizes": [
    "0.5 mm",
    "0.8 mm",
    "1 mm",
    "1.2 mm",
    "1.5 mm",
    "1.6 mm",
    "2 mm",
    "2.2 mm",
    "2.4 mm",
    "2.5 mm",
    "2.8 mm",
    "3 mm",
    "3.2 mm",
    "3.3 mm",
    "3.5 mm",
    "3.8 mm",
    "4 mm",
    "4.2 mm",
    "4.5 mm",
    "4.8 mm",
    "5 mm",
    "5.2 mm",
    "5.5 mm",
    "5.8 mm",
    "6 mm",
    "6.2 mm",
    "6.5 mm",
    "7 mm",
    "7.2 mm",
    "7.5 mm",
    "7.8 mm",
    "8 mm",
    "8.2 mm",
    "8.5 mm",
    "9 mm",
    "9.2 mm",
    "9.5 mm",
    "9.8 mm",
    "10 mm",
    "10.2 mm",
    "10.5 mm",
    "11 mm",
    "11.5 mm",
    "12 mm",
    "12.5 mm",
    "13 mm"
  ]
},
{
  "id": "edgehoge-carbide-drill-bits",
  "code": "",
  "brand": "edgehoge",
  "name": "Carbide drill bits",
  "cat": "drilling-tools",
  "short": "Solid carbide, CNC and carbide-tipped drill bits from 1 to 20 mm for precision and production drilling.",
  "about": [
    "Edge Hoge carbide drill bits are made for precision drilling and high-performance machining, with high hardness, wear resistance and heat resistance.",
    "Solid carbide and CNC solid carbide drills suit compatible CNC machining centres. Carbide-tipped drills are for selected industrial drilling."
  ],
  "features": [
    "Solid carbide: Carbide through the whole body",
    "CNC solid carbide: Different flute and overall lengths",
    "Carbide-tipped: Carbide tip on a supporting body",
    "Production machining: Needs a rigid machine and the right conditions"
  ],
  "specs": [
    [
      "Material",
      "Solid carbide, carbide-tipped"
    ],
    [
      "Machines",
      "CNC machining centres"
    ],
    [
      "Brand",
      "Edge Hoge"
    ]
  ],
  "uses": [
    [
      "CNC drilling",
      "Production machining."
    ],
    [
      "Precision",
      "Tight-tolerance holes."
    ],
    [
      "Industrial",
      "Demanding applications."
    ]
  ],
  "tags": [
    "drill bit",
    "carbide drill",
    "solid carbide",
    "cnc drill",
    "edge hoge",
    "edgehoge"
  ],
  "img": "/products/edgehoge-carbide-drill-bits.jpg",
  "imgs": [
    "/products/edgehoge-carbide-drill-bits-2.jpg"
  ],
  "sizes": [
    "1 mm",
    "1.5 mm",
    "2 mm",
    "2.5 mm",
    "3 mm",
    "3.2 mm",
    "3.5 mm",
    "4 mm",
    "4.5 mm",
    "5 mm",
    "5.5 mm",
    "6 mm",
    "6.5 mm",
    "7 mm",
    "7.5 mm",
    "8 mm",
    "8.5 mm",
    "9 mm",
    "9.5 mm",
    "10 mm",
    "10.5 mm",
    "11 mm",
    "11.5 mm",
    "12 mm",
    "12.5 mm",
    "13 mm",
    "14 mm",
    "15 mm",
    "16 mm",
    "18 mm",
    "20 mm"
  ]
}
];

export const products: Product[] = [...insizeProducts.map((p) => ({ ...p, ...insizeExtra[p.id] })), ...mitutoyoProducts, ...volkelProducts, ...edgehogeProducts];

export const byId = (id: string) => products.find((p) => p.id === id)!;

/* ───────── Brands ───────── */
export type Brand = { id: string; name: string; logo?: string; live?: boolean };
export const brands: Brand[] = [
  { id: "insize", name: "Insize", logo: "/brands/insize.png", live: true },
  { id: "mitutoyo", name: "Mitutoyo", logo: "/brands/mitutoyo.png", live: true },
  { id: "volkel", name: "Volkel", logo: "/brands/volkel.png", live: true },
  { id: "edgehoge", name: "Edge Hoge", logo: "/brands/edgehoge.png", live: true },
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
  { image: "/banners/volkel.webp", mobile: "/banners/volkel-m.webp", brand: "volkel", soon: false, label: "Volkel, made in Germany", title1: "Volkel threading", title2: "tools, now in Sharjah", text: "Hand taps, machine taps, dies, tap and die handles and complete sets in metric, imperial and pipe threads. Ask us for price and stock, with same-day quotes.", name: "Volkel products", pid: "volkel-hand-taps" },
  { image: "", mobile: "", brand: "", soon: true, label: "Next brand", title1: "Next brand", title2: "coming soon", text: "We are adding more brands to this website. Ask us on WhatsApp for anything you need today.", name: "new brands", pid: "" },
];

export const features = [
  { title: "Genuine Insize stock", short: "Supplied by Al Kufah, a dealer since 2002.", icon: "shield" as const },
  { title: "Same-day quotes", short: "Send a list before noon, get a price the same day.", icon: "clock" as const },
  { title: "Help choosing a tool", short: "Tell us what you measure and we suggest the model.", icon: "help" as const },
];

export const featuredIds = ["1108", "mitutoyo-500-196-30", "volkel-hand-taps", "3203", "mitutoyo-103-137", "volkel-dies", "2103", "mitutoyo-511-723", "volkel-tap-die-sets"];

export const brandEdit = [
  { brand: "insize", name: "Insize", tag: "Genuine range", note: "Precision measuring tools: calipers, micrometers, gauges and indicators.", ids: [["1108", "Digital calipers 150 to 300 mm"], ["3203", "Outside micrometers 0 to 800 mm"], ["2103", "Digital dial indicator"]] as [string, string][], live: true },
  { brand: "mitutoyo", name: "Mitutoyo", tag: "Now on this site", note: "Japanese calipers, micrometers, bore gauges, indicators and height gauges. Ask us for price and stock.", ids: [["mitutoyo-500-196-30", "Absolute Digimatic calipers 150 to 300 mm"], ["mitutoyo-103-137", "Outside micrometers 0 to 100 mm"], ["mitutoyo-511-723", "Bore gauges 10 to 250 mm"]] as [string, string][], live: true },
  { brand: "volkel", name: "Volkel", tag: "Now on this site", note: "German threading tools: hand taps, machine taps, dies, tap and die handles and complete sets. Ask us for price and stock.", ids: [["volkel-hand-taps", "Hand tap sets, 11 thread types"], ["volkel-dies", "Round and hexagon dies"], ["volkel-tap-die-sets", "Tap and die sets"]] as [string, string][], live: true },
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
