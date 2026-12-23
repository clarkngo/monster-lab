// Base specimens for the Fusion Lab.
// Each base is a "gene pool": stats, traits, name fragments, and half-sentences
// that the lab splices together. Placeholders filled in at fusion time:
//   {n}  the fused monster's name      {dc} its save DC
//   {d}  a damage die scaled to CR     {atk} the other parent's attack name
// Glyphs are simple ink paths on a 100×100 grid, used for the specimen plate.

export const BASES = [
  {
    id: "werewolf", name: "Werewolf", origin: "a werewolf",
    size: "Medium", type: "humanoid", typeTag: "shapechanger", cr: 3, ac: 12,
    ab: [15, 13, 14, 10, 11, 10],
    speed: { walk: 30 }, senses: {}, perceptive: true,
    resist: ["bludgeoning, piercing, and slashing from nonmagical attacks that aren't silvered"],
    immune: [], condImm: [], vuln: [],
    color: "#8a6a48",
    glyph: "M30,86 C28,60 36,42 46,34 L44,16 L54,28 L60,12 L64,28 C72,26 78,22 86,14 L90,21 L76,34 L84,38 L70,42 C66,52 68,70 72,86 Z M58,34 L63,33",
    pre: ["Lyc", "Moon", "Howl", "Fang", "Were"],
    suf: ["lycan", "hound", "fang", "wolf", "howl"],
    adj: ["Lunar", "Feral", "Howling", "Moonstruck"],
    noun: ["Hunger", "Howl", "Pack", "Moon"],
    traits: [
      { name: "Keen Nose", text: "The {n} has advantage on Wisdom (Perception) checks that rely on smell." },
      { name: "Moon-Bound", text: "Under a full moon, the {n} has advantage on attack rolls and can't be charmed." },
      { name: "Silver Bane", text: "The {n} has disadvantage on saving throws against effects from silvered weapons and objects." }
    ],
    atk: { name: "Bite", dice: [2, 6], type: "piercing", reach: 5 },
    sig: { name: "Lycanthropic Bite", text: "The {n} bites one creature it has grappled. The target takes {d} piercing damage and must succeed on a DC {dc} Constitution saving throw or be cursed with a strange, partial lycanthropy that echoes the {n}." },
    triggers: ["When the {n} hits a creature with its {atk}", "While under the light of a full moon", "When the {n} drops a creature to 0 hit points"],
    effects: ["the target must succeed on a DC {dc} Constitution saving throw or begin growing coarse fur and fangs, taking {d} psychic damage from the change", "the {n} can howl, forcing each enemy within 30 feet to succeed on a DC {dc} Wisdom saving throw or be frightened until the end of its next turn", "it can move up to half its speed without provoking opportunity attacks"],
    habitat: "moonlit forests and wind-scoured moors",
    behavior: "hunts in shifting forms and only half remembers a human life"
  },
  {
    id: "gelatinous-cube", name: "Gelatinous Cube", origin: "a gelatinous cube",
    size: "Large", type: "ooze", typeTag: "amorphous", cr: 2, ac: 6,
    ab: [14, 3, 20, 1, 6, 1],
    speed: { walk: 15 }, senses: { blindsight: 60 }, perceptive: false,
    resist: [], immune: ["acid"], condImm: ["blinded", "charmed", "deafened", "exhaustion", "frightened", "prone"], vuln: [],
    color: "#5f8f87",
    glyph: "M20,35 L45,18 L86,18 L86,64 L61,82 L20,82 Z M20,35 L61,35 L86,18 M61,35 L61,82 M34,58 a5,5 0 1,0 10,0 a5,5 0 1,0 -10,0 M46,70 a3,3 0 1,0 6,0 a3,3 0 1,0 -6,0",
    pre: ["Gel", "Ooze", "Quiver", "Jel", "Wobble"],
    suf: ["jelly", "cube", "ooze", "gel", "slick"],
    adj: ["Quivering", "Translucent", "Acidic", "Digestive"],
    noun: ["Embrace", "Digestion", "Jelly", "Engulfing"],
    traits: [
      { name: "Transparent", text: "While motionless, the {n} requires a DC 15 Wisdom (Perception) check to notice." },
      { name: "Ooze Body", text: "The {n} can move through a space as narrow as 1 inch wide without squeezing." },
      { name: "Undigested Hoard", text: "Coins, bones and a few stray weapons float suspended inside the {n}." }
    ],
    atk: { name: "Pseudopod", dice: [3, 6], type: "acid", reach: 10 },
    sig: { name: "Engulf", text: "The {n} moves up to its speed into the spaces of Medium or smaller creatures. Each must succeed on a DC {dc} Dexterity saving throw or be engulfed: restrained, unable to breathe, and taking {d} acid damage at the start of each of the {n}'s turns (escape DC {dc})." },
    triggers: ["When the {n} engulfs a creature", "When a creature touches the {n} or hits it with a melee attack", "At the start of each of the {n}'s turns"],
    effects: ["the creature takes {d} acid damage as the {n}'s jelly eats into it", "the creature becomes stuck in clinging jelly and is restrained until it succeeds on a DC {dc} Strength check", "nonmagical weapons that strike it corrode, taking a permanent −1 penalty to damage rolls"],
    habitat: "dungeon corridors scrubbed unnaturally clean",
    behavior: "sweeps its territory in patient, silent loops and dissolves everything organic"
  },
  {
    id: "mimic", name: "Mimic", origin: "a mimic",
    size: "Medium", type: "monstrosity", typeTag: "shapechanger", cr: 2, ac: 12,
    ab: [17, 12, 15, 5, 13, 8],
    speed: { walk: 15 }, senses: { darkvision: 60 }, perceptive: false,
    resist: [], immune: ["acid"], condImm: ["prone"], vuln: [],
    color: "#8a3b2e",
    glyph: "M15,46 C15,24 85,24 85,46 L85,86 L15,86 Z M15,52 L85,52 M20,52 L26,62 L32,52 L38,62 L44,52 L50,62 L56,52 L62,62 L68,52 L74,62 L80,52 M46,40 L54,40 L54,48 L46,48 Z",
    pre: ["Mim", "Chest", "Lure", "Lid", "Gulp"],
    suf: ["maw", "mimic", "lid", "chest", "jaw"],
    adj: ["Hungry", "Counterfeit", "Adhesive", "Lurking"],
    noun: ["Maw", "Disguise", "Jaws", "Ambush"],
    traits: [
      { name: "False Appearance", text: "While motionless, the {n} is indistinguishable from an ordinary object of its choice." },
      { name: "Adhesive", text: "The {n} adheres to anything that touches it. A creature stuck to it is grappled (escape DC {dc})." },
      { name: "Grappler", text: "The {n} has advantage on attack rolls against creatures it has grappled." }
    ],
    atk: { name: "Bite", dice: [1, 8], type: "piercing", reach: 5 },
    sig: { name: "Sudden Jaws", text: "If the {n} is unnoticed, it reveals itself and makes one attack with advantage. On a hit, the target takes an extra {d} piercing damage and is grappled (escape DC {dc})." },
    triggers: ["When a creature touches the {n} while it's disguised", "When the {n} grapples a creature", "When the {n} is reduced below half its hit points"],
    effects: ["the creature is stuck fast and must succeed on a DC {dc} Strength saving throw or be pulled into a fanged maw for {d} piercing damage", "it sprouts a second mouth and makes one extra Bite attack", "it can disguise itself as a harmless object as a bonus action until it moves"],
    habitat: "treasure vaults, inns, and anywhere people keep things",
    behavior: "waits with the patience of furniture, then eats whoever comes to open it"
  },
  {
    id: "will-o-wisp", name: "Will-o'-Wisp", origin: "a will-o'-wisp",
    size: "Tiny", type: "undead", typeTag: "spectral", cr: 2, ac: 19,
    ab: [1, 28, 10, 13, 14, 11],
    speed: { walk: 0, fly: 50 }, senses: { darkvision: 120 }, perceptive: false,
    resist: ["acid", "cold", "fire", "necrotic", "thunder"], immune: ["lightning", "poison"], condImm: ["exhaustion", "grappled", "paralyzed", "poisoned", "prone", "restrained", "unconscious"], vuln: [],
    color: "#c9a24a",
    glyph: "M50,12 C62,32 76,48 72,66 C68,82 58,88 50,88 C42,88 32,82 28,66 C24,48 38,32 50,12 Z M40,62 a10,10 0 1,0 20,0 a10,10 0 1,0 -20,0",
    pre: ["Wisp", "Glim", "Lantern", "Fen", "Gloam"],
    suf: ["wisp", "glow", "light", "flicker", "spark"],
    adj: ["Flickering", "Beckoning", "Gloaming", "Ghostlit"],
    noun: ["Glow", "Lure", "Flicker", "Lantern"],
    traits: [
      { name: "Consume Hope", text: "When a creature within 5 feet of the {n} drops to 0 hit points, the {n} regains {d} hit points." },
      { name: "Ephemeral", text: "The {n} can't wear or carry anything, and it sheds dim light in a 20-foot radius." },
      { name: "Snuff", text: "As a bonus action, the {n} can extinguish its light and become invisible until it attacks." }
    ],
    atk: { name: "Shock", dice: [2, 8], type: "lightning", reach: 5 },
    sig: { name: "Beckoning Light (Recharge 5–6)", text: "Each creature within 60 feet that can see the {n} must succeed on a DC {dc} Wisdom saving throw or be charmed until the end of its next turn, spending its movement to approach the {n}." },
    triggers: ["When the {n} turns invisible or reappears", "When a creature within 30 feet of the {n} is frightened", "When the {n} hits with its {atk}"],
    effects: ["each creature within 10 feet takes {d} lightning damage as its light flares", "it can teleport up to 30 feet to an unoccupied space it can see", "the target must succeed on a DC {dc} Wisdom saving throw or follow the {n}'s light on its next turn"],
    habitat: "fog-bound marshes and lonely ferry roads",
    behavior: "leads travelers astray and feeds on their final, failing hope"
  },
  {
    id: "mummy", name: "Mummy", origin: "a mummy",
    size: "Medium", type: "undead", typeTag: "entombed", cr: 3, ac: 11,
    ab: [16, 8, 15, 6, 10, 12],
    speed: { walk: 20 }, senses: { darkvision: 60 }, perceptive: false,
    resist: ["bludgeoning, piercing, and slashing from nonmagical attacks"], immune: ["necrotic", "poison"], condImm: ["charmed", "exhaustion", "frightened", "paralyzed", "poisoned"], vuln: ["fire"],
    color: "#b89a6a",
    glyph: "M30,40 C30,16 70,16 70,40 L70,76 C70,90 30,90 30,76 Z M30,36 L70,46 M30,52 L70,42 M30,64 L70,72 M30,78 L70,62 M56,54 L64,54",
    pre: ["Mum", "Wrap", "Tomb", "Dust", "Sarco"],
    suf: ["mummy", "wrap", "tomb", "shroud", "dust"],
    adj: ["Entombed", "Embalmed", "Dust-Dry", "Ancient"],
    noun: ["Rot", "Curse", "Shroud", "Tomb"],
    traits: [
      { name: "Tomb-Bound", text: "The {n} knows the exact location of its burial place and can sense any creature that enters it." },
      { name: "Linen Wrappings", text: "The {n}'s wrappings catch easily: it has vulnerability to fire." }
    ],
    atk: { name: "Rotting Fist", dice: [2, 6], type: "bludgeoning", reach: 5 },
    sig: { name: "Dreadful Glare", text: "The {n} targets one creature within 60 feet. The target must succeed on a DC {dc} Wisdom saving throw or be frightened until the end of the {n}'s next turn, taking {d} necrotic damage as dust fills its lungs." },
    triggers: ["When the {n} hits a creature with its {atk}", "When the {n} takes fire damage", "When a creature steals from the {n}'s tomb"],
    effects: ["the target is cursed with a slow rot: its hit point maximum is reduced by {d} until the curse is lifted", "a choking cloud of ancient dust fills a 10-foot radius, which is heavily obscured until the end of its next turn", "the {n} always knows the thief's location for 30 days"],
    habitat: "sealed tombs in desert cliffs and forgotten pyramids",
    behavior: "guards its rest with grim and tireless purpose"
  },
  {
    id: "bee-swarm", name: "Swarm of Bees", origin: "a swarm of bees",
    size: "Medium", type: "beast", typeTag: "swarm", cr: 1, ac: 12,
    ab: [3, 14, 10, 1, 12, 4],
    speed: { walk: 10, fly: 30 }, senses: { blindsight: 10 }, perceptive: false,
    resist: ["bludgeoning", "piercing", "slashing"], immune: [], condImm: ["charmed", "frightened", "grappled", "paralyzed", "petrified", "prone", "restrained", "stunned"], vuln: [],
    color: "#d4a23a",
    glyph: "M34,56 C34,40 66,40 66,56 C66,72 34,72 34,56 Z M45,43 L45,69 M55,43 L55,69 M48,42 C38,20 22,26 32,40 M52,42 C62,20 78,26 68,40 M66,56 L76,56",
    pre: ["Hive", "Buzz", "Comb", "Drone", "Honey"],
    suf: ["hive", "comb", "drone", "sting", "swarm"],
    adj: ["Droning", "Honeyed", "Stinging", "Swarming"],
    noun: ["Hive", "Sting", "Swarm", "Comb"],
    traits: [
      { name: "Swarm Body", text: "The {n} can occupy another creature's space and move through openings large enough for a bee." },
      { name: "Hive Mind", text: "Each part of the {n} sees what the others see. It can't be surprised." }
    ],
    atk: { name: "Stings", dice: [2, 4], type: "piercing", reach: 5 },
    sig: { name: "Exhale the Swarm (Recharge 5–6)", text: "The {n} releases a 15-foot cone of furious insects. Each creature in the cone must make a DC {dc} Dexterity saving throw, taking {d} piercing damage on a failure, or half as much on a success." },
    triggers: ["When the {n} is reduced below half its hit points", "When a creature ends its turn within 5 feet of the {n}", "When the {n} is hit by an attack"],
    effects: ["a swarm of stinging insects bursts out of it and attacks, dealing {d} poison damage to one creature within 5 feet", "the creature must succeed on a DC {dc} Constitution saving throw or be poisoned until the end of its next turn", "insects boil up to intercept the blow, granting it a +3 bonus to AC against that attack"],
    habitat: "sun-warmed hillsides and hollow, humming trees",
    behavior: "defends its queen and its honey with total, thoughtless devotion"
  },
  {
    id: "banshee", name: "Banshee", origin: "a banshee",
    size: "Medium", type: "undead", typeTag: "spectral", cr: 4, ac: 12,
    ab: [1, 14, 10, 12, 11, 17],
    speed: { walk: 0, fly: 40 }, senses: { darkvision: 60 }, perceptive: false,
    resist: ["acid", "fire", "lightning", "thunder"], immune: ["cold", "necrotic", "poison"], condImm: ["charmed", "exhaustion", "frightened", "grappled", "paralyzed", "petrified", "poisoned", "prone", "restrained"], vuln: [],
    color: "#9fb3bd",
    glyph: "M50,10 C25,10 18,40 20,90 L35,78 L50,92 L65,78 L80,90 C82,40 75,10 50,10 Z M37,42 C39,37 44,37 46,42 M54,42 C56,37 61,37 63,42 M44,60 C44,51 56,51 56,60 C56,71 44,71 44,60 Z",
    pre: ["Wail", "Keen", "Mourn", "Sorrow", "Grief"],
    suf: ["wail", "keen", "mourn", "veil", "dirge"],
    adj: ["Wailing", "Grieving", "Mournful", "Keening"],
    noun: ["Wail", "Grief", "Lament", "Veil"],
    traits: [
      { name: "Detect Life", text: "The {n} can magically sense the presence of living creatures within 5 miles, though not their exact location." },
      { name: "Incorporeal Edges", text: "The {n} can move through creatures and objects as if they were difficult terrain." }
    ],
    atk: { name: "Corrupting Touch", dice: [3, 6], type: "necrotic", reach: 5 },
    sig: { name: "Wail (1/Day)", text: "The {n} releases a mournful cry. Each creature within 30 feet that can hear it must make a DC {dc} Constitution saving throw, taking {d} psychic damage on a failure, or half as much on a success." },
    triggers: ["When a creature within 60 feet of the {n} dies", "When the {n} hits with its {atk}", "When the {n} sees its own reflection"],
    effects: ["it lets out a keening sob; each creature within 15 feet must succeed on a DC {dc} Wisdom saving throw or be frightened", "the target is overcome with sorrow and has disadvantage on attack rolls until the end of its next turn", "it is overcome with grief and is incapacitated until the end of its next turn"],
    habitat: "lonely graves, ruined chapels, and the edges of mourning villages",
    behavior: "grieves endlessly and resents the living for their warmth"
  },
  {
    id: "basilisk", name: "Basilisk", origin: "a basilisk",
    size: "Medium", type: "monstrosity", typeTag: "petrifying", cr: 3, ac: 15,
    ab: [16, 8, 15, 2, 8, 7],
    speed: { walk: 20 }, senses: { darkvision: 60 }, perceptive: false,
    resist: [], immune: [], condImm: ["petrified"], vuln: [],
    color: "#7d8f5a",
    glyph: "M10,50 C30,20 70,20 90,50 C70,80 30,80 10,50 Z M50,30 C44,40 44,60 50,70 C56,60 56,40 50,30 Z",
    pre: ["Basil", "Stone", "Gaze", "Scale", "Petra"],
    suf: ["lisk", "gaze", "scale", "stone", "eye"],
    adj: ["Petrifying", "Stone-Eyed", "Scaled", "Unblinking"],
    noun: ["Gaze", "Stare", "Statue", "Scales"],
    traits: [
      { name: "Petrifying Gaze", text: "A creature that starts its turn within 30 feet of the {n} and meets its eyes must succeed on a DC {dc} Constitution saving throw or begin turning to stone, becoming restrained. It repeats the save at the end of its next turn. On a second failure it is petrified." },
      { name: "Many-Legged", text: "The {n}'s extra legs grant it advantage on checks and saving throws against being knocked prone." }
    ],
    atk: { name: "Bite", dice: [2, 6], type: "piercing", reach: 5 },
    sig: { name: "Stony Stare", text: "The {n} fixes its gaze on one creature within 30 feet. The target must succeed on a DC {dc} Constitution saving throw or take {d} bludgeoning damage as its skin hardens to stone, and its speed is halved until the end of its next turn." },
    triggers: ["When a creature meets the {n}'s gaze", "When the {n} hits with its {atk}", "When a creature the {n} can see becomes petrified"],
    effects: ["the creature must succeed on a DC {dc} Constitution saving throw or be restrained as its limbs crust over", "the {n} gains {d} temporary hit points from the creature's stolen warmth", "its scales harden; it gains a +2 bonus to AC until the start of its next turn"],
    habitat: "rocky gorges and statue-strewn ruins",
    behavior: "basks in silence among the stone figures of its former meals"
  },
  {
    id: "owlbear", name: "Owlbear", origin: "an owlbear",
    size: "Large", type: "monstrosity", typeTag: "chimeric", cr: 3, ac: 13,
    ab: [20, 12, 17, 3, 12, 7],
    speed: { walk: 40 }, senses: { darkvision: 60 }, perceptive: true,
    resist: [], immune: [], condImm: [], vuln: [],
    color: "#8a6a48",
    glyph: "M20,32 L30,12 L42,30 M58,30 L70,12 L80,32 M20,32 C10,56 25,88 50,88 C75,88 90,56 80,32 C70,26 30,26 20,32 Z M28,48 a10,10 0 1,0 20,0 a10,10 0 1,0 -20,0 M52,48 a10,10 0 1,0 20,0 a10,10 0 1,0 -20,0 M44,62 L50,76 L56,62 Z",
    pre: ["Owl", "Hoot", "Ursa", "Talon", "Plume"],
    suf: ["bear", "owl", "talon", "hoot", "claw"],
    adj: ["Feathered", "Ferocious", "Night-Eyed", "Mauling"],
    noun: ["Hug", "Talons", "Screech", "Maul"],
    traits: [
      { name: "Keen Sight and Smell", text: "The {n} has advantage on Wisdom (Perception) checks that rely on sight or smell." },
      { name: "Territorial Fury", text: "The {n} has advantage on attack rolls against creatures inside its lair." }
    ],
    atk: { name: "Claws", dice: [2, 8], type: "slashing", reach: 5 },
    sig: { name: "Crushing Hug", text: "The {n} grabs one creature within 5 feet. The target must succeed on a DC {dc} Strength saving throw or take {d} bludgeoning damage and be grappled (escape DC {dc})." },
    triggers: ["When the {n} grapples a creature", "When the {n} moves at least 20 feet straight toward a creature", "When the {n} is reduced below half its hit points"],
    effects: ["the creature takes {d} slashing damage from raking talons", "the target must succeed on a DC {dc} Strength saving throw or be knocked prone", "it lets out a screeching roar and gains advantage on its next attack"],
    habitat: "dense old-growth forests and bone-littered caves",
    behavior: "attacks anything that wanders close, with no thought of retreat"
  },
  {
    id: "kraken-spawn", name: "Kraken Spawn", origin: "a kraken spawn",
    size: "Huge", type: "monstrosity", typeTag: "abyssal", cr: 10, ac: 16,
    ab: [24, 11, 20, 14, 13, 14],
    speed: { walk: 10, swim: 60 }, senses: { darkvision: 120 }, perceptive: false,
    resist: ["cold"], immune: ["lightning"], condImm: ["frightened", "paralyzed"], vuln: [],
    color: "#5d6b7a",
    glyph: "M25,90 C15,55 30,25 62,20 C85,17 92,42 76,50 C64,56 56,44 64,38 C60,44 66,50 72,46 C82,40 78,28 62,30 C42,34 36,60 45,90 Z M32,72 a3,3 0 1,0 6,0 a3,3 0 1,0 -6,0 M33,58 a3,3 0 1,0 6,0 a3,3 0 1,0 -6,0 M40,44 a3,3 0 1,0 6,0 a3,3 0 1,0 -6,0",
    pre: ["Krak", "Tide", "Abyss", "Ink", "Brine"],
    suf: ["kraken", "tide", "squid", "deep", "brine"],
    adj: ["Abyssal", "Tentacled", "Ink-Black", "Drowning"],
    noun: ["Grip", "Tide", "Depths", "Tentacles"],
    traits: [
      { name: "Amphibious", text: "The {n} can breathe air and water." },
      { name: "Ink Cloud", text: "Once per day, when it takes damage, the {n} releases ink in a 20-foot radius that heavily obscures the area." }
    ],
    atk: { name: "Tentacle", dice: [3, 6], type: "bludgeoning", reach: 15 },
    sig: { name: "Drag Below", text: "Each creature the {n} has grappled must succeed on a DC {dc} Strength saving throw or be pulled 20 feet toward it and take {d} bludgeoning damage from crushing coils." },
    triggers: ["When the {n} hits with its {atk}", "When the {n} is in water", "When the {n} is reduced below half its hit points"],
    effects: ["the target is grappled (escape DC {dc}) by a sucker-lined coil", "it has advantage on attack rolls and its attacks deal an extra {d} cold damage", "it sprays a cloud of ink and can move away without provoking opportunity attacks"],
    habitat: "sunken ships, sea caves, and drowned harbor towns",
    behavior: "drags whatever it can catch down into the cold and the dark"
  },
  {
    id: "harpy", name: "Harpy", origin: "a harpy",
    size: "Medium", type: "monstrosity", typeTag: "avian", cr: 1, ac: 11,
    ab: [12, 13, 12, 7, 10, 13],
    speed: { walk: 20, fly: 40 }, senses: {}, perceptive: false,
    resist: [], immune: [], condImm: [], vuln: [],
    color: "#8a6a48",
    glyph: "M15,70 C30,30 60,15 90,15 C80,25 82,30 88,34 C76,38 78,44 84,50 C70,52 70,58 76,64 C60,64 50,70 15,70 Z M30,60 L80,24 M38,64 L82,42",
    pre: ["Harp", "Shriek", "Feather", "Wing", "Carrion"],
    suf: ["harpy", "wing", "shriek", "talon", "song"],
    adj: ["Shrieking", "Winged", "Luring", "Carrion"],
    noun: ["Song", "Wings", "Shriek", "Lure"],
    traits: [
      { name: "Flyby", text: "The {n} doesn't provoke opportunity attacks when it flies out of an enemy's reach." },
      { name: "Filthy Nest", text: "The area within 30 feet of the {n}'s nest is foul with bones and feathers." }
    ],
    atk: { name: "Talons", dice: [2, 4], type: "slashing", reach: 5 },
    sig: { name: "Luring Song", text: "The {n} sings an eerie melody. Each humanoid within 300 feet that can hear it must succeed on a DC {dc} Wisdom saving throw or be charmed until the song ends, moving toward the {n} on each of its turns." },
    triggers: ["When the {n} sings", "When the {n} flies out of a creature's reach", "When a charmed creature takes damage"],
    effects: ["each creature that can hear it must succeed on a DC {dc} Wisdom saving throw or be charmed until the end of its next turn", "it makes one {atk} attack against a creature it passes", "the charm breaks and the creature takes {d} psychic damage as the illusion shatters"],
    habitat: "sea cliffs, carrion-strewn crags, and wind-blasted ruins",
    behavior: "lures travelers with false songs and taunts them as they fall"
  },
  {
    id: "treant", name: "Treant", origin: "a treant",
    size: "Huge", type: "plant", typeTag: "sylvan", cr: 9, ac: 16,
    ab: [23, 8, 21, 12, 16, 12],
    speed: { walk: 30 }, senses: {}, perceptive: false,
    resist: ["bludgeoning", "piercing"], immune: [], condImm: [], vuln: ["fire"],
    color: "#7d8f5a",
    glyph: "M42,90 C44,72 44,62 40,52 M58,90 C56,72 56,62 60,52 M42,90 L58,90 M50,55 C20,58 10,30 30,22 C34,8 66,8 70,22 C90,30 80,58 50,55 Z M38,34 L44,36 M56,36 L62,34 M43,45 C48,42 52,42 57,45",
    pre: ["Oak", "Root", "Bark", "Moss", "Thorn"],
    suf: ["root", "bark", "oak", "bough", "thorn"],
    adj: ["Rooted", "Ancient", "Barkskinned", "Mossy"],
    noun: ["Roots", "Bark", "Bough", "Grove"],
    traits: [
      { name: "False Appearance", text: "While motionless, the {n} is indistinguishable from a normal tree." },
      { name: "Siege Monster", text: "The {n} deals double damage to objects and structures." }
    ],
    atk: { name: "Slam", dice: [3, 6], type: "bludgeoning", reach: 10 },
    sig: { name: "Grasping Roots", text: "Roots erupt in a 20-foot radius around the {n}. Each creature there must succeed on a DC {dc} Strength saving throw or take {d} bludgeoning damage and be restrained until the end of its next turn." },
    triggers: ["When the {n} stands still for a full turn", "When the {n} hits with its {atk}", "When the {n} takes fire damage"],
    effects: ["roots spread beneath it, making the ground within 15 feet difficult terrain for its enemies", "the target must succeed on a DC {dc} Strength saving throw or be knocked prone and pinned (restrained)", "sap bubbles out of its wounds and it regains {d} hit points"],
    habitat: "ancient groves where the trees have long memories",
    behavior: "is slow to anger, but cannot be stopped once it decides to act"
  },
  {
    id: "hydra", name: "Hydra", origin: "a hydra",
    size: "Huge", type: "monstrosity", typeTag: "many-headed", cr: 8, ac: 15,
    ab: [20, 12, 20, 2, 10, 7],
    speed: { walk: 30, swim: 30 }, senses: { darkvision: 60 }, perceptive: true,
    resist: [], immune: [], condImm: [], vuln: [],
    color: "#5f8f87",
    glyph: "M30,90 C30,70 20,50 15,30 M50,90 C50,65 50,40 50,22 M70,90 C70,70 80,50 85,30 M20,90 L80,90 M8,32 L18,20 L26,30 Z M42,24 L52,10 L60,22 Z M78,32 L88,20 L96,30 Z",
    pre: ["Hydra", "Hydr", "Many", "Twin", "Thrice"],
    suf: ["hydra", "heads", "neck", "fold", "maw"],
    adj: ["Many-Headed", "Regrowing", "Hydran", "Serpentine"],
    noun: ["Heads", "Necks", "Regrowth", "Coils"],
    traits: [
      { name: "Multiple Heads", text: "The {n} has several heads. It has advantage on saving throws against being blinded, charmed, deafened, frightened, stunned, and knocked unconscious." },
      { name: "Regrowth", text: "If the {n} took no fire damage since its last turn, it regains {d} hit points at the start of its turn." }
    ],
    atk: { name: "Heads", dice: [1, 10], type: "piercing", reach: 10 },
    sig: { name: "Thrashing Heads", text: "The {n} snaps with every head at once. Each creature within 10 feet must make a DC {dc} Dexterity saving throw, taking {d} piercing damage on a failure, or half as much on a success." },
    triggers: ["When the {n} takes 25 or more damage in a single turn", "At the start of each of the {n}'s turns", "When the {n} hits with its {atk}"],
    effects: ["a new head sprouts, granting it one additional {atk} attack each turn", "it regains {d} hit points unless it took fire damage since its last turn", "a second head snaps at a different creature within reach"],
    habitat: "swamps, sunken temples, and stagnant lakes",
    behavior: "is ravenous and quarrelsome, its heads competing for every meal"
  },
  {
    id: "vampire-spawn", name: "Vampire Spawn", origin: "a vampire spawn",
    size: "Medium", type: "undead", typeTag: "vampiric", cr: 5, ac: 15,
    ab: [16, 16, 16, 11, 10, 12],
    speed: { walk: 30, climb: 30 }, senses: { darkvision: 60 }, perceptive: true,
    resist: ["necrotic", "bludgeoning, piercing, and slashing from nonmagical attacks"], immune: [], condImm: [], vuln: ["radiant"],
    color: "#8a3b2e",
    glyph: "M50,40 C44,30 40,30 38,38 C30,30 20,32 10,40 C18,44 20,52 18,60 C26,54 32,56 36,64 C40,56 46,54 50,62 C54,54 60,56 64,64 C68,56 74,54 82,60 C80,52 82,44 90,40 C80,32 70,30 62,38 C60,30 56,30 50,40 Z",
    pre: ["Vamp", "Night", "Blood", "Crimson", "Fang"],
    suf: ["vamp", "fang", "thirst", "blood", "nocturne"],
    adj: ["Bloodthirsty", "Nocturnal", "Crimson", "Deathless"],
    noun: ["Thirst", "Kiss", "Night", "Blood"],
    traits: [
      { name: "Spider Climb", text: "The {n} can climb difficult surfaces, including upside down on ceilings." },
      { name: "Sunlight Hypersensitivity", text: "The {n} takes {d} radiant damage when it starts its turn in sunlight." },
      { name: "Unwelcome", text: "The {n} can't enter a residence without an invitation from one of its occupants." }
    ],
    atk: { name: "Bite", dice: [2, 6], type: "piercing", reach: 5 },
    sig: { name: "Draining Kiss", text: "The {n} bites one creature that is grappled, incapacitated, or restrained. The target takes {d} necrotic damage, its hit point maximum is reduced by the same amount, and the {n} regains that many hit points." },
    triggers: ["When the {n} hits with its {atk}", "When the {n} is in darkness", "When the {n} drinks blood"],
    effects: ["it regains hit points equal to half the damage dealt", "it can turn into mist until the start of its next turn, gaining resistance to all damage", "it gains a +10 foot bonus to its speed and advantage on its next attack roll"],
    habitat: "crumbling manors, crypts, and the cellars of respectable houses",
    behavior: "hungers endlessly and resents the master who made it"
  },
  {
    id: "minotaur", name: "Minotaur", origin: "a minotaur",
    size: "Large", type: "monstrosity", typeTag: "labyrinthine", cr: 3, ac: 14,
    ab: [18, 11, 16, 6, 16, 9],
    speed: { walk: 40 }, senses: { darkvision: 60 }, perceptive: true,
    resist: [], immune: [], condImm: [], vuln: [],
    color: "#6b4a2f",
    glyph: "M50,40 C40,40 30,50 30,65 C30,82 40,90 50,90 C60,90 70,82 70,65 C70,50 60,40 50,40 Z M34,48 C20,46 10,34 12,16 C20,30 30,36 40,42 M66,48 C80,46 90,34 88,16 C80,30 70,36 60,42 M40,78 a3,3 0 1,0 6,0 a3,3 0 1,0 -6,0 M54,78 a3,3 0 1,0 6,0 a3,3 0 1,0 -6,0",
    pre: ["Mino", "Horn", "Bull", "Maze", "Gore"],
    suf: ["taur", "horn", "bull", "maze", "gore"],
    adj: ["Horned", "Goring", "Maze-Born", "Bullish"],
    noun: ["Charge", "Horns", "Labyrinth", "Gore"],
    traits: [
      { name: "Labyrinthine Recall", text: "The {n} can perfectly recall any path it has traveled." },
      { name: "Reckless", text: "At the start of its turn, the {n} can gain advantage on all melee attacks this turn, but attacks against it also have advantage." }
    ],
    atk: { name: "Gore", dice: [2, 8], type: "piercing", reach: 5 },
    sig: { name: "Trampling Charge", text: "The {n} moves up to its speed in a straight line. Each creature in its path must succeed on a DC {dc} Strength saving throw or take {d} piercing damage and be knocked prone." },
    triggers: ["When the {n} moves at least 10 feet straight toward a target and then hits it", "When the {n} is in a maze, tunnel, or narrow corridor", "When the {n} drops a creature to 0 hit points"],
    effects: ["the target takes an extra {d} piercing damage and must succeed on a DC {dc} Strength saving throw or be pushed 10 feet and knocked prone", "it has advantage on Wisdom (Perception) checks and can't be surprised", "it bellows, and each enemy within 30 feet must succeed on a DC {dc} Wisdom saving throw or be frightened"],
    habitat: "labyrinths, mines, and the twisting tunnels under old cities",
    behavior: "stalks its maze, tormented, and charges anything it hears"
  },
  {
    id: "clay-golem", name: "Clay Golem", origin: "a clay golem",
    size: "Large", type: "construct", typeTag: "golem", cr: 9, ac: 14,
    ab: [20, 9, 18, 3, 8, 1],
    speed: { walk: 20 }, senses: { darkvision: 60 }, perceptive: false,
    resist: [], immune: ["acid", "poison", "psychic", "bludgeoning, piercing, and slashing from nonmagical attacks that aren't adamantine"], condImm: ["charmed", "exhaustion", "frightened", "paralyzed", "petrified", "poisoned"], vuln: [],
    color: "#a0603e",
    glyph: "M25,20 L75,20 L80,60 L70,88 L30,88 L20,60 Z M34,44 L46,44 M54,44 L66,44 M38,68 L62,68 M50,20 L46,34 L54,48",
    pre: ["Clay", "Kiln", "Mud", "Brick", "Golem"],
    suf: ["golem", "clay", "kiln", "shard", "mould"],
    adj: ["Kiln-Fired", "Unyielding", "Sculpted", "Rune-Scribed"],
    noun: ["Fist", "Clay", "Kiln", "Shards"],
    traits: [
      { name: "Immutable Form", text: "The {n} is immune to any spell or effect that would alter its form." },
      { name: "Berserk", text: "When the {n} is reduced below half its hit points, it may go berserk, attacking the nearest creature it can see." }
    ],
    atk: { name: "Slam", dice: [2, 10], type: "bludgeoning", reach: 5 },
    sig: { name: "Haste (Recharge 5–6)", text: "Until the end of its next turn, the {n} magically gains a +2 bonus to AC, advantage on Dexterity saving throws, and can make an extra {atk} attack that deals {d} bludgeoning damage." },
    triggers: ["When the {n} takes acid damage", "When the {n} hits with its {atk}", "When the {n} is reduced below half its hit points"],
    effects: ["it regains hit points equal to the acid damage dealt instead of taking damage", "the target must succeed on a DC {dc} Constitution saving throw or have its hit point maximum reduced by {d}", "cracks split open and molten clay sprays; each creature within 5 feet takes {d} fire damage"],
    habitat: "temple workshops, ruined foundries, and wizards' vaults",
    behavior: "follows its last command with tireless, literal-minded devotion"
  },
  {
    id: "giant-spider", name: "Giant Spider", origin: "a giant spider",
    size: "Large", type: "beast", typeTag: "arachnid", cr: 1, ac: 14,
    ab: [14, 16, 12, 2, 11, 4],
    speed: { walk: 30, climb: 30 }, senses: { blindsight: 10, darkvision: 60 }, perceptive: false,
    resist: [], immune: [], condImm: [], vuln: [],
    color: "#4a4038",
    glyph: "M40,56 C40,42 60,42 60,56 C60,76 40,76 40,56 Z M45,42 C45,34 55,34 55,42 M42,50 L20,34 L10,50 M42,56 L18,55 L8,70 M42,62 L22,72 L18,90 M58,50 L80,34 L90,50 M58,56 L82,55 L92,70 M58,62 L78,72 L82,90",
    pre: ["Arach", "Web", "Silk", "Spin", "Venom"],
    suf: ["spider", "web", "silk", "weaver", "fang"],
    adj: ["Web-Spinning", "Venomous", "Eight-Eyed", "Silken"],
    noun: ["Web", "Venom", "Silk", "Snare"],
    traits: [
      { name: "Spider Climb", text: "The {n} can climb difficult surfaces, including upside down on ceilings." },
      { name: "Web Sense", text: "While in contact with a web, the {n} knows the exact location of any other creature touching the same web." }
    ],
    atk: { name: "Bite", dice: [1, 8], type: "piercing", reach: 5 },
    sig: { name: "Web (Recharge 5–6)", text: "The {n} spits webbing at a creature within 30 feet. The target must succeed on a DC {dc} Dexterity saving throw or be restrained, taking {d} poison damage from the venom-laced strands (escape DC {dc})." },
    triggers: ["When the {n} hits with its {atk}", "When a creature is restrained by the {n}", "When the {n} climbs onto a wall or ceiling"],
    effects: ["the target must make a DC {dc} Constitution saving throw, taking {d} poison damage on a failure, or half as much on a success", "the {n} can wrap it in a silk cocoon as a bonus action", "it can drop onto a creature below, knocking it prone on a failed DC {dc} Dexterity saving throw"],
    habitat: "dark forests and web-choked caverns",
    behavior: "spins vast webs, then waits for the trembling of a catch"
  },
  {
    id: "phoenix", name: "Firebird", origin: "a firebird",
    size: "Medium", type: "elemental", typeTag: "fire-born", cr: 6, ac: 15,
    ab: [12, 20, 14, 10, 15, 16],
    speed: { walk: 20, fly: 90 }, senses: { darkvision: 60 }, perceptive: true,
    resist: [], immune: ["fire", "poison"], condImm: ["exhaustion", "poisoned"], vuln: ["cold"],
    color: "#c2582f",
    glyph: "M50,90 C46,70 30,60 20,40 C30,46 36,46 40,40 C34,30 36,18 46,10 C46,22 52,28 58,26 C60,16 68,12 76,14 C68,22 70,34 78,40 C70,52 56,62 50,90 Z",
    pre: ["Pyre", "Ember", "Ash", "Cinder", "Flare"],
    suf: ["pyre", "ember", "ash", "plume", "flare"],
    adj: ["Blazing", "Reborn", "Ashen", "Ember-Winged"],
    noun: ["Rebirth", "Flame", "Ashes", "Plumage"],
    traits: [
      { name: "Fiery Body", text: "A creature that touches the {n} or hits it with a melee attack takes {d} fire damage." },
      { name: "Rebirth", text: "When the {n} dies, it bursts into flame and is reborn from its ashes at dawn, unless the ashes are scattered over running water." }
    ],
    atk: { name: "Burning Talons", dice: [2, 6], type: "fire", reach: 5 },
    sig: { name: "Fire Burst (Recharge 5–6)", text: "The {n} flares with heat. Each creature within 20 feet must make a DC {dc} Dexterity saving throw, taking {d} fire damage on a failure, or half as much on a success." },
    triggers: ["When the {n} drops to 0 hit points for the first time each day", "When the {n} hits with its {atk}", "When the {n} flies at least 30 feet in a turn"],
    effects: ["it explodes in flame and returns with half its hit points; each creature within 10 feet takes {d} fire damage", "the target catches fire, taking {d} fire damage at the start of each of its turns until it uses an action to put out the flames", "it leaves a 5-foot-wide trail of fire behind it that lasts until the start of its next turn"],
    habitat: "volcanic peaks and sun-scorched deserts",
    behavior: "burns brightly and briefly, and lives through many cycles of rebirth"
  }
];

