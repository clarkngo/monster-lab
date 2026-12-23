import { BESTIARY } from "./bestiary-data.js";
import { BASES } from "./bases.js";
import { fuse, baseById, mod, signed, XP, rngFrom } from "./fusion.js";

const view = document.getElementById("view");
const NOTEBOOK_KEY = "monster-lab-notebook-v1";

// ---------------------------------------------------------------- helpers
const esc = (s = "") => String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const html = (strings, ...vals) => strings.reduce((out, s, i) => out + s + (i < vals.length ? vals[i] : ""), "");

function toast(msg) {
  let t = document.querySelector(".toast");
  if (!t) { t = document.createElement("div"); t.className = "toast"; document.body.append(t); }
  t.textContent = msg;
  t.classList.add("show");
  clearTimeout(t._h);
  t._h = setTimeout(() => t.classList.remove("show"), 1800);
}

const notebook = {
  all() { try { return JSON.parse(localStorage.getItem(NOTEBOOK_KEY)) || []; } catch { return []; } },
  save(list) { localStorage.setItem(NOTEBOOK_KEY, JSON.stringify(list)); },
  add(m) { const l = this.all().filter((x) => x.id !== m.id); l.unshift(m); this.save(l); },
  remove(id) { this.save(this.all().filter((x) => x.id !== id)); },
  get(id) { return this.all().find((x) => x.id === id); }
};

function download(filename, data) {
  const blob = new Blob([JSON.stringify(data, null, 2)], { type: "application/json" });
  const a = Object.assign(document.createElement("a"), { href: URL.createObjectURL(blob), download: filename });
  a.click();
  setTimeout(() => URL.revokeObjectURL(a.href), 1000);
}

// ---------------------------------------------------------------- art
function artFor(m) {
  if (m.art) return `<img src="${esc(m.art)}" alt="Ink and watercolor illustration of the ${esc(m.name)}" loading="lazy">`;
  if (m.generated) return specimenPlate(m);
  return "";
}

// A procedural "specimen plate" for generated fusions: both parents' glyphs
// overlaid in a bell jar, washed in their colours, in the same ink style as the bestiary.
function specimenPlate(m) {
  const A = baseById(m.generated.a), B = baseById(m.generated.b);
  const r = rngFrom(m.generated.seed);
  const rotA = (r() * 24 - 12).toFixed(1), rotB = (r() * 40 - 20).toFixed(1);
  const dx = (r() * 30 - 15).toFixed(1), dy = (r() * 20 - 10).toFixed(1);
  const uid = `p${m.generated.seed}${A.id.length}${B.id.length}`;
  const no = String(m.generated.seed % 10000).padStart(4, "0");
  return `
<svg viewBox="0 0 400 400" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Specimen plate for the ${esc(m.name)}">
  <defs>
    <filter id="ink${uid}"><feTurbulence type="fractalNoise" baseFrequency="0.04" numOctaves="2" seed="${m.generated.seed % 97}"/><feDisplacementMap in="SourceGraphic" scale="2.6"/></filter>
    <filter id="wash${uid}" x="-20%" y="-20%" width="140%" height="140%"><feTurbulence type="fractalNoise" baseFrequency="0.02" numOctaves="3" seed="${m.generated.seed % 89}" result="n"/><feDisplacementMap in="SourceGraphic" in2="n" scale="12" result="d"/><feGaussianBlur in="d" stdDeviation="1.4"/></filter>
    <clipPath id="jar${uid}"><path d="M110,330 L110,140 C110,70 290,70 290,140 L290,330 Z"/></clipPath>
  </defs>
  <ellipse cx="200" cy="352" rx="150" ry="18" fill="#6b4a2f" opacity=".25" filter="url(#wash${uid})"/>
  <g clip-path="url(#jar${uid})">
    <rect x="100" y="60" width="200" height="280" fill="#cfe0d8" opacity=".35" filter="url(#wash${uid})"/>
    <path d="M100,300 Q200,286 300,300 L300,340 L100,340 Z" fill="#9cc4b8" opacity=".45" filter="url(#wash${uid})"/>
  </g>
  <g transform="translate(${100 + +dx},${110 + +dy}) rotate(${rotA} 100 100) scale(2)">
    <path d="${A.glyph}" fill="${A.color}" opacity=".55" filter="url(#wash${uid})"/>
    <path d="${A.glyph}" fill="none" stroke="#2b1d14" stroke-width="1.3" stroke-linejoin="round" stroke-linecap="round" filter="url(#ink${uid})"/>
  </g>
  <g transform="translate(${120 - +dx},${120 - +dy}) rotate(${rotB} 80 80) scale(1.6)">
    <path d="${B.glyph}" fill="${B.color}" opacity=".5" filter="url(#wash${uid})"/>
    <path d="${B.glyph}" fill="none" stroke="#2b1d14" stroke-width="1.4" stroke-linejoin="round" stroke-linecap="round" stroke-dasharray="1 0" filter="url(#ink${uid})"/>
  </g>
  <g fill="none" stroke="#2b1d14" stroke-width="2.4" stroke-linecap="round" filter="url(#ink${uid})">
    <path d="M110,330 L110,140 C110,70 290,70 290,140 L290,330"/>
    <path d="M96,330 L304,330 L304,346 L96,346 Z"/>
    <path d="M186,72 L186,56 L214,56 L214,72"/>
    <path d="M126,150 C126,110 150,96 170,92" stroke="#fffbe8" stroke-width="4" opacity=".8"/>
  </g>
  <g filter="url(#ink${uid})">
    <rect x="128" y="360" width="144" height="28" fill="#f4ecd4" stroke="#2b1d14" stroke-width="1.4"/>
    <text x="200" y="379" text-anchor="middle" font-family="IM Fell English, serif" font-size="13" fill="#2b1d14">Specimen No. ${no}</text>
  </g>
</svg>`;
}

