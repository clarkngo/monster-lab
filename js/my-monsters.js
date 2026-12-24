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
  },

  {
    id: "solarstein",
    name: "Solarstein",
    epithet: "The Sun-Stitched",
    parents: ["Frankenstein's Monster", "Solar Panel"],
    art: "art/solarstein.svg",
    size: "Large",
    type: "construct",
    alignment: "neutral",
    ac: 12,
    acNote: "patchwork hide and rusted plating",
    hp: 114,
    hpDice: "12d10 + 48",
    speed: "30 ft. (see Solar Powered)",
    abilities: { str: 20, dex: 9, con: 18, int: 6, wis: 10, cha: 5 },
    saves: "Con +7",
    skills: "",
    damageResistances: "bludgeoning, piercing, and slashing from nonmagical attacks that aren't adamantine",
    damageImmunities: "lightning, poison",
    conditionImmunities: "charmed, exhaustion, frightened, paralyzed, petrified, poisoned",
    senses: "passive Perception 10",
    languages: "understands Common but can't speak; it hums louder in sunlight",
    cr: "6",
    traits: [
      {
        name: "Solar Powered",
        text:
          "Solarstein runs on sunlight alone. In bright sunlight, its speed increases by 10 feet and it has advantage on attack rolls. In dim light or darkness, its speed is halved, it has disadvantage on attack rolls and Dexterity saving throws, and it can't use Solar Beam. If it spends 1 hour in darkness, it powers down and is incapacitated until it is exposed to bright light for 1 minute. A passing cloud is enough to make it sulk."
      },
      {
        name: "Backup Battery (1/Day)",
        text:
          "The first time Solarstein would power down each night, it can instead keep going at normal strength for 10 more minutes. It beeps ominously the whole time, and the gauge on its chest blinks red."
      },
      {
        name: "Photovoltaic Absorption",
        text:
          "Whenever Solarstein is subjected to radiant damage, it takes no damage and instead regains a number of hit points equal to the radiant damage dealt. Clerics should take note."
      },
      {
        name: "Power Surge",
        text:
          "Solarstein was never built to run on lightning, and its wiring can't handle it. When it takes lightning damage, it goes berserk until the end of its next turn. It must use its action to attack the nearest creature, its speed doubles, and its Slams deal an extra 7 (2d6) lightning damage."
      },
      {
        name: "Rusted Bolts",
        text:
          "Rusted bolts in Solarstein's neck, shoulders and knees hold it together, and it creaks with every step, so it has disadvantage on Dexterity (Stealth) checks. A creature within 5 feet of it can use its action to wrench a bolt loose with a DC 16 Strength (Athletics) check, or a DC 14 check with thieves' or tinker's tools. A shoulder bolt makes that arm go limp, and Solarstein makes one fewer Slam each turn. A knee bolt halves its speed. The neck bolt makes it lose its sense of where the sun is, and it can't take reactions."
      },
      {
        name: "Immutable Form",
        text: "Solarstein is immune to any spell or effect that would alter its form."
      }
    ],
    actions: [
      {
        name: "Multiattack",
        text: "Solarstein makes two Slam attacks."
      },
      {
        name: "Slam",
        text:
          "Melee Weapon Attack: +8 to hit, reach 5 ft., one target. Hit: 14 (2d8 + 5) bludgeoning damage. The target must succeed on a DC 15 Constitution saving throw or be poisoned for 1 minute as flakes of rust work into the wound. It can repeat the save at the end of each of its turns, ending the effect on a success."
      },
      {
        name: "Solar Beam (Recharge 5–6; Bright Sunlight Only)",
        text:
          "Solarstein angles its panels and focuses the sun into a 60-foot line that is 5 feet wide. Each creature in that line must make a DC 15 Dexterity saving throw. On a failure, it takes 27 (6d8) radiant damage and is blinded until the end of its next turn. On a success, it takes half as much damage and isn't blinded."
      }
    ],
    bonusActions: [
      {
        name: "Sunbathe (Bright Sunlight Only)",
        text:
          "Solarstein spreads its arms and tilts its panels toward the sun. It regains 7 (2d6) hit points."
      }
    ],
    reactions: [
      {
        name: "Glare",
        text:
          "While Solarstein is in bright sunlight and a creature it can see within 60 feet targets it with a ranged attack, it tilts a panel to flash sunlight at that creature. The attacker must succeed on a DC 15 Constitution saving throw or have disadvantage on the attack."
      }
    ],
    lore: {
      summary:
        "A stitched-together giant brought to life by solar panels instead of lightning. It's mighty at noon and useless at midnight.",
      origin:
        "Dr. Ingrid Voltmeyer thought lightning was 'wasteful, dramatic and frankly bad for the neighbours.' She stitched her creation together like any respectable mad scientist. Then she bolted panes of enchanted sun-glass to its head, back and shoulders and waited for a clear morning. It worked beautifully until sunset, when her masterpiece fell asleep standing up in the middle of the village square. The bolts she used were bought cheap, and they have been rusting ever since.",
      habitat:
        "Open meadows, south-facing hillsides and rooftops, anywhere with an uninterrupted view of the sky. At night it can be found pressed against the nearest light source, such as a lighthouse lamp, a forge or a tavern window.",
      behavior:
        "By day, it stands in fields with its arms raised to the sun like an enormous sunflower, and farmers often mistake it for a scarecrow. It isn't malicious, but it is fiercely protective of its sunlight and smashes anything that casts a shadow on it. As dusk falls it grows sluggish and mournful, then shambles toward any glow it can find.",
      hooks: [
        "A lighthouse keeper reports that something climbs the tower every night to hug the lamp. Ships have started wrecking in the dark.",
        "Astronomers predict a solar eclipse next week. Nobody knows what Solarstein will do when the sun goes out at noon, but Dr. Voltmeyer's notes contain one underlined word: 'RUN.'",
        "A storm wizard wants to 'fix' the creature with a proper bolt of lightning. Given its Power Surge, this would be a very bad idea.",
        "Its bolts are rusting through. A tinker can replace them, but Solarstein has to hold still for 8 hours, in the dark, and someone has to convince it."
      ]
    },
    tags: ["construct", "solar", "flesh golem", "comedic", "sun"]
  }
];
