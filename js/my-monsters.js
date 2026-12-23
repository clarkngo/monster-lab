// YOUR published monsters: these show on the live site for everyone.
// Drafts you save in the Lab live in your browser until you add them here:
// in My Bestiary, click "Export all", then paste the objects into this array
// (or hand the JSON file to Claude and ask it to publish them).

export const MY_MONSTERS = [
  {
    id: "tissuhotep",
    name: "Tissuhotep",
    epithet: "The Unflushable",
    parents: ["Mummy", "Wet Wipes"],
    art: "art/tissuhotep.svg",
    size: "Medium",
    type: "undead",
    alignment: "lawful neutral",
    ac: 12,
    acNote: "sodden wrappings",
    hp: 97,
    hpDice: "13d8 + 39",
    speed: "20 ft., swim 20 ft.",
    abilities: { str: 16, dex: 10, con: 16, int: 10, wis: 12, cha: 15 },
    saves: "Con +6, Wis +4",
    skills: "",
    damageResistances: "fire; bludgeoning, piercing, and slashing from nonmagical attacks",
    damageImmunities: "necrotic, poison",
    conditionImmunities: "charmed, exhaustion, frightened, paralyzed, poisoned",
    senses: "darkvision 60 ft., passive Perception 11",
    languages: "the languages she knew in life; speaks only to complain about the smell",
    cr: "5",
    traits: [
      {
        name: "Forever Moist",
        text:
          "Tissuhotep's wrappings are soaked in an alchemical tincture that never dries. Unlike other mummies, she has resistance to fire, and she can't be set alight. A creature that touches her or hits her with a melee attack while within 5 feet of her smells strongly of cucumber and aloe for 24 hours. While it does, it has disadvantage on Dexterity (Stealth) checks against creatures that rely on smell."
      },
      {
        name: "Never Tears",
        text:
          "Her wipes stretch instead of ripping. Ability checks made to escape her grapples, and to tear free of her Cling Wrap, have disadvantage."
      },
      {
        name: "Freeze-Dried",
        text:
          "When Tissuhotep takes cold damage, her soggy wrappings freeze stiff. Her speed becomes 0 until the end of her next turn, and attack rolls against her have advantage until then."
      },
      {
        name: "Unflushable",
        text:
          "If Tissuhotep is destroyed, her wrappings slither off into the nearest drain. She re-forms in 1d10 days in the nearest sewer, unless the wipes are fished out and dried in a forge or similar intense heat for 1 hour."
      }
    ],
    actions: [
      {
        name: "Multiattack",
        text: "Tissuhotep uses Overpowering Freshness, then makes two Sodden Slam attacks."
      },
      {
        name: "Sodden Slam",
        text:
          "Melee Weapon Attack: +6 to hit, reach 5 ft., one target. Hit: 10 (2d6 + 3) bludgeoning damage plus 7 (2d6) necrotic damage. The target must succeed on a DC 14 Constitution saving throw or be clammy and chilled; it can't regain hit points until the end of its next turn."
      },
      {
        name: "Overpowering Freshness",
        text:
          "Tissuhotep exhales a wave of scented air. Each creature within 30 feet of her that can smell must succeed on a DC 14 Constitution saving throw or be poisoned until the end of its next turn. A creature that succeeds is immune to her Overpowering Freshness for 24 hours."
      },
      {
        name: "Cling Wrap (Recharge 5–6)",
        text:
          "Tissuhotep flings a stream of damp wipes at one creature she can see within 30 feet. The target must make a DC 14 Dexterity saving throw. On a failure, it is restrained and a wipe plasters over its mouth, so it can't speak or cast spells with verbal components. A creature can use its action to make a DC 14 Strength check, freeing itself or another creature within its reach on a success."
      }
    ],
    bonusActions: [
      {
        name: "Fresh Wipe (Recharge 4–6)",
        text:
          "Tissuhotep tugs a fresh wipe from the dispenser slot in her chest and presses it to a wound. She regains 13 (3d8) hit points and ends one condition affecting her."
      }
    ],
    reactions: [
      {
        name: "Wipe Down",
        text:
          "When a creature within 5 feet of Tissuhotep moves away from her, she lashes out with a trailing wipe. The creature must succeed on a DC 14 Dexterity saving throw or have its speed reduced to 0 until the end of its turn."
      }
    ],
    lore: {
      summary:
        "A queen embalmed in a thousand 'flushable' wet wipes. The wipes never broke down, and neither did she.",
      origin:
        "Queen Tissuhotep of the river kingdom of Sesh feared rot more than she feared death. She ordered her embalmers to skip the linen and wrap her in alchemical towelettes guaranteed never to dry out. They didn't. Three thousand years later, the city built a sewer straight through her burial chamber and she was washed into it, still damp and very offended. The drains under the city have never run properly since.",
      habitat:
        "The sewers under old cities, along with clogged culverts and collapsed bathhouses. Her lair is a vast, pale tangle of wipes and grease that sewer workers call 'the Clog.' It smells overwhelmingly of cucumber.",
      behavior:
        "She is fastidious, imperious and deeply territorial. She spends her days wiping down the sewer walls, which never get clean, and she attacks anyone who tracks filth into her lair. Anyone who washes their hands thoroughly in front of her may be spared. She considers it the only civilized gesture left in the world.",
      hooks: [
        "Every full moon the city's sewers back up. The workers sent down to clear the Clog never come back, though their boots are found later, spotless.",
        "An alchemist sells 'Tissuhotep's Eternal Towelettes' from a recipe stolen from the queen's tomb. Every packet contains one wipe that crawls.",
        "The Honeyed Dead was the queen's rival in life. She has sent a swarm of bees to drag Tissuhotep home for a proper burial, but the bees keep getting stuck."
      ]
    },
    tags: ["undead", "sewer", "mummy", "comedic", "urban"]
  }
];
