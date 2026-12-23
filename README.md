# Monster Lab

A field journal of unlikely fusions: a static site for brainstorming monsters made by splicing two others together (a werewolf crossed with a gelatinous cube, a mimic crossed with a will-o'-wisp, and so on). Each entry has lore, a 5e-style stat block, abilities and adventure hooks.

- **Bestiary** has curated monsters with hand-built ink-and-watercolor SVG plates.
- **Fusion Lab** lets you pick two of 18 base specimens and generates a seeded fusion with a name, lore, stats, a "splice" ability and mutations. Every result has a shareable link.
- **Notebook** keeps the fusions you save, in your browser. You can export them as JSON.
- **Art Style** is the style guide, along with a prompt template for image generators.

## Run locally

```bash
python3 -m http.server 8000
```

Then open http://localhost:8000. It uses ES modules, so opening `index.html` directly from disk won't work.

## Add a monster to the bestiary

1. Splice one in the Lab, then click **Export JSON** (or write one by hand).
2. Paste the object into `js/bestiary-data.js`.
3. Give it art: either add a function to `tools/make_art.py` and run `python3 tools/make_art.py`, or drop a PNG/JPG into `art/`. Then set the `art` field.

## Add a base specimen to the Lab

Add an entry to `BASES` in `js/bases.js`. Its `triggers` and `effects` are half-sentences that get cross-spliced with other bases, so write them so they can pair with anything.

## Deploy

GitHub Pages → Settings → Pages → Deploy from branch → `main` / root. There is no build step.

---
This is fan-made. The stat blocks use the 5th-edition format, and all the text is original. It is not affiliated with Wizards of the Coast.
