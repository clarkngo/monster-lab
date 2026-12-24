// Lets the Fusion Lab accept ANY creature name ("Teapot", "Ice Dragon", "Hellhound").
// A typed name is matched against keyword themes; each theme is a full gene pool,
// either borrowed from a base specimen or defined here. Two matching themes blend
// (e.g. "Ice Dragon" = dragon genes + frost genes). Unknown names get a stable guess.
import { BASES } from "./bases.js";

const NEW_THEMES = {
  ice: {
    size: "Large", type: "monstrosity", typeTag: "frost-born", cr: 4, ac: 14,
    ab: [18, 10, 17, 6, 12, 8], speed: { walk: 30 }, senses: { darkvision: 60 }, perceptive: false,
    resist: [], immune: ["cold"], condImm: [], vuln: ["fire"], color: "#9fc4d4",
    glyph: "M50,38 L60,44 L60,56 L50,62 L40,56 L40,44 Z M50,10 L50,90 M15,30 L85,70 M15,70 L85,30 M42,18 L50,26 L58,18 M42,82 L50,74 L58,82",
    pre: ["Frost", "Rime", "Ice", "Glacier"], suf: ["frost", "rime", "chill", "berg"],
    adj: ["Frozen", "Rime-Crusted", "Glacial", "Frostbitten"], noun: ["Frost", "Rime", "Chill", "Winter"],
    traits: [
      { name: "Ice Walk", text: "The {n} can move across icy surfaces without an ability check, and ice and snow don't cost it extra movement." },
      { name: "Freezing Aura", text: "Any creature that starts its turn within 5 feet of the {n} takes 5 (1d10) cold damage." },
      { name: "Snow Camouflage", text: "The {n} has advantage on Dexterity (Stealth) checks made to hide in snowy terrain." }
    ],
    atk: { name: "Frost Claw", dice: [2, 6], type: "cold", reach: 5 },
    sig: { name: "Freezing Breath (Recharge 5–6)", text: "The {n} exhales a 30-foot cone of freezing mist. Each creature in that area must make a DC {dc} Constitution saving throw, taking {d} cold damage on a failure, or half as much on a success." },
    triggers: ["When the {n} takes fire damage", "When the {n} hits with its {atk}", "When a creature starts its turn within 10 feet of the {n}"],
    effects: ["frost spreads from it, and the ground within 15 feet becomes difficult terrain until the end of its next turn", "the target must succeed on a DC {dc} Constitution saving throw or have its speed reduced to 0 until the end of its next turn as ice locks its feet", "the creature takes {d} cold damage as frost creeps across its skin"],
    habitat: "frozen peaks, glacier caves, and endless winter forests",
    behavior: "moves slowly and silently through the snow and preserves its kills in ice"
  },
  storm: {
    size: "Large", type: "elemental", typeTag: "storm-born", cr: 5, ac: 14,
    ab: [16, 18, 14, 8, 12, 12], speed: { walk: 30, fly: 60 }, senses: { darkvision: 60 }, perceptive: false,
    resist: [], immune: ["lightning", "thunder"], condImm: ["exhaustion"], vuln: [], color: "#6f7f9a",
    glyph: "M20,55 C10,55 10,38 24,38 C24,22 46,18 52,32 C60,20 82,26 78,42 C92,42 92,58 80,58 Z M52,58 L42,76 L54,76 L44,94",
    pre: ["Storm", "Thun", "Gale", "Volt"], suf: ["storm", "bolt", "gale", "squall"],
    adj: ["Thundering", "Stormborn", "Crackling", "Howling"], noun: ["Storm", "Thunder", "Gale", "Squall"],
    traits: [
      { name: "Living Static", text: "A creature wearing metal armor that ends its turn within 5 feet of the {n} takes 5 (1d10) lightning damage." },
      { name: "Wind Body", text: "Ranged weapon attacks against the {n} have disadvantage." }
    ],
    atk: { name: "Lightning Lash", dice: [2, 8], type: "lightning", reach: 10 },
    sig: { name: "Thunderclap (Recharge 5–6)", text: "Each creature within 20 feet of the {n} must make a DC {dc} Constitution saving throw. On a failure, it takes {d} thunder damage, is pushed 10 feet away, and is deafened until the end of its next turn. On a success, it takes half as much damage." },
    triggers: ["When the {n} is hit by a lightning or thunder effect", "When the {n} flies at least 20 feet in a turn", "When the {n} hits with its {atk}"],
    effects: ["it regains hit points equal to half the damage instead of taking it", "a gust of wind pushes each creature within 10 feet up to 15 feet away on a failed DC {dc} Strength saving throw", "lightning arcs to a second creature within 10 feet, dealing {d} lightning damage"],
    habitat: "storm-wracked cliffs and the eyes of endless tempests",
    behavior: "rides the weather and arrives with the first crack of thunder"
  },
  dragon: {
    size: "Large", type: "dragon", typeTag: "draconic", cr: 7, ac: 17,
    ab: [21, 12, 19, 12, 12, 15], speed: { walk: 40, fly: 80 }, senses: { blindsight: 30, darkvision: 120 }, perceptive: true,
    resist: [], immune: [], condImm: [], vuln: [], color: "#8a3b2e",
    glyph: "M15,70 C20,45 40,30 60,32 L78,22 L74,36 C84,40 90,48 92,56 L70,58 L80,66 L60,66 C50,76 30,82 15,70 Z M58,42 a3,3 0 1,0 6,0 a3,3 0 1,0 -6,0 M40,34 L34,14 L48,30",
    pre: ["Drak", "Wyrm", "Drag", "Scale"], suf: ["drake", "wyrm", "dragon", "scale"],
    adj: ["Draconic", "Wyrm-Blooded", "Scaled", "Hoarding"], noun: ["Hoard", "Wings", "Fury", "Scales"],
    traits: [
      { name: "Hoard Sense", text: "The {n} knows the location of every coin in its hoard, and it can tell at once when one is missing." },
      { name: "Dread Majesty", text: "Each creature of the {n}'s choice that sees it for the first time must succeed on a DC {dc} Wisdom saving throw or be frightened for 1 minute." }
    ],
    atk: { name: "Bite", dice: [2, 10], type: "piercing", reach: 10 },
    sig: { name: "Breath Weapon (Recharge 5–6)", text: "The {n} exhales destructive energy in a 30-foot cone. Each creature in that area must make a DC {dc} Dexterity saving throw, taking {d} fire damage on a failure, or half as much on a success." },
    triggers: ["When a creature steals from the {n}'s hoard", "When the {n} uses its breath", "When the {n} is reduced below half its hit points"],
    effects: ["it can fly up to half its flying speed without provoking opportunity attacks", "each creature within 15 feet must succeed on a DC {dc} Dexterity saving throw or be knocked prone by a buffet of its wings", "it roars, and each enemy within 60 feet must succeed on a DC {dc} Wisdom saving throw or be frightened until the end of its next turn"],
    habitat: "mountain lairs heaped with stolen gold",
    behavior: "covets treasure and broods over every slight for centuries"
  },
  giant: {
    size: "Huge", type: "giant", typeTag: "titanic", cr: 6, ac: 15,
    ab: [23, 9, 20, 8, 10, 8], speed: { walk: 40 }, senses: {}, perceptive: false,
    resist: [], immune: [], condImm: [], vuln: [], color: "#8a7a66",
    glyph: "M25,90 L25,40 C25,15 75,15 75,40 L75,90 Z M33,44 L45,48 M55,48 L67,44 M38,70 L62,70 M50,52 L46,62 L54,62",
    pre: ["Titan", "Colos", "Ogre", "Troll"], suf: ["giant", "titan", "troll", "ogre"],
    adj: ["Towering", "Colossal", "Earthshaking", "Mountainous"], noun: ["Boulder", "Stride", "Fist", "Bulk"],
    traits: [
      { name: "Massive Stride", text: "Difficult terrain doesn't cost the {n} extra movement." },
      { name: "Thick-Headed", text: "The {n} has advantage on saving throws against being charmed or frightened." }
    ],
    atk: { name: "Greatclub", dice: [3, 8], type: "bludgeoning", reach: 10 },
    sig: { name: "Hurl Boulder (Recharge 5–6)", text: "The {n} hurls a boulder at a creature within 60 feet. The target must succeed on a DC {dc} Dexterity saving throw or take {d} bludgeoning damage and be knocked prone." },
    triggers: ["When the {n} moves at least 20 feet", "When the {n} hits with its {atk}", "When the {n} is knocked prone"],
    effects: ["the ground shakes, and each creature within 10 feet must succeed on a DC {dc} Dexterity saving throw or be knocked prone", "the target is flung 15 feet away and takes an extra {d} bludgeoning damage", "it can stand up without spending movement and make one {atk} attack"],
    habitat: "high mountain passes and stone fortresses built for something larger",
    behavior: "solves every problem by hitting it, and remembers every insult"
  },
  fey: {
    size: "Small", type: "fey", typeTag: "fey-touched", cr: 2, ac: 14,
    ab: [6, 18, 12, 14, 13, 18], speed: { walk: 20, fly: 40 }, senses: { darkvision: 60 }, perceptive: true,
    resist: [], immune: [], condImm: ["charmed"], vuln: [], color: "#b48ab8",
    glyph: "M50,30 L50,80 M50,40 C30,10 8,22 18,44 C26,58 44,52 50,50 C56,52 74,58 82,44 C92,22 70,10 50,40 Z M50,54 C36,58 24,72 34,82 C42,88 48,74 50,64 C52,74 58,88 66,82 C76,72 64,58 50,54 Z M46,26 L40,14 M54,26 L60,14",
    pre: ["Pix", "Glim", "Fae", "Sprite"], suf: ["pixie", "fae", "glimmer", "sprite"],
    adj: ["Glimmering", "Capricious", "Moonlit", "Enchanting"], noun: ["Glamour", "Trickery", "Wings", "Revel"],
    traits: [
      { name: "Magic Resistance", text: "The {n} has advantage on saving throws against spells and other magical effects." },
      { name: "Glamour Veil", text: "The {n} can magically appear as any harmless creature of its size. Truesight reveals its real form." }
    ],
    atk: { name: "Thorn Dart", dice: [2, 4], type: "piercing", reach: 5 },
    sig: { name: "Bewitching Dust (Recharge 5–6)", text: "The {n} scatters glittering dust. Each creature within 10 feet must succeed on a DC {dc} Wisdom saving throw or take {d} psychic damage and be charmed until the end of its next turn." },
    triggers: ["When the {n} is targeted by an attack", "When the {n} becomes invisible", "When a creature fails a saving throw against the {n}"],
    effects: ["it can teleport up to 30 feet to an unoccupied space it can see", "the creature must succeed on a DC {dc} Wisdom saving throw or dance uncontrollably until the end of its next turn", "it turns invisible until the start of its next turn"],
    habitat: "fairy rings, moonlit glades, and the thin places between worlds",
    behavior: "plays cruel games with travelers and keeps every bargain to the letter"
  },
  fiend: {
    size: "Medium", type: "fiend", typeTag: "infernal", cr: 5, ac: 15,
    ab: [17, 14, 16, 12, 12, 16], speed: { walk: 30, fly: 40 }, senses: { darkvision: 120 }, perceptive: false,
    resist: ["cold"], immune: ["fire", "poison"], condImm: ["poisoned"], vuln: [], color: "#9c3a24",
    glyph: "M30,40 C30,22 70,22 70,40 L68,70 L58,84 L42,84 L32,70 Z M32,32 C20,26 16,14 20,4 C26,16 32,20 38,24 M68,32 C80,26 84,14 80,4 C74,16 68,20 62,24 M38,50 L46,54 L38,56 Z M62,50 L54,54 L62,56 Z",
    pre: ["Hell", "Imp", "Brim", "Infer"], suf: ["fiend", "imp", "horn", "demon"],
    adj: ["Infernal", "Hellbound", "Brimstone", "Wicked"], noun: ["Pact", "Brimstone", "Horns", "Hellfire"],
    traits: [
      { name: "Devil's Sight", text: "Magical darkness doesn't impede the {n}'s darkvision." },
      { name: "Infernal Contract", text: "The {n} can offer a creature any minor boon in exchange for a favor to be named later. It always collects." }
    ],
    atk: { name: "Hellish Claws", dice: [2, 6], type: "slashing", reach: 5 },
    sig: { name: "Hellfire Burst (Recharge 5–6)", text: "Hellfire erupts in a 20-foot radius centered on a point within 60 feet of the {n}. Each creature in that area must make a DC {dc} Dexterity saving throw, taking {d} fire damage on a failure, or half as much on a success." },
    triggers: ["When the {n} is damaged by a creature within 5 feet", "When the {n} drops a creature to 0 hit points", "When a creature makes a bargain with the {n}"],
    effects: ["the attacker is engulfed in hellfire and takes {d} fire damage", "the creature's soul is bound to the {n}, and it can't be raised from the dead while the {n} lives", "the creature gains a boon of its choice and owes the {n} one favor"],
    habitat: "sulfur-choked rifts and the ruins of cursed temples",
    behavior: "deals in souls and broken promises"
  },
  celestial: {
    size: "Medium", type: "celestial", typeTag: "radiant", cr: 5, ac: 16,
    ab: [16, 16, 16, 14, 18, 18], speed: { walk: 30, fly: 90 }, senses: { darkvision: 120 }, perceptive: true,
    resist: ["radiant"], immune: [], condImm: ["charmed", "exhaustion", "frightened"], vuln: [], color: "#d9c06a",
    glyph: "M30,20 C30,12 70,12 70,20 C70,28 30,28 30,20 Z M50,34 L50,90 M50,44 C34,30 14,36 8,56 C22,52 34,56 50,60 C66,56 78,52 92,56 C86,36 66,30 50,44 Z",
    pre: ["Sera", "Halo", "Lumi", "Aur"], suf: ["seraph", "halo", "light", "grace"],
    adj: ["Radiant", "Haloed", "Seraphic", "Luminous"], noun: ["Halo", "Grace", "Judgment", "Light"],
    traits: [
      { name: "Divine Awareness", text: "The {n} knows if it hears a lie." },
      { name: "Radiant Aura", text: "The {n} sheds bright light in a 10-foot radius. Fiends and undead that start their turn in the light take 5 (1d10) radiant damage." }
    ],
    atk: { name: "Radiant Strike", dice: [2, 6], type: "radiant", reach: 5 },
    sig: { name: "Searing Gaze (Recharge 5–6)", text: "The {n} fixes its gaze on one creature within 60 feet. The target must make a DC {dc} Constitution saving throw. On a failure, it takes {d} radiant damage and is blinded until the end of its next turn. On a success, it takes half as much damage." },
    triggers: ["When a creature within 30 feet of the {n} tells a lie", "When the {n} hits with its {atk}", "When an ally within 30 feet of the {n} drops to 0 hit points"],
    effects: ["the creature must succeed on a DC {dc} Wisdom saving throw or be stunned with shame until the end of its next turn", "the target takes an extra {d} radiant damage", "the {n} can heal that creature for {d} hit points"],
    habitat: "mountaintop shrines, ruined cathedrals, and the edges of the heavens",
    behavior: "judges every creature it meets, and rarely forgives"
  },
  aberration: {
    size: "Large", type: "aberration", typeTag: "eldritch", cr: 5, ac: 14,
    ab: [16, 12, 16, 18, 15, 16], speed: { walk: 20, swim: 20 }, senses: { darkvision: 120 }, perceptive: false,
    resist: ["psychic"], immune: [], condImm: [], vuln: [], color: "#6a5a8a",
    glyph: "M25,40 C25,20 75,20 75,40 C75,58 25,58 25,40 Z M42,40 a8,8 0 1,0 16,0 a8,8 0 1,0 -16,0 M32,56 C28,70 36,78 30,92 M50,58 C50,72 56,80 50,94 M68,56 C72,70 64,78 70,92",
    pre: ["Eld", "Void", "Mind", "Zoth"], suf: ["thing", "eye", "void", "spawn"],
    adj: ["Eldritch", "Many-Eyed", "Unspeakable", "Writhing"], noun: ["Gaze", "Whispers", "Madness", "Tendrils"],
    traits: [
      { name: "Alien Mind", text: "The {n} can communicate telepathically with any creature within 120 feet. A creature that tries to read its thoughts takes 10 (3d6) psychic damage." },
      { name: "Unnerving Form", text: "A creature that sees the {n} for the first time must succeed on a DC {dc} Wisdom saving throw or be frightened until the end of its next turn." }
    ],
    atk: { name: "Tendril", dice: [2, 6], type: "bludgeoning", reach: 10 },
    sig: { name: "Mind Blast (Recharge 5–6)", text: "The {n} emits a wave of psychic force in a 60-foot cone. Each creature in that area must succeed on a DC {dc} Intelligence saving throw or take {d} psychic damage and be stunned until the end of its next turn." },
    triggers: ["When a creature looks into the {n}'s eyes", "When a creature tries to read the {n}'s mind", "When the {n} hits with its {atk}"],
    effects: ["the creature must succeed on a DC {dc} Wisdom saving throw or babble incoherently, unable to cast spells, until the end of its next turn", "the creature takes {d} psychic damage as alien thoughts flood in", "the target is grappled (escape DC {dc}) by a cold, slick tendril"],
    habitat: "deep caverns, collapsed observatories, and places where the sky looks wrong",
    behavior: "pursues incomprehensible goals and treats other minds as playthings"
  },
  humanoid: {
    size: "Medium", type: "humanoid", typeTag: "any race", cr: 2, ac: 13,
    ab: [12, 14, 12, 12, 12, 14], speed: { walk: 30 }, senses: {}, perceptive: false,
    resist: [], immune: [], condImm: [], vuln: [], color: "#7a6a58",
    glyph: "M50,10 C34,10 28,24 30,38 C32,50 40,56 50,56 C60,56 68,50 70,38 C72,24 66,10 50,10 Z M22,92 C24,70 36,60 50,60 C64,60 76,70 78,92 Z M40,34 L46,34 M54,34 L60,34",
    pre: ["Rogue", "Mask", "Ban", "Hex"], suf: ["blade", "mask", "knave", "hex"],
    adj: ["Cunning", "Wandering", "Masked", "Notorious"], noun: ["Scheme", "Blade", "Reputation", "Disguise"],
    traits: [
      { name: "Cunning Action", text: "On each of its turns, the {n} can take the Dash, Disengage, or Hide action as a bonus action." },
      { name: "Trade Secrets", text: "The {n} still carries the tools and know-how of its old profession, and uses them in unsettling ways." }
    ],
    atk: { name: "Shortsword", dice: [1, 6], type: "piercing", reach: 5 },
    sig: { name: "Dirty Trick (Recharge 5–6)", text: "The {n} throws something nasty in the face of a creature within 5 feet. The target must succeed on a DC {dc} Dexterity saving throw or take {d} bludgeoning damage and be blinded until the end of its next turn." },
    triggers: ["When a creature misses the {n} with an attack", "When the {n} has advantage on an attack roll", "When the {n} is reduced below half its hit points"],
    effects: ["it can make one {atk} attack against that creature as a reaction", "the attack deals an extra {d} damage", "it can take the Disengage action and flee, laughing"],
    habitat: "crowded cities, crossroads taverns, and the roads between them",
    behavior: "lives by its wits and always has a plan, though rarely a good one"
  }
};