// ---------------------------------------------------------------- stat block
function statblock(m) {
  const ab = m.abilities;
  const prop = (label, value) => (value ? `<p class="prop"><b>${label}</b> <span>${esc(value)}</span></p>` : "");
  const feats = (list) => (list || []).map((f) => `<p class="feat"><b>${esc(f.name)}.</b> ${esc(f.text)}</p>`).join("");
  const section = (title, list) => (list && list.length ? `<div class="section-title">${title}</div>${feats(list)}` : "");
  const xp = XP[m.cr] ?? "";
  return html`
  <article class="statblock" aria-label="Stat block">
    <h2>${esc(m.name)}</h2>
    <div class="sub">${esc(m.size)} ${esc(m.type)}, ${esc(m.alignment)}</div>
    <hr class="taper">
    ${prop("Armor Class", `${m.ac}${m.acNote ? ` (${m.acNote})` : ""}`)}
    ${prop("Hit Points", `${m.hp} (${m.hpDice})`)}
    ${prop("Speed", m.speed)}
    <hr class="taper">
    <div class="abilities">
      ${["str", "dex", "con", "int", "wis", "cha"].map((k) => `<div><b>${k.toUpperCase()}</b><span>${ab[k]} (${signed(mod(ab[k]))})</span></div>`).join("")}
    </div>
    <hr class="taper">
    ${prop("Saving Throws", m.saves)}
    ${prop("Skills", m.skills)}
    ${prop("Damage Vulnerabilities", m.damageVulnerabilities)}
    ${prop("Damage Resistances", m.damageResistances)}
    ${prop("Damage Immunities", m.damageImmunities)}
    ${prop("Condition Immunities", m.conditionImmunities)}
    ${prop("Senses", m.senses)}
    ${prop("Languages", m.languages)}
    ${prop("Challenge", `${m.cr}${xp ? ` (${xp.toLocaleString()} XP)` : ""}`)}
    <hr class="taper">
    ${feats(m.traits)}
    ${section("Actions", m.actions)}
    ${section("Bonus Actions", m.bonusActions)}
    ${section("Reactions", m.reactions)}
  </article>`;
}

function loreBlock(m) {
  const L = m.lore || {};
  return html`
  <section class="lore">
    <p class="summary">${esc(L.summary)}</p>
    <h3>Origin</h3><p>${esc(L.origin)}</p>
    <h3>Habitat</h3><p>${esc(L.habitat)}</p>
    <h3>Behavior</h3><p>${esc(L.behavior)}</p>
    <h3>Adventure Hooks</h3>
    <ol>${(L.hooks || []).map((h) => `<li>${esc(h)}</li>`).join("")}</ol>
  </section>`;
}