export const MUTATIONS = [
  { name: "Unsettling Smell", text: "The {n} smells faintly of cinnamon and wet stone. Creatures who notice it before seeing it have disadvantage on initiative." },
  { name: "Afraid of Bells", text: "The sound of a ringing bell within 60 feet frightens the {n} until the end of its next turn." },
  { name: "Second Shadow", text: "The {n} casts two shadows. One of them lags a few seconds behind." },
  { name: "Hoarder", text: "The {n} compulsively collects one kind of object (spoons, keys, left boots) and will stop fighting to grab one." },
  { name: "Mimic Voice", text: "The {n} can mimic any sound it has heard, though always slightly off-key." },
  { name: "Bioluminescent", text: "Veins of pale light pulse across the {n}, shedding dim light in a 10-foot radius it can't extinguish." },
  { name: "Unstable Splice", text: "At the start of each of the {n}'s turns, roll a d6. On a 1, it spends the turn writhing as its two natures fight for control." },
  { name: "Weeps Ichor", text: "The {n} leaves a trail of iridescent ichor that alchemists will pay 50 gp per vial for." },
  { name: "Ancient Grudge", text: "The {n} hates one creature type in particular and always attacks it first." },
  { name: "Cold-Blooded", text: "In freezing temperatures, the {n}'s speed is halved and it has disadvantage on Dexterity saving throws." },
  { name: "Song-Struck", text: "The {n} stops to listen to any music performed within 30 feet. A performer can hold its attention with a DC 13 Charisma (Performance) check each round." },
  { name: "Extra Eyes", text: "The {n} has a ring of extra eyes and can't be flanked or surprised." },
  { name: "Grows in Rain", text: "When the {n} is out in rain, it regains 5 hit points at the start of each of its turns." },
  { name: "Deep Sleeper", text: "The {n} sleeps for days after a large meal. During that time, waking it requires a DC 18 check." }
];

