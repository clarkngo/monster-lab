import { BESTIARY as EXAMPLES } from "./bestiary-data.js";
import { MY_MONSTERS } from "./my-monsters.js";
import { BASES } from "./bases.js";
import { fuse, mod, signed, XP, rngFrom, SIZES } from "./fusion.js";
import { resolveSpecimen } from "./custom.js";

const view = document.getElementById("view");
const DRAFTS_KEY = "monster-lab-notebook-v1"; // kept from the old Notebook so earlier saves carry over

const FUN_PICKS = ["Teapot", "Ice Dragon", "Hellhound", "Clown", "Shark", "Robot", "Angel", "Rose", "Accountant",
  "Pumpkin", "Wizard", "Storm", "Grandfather Clock", "Pirate", "Jellyfish", "Yeti", "Pixie", "Cactus", "Raven", "Lich"];

// ---------------------------------------------------------------- helpers
const esc = (s = "") => String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const slugify = (s) => String(s).toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "") || "monster";
const hashStr = (s) => { let h = 2166136261; for (const c of String(s)) h = Math.imul(h ^ c.charCodeAt(0), 16777619); return h >>> 0; };
const clone = (o) => JSON.parse(JSON.stringify(o));

function toast(msg, href) {
  let t = document.querySelector(".toast");
  if (!t) { t = document.createElement("div"); t.className = "toast"; t.setAttribute("role", "status"); document.body.append(t); }
  t.innerHTML = href ? `${esc(msg)} <a href="${href}">View</a>` : esc(msg);
  t.classList.add("show");
  clearTimeout(t._h);
  t._h = setTimeout(() => t.classList.remove("show"), 2600);
}

function download(filename, data) {
  const blob = new Blob([JSON.stringify(data, null, 2)], { type: "application/json" });
  const a = Object.assign(document.createElement("a"), { href: URL.createObjectURL(blob), download: filename });
  a.click();
  setTimeout(() => URL.revokeObjectURL(a.href), 1000);
}

// ---------------------------------------------------------------- my bestiary store
// Published monsters come from js/my-monsters.js. Drafts live in localStorage and
// override a published entry with the same id ("edited").
const drafts = {
  all() { try { return JSON.parse(localStorage.getItem(DRAFTS_KEY)) || []; } catch { return []; } },
  save(list) {
    try { localStorage.setItem(DRAFTS_KEY, JSON.stringify(list)); return true; }
    catch { toast("Browser storage is full. Try a smaller image."); return false; }
  },
  put(m) { const l = this.all().filter((x) => x.id !== m.id); l.unshift(m); return this.save(l); },
  remove(id) { this.save(this.all().filter((x) => x.id !== id)); },
  get(id) { return this.all().find((x) => x.id === id); }
};

function mine() {
  const d = drafts.all();
  const out = d.map((m) => ({ ...m, _status: MY_MONSTERS.some((p) => p.id === m.id) ? "edited" : "draft" }));
  for (const p of MY_MONSTERS) if (!d.some((m) => m.id === p.id)) out.push({ ...p, _status: "published" });
  return out;
}
const getMine = (id) => mine().find((m) => m.id === id);
const strip = (m) => { const { _status, ...rest } = m; return rest; };

function uniqueId(base) {
  const taken = new Set([...mine().map((m) => m.id), ...EXAMPLES.map((m) => m.id)]);
  let id = slugify(base), n = 2;
  while (taken.has(id)) id = `${slugify(base)}-${n++}`;
  return id;
}

// ---------------------------------------------------------------- art
function artFor(m) {
  if (m.art) return `<img src="${esc(m.art)}" alt="Illustration of the ${esc(m.name)}" loading="lazy">`;
  const g = m.generated || { a: m.parents?.[0] || m.name || "?", b: m.parents?.[1] || "?", seed: hashStr(m.id || m.name) % 100000 };
  return specimenPlate(m.name, g.a, g.b, g.seed);
}

