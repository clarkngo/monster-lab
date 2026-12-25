# Monster Lab

A field journal of unlikely fusions: a static site for brainstorming monsters made by splicing two others together (a werewolf crossed with a gelatinous cube, a mimic crossed with a will-o'-wisp, and so on). Each entry has lore, a 5e-style stat block, abilities and adventure hooks.

- **My Bestiary** (the home page) holds your own fusions. Monsters you publish come from `js/my-monsters.js`, and drafts are kept in your browser.
- **Fusion Lab** splices any two creatures you type, whether they're built-in specimens or free text like "Teapot" or "Ice Dragon". It generates a name, lore, stats, a "splice" ability and mutations, and every result has a shareable link. Use **Save & edit** to rewrite anything and upload your own art.
- **Examples** has eight finished fusions with hand-drawn ink-and-watercolor plates.
- **Art Style** is the style guide, along with a prompt template for image generators.

## Run locally

```bash
python3 -m http.server 8000
```

Then open http://localhost:8000. It uses ES modules, so opening `index.html` directly from disk won't work.

## Publish your monsters

Drafts you save in the Lab live in your browser only. To put them on the live site:

1. In **My Bestiary**, click **Export all**.
2. Paste the objects from the file into the `MY_MONSTERS` array in `js/my-monsters.js`, then commit and push. You can also hand the file to Claude and ask it to publish them.

Uploaded art is embedded in the JSON as an image. For big images, move them into `art/` and point the `art` field at the file instead.

## At the Table: running a monster

Each monster page can end with an **At the Table** section for the game master:

- **Talking & Interacting**: ways to handle it without a fight.
- **How It Fights**: what it does each round.
- **How to Beat It**: weaknesses the players can discover.
- **Retreat & Surrender**: what makes it back off or give up.
- **Clues for Your Players**: hints in the order you'd reveal them. Each clue has a stage, such as Rumor, Sign, Lore DC 12, Social, Prop or In the fight. Give every weakness more than one clue, because players will miss some of them.

You can edit all of these in the editor. In `js/my-monsters.js` they're stored under `table: { interact, tactics, defeat, retreat, clues: [{ name, text }] }`.

## Understanding free-text creatures

`js/custom.js` matches keywords in a typed name to themes such as dragon, frost, fiend, animated object or beast. When a name matches two themes, the gene pools blend (for example, "Ice Dragon"). If nothing matches, the Lab makes a stable guess. Add keywords or themes there to teach it new creatures.

## Add a base specimen to the Lab

Add an entry to `BASES` in `js/bases.js` (it then appears in the Lab's suggestion list). Its `triggers` and `effects` are half-sentences that get cross-spliced with other bases, so write them so they can pair with anything.

## Deploy

GitHub Pages → Settings → Pages → Deploy from branch → `main` / root. There is no build step.

---
This is fan-made. The stat blocks use the 5th-edition format, and all the text is original. It is not affiliated with Wizards of the Coast.
