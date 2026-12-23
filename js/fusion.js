// The fusion engine: splices two base specimens into a new monster,
// deterministically from a seed so every result has a shareable link.
import { BASES, MUTATIONS, ORIGINS, HOOKS } from "./bases.js";

export const SIZES = ["Tiny", "Small", "Medium", "Large", "Huge", "Gargantuan"];
const HIT_DIE = { Tiny: 4, Small: 6, Medium: 8, Large: 10, Huge: 12, Gargantuan: 20 };
export const XP = { 0: 10, 1: 200, 2: 450, 3: 700, 4: 1100, 5: 1800, 6: 2300, 7: 2900, 8: 3900, 9: 5000, 10: 5900, 11: 7200, 12: 8400, 13: 10000, 14: 11500, 15: 13000, 16: 15000, 17: 18000, 18: 20000, 19: 22000, 20: 25000 };

export const mod = (score) => Math.floor((score - 10) / 2);
export const signed = (n) => (n >= 0 ? `+${n}` : `${n}`);
export const profFor = (cr) => 2 + Math.floor(Math.max(0, cr - 1) / 4);

export function rngFrom(seed) {
  let a = seed >>> 0;
  const next = () => {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = a;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
  next.pick = (arr) => arr[Math.floor(next() * arr.length)];
  next.chance = (p) => next() < p;
  next.int = (lo, hi) => lo + Math.floor(next() * (hi - lo + 1));
  next.shuffle = (arr) => {
    const out = arr.slice();
    for (let i = out.length - 1; i > 0; i--) {
      const j = Math.floor(next() * (i + 1));
      [out[i], out[j]] = [out[j], out[i]];
    }
    return out;
  };
  return next;
}

export const baseById = (id) => BASES.find((b) => b.id === id);

const cap = (s) => s.charAt(0).toUpperCase() + s.slice(1);
const article = (w) => (/^[aeiou]/i.test(w) ? "an" : "a");

function joinName(pre, suf) {
  pre = pre.toLowerCase();
  suf = suf.toLowerCase();
  // avoid doubled letters at the seam ("Gel"+"lycan" → "Gelycan")
  if (pre.at(-1) === suf[0]) suf = suf.slice(1);
  return cap(pre + suf);
}

function dmgDice(cr) {
  // a rough damage budget for riders and signature abilities
  const n = Math.min(12, Math.max(2, Math.round(1 + cr * 0.9)));
  const die = cr >= 8 ? 8 : 6;
  const avg = Math.floor(n * (die + 1) / 2);
  return `${avg} (${n}d${die})`;
}

function fill(text, ctx) {
  return text
    .replaceAll("{n}", ctx.n)
    .replaceAll("{dc}", ctx.dc)
    .replaceAll("{d}", ctx.d)
    .replaceAll("{atk}", ctx.atk)
    .replaceAll("{a}", ctx.a)
    .replaceAll("{b}", ctx.b);
}

function mergeSenses(a, b) {
  const s = {};
  for (const src of [a, b]) for (const [k, v] of Object.entries(src)) s[k] = Math.max(s[k] || 0, v);
  return s;
}

function uniq(arr) { return [...new Set(arr)]; }

export function fuse(idA, idB, seed = 1, chaos = 1) {
  const A = baseById(idA), B = baseById(idB);
  if (!A || !B) throw new Error("Unknown specimen");
  const r = rngFrom(seed * 7919 + idA.length * 31 + idB.length);

  // --- identity -------------------------------------------------------------
  const order = r.chance(0.5) ? [A, B] : [B, A];
  const name = joinName(r.pick(order[0].pre), r.pick(order[1].suf));
  const epithet = `The ${r.pick(A.adj)} ${r.pick(B.noun)}`;
  const primary = r.chance(0.5) ? A : B;
  const secondary = primary === A ? B : A;
  const type = primary.type === secondary.type
    ? `${primary.type} (${secondary.typeTag})`
    : `${primary.type} (${secondary.typeTag})`;

  let sizeIdx = Math.max(SIZES.indexOf(A.size), SIZES.indexOf(B.size));
  if (r.chance(0.15 * chaos)) sizeIdx = Math.min(SIZES.length - 1, sizeIdx + 1);
  const size = SIZES[sizeIdx];

  // --- numbers ----------------------------------------------------------------
  const ab = A.ab.map((x, i) => {
    const y = B.ab[i];
    let v = r.chance(0.5) ? Math.max(x, y) : Math.round((x + y) / 2) + 1;
    if (chaos > 0) v += r.int(-chaos, chaos);
    return Math.max(1, Math.min(30, v));
  });
  const [str, dex, con, int, wis, cha] = ab;
  const cr = Math.max(1, Math.min(20, Math.round((A.cr + B.cr) / 2 + 1 + (chaos >= 2 ? r.int(0, 1) : 0))));
  const prof = profFor(cr);
  const mental = Math.max(mod(int), mod(wis), mod(cha), mod(con));
  const dc = 8 + prof + mental;
  const d = dmgDice(cr);
  const atkMod = Math.max(mod(str), mod(dex));
  const toHit = prof + atkMod;

  const hd = HIT_DIE[size];
  const targetHp = Math.round(cr * 17 + 22 + r.int(-8, 8));
  const per = (hd + 1) / 2 + mod(con);
  const nDice = Math.max(2, Math.round(targetHp / Math.max(1, per)));
  const conBonus = nDice * mod(con);
  const hp = Math.max(1, Math.floor(nDice * (hd + 1) / 2) + conBonus);
  const hpDice = conBonus ? `${nDice}d${hd} ${conBonus >= 0 ? "+" : "−"} ${Math.abs(conBonus)}` : `${nDice}d${hd}`;

  let ac = Math.round((A.ac + B.ac) / 2) + (r.chance(0.35) ? 1 : 0);
  ac = Math.max(10, Math.min(20, ac));

  // speed
  const sp = {};
  for (const src of [A.speed, B.speed]) for (const [k, v] of Object.entries(src)) sp[k] = Math.max(sp[k] || 0, v);
  if (!sp.walk) sp.walk = 10;
  const speed = Object.entries(sp)
    .sort(([k1], [k2]) => (k1 === "walk" ? -1 : k2 === "walk" ? 1 : 0))
    .map(([k, v]) => (k === "walk" ? `${v} ft.` : `${k} ${v} ft.${k === "fly" && (A.id === "will-o-wisp" || B.id === "will-o-wisp" || A.id === "banshee" || B.id === "banshee") ? " (hover)" : ""}`))
    .join(", ");

  // defenses (vulnerabilities cancel matching immunities/resistances)
  const vuln = uniq([...A.vuln, ...B.vuln]);
  let immune = uniq([...A.immune, ...B.immune]).filter((x) => !vuln.includes(x));
  let resist = uniq([...A.resist, ...B.resist]).filter((x) => !immune.includes(x) && !vuln.includes(x));
  const condImm = uniq([...A.condImm, ...B.condImm]).sort();

  const senses = mergeSenses(A.senses, B.senses);
  const perceptive = A.perceptive || B.perceptive;
  const passive = 10 + mod(wis) + (perceptive ? prof : 0);
  const sensesStr = [
    ...Object.entries(senses).map(([k, v]) => `${k} ${v} ft.`),
    `passive Perception ${passive}`
  ].join(", ");

  const skills = [];
  if (perceptive) skills.push(`Perception ${signed(mod(wis) + prof)}`);
  if (dex >= 14) skills.push(`Stealth ${signed(mod(dex) + prof)}`);

  const saveKeys = ["Str", "Dex", "Con", "Int", "Wis", "Cha"];
  const saves = ab
    .map((v, i) => [saveKeys[i], v])
    .sort((x, y) => y[1] - x[1])
    .slice(0, cr >= 5 ? 2 : 0)
    .map(([k, v]) => `${k} ${signed(mod(v) + prof)}`)
    .join(", ");

  const ctx = { n: name.toLowerCase(), dc, d, atk: "", a: A.origin, b: B.origin };
  const ctxN = { ...ctx, n: name };
  const f = (t, extra = {}) => {
    const out = fill(t, { ...ctx, ...extra });
    // capitalize "the {name}" at sentence start
    return cap(out);
  };

  // --- traits -------------------------------------------------------------------
  const traits = [];
  for (const src of [A, B]) {
    const picks = r.shuffle(src.traits).slice(0, r.chance(0.5) ? 2 : 1);
    for (const t of picks) traits.push({ name: t.name, text: f(t.text) });
  }
  // the splice: a trigger from one parent, an effect from the other
  const trigSrc = r.chance(0.5) ? A : B;
  const effSrc = trigSrc === A ? B : A;
  const trigger = r.pick(trigSrc.triggers);
  const effect = r.pick(effSrc.effects);
  const atkSrcForTrigger = effSrc.atk.name;
  traits.unshift({
    name: `${r.pick(trigSrc.adj)} ${r.pick(effSrc.noun)} (Splice)`,
    text: f(`${trigger}, ${effect}.`, { atk: atkSrcForTrigger })
  });

  const mutations = r.shuffle(MUTATIONS).slice(0, chaos);
  for (const m of mutations) traits.push({ name: `${m.name} (Mutation)`, text: f(m.text) });

  // --- actions --------------------------------------------------------------------
  const riderSrc = r.chance(0.5) ? A : B;
  const mkAttack = (base, rider) => {
    const [n, die] = base.atk.dice;
    const avg = Math.floor(n * (die + 1) / 2) + atkMod;
    const rn = Math.max(1, Math.round(cr / 3));
    const riderTxt = rider && rider.atk.type !== base.atk.type
      ? ` plus ${Math.floor(rn * 7 / 2)} (${rn}d6) ${rider.atk.type} damage`
      : "";
    return {
      name: base.atk.name,
      text: `Melee Weapon Attack: ${signed(toHit)} to hit, reach ${base.atk.reach} ft., one target. Hit: ${avg} (${n}d${die} ${atkMod >= 0 ? "+" : "−"} ${Math.abs(atkMod)}) ${base.atk.type} damage${riderTxt}.`
    };
  };
  const atkA = mkAttack(A, riderSrc === B ? B : null);
  const atkB = mkAttack(B, riderSrc === A ? A : null);
  const actions = [];
  if (atkA.name === atkB.name) {
    atkB.name = `${B.atk.name} (${B.name})`;
    atkA.name = `${A.atk.name} (${A.name})`;
  }
  if (cr >= 3) actions.push({ name: "Multiattack", text: `The ${name.toLowerCase()} makes two attacks: one ${atkA.name} and one ${atkB.name}.` });
  actions.push(atkA, atkB);
  const sigSrc = r.chance(0.5) ? A : B;
  actions.push({ name: sigSrc.sig.name, text: f(sigSrc.sig.text, { atk: (sigSrc === A ? atkA : atkB).name }) });

  // --- lore ---------------------------------------------------------------------------
  const lore = {
    summary: `${cap(article(primary.name))} ${primary.name.toLowerCase()} with ${article(secondary.name)} ${secondary.name.toLowerCase()} spliced into it. It ${r.pick([A, B]).behavior}, and it ${(r.pick([A, B]) === A ? B : A).behavior}.`
      .replace(/ and it (.*?) and it /, " and it $1, and it "),
    origin: fill(r.pick(ORIGINS), ctxN),
    habitat: `${cap(A.habitat)}, especially where they border ${B.habitat}.`,
    behavior: `${name} ${A.behavior}. Yet it also ${B.behavior}, and the two instincts don't always agree. Scholars of the Lab record that it is most dangerous ${r.pick(["at dusk", "when cornered", "when it is hungry", "near its young", "when it is wounded", "after rain", "under a full moon"])}.`,
    hooks: r.shuffle(HOOKS).slice(0, 3).map((h) => fill(h, { ...ctxN, a: A.origin, b: B.origin }))
  };

  const crLabel = String(cr);
  return {
    id: `${name.toLowerCase().replace(/[^a-z0-9]+/g, "-")}-${seed}`,
    name, epithet,
    parents: [A.name, B.name],
    generated: { a: A.id, b: B.id, seed, chaos },
    size, type, alignment: r.pick(["unaligned", "neutral", "chaotic evil", "neutral evil", "chaotic neutral", "lawful evil"]),
    ac, acNote: ac >= 14 ? "natural armor" : "",
    hp, hpDice, speed,
    abilities: { str, dex, con, int, wis, cha },
    saves, skills: skills.join(", "),
    damageVulnerabilities: vuln.join(", "),
    damageResistances: resist.join("; "),
    damageImmunities: immune.join("; "),
    conditionImmunities: condImm.join(", "),
    senses: sensesStr,
    languages: int >= 8 ? "understands Common but speaks only in mimicked fragments" : "—",
    cr: crLabel,
    traits, actions, bonusActions: [], reactions: [],
    lore,
    tags: ["generated"]
  };
}