// Theme order matters: earlier = more specific. `from` borrows a base specimen.
const THEMES = [
  { key: "hydra", from: "hydra", kw: ["hydra", "cerberus", "heads"] },
  { key: "werewolf", from: "werewolf", kw: ["werewolf", "lycan", "wererat", "werebear", "were"] },
  { key: "dragon", own: "dragon", kw: ["dragon", "drake", "wyvern", "wyrm", "dragonling"] },
  { key: "ghost", from: "banshee", kw: ["ghost", "spirit", "wraith", "specter", "spectre", "phantom", "poltergeist", "banshee", "haunt", "soul", "shade"] },
  { key: "vampire", from: "vampire-spawn", kw: ["vampire", "bat", "blood", "nosferatu", "leech", "dracula"] },
  { key: "undead", from: "mummy", kw: ["zombie", "skeleton", "mummy", "ghoul", "corpse", "bone", "lich", "undead", "grave", "tomb", "death", "rot", "skull"] },
  { key: "construct", from: "clay-golem", over: { cr: 5, ab: [19, 9, 17, 3, 8, 1], typeTag: "assembled" }, kw: ["golem", "frankenstein", "solar", "panel", "battery", "cyborg", "android", "rust", "robot", "clock", "clockwork", "automaton", "machine", "armor", "statue", "gear", "steam", "iron", "steel", "metal", "stone", "gargoyle", "mech"] },
  { key: "fire", from: "phoenix", kw: ["fire", "flame", "ember", "lava", "magma", "inferno", "sun", "torch", "volcano", "cinder", "burning", "blaze", "salamander", "phoenix", "firebird", "pyro"] },
  { key: "ice", own: "ice", kw: ["ice", "frost", "snow", "glacier", "yeti", "winter", "cold", "frozen", "polar", "blizzard"] },
  { key: "storm", own: "storm", kw: ["storm", "thunder", "lightning", "cloud", "wind", "tempest", "sky", "tornado", "hurricane"] },
  { key: "fiend", own: "fiend", kw: ["demon", "devil", "imp", "hell", "fiend", "succubus", "infernal", "abyssal"] },
  { key: "celestial", own: "celestial", kw: ["angel", "celestial", "holy", "seraph", "halo", "cherub", "saint", "divine"] },
  { key: "fey", own: "fey", kw: ["fairy", "faerie", "pixie", "sprite", "unicorn", "dryad", "nymph", "satyr", "hag", "gnome", "fey", "butterfly", "leprechaun", "elf"] },
  { key: "aberration", own: "aberration", kw: ["eye", "tentacle", "horror", "void", "shadow", "nightmare", "mind", "alien", "eldritch", "brain", "abomination"] },
  { key: "giant", own: "giant", kw: ["giant", "troll", "ogre", "titan", "cyclops", "ettin", "colossus"] },
  { key: "ooze", from: "gelatinous-cube", kw: ["slime", "ooze", "jelly", "pudding", "blob", "goo", "gel", "mud", "sludge", "tar", "cube"] },
  { key: "wisp", from: "will-o-wisp", kw: ["wisp", "light", "lantern", "firefly", "star", "spark", "glow"] },
  { key: "water", from: "kraken-spawn", over: { size: "Large", cr: 4, ac: 13, ab: [18, 12, 16, 6, 12, 8] }, kw: ["sea", "ocean", "fish", "shark", "squid", "octopus", "crab", "eel", "whale", "kraken", "jellyfish", "lobster", "mermaid", "tide", "coral", "river", "lake", "swamp", "piranha", "seal", "dolphin"] },
  { key: "plant", from: "treant", over: { size: "Large", cr: 4, ac: 14, ab: [18, 8, 16, 8, 12, 8] }, kw: ["tree", "flower", "rose", "vine", "mushroom", "fungus", "fungal", "moss", "cactus", "oak", "grass", "pumpkin", "plant", "willow", "pine", "thorn", "lily", "carrot", "potato", "fruit", "apple", "berry", "banana", "lemon", "grape", "orange", "melon", "corn", "onion", "treant", "garden"] },
  { key: "swarm", from: "bee-swarm", kw: ["bee", "wasp", "hornet", "fly", "locust", "ant", "mosquito", "swarm", "gnat", "termite", "honey"] },
  { key: "bug", from: "giant-spider", kw: ["spider", "scorpion", "beetle", "mantis", "centipede", "tick", "cockroach", "roach", "insect", "bug", "worm", "caterpillar", "slug", "snail"] },
  { key: "bird", from: "harpy", over: { type: "beast", typeTag: "avian" }, kw: ["bird", "crow", "raven", "eagle", "hawk", "chicken", "rooster", "griffon", "gryphon", "duck", "parrot", "harpy", "pigeon", "goose", "vulture", "falcon", "penguin", "peacock", "swan", "flamingo", "ostrich", "feather"] },
  { key: "serpent", from: "basilisk", kw: ["snake", "serpent", "lizard", "viper", "cobra", "naga", "crocodile", "alligator", "gecko", "iguana", "chameleon", "turtle", "tortoise", "frog", "toad", "newt", "basilisk"] },
  { key: "horned", from: "minotaur", kw: ["bull", "cow", "ox", "minotaur", "ram", "buffalo", "bison", "yak", "goat", "rhino", "moose", "elk", "deer", "stag"] },
  { key: "beast", from: "owlbear", over: { type: "beast", typeTag: "feral" }, kw: ["wolf", "bear", "lion", "tiger", "cat", "dog", "boar", "rat", "ape", "gorilla", "monkey", "fox", "hound", "horse", "badger", "panther", "hyena", "mole", "rabbit", "bunny", "squirrel", "raccoon", "owl", "mouse", "beast", "kitten", "puppy", "elephant", "otter", "pig", "sheep", "hamster", "sloth", "kangaroo", "koala", "panda", "llama", "camel"] },
  { key: "object", from: "mimic", over: { type: "construct", typeTag: "animated object", size: "Small", cr: 2 }, kw: ["wipe", "tissue", "napkin", "towel", "towelette", "paper", "diaper", "sponge", "mop", "toilet", "plunger", "soap", "teapot", "chair", "book", "door", "chest", "lamp", "kettle", "cup", "wardrobe", "piano", "mirror", "bed", "boot", "hat", "umbrella", "toaster", "sock", "broom", "spoon", "fork", "table", "barrel", "bucket", "sword", "shield", "crown", "box", "bag", "couch", "sofa", "cauldron", "pot", "candle", "bottle", "jar", "toy", "doll", "puppet", "teddy", "carpet", "rug", "bell", "coin", "key", "lock", "clocktower", "car", "phone", "computer", "shoe", "cake", "pie", "sandwich", "pizza", "taco", "cookie", "donut"] },
  { key: "humanoid", own: "humanoid", kw: ["knight", "wizard", "pirate", "witch", "bandit", "chef", "clown", "king", "queen", "monk", "ninja", "cowboy", "priest", "bard", "thief", "soldier", "farmer", "goblin", "orc", "kobold", "dwarf", "human", "princess", "prince", "jester", "mime", "librarian", "accountant", "lawyer", "teacher", "barbarian", "samurai", "viking", "sailor"] }
];