function monsterPage(m, { back = "#/", backLabel = "Bestiary", actions = "" } = {}) {
  return html`
    ${back ? `<a class="back" href="${back}">← ${backLabel}</a>` : ""}
    <div class="monster">
      <div>
        <figure class="plate">${artFor(m)}<figcaption>${esc(m.parents.join(" + "))}</figcaption></figure>
        <div class="title-block" style="margin-top:1.6rem">
          <h1>${esc(m.name)}</h1>
          <div class="epithet">${esc(m.epithet)}</div>
        </div>
        ${actions}
        ${loreBlock(m)}
      </div>
      <div>${statblock(m)}</div>
    </div>`;
}

function card(m, href) {
  return html`
    <a class="card" href="${href}">
      <div class="card-art">${artFor(m)}</div>
      <div class="card-body">
        <h3>${esc(m.name)}</h3>
        <div class="formula">${esc(m.parents.join(" + "))}</div>
        <div class="meta"><span>${esc(m.size)} ${esc(m.type.split(" (")[0])}</span><span class="badge">CR ${esc(m.cr)}</span></div>
      </div>
    </a>`;
}

// ---------------------------------------------------------------- views
function renderBestiary() {
  view.innerHTML = html`
    <h1>The Bestiary</h1>
    <p class="lede">Creatures that should never have met, recorded with their lore, statistics and abilities for the curious and the foolhardy.</p>
    <div class="toolbar">
      <input id="q" type="search" placeholder="Search by name, parent, or tag…" aria-label="Search the bestiary">
      <select id="sort" aria-label="Sort">
        <option value="name">Sort: Name</option>
        <option value="cr">Sort: Challenge</option>
      </select>
    </div>
    <div class="grid" id="grid"></div>`;
  const grid = view.querySelector("#grid");
  const draw = () => {
    const q = view.querySelector("#q").value.toLowerCase().trim();
    const sort = view.querySelector("#sort").value;
    const list = BESTIARY.filter((m) =>
      !q || [m.name, m.epithet, ...m.parents, ...(m.tags || [])].join(" ").toLowerCase().includes(q)
    ).sort((a, b) => (sort === "cr" ? parseFloat(a.cr) - parseFloat(b.cr) : a.name.localeCompare(b.name)));
    grid.innerHTML =
      list.map((m) => card(m, `#/m/${m.id}`)).join("") +
      `<a class="card new" href="#/lab"><div class="plus">+</div><div class="formula">Splice a new monster in the Fusion Lab</div></a>`;
  };
  view.querySelector("#q").addEventListener("input", draw);
  view.querySelector("#sort").addEventListener("change", draw);
  draw();
}

function renderMonster(id) {
  const m = BESTIARY.find((x) => x.id === id);
  if (!m) return renderNotFound();
  view.innerHTML = monsterPage(m);
  document.title = `${m.name} · Monster Lab`;
}

function labState() {
  const params = new URLSearchParams(location.hash.split("?")[1] || "");
  return {
    a: params.get("a") || "werewolf",
    b: params.get("b") || "gelatinous-cube",
    seed: parseInt(params.get("seed") || "1", 10),
    chaos: Math.max(0, Math.min(3, parseInt(params.get("chaos") || "1", 10)))
  };
}

function setLab(s) {
  const q = new URLSearchParams({ a: s.a, b: s.b, seed: s.seed, chaos: s.chaos });
  history.replaceState(null, "", `#/lab?${q}`);
  renderLab();
}

