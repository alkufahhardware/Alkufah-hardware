/* Tool finder: what you measure, how precise, how you like to read it. */
export type Pick = { id: string; digital: boolean; level: 1 | 2 | 3; why: string; note?: string };
export type Task = { id: string; label: string; hint: string; picks: Pick[]; pairs?: { id: string; why: string }[] };

export const tasks: Task[] = [
  { id: "outside", label: "Outside size of a part", hint: "Diameter, length or width of a shaft, block or plate", picks: [
    { id: "1108", digital: true, level: 2, why: "Reads outside, inside, depth and step on one tool, with a digital display." },
    { id: "3203", digital: false, level: 3, why: "A micrometer is the tool to trust when the tolerance is tight." },
    { id: "3109", digital: true, level: 3, why: "Micrometer accuracy with a digital readout, no scale to read." },
    { id: "1312", digital: false, level: 2, why: "Shockproof dial that is quick to read and has no battery." },
    { id: "1205", digital: false, level: 1, why: "Plain vernier caliper for rough shop work, no battery, hard to break." },
  ] },
  { id: "inside", label: "Inside diameter or bore", hint: "Holes, bores, slots and sleeves", picks: [
    { id: "2322", digital: false, level: 3, why: "A bore gauge shows how far a bore is from nominal, for repeat checks." },
    { id: "3222", digital: false, level: 3, why: "Tubular inside micrometer for bigger bores, with extension rods." },
    { id: "1108", digital: true, level: 2, why: "Inside jaws on a digital caliper for quick checks on smaller holes." },
    { id: "1312", digital: false, level: 2, why: "Dial caliper with inside jaws, easy to read at a glance." },
    { id: "4206", digital: false, level: 1, why: "Telescoping gauges to transfer a bore size, then measure it with a micrometer." },
  ] },
  { id: "depth", label: "Depth or step", hint: "Blind holes, slots, shoulders and recesses", picks: [
    { id: "1108", digital: true, level: 2, why: "Digital caliper with a depth rod, reads to 0.01 mm and zeroes anywhere." },
    { id: "1240", digital: false, level: 2, why: "Dedicated vernier depth gauge with a wide base for a stable reading." },
    { id: "1312", digital: false, level: 2, why: "Dial caliper with a depth rod, no battery needed." },
    { id: "1205", digital: false, level: 1, why: "Vernier caliper with a depth rod for rough depth checks." },
  ] },
  { id: "height", label: "Height or layout marking", hint: "Heights from a surface plate, scribing lines", picks: [
    { id: "1150", digital: true, level: 3, why: "Digital height gauge, zero it on the plate and read the height directly." },
    { id: "1250", digital: false, level: 2, why: "Vernier height gauge for marking and measuring, no battery." },
  ] },
  { id: "thickness", label: "Thickness", hint: "Sheet, tube wall, gasket, plate", picks: [
    { id: "2871", digital: true, level: 2, why: "Digital thickness gauge with a flat anvil, built for sheet and plate." },
    { id: "2862", digital: false, level: 2, why: "Dial thickness gauge that is quick to read on repeat parts." },
    { id: "3109", digital: true, level: 3, why: "Digital micrometer when the thickness tolerance is tight." },
    { id: "3203", digital: false, level: 3, why: "Mechanical micrometer for thin or critical parts." },
  ] },
  { id: "runout", label: "Runout, flatness and set-up", hint: "Aligning a vise, checking a shaft, centring a part", picks: [
    { id: "2380", digital: false, level: 3, why: "Test indicator reaches into tight spots and shows small movements." },
    { id: "2103", digital: true, level: 3, why: "Advanced digital indicator with a fine resolution and clear display." },
    { id: "2104", digital: true, level: 2, why: "Digital indicator, easy to zero and read." },
    { id: "2301", digital: false, level: 2, why: "Classic dial indicator for runout and height checks." },
  ], pairs: [
    { id: "6201", why: "Magnetic stand to hold the indicator on the machine." },
    { id: "6208", why: "Universal magnetic stand with a flexible arm for awkward angles." },
  ] },
  { id: "angle", label: "Angle or squareness", hint: "Checking 90 degrees, setting a bevel, measuring an angle", picks: [
    { id: "2274", digital: false, level: 1, why: "Combination set: square, centre head and protractor head in one box." },
    { id: "4790", digital: false, level: 2, why: "Beveled edge square for accurate 90 degree checks." },
    { id: "2176", digital: true, level: 3, why: "Digital protractor that reads the angle directly." },
    { id: "4799", digital: false, level: 1, why: "Bevel protractor for setting and checking angles by eye." },
  ] },
  { id: "weld", label: "Weld size and fit-up", hint: "Fillet legs, reinforcement, pipe bevels, undercut", picks: [
    { id: "4832", digital: false, level: 2, why: "Fillet gauge for checking leg length at a glance." },
    { id: "4830", digital: false, level: 2, why: "Welding gauge for throat, angle and bead height." },
    { id: "4835", digital: false, level: 2, why: "Bridge cam gauge for reinforcement, undercut and fit-up." },
    { id: "4839", digital: false, level: 2, why: "Pipe welding gauge for bevel angle and pipe joints." },
  ] },
  { id: "coating", label: "Paint or coating film, sheet gauge", hint: "Wet film on a surface, or the gauge number of sheet metal", picks: [
    { id: "4845", digital: false, level: 2, why: "Wet film gauge to check coating thickness while it is still wet." },
    { id: "4809", digital: false, level: 1, why: "US standard sheet metal gauge to read the gauge number of a sheet." },
  ] },
];