// Procedural "specimen plate": both parents' glyphs in a bell jar, in the bestiary's ink style.
function specimenPlate(name, a, b, seed) {
  const A = resolveSpecimen(a || "?") || resolveSpecimen("?"), B = resolveSpecimen(b || "?") || resolveSpecimen("?");
  const r = rngFrom(seed);
  const rotA = (r() * 24 - 12).toFixed(1), rotB = (r() * 40 - 20).toFixed(1);
  const dx = (r() * 30 - 15).toFixed(1), dy = (r() * 20 - 10).toFixed(1);
  const uid = `p${seed}${hashStr(a + b) % 9999}`;
  const no = String(seed % 10000).padStart(4, "0");
  return `
<svg viewBox="0 0 400 400" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Specimen plate for the ${esc(name)}">
  <defs>
    <filter id="ink${uid}"><feTurbulence type="fractalNoise" baseFrequency="0.04" numOctaves="2" seed="${seed % 97}"/><feDisplacementMap in="SourceGraphic" scale="2.6"/></filter>
    <filter id="wash${uid}" x="-20%" y="-20%" width="140%" height="140%"><feTurbulence type="fractalNoise" baseFrequency="0.02" numOctaves="3" seed="${seed % 89}" result="n"/><feDisplacementMap in="SourceGraphic" in2="n" scale="12" result="d"/><feGaussianBlur in="d" stdDeviation="1.4"/></filter>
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
    <path d="${B.glyph}" fill="none" stroke="#2b1d14" stroke-width="1.4" stroke-linejoin="round" stroke-linecap="round" filter="url(#ink${uid})"/>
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

// Shrink an uploaded image so it fits comfortably in browser storage.
function readImage(file) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onerror = reject;
    reader.onload = () => {
      if (file.type === "image/svg+xml") return resolve(reader.result);
      const img = new Image();
      img.onload = () => {
        const max = 800, s = Math.min(1, max / Math.max(img.width, img.height));
        const c = Object.assign(document.createElement("canvas"), { width: Math.round(img.width * s), height: Math.round(img.height * s) });
        const ctx = c.getContext("2d");
        ctx.fillStyle = "#efe6c8";
        ctx.fillRect(0, 0, c.width, c.height);
        ctx.drawImage(img, 0, 0, c.width, c.height);
        resolve(c.toDataURL("image/jpeg", 0.85));
      };
      img.onerror = reject;
      img.src = reader.result;
    };
    reader.readAsDataURL(file);
  });
}

// ---------------------------------------------------------------- stat block + lore
function statblock(m) {
  const ab = m.abilities || {};
  const prop = (label, value) => (value !== undefined && value !== null && String(value).trim() ? `<p class="prop"><b>${label}</b> <span>${esc(value)}</span></p>` : "");
  const feats = (list) => (list || []).filter((f) => f.name || f.text).map((f) => `<p class="feat"><b>${esc(f.name)}.</b> ${esc(f.text)}</p>`).join("");
  const section = (title, list) => (list && list.some((f) => f.name || f.text) ? `<div class="section-title">${title}</div>${feats(list)}` : "");
  const xp = XP[m.cr];
  return `
  <article class="statblock" aria-label="Stat block">
    <h2>${esc(m.name || "Unnamed Monster")}</h2>
    <div class="sub">${esc(m.size)} ${esc(m.type)}${m.alignment ? `, ${esc(m.alignment)}` : ""}</div>
    <hr class="taper">
    ${prop("Armor Class", `${m.ac ?? ""}${m.acNote ? ` (${m.acNote})` : ""}`)}
    ${prop("Hit Points", `${m.hp ?? ""}${m.hpDice ? ` (${m.hpDice})` : ""}`)}
    ${prop("Speed", m.speed)}
    <hr class="taper">
    <div class="abilities">
      ${["str", "dex", "con", "int", "wis", "cha"].map((k) => `<div><b>${k.toUpperCase()}</b><span>${ab[k] ?? 10} (${signed(mod(ab[k] ?? 10))})</span></div>`).join("")}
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
    ${prop("Challenge", m.cr ? `${m.cr}${xp ? ` (${xp.toLocaleString()} XP)` : ""}` : "")}
    <hr class="taper">
    ${feats(m.traits)}
    ${section("Actions", m.actions)}
    ${section("Bonus Actions", m.bonusActions)}
    ${section("Reactions", m.reactions)}
  </article>`;
}

function loreBlock(m) {
  const L = m.lore || {};
  const part = (h, t) => (t ? `<h3>${h}</h3><p>${esc(t)}</p>` : "");
  const hooks = (L.hooks || []).filter(Boolean);
  return `
  <section class="lore">
    ${L.summary ? `<p class="summary">${esc(L.summary)}</p>` : ""}
    ${part("Origin", L.origin)}
    ${part("Habitat", L.habitat)}
    ${part("Behavior", L.behavior)}
    ${hooks.length ? `<h3>Adventure Hooks</h3><ol>${hooks.map((h) => `<li>${esc(h)}</li>`).join("")}</ol>` : ""}
  </section>`;
}

// "At the Table": how to run the monster — talk, tactics, weaknesses, retreat, and clues.
const TABLE_PARTS = [
  ["interact", "Talking & Interacting", "Ways to deal with it without a fight."],
  ["tactics", "How It Fights", "What it does each round, so it plays like itself."],
  ["defeat", "How to Beat It", "Weaknesses the players can discover and exploit."],
  ["retreat", "Retreat & Surrender", "What makes it back off, flee, or give up."],
];
const STR_LISTS = new Set(["lore.hooks", ...TABLE_PARTS.map(([k]) => `table.${k}`)]);

function tableBlock(m) {
  const T = m.table || {};
  const parts = TABLE_PARTS.map(([k, h]) => [h, (T[k] || []).filter(Boolean)]).filter(([, l]) => l.length);
  const clues = (T.clues || []).filter((c) => c && (c.name || c.text));
  if (!parts.length && !clues.length) return "";
  return `
  <section class="table-guide" aria-labelledby="tg-h">
    <h2 id="tg-h">At the Table</h2>
    <p class="tg-intro">How to run ${esc(m.name)}: ways to talk to it, how it fights, how the party can win, and the clues that let them work it out.</p>
    ${parts.length ? `<div class="tg-grid">${parts.map(([h, l]) => `
      <div class="tg-card"><h3>${h}</h3><ul>${l.map((x) => `<li>${esc(x)}</li>`).join("")}</ul></div>`).join("")}
    </div>` : ""}
    ${clues.length ? `
    <div class="tg-clues">
      <h3>Clues for Your Players</h3>
      <p class="hint">Drop these early, in roughly this order, and give each weakness more than one clue. Players miss things, so a second or third clue makes sure they can still find it.</p>
      <ol>${clues.map((c) => `<li><span class="stage">${esc(c.name || "Clue")}</span> ${esc(c.text)}</li>`).join("")}</ol>
    </div>` : ""}
  </section>`;
}

const STATUS_LABEL = { draft: "Draft", edited: "Unpublished edits", published: "Published" };

function monsterPage(m, { back = "", backLabel = "", actions = "" } = {}) {
  return `
    ${back ? `<a class="back" href="${back}">← ${backLabel}</a>` : ""}
    <div class="monster">
      <div>
        <figure class="plate">${artFor(m)}<figcaption>${esc((m.parents || []).filter(Boolean).join(" + "))}</figcaption></figure>
        <div class="title-block" style="margin-top:1.6rem">
          ${m._status ? `<span class="status ${m._status}">${STATUS_LABEL[m._status]}</span>` : ""}
          <h1>${esc(m.name)}</h1>
          <div class="epithet">${esc(m.epithet)}</div>
        </div>
        ${actions}
        ${loreBlock(m)}
      </div>
      <div>${statblock(m)}</div>
    </div>
    ${tableBlock(m)}`;
}

function card(m, href) {
  return `
    <a class="card" href="${href}">
      <div class="card-art">${artFor(m)}</div>
      <div class="card-body">
        <h3>${esc(m.name)}</h3>
        <div class="formula">${esc((m.parents || []).filter(Boolean).join(" + "))}</div>
        <div class="meta"><span>${esc(m.size)} ${esc(String(m.type || "").split(" (")[0])}</span>
          <span>${m._status && m._status !== "published" ? `<span class="status ${m._status}">${STATUS_LABEL[m._status]}</span> ` : ""}<span class="badge">CR ${esc(m.cr)}</span></span></div>
      </div>
    </a>`;
}

function gridWithSearch(list, hrefFor, extraCard = "") {
  view.insertAdjacentHTML("beforeend", `
    <div class="toolbar">
      <input id="q" type="search" placeholder="Search by name, parent, or tag…" aria-label="Search">
      <select id="sort" aria-label="Sort">
        <option value="name">Sort: Name</option>
        <option value="cr">Sort: Challenge</option>
      </select>
    </div>
    <div class="grid" id="grid"></div>`);
  const grid = view.querySelector("#grid");
  const draw = () => {
    const q = view.querySelector("#q").value.toLowerCase().trim();
    const sort = view.querySelector("#sort").value;
    const shown = list
      .filter((m) => !q || [m.name, m.epithet, ...(m.parents || []), ...(m.tags || [])].join(" ").toLowerCase().includes(q))
      .sort((a, b) => (sort === "cr" ? parseFloat(a.cr) - parseFloat(b.cr) : String(a.name).localeCompare(b.name)));
    grid.innerHTML = shown.map((m) => card(m, hrefFor(m))).join("") + extraCard;
  };
  view.querySelector("#q").addEventListener("input", draw);
  view.querySelector("#sort").addEventListener("change", draw);
  draw();
}

// ---------------------------------------------------------------- views: my bestiary
function renderMine() {
  const list = mine();
  const nDrafts = list.filter((m) => m._status !== "published").length;
  view.innerHTML = `
    <h1>My Bestiary</h1>
    <p class="lede">Your own fusions. Splice two creatures in the Lab (any two, even ones that don't exist yet), tweak the result, and save it here.</p>
    <div class="toolbar">
      <a class="btn primary-inline" href="#/lab">⚗ Fuse a new monster</a>
      ${list.length ? `<button class="btn" id="exportAll">Export all</button>` : ""}
      <label class="btn" for="importFile">Import</label>
      <input type="file" id="importFile" accept="application/json,.json" hidden>
    </div>
    ${nDrafts ? `<p class="hint publish-hint">📌 ${nDrafts} draft${nDrafts > 1 ? "s are" : " is"} saved in this browser only. To put ${nDrafts > 1 ? "them" : "it"} on the live site for everyone, click <b>Export all</b> and add the file to <code>js/my-monsters.js</code> (or hand it to Claude).</p>` : ""}`;
  if (list.length) {
    gridWithSearch(list, (m) => `#/mine/${encodeURIComponent(m.id)}`,
      `<a class="card new" href="#/lab"><div class="plus">+</div><div class="formula">Fuse another</div></a>`);
  } else {
    view.insertAdjacentHTML("beforeend", `
      <div class="empty-state">
        <div class="plus">⚗</div>
        <h2>Your bestiary is empty</h2>
        <p>Head to the <a href="#/lab">Fusion Lab</a> and splice two creatures together, such as a <a href="#/lab?a=Dragon&b=Teapot&seed=3&chaos=1">dragon and a teapot</a> or a <a href="#/lab?a=Accountant&b=Kraken%20Spawn&seed=12&chaos=1">kraken and an accountant</a>. Or browse the <a href="#/examples">Examples</a> to see what a finished entry looks like.</p>
      </div>`);
  }
  view.querySelector("#exportAll")?.addEventListener("click", () => download("my-monsters.json", mine().map(strip)));
  view.querySelector("#importFile").addEventListener("change", async (e) => {
    const f = e.target.files[0];
    if (!f) return;
    try {
      let data = JSON.parse(await f.text());
      if (!Array.isArray(data)) data = [data];
      const ok = data.filter((m) => m && m.name);
      ok.forEach((m) => drafts.put({ ...strip(m), id: m.id || uniqueId(m.name) }));
      toast(`Imported ${ok.length} monster${ok.length === 1 ? "" : "s"}`);
      renderMine();
    } catch { toast("That file isn't a Monster Lab export."); }
  });
}