function renderLab() {
  const s = labState();
  const opts = (sel) => BASES.map((b) => `<option value="${b.id}" ${b.id === sel ? "selected" : ""}>${esc(b.name)} (CR ${b.cr})</option>`).join("");
  let m;
  try { m = fuse(s.a, s.b, s.seed, s.chaos); } catch { return setLab({ ...s, a: "werewolf", b: "gelatinous-cube" }); }
  view.innerHTML = html`
    <h1>The Fusion Lab</h1>
    <p class="lede">Choose two specimens and splice them together. Each seed produces a different creature. Save the ones you like to your notebook, or export them to add to the bestiary.</p>
    <div class="lab">
      <aside class="bench">
        <h2>Specimens</h2>
        <label for="a">Specimen A</label>
        <select id="a">${opts(s.a)}</select>
        <div class="splice">+</div>
        <label for="b">Specimen B</label>
        <select id="b">${opts(s.b)}</select>
        <label for="chaos" class="chaos-label"><span>Mutation</span><span id="chaosv">${["Stable", "Mild", "Wild", "Unhinged"][s.chaos]}</span></label>
        <input id="chaos" type="range" min="0" max="3" step="1" value="${s.chaos}">
        <div class="btns">
          <button class="btn primary" id="reroll">⚗ Splice again</button>
          <button class="btn" id="swap">⇄ Swap</button>
          <button class="btn" id="random">🎲 Random pair</button>
        </div>
        <div class="btns">
          <button class="btn" id="save">Save to notebook</button>
          <button class="btn" id="link">Copy link</button>
          <button class="btn" id="json">Export JSON</button>
        </div>
        <p class="hint">Seed ${s.seed}. The link reproduces this exact monster.</p>
      </aside>
      <section id="result">${monsterPage(m, { back: "" })}</section>
    </div>`;

  const $ = (id) => view.querySelector("#" + id);
  $("a").onchange = () => setLab({ ...s, a: $("a").value });
  $("b").onchange = () => setLab({ ...s, b: $("b").value });
  $("chaos").oninput = () => setLab({ ...s, chaos: +$("chaos").value });
  $("reroll").onclick = () => setLab({ ...s, seed: Math.floor(Math.random() * 1e6) });
  $("swap").onclick = () => setLab({ ...s, a: s.b, b: s.a });
  $("random").onclick = () => {
    const ids = BASES.map((b) => b.id);
    let a = ids[Math.floor(Math.random() * ids.length)], b;
    do { b = ids[Math.floor(Math.random() * ids.length)]; } while (b === a);
    setLab({ ...s, a, b, seed: Math.floor(Math.random() * 1e6) });
  };
  $("save").onclick = () => { notebook.add(m); toast(`${m.name} saved to notebook`); };
  $("link").onclick = async () => {
    try { await navigator.clipboard.writeText(location.href); toast("Link copied"); }
    catch { toast("Couldn't copy. Use the address bar."); }
  };
  $("json").onclick = () => download(`${m.id}.json`, m);
}

function renderNotebook(id) {
  if (id) {
    const m = notebook.get(id);
    if (!m) return renderNotFound();
    const g = m.generated;
    view.innerHTML = monsterPage(m, {
      back: "#/notebook", backLabel: "Notebook",
      actions: `<div class="btns">
        <a class="btn" href="#/lab?a=${g.a}&b=${g.b}&seed=${g.seed}&chaos=${g.chaos}">Open in lab</a>
        <button class="btn" id="json">Export JSON</button>
        <button class="btn danger" id="del">Remove</button></div>`
    });
    view.querySelector("#json").onclick = () => download(`${m.id}.json`, m);
    view.querySelector("#del").onclick = () => { notebook.remove(m.id); location.hash = "#/notebook"; };
    return;
  }
  const list = notebook.all();
  view.innerHTML = html`
    <h1>Lab Notebook</h1>
    <p class="lede">Fusions you have saved. They are stored in this browser only. Export them as JSON to promote a favorite into <code>js/bestiary-data.js</code>.</p>
    ${list.length ? `<div class="toolbar"><button class="btn" id="all">Export all as JSON</button></div>` : ""}
    ${list.length
      ? `<div class="grid">${list.map((m) => card(m, `#/notebook/${encodeURIComponent(m.id)}`)).join("")}</div>`
      : `<div class="empty">The notebook is empty. <a href="#/lab">Splice something.</a></div>`}`;
  view.querySelector("#all")?.addEventListener("click", () => download("monster-lab-notebook.json", list));
}