export type Ask = { q: string; opts: { id: string; label: string; sub: string; boost: string[] }[] };
/* The second question depends on what the person is measuring. */
export const asks: Record<string, Ask> = {
  outside: { q: "How big is the part?", opts: [
    { id: "s", label: "Small", sub: "Up to 25 mm", boost: ["3203", "3109"] },
    { id: "m", label: "Medium", sub: "25 to 150 mm", boost: ["1108", "1312"] },
    { id: "l", label: "Large", sub: "150 to 300 mm", boost: ["1108", "1205"] },
    { id: "xl", label: "Very large", sub: "Over 300 mm: micrometer sets or long calipers, ask us", boost: ["3203"] },
  ] },
  inside: { q: "What are you measuring?", opts: [
    { id: "q", label: "A quick check", sub: "Holes and slots, not many parts", boost: ["1108", "1312"] },
    { id: "r", label: "Repeat checks on many bores", sub: "Production or inspection", boost: ["2322"] },
    { id: "b", label: "A big bore", sub: "Over about 50 mm", boost: ["3222", "2322"] },
    { id: "t", label: "Transfer a size", sub: "Awkward or hidden bores", boost: ["4206"] },
  ] },
  depth: { q: "How deep is it?", opts: [
    { id: "sh", label: "Shallow step or slot", sub: "A few millimetres to about 50 mm", boost: ["1108", "1312", "1205"] },
    { id: "dp", label: "Deep hole or recess", sub: "Needs a wide base for a steady reading", boost: ["1240"] },
  ] },
  height: { q: "What is it for?", opts: [
    { id: "mk", label: "Marking and layout", sub: "Scribing lines on a plate", boost: ["1250"] },
    { id: "in", label: "Inspection on a surface plate", sub: "Reading heights directly", boost: ["1150"] },
  ] },
  thickness: { q: "What are you measuring?", opts: [
    { id: "sh", label: "Sheet, plate or gasket", sub: "Flat parts", boost: ["2871", "2862"] },
    { id: "tl", label: "Tight tolerance parts", sub: "Machined or critical", boost: ["3109", "3203"] },
  ] },
  runout: { q: "What are you doing?", opts: [
    { id: "al", label: "Aligning a vise or part", sub: "On a mill, lathe or grinder", boost: ["2301", "2104"] },
    { id: "tg", label: "Checking in tight spots", sub: "Bores, shafts, small features", boost: ["2380"] },
    { id: "hp", label: "High precision inspection", sub: "Fine resolution on a stand", boost: ["2103"] },
  ] },
  angle: { q: "What are you checking?", opts: [
    { id: "sq", label: "Squareness (90 degrees)", sub: "Parts, tables, fixtures", boost: ["4790", "2274"] },
    { id: "an", label: "Any angle", sub: "Setting or reading a bevel", boost: ["2176", "4799"] },
    { id: "lo", label: "Layout and marking", sub: "Centre and angle in one set", boost: ["2274"] },
  ] },
  weld: { q: "What are you checking?", opts: [
    { id: "fl", label: "Fillet weld size", sub: "Leg length", boost: ["4832"] },
    { id: "bd", label: "Bead, throat and angle", sub: "General weld inspection", boost: ["4830"] },
    { id: "fu", label: "Fit-up, undercut, reinforcement", sub: "Before and after welding", boost: ["4835"] },
    { id: "pp", label: "Pipe joints", sub: "Bevel angle and root gap", boost: ["4839"] },
  ] },
  coating: { q: "What are you checking?", opts: [
    { id: "wf", label: "Wet paint or coating film", sub: "Thickness while still wet", boost: ["4845"] },
    { id: "sg", label: "Sheet metal gauge number", sub: "Which gauge a sheet is", boost: ["4809"] },
  ] },
};
/* Questions that make no difference for a task are skipped. */
export const skips: Record<string, { prec?: boolean; read?: boolean }> = {
  weld: { prec: true, read: true }, coating: { prec: true, read: true }, height: { read: false }, angle: {},
};

export const precisions = [
  { id: "1", label: "Workshop", sub: "About 0.05 mm. Fast checks on rough parts." },
  { id: "2", label: "Standard", sub: "About 0.01 to 0.02 mm. Most machined parts." },
  { id: "3", label: "Fine", sub: "0.001 to 0.01 mm. Tight tolerances, inspection." },
  { id: "0", label: "Not sure", sub: "Show me the best all-round choice." },
];

export const readings = [
  { id: "d", label: "Digital", sub: "Number on a screen. Needs a battery." },
  { id: "m", label: "Dial or vernier", sub: "Scale or dial. No battery, tough." },
  { id: "0", label: "No preference", sub: "Show me both." },
];

export type Ranked = Pick & { score: number; tags: string[] };

export function rank(task: string | null, prec: string | null, read: string | null, detail: string | null = null): Ranked[] {
  const dopt = task && detail ? asks[task]?.opts.find((o) => o.id === detail) : undefined;
  const t = tasks.find((x) => x.id === task);
  if (!t) return [];
  const want = prec && prec !== "0" ? Number(prec) : 0;
  return t.picks
    .map((p, i) => {
      let score = 20 - i * 2;
      const tags: string[] = [];
      if (want) {
        const d = Math.abs(p.level - want);
        score -= d * 4;
        if (d === 0) tags.push("Right precision");
        else if (p.level > want) tags.push("More precise than needed");
        else tags.push("Less precise than you asked");
      }
      if (read === "d") { if (p.digital) { score += 5; tags.push("Digital"); } else score -= 5; }
      if (read === "m") { if (!p.digital) { score += 5; tags.push("No battery"); } else score -= 5; }
      if (!read || read === "0") tags.push(p.digital ? "Digital" : "No battery");
      if (dopt?.boost.includes(p.id)) { score += 8; tags.unshift(`Fits: ${dopt.label}`); }
      return { ...p, score, tags };
    })
    .sort((a, b) => b.score - a.score);
}