function renderMineMonster(id) {
  const m = getMine(id);
  if (!m) return renderNotFound();
  const g = m.generated;
  const removeLabel = m._status === "draft" ? "Delete" : m._status === "edited" ? "Discard edits" : "";
  view.innerHTML = monsterPage(m, {
    back: "#/", backLabel: "My Bestiary",
    actions: `<div class="btns">
      <a class="btn" href="#/mine/${encodeURIComponent(m.id)}/edit">✎ Edit</a>
      ${g ? `<a class="btn" href="#/lab?${new URLSearchParams({ a: g.a, b: g.b, seed: g.seed, chaos: g.chaos })}">Reopen in lab</a>` : ""}
      <button class="btn" id="json">Export JSON</button>
      ${removeLabel ? `<button class="btn danger" id="del">${removeLabel}</button>` : ""}</div>`
  });
  document.title = `${m.name} · Monster Lab`;
  view.querySelector("#json").onclick = () => download(`${m.id}.json`, strip(m));
  view.querySelector("#del")?.addEventListener("click", () => {
    if (!confirm(m._status === "draft" ? `Delete ${m.name}? This can't be undone.` : `Discard your edits to ${m.name}?`)) return;
    drafts.remove(m.id);
    location.hash = m._status === "draft" ? "#/" : `#/mine/${encodeURIComponent(m.id)}`;
    if (m._status !== "draft") route();
  });
}