function renderStyle() {
  view.innerHTML = html`
    <div class="prose">
      <h1>Art Style: The Ink &amp; Wash Field Journal</h1>
      <p class="lede">Every plate in the bestiary looks like a page torn from a naturalist's sketchbook: sepia ink linework, loose watercolor washes, and hatching for shadow, on aged parchment.</p>
      <div class="style-strip">${BESTIARY.map((m) => `<img src="${m.art}" alt="${esc(m.name)}">`).join("")}</div>
      <h2>The three layers</h2>
      <ol>
        <li><b>Wash.</b> Flat, muted color shapes with bleeding edges and paper grain. One or two hues per creature, never fully saturated.</li>
        <li><b>Hatching.</b> Thin parallel lines for shadow, at roughly 55–70°, on the side away from the light.</li>
        <li><b>Ink.</b> A wobbly sepia-black outline that reads as a dip pen. It is heavier for silhouettes and lighter for detail.</li>
      </ol>
      <h2>Palette</h2>
      <div class="swatches">
        ${[["Parchment", "#efe6c8"], ["Iron-gall ink", "#2b1d14"], ["Sepia", "#6b4a2f"], ["Verdigris", "#5f8f87"], ["Moss", "#7d8f5a"], ["Ochre", "#d4a23a"], ["Oxblood", "#8a3b2e"], ["Slate", "#5d6b7a"], ["Ghostlight", "#c9d6dc"]]
          .map(([n, c]) => `<div class="swatch"><i style="background:${c}"></i>${n}<br><code>${c}</code></div>`).join("")}
      </div>
      <h2>Composition rules</h2>
      <ul>
        <li>One creature, centered and fully visible, on a transparent or parchment ground.</li>
        <li>A soft ground shadow and one small piece of environment that tells the lore: a moon, fen reeds, a salt statue.</li>
        <li>A single light accent such as a glowing eye, lantern or moon, and nothing else that glows.</li>
        <li>Show both parents at a glance. Someone who sees the plate should be able to guess the formula.</li>
      </ul>
      <h2>Prompt template for image generators</h2>
      <p>If you'd rather paint with an AI image model, this prompt keeps new plates consistent with the hand-built SVGs:</p>
      <div class="prompt">Naturalist field-journal illustration of a [MONSTER: e.g. "gelatinous cube with a howling wolf's head bursting from its top, a wolf skull floating inside"], fantasy bestiary plate, sepia iron-gall ink linework with slightly wobbly dip-pen strokes, loose muted watercolor washes in [2 COLORS], cross-hatching for shadow, aged parchment background, single creature centered, small ground shadow, one glowing accent, 18th-century natural history engraving meets tabletop RPG monster manual, no text, no border</div>
      <h2>Making new plates</h2>
      <p>The four bestiary plates are generated by <code>tools/make_art.py</code>. Each is a few hand-placed paths run through shared ink and wash filters. To draw a new monster, add a function there, run <code>python3 tools/make_art.py</code>, and point the monster's <code>art</code> field at the new file. Drop-in PNGs or JPGs from any artist or model work too.</p>
    </div>`;
}

function renderNotFound() {
  view.innerHTML = `<div class="empty">This specimen escaped. <a href="#/">Back to the bestiary.</a></div>`;
}

// ---------------------------------------------------------------- router
function route() {
  const [path] = location.hash.replace(/^#/, "").split("?");
  const parts = path.split("/").filter(Boolean);
  const tab = parts[0] === "lab" ? "lab" : parts[0] === "notebook" ? "notebook" : parts[0] === "style" ? "style" : "bestiary";
  document.querySelectorAll(".tabs a").forEach((a) => (a.dataset.tab === tab ? a.setAttribute("aria-current", "page") : a.removeAttribute("aria-current")));
  document.title = "Monster Lab";
  if (parts[0] === "m") renderMonster(parts[1]);
  else if (parts[0] === "lab") renderLab();
  else if (parts[0] === "notebook") renderNotebook(parts[1] && decodeURIComponent(parts[1]));
  else if (parts[0] === "style") renderStyle();
  else renderBestiary();
  if (!location.hash.startsWith("#/lab")) window.scrollTo(0, 0);
}

window.addEventListener("hashchange", route);
route();