const FALLBACK_KEYS = ["aberration", "fey", "beast", "object", "humanoid", "ooze"];

const words = (s) => s.toLowerCase().split(/[^a-z']+/).filter(Boolean);
const slug = (s) => s.toLowerCase().trim().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
const titleCase = (s) => s.trim().replace(/\s+/g, " ").replace(/\b\w/g, (c) => c.toUpperCase());
const article = (w) => (/^[aeiou]/i.test(w) ? "an" : "a");

function hash(s) {
  let h = 2166136261;
  for (const c of s) h = Math.imul(h ^ c.charCodeAt(0), 16777619);
  return h >>> 0;
}

function themeMatches(theme, ws) {
  return theme.kw.some((kw) =>
    ws.some((w) => w === kw || w === kw + "s" || w === kw + "es" || (kw.length >= 4 && w.includes(kw)))
  );
}

function themePool(theme) {
  if (theme.own) return { ...NEW_THEMES[theme.own] };
  const base = BASES.find((b) => b.id === theme.from);
  return { ...base, ...(theme.over || {}) };
}

// name chunks so fused names stay recognisable: "teapot" → "teap…", "…pot"
function frontChunk(w) { return w.length <= 4 ? w : (w.match(/^[^aeiou]*[aeiou]+[^aeiou]{0,2}/) || [w])[0]; }
function backChunk(w) { return w.length <= 4 ? w : (w.match(/[^aeiou]?[aeiou]+[^aeiou]*$/) || [w])[0]; }

const merge = (a, b) => [...new Set([...(a || []), ...(b || [])])];

/**
 * Turn any input (a base id, a base name, or free text) into a specimen gene pool.
 * Returns the pool plus `readAs` (a short description) and `custom`/`guessed` flags.
 */
export function resolveSpecimen(input) {
  const raw = String(input || "").trim();
  if (!raw) return null;
  const exact = BASES.find((b) => b.id === raw.toLowerCase() || b.name.toLowerCase() === raw.toLowerCase());
  if (exact) return { ...exact, readAs: `${exact.type} (${exact.typeTag})`, custom: false };

  const ws = words(raw);
  let matched = THEMES.filter((t) => themeMatches(t, ws));
  // order by where the keyword appears in the name, so "Ice Dragon" reads as a dragon first
  // rank: keyword in a later word first ("Ice Dragon" → dragon), then whole-word over partial ("Firefly" → wisp, not fire)
  const exactKw = (w, kw) => w === kw || w === kw + "s" || w === kw + "es";
  const pos = (t) => Math.max(...ws.map((w, i) => (t.kw.some((kw) => exactKw(w, kw) || (kw.length >= 4 && w.includes(kw))) ? i : -1)));
  const exactness = (t) => (t.kw.some((kw) => ws.some((w) => exactKw(w, kw))) ? 1 : 0);
  matched.sort((a, b) => pos(b) - pos(a) || exactness(b) - exactness(a));
  let guessed = false;
  if (!matched.length) {
    guessed = true;
    const key = FALLBACK_KEYS[hash(raw.toLowerCase()) % FALLBACK_KEYS.length];
    matched = [THEMES.find((t) => t.key === key)];
  }
  const [t1, t2] = matched;
  const pool = themePool(t1);
  if (t2) {
    const p2 = themePool(t2);
    pool.traits = [...pool.traits, ...p2.traits.filter((x) => !pool.traits.some((y) => y.name === x.name))];
    pool.triggers = merge(pool.triggers, p2.triggers);
    pool.effects = merge(pool.effects, p2.effects);
    pool.adj = merge(pool.adj, p2.adj);
    pool.noun = merge(pool.noun, p2.noun);
    pool.immune = merge(pool.immune, p2.immune);
    pool.resist = merge(pool.resist, p2.resist);
    pool.vuln = merge(pool.vuln, p2.vuln).filter((v) => !pool.immune.includes(v));
    pool.condImm = merge(pool.condImm, p2.condImm);
    pool.speed = { ...p2.speed, ...pool.speed };
    pool.typeTag = p2.typeTag;
    pool.habitat = `${pool.habitat}, or ${p2.habitat}`;
  }

  const name = titleCase(raw);
  const main = ws[ws.length - 1] || raw.toLowerCase();
  const first = ws[0] || main;
  const fronts = [frontChunk(first), first, frontChunk(main)];
  const backs = [backChunk(main), main, backChunk(main)];
  return {
    ...pool,
    id: raw,
    name,
    origin: `${article(raw)} ${raw.toLowerCase()}`,
    pre: fronts,
    suf: backs,
    readAs: `${pool.type} (${pool.typeTag})${guessed ? ", a guess" : ""}`,
    custom: true,
    guessed,
    themeKey: t1.key,
    slug: slug(raw)
  };
}