// ---------------------------------------------------------------- views: editor
const LIST_FIELDS = [["traits", "Traits"], ["actions", "Actions"], ["bonusActions", "Bonus Actions"], ["reactions", "Reactions"]];
const TEXT_FIELDS = [
  ["saves", "Saving Throws"], ["skills", "Skills"], ["damageVulnerabilities", "Damage Vulnerabilities"],
  ["damageResistances", "Damage Resistances"], ["damageImmunities", "Damage Immunities"],
  ["conditionImmunities", "Condition Immunities"], ["senses", "Senses"], ["languages", "Languages"]
];

function getPath(o, path) { return path.split(".").reduce((x, k) => (x == null ? x : x[k]), o); }
function setPath(o, path, v) {
  const ks = path.split(".");
  let x = o;
  ks.slice(0, -1).forEach((k, i) => { if (x[k] == null) x[k] = /^\d+$/.test(ks[i + 1]) ? [] : {}; x = x[k]; });
  x[ks.at(-1)] = v;
}

// When a monster is renamed, update the old name inside its traits, actions and lore too.
function renameEverywhere(obj, from, to) {
  if (!from || !to || from === to) return;
  const re = new RegExp(from.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"), "gi");
  const fix = (s) => s.replace(re, (m) => (m[0] === m[0].toUpperCase() ? to : to.toLowerCase()));
  const walk = (o) => {
    for (const k of Object.keys(o)) {
      if (k === "name" && o === obj) continue;
      if (k === "art" || k === "generated" || k === "parents") continue;
      if (typeof o[k] === "string") o[k] = fix(o[k]);
      else if (o[k] && typeof o[k] === "object") walk(o[k]);
    }
  };
  walk(obj);
}

function renderEditor(id, inProgress = null) {
  const existing = inProgress || getMine(id);
  if (!existing) return renderNotFound();
  const d = clone(strip(existing));
  d._origName = d._origName || existing.name; // remembered across re-renders so a rename can be applied on save
  d.lore = d.lore || {}; d.lore.hooks = d.lore.hooks || [];
  d.table = d.table || {};
  for (const [k] of TABLE_PARTS) d.table[k] = d.table[k] || [];
  d.table.clues = d.table.clues || [];
  d.abilities = d.abilities || { str: 10, dex: 10, con: 10, int: 10, wis: 10, cha: 10 };
  d.parents = d.parents || ["", ""];
  for (const [k] of LIST_FIELDS) d[k] = d[k] || [];

  const input = (path, label, opts = {}) => {
    const v = getPath(d, path) ?? "";
    const attrs = `data-path="${path}" ${opts.num ? 'data-num="1" type="number"' : 'type="text"'} value="${esc(v)}" ${opts.placeholder ? `placeholder="${esc(opts.placeholder)}"` : ""}`;
    return `<label class="field ${opts.cls || ""}"><span>${label}</span><input ${attrs}></label>`;
  };
  const area = (path, label, rows = 3) => `<label class="field wide"><span>${label}</span><textarea data-path="${path}" rows="${rows}">${esc(getPath(d, path) ?? "")}</textarea></label>`;
  const listBlock = (key, title) => `
    <fieldset><legend>${title}</legend>
      ${d[key].map((f, i) => `
        <div class="feat-row">
          <input type="text" data-path="${key}.${i}.name" value="${esc(f.name)}" placeholder="Name" aria-label="${title} ${i + 1} name">
          <button type="button" class="x" data-del="${key}.${i}" aria-label="Remove ${esc(f.name || "entry")}">×</button>
          <textarea data-path="${key}.${i}.text" rows="3" placeholder="What it does…" aria-label="${title} ${i + 1} text">${esc(f.text)}</textarea>
        </div>`).join("")}
      <button type="button" class="btn small" data-add="${key}">+ Add ${title.replace(/s$/, "").toLowerCase()}</button>
    </fieldset>`;

  const strList = (path, label, add, rows = 2) => `
    <div class="hooks">
      <span class="field-label">${label}</span>
      ${getPath(d, path).map((h, i) => `<div class="hook-row"><textarea data-path="${path}.${i}" rows="${rows}" aria-label="${label} ${i + 1}">${esc(h)}</textarea><button type="button" class="x" data-del="${path}.${i}" aria-label="Remove">×</button></div>`).join("")}
      <button type="button" class="btn small" data-add="${path}">+ ${add}</button>
    </div>`;

  view.innerHTML = `
    <a class="back" href="#/mine/${encodeURIComponent(d.id)}">← Back without saving</a>
    <h1 style="margin-top:.6rem">Edit ${esc(d.name)}</h1>
    <div class="editor">
      <form id="ed" autocomplete="off">
        <fieldset><legend>Art</legend>
          <div class="art-row">
            <div class="art-thumb" id="thumb">${artFor(d)}</div>
            <div>
              <label class="btn" for="artFile">Upload image</label>
              <input type="file" id="artFile" accept="image/*" hidden>
              ${d.art ? `<button type="button" class="btn" id="artClear">Use specimen plate</button>` : ""}
              <p class="hint">PNG, JPG or SVG. Images are resized to 800px and stored with the monster. To match the bestiary style, see the prompt on the <a href="#/style">Art Style</a> page.</p>
            </div>
          </div>
        </fieldset>
        <fieldset><legend>Identity</legend>
          <div class="fields">
            ${input("name", "Name", { cls: "wide" })}
            ${input("epithet", "Epithet", { cls: "wide", placeholder: "The …" })}
            ${input("parents.0", "Parent A")}
            ${input("parents.1", "Parent B")}
            <label class="field"><span>Size</span><select data-path="size">${SIZES.map((s) => `<option ${s === d.size ? "selected" : ""}>${s}</option>`).join("")}</select></label>
            ${input("type", "Type", { placeholder: "monstrosity (shapechanger)" })}
            ${input("alignment", "Alignment")}
            ${input("cr", "Challenge rating")}
          </div>
        </fieldset>
        <fieldset><legend>Defenses &amp; movement</legend>
          <div class="fields">
            ${input("ac", "Armor Class", { num: true })}
            ${input("acNote", "AC note", { placeholder: "natural armor" })}
            ${input("hp", "Hit Points", { num: true })}
            ${input("hpDice", "Hit Dice", { placeholder: "10d10 + 30" })}
            ${input("speed", "Speed", { cls: "wide" })}
          </div>
        </fieldset>
        <fieldset><legend>Ability scores</legend>
          <div class="fields six">
            ${["str", "dex", "con", "int", "wis", "cha"].map((k) => input(`abilities.${k}`, k.toUpperCase(), { num: true })).join("")}
          </div>
        </fieldset>
        <fieldset><legend>Details</legend>
          <div class="fields">${TEXT_FIELDS.map(([k, l]) => input(k, l, { cls: "wide" })).join("")}</div>
        </fieldset>
        ${LIST_FIELDS.map(([k, t]) => listBlock(k, t)).join("")}
        <fieldset><legend>Lore</legend>
          ${area("lore.summary", "Summary", 2)}
          ${area("lore.origin", "Origin")}
          ${area("lore.habitat", "Habitat", 2)}
          ${area("lore.behavior", "Behavior")}
          <div class="hooks">
            <span class="field-label">Adventure hooks</span>
            ${d.lore.hooks.map((h, i) => `<div class="hook-row"><textarea data-path="lore.hooks.${i}" rows="2" aria-label="Hook ${i + 1}">${esc(h)}</textarea><button type="button" class="x" data-del="lore.hooks.${i}" aria-label="Remove hook">×</button></div>`).join("")}
            <button type="button" class="btn small" data-add="lore.hooks">+ Add hook</button>
          </div>
        </fieldset>
        <fieldset class="lore"><legend>At the Table</legend>
          <p class="hint">How to run it: ways to talk to it, its tactics, its weaknesses, what makes it retreat, and the clues that point players toward all of it.</p>
          ${TABLE_PARTS.map(([k, h, sub]) => strList(`table.${k}`, `${h} <small>${sub}</small>`, "Add note")).join("")}
          <div class="hooks">
            <span class="field-label">Clues for your players <small>Stage (Rumor, Sign, Lore DC 12, In the fight…) and what they notice</small></span>
            ${d.table.clues.map((c, i) => `
              <div class="feat-row">
                <input type="text" data-path="table.clues.${i}.name" value="${esc(c.name)}" placeholder="Rumor / Sign / Lore DC 12 / In the fight" aria-label="Clue ${i + 1} stage">
                <button type="button" class="x" data-del="table.clues.${i}" aria-label="Remove clue">×</button>
                <textarea data-path="table.clues.${i}.text" rows="2" placeholder="What the players notice…" aria-label="Clue ${i + 1} text">${esc(c.text)}</textarea>
              </div>`).join("")}
            <button type="button" class="btn small" data-add="table.clues">+ Add clue</button>
          </div>
        </fieldset>
        <fieldset><legend>Tags</legend>
          <label class="field wide"><span>Comma-separated</span><input type="text" id="tags" value="${esc((d.tags || []).filter((t) => t !== "generated").join(", "))}"></label>
        </fieldset>
        <div class="btns sticky-save">
          <button type="submit" class="btn primary">Save to My Bestiary</button>
          <a class="btn" href="#/mine/${encodeURIComponent(d.id)}">Cancel</a>
        </div>
      </form>
      <aside class="preview" aria-label="Live preview"><div class="preview-label">Live preview</div><div id="pv">${statblock(d)}</div></aside>
    </div>`;

  const form = view.querySelector("#ed");
  const pv = view.querySelector("#pv");
  const sync = (el) => {
    let v = el.value;
    if (el.dataset.num) v = v === "" ? "" : Number(v);
    setPath(d, el.dataset.path, v);
  };
  form.addEventListener("input", (e) => {
    if (e.target.dataset.path) { sync(e.target); pv.innerHTML = statblock(d); }
  });
  form.addEventListener("change", (e) => { if (e.target.dataset.path) { sync(e.target); pv.innerHTML = statblock(d); } });
  form.addEventListener("click", (e) => {
    const add = e.target.dataset.add, del = e.target.dataset.del;
    if (!add && !del) return;
    form.querySelectorAll("[data-path]").forEach(sync);
    if (add) getPath(d, add).push(STR_LISTS.has(add) ? "" : { name: "", text: "" });
    if (del) { const parts = del.split("."); const i = +parts.pop(); getPath(d, parts.join(".")).splice(i, 1); }
    persistDraftState();
  });
  const persistDraftState = () => {
    // re-render from the in-memory draft so unsaved edits survive add/remove/upload
    const y = window.scrollY;
    renderEditor(d.id, d);
    window.scrollTo(0, y);
  };
  view.querySelector("#artFile").addEventListener("change", async (e) => {
    const f = e.target.files[0];
    if (!f) return;
    try {
      form.querySelectorAll("[data-path]").forEach(sync);
      d.art = await readImage(f);
      persistDraftState();
    } catch { toast("Couldn't read that image."); }
  });
  view.querySelector("#artClear")?.addEventListener("click", () => {
    form.querySelectorAll("[data-path]").forEach(sync);
    delete d.art;
    persistDraftState();
  });
  form.addEventListener("submit", (e) => {
    e.preventDefault();
    form.querySelectorAll("[data-path]").forEach(sync);
    d.tags = view.querySelector("#tags").value.split(",").map((t) => t.trim()).filter(Boolean);
    for (const [k] of LIST_FIELDS) d[k] = d[k].filter((f) => f.name || f.text);
    d.lore.hooks = d.lore.hooks.filter(Boolean);
    for (const [k] of TABLE_PARTS) d.table[k] = d.table[k].filter(Boolean);
    d.table.clues = d.table.clues.filter((c) => c.name || c.text);
    if (!d.table.clues.length && TABLE_PARTS.every(([k]) => !d.table[k].length)) delete d.table;
    renameEverywhere(d, d._origName, d.name);
    if (d.generated?.name) renameEverywhere(d, d.generated.name, d.name); // the Lab's original name, too
    delete d._origName;
    d.updatedAt = new Date().toISOString();
    if (drafts.put(d)) { toast("Saved"); location.hash = `#/mine/${encodeURIComponent(d.id)}`; }
  });
}

// ---------------------------------------------------------------- views: lab
function labState() {
  const params = new URLSearchParams(location.hash.split("?")[1] || "");
  return {
    a: params.get("a") || "Werewolf",
    b: params.get("b") || "Gelatinous Cube",
    seed: parseInt(params.get("seed") || "1", 10) || 1,
    chaos: Math.max(0, Math.min(3, parseInt(params.get("chaos") || "1", 10) || 0))
  };
}

function setLab(s) {
  history.replaceState(null, "", `#/lab?${new URLSearchParams({ a: s.a, b: s.b, seed: s.seed, chaos: s.chaos })}`);
  renderLab();
}

function readAsHint(v) {
  const r = resolveSpecimen(v);
  if (!r) return "&nbsp;";
  return r.custom ? `reads as <b>${esc(r.readAs)}</b>` : `built-in specimen · CR ${r.cr}`;
}

function labMonsterToDraft(m) {
  const d = clone(m);
  d.id = uniqueId(m.name);
  d.generated = { ...d.generated, name: m.name };
  d.createdAt = new Date().toISOString();
  return d;
}

function renderLab() {
  const s = labState();
  let m;
  try { m = fuse(s.a, s.b, s.seed, s.chaos); } catch { return setLab({ ...s, a: "Werewolf", b: "Gelatinous Cube" }); }
  view.innerHTML = `
    <h1>The Fusion Lab</h1>
    <p class="lede">Type any two creatures, real or invented, and splice them together. Pick from the list or write your own, like <i>Teapot</i>, <i>Ice Dragon</i>, or <i>Accountant</i>. Each seed gives a different result. When you like one, save it and edit the details.</p>
    <div class="lab">
      <aside class="bench">
        <form id="labform" autocomplete="off">
          <h2>Specimens</h2>
          <label for="a">Specimen A</label>
          <input id="a" list="bases" value="${esc(s.a)}" required>
          <div class="readas" id="ra">${readAsHint(s.a)}</div>
          <div class="splice">+</div>
          <label for="b">Specimen B</label>
          <input id="b" list="bases" value="${esc(s.b)}" required>
          <div class="readas" id="rb">${readAsHint(s.b)}</div>
          <datalist id="bases">${BASES.map((b) => `<option value="${esc(b.name)}">`).join("")}${FUN_PICKS.map((n) => `<option value="${esc(n)}">`).join("")}</datalist>
          <label for="chaos" class="chaos-label"><span>Mutation</span><span id="chaosv">${["Stable", "Mild", "Wild", "Unhinged"][s.chaos]}</span></label>
          <input id="chaos" type="range" min="0" max="3" step="1" value="${s.chaos}">
          <div class="btns">
            <button class="btn primary" type="submit">⚗ Splice</button>
            <button class="btn" type="button" id="reroll">↻ Reroll</button>
            <button class="btn" type="button" id="swap">⇄ Swap</button>
            <button class="btn" type="button" id="random">🎲 Surprise me</button>
          </div>
        </form>
        <div class="btns keep">
          <button class="btn primary" id="edit">✎ Save &amp; edit</button>
          <button class="btn" id="save">Save as is</button>
          <button class="btn" id="link">Copy link</button>
        </div>
        <p class="hint">Seed ${s.seed}. The link reproduces this exact monster.</p>
      </aside>
      <section id="result">${monsterPage(m)}</section>
    </div>`;

  const $ = (id) => view.querySelector("#" + id);
  const current = () => ({ ...s, a: $("a").value.trim() || s.a, b: $("b").value.trim() || s.b });
  $("a").addEventListener("input", () => { $("ra").innerHTML = readAsHint($("a").value); });
  $("b").addEventListener("input", () => { $("rb").innerHTML = readAsHint($("b").value); });
  $("labform").onsubmit = (e) => { e.preventDefault(); setLab(current()); };
  $("chaos").oninput = () => setLab({ ...current(), chaos: +$("chaos").value });
  $("reroll").onclick = () => setLab({ ...current(), seed: Math.floor(Math.random() * 1e6) });
  $("swap").onclick = () => setLab({ ...current(), a: current().b, b: current().a });
  $("random").onclick = () => {
    const pool = [...BASES.map((b) => b.name), ...FUN_PICKS];
    const a = pool[Math.floor(Math.random() * pool.length)];
    let b;
    do { b = pool[Math.floor(Math.random() * pool.length)]; } while (b === a);
    setLab({ ...s, a, b, seed: Math.floor(Math.random() * 1e6) });
  };
  $("save").onclick = () => {
    const d = labMonsterToDraft(m);
    if (drafts.put(d)) toast(`${d.name} saved to My Bestiary`, `#/mine/${encodeURIComponent(d.id)}`);
  };
  $("edit").onclick = () => {
    const d = labMonsterToDraft(m);
    if (drafts.put(d)) location.hash = `#/mine/${encodeURIComponent(d.id)}/edit`;
  };
  $("link").onclick = async () => {
    try { await navigator.clipboard.writeText(location.href); toast("Link copied"); }
    catch { toast("Couldn't copy. Use the address bar."); }
  };
}

// ---------------------------------------------------------------- views: examples
function renderExamples() {
  view.innerHTML = `
    <h1>Examples</h1>
    <p class="lede">Eight finished fusions with hand-drawn plates, full lore and stat blocks, to show what a complete entry looks like. You can copy any of them into your own bestiary as a starting point.</p>`;
  gridWithSearch(EXAMPLES, (m) => `#/examples/${m.id}`);
}

function renderExample(id) {
  const m = EXAMPLES.find((x) => x.id === id);
  if (!m) return renderNotFound();
  view.innerHTML = monsterPage(m, {
    back: "#/examples", backLabel: "Examples",
    actions: `<div class="btns"><button class="btn" id="copy">Copy to My Bestiary and edit</button></div>`
  });
  document.title = `${m.name} · Monster Lab`;
  view.querySelector("#copy").onclick = () => {
    const d = clone(m);
    d.id = uniqueId(`${m.id}-copy`);
    d.name = `${m.name} (Copy)`;
    if (drafts.put(d)) location.hash = `#/mine/${encodeURIComponent(d.id)}/edit`;
  };
}

// ---------------------------------------------------------------- views: style
function renderStyle() {
  view.innerHTML = `
    <div class="prose">
      <h1>Art Style: The Ink &amp; Wash Field Journal</h1>
      <p class="lede">Every plate in the bestiary looks like a page torn from a naturalist's sketchbook: sepia ink linework, loose watercolor washes, and hatching for shadow, on aged parchment.</p>
      <div class="style-strip">${EXAMPLES.map((m) => `<img src="${m.art}" alt="${esc(m.name)}">`).join("")}</div>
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
      <p>To paint your own monster with an AI image model, fill in the brackets and upload the result in the editor:</p>
      <div class="prompt">Naturalist field-journal illustration of a [MONSTER: e.g. "gelatinous cube with a howling wolf's head bursting from its top, a wolf skull floating inside"], fantasy bestiary plate, sepia iron-gall ink linework with slightly wobbly dip-pen strokes, loose muted watercolor washes in [2 COLORS], cross-hatching for shadow, aged parchment background, single creature centered, small ground shadow, one glowing accent, 18th-century natural history engraving meets tabletop RPG monster manual, no text, no border</div>
      <h2>Making new plates</h2>
      <p>The example plates are generated by <code>tools/make_art.py</code>. Each is a few hand-placed paths run through shared ink and wash filters. Monsters without art get a procedural specimen plate that shows both parents in a bell jar.</p>
    </div>`;
}

function renderNotFound() {
  view.innerHTML = `<div class="empty">This specimen escaped. <a href="#/">Back to My Bestiary.</a></div>`;
}

// ---------------------------------------------------------------- router
function route() {
  const [path] = location.hash.replace(/^#/, "").split("?");
  const parts = path.split("/").filter(Boolean).map(decodeURIComponent);
  if (parts[0] === "notebook") { location.replace("#/"); return; }
  if (parts[0] === "m") { location.replace(`#/examples/${parts[1] || ""}`); return; }
  const tab = { lab: "lab", examples: "examples", style: "style" }[parts[0]] || "mine";
  document.querySelectorAll(".tabs a").forEach((a) => (a.dataset.tab === tab ? a.setAttribute("aria-current", "page") : a.removeAttribute("aria-current")));
  document.title = "Monster Lab";
  if (parts[0] === "mine" && parts[2] === "edit") renderEditor(parts[1]);
  else if (parts[0] === "mine") renderMineMonster(parts[1]);
  else if (parts[0] === "lab") renderLab();
  else if (parts[0] === "examples" && parts[1]) renderExample(parts[1]);
  else if (parts[0] === "examples") renderExamples();
  else if (parts[0] === "style") renderStyle();
  else renderMine();
  if (!location.hash.startsWith("#/lab")) window.scrollTo(0, 0);
}

window.addEventListener("hashchange", route);
route();