export const ORIGINS = [
  "It was born when {a} was swallowed by {b} under a strange moon, and neither of them let go.",
  "It is the failed masterwork of a lab-wizard who grafted the essence of {a} onto {b}. The wizard was its first meal.",
  "Wild magic in a collapsing ley-line fused {a} and {b} into one creature. Mages call it a 'splice scar,' and they don't like to talk about it.",
  "It came out of a single egg found in the nest of {b}. The thing inside had a great deal of {a} in it.",
  "A hag's bargain went wrong when a desperate hunter wished to be 'as strong as {a} and as hard to kill as {b}.'",
  "It crawled out of an alchemist's vat after a careless apprentice poured the remains of {a} into a culture of {b}.",
  "Druids say it is nature's own answer to some unknown blight: {a} and {b}, made one by need.",
  "A cult fed {a} to {b} for seven nights, hoping to make a god. They made this instead."
];

export const HOOKS = [
  "A guild of alchemists will pay a fortune for a living sample. Three of their last four expeditions never returned.",
  "Farmers are finding strange tracks that look like {a} and {b} walking side by side, though only one creature ever made them.",
  "A noble collector wants one stuffed and mounted for her menagerie, and she is offering a title to whoever brings it.",
  "Its lair holds the diary of the wizard who made it, including the recipe for making more.",
  "It has begun to breed. The second generation is stranger than the first.",
  "A child insists the {n} saved her life, and she leaves it offerings at the edge of the woods every night.",
  "Every full moon it returns to the same ruined tower, as if it's looking for its creator.",
  "A rival adventuring party already claimed the bounty on it. The {n} is still out there, so something else died in its place."
];
