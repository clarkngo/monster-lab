// Curated monsters: the "finished" entries of the Monster Lab bestiary.
// To add one: copy an entry, give it a unique id, and drop its art in /art.
// Fusions you like from the Lab can be exported as JSON in this same shape.

export const BESTIARY = [
  {
    id: "gelycanthrope",
    name: "Gelycanthrope",
    epithet: "The Moonjelly Hound",
    parents: ["Werewolf", "Gelatinous Cube"],
    art: "art/gelycanthrope.svg",
    palette: "verdigris",
    size: "Large",
    type: "ooze (shapechanger)",
    alignment: "chaotic evil",
    ac: 11,
    acNote: "",
    hp: 136,
    hpDice: "13d10 + 65",
    speed: "20 ft., climb 10 ft. (40 ft. in hound form)",
    abilities: { str: 18, dex: 8, con: 20, int: 6, wis: 14, cha: 5 },
    saves: "Con +8",
    skills: "Perception +5, Stealth +2",
    damageResistances:
      "bludgeoning, piercing, and slashing from nonmagical attacks that aren't silvered",
    damageImmunities: "acid",
    conditionImmunities: "blinded, charmed, deafened, exhaustion, prone",
    senses: "blindsight 60 ft. (blind beyond this radius), passive Perception 15",
    languages: "understands Common but can't speak; it howls, wetly",
    cr: "6",
    traits: [
      {
        name: "Shapechanger (Moon-Bound)",
        text:
          "While under moonlight, the gelycanthrope can use a bonus action to haul its mass into the shape of a Large wolf of quivering jelly, or back into a cube. Its statistics are the same in each form, except as noted. It can't leave cube form while the moon is new."
      },
      {
        name: "Transparent",
        text:
          "In cube form, while it doesn't move, a creature must succeed on a DC 15 Wisdom (Perception) check to notice it. A creature that walks into it unaware is automatically engulfed."
      },
      {
        name: "Tastes the Air",
        text:
          "The gelycanthrope has advantage on Wisdom (Perception) checks against creatures that are bleeding or that carry fresh meat."
      },
      {
        name: "Silver Curdling",
        text:
          "When the gelycanthrope takes damage from a silvered weapon, its jelly curdles: until the end of its next turn, its speed is halved and it can't use Shapechanger."
      },
      {
        name: "Gelycanthropy",
        text:
          "A humanoid that is engulfed for 1 minute and survives must succeed on a DC 15 Constitution saving throw or be cursed. At the next full moon, the cursed creature's flesh turns to translucent jelly for the night. The curse can be lifted by remove curse, or by destroying the floating wolf skull at the gelycanthrope's core."
      }
    ],
    actions: [
      {
        name: "Multiattack (Hound Form Only)",
        text: "The gelycanthrope makes two Bite attacks."
      },
      {
        name: "Bite (Hound Form Only)",
        text:
          "Melee Weapon Attack: +7 to hit, reach 5 ft., one target. Hit: 11 (2d6 + 4) piercing damage plus 7 (2d6) acid damage."
      },
      {
        name: "Pseudopod",
        text:
          "Melee Weapon Attack: +7 to hit, reach 10 ft., one target. Hit: 13 (2d8 + 4) bludgeoning damage plus 7 (2d6) acid damage."
      },
      {
        name: "Engulf (Cube Form Only)",
        text:
          "The gelycanthrope moves up to its speed. While doing so, it can enter Medium or smaller creatures' spaces. Each such creature must make a DC 15 Dexterity saving throw. On a failure, the creature is engulfed: it is restrained, can't breathe, and takes 14 (4d6) acid damage at the start of each of the gelycanthrope's turns. An engulfed creature can escape with a DC 15 Strength check, appearing in a space of its choice within 5 feet."
      }
    ],
    bonusActions: [
      {
        name: "Swallowing Pounce (Hound Form Only)",
        text:
          "If the gelycanthrope moved at least 20 feet straight toward a creature this turn and hit it with a Bite, the target must succeed on a DC 15 Strength saving throw or be knocked prone and pulled halfway into the jelly, becoming grappled (escape DC 15)."
      }
    ],
    reactions: [
      {
        name: "Quiver (Recharge 5–6)",
        text:
          "When the gelycanthrope is hit by a melee attack, it ripples around the blow and takes half damage. The weapon, if nonmagical, takes a permanent −1 penalty to damage rolls from the acid."
      }
    ],
    lore: {
      summary:
        "A dungeon-sweeping ooze that swallowed a werewolf on the night of a full moon and could not digest the curse.",
      origin:
        "Hunters chased a werewolf into the drowned crypts below Harrowmere. The beast blundered into a gelatinous cube as the moon rose. The cube dissolved fur, flesh and bone, but the lycanthropy didn't dissolve. The wolf's skull still turns slowly at the ooze's center, and it still remembers how to hunt.",
      habitat:
        "Damp crypt corridors and flooded cellars under moorland villages. On full-moon nights it squeezes up through drains and wells to the surface.",
      behavior:
        "By day it behaves like any cube, sliding along corridors and picking them clean. Under moonlight it pulls itself up into the shape of a wolf, howls with a gargling sound, and lopes across the moors. It leaves a slick trail and sheep reduced to clean bones.",
      hooks: [
        "A village swears a werewolf is taking its flocks, but the silver arrows the hunters bought pass straight through the creature they shot at.",
        "An alchemist pays well for a jar of 'moonjelly,' which she claims cures lycanthropy. It actually spreads a stranger version of it.",
        "The original werewolf's family wants the skull back for a proper burial. It is floating inside the creature."
      ]
    },
    tags: ["ooze", "curse", "moon", "dungeon"]
  },

  {
    id: "lanternmaw",
    name: "Lanternmaw",
    epithet: "The Fen-Light That Bites",
    parents: ["Mimic", "Will-o'-Wisp"],
    art: "art/lanternmaw.svg",
    palette: "ochre",
    size: "Small",
    type: "monstrosity (shapechanger)",
    alignment: "neutral evil",
    ac: 13,
    acNote: "natural armor",
    hp: 52,
    hpDice: "8d6 + 24",
    speed: "10 ft., fly 30 ft. (hover)",
    abilities: { str: 12, dex: 16, con: 16, int: 9, wis: 13, cha: 14 },
    saves: "",
    skills: "Deception +4, Stealth +5",
    damageResistances: "acid; bludgeoning, piercing, and slashing from nonmagical attacks",
    damageImmunities: "lightning, poison",
    conditionImmunities: "exhaustion, poisoned, prone",
    senses: "darkvision 120 ft., passive Perception 11",
    languages: "understands Common; can mimic voices it has heard",
    cr: "3",
    traits: [
      {
        name: "False Object",
        text:
          "While the lanternmaw is motionless and its jaw is closed, it is indistinguishable from an ordinary lit lantern hanging from a post or hook."
      },
      {
        name: "Sticky Handle",
        text:
          "A creature that grasps the lanternmaw's handle is stuck to it and grappled (escape DC 13). Ability checks made to escape this grapple have disadvantage."
      },
      {
        name: "Snuff",
        text:
          "As a bonus action, the lanternmaw can extinguish its light and become invisible until it attacks, speaks, or relights itself."
      },
      {
        name: "Feeds on Despair",
        text:
          "When a creature within 5 feet of the lanternmaw drops to 0 hit points, the lanternmaw regains 10 (3d6) hit points and its flame burns a sickly green for 1 minute."
      }
    ],
    actions: [
      {
        name: "Multiattack",
        text: "The lanternmaw makes one Bite attack and one Tongue attack."
      },
      {
        name: "Bite",
        text:
          "Melee Weapon Attack: +5 to hit, reach 5 ft., one target. Hit: 10 (2d6 + 3) piercing damage plus 4 (1d8) lightning damage. If the target is grappled by the lanternmaw, the attack is made with advantage."
      },
      {
        name: "Tongue",
        text:
          "Melee Weapon Attack: +5 to hit, reach 15 ft., one creature. Hit: The target is pulled up to 10 feet toward the lanternmaw and must succeed on a DC 13 Strength saving throw or be stuck to the tongue (grappled, escape DC 13)."
      },
      {
        name: "Beckoning Glow (Recharge 5–6)",
        text:
          "The lanternmaw's light swells into a warm, homely glow and it calls out in a voice it has stolen. Each creature within 60 feet that can see the light must succeed on a DC 12 Wisdom saving throw or be charmed until the end of its next turn. A charmed creature must spend its movement walking toward the lanternmaw by the safest available route."
      }
    ],
    bonusActions: [],
    reactions: [],
    lore: {
      summary:
        "A mimic that swallowed a will-o'-wisp. The wisp now serves as its heart and its eye, and the two hunt together as one creature.",
      origin:
        "Mimics are drawn to the treasure people carry and wisps are drawn to fear. In the Gloamfen the two met, and the mimic ate the light. The wisp did not die. It settled inside the mimic, and the pair learned that a lantern hanging alone in a dark marsh is very hard to ignore.",
      habitat:
        "Fen roads, ferry landings, and crossroads gibbets. It hangs from abandoned signposts, mooring poles, and the occasional lamp-post at the edge of town.",
      behavior:
        "It waits patiently and then tempts travelers. It mimics the voices of lost children, of lovers, and of the traveler's own companions. When someone reaches for it, it sticks fast and opens its jaw. It hoards the brass buckles and coins of its victims in the mud below its post.",
      hooks: [
        "The new lamplighter of Mirebridge has been missing for three nights, and there is one more lamp on the bridge than there used to be.",
        "A peddler sells 'everlasting lanterns' that never need oil. Some of his customers have started disappearing.",
        "A ferry captain wants the lanternmaw caught alive. Fen-dwellers believe a captured wisp-light can guide a boat through any fog."
      ]
    },
    tags: ["mimic", "lure", "swamp", "light"]
  },

  {
    id: "honeyed-dead",
    name: "The Honeyed Dead",
    epithet: "Hive Mummy",
    parents: ["Mummy", "Swarm of Bees"],
    art: "art/honeyed-dead.svg",
    palette: "ochre",
    size: "Medium",
    type: "undead",
    alignment: "lawful neutral",
    ac: 13,
    acNote: "wax-hardened wrappings",
    hp: 110,
    hpDice: "13d8 + 52",
    speed: "20 ft.",
    abilities: { str: 16, dex: 10, con: 18, int: 8, wis: 12, cha: 14 },
    saves: "Wis +4",
    skills: "",
    damageVulnerabilities: "fire",
    damageResistances: "bludgeoning, piercing, and slashing from nonmagical attacks",
    damageImmunities: "necrotic, poison",
    conditionImmunities: "charmed, exhaustion, frightened, paralyzed, poisoned",
    senses: "darkvision 60 ft., tremorsense 30 ft., passive Perception 11",
    languages: "the languages it knew in life, spoken as a droning chorus",
    cr: "7",
    traits: [
      {
        name: "Living Hive",
        text:
          "The first time the Honeyed Dead is reduced to half its hit points or fewer, its chest bursts open and a swarm of insects (bees) crawls out into an unoccupied space within 5 feet. The swarm acts on the mummy's initiative and obeys its droning commands."
      },
      {
        name: "Wax-Sealed",
        text:
          "When the Honeyed Dead takes fire damage, warm honey runs from its wrappings. The ground within 10 feet of it becomes difficult terrain until the end of its next turn."
      },
      {
        name: "Tomb Honey",
        text:
          "A creature that eats honey taken from the Honeyed Dead regains 2d4 + 2 hit points and must succeed on a DC 15 Constitution saving throw. On a failure, it dreams the mummy's memories each night and wakes knowing one word of a dead language."
      }
    ],
    actions: [
      {
        name: "Multiattack",
        text: "The Honeyed Dead makes two Stinging Slam attacks."
      },
      {
        name: "Stinging Slam",
        text:
          "Melee Weapon Attack: +6 to hit, reach 5 ft., one target. Hit: 10 (2d6 + 3) bludgeoning damage plus 10 (3d6) poison damage, and the target must succeed on a DC 15 Constitution saving throw or be poisoned until the end of its next turn."
      },
      {
        name: "Exhale the Hive (Recharge 5–6)",
        text:
          "The Honeyed Dead breathes out bees in a 15-foot cone. Each creature in the cone must make a DC 15 Dexterity saving throw, taking 22 (5d8) piercing damage on a failure, or half as much on a success. The cone is heavily obscured until the start of the mummy's next turn."
      }
    ],
    bonusActions: [],
    reactions: [
      {
        name: "Swarm Cloak",
        text:
          "When a creature the Honeyed Dead can see hits it with an attack, bees boil up to intercept the blow, granting it a +3 bonus to AC against that attack."
      }
    ],
    lore: {
      summary:
        "An apiarist-priestess entombed with her sacred hives. The bees built comb inside her over the centuries, and something holy kept them both alive.",
      origin:
        "In the river kingdom of Sesh, bees were the messengers of the sun. Its high beekeeper was buried with her hives sealed inside her sarcophagus. The bees ate the embalming spices and filled her ribs with comb. When tomb robbers cracked the lid a thousand years later, she sat up humming.",
      habitat:
        "Sealed tombs in desert cliffs where the air smells sweet. Wild bees are a warning sign there: they nest in carved reliefs and rarely stray far.",
      behavior:
        "It isn't malicious. It guards its tomb and tends its hive. It defends both with grim, droning patience and pursues anyone who steals comb. Even the gold isn't guarded as fiercely as the honey.",
      hooks: [
        "An apothecary in the capital sells 'tomb honey' that heals any wound. Her customers have started humming in their sleep.",
        "A scholar needs one word of the dead language of Sesh. The only fluent speaker is a mummy full of bees.",
        "The Honeyed Dead has left her tomb for the first time in a thousand years. Her queen bee is dying, and she is following the swarm to a new hive. It is heading for the city."
      ]
    },
    tags: ["undead", "swarm", "tomb", "desert"]
  },

  {
    id: "mourngaze",
    name: "Mourngaze",
    epithet: "The Weeping Basilisk",
    parents: ["Banshee", "Basilisk"],
    art: "art/mourngaze.svg",
    palette: "moss",
    size: "Large",
    type: "monstrosity",
    alignment: "chaotic neutral",
    ac: 15,
    acNote: "natural armor",
    hp: 102,
    hpDice: "12d10 + 36",
    speed: "30 ft.",
    abilities: { str: 16, dex: 12, con: 16, int: 6, wis: 12, cha: 16 },
    saves: "Con +6, Cha +6",
    skills: "Perception +4",
    damageResistances: "cold, necrotic",
    damageImmunities: "",
    conditionImmunities: "frightened, petrified",
    senses: "darkvision 60 ft., passive Perception 14",
    languages: "understands Elvish but can't speak",
    cr: "5",
    traits: [
      {
        name: "Grieving Gaze",
        text:
          "If a creature starts its turn within 30 feet of the mourngaze and the two can see each other, the mourngaze can force it to make a DC 14 Constitution saving throw unless the mourngaze is incapacitated. On a failure, tears of salt crust the creature's eyes and limbs and it is restrained. It repeats the save at the end of its next turn. On a second failure it becomes a petrified statue of salt, frozen in an attitude of grief. A creature can avert its eyes at the start of its turn; if it does, it has disadvantage on attack rolls against the mourngaze until the start of its next turn."
      },
      {
        name: "Veil of the Departed",
        text:
          "A tattered spectral veil trails from the mourngaze's crest. It can move through other creatures as if they were difficult terrain, and they shiver with sorrow as it passes."
      },
      {
        name: "Mirror Grief",
        text:
          "If the mourngaze sees its own reflection within 30 feet, it is overcome with mourning and incapacitated until the end of its next turn."
      }
    ],
    actions: [
      {
        name: "Multiattack",
        text: "The mourngaze makes one Bite attack and one Tail Lash attack."
      },
      {
        name: "Bite",
        text:
          "Melee Weapon Attack: +6 to hit, reach 5 ft., one target. Hit: 10 (2d6 + 3) piercing damage plus 7 (2d6) cold damage."
      },
      {
        name: "Tail Lash",
        text:
          "Melee Weapon Attack: +6 to hit, reach 10 ft., one target. Hit: 8 (1d10 + 3) bludgeoning damage."
      },
      {
        name: "Keening Wail (1/Day)",
        text:
          "The mourngaze releases a grief-stricken wail. Each creature within 30 feet that can hear it must make a DC 14 Constitution saving throw, taking 21 (6d6) psychic damage on a failure, or half as much on a success. Creatures restrained by Grieving Gaze automatically fail."
      }
    ],
    bonusActions: [],
    reactions: [],
    lore: {
      summary:
        "A basilisk that drank from a banshee's grave-pool. It now turns its victims to salt instead of stone, and it weeps for each of them.",
      origin:
        "An elven mourner kept a vigil at her beloved's grave for a hundred years, until her grief outlived her and she became a banshee. A basilisk came to drink from the pool of tears at her feet. The banshee's sorrow passed into the beast. Its gaze still petrifies, but it now mourns every creature it kills.",
      habitat:
        "Overgrown cemeteries and salt flats, and gardens full of white statues that look as if they are weeping. Salt crystals grow around its lair, and the rain there tastes of tears.",
      behavior:
        "It is mournful and territorial, and it only partly understands its own sorrow. It arranges its salt statues carefully, as if setting a table for guests who will never come. It will not attack a creature that is openly grieving.",
      hooks: [
        "A noble pays to retrieve a statue of her missing son from a salt garden. The statue's cheeks are still wet.",
        "Salt from the mourngaze's statues is a key component in a resurrection ritual. Each statue holds a person who could be brought back.",
        "The banshee's spirit still lingers in the veil. If someone finishes her mourning, both monster and spirit might find rest."
      ]
    },
    tags: ["gaze", "grief", "graveyard", "petrify"]
  }
];
