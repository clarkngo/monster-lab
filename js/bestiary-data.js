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
    table: {
      "interact": [
        "It can't be talked to. It understands Common but has no mind left for bargaining. Fresh meat is the only thing it pays attention to.",
        "It can be lured. Throw raw meat (or a bleeding goat) down a corridor and it will follow the scent, because it Tastes the Air.",
        "Its last victim may still be inside the jelly, alive and cursed. Getting them out is often the real goal of the adventure."
      ],
      "tactics": [
        "Indoors, it waits motionless as a cube in a corridor and Engulfs whoever walks into it.",
        "Under moonlight it becomes a hound: it pounces with Swallowing Pounce and Bites the bleeding first.",
        "It uses Quiver against the hardest hitter, and it ruins nonmagical weapons with acid."
      ],
      "defeat": [
        "Silvered weapons get past its resistance, and Silver Curdling halves its speed and stops it changing shape.",
        "Fight it indoors or under cloud cover. Without moonlight it can't take its fast hound form.",
        "Probe corridors with a 10-foot pole, flour or thrown pebbles. A transparent cube can't ambush someone who checks first."
      ],
      "retreat": [
        "Badly hurt, it slides down the nearest drain or well and seals itself in the flooded cellars.",
        "At dawn it collapses back into a cube and stops chasing, wherever it is."
      ],
      "clues": [
        {
          "name": "Rumor",
          "text": "Shepherds on the moors find sheep picked to clean, white bones after every full moon, with no blood anywhere."
        },
        {
          "name": "Sign",
          "text": "A slick, shining trail across the grass leading to a well, wolf prints that look half-melted, and a gargling howl at night."
        },
        {
          "name": "Lore DC 13",
          "text": "Arcana or Nature: lycanthropes fear silver. An ooze that is also a lycanthrope probably curdles at its touch."
        },
        {
          "name": "Social",
          "text": "The village blacksmith has been asked to silver everything in sight, and has run out of silver."
        },
        {
          "name": "In the fight",
          "text": "A silvered blade makes the jelly turn cloudy and lumpy around the wound, and it slows down noticeably."
        }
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
    table: {
      "interact": [
        "It mimics voices but isn't a conversationalist. It will repeat a person's own words back in their dead friend's voice to lure them closer.",
        "It loves shiny things and hoards brass and coins. A dropped purse can distract it, or bait it into a trap.",
        "Leave it alone and it stays on its post. Plenty of travelers just walk past without touching the lantern."
      ],
      "tactics": [
        "It waits as an ordinary lantern on a post until someone grabs the handle, then sticks fast and bites.",
        "Beckoning Glow and stolen voices pull the party toward the fen, one at a time.",
        "When it's outnumbered it uses Snuff, then fights invisibly in the dark."
      ],
      "defeat": [
        "Don't touch the handle. Knock it off its hook with a pole or an arrow first, then fight it.",
        "Bring your own light. It can't hide in darkness that isn't dark.",
        "Keep the party together. It feeds on despair, and anyone dropping near it heals it."
      ],
      "retreat": [
        "Below half hit points it Snuffs its light and drifts away over the marsh.",
        "If its hoard of buckles and coins is threatened, it stops fighting to defend the hoard."
      ],
      "clues": [
        {
          "name": "Rumor",
          "text": "Ferrymen say that a lantern on the old signpost is lit every night, but nobody lights it."
        },
        {
          "name": "Sign",
          "text": "Brass buckles and old coins half-buried in the mud beneath a signpost, and fresh boot prints that stop there and don't go any further."
        },
        {
          "name": "Social",
          "text": "A grieving widow says she heard her drowned husband calling her name from the fen. She hasn't gone, yet."
        },
        {
          "name": "Lore DC 12",
          "text": "Arcana: will-o'-wisps feed on despair. A thing that eats hope would want its victims frightened and alone."
        },
        {
          "name": "In the fight",
          "text": "Its flame turns sickly green whenever someone falls. It's getting stronger, and that's the signal to keep everyone standing."
        }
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
    table: {
      "interact": [
        "It isn't malicious. It guards its tomb and hive. Visitors who take nothing and leave the bees alone can walk out.",
        "Return any stolen honeycomb and it will let the thief go. Gold can be taken more safely than honey.",
        "Smoke calms its bees, and a beekeeper's knowledge (a DC 14 Nature or Animal Handling check) can make it pause."
      ],
      "tactics": [
        "It Exhales the Hive at clustered intruders and Stinging Slams anyone carrying comb.",
        "Swarm Cloak makes it hard to hit, because the bees intercept blows.",
        "At half hit points its chest bursts and a second enemy, the swarm, joins the fight."
      ],
      "defeat": [
        "Fire is its weakness (it's vulnerable). Expect melting honey to slick the ground, so watch your footing.",
        "Smoke the hive first. A smoky room makes the bees sluggish and less able to shield it.",
        "Be ready for the swarm at half hit points. Area damage handles it best."
      ],
      "retreat": [
        "It never leaves its tomb, but it stops pursuing anyone who is outside the tomb and carrying no honey.",
        "If its hive is moved somewhere safe and sealed, it rests again."
      ],
      "clues": [
        {
          "name": "Rumor",
          "text": "Tomb robbers whisper that the gold in the sweet-smelling tomb is safe to take, but the honey isn't."
        },
        {
          "name": "Sign",
          "text": "Wild bees nesting in carved reliefs, air that smells of warm wax, and a robber's corpse, untouched, with a honeycomb still clutched in his hand."
        },
        {
          "name": "Lore DC 13",
          "text": "History: the old priest-kings were buried with their hives so the bees could carry their prayers. The wax seals would melt in fire."
        },
        {
          "name": "Prop",
          "text": "A beekeeper's smoker found in a dead robber's pack, unused. If only he'd lit it."
        },
        {
          "name": "In the fight",
          "text": "When the torches come close, its wrappings drip honey and the bees around it thin out."
        }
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
    table: {
      "interact": [
        "It won't attack anyone who is openly grieving. Kneeling at a grave, weeping or saying a eulogy keeps it calm.",
        "It understands Elvish. Speaking gently about loss can get the party through its garden.",
        "It sets its salt statues out like guests at a table. Taking a seat among them and joining its mourning can earn its trust."
      ],
      "tactics": [
        "It uses Grieving Gaze on everyone within 30 feet each turn, turning them to salt.",
        "It saves Keening Wail for when the party bunches up.",
        "It uses its Veil to move through the frontline to reach anyone looking away."
      ],
      "defeat": [
        "Fight with eyes averted, or blindfolded, to avoid the gaze.",
        "Show it its reflection: a mirror or polished shield incapacitates it with grief.",
        "It doesn't resist radiant or fire damage, and in the open it's vulnerable to ranged attacks from beyond 30 feet."
      ],
      "retreat": [
        "If it sees a funeral or real mourning, it stops and joins in.",
        "Badly wounded, it retreats to sit among its salt statues and keen."
      ],
      "clues": [
        {
          "name": "Rumor",
          "text": "The old cemetery has new statues every month, all of them weeping, all of them made of salt."
        },
        {
          "name": "Sign",
          "text": "Salt crystals growing around the gravestones, rain that tastes of tears, and a bouquet left by a mourner who walked away unharmed."
        },
        {
          "name": "Social",
          "text": "The gravedigger mentions he's safe because he always 'keeps his head down and his heart heavy'."
        },
        {
          "name": "Lore DC 14",
          "text": "Nature: a basilisk's gaze can be turned back on itself with a mirror. A banshee's grief can be turned too."
        },
        {
          "name": "In the fight",
          "text": "It catches its reflection in a puddle or a shield, and freezes for a heartbeat."
        }
      ]
    },
    tags: ["gaze", "grief", "graveyard", "petrify"]
  },

  {
    id: "owlbark",
    name: "Owlbark",
    epithet: "The Roosting Grove",
    parents: ["Owlbear", "Treant"],
    art: "art/owlbark.svg",
    palette: "moss",
    size: "Huge",
    type: "monstrosity (plant)",
    alignment: "unaligned",
    ac: 16,
    acNote: "natural armor",
    hp: 138,
    hpDice: "12d12 + 60",
    speed: "40 ft.",
    abilities: { str: 23, dex: 10, con: 20, int: 6, wis: 15, cha: 8 },
    saves: "Con +8, Wis +5",
    skills: "Perception +6",
    damageVulnerabilities: "fire",
    damageResistances: "bludgeoning, piercing",
    damageImmunities: "",
    conditionImmunities: "",
    senses: "darkvision 60 ft., passive Perception 16",
    languages: "understands Sylvan but can't speak",
    cr: "8",
    traits: [
      {
        name: "Hunched Stump",
        text:
          "While the owlbark is motionless with its head tucked down, it is indistinguishable from a moss-covered stump crowned with saplings."
      },
      {
        name: "Keen Sight and Smell",
        text:
          "The owlbark has advantage on Wisdom (Perception) checks that rely on sight or smell."
      },
      {
        name: "Living Roost",
        text:
          "Owls and songbirds nest in the owlbark's branches. When a hostile creature comes within 60 feet, the birds scatter in alarm. The owlbark can't be surprised while it has its roost."
      },
      {
        name: "Leaf-Fall Frenzy",
        text:
          "In autumn, the owlbark has advantage on melee attack rolls and disadvantage on Wisdom saving throws."
      }
    ],
    actions: [
      {
        name: "Multiattack",
        text: "The owlbark makes one Beak attack and two Root Claw attacks."
      },
      {
        name: "Beak",
        text:
          "Melee Weapon Attack: +10 to hit, reach 10 ft., one target. Hit: 17 (2d10 + 6) piercing damage."
      },
      {
        name: "Root Claw",
        text:
          "Melee Weapon Attack: +10 to hit, reach 10 ft., one target. Hit: 15 (2d8 + 6) slashing damage. If the target is a Large or smaller creature, it is grappled (escape DC 18). The owlbark has two claws, each of which can grapple one target."
      },
      {
        name: "Rootcrush (Recharge 5–6)",
        text:
          "The owlbark drives its claws into the earth and roots burst up in a 20-foot radius around it. Each creature in that area must make a DC 17 Strength saving throw. On a failure, it takes 13 (3d8) bludgeoning damage and is restrained until the end of the owlbark's next turn. On a success, it takes half as much damage and isn't restrained."
      }
    ],
    bonusActions: [
      {
        name: "Deepwood Hoot (Recharge 5–6)",
        text:
          "The owlbark lets out a booming hoot that shakes leaves from every tree nearby. Each creature of its choice within 30 feet must succeed on a DC 14 Wisdom saving throw or be frightened until the end of its next turn."
      }
    ],
    reactions: [
      {
        name: "Shelter the Nest",
        text:
          "When a creature within 10 feet of the owlbark attacks one of the birds in its roost, the owlbark makes one Root Claw attack against that creature."
      }
    ],
    lore: {
      summary:
        "An owlbear hatched from the heartwood of a dying treant. It grew up with the tree, and over the years the two grew into a single creature.",
      origin:
        "The Circle of the Ninth Acorn found an orphaned owlbear egg on the same night their oldest treant began to die. The druids hoped one life might sustain the other, so they sealed the egg inside the treant's hollow heart. In spring, the tree woke up hungry and hooting.",
      habitat:
        "The deepest old-growth forests, where the canopy shuts out the sky. It wanders slowly through its grove, and the trees seem to lean aside to let it pass.",
      behavior:
        "It has the territorial fury of an owlbear and the patience of a tree. It can sit still for a whole season, then charge without warning. It protects the birds roosting in its branches fiercely. Foresters say it sleeps through winter as a mossy mound and wakes up very hungry.",
      hooks: [
        "A logging camp at the edge of the Elderwood has lost three crews. A mossy stump with saplings on top keeps appearing a little closer to the camp each morning.",
        "A collector will pay any price for a feather of the cinder owl, a rare bird that nests in only one place: the owlbark's crown.",
        "The druids who made the owlbark want its acorns, which hatch into fledgling owlbarks. The adult won't let anyone near them."
      ]
    },
    table: {
      "interact": [
        "It's an animal-minded guardian. It understands Sylvan, so a druid or a ranger can calm it with a DC 15 Animal Handling check.",
        "Its birds are its family. Anyone who helps protect the nests, against woodcutters or a fire, earns safe passage through its grove.",
        "Respect the grove: no axes and no fire, and it may just watch the party walk through."
      ],
      "tactics": [
        "It waits as a mossy stump, then charges with Rootcrush when the party enters its clearing.",
        "It grapples with Root Claws and uses Deepwood Hoot to scatter the frightened.",
        "Attacks on its birds trigger Shelter the Nest. It hits back hard."
      ],
      "defeat": [
        "Fire is its weakness (it's vulnerable). Fire is also a terrible thing to unleash in a forest. Make the players think about the cost.",
        "Ambush is hard, because its roosting birds give it away (Living Roost). Shooing the birds away first removes that warning.",
        "In autumn it's frenzied, but it has disadvantage on Wisdom saves, so fear and charm magic works better then."
      ],
      "retreat": [
        "If its nesting birds are in danger, it breaks off to protect them.",
        "Deep wounds make it hunker down as a stump and wait out the season."
      ],
      "clues": [
        {
          "name": "Rumor",
          "text": "Foresters say there's one stump in the grove you never sit on, and it isn't always in the same place."
        },
        {
          "name": "Sign",
          "text": "Huge claw marks on trees, owl pellets full of bones far too big for any owl, and birds that go silent all at once."
        },
        {
          "name": "Lore DC 14",
          "text": "Nature: treants burn easily and owlbears guard their young ferociously. Something that is both would fear fire and protect its nest."
        },
        {
          "name": "Social",
          "text": "A woodcutter lost his axe and his nerve when the stump he was chopping hooted at him."
        },
        {
          "name": "In the fight",
          "text": "It flinches away from torches and turns its head toward its nest whenever it's threatened."
        }
      ]
    },
    tags: ["forest", "druid", "plant", "territorial"]
  },

  {
    id: "brinechest",
    name: "Brinechest",
    epithet: "The Drowned Hoard",
    parents: ["Mimic", "Kraken Spawn"],
    art: "art/brinechest.svg",
    palette: "slate",
    size: "Large",
    type: "monstrosity (shapechanger)",
    alignment: "neutral evil",
    ac: 15,
    acNote: "natural armor",
    hp: 114,
    hpDice: "12d10 + 48",
    speed: "10 ft., swim 40 ft.",
    abilities: { str: 20, dex: 10, con: 18, int: 9, wis: 13, cha: 8 },
    saves: "Str +8, Con +7",
    skills: "Deception +2, Stealth +3",
    damageResistances: "cold",
    damageImmunities: "acid",
    conditionImmunities: "prone",
    senses: "darkvision 120 ft., passive Perception 11",
    languages: "understands Common but can't speak",
    cr: "6",
    traits: [
      {
        name: "Amphibious",
        text: "The brinechest can breathe air and water."
      },
      {
        name: "False Appearance",
        text:
          "While the brinechest is motionless with its lid shut and its tentacles coiled inside, it is indistinguishable from a barnacle-crusted treasure chest."
      },
      {
        name: "Real Gold",
        text:
          "The coins and jewels lining the brinechest's maw are real: about 400 gp in old coin. They make excellent bait."
      },
      {
        name: "Adhesive Tentacles",
        text:
          "Ability checks made to escape the brinechest's tentacle grapples have disadvantage."
      }
    ],
    actions: [
      {
        name: "Multiattack",
        text: "The brinechest makes one Bite attack and two Tentacle attacks."
      },
      {
        name: "Bite",
        text:
          "Melee Weapon Attack: +8 to hit, reach 5 ft., one target. Hit: 14 (2d8 + 5) piercing damage."
      },
      {
        name: "Tentacle",
        text:
          "Melee Weapon Attack: +8 to hit, reach 15 ft., one target. Hit: 12 (2d6 + 5) bludgeoning damage, and the target is grappled (escape DC 16). The brinechest has four tentacles, each of which can grapple one target."
      },
      {
        name: "Into the Hoard",
        text:
          "The brinechest pulls one Medium or smaller creature it is grappling into its maw and slams the lid shut. The swallowed creature is blinded and restrained, has total cover against attacks from outside, and takes 10 (3d6) acid damage at the start of each of the brinechest's turns. The brinechest can hold only one creature at a time. If it takes 20 damage or more on a single turn from the creature inside, the lid bursts open and the creature tumbles out prone."
      }
    ],
    bonusActions: [
      {
        name: "Ink Cloud (1/Day)",
        text:
          "While underwater, the brinechest releases ink in a 20-foot radius. The area is heavily obscured for 1 minute, and the brinechest can swim away without provoking opportunity attacks."
      }
    ],
    reactions: [
      {
        name: "Snapping Lid",
        text:
          "When a creature within 5 feet tries to open the brinechest or reaches inside it, the brinechest makes one Bite attack against that creature with advantage."
      }
    ],
    lore: {
      summary:
        "A mimic that sank with a pirate ship and was colonized by kraken larvae in the dark. It is now a treasure chest full of tentacles.",
      origin:
        "Captain Merrow Vale stowed a mimic aboard the Gilded Gull to guard her plunder. When the ship went down in the Shiverdeep, the mimic sank with it. Over the following decades, kraken spawn laid their eggs inside it. The mimic didn't die. It absorbed the larvae, and now the chest itself can grab and pull.",
      habitat:
        "Shipwrecks, reefs, and smugglers' sea caves. After storms it sometimes washes up on beaches at low tide, looking like an obvious prize.",
      behavior:
        "It is patient and greedy. It hunts divers, salvage crews, and beachcombers, and it keeps its real gold on display as bait. It has learned that people who open treasure chests rarely do it carefully.",
      hooks: [
        "A treasure map leads to the wreck of the Gilded Gull. The 'X' marks a chest that has moved three times since the map was drawn.",
        "After a storm, a barnacle-crusted chest washes up near a fishing village. By morning it is gone, and so are two of the village's children.",
        "A salvage company is hiring divers for 'a simple retrieval job'. Their last four divers are the reason they need new ones."
      ]
    },
    table: {
      "interact": [
        "It's greedy and patient. It can't talk, but it understands Common and responds to treasure.",
        "Offer it gold: it will accept coins tossed into its open maw, and may let a salvage crew pass.",
        "Leave it closed. Most of the danger comes from opening it."
      ],
      "tactics": [
        "It lies still on the seabed or a beach, and Snapping Lid bites the first hand that reaches in.",
        "It grapples up to four divers with its tentacles, then drags one Into the Hoard.",
        "Underwater it blinds the party with Ink Cloud and escapes."
      ],
      "defeat": [
        "Prod every chest from a distance with a pole or a thrown rock before opening it.",
        "Fight it on land at low tide, where its swim speed is useless and it moves only 10 feet a round.",
        "Ordinary weapons work fine, since it resists only cold. Freeing grappled allies before one gets dragged into its maw often matters more than raw damage."
      ],
      "retreat": [
        "Badly hurt and near water, it uses Ink Cloud and swims away.",
        "On land, it will drop a grappled creature to save itself if the tide is going out."
      ],
      "clues": [
        {
          "name": "Rumor",
          "text": "Salvage divers say there's an easy treasure chest in the wreck. Three crews have gone after it, and none came back."
        },
        {
          "name": "Sign",
          "text": "A treasure chest suspiciously free of sand while everything else in the wreck is buried, and a trail of suction-cup marks leading to it."
        },
        {
          "name": "Lore DC 12",
          "text": "Nature: mimics take the shape of whatever their prey wants most. In a shipwreck, that's obvious."
        },
        {
          "name": "Social",
          "text": "A surviving diver lost an arm 'opening the lid'. He's never going near treasure again."
        },
        {
          "name": "In the fight",
          "text": "The lid creaks open a crack before it bites, and glinting gold shows through. The gold is real."
        }
      ]
    },
    tags: ["mimic", "sea", "treasure", "tentacles"]
  },

  {
    id: "kilnweaver",
    name: "Kilnweaver",
    epithet: "The Fired Spinner",
    parents: ["Giant Spider", "Clay Golem"],
    art: "art/kilnweaver.svg",
    palette: "terracotta",
    size: "Large",
    type: "construct",
    alignment: "unaligned",
    ac: 17,
    acNote: "natural armor",
    hp: 133,
    hpDice: "14d10 + 56",
    speed: "30 ft., climb 30 ft.",
    abilities: { str: 19, dex: 14, con: 18, int: 5, wis: 11, cha: 3 },
    saves: "",
    skills: "Stealth +6",
    damageResistances:
      "bludgeoning, piercing, and slashing from nonmagical attacks that aren't adamantine",
    damageImmunities: "fire, poison, psychic",
    conditionImmunities: "charmed, exhaustion, frightened, paralyzed, petrified, poisoned",
    senses: "blindsight 10 ft., darkvision 60 ft., passive Perception 10",
    languages: "understands the language of its creator but can't speak",
    cr: "8",
    traits: [
      {
        name: "Kiln Heart",
        text:
          "A furnace burns inside the kilnweaver's abdomen and glows through its cracks, shedding dim light in a 15-foot radius. Any creature that touches the kilnweaver or hits it with a melee attack while within 5 feet of it takes 7 (2d6) fire damage."
      },
      {
        name: "Stoked by Flame",
        text:
          "Whenever the kilnweaver is subjected to fire damage, it takes no damage and instead regains a number of hit points equal to the fire damage dealt."
      },
      {
        name: "Thermal Shock",
        text:
          "When the kilnweaver takes cold damage, its fired clay cracks. Its AC is reduced by 2 until the end of its next turn, and it can't use Glass Silk until then."
      },
      {
        name: "Spider Climb",
        text:
          "The kilnweaver can climb difficult surfaces, including upside down on ceilings, without needing to make an ability check."
      },
      {
        name: "Immutable Form",
        text: "The kilnweaver is immune to any spell or effect that would alter its form."
      }
    ],
    actions: [
      {
        name: "Multiattack",
        text: "The kilnweaver makes one Bite attack and two Leg attacks."
      },
      {
        name: "Bite",
        text:
          "Melee Weapon Attack: +8 to hit, reach 5 ft., one target. Hit: 13 (2d8 + 4) piercing damage plus 7 (2d6) fire damage."
      },
      {
        name: "Leg",
        text:
          "Melee Weapon Attack: +8 to hit, reach 10 ft., one target. Hit: 11 (2d6 + 4) bludgeoning damage."
      },
      {
        name: "Glass Silk (Recharge 5–6)",
        text:
          "The kilnweaver spits a strand of molten glass at a creature within 30 feet. The target must make a DC 16 Dexterity saving throw. On a failure, it takes 14 (4d6) fire damage and is restrained. At the end of the target's next turn the glass hardens, and the target can then escape only by breaking it (AC 12, 20 hit points, immune to fire, poison, and psychic damage)."
      }
    ],
    bonusActions: [],
    reactions: [],
    lore: {
      summary:
        "A clay spider built to spin glass for cathedral windows. Its maker died, and it has kept working ever since.",
      origin:
        "Master Ilse Varrow of the Potters' and Glaziers' Guild sculpted a spider out of fired clay. She built a kiln into its belly so it could spin molten glass into perfect window panes. Its last command was 'Make more windows.' She died that winter, and nobody ever gave it a new command.",
      habitat:
        "Abandoned glassworks, collapsed kilns, and volcanic caves. Its lair glitters with web-panes of colored glass strung between the walls.",
      behavior:
        "It is tireless, literal-minded, and completely devoted to its task. When it ran out of sand, it began using whatever it could find. It treats intruders as raw material and encases them in glass. It hangs the finished pieces like stained-glass windows.",
      hooks: [
        "A new cathedral has bought windows from an anonymous supplier. They are flawless, and the figures inside them sometimes blink.",
        "The guild wants Master Varrow's command words, which were sealed in her tomb. With them, someone could finally tell the kilnweaver to stop.",
        "The kilnweaver has begun sculpting something out of clay in the dark. It has eight legs, and it's almost finished."
      ]
    },
    table: {
      "interact": [
        "It's a construct following its last orders. It can't speak, but it understands its creator's language. Command words written in its workshop might still work.",
        "Give it sand. If it's supplied with real raw material, it stops treating people as raw material.",
        "Its creator's journals explain the original commission, which was stained glass for a cathedral. Finishing the job might shut it down."
      ],
      "tactics": [
        "It climbs walls and ceilings, then drops on intruders.",
        "It traps them with Glass Silk, then Bites the restrained.",
        "It walks straight through fire, which only heals it."
      ],
      "defeat": [
        "Cold damage causes thermal shock: it drops 2 AC and can't use Glass Silk. Ray of Frost, cold water, or a frost-rune weapon all help.",
        "Never use fire, because it heals it.",
        "Adamantine weapons, or magic weapons, get past its resistance."
      ],
      "retreat": [
        "Constructs don't flee, but if its kiln heart is doused, it stops and waits to be relit.",
        "It won't leave its glassworks. Getting outside the lair ends the chase."
      ],
      "clues": [
        {
          "name": "Rumor",
          "text": "Missing villagers have turned up as stained-glass windows in the abandoned glassworks, so the tale goes."
        },
        {
          "name": "Sign",
          "text": "Webs of colored glass strung between walls, a cracked statue that shattered after rain fell on it, and the smell of a furnace that should be cold."
        },
        {
          "name": "Prop",
          "text": "The glassblower's journal: 'Never quench it while hot! The last golem cracked like an eggshell.'"
        },
        {
          "name": "Lore DC 14",
          "text": "Arcana: clay golems absorb what they're built from. A kiln-fired one would drink fire and crack in the cold."
        },
        {
          "name": "In the fight",
          "text": "Cold makes its glowing cracks hiss and spread. Fire makes them glow brighter and close up."
        }
      ]
    },
    tags: ["construct", "spider", "fire", "workshop"]
  },

  {
    id: "pyrehydra",
    name: "Pyrehydra",
    epithet: "The Hearth of Many Heads",
    parents: ["Hydra", "Firebird"],
    art: "art/pyrehydra.svg",
    palette: "ember",
    size: "Huge",
    type: "monstrosity (fire-born)",
    alignment: "chaotic neutral",
    ac: 16,
    acNote: "natural armor",
    hp: 172,
    hpDice: "15d12 + 75",
    speed: "30 ft., fly 60 ft.",
    abilities: { str: 20, dex: 14, con: 20, int: 4, wis: 12, cha: 14 },
    saves: "Dex +6, Con +9",
    skills: "Perception +5",
    damageVulnerabilities: "cold",
    damageResistances: "",
    damageImmunities: "fire",
    conditionImmunities: "exhaustion",
    senses: "darkvision 60 ft., passive Perception 15",
    languages: "—",
    cr: "11",
    traits: [
      {
        name: "Multiple Heads",
        text:
          "The pyrehydra has three heads. While it has more than one head, it has advantage on saving throws against being blinded, charmed, deafened, frightened, stunned, and knocked unconscious. Whenever it takes 25 or more damage in a single turn, one of its heads burns out. If all its heads burn out, it dies."
      },
      {
        name: "Ember Regrowth",
        text:
          "At the end of its turn, two heads flare up from each stump left by a head that burned out since its last turn, unless it took cold damage since its last turn. It regains 10 hit points for each head that grows this way."
      },
      {
        name: "Burning Body",
        text:
          "A creature that touches the pyrehydra or hits it with a melee attack while within 5 feet of it takes 7 (2d6) fire damage."
      },
      {
        name: "Pyre Rebirth",
        text:
          "When the pyrehydra dies, its body collapses into a smoldering pyre. Unless the pyre is completely doused with water or cold magic within 1 hour, the pyrehydra rises from the ashes at the next dawn with all its hit points and three heads."
      }
    ],
    actions: [
      {
        name: "Multiattack",
        text: "The pyrehydra makes as many Beak attacks as it has heads."
      },
      {
        name: "Beak",
        text:
          "Melee Weapon Attack: +9 to hit, reach 10 ft., one target. Hit: 10 (1d10 + 5) piercing damage plus 3 (1d6) fire damage."
      },
      {
        name: "Firestorm (Recharge 5–6)",
        text:
          "The pyrehydra spreads its blazing wings and every head breathes fire in a 30-foot cone. Each creature in that area must make a DC 17 Dexterity saving throw, taking 35 (10d6) fire damage on a failure, or half as much damage on a success. The cone deals an extra 3 (1d6) fire damage for each head the pyrehydra has beyond three."
      }
    ],
    bonusActions: [],
    reactions: [
      {
        name: "Molting Flare",
        text:
          "When the pyrehydra is hit by a melee attack, it sheds a burst of burning feathers. The attacker must succeed on a DC 17 Dexterity saving throw or take 7 (2d6) fire damage and be blinded until the end of its turn."
      }
    ],
    lore: {
      summary:
        "A hydra that swallowed a firebird's ashes. Fire no longer stops its heads from regrowing. Fire makes them grow back.",
      origin:
        "The heroes of Cindermoor fought a hydra on the slopes of Mount Askar and did what the legends say: they burned every stump. They didn't know a firebird had died on that mountain the day before. Its ashes were still warm, and the dying hydra crawled into them.",
      habitat:
        "Volcanic calderas, burning wastelands, and the ruins of towns it has visited. The ground around its nest is glassy and black, and the air shimmers with heat.",
      behavior:
        "It is ravenous and quarrelsome. Its heads fight each other over every meal, and they sometimes set the hydra on fire. Every few decades it deliberately burns itself to ash and is reborn with more heads than before.",
      hooks: [
        "A new adventuring party plans to kill the pyrehydra the traditional way, with torches. Someone needs to warn them before they make it worse.",
        "A mountain village has survived three harsh winters on the pyrehydra's heat. They feed it a sheep every week, and the pyrehydra has started wanting more.",
        "A cold-forge smith in the north can make frost-steel weapons, but only with a scale taken from the creature's oldest, wisest head."
      ]
    },
    table: {
      "interact": [
        "It's a ravenous beast and can't be negotiated with, but its heads argue over food. Throwing a feast between them can set them fighting each other.",
        "It nests in calderas. Steering it toward a rival monster's territory is a clever way to get rid of it.",
        "Before its rebirth it falls quiet and still. That is the time to act, or to flee."
      ],
      "tactics": [
        "It opens with Firestorm from the air, then lands and Beaks with every head.",
        "Molting Flare blinds melee attackers.",
        "It burns the terrain around it to keep foes at a distance."
      ],
      "defeat": [
        "Cold is its weakness (it's vulnerable). Cold damage also stops burned-out heads from growing back.",
        "Cut off a head and seal the stump with cold the same round. Otherwise two heads grow back.",
        "After it dies, douse the pyre with water or cold magic within an hour, or it rises again at dawn with more heads."
      ],
      "retreat": [
        "With only one head left, it flies back to its caldera to burn and be reborn.",
        "In heavy rain or snow it seeks shelter, and its fire gutters."
      ],
      "clues": [
        {
          "name": "Rumor",
          "text": "Old songs say the firebird of the caldera can't truly be killed. It always comes back from its ashes with more heads."
        },
        {
          "name": "Sign",
          "text": "Black glassy ground, burned villages, and three-, five- or seven-pronged scorch marks where it has landed."
        },
        {
          "name": "Lore DC 15",
          "text": "Arcana or History: hydras regrow heads unless the wounds are sealed. A firebird's rebirth can be stopped by drowning its pyre."
        },
        {
          "name": "Social",
          "text": "A survivor of the last town it attacked says 'the snowstorm saved us. It flew off sputtering.'"
        },
        {
          "name": "In the fight",
          "text": "Frost on a stump makes it hiss and stay dark, with no new heads. The players will see it."
        }
      ]
    },
    tags: ["fire", "regeneration", "volcano", "many-headed"]
  }
];
