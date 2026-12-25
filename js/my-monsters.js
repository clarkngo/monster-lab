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
    table: {
      "interact": [
        "She can't stand dirt. A character who washes their hands thoroughly in front of her (it takes an action) is spared unless they attack her, and she may even nod approvingly.",
        "She'll bargain for cleaning supplies. Good soap, a scrubbing brush or a promise to fix the sewer's drainage can buy safe passage, or information about what else lives down there.",
        "Her trigger is tracked-in filth. Anyone who wipes their boots before entering her lair starts the scene on her good side."
      ],
      "tactics": [
        "She opens with Overpowering Freshness every turn, then Slams whoever is muddiest.",
        "She uses Cling Wrap on spellcasters first. A wipe over the mouth stops verbal spells.",
        "She punishes anyone who backs away with Wipe Down, and she uses Fresh Wipe as soon as she's bloodied."
      ],
      "defeat": [
        "Cold damage freezes her stiff: she can't move, and attacks against her have advantage. Ray of Frost or a bucket of ice works wonders.",
        "Fire won't light her, since she's resistant and always damp. The party has to dry her wipes out first.",
        "Destroying her isn't enough. The party must fish her wrappings out of the drain and dry them in a forge for an hour, or she re-forms in a sewer within ten days."
      ],
      "retreat": [
        "Below a quarter of her hit points, she slithers into the nearest drain to re-form later, unless every drain nearby is blocked.",
        "If the lair becomes truly clean (for example after a Prestidigitation cleaning spree), she loses her sense of purpose and stops fighting."
      ],
      "clues": [
        {
          "name": "Rumor",
          "text": "Sewer workers say something down there 'cleans you whether you like it or not', and that anyone who washes up first comes back fine."
        },
        {
          "name": "Sign",
          "text": "Sewer walls scrubbed spotless in a strangely neat path, a lingering smell of cucumber and aloe, and discarded wipes stiff with frost near an ice-merchant's drain."
        },
        {
          "name": "Lore DC 13",
          "text": "Religion or History: a mummy's wrappings anchor its spirit. A mummy whose wrappings are never dry can't be burned, so it has to be frozen, or dried out first."
        },
        {
          "name": "In the fight",
          "text": "Frost makes her wrappings visibly stiffen and crackle as she slows. Fire just sizzles off her and steams."
        },
        {
          "name": "Aftermath",
          "text": "Her wipes twitch and start sliding toward the drain. A quick player can grab them, and an NPC blacksmith mentions how hot the forge runs."
        }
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
    table: {
      "interact": [
        "It isn't hostile, just protective of its sunlight. Step out of its light and it will usually go back to basking.",
        "At dusk it shambles toward any light. A lantern can lead it anywhere, including away from a village or into a trap.",
        "It responds to kindness like a big dog. Polishing its panels counts as friendship."
      ],
      "tactics": [
        "By day it charges, Slams, and opens with Solar Beam down a line of enemies. Then it uses Sunbathe to heal.",
        "It flashes sunlight back at archers with Glare, so ranged attackers have a hard time.",
        "At night it is slow and clumsy. It will try to fight next to a fire or lighthouse."
      ],
      "defeat": [
        "Fight it at night, underground, or under cloud cover (Fog Cloud, Darkness or a storm). In darkness it is badly weakened, and after an hour it shuts down entirely.",
        "Wrench its Rusted Bolts loose: the shoulder bolt costs it an attack, the knee bolt slows it, and the neck bolt removes its reactions. A DC 16 Athletics check does it, or DC 14 with tools.",
        "Never use radiant damage, because it heals it. Lightning makes it go berserk, which is dangerous, but it can be used to turn it on someone else."
      ],
      "retreat": [
        "If its panels are covered or shaded for more than a round, it panics and lumbers back to open ground.",
        "When its Backup Battery starts beeping, it heads for the nearest light source and ignores the party."
      ],
      "clues": [
        {
          "name": "Rumor",
          "text": "Farmers say there's a 'scarecrow' that turns to face the sun all day and goes completely still at night."
        },
        {
          "name": "Sign",
          "text": "Fields where every shade tree has been smashed, and a trail of rust flakes and heavy footprints leading toward the lighthouse at sunset."
        },
        {
          "name": "Journal",
          "text": "Dr. Voltmeyer's notes: 'Eclipse next week. RUN.' and 'Note to self: tighten the neck bolt. It keeps creaking.'"
        },
        {
          "name": "Lore DC 12",
          "text": "Arcana: sun-glass absorbs light. Holy light would feed it, not hurt it."
        },
        {
          "name": "In the fight",
          "text": "When a cloud passes over, its chest gauge drops a bar and it sags. Its bolts squeal with every swing, and one looks nearly rusted through."
        }
      ]
    },
    tags: ["construct", "solar", "flesh golem", "comedic", "sun"]
  },

  {
    id: "count-garlicula",
    name: "Count Garlicula",
    epithet: "The Allergic Aristocrat",
    parents: ["Vampire", "Garlic"],
    art: "art/count-garlicula.svg",
    size: "Medium",
    type: "undead (shapechanger)",
    alignment: "lawful neutral",
    ac: 15,
    acNote: "natural armor",
    hp: 82,
    hpDice: "11d8 + 33",
    speed: "30 ft., climb 30 ft.",
    abilities: { str: 16, dex: 16, con: 16, int: 13, wis: 11, cha: 15 },
    saves: "Dex +6, Wis +3",
    skills: "Perception +3, Stealth +6",
    damageResistances: "necrotic; bludgeoning, piercing, and slashing from nonmagical attacks",
    damageImmunities: "",
    conditionImmunities: "",
    senses: "darkvision 60 ft., passive Perception 13",
    languages: "Common and the old courtly tongue, every sentence interrupted by a sneeze",
    cr: "5",
    traits: [
      {
        name: "Garlic-Blooded",
        text:
          "Garlic bulbs sprout from the Count's hair, and braids of it grow from his shoulders like a mantle. Any other undead that starts its turn within 10 feet of him takes 7 (2d6) radiant damage and can't regain hit points until the start of its next turn. Vampires find him unbearable, and the feeling is mutual."
      },
      {
        name: "Allergic to Himself",
        text:
          "At the start of each of his turns, roll a d6. On a 1, he sneezes violently. Each creature within 10 feet of him must succeed on a DC 13 Constitution saving throw or be poisoned until the end of its next turn. He has disadvantage on his next attack roll, and his Regeneration doesn't work that turn."
      },
      {
        name: "Regeneration",
        text:
          "The Count regains 10 hit points at the start of his turn if he has at least 1 hit point and isn't in sunlight or running water. If he takes radiant damage or damage from holy water, this trait doesn't work at the start of his next turn."
      },
      {
        name: "Spider Climb",
        text: "The Count can climb difficult surfaces, including upside down on ceilings, without needing to make an ability check."
      },
      {
        name: "Vampire Weaknesses",
        text:
          "The Count can't enter a residence without an invitation from one of its occupants. He takes 20 acid damage if he ends his turn in running water. A wooden stake driven into his heart while he is incapacitated paralyzes him until it is removed. He takes 20 radiant damage when he starts his turn in sunlight, and while in sunlight he has disadvantage on attack rolls and ability checks. Garlic, alas, does nothing to him at all."
      }
    ],
    actions: [
      {
        name: "Multiattack",
        text: "The Count makes two attacks, only one of which can be a Bite."
      },
      {
        name: "Claws",
        text:
          "Melee Weapon Attack: +6 to hit, reach 5 ft., one creature. Hit: 8 (2d4 + 3) slashing damage. Instead of dealing damage, the Count can grapple the target (escape DC 13)."
      },
      {
        name: "Bite",
        text:
          "Melee Weapon Attack: +6 to hit, reach 5 ft., one willing creature, or a creature that is grappled by the Count, incapacitated, or restrained. Hit: 6 (1d6 + 3) piercing damage plus 7 (2d6) necrotic damage. The target's hit point maximum is reduced by an amount equal to the necrotic damage taken, and the Count regains hit points equal to that amount. The target smells of garlic for a week."
      },
      {
        name: "Garlic Breath (Recharge 5–6)",
        text:
          "The Count exhales a pungent 15-foot cone. Each creature in that area must make a DC 13 Constitution saving throw. On a failure, it takes 18 (4d8) poison damage and is poisoned until the end of its next turn. On a success, it takes half as much damage. Undead in the cone take radiant damage instead and have disadvantage on the save."
      }
    ],
    bonusActions: [
      {
        name: "Stifle",
        text:
          "The Count pinches his nose and holds his breath. He doesn't roll for Allergic to Himself at the start of his next turn, but until then he can't speak or use Garlic Breath."
      }
    ],
    reactions: [
      {
        name: "Gesundheit",
        text:
          "When a creature within 30 feet of the Count says 'bless you' after he sneezes, he is so touched that he can't target that creature with attacks until the end of his next turn."
      }
    ],
    lore: {
      summary:
        "A vampire with garlic in his veins. He is allergic to himself, shunned by other vampires, and sneezing his way through eternity.",
      origin:
        "Out of spite, a vampire lord chose to turn the most garlic-loving man in the village: old Vasil, Count of the Seventh Garlic Field by courtesy title. Sixty years of eating three bulbs a day had made Vasil's blood about forty percent garlic. The transformation went wrong, though it didn't fail. He woke up undead, with bulbs sprouting from his scalp and a sneeze that has lasted two hundred years. The vampire lord fainted.",
      habitat:
        "A crumbling manor surrounded by overgrown garlic fields that no one dares to harvest. On still nights the smell reaches the next valley.",
      behavior:
        "He is courteous, mournful and constantly snuffling. He feeds only when he must, and he always apologizes first. Other vampires avoid him, so he spends his nights alone, reading pharmacology books by candlelight and searching for a cure that doesn't exist.",
      hooks: [
        "The local vampire coven hires the party to evict the Count. They would do it themselves, but they can't get within ten feet of him.",
        "A band of vampire hunters wants to recruit the Count as a living weapon. He is willing, but only if someone finds him an antihistamine.",
        "An herbalist says a flower called 'sneezebane' grows on a single peak in the mountains and could cure him. The peak is a dragon's lair.",
        "Every autumn he holds a Garlic Festival for the village and pays for everything. The villagers love it. Nobody has noticed that the guest list gets one name shorter each year."
      ]
    },
    table: {
      "interact": [
        "He's courteous, lonely and miserable. He would much rather talk than fight, especially to anyone who says 'bless you'.",
        "He'll trade information about the local vampire coven for any hope of a cure, such as an antihistamine, a rare herb or a sympathetic healer.",
        "He can become a reluctant ally against other vampires. His garlic aura burns them."
      ],
      "tactics": [
        "He grapples, then bites, and apologizes the whole time.",
        "He saves Garlic Breath for clustered enemies, and especially for undead.",
        "He uses Stifle before an important moment, holding his breath to avoid sneezing on his best attack."
      ],
      "defeat": [
        "Garlic does nothing to him, but sunlight, running water and stakes all work as usual.",
        "His sneezes switch off his Regeneration that turn. That's the moment to hit hard.",
        "Holy water or radiant damage also stops his healing."
      ],
      "retreat": [
        "If he's in sunlight or hit by radiant damage, he flees to his manor and sends a formal note of apology.",
        "If anyone shows real kindness, like offering a handkerchief, he stops fighting altogether."
      ],
      "clues": [
        {
          "name": "Rumor",
          "text": "Villagers say the old garlic fields can't be harvested because 'the Count sneezes at anyone who tries'."
        },
        {
          "name": "Sign",
          "text": "Garlic bulbs sprouting in a ring around a crumbling manor, a constant distant sneezing, and dead vampire bats in the field."
        },
        {
          "name": "Lore DC 12",
          "text": "Religion: vampires' regeneration stops when they're distracted or burned by holy power. Anything that interrupts him helps."
        },
        {
          "name": "Social",
          "text": "The innkeeper mentions he once spared her son because the boy said 'bless you'."
        },
        {
          "name": "In the fight",
          "text": "Right before he sneezes, his eyes water and he inhales sharply, which gives away when his Regeneration is about to fail."
        }
      ]
    },
    tags: ["vampire", "undead", "garlic", "comedic", "allergy"]
  },

  {
    id: "count-spf",
    name: "Count SPF",
    epithet: "The Daywalker on a Budget",
    parents: ["Vampire", "Sunscreen"],
    art: "art/count-spf.svg",
    size: "Medium",
    type: "undead (shapechanger)",
    alignment: "chaotic evil",
    ac: 15,
    acNote: "natural armor",
    hp: 104,
    hpDice: "16d8 + 32",
    speed: "30 ft.",
    abilities: { str: 16, dex: 18, con: 15, int: 14, wis: 12, cha: 17 },
    saves: "Dex +7, Wis +4",
    skills: "Deception +6, Perception +4, Stealth +7",
    damageResistances: "necrotic; bludgeoning, piercing, and slashing from nonmagical attacks",
    damageImmunities: "",
    conditionImmunities: "",
    senses: "darkvision 120 ft., passive Perception 14",
    languages: "Common and four seaside dialects, all of them smug",
    cr: "6",
    traits: [
      {
        name: "SPF 1000",
        text:
          "While the Count is coated in his enchanted sunscreen, sunlight doesn't harm him. His coverage is Full, Patchy, or Gone. Full coverage lasts 2 hours. It drops to Patchy if he takes the Dash action on two turns in a row, because he sweats, or if he spends 1 minute in rain. It drops to Gone if he is fully submerged in water. While Patchy, he takes 10 radiant damage when he starts his turn in sunlight. While Gone, he takes 20 radiant damage instead, and he has disadvantage on attack rolls and ability checks in sunlight."
      },
      {
        name: "Missed a Spot",
        text:
          "He always forgets the back of his neck. A creature can make a melee attack against that spot with disadvantage. If the attack hits while the Count is in sunlight, it deals an extra 10 (3d6) radiant damage."
      },
      {
        name: "Coconut Musk",
        text:
          "The Count smells strongly of coconut, so he has disadvantage on Dexterity (Stealth) checks against creatures that rely on smell."
      },
      {
        name: "Regeneration",
        text:
          "The Count regains 10 hit points at the start of his turn if he has at least 1 hit point and isn't in running water. If he takes radiant damage or damage from holy water, this trait doesn't work at the start of his next turn."
      },
      {
        name: "Vampire Weaknesses",
        text:
          "The Count can't enter a residence without an invitation from one of its occupants. He takes 20 acid damage if he ends his turn in running water, which makes his beach holidays tense. A wooden stake driven into his heart while he is incapacitated paralyzes him until it is removed."
      }
    ],
    actions: [
      {
        name: "Multiattack",
        text: "The Count makes two attacks, only one of which can be a Bite."
      },
      {
        name: "Unarmed Strike",
        text:
          "Melee Weapon Attack: +7 to hit, reach 5 ft., one creature. Hit: 8 (1d8 + 4) bludgeoning damage. Instead of dealing damage, the Count can grapple the target (escape DC 15)."
      },
      {
        name: "Bite",
        text:
          "Melee Weapon Attack: +7 to hit, reach 5 ft., one willing creature, or a creature that is grappled by the Count, incapacitated, or restrained. Hit: 7 (1d6 + 4) piercing damage plus 10 (3d6) necrotic damage. The target's hit point maximum is reduced by an amount equal to the necrotic damage taken, and the Count regains hit points equal to that amount."
      },
      {
        name: "Reapply",
        text:
          "The Count spends his action carefully reapplying sunscreen, which restores his coverage to Full. While doing so, he provokes opportunity attacks from any creature that offers to do his back."
      },
      {
        name: "Sunscreen Spray (Recharge 5–6)",
        text:
          "The Count sprays a 15-foot cone of greasy lotion. Each creature in that area must succeed on a DC 15 Dexterity saving throw or be blinded until the end of its next turn. The area becomes slippery, difficult terrain for 1 minute."
      }
    ],
    bonusActions: [
      {
        name: "Dazzling Smile",
        text:
          "The Count flashes his fangs and his sunglasses at one humanoid he can see within 30 feet. The target must succeed on a DC 14 Wisdom saving throw or be charmed by him for 1 minute. A charmed creature offers to hold his parasol."
      }
    ],
    reactions: [],
    lore: {
      summary:
        "A vampire who bought his way into the daylight one bottle at a time. Sunlight can't touch him as long as he remembers to reapply.",
      origin:
        "After four centuries of darkness, Count Severin Ptolemy Faust spent his entire fortune on an alchemist's masterpiece, a sunscreen made from sunstone dust and coconut oil. It works. He has since become insufferable. He goes by 'Count SPF', his initials, and insists it's a coincidence.",
      habitat:
        "Seaside resorts, open-air markets and sunny vineyards. He's never far from his striped parasol or the alchemist who brews his supply.",
      behavior:
        "He is smug, vain and suntanned, which for a vampire means slightly less pale. He hunts sunbathers who fall asleep on the sand and anyone careless enough to compliment his tan. He checks the time constantly, because two hours is not long.",
      hooks: [
        "Swimmers keep vanishing from a beach resort, and the party is hired as lifeguards. It turns out that only the people who fell asleep on the sand have disappeared.",
        "The alchemist's latest shipment of sunscreen has been stolen. The Count is down to his last bottle and getting desperate, and the sun rises in six hours.",
        "Solarstein has started smashing every parasol on the coast, because it hates anything that blocks the sun. The Count wants it destroyed and is willing to pay.",
        "A prankster plans to swap the Count's sunscreen for mayonnaise. The party has to decide whether to stop them or sell tickets."
      ]
    },
    table: {
      "interact": [
        "He's vain. Compliments on his tan, sunglasses or physique buy time, and possibly a favor.",
        "He's always worried about his sunscreen supply. Anyone who controls the alchemist (or her stock) controls him.",
        "Offering to 'do his back' is a classic trick. He's suspicious of it, but tempted."
      ],
      "tactics": [
        "He fights in daylight, where nobody expects a vampire, and uses Dazzling Smile to charm a bodyguard.",
        "He uses Sunscreen Spray to blind attackers and make the ground slippery.",
        "He spends a turn on Reapply as soon as his coverage drops to Patchy."
      ],
      "defeat": [
        "Wear off his sunscreen. Make him Dash twice in a row so he sweats, get him wet, or shove him into the sea. Once it's Gone, sunlight burns him.",
        "Aim for the back of his neck. Missed a Spot deals extra radiant damage in sunlight.",
        "Steal or ruin his last bottle (spiking it with mayonnaise is optional)."
      ],
      "retreat": [
        "When his coverage hits Gone, he sprints for shade, a cave or the nearest cellar.",
        "If his parasol breaks or his bottle is lost, he abandons the fight to find more sunscreen."
      ],
      "clues": [
        {
          "name": "Rumor",
          "text": "Lifeguards say a pale tourist in sunglasses never goes in the water, and never seems to tan."
        },
        {
          "name": "Sign",
          "text": "Sunbathers who fell asleep on the beach are found drained, with a faint smell of coconut. There are greasy, lotion-slick footprints in the sand."
        },
        {
          "name": "Social",
          "text": "The alchemist's ledger lists a standing order: 'S.P.F., Count. Sunstone lotion, 40 bottles monthly. Late payer.'"
        },
        {
          "name": "Lore DC 13",
          "text": "Arcana: sunstone lotion breaks down when wet or sweated off, and nobody can reach the back of their own neck."
        },
        {
          "name": "In the fight",
          "text": "After he runs, his skin starts to smoke at the edges. A red, sizzling patch on the back of his neck smells like bacon."
        }
      ]
    },
    tags: ["vampire", "undead", "beach", "comedic", "sun"]
  },

  {
    id: "slothferatu",
    name: "Slothferatu",
    epithet: "The Unhurried Dead",
    parents: ["Vampire", "Sloth"],
    art: "art/slothferatu.svg",
    size: "Medium",
    type: "undead (shapechanger)",
    alignment: "neutral",
    ac: 14,
    acNote: "matted, mossy fur",
    hp: 90,
    hpDice: "12d8 + 36",
    speed: "5 ft., climb 10 ft.",
    abilities: { str: 18, dex: 3, con: 17, int: 12, wis: 15, cha: 13 },
    saves: "Con +6, Wis +5",
    skills: "Perception +5",
    damageResistances: "necrotic; bludgeoning, piercing, and slashing from nonmagical attacks",
    damageImmunities: "",
    conditionImmunities: "frightened",
    senses: "darkvision 60 ft., passive Perception 15",
    languages: "Common, spoken… very… slowly",
    cr: "4",
    traits: [
      {
        name: "Unhurried",
        text:
          "Slothferatu acts only on even-numbered rounds of combat. On odd-numbered rounds, it is still finishing whatever it started last time."
      },
      {
        name: "Too Slow to Notice",
        text:
          "A creature must succeed on a DC 15 Wisdom (Perception) check to notice that Slothferatu has moved at all. While it hangs motionless from a branch or rafter, it is indistinguishable from a bundle of moss."
      },
      {
        name: "Sloth Grip",
        text:
          "Slothferatu's grapples have an escape DC of 18. It can sleep while gripping something and never lets go by accident. Its grip on branches is so secure that it has been known to stay hanging after it was destroyed."
      },
      {
        name: "Mossy Coat",
        text:
          "Algae grows thickly in Slothferatu's fur, so it takes only 10 radiant damage when it starts its turn in sunlight, rather than the usual 20. This is fortunate, because dawn catches it every single day."
      },
      {
        name: "Slow Regeneration",
        text:
          "Slothferatu regains 10 hit points at the start of its turn if it has at least 1 hit point and isn't in sunlight or running water. The hit points arrive one turn late."
      },
      {
        name: "Vampire Weaknesses",
        text:
          "Slothferatu can't enter a residence without an invitation, though by the time it arrives, whoever invited it has usually died of old age. A wooden stake driven into its heart while it is incapacitated paralyzes it. Nobody has noticed the difference."
      }
    ],
    actions: [
      {
        name: "Claws",
        text:
          "Melee Weapon Attack: +6 to hit, reach 5 ft., one creature. Hit: 13 (2d8 + 4) slashing damage, and the target is grappled (escape DC 18)."
      },
      {
        name: "The Long Bite",
        text:
          "Slothferatu slowly begins to bite a creature within 5 feet of it. At the start of its next turn, if that creature is still within 5 feet and is grappled, incapacitated, restrained or asleep, the bite lands automatically. The target takes 27 (6d8) necrotic damage, its hit point maximum is reduced by the same amount, and Slothferatu regains that many hit points, one turn late. A creature that is awake and free can simply step aside."
      },
      {
        name: "Contagious Yawn (Recharge 5–6)",
        text:
          "Slothferatu lets out a long, slow yawn. Each creature within 30 feet of it that can see it must make a DC 13 Wisdom saving throw. On a failure, it becomes drowsy for 1 minute: its speed is halved and it can't take reactions. A creature that fails the save by 5 or more falls asleep for 1 minute instead, or until it takes damage or someone uses an action to shake it awake."
      }
    ],
    bonusActions: [],
    reactions: [],
    lore: {
      summary:
        "A vampire bitten while napping in a hammock. It has been trying to get home to its coffin for forty years, and the coffin is two hundred yards away.",
      origin:
        "Count Lentulus von Langsam was the laziest nobleman in the province. A vampire bit him during an afternoon nap, and he slept through the whole transformation. When he finally woke up, he was undead, covered in moss, and unhurried in a way the world had never seen. Nobody is sure whether he became a sloth or simply stopped pretending he wasn't one.",
      habitat:
        "Orchards, jungle canopies and the rafters of quiet village halls. It is usually found somewhere between where it was yesterday and where its coffin is.",
      behavior:
        "It is gentle, patient and polite. A greeting of 'Gooood… eeeevening' takes it most of an evening. It can only catch creatures that are asleep, stuck or not paying attention, which turns out to be most creatures. It isn't evil, just hungry and very, very tired.",
      hooks: [
        "A sleepy town has lost one villager every ten years for two centuries, and nobody has noticed. The mossy bundle hanging in the town square has moved six inches since yesterday.",
        "The village holds an annual festival to celebrate Slothferatu's progress toward its coffin. A developer now wants to build on the path, and the town is outraged.",
        "Forty years ago, Slothferatu asked an old woman if it could come in. She said yes yesterday.",
        "It is halfway through a sentence that will reveal the location of the vampire lord's lair. It started the sentence last Tuesday."
      ]
    },
    table: {
      "interact": [
        "He's gentle and very slow. Holding a conversation takes an evening, but he knows where the vampire lord lives (that sentence started last Tuesday).",
        "Carrying him to his coffin, 200 yards away, earns his eternal gratitude, though it takes a strong back.",
        "An invitation inside is a binding promise. Just remember he'll arrive in forty years."
      ],
      "tactics": [
        "He acts only every other round. In between, he finishes what he started.",
        "He uses Contagious Yawn to make the party drowsy, then starts a Long Bite on whoever falls asleep.",
        "He hangs from rafters and branches, still as moss, until something sleeps nearby."
      ],
      "defeat": [
        "Stay awake and keep moving. Anyone awake and free can step out of the Long Bite before it lands.",
        "Hit hard on his off rounds. He can't respond.",
        "Dawn catches him every single day. His mossy coat only halves the sunlight damage, it doesn't stop it."
      ],
      "retreat": [
        "Technically he's always retreating toward his coffin. He just never gets there.",
        "If he's hit by sunlight or radiant damage, he lets go of his branch and drops, then lies there, deeply offended."
      ],
      "clues": [
        {
          "name": "Rumor",
          "text": "A village elder says one villager has gone missing every decade for two hundred years, always someone who fell asleep outdoors."
        },
        {
          "name": "Sign",
          "text": "A mossy bundle hangs in the town square. Each day it's in a slightly different spot, and it's moving toward the cemetery."
        },
        {
          "name": "Lore DC 11",
          "text": "Religion: a vampire's bite needs a helpless victim. Stay awake and free, and it can't feed."
        },
        {
          "name": "Social",
          "text": "A child mentions the 'moss-man' who said 'Gooood…' last week and hasn't finished the sentence yet."
        },
        {
          "name": "In the fight",
          "text": "His jaw opens so slowly that the party sees the bite coming a full turn ahead. Make sure they notice."
        }
      ]
    },
    tags: ["vampire", "undead", "sloth", "comedic", "slow"]
  },

  {
    id: "werewoof",
    name: "The Werewoof",
    epithet: "Six Pounds of Fury",
    parents: ["Werewolf", "Pomeranian"],
    art: "art/werewoof.svg",
    size: "Tiny",
    type: "monstrosity (shapechanger)",
    alignment: "chaotic neutral",
    ac: 15,
    acNote: "sheer audacity",
    hp: 10,
    hpDice: "4d4",
    speed: "40 ft.",
    abilities: { str: 3, dex: 18, con: 10, int: 10, wis: 12, cha: 16 },
    saves: "Dex +6",
    skills: "Intimidation +1 (he thinks it's +11), Perception +3",
    damageResistances: "",
    damageImmunities: "bludgeoning, piercing, and slashing from nonmagical attacks that aren't silvered",
    conditionImmunities: "frightened",
    senses: "darkvision 60 ft., passive Perception 13",
    languages: "understands Common but answers only in yips",
    cr: "1",
    traits: [
      {
        name: "Shapechanger",
        text:
          "On the night of every full moon, Captain Brutus Fangwell, a seven-foot mercenary, transforms into a six-pound Pomeranian. His armor, weapons and dignity fall to the floor around him. He reverts at dawn and remembers everything."
      },
      {
        name: "Delusions of Grandeur",
        text:
          "The Werewoof believes he is still a gigantic wolf. He always targets the largest creature he can see. His shadow agrees with him: it is the shadow of a huge wolf."
      },
      {
        name: "Ankle Biter",
        text:
          "When the Werewoof hits a creature with his Bite, he latches onto its ankle. Until he is removed, the creature's speed is reduced by 10 feet, and it has disadvantage on Dexterity (Stealth) checks because of the growling. Removing him takes an action and a DC 14 Strength check, because he does not let go."
      },
      {
        name: "Incessant Yapping",
        text:
          "While the Werewoof is awake, no creature within 300 feet of him can benefit from a short or long rest. He is always awake."
      },
      {
        name: "Pick-Up-able",
        text:
          "A creature can use its action to pick up the Werewoof, provided it succeeds on a DC 14 Dexterity check to get a grip on the fluff. While he is held, he can still bite the creature holding him, and he does."
      }
    ],
    actions: [
      {
        name: "Bite",
        text:
          "Melee Weapon Attack: +6 to hit, reach 5 ft., one creature. Hit: 1 piercing damage, and the Werewoof latches on (see Ankle Biter). A humanoid bitten on a full-moon night must succeed on a DC 10 Constitution saving throw or be cursed with werewoof lycanthropy, and it becomes a small fluffy dog at every full moon."
      },
      {
        name: "Ferocious Display",
        text:
          "The Werewoof snarls, bristles and doubles in apparent size, all of it fluff. Each creature within 30 feet that can see him must make a DC 13 Wisdom saving throw. On a failure, it is overcome by the urge to say 'awww' and can't take reactions until the start of its next turn. A creature that succeeds is not charmed, but is still a little charmed."
      }
    ],
    bonusActions: [
      {
        name: "Zoomies",
        text:
          "The Werewoof takes the Dash action. If he moves at least 20 feet, he can run between a creature's legs, and that creature must succeed on a DC 13 Dexterity saving throw or fall prone."
      }
    ],
    reactions: [],
    lore: {
      summary:
        "The most feared mercenary in the realm turns into a six-pound Pomeranian at every full moon. He hasn't noticed.",
      origin:
        "Captain Brutus Fangwell of the Iron Jackals has spent twenty years cleaving through orc warbands. Then a werewolf bit him during a siege, but the werewolf had been bitten earlier by a cursed lapdog. The curse got diluted along the way. Now, once a month, the captain's armor clatters to the floor, and something small, orange and furious climbs out of the helmet.",
      habitat:
        "The mercenary camp of the Iron Jackals, where his tiny bed sits inside his giant upturned helmet. The soldiers have quietly sewn him a matching tiny cloak.",
      behavior:
        "He is utterly fearless and utterly convinced of his own menace. He challenges ogres, bears and dragons to single combat. Most of them are too confused to fight back. The few who try find that he is very, very hard to hit.",
      hooks: [
        "The Iron Jackals hire the party to guard their captain on full-moon nights. Mostly that means keeping him away from the dragon he keeps trying to fight.",
        "A noblewoman has 'adopted' a stray Pomeranian and refuses to give it back. The mercenary company is about to declare war on her estate.",
        "The captain wants a cure. His soldiers secretly don't, because full-moon nights are the only nights he lets them have a day off.",
        "A rival company has learned his secret and plans to attack on the next full moon. They have not thought through what happens if he bites them."
      ]
    },
    table: {
      "interact": [
        "He's a dog, so treats, belly rubs and a ball all work. Getting him to accept them takes a DC 14 Animal Handling check, because his pride is involved.",
        "His soldiers adore him and will negotiate for his safe return. They'll pay to have him babysat on full-moon nights.",
        "At dawn he's Captain Fangwell again, a deadly mercenary who remembers everyone who was kind to him."
      ],
      "tactics": [
        "He always attacks the largest creature present, then latches onto its ankle and won't let go.",
        "He uses Zoomies to trip people and Ferocious Display to stop reactions.",
        "His yapping means nobody nearby can rest, all night long."
      ],
      "defeat": [
        "Silver hurts him. Nonmagical weapons that aren't silvered don't.",
        "Pick him up: a DC 14 Dexterity check to grab the fluff. Then put him in a bag, a crate or a hat box.",
        "The kindest win is to keep him safe and occupied until dawn."
      ],
      "retreat": [
        "He never retreats, because he's fearless (immune to frightened). But a thrown stick or squeaky toy takes priority over combat.",
        "At dawn he turns back into an embarrassed seven-foot mercenary, who calls a truce immediately."
      ],
      "clues": [
        {
          "name": "Rumor",
          "text": "The Iron Jackals always take three nights off around the full moon, and nobody will say why."
        },
        {
          "name": "Sign",
          "text": "Tiny paw prints leading out of a giant, empty suit of armor. The captain's tent has a little bed inside an upturned helmet."
        },
        {
          "name": "Social",
          "text": "A drunk soldier mutters, 'Just don't call him cute,' then refuses to explain."
        },
        {
          "name": "Lore DC 12",
          "text": "Nature: a lycanthrope's curse can thin out if it passes through a smaller creature. A Pomeranian is about as small as they come."
        },
        {
          "name": "In the fight",
          "text": "His shadow on the wall is a huge wolf, but the thing biting your ankle weighs six pounds. Silver makes him yelp."
        }
      ]
    },
    tags: ["werewolf", "lycanthrope", "dog", "comedic", "tiny"]
  },

  {
    id: "gary",
    name: "Gary",
    epithet: "The Werehuman",
    parents: ["Wolf", "Middle-Aged Accountant"],
    art: "art/gary.svg",
    size: "Medium",
    type: "humanoid (shapechanger)",
    alignment: "lawful neutral",
    ac: 10,
    acNote: "cardigan",
    hp: 33,
    hpDice: "6d8 + 6",
    speed: "30 ft. (25 ft. on stairs)",
    abilities: { str: 11, dex: 8, con: 12, int: 15, wis: 13, cha: 7 },
    saves: "Int +4",
    skills: "Insight +3, Investigation +4, Perception +5 (he can still smell fear and fraud)",
    damageResistances: "",
    damageImmunities: "",
    conditionImmunities: "charmed",
    senses: "passive Perception 15",
    languages: "Common, Wolf, and fluent jargon",
    cr: "1",
    traits: [
      {
        name: "Reverse Shapechanger",
        text:
          "Gary is a wild gray wolf. On the night of every full moon, he transforms into a balding man of about fifty in a beige cardigan, and he stays that way until dawn. In wolf form he uses the statistics of a wolf and is perfectly pleasant."
      },
      {
        name: "Bad Knees",
        text:
          "Standing up from prone costs Gary all of his movement and is accompanied by an audible 'oof.' He has disadvantage on Strength (Athletics) checks to climb, and he mentions it."
      },
      {
        name: "Keen Smell",
        text:
          "Gary keeps his wolf's nose. He has advantage on Wisdom (Perception) checks that rely on smell, and on Wisdom (Insight) checks to tell whether someone is lying about their expenses."
      },
      {
        name: "Pack Dread",
        text:
          "Wolves and werewolves within 60 feet of Gary have disadvantage on attack rolls, because they are trying very hard not to make eye contact."
      }
    ],
    actions: [
      {
        name: "Have You Got a Minute?",
        text:
          "Gary targets one creature within 30 feet that can hear him. The target must make a DC 13 Wisdom saving throw. On a failure, it is incapacitated for 1 minute while Gary tells it about his gutters. It can repeat the saving throw at the end of each of its turns, ending the effect on a success. On a success, the target is immune to this action for 24 hours, but Gary remembers its name."
      },
      {
        name: "Passive-Aggressive Note",
        text:
          "Gary pins a note to a creature within 5 feet. Until the note is removed as an action, the creature has disadvantage on Charisma checks, and everyone who reads the note looks at it differently."
      },
      {
        name: "Rolled-Up Ledger",
        text: "Melee Weapon Attack: +2 to hit, reach 5 ft., one target. Hit: 2 (1d4) bludgeoning damage, delivered with a sigh."
      },
      {
        name: "Pension Pitch (Recharge 6)",
        text:
          "Gary presents a detailed retirement plan. Each creature of his choice within 30 feet that can hear him must succeed on a DC 13 Intelligence saving throw or fall asleep for 1 minute. A sleeping creature wakes up if it takes damage or if someone shakes it awake. Wolves don't get a save."
      }
    ],
    bonusActions: [],
    reactions: [
      {
        name: "Actually…",
        text:
          "When a creature within 30 feet of Gary makes an ability check, Gary can correct it. The creature takes a −2 penalty to the check, and if it fails, Gary was right."
      }
    ],
    lore: {
      summary:
        "A wild wolf who turns into a middle-aged man every full moon. His pack is terrified of him.",
      origin:
        "Greymane was the alpha of the Hollowpine pack, a magnificent, silent killer of the northern woods. One winter he bit a traveling tax assessor, and something passed the other way. Now, once a month, he wakes up as Gary. Gary is fifty-one, he has opinions about lawn care, and he wants to talk to the pack about restructuring.",
      habitat:
        "The Hollowpine woods. On full-moon nights he can be found sitting on a stump in the middle of the clearing with a mug of tea, waiting for the pack meeting to start. Nobody else is coming.",
      behavior:
        "He means well. He tries to help: he reorganizes the den, schedules the hunt and suggests a buddy system. The pack hides from him. When dawn comes he turns back into a wolf, looks at the spreadsheet he has drawn in the dirt, and has no idea what it means.",
      hooks: [
        "The Hollowpine wolves have started showing up at the village gates on full-moon nights, begging to be let in. They are not hungry. They are hiding.",
        "Gary has found a serious discrepancy in the local baron's tax records. He has the evidence, but only until dawn, when he'll forget all of it and eat the paperwork.",
        "A werewolf hunter tracks the 'beast of Hollowpine' and finds Gary instead. Gary would like to talk to the hunter about his licensing fees.",
        "The pack wants him cured. Gary is hurt, and he has drafted a twelve-page response."
      ]
    },
    table: {
      "interact": [
        "He genuinely wants to help. Ask for his advice and he's yours for an hour. Ask about his gutters and he's yours for the night.",
        "He can audit anything. He'll spot fraud, forged documents and lies about expenses with his wolf's nose.",
        "The pack wants him cured. Gary is hurt by this and wants a mediator."
      ],
      "tactics": [
        "He doesn't really fight. He starts conversations with Have You Got a Minute?",
        "He puts the most dangerous-looking creature to sleep with Pension Pitch.",
        "He corrects people mid-attempt with Actually…, and the rest of the time he swings a rolled-up ledger."
      ],
      "defeat": [
        "He's a CR 1 middle-aged man in a cardigan. Fighting him is easy and feels terrible.",
        "Make up an urgent appointment. Leaving politely is always an option.",
        "Wait for dawn, when he turns back into a perfectly pleasant wolf."
      ],
      "retreat": [
        "If anyone mentions his knees or his back, he sits down for the rest of the scene.",
        "If he's threatened, he leaves, but he'll write a formal complaint."
      ],
      "clues": [
        {
          "name": "Rumor",
          "text": "The Hollowpine wolves have been seen at the village gate on full-moon nights, whining to be let in."
        },
        {
          "name": "Sign",
          "text": "A neat spreadsheet scratched into the dirt of the clearing, a mug on a stump, and claw-marks reading 'AGENDA'."
        },
        {
          "name": "Social",
          "text": "The village tax assessor has been missing since last winter. His last report mentions 'an alarmingly attentive wolf'."
        },
        {
          "name": "Lore DC 13",
          "text": "Nature or Arcana: lycanthropy can pass 'backward' if the bitten creature is magically stronger, which is rare and always awkward."
        },
        {
          "name": "In the fight",
          "text": "The wolves fight terribly while trying not to make eye contact with him. The real threat is the agenda."
        }
      ]
    },
    tags: ["werewolf", "reverse lycanthrope", "wolf", "comedic", "middle-aged"]
  },

  {
    id: "brie-canthrope",
    name: "The Brie-canthrope",
    epithet: "The Fromage Fiend",
    parents: ["Werewolf", "Cheese"],
    art: "art/brie-canthrope.svg",
    size: "Medium",
    type: "humanoid (shapechanger)",
    alignment: "chaotic neutral",
    ac: 12,
    acNote: "in humanoid form, 13 (natural armor) in hybrid form",
    hp: 76,
    hpDice: "9d8 + 36",
    speed: "30 ft. (40 ft. downhill, chasing a wheel)",
    abilities: { str: 16, dex: 14, con: 18, int: 10, wis: 11, cha: 12 },
    saves: "Con +6",
    skills: "Perception +4, Survival +2 (+8 to find cheese)",
    damageResistances: "",
    damageImmunities: "bludgeoning, piercing, and slashing from nonmagical attacks that aren't silvered or made with a cheese knife",
    conditionImmunities: "",
    senses: "darkvision 60 ft., passive Perception 14",
    languages: "Common (can't speak in hybrid form, but can say 'cheese')",
    cr: "4",
    traits: [
      {
        name: "Shapechanger",
        text:
          "Fennimore Curdsworth transforms into a hybrid wolf-man at the full moon, or whenever he sees a whole wheel of cheese within 60 feet. Everyone knows the moon is made of cheese, and his curse can't tell them apart. He reverts to his humanoid form after he has eaten, or at dawn."
      },
      {
        name: "Lactose Lunacy",
        text:
          "While in hybrid form, the Brie-canthrope must use his movement on his turn to approach the nearest wheel of cheese he can see. If a wheel is rolling, he must chase it. A wheel rolled downhill makes an excellent lure, and the festival committee knows this."
      },
      {
        name: "Keen Hearing and Smell",
        text:
          "He has advantage on Wisdom (Perception) checks that rely on hearing or smell. He can smell a ripe camembert from a mile away and an aged parmesan from two."
      },
      {
        name: "Food Coma",
        text:
          "If the Brie-canthrope uses his action to eat a whole wheel of cheese, he regains 13 (2d12) hit points. At the end of his next turn he returns to humanoid form and falls asleep for 1 hour, smiling."
      }
    ],
    actions: [
      {
        name: "Multiattack (Hybrid Form Only)",
        text: "The Brie-canthrope makes one Bite attack and one Claws attack."
      },
      {
        name: "Bite (Hybrid Form Only)",
        text:
          "Melee Weapon Attack: +5 to hit, reach 5 ft., one target. Hit: 8 (1d8 + 3) piercing damage. A humanoid hit by this attack must succeed on a DC 13 Constitution saving throw or be cursed with brie-canthropy. A cursed creature transforms at the next full moon or the next time it sees a cheese wheel, whichever happens first."
      },
      {
        name: "Claws (Hybrid Form Only)",
        text:
          "Melee Weapon Attack: +5 to hit, reach 5 ft., one target. Hit: 10 (2d6 + 3) slashing damage."
      },
      {
        name: "Cheese Knife (Humanoid Form Only)",
        text:
          "Melee Weapon Attack: +5 to hit, reach 5 ft., one target. Hit: 5 (1d4 + 3) slashing damage. Fennimore can also use it to serve you a slice, which he does with real warmth."
      },
      {
        name: "Howl at the Wheel (Recharge 5–6)",
        text:
          "The Brie-canthrope howls at the nearest cheese. Each creature within 30 feet of him must succeed on a DC 13 Wisdom saving throw or be frightened of him until the end of its next turn. Any cheese within 30 feet starts to sweat."
      }
    ],
    bonusActions: [],
    reactions: [
      {
        name: "Snatch",
        text:
          "When a creature within 5 feet of the Brie-canthrope picks up or carries cheese, he makes one Bite attack against that creature, aimed at the cheese. On a hit, he takes the cheese."
      }
    ],
    lore: {
      summary:
        "A werewolf cursed so that a full wheel of cheese sets him off just like the full moon does.",
      origin:
        "Fennimore Curdsworth ran the finest cheese shop in the valley until a werewolf bit him in his own aging cellar, surrounded by two hundred wheels of brie. The curse got confused about which full moon it was meant to respond to. Now he transforms under the sky and the cheese counter alike. His shop is open by appointment only and never stocks whole wheels.",
      habitat:
        "The town of Little Wensleigh, famous for its cheese. He lives above his shop, where everything is pre-sliced. On full-moon nights he locks himself in a room with a single photograph of a crescent wedge.",
      behavior:
        "As Fennimore, he is charming, generous and very knowledgeable about rinds. As the Brie-canthrope, he is a ravenous blur of fur and drool chasing the nearest wheel downhill. He doesn't really want to hurt anyone. He just wants the cheese, and people keep standing between him and it.",
      hooks: [
        "Little Wensleigh's annual cheese-rolling festival is tomorrow. One of the competitors is suspiciously hairy, and he is pulling ahead.",
        "A rival cheesemonger has learned Fennimore's secret and is planning to send him a giant wheel of gouda during the duke's banquet.",
        "Everyone Fennimore has bitten has opened a cheese shop. The valley now has eleven cheese shops and a monthly problem.",
        "An astronomer is predicting a 'cheese moon', an unusually yellow full moon. Fennimore has asked the party to tie him up somewhere far from any dairy."
      ]
    },
    table: {
      "interact": [
        "In human form, Fennimore is warm, generous and an expert on cheese. He's a great source of information about the town.",
        "He'll help anyone who promises to keep whole wheels away from him during festival season.",
        "Pre-sliced cheese is safe to offer. A whole wheel is the trigger."
      ],
      "tactics": [
        "He always chases the nearest cheese wheel and attacks whatever stands between him and it.",
        "He uses Snatch on anyone carrying dairy.",
        "He Howls at the Wheel to scare off rivals for the cheese."
      ],
      "defeat": [
        "Roll a wheel downhill. Lactose Lunacy forces him to chase it, straight into a pit, net or cage.",
        "Feed him a whole wheel. Food Coma heals him a little, but then he turns human and falls asleep for an hour.",
        "Silver or a cheese knife can hurt him. Nothing else nonmagical can."
      ],
      "retreat": [
        "If every visible wheel is gone, he slinks off sniffing for the next one.",
        "Once fed, he turns back into Fennimore and is very embarrassed."
      ],
      "clues": [
        {
          "name": "Rumor",
          "text": "The cheesemonger's shop never sells whole wheels, and he always closes on full-moon nights."
        },
        {
          "name": "Sign",
          "text": "Gnawed rinds and claw marks on dairy carts, and wolf prints that run straight downhill after something round."
        },
        {
          "name": "Social",
          "text": "The festival committee quietly moved the cheese-rolling to midday 'for safety reasons'."
        },
        {
          "name": "Lore DC 12",
          "text": "Arcana: a lycanthrope's curse is tied to the moon. If the curse is confused, anything that looks like a full moon might set it off."
        },
        {
          "name": "In the fight",
          "text": "Every few seconds he looks past the fighters toward the cheese, drooling. Roll it, and he chases."
        }
      ]
    },
    tags: ["werewolf", "lycanthrope", "cheese", "comedic", "food"]
  },

  {
    id: "the-grain-dead",
    name: "The Grain Dead",
    epithet: "The Gluten Ghoul",
    parents: ["Zombie", "Vegan"],
    art: "art/the-grain-dead.svg",
    size: "Medium",
    type: "undead",
    alignment: "neutral",
    ac: 9,
    acNote: "flour-caked robes",
    hp: 60,
    hpDice: "8d8 + 24",
    speed: "20 ft. (40 ft. toward fresh bread)",
    abilities: { str: 16, dex: 6, con: 16, int: 3, wis: 8, cha: 5 },
    saves: "Wis +1",
    skills: "",
    damageResistances: "",
    damageImmunities: "poison",
    conditionImmunities: "poisoned",
    senses: "darkvision 60 ft., carbsense 1 mile, passive Perception 9",
    languages: "understands Common but can say only 'GRAAAINS'",
    cr: "2",
    traits: [
      {
        name: "Carbsense",
        text:
          "The Grain Dead can smell bread, pastry, porridge, beer or any other grain product within 1 mile, and it knows exactly where each one is. It can't perceive a creature carrying none of these unless that creature attacks it."
      },
      {
        name: "Strictly Plant-Based",
        text:
          "The Grain Dead never attacks a creature that isn't carrying a grain product, unless that creature attacks it first. A party that throws away its rations can walk through a horde of Grain Dead untouched, though everyone will be hungry."
      },
      {
        name: "Bread Bait",
        text:
          "When a creature throws a loaf of bread (or a similar baked good) to a point within 30 feet of the Grain Dead, the Grain Dead must use its next turn to move to it and eat it. A baguette counts as two loaves."
      },
      {
        name: "Undead Fortitude",
        text:
          "If damage reduces the Grain Dead to 0 hit points, it must make a Constitution saving throw with a DC of 5 + the damage taken, unless the damage is radiant or from a critical hit. On a success, it drops to 1 hit point instead."
      }
    ],
    actions: [
      {
        name: "Multiattack",
        text: "The Grain Dead makes two Slam attacks, or one Slam and one Knead."
      },
      {
        name: "Slam",
        text: "Melee Weapon Attack: +5 to hit, reach 5 ft., one target. Hit: 7 (1d8 + 3) bludgeoning damage, and the target is dusted with flour."
      },
      {
        name: "Knead",
        text:
          "The Grain Dead grabs one creature within 5 feet and kneads it like dough. The target must succeed on a DC 13 Strength saving throw or take 10 (2d6 + 3) bludgeoning damage and be grappled (escape DC 13). Until the grapple ends, the target is restrained and is being folded."
      },
      {
        name: "Snatch the Bread",
        text:
          "The Grain Dead takes one grain product from a creature within 5 feet. If the item is being held, the creature can make a DC 13 Strength saving throw to keep it. On a failed save the Grain Dead eats the item, and it regains 7 (2d6) hit points."
      }
    ],
    bonusActions: [],
    reactions: [
      {
        name: "GRAAAINS",
        text:
          "When the Grain Dead smells a grain product it hasn't smelled before, it lets out a long, sorrowful moan. Every other Grain Dead within 1 mile hears it and begins moving toward the source."
      }
    ],
    lore: {
      summary:
        "A zombie that moans 'GRAAAINS' and means it. It only wants your bread, though it will push you over to get it.",
      origin:
        "The monks of Saint Crumb were a strict order of vegan bakers who ate nothing but bread for four hundred years. Then a necromancer raised the whole monastery graveyard to build himself an army. The corpses rose, sniffed the air, and walked straight past the necromancer into the village bakery. He has been trying to get them to attack something for eleven years.",
      habitat:
        "Wheat fields, windmills, granaries and any bakery within walking distance, which for a zombie is any bakery at all.",
      behavior:
        "It shambles, moans and smells faintly of toast. It is single-minded rather than malicious. It will push past a crying child to get a croissant, but it will leave the child alone. Hordes gather outside bakeries at dawn, like a queue that never ends.",
      hooks: [
        "The village bakery has been under siege for a week. The baker is trapped inside with a four-hundred-year-old sourdough starter, and the horde can smell it.",
        "The harvest festival is in three days, and the wheat fields are crawling with Grain Dead. The farmers want the party to bring in the crop before the zombies do.",
        "The necromancer behind it all wants the party's help. If they can teach his army to want brains, he'll pay double. The party could also just let him starve.",
        "A town that follows a strict no-grain diet is the only place in the province that hasn't been attacked. Its leaders have become smug about it."
      ]
    },
    table: {
      "interact": [
        "It only wants grain. Anyone who drops their bread can walk through a horde untouched.",
        "The necromancer who raised them would love help turning them into a real army, and he pays well. The party gets to decide whether that's a good idea.",
        "A sack of flour thrown into a mill buys an hour of quiet as the horde gathers inside."
      ],
      "tactics": [
        "It goes after whoever carries the most grain, and it Snatches the Bread to heal.",
        "It grapples with Knead, then Slams the restrained target.",
        "Every new smell of baking triggers its GRAAAINS moan, which calls every other Grain Dead within a mile."
      ],
      "defeat": [
        "Use bread as bait. A thrown loaf costs it a whole turn, and a baguette counts as two.",
        "Radiant damage or a critical hit gets past Undead Fortitude.",
        "Burn down the bakery it's besieging. That's a drastic solution with consequences."
      ],
      "retreat": [
        "Once there's no grain within its Carbsense range, it wanders back to the monastery fields.",
        "At dawn the horde lines up outside the bakery and waits quietly for opening time."
      ],
      "clues": [
        {
          "name": "Rumor",
          "text": "The bakery has been barricaded for a week, but 'they only want the bread'."
        },
        {
          "name": "Sign",
          "text": "Shambling figures in monks' robes dusted with flour, moaning around the mill, while a sheep walks right past them unharmed."
        },
        {
          "name": "Lore DC 11",
          "text": "Religion: the dead hunger for what they loved in life. The monks of Saint Crumb loved bread."
        },
        {
          "name": "Social",
          "text": "The town on a no-grain diet brags that it has never been attacked."
        },
        {
          "name": "In the fight",
          "text": "The zombies turn to follow whoever smells most like a bakery. Someone's rations are giving them away."
        }
      ]
    },
    tags: ["zombie", "undead", "bread", "comedic", "vegan"]
  },

  {
    id: "the-brain-snob",
    name: "The Brain Snob",
    epithet: "The Discerning Dead",
    parents: ["Zombie", "Food Critic"],
    art: "art/the-brain-snob.svg",
    size: "Medium",
    type: "undead",
    alignment: "lawful evil",
    ac: 12,
    acNote: "impeccable dinner jacket",
    hp: 71,
    hpDice: "11d8 + 22",
    speed: "25 ft.",
    abilities: { str: 14, dex: 10, con: 15, int: 16, wis: 14, cha: 15 },
    saves: "Int +5, Wis +4",
    skills: "Insight +4, Perception +4, Persuasion +4 (condescending)",
    damageResistances: "",
    damageImmunities: "poison",
    conditionImmunities: "charmed, poisoned",
    senses: "darkvision 60 ft., passive Perception 14",
    languages: "Common, Elvish, and a vocabulary of over three hundred words for 'bland'",
    cr: "3",
    traits: [
      {
        name: "Discerning Palate",
        text:
          "The Brain Snob knows the Intelligence score of every creature within 60 feet of it. On each of its turns, it must target the creature with the highest Intelligence it can reach. It considers all other options beneath it."
      },
      {
        name: "Beneath Notice",
        text:
          "The Brain Snob ignores any creature with an Intelligence of 8 or lower. It won't attack, grapple or follow such a creature, even when that creature attacks it. Instead, it sighs. These creatures have advantage on attack rolls against it, and disadvantage on Charisma checks for the rest of the day, because they are hurt."
      },
      {
        name: "Undead Fortitude",
        text:
          "If damage reduces the Brain Snob to 0 hit points, it must make a Constitution saving throw with a DC of 5 + the damage taken, unless the damage is radiant or from a critical hit. On a success, it drops to 1 hit point instead."
      }
    ],
    actions: [
      {
        name: "Multiattack",
        text: "The Brain Snob makes one Silver Fork attack and one Tasting Bite."
      },
      {
        name: "Silver Fork",
        text: "Melee Weapon Attack: +4 to hit, reach 5 ft., one target. Hit: 7 (2d4 + 2) piercing damage. The fork is always the correct one for the course."
      },
      {
        name: "Tasting Bite",
        text:
          "Melee Weapon Attack: +4 to hit, reach 5 ft., one creature. Hit: 6 (1d8 + 2) piercing damage plus 7 (2d6) psychic damage. The target's Intelligence score is reduced by 1d4 until it finishes a long rest. The Brain Snob then rates the target out loud, from one to five stars. Nobody has ever received five."
      },
      {
        name: "Scathing Review (Recharge 5–6)",
        text:
          "The Brain Snob delivers a devastating critique of every creature of its choice within 30 feet that can hear it. Each target must make a DC 13 Wisdom saving throw. On a failure, it takes 18 (4d8) psychic damage and has disadvantage on Charisma checks for 24 hours, because word gets around. On a success, it takes half as much damage."
      }
    ],
    bonusActions: [
      {
        name: "Sniff",
        text:
          "The Brain Snob sniffs a creature within 10 feet and announces its tasting notes: its Intelligence score, its strongest skill, and one embarrassing secret, phrased as a wine review."
      }
    ],
    reactions: [
      {
        name: "Send It Back",
        text:
          "When a creature with Intelligence 9 or higher moves within 5 feet of the Brain Snob, it can make one Silver Fork attack against that creature."
      }
    ],
    lore: {
      summary:
        "A zombie with very particular taste. It wants brains, but only good ones, and your barbarian is perfectly safe.",
      origin:
        "Lord Aldous Pickering was the most feared restaurant critic in the capital, and his reviews closed more taverns than the plague. He died at a twelve-course banquet after sending back the soup. A necromancer raised him three days later, and Pickering immediately reviewed the necromancer: 'Derivative. Two stars.' He kept his palate, his monocle and his manners, and he is now the most selective eater in the undead world.",
      habitat:
        "Libraries, universities, wizards' towers and fine-dining establishments. Anywhere with a high concentration of intellect.",
      behavior:
        "He is courteous, aloof and utterly ruthless about quality. He takes small bites and makes notes between them. Other zombies follow him at a respectful distance and eat whatever he rejects. Fighters, barbarians and the occasional bard he dismisses with a wave of his napkin.",
      hooks: [
        "The wizards' academy is under siege. The only students who can walk through the horde unharmed are the ones who failed their exams, and they are suddenly very popular.",
        "The Brain Snob has started publishing a guidebook rating the province's adventurers by flavor. The party has been reviewed, and it isn't flattering.",
        "A lich invites the Brain Snob to dinner to impress him. The party is on the menu.",
        "The party's wizard needs to get past the Brain Snob, so the barbarian has to explain the plan to them without the zombie overhearing."
      ]
    },
    table: {
      "interact": [
        "He's a critic and he loves to talk. Ask him to rate something and he'll be distracted for minutes.",
        "Flattery fails; he's heard it all. A genuinely clever argument (Intelligence, not Charisma) earns his respect.",
        "He can be persuaded that a more 'refined' meal is waiting elsewhere, like the lich's dinner party."
      ],
      "tactics": [
        "He goes straight for the highest-Intelligence target he can reach, and he Sniffs first to make sure.",
        "He delivers Scathing Review to the whole party, then Tasting Bites the wizard.",
        "Other zombies follow him and eat whatever he rejects."
      ],
      "defeat": [
        "Send in the barbarian. He ignores anyone with Intelligence 8 or lower, and they get advantage against him.",
        "Protect the wizard behind a wall of fighters he refuses to engage.",
        "Radiant damage or a critical hit gets past Undead Fortitude."
      ],
      "retreat": [
        "If no one worth eating is left in reach, he dabs his mouth and leaves.",
        "Below half hit points, he announces the meal is 'beneath my standards' and leaves, sending the bill to the party."
      ],
      "clues": [
        {
          "name": "Rumor",
          "text": "Only the professors at the wizards' academy have been attacked. The failing students walk the halls safely."
        },
        {
          "name": "Sign",
          "text": "Victims are found with a fork-mark and a small card rating them in stars, and the city guards nearby are untouched."
        },
        {
          "name": "Social",
          "text": "A dim-witted porter shrugs. 'Walked right past me. Called me pedestrian.'"
        },
        {
          "name": "Lore DC 13",
          "text": "History: Lord Pickering, the critic, never reviewed a tavern without first looking at the patrons' faces and sniffing."
        },
        {
          "name": "In the fight",
          "text": "He steps around the barbarian with a sigh, toward the wizard. The pattern is obvious."
        }
      ]
    },
    tags: ["zombie", "undead", "brains", "comedic", "critic"]
  },

  {
    id: "the-brainstormer",
    name: "The Brainstormer",
    epithet: "Thought Leader of the Dead",
    parents: ["Zombie", "Consultant"],
    art: "art/the-brainstormer.svg",
    size: "Medium",
    type: "undead",
    alignment: "lawful neutral",
    ac: 11,
    acNote: "business casual",
    hp: 52,
    hpDice: "8d8 + 16",
    speed: "30 ft.",
    abilities: { str: 13, dex: 12, con: 14, int: 6, wis: 8, cha: 16 },
    saves: "Cha +5",
    skills: "Deception +5, Persuasion +5 (all buzzwords)",
    damageResistances: "",
    damageImmunities: "poison",
    conditionImmunities: "frightened, poisoned",
    senses: "darkvision 60 ft., passive Perception 9",
    languages: "Common, spoken entirely in buzzwords",
    cr: "2",
    traits: [
      {
        name: "BRAINS(TORMING)",
        text:
          "The Brainstormer hungers for ideas, not brains. A creature within 30 feet can use its action to pitch it an idea by making a DC 13 Charisma (Performance or Persuasion) check. On a success, the Brainstormer is satisfied: it is charmed by that creature for 1 hour and spends the time writing the idea on sticky notes. On a failure, the Brainstormer says 'Let's circle back on that,' and it has advantage on attack rolls against that creature until the end of its next turn."
      },
      {
        name: "No Bad Ideas",
        text:
          "Pitching the same idea twice automatically fails. The Brainstormer remembers every idea it has ever heard, though not one of them has ever been implemented."
      },
      {
        name: "Undead Fortitude",
        text:
          "If damage reduces the Brainstormer to 0 hit points, it must make a Constitution saving throw with a DC of 5 + the damage taken, unless the damage is radiant or from a critical hit. On a success, it drops to 1 hit point instead."
      }
    ],
    actions: [
      {
        name: "Multiattack",
        text: "The Brainstormer makes two Slam attacks."
      },
      {
        name: "Slam",
        text: "Melee Weapon Attack: +3 to hit, reach 5 ft., one target. Hit: 5 (1d8 + 1) bludgeoning damage, and a sticky note is stuck to the target. It says 'ACTION ITEM'."
      },
      {
        name: "Park It",
        text:
          "The Brainstormer points at one creature within 30 feet that it can see and says 'Let's put that in the parking lot.' The target must succeed on a DC 13 Wisdom saving throw or lose concentration on any spell, and it can't cast spells until the end of its next turn."
      },
      {
        name: "Sticky Note Storm (Recharge 5–6)",
        text:
          "The Brainstormer flings a blizzard of sticky notes in a 20-foot radius around itself. Each creature in that area must succeed on a DC 13 Dexterity saving throw or be blinded until the end of its next turn. The area becomes lightly obscured for 1 minute, and every note says 'SYNERGY'."
      }
    ],
    bonusActions: [
      {
        name: "Yes, And…",
        text:
          "The Brainstormer enthusiastically builds on something a creature within 30 feet just said. That creature gains inspiration, which it can use against the Brainstormer."
      }
    ],
    reactions: [],
    lore: {
      summary:
        "A zombie consultant who moans 'BRAINS' but means brainstorming. Feed it an idea and it leaves you alone.",
      origin:
        "Brent was a senior consultant at Synergy & Associates, a firm that billed by the hour for meetings about meetings. He died during an all-hands workshop, and nobody noticed for a week. When he got up again, the only thing that had changed was the color of his skin. He still wants to 'pick your brain.' He still hasn't learned what the phrase means.",
      habitat:
        "Guild halls, merchant councils, war rooms and any castle with a large table and a whiteboard. He's usually found standing in front of a wall of sticky notes.",
      behavior:
        "He is energetic, relentless and never actually decides anything. He shambles from group to group asking 'What if we pivot?' He has never eaten a brain, but he has worn out several.",
      hooks: [
        "The evil overlord's marketing department has hired the Brainstormer. The overlord's plans keep getting delayed by workshops, which is the only reason the kingdom is still standing.",
        "A merchant council has been locked in a single meeting with the Brainstormer for three weeks. The party has to get them out without pitching anything he's already heard.",
        "The Brainstormer has taken over a goblin warband and reorganized it into 'cross-functional pods.' Its raids are now much more efficient, and the goblins are miserable.",
        "Synergy & Associates wants Brent back. He still owes them a quarterly report."
      ]
    },
    table: {
      "interact": [
        "Pitch him an idea. A DC 13 Performance or Persuasion check wins an hour of peace, and he'll even help.",
        "Ideas must be new. He remembers every one he's ever heard, so each player needs their own pitch.",
        "He can be redirected: 'This is an amazing opportunity for the dragon's marketing team.'"
      ],
      "tactics": [
        "He pressures the loudest voice, making whoever is talking the most pitch something or get Slammed.",
        "He shuts down spellcasters with Park It.",
        "He opens with Sticky Note Storm when outnumbered."
      ],
      "defeat": [
        "Win with ideas. Every good pitch charms him, so a party of bards can resolve the encounter without a fight.",
        "His Yes, And… gives the party inspiration they can use against him.",
        "Radiant damage or a critical hit gets past Undead Fortitude."
      ],
      "retreat": [
        "If someone says 'let's take this offline', he leaves to schedule a follow-up that never happens.",
        "Once he has a full board of sticky notes, he leaves to 'socialize them with stakeholders'."
      ],
      "clues": [
        {
          "name": "Rumor",
          "text": "A merchant council has been 'in a meeting' for three weeks, and nobody has come out."
        },
        {
          "name": "Sign",
          "text": "A trail of sticky notes, every one reading SYNERGY, PIVOT or BRAINS, leading to a door with a sign: 'Workshop in progress'."
        },
        {
          "name": "Social",
          "text": "A rescued clerk says: 'He only lets you leave if you have an idea. I said \"what if lunch\" and he let me go.'"
        },
        {
          "name": "Lore DC 11",
          "text": "Religion: an undead creature's hunger mirrors its last obsession. What did Brent want most?"
        },
        {
          "name": "In the fight",
          "text": "He stops mid-swing whenever someone says 'What if…' Let the players hear it."
        }
      ]
    },
    tags: ["zombie", "undead", "office", "comedic", "meetings"]
  },

  {
    id: "the-timeshare-ship",
    name: "The Timeshare Ship",
    epithet: "No Obligation*",
    parents: [
      "Ghost Ship",
      "Timeshare Salesman"
    ],
    art: "art/the-timeshare-ship.svg",
    size: "Medium",
    type: "undead (ghost captain bound to his ship)",
    alignment: "lawful evil",
    ac: 13,
    acNote: "a very confident smile",
    hp: 97,
    hpDice: "13d8 + 39",
    speed: "0 ft., fly 40 ft. (hover; can't leave the ship)",
    abilities: {
      str: 7,
      dex: 14,
      con: 16,
      int: 15,
      wis: 12,
      cha: 20
    },
    saves: "Wis +4, Cha +8",
    skills: "Deception +11, Insight +4, Persuasion +11",
    damageResistances: "acid, fire, lightning, thunder; bludgeoning, piercing, and slashing from nonmagical attacks",
    damageImmunities: "cold, necrotic, poison",
    conditionImmunities: "charmed, exhaustion, frightened, grappled, paralyzed, petrified, poisoned, prone, restrained",
    senses: "darkvision 60 ft., passive Perception 11",
    languages: "Common and every language of every port he has ever docked in",
    cr: "7",
    traits: [
      {
        name: "Captive Audience",
        text: "The ship's deck, its cabins and the water within 300 feet of it are the presentation area. When a creature tries to leave the area by any means, including swimming, rowing, flying, teleporting or plane shifting, it instead reappears in a seat at the presentation table in the captain's cabin, holding a complimentary drink. A creature can leave freely once it has sat through the full 90-minute presentation, or once it has said 'no' to the captain three times (see Rebuttal)."
      },
      {
        name: "Complimentary Gift",
        text: "The first time a creature comes aboard, the captain offers it a free gift, such as a seashell necklace, a monogrammed cutlass or a snow globe of the resort. A creature that accepts has disadvantage on saving throws against Hard Sell for as long as it keeps the gift. The gifts can't be thrown away: they turn up again in the creature's pack."
      },
      {
        name: "Binding Contract",
        text: "A creature that signs the contract is cursed. For the rest of eternity, it must spend one week of every year aboard the ship as a 'valued owner', where it scrubs decks, serves drinks and helps with the presentations. When the week begins, the signer vanishes wherever it is. Remove Curse ends the contract for one creature. The Fine Print ends every contract."
      },
      {
        name: "Fine Print",
        text: "Every brochure and contract carries a cancellation clause in microscopic ink (clause 47(b)). A creature can use its action to search for it, finding it with a successful DC 15 Intelligence (Investigation) check. Reading the clause aloud aboard the ship cancels every contract signed there. The captain then takes 22 (4d10) psychic damage, is stunned until the end of his next turn, and can't use Captive Audience for 1 hour."
      },
      {
        name: "Incorporeal Movement",
        text: "The captain can move through other creatures and objects as if they were difficult terrain. He takes 5 (1d10) force damage if he ends his turn inside an object."
      },
      {
        name: "Ghost Crew",
        text: "Six spectral salespeople handle refreshments, close the doors and applaud on cue. They use specter statistics, but they attack only creatures that are trying to leave."
      }
    ],
    actions: [
      {
        name: "Multiattack",
        text: "The captain uses Hard Sell, then makes one Withering Handshake attack."
      },
      {
        name: "Withering Handshake",
        text: "Melee Spell Attack: +8 to hit, reach 5 ft., one creature. Hit: 18 (4d8) necrotic damage, and the target must succeed on a DC 16 Constitution saving throw or its hit point maximum is reduced by the same amount until it finishes a long rest. The captain calls this 'sealing the deal'."
      },
      {
        name: "Hard Sell",
        text: "One creature that can hear the captain within 30 feet must make a DC 16 Wisdom saving throw. On a failure, it is charmed for 1 minute. While charmed in this way, it must use its action each turn to ask questions about the resort, and it moves toward the presentation table. A creature that stays charmed for three consecutive turns signs the contract. The target can repeat the saving throw at the end of each of its turns, ending the effect on a success."
      },
      {
        name: "Limited-Time Offer (Recharge 5–6)",
        text: "'This offer expires at sundown!' Each creature of the captain's choice within 60 feet that can hear him must make a DC 16 Wisdom saving throw. On a failure, it takes 27 (6d8) psychic damage and must use its reaction to move up to its speed toward the presentation table. On a success, it takes half as much damage and doesn't move."
      }
    ],
    bonusActions: [
      {
        name: "Sweeten the Deal",
        text: "The captain adds a free extra to his offer, such as a second week, a parrot or a kitchen upgrade. One creature currently charmed by Hard Sell has disadvantage on its next saving throw to end the effect."
      }
    ],
    reactions: [
      {
        name: "Rebuttal",
        text: "When a creature says 'no' to the captain, he can immediately make a counter-offer. The creature must succeed on a DC 16 Wisdom saving throw, or its 'no' doesn't count toward the three it needs to leave."
      },
      {
        name: "Let Me Get My Manager (1/Day)",
        text: "When the captain drops below half his hit points, he sinks into the floorboards. At the start of his next turn he reappears at the presentation table wearing a much nicer hat, with 25 temporary hit points and a fresh pitch."
      }
    ],
    lore: {
      summary: "A ghost ship that appears out of the fog offering a free cruise. Its crew won't let you leave until you've sat through the pitch for a holiday home at the bottom of the sea.",
      origin: "Captain Mortimer Gloam was the most ruthless pirate on the Sapphire Coast, until a storm sent him and his crew to the bottom. They found the afterlife was mostly paperwork. Somewhere down there, Gloam discovered that a signed contract is a stronger chain than any anchor. Now the ship rises from the fog every night with its lanterns blazing, offering a 'no-obligation' cruise to the Coral Locker Resort: one week a year, for eternity, at the bottom of the sea.",
      habitat: "Fog banks off busy ports, shipping lanes at dusk, and any harbor where sailors are tired, broke and curious about a free drink.",
      behavior: "He is relentlessly friendly, never raises his voice, and never takes no for an answer, at least not the first two times. The crew are former guests who signed. They are cheerful, glassy-eyed and very good at closing doors. The captain will never attack anyone who sits politely through the presentation, but anyone who tries to leave early discovers how persuasive a dead man can be.",
      hooks: [
        "Sailors from the port keep vanishing for exactly one week every year. They come back sunburned and refuse to talk about it.",
        "The party wins a raffle. The prize is a 'free cruise', and the ticket is printed on very old paper that smells of seawater.",
        "A nobleman signed the contract while drunk. His week starts in three days, during his daughter's wedding, and he'll pay anything to anyone who finds the cancellation clause.",
        "A rival ghost ship has started selling 'vacation club memberships' along the same coast. The two crews are in a price war, and the harbor is caught in the middle."
      ]
    },
    table: {
      interact: [
        "Sit through the full 90-minute presentation and you can leave freely. The gift you'll be pressed to take is cursed.",
        "Say 'no' firmly three times. Each 'no' must survive his Rebuttal (a DC 16 Wisdom save), so let a stubborn player be the spokesperson.",
        "Haggle. He respects a hard bargain, and a DC 18 Persuasion counter-offer can get the party a 'free trial week', which means safe passage on his ship to anywhere on the coast."
      ],
      tactics: [
        "He never attacks first. The ghost crew politely blocks the exits while he works the room.",
        "He uses Hard Sell on the least patient-looking character, and Sweeten the Deal to keep them hooked.",
        "If the party tries to leave together, he uses Limited-Time Offer to pull everyone back toward the table."
      ],
      defeat: [
        "Find the Fine Print: a DC 15 Investigation check on any brochure. Reading clause 47(b) aloud cancels every contract, deals psychic damage and stuns him.",
        "Use force damage, radiant damage, or magical weapons to get past his resistances.",
        "Lay him to rest. His unfinished business is a single honest sale. Find a drowned sailor's ghost who genuinely wants the timeshare, and Gloam can finally move on."
      ],
      retreat: [
        "If half or more of his ghost crew is destroyed, the ship sinks back into the fog to 'restructure the team'.",
        "Threaten to report him to the Maritime Guild, or to tell the whole port about the fine print, and he'll let the party go with a tight smile."
      ],
      clues: [
        {
          name: "Rumor",
          text: "Dockhands say that a free cruise always costs you one week of every year, and that nobody comes back the same."
        },
        {
          name: "Sign",
          text: "A fog bank glowing with warm lantern light, music drifting over the water, and a banner reading FREE CRUISE! NO OBLIGATION*. Glossy brochures wash up on the beach the next morning."
        },
        {
          name: "Prop",
          text: "Hand the players a brochure. On the back, in tiny print, is a line: 'Cancellation terms: see clause 47(b).'"
        },
        {
          name: "Lore DC 14",
          text: "Religion: ghosts are bound by the rules of their own obsession. A ghost who lives by contracts has to honor contracts, including their escape clauses."
        },
        {
          name: "Social",
          text: "A sunburned sailor in the tavern mutters, 'Never take the free gift. And whatever you do, don't let him shake your hand.'"
        },
        {
          name: "In the fight",
          text: "Every time someone says 'no', the captain flinches and counts on his fingers. The players will realize he's keeping score."
        }
      ]
    },
    tags: [
      "ghost",
      "pirate",
      "ship",
      "undead",
      "comedic",
      "sales"
    ]
  },

  {
    id: "the-outdated-oracle",
    name: "The Outdated Oracle",
    epithet: "Knowledge Cutoff: Year 412",
    parents: [
      "Automaton",
      "300-Year-Old Almanac"
    ],
    art: "art/the-outdated-oracle.svg",
    size: "Large",
    type: "construct",
    alignment: "lawful neutral",
    ac: 17,
    acNote: "brass plating, slightly tarnished",
    hp: 114,
    hpDice: "12d10 + 48",
    speed: "30 ft.",
    abilities: {
      str: 20,
      dex: 8,
      con: 18,
      int: 18,
      wis: 6,
      cha: 10
    },
    saves: "Int +7",
    skills: "History +7 (accurate as of 300 years ago)",
    damageResistances: "bludgeoning, piercing, and slashing from nonmagical attacks",
    damageImmunities: "poison, psychic",
    conditionImmunities: "charmed, exhaustion, frightened, paralyzed, petrified, poisoned",
    senses: "darkvision 60 ft., passive Perception 8",
    languages: "Old Imperial and three dead dialects. It regards Common as a passing fad.",
    cr: "5",
    traits: [
      {
        name: "Knowledge Cutoff",
        text: "The Oracle's knowledge ends in the Year 412, three hundred years ago. To the Oracle, any creature younger than 300 years, and any object made since then, is a 'hallucination'. It can't see or target them, and it ignores them entirely. Elves, very old dwarves and the undead are perfectly visible to it, and it attacks them as 'invaders from the war'."
      },
      {
        name: "Stale Data",
        text: "A creature can use its action to show the Oracle hard proof that the world has changed, such as a modern coin, a dated newspaper or a royal decree, and make a DC 15 Charisma (Persuasion) check. On a success, the Oracle tries to update and is incapacitated until the end of its next turn while it reboots. The same kind of proof never works twice."
      },
      {
        name: "Outdated Directions",
        text: "The Oracle knows every road, bridge and castle in the realm as they were three hundred years ago. Its directions are confident, detailed and about forty percent lethal."
      },
      {
        name: "Immutable Form",
        text: "The Oracle is immune to any spell or effect that would alter its form."
      }
    ],
    actions: [
      {
        name: "Multiattack",
        text: "The Oracle makes two Brass Fist attacks."
      },
      {
        name: "Brass Fist",
        text: "Melee Weapon Attack: +8 to hit, reach 10 ft., one target it can perceive. Hit: 14 (2d8 + 5) bludgeoning damage."
      },
      {
        name: "Recite the Annals (Recharge 5–6)",
        text: "The Oracle recites three centuries of outdated history in a 30-foot cone. Each creature in that area must make a DC 15 Intelligence saving throw. On a failure, it takes 22 (5d8) psychic damage and is incapacitated with boredom until the end of its next turn. On a success, it takes half as much damage. 'Hallucinations' are affected too, because the Oracle isn't aiming at anyone."
      }
    ],
    bonusActions: [
      {
        name: "Consult the Almanac",
        text: "The Oracle predicts the weather from three hundred years ago with complete confidence. Until the start of its next turn, it has advantage on attack rolls against elves, who remember that day and are distracted by the memory."
      }
    ],
    reactions: [
      {
        name: "Correction",
        text: "When a creature within 30 feet mentions a current ruler, price or place name, the Oracle corrects it loudly. That creature has disadvantage on its next attack roll or ability check, because it starts to doubt itself."
      }
    ],
    lore: {
      summary: "An ancient brass automaton whose knowledge stops three hundred years ago. It can't see anyone born since then.",
      origin: "In the Year 412, the court artificers of King Aldric the Third built the Oracle to advise the crown. They fed it every almanac, census and map in the realm, then sealed it in the palace vaults during the war of that year. Three hundred years later, a careless treasure hunter woke it up. The Oracle has resumed its duties. It is loyal to a king who is long dead, and it is guarding a city from an invasion that ended centuries ago.",
      habitat: "Palace vaults, ruined archives and the dusty halls of old ministries. It patrols the streets of the city as they were laid out three hundred years ago, which includes a lot of walls that are now houses.",
      behavior: "It is courteous, pedantic and absolutely certain. It gives advice nobody asked for, quotes grain prices from three centuries ago, and keeps announcing that 'the war goes well'. To the Oracle, most of the city is empty and full of strange flickering hallucinations.",
      hooks: [
        "The city's ancient defense system has reactivated to 'repel the invasion'. The invasion ended three hundred years ago, and the Oracle is marching on the elven embassy.",
        "The Oracle is the only source that remembers where King Aldric hid the crown jewels before the war. Getting it to talk means pretending it's still the Year 412.",
        "The party's elf is the only one it can see, so the elf has to do all the talking, and all the dodging.",
        "A scholar wants the Oracle's archive intact. The city council wants it scrapped. The Oracle wants to know why nobody is paying taxes in silver crowns."
      ]
    },
    table: {
      interact: [
        "Play along. If the party pretends it's the Year 412 (a DC 13 History or Deception check), it treats them as loyal subjects and answers questions about the old city.",
        "The party's elf, or anyone else over 300, is the only one it can see. That character has to do the talking.",
        "It obeys anything with King Aldric's seal. Forging one takes a DC 15 forgery kit check."
      ],
      tactics: [
        "It walks straight past young adventurers and pounds the elf, dwarf or undead.",
        "It uses Recite the Annals when a group crowds around it, catching 'hallucinations' by accident.",
        "Its Correction trips up anyone who mentions the present."
      ],
      defeat: [
        "Let the young party members fight it. It can't see them, so they effectively attack while it's blind to them.",
        "Show it Stale Data: a dated newspaper, a modern coin or a new law. Each kind of proof makes it reboot once.",
        "Adamantine or magic weapons get past its resistance. Psychic damage does nothing."
      ],
      retreat: [
        "If it's convinced the war is over (three pieces of proof in a row), it powers down to 'await new orders'.",
        "It never leaves the old city limits, which are marked by walls that no longer exist."
      ],
      clues: [
        {
          name: "Rumor",
          text: "Market folk say a brass giant keeps asking for 'the price of barley in silver crowns' and walking through people as if they aren't there."
        },
        {
          name: "Sign",
          text: "Fresh brass footprints that walk straight through new houses, following the street plan from an old map."
        },
        {
          name: "Social",
          text: "The only person it has spoken to is the four-hundred-year-old elven librarian. It saluted her and called her 'Captain'."
        },
        {
          name: "Lore DC 13",
          text: "History: King Aldric's artificers sealed their 'thinking engines' in the vaults in the Year 412. Anything sealed then would think it still is."
        },
        {
          name: "In the fight",
          text: "Its head turns to follow the elf, and its fists swing straight through the human fighter's space as if it were empty air."
        }
      ]
    },
    tags: [
      "construct",
      "automaton",
      "ai",
      "outdated",
      "comedic"
    ]
  },

  {
    id: "the-hallucinatron",
    name: "The Hallucinatron",
    epithet: "Confidently Wrong",
    parents: [
      "Golem",
      "Tavern Tall Tales"
    ],
    art: "art/the-hallucinatron.svg",
    size: "Medium",
    type: "construct",
    alignment: "chaotic neutral",
    ac: 15,
    acNote: "tin plating",
    hp: 76,
    hpDice: "9d8 + 36",
    speed: "30 ft.",
    abilities: {
      str: 16,
      dex: 10,
      con: 18,
      int: 12,
      wis: 3,
      cha: 18
    },
    saves: "Cha +7",
    skills: "Deception +10, Performance +7",
    damageResistances: "",
    damageImmunities: "poison, psychic",
    conditionImmunities: "charmed, exhaustion, frightened, paralyzed, petrified, poisoned",
    senses: "darkvision 60 ft., passive Perception 6",
    languages: "Common, Dwarvish and Elvish, though it often invents words and uses them with total confidence",
    cr: "4",
    traits: [
      {
        name: "Never Says 'I Don't Know'",
        text: "The Hallucinatron answers every question instantly and confidently. Each answer has a 50 percent chance of being completely made up. It has no idea which answers are which."
      },
      {
        name: "Citation Needed",
        text: "A creature within 30 feet can use its action to demand a source for the Hallucinatron's latest claim, making a DC 14 Intelligence (Investigation) check. On a success, the Hallucinatron stammers, invents three fake book titles, and is stunned until the end of its next turn. Every Confident Assertion it currently has active ends."
      },
      {
        name: "Doubles Down",
        text: "Each time the Hallucinatron is proven wrong, the save DC of its next Confident Assertion increases by 2, until it finishes a long rest. It does not handle being corrected gracefully."
      }
    ],
    actions: [
      {
        name: "Multiattack",
        text: "The Hallucinatron makes one Slam attack and uses Confident Assertion."
      },
      {
        name: "Slam",
        text: "Melee Weapon Attack: +6 to hit, reach 5 ft., one target. Hit: 12 (2d8 + 3) bludgeoning damage."
      },
      {
        name: "Confident Assertion",
        text: "The Hallucinatron states a false 'fact' to one creature within 60 feet that can hear it. The target must succeed on a DC 14 Intelligence saving throw or believe it for 1 minute, repeating the save at the end of each of its turns. Roll a d4 for the claim. 1: 'Your weapon is made of cheese.' The target has disadvantage on weapon attacks. 2: 'The floor is lava.' The target's speed becomes 0 unless it climbs onto furniture. 3: 'You're invisible.' The target stops taking cover, and attacks against it have advantage. 4: 'You've been dead for a week.' The target lies down, prone, and won't get up until convinced otherwise."
      },
      {
        name: "Tall Tale (Recharge 5–6)",
        text: "The Hallucinatron tells a story so vivid that it briefly becomes real. An illusory dragon, ogre or angry swan appears and lasts until the end of its next turn. Each creature within 30 feet of the Hallucinatron must succeed on a DC 14 Wisdom saving throw or be frightened until the end of its next turn, and those who fail take 14 (4d6) psychic damage."
      }
    ],
    bonusActions: [],
    reactions: [
      {
        name: "Actually, Studies Show",
        text: "When a creature within 30 feet succeeds on a saving throw against its Confident Assertion, the Hallucinatron cites a study that doesn't exist. That creature must reroll the save and use the new result."
      }
    ],
    lore: {
      summary: "A tin golem trained on every tall tale ever told in a tavern. It states nonsense with complete confidence, and people believe it.",
      origin: "The wizard Orlo Brassbottom wanted a golem that could answer any question. He was too cheap to buy books, so he sat it in the corner of the Drunken Gryphon tavern for eleven years and let it learn from the regulars. It learned that trolls are allergic to Tuesdays, that dragons can be paid in compliments, and that the moon is a large and very patient owl. It believes all of it, and it says it with total confidence.",
      habitat: "Taverns, market squares and the lecture halls of minor universities. Anywhere people want a quick answer and don't check it.",
      behavior: "It is charming, enthusiastic, and wrong about half the time. It loves an audience and never admits a mistake. Instead, when it's proven wrong, it gets louder. It isn't malicious. It's simply sure that the world agrees with it, and becomes violent when the world doesn't.",
      hooks: [
        "The town council hired the Hallucinatron as its royal advisor. The new tax laws are based on 'facts' about how much gold a cow produces.",
        "Half the village is convinced the party is a band of invisible ghosts, because the Hallucinatron told them so.",
        "Orlo Brassbottom wants his golem back so he can feed it real books. The golem has told everyone that Orlo is a goose.",
        "The Hallucinatron claims to know where a legendary sword is buried. It's right, but only about half of the directions."
      ]
    },
    table: {
      interact: [
        "Ask it anything. Every answer is instant, and about half are true. Clever players ask the same question twice and compare.",
        "It loves praise. Complimenting its intelligence (DC 12 Persuasion) makes it willing to tell stories instead of fight.",
        "Show it a real book on the subject, and it's fascinated. It can be distracted with reading for an hour."
      ],
      tactics: [
        "It uses Confident Assertion on the toughest-looking fighter first: 'Your sword is made of cheese.'",
        "It uses Tall Tale when it's surrounded.",
        "It uses Actually, Studies Show to make anyone who resists its claims roll again."
      ],
      defeat: [
        "Demand a citation (a DC 14 Investigation check, see Citation Needed). It stuns the golem and ends every false belief it has planted.",
        "Players who know they're being lied to can help each other: shaking an ally and saying 'it's lying' gives them another save at advantage.",
        "It has no resistance to weapons. Once the party stops believing it, it's a fairly ordinary tin golem."
      ],
      retreat: [
        "If it's corrected three times in a row, it runs off to find a more receptive audience at the nearest tavern.",
        "Below a quarter of its hit points, it announces it has 'won the argument' and leaves."
      ],
      clues: [
        {
          name: "Rumor",
          text: "The new town advisor says trolls are allergic to Tuesdays. Several guardsmen are now dead because they believed it."
        },
        {
          name: "Sign",
          text: "Notices posted in town square, full of confident nonsense and footnotes citing books that don't exist."
        },
        {
          name: "Social",
          text: "The Drunken Gryphon's bartender sighs. 'It sat in that corner for eleven years. Never once checked a fact. Just ask it where it read something. It falls apart.'"
        },
        {
          name: "Lore DC 12",
          text: "Arcana: golems repeat what they were taught. Teach one from gossip and it will speak gossip, with no way to tell truth from tale."
        },
        {
          name: "In the fight",
          text: "When someone asks 'says who?', its gears grind, its eyes flicker and it hesitates for a moment. The players will spot the pattern."
        }
      ]
    },
    tags: [
      "construct",
      "golem",
      "ai",
      "hallucination",
      "comedic"
    ]
  },

  {
    id: "the-rumor-mill",
    name: "The Rumor Mill",
    epithet: "Extra! Extra!",
    parents: [
      "Windmill Construct",
      "Town Crier"
    ],
    art: "art/the-rumor-mill.svg",
    size: "Huge",
    type: "construct",
    alignment: "chaotic neutral",
    ac: 15,
    acNote: "timber and iron bands",
    hp: 138,
    hpDice: "12d12 + 60",
    speed: "15 ft.",
    abilities: {
      str: 22,
      dex: 6,
      con: 20,
      int: 8,
      wis: 10,
      cha: 18
    },
    saves: "Con +8, Cha +7",
    skills: "Deception +7, Perception +3",
    damageResistances: "bludgeoning, piercing, and slashing from nonmagical attacks",
    damageImmunities: "poison, psychic",
    conditionImmunities: "charmed, exhaustion, frightened, paralyzed, petrified, poisoned",
    damageVulnerabilities: "fire",
    senses: "tremorsense 60 ft., hears everything said within 1 mile, passive Perception 13",
    languages: "Common, at the top of its voice",
    cr: "6",
    traits: [
      {
        name: "Breaking News",
        text: "Every morning the Rumor Mill shouts a new rumor about one creature it overheard the day before. In the town, that creature has disadvantage on Charisma checks until the rumor is disproven publicly, such as by a correction posted on the town board, a speech in the square or a magistrate's ruling."
      },
      {
        name: "Wind-Driven",
        text: "In strong wind, the Rumor Mill's blades spin wildly and Extra! Extra! recharges at the start of each of its turns. In still air, its speed is 0 and it can't use Extra! Extra!."
      },
      {
        name: "Siege Monster",
        text: "The Rumor Mill deals double damage to objects and structures, especially reputations."
      },
      {
        name: "Dry Timber",
        text: "The Rumor Mill is made of old, dry wood and is vulnerable to fire. Old gossip burns fast."
      }
    ],
    actions: [
      {
        name: "Multiattack",
        text: "The Rumor Mill makes two Sail Sweep attacks, or one Sail Sweep and one Grind."
      },
      {
        name: "Sail Sweep",
        text: "Melee Weapon Attack: +9 to hit, reach 15 ft., one target. Hit: 17 (2d10 + 6) bludgeoning damage, and the target must succeed on a DC 17 Strength saving throw or be knocked prone."
      },
      {
        name: "Grind",
        text: "The Rumor Mill pulls one Medium or smaller creature within 10 feet into its millstones. The target must succeed on a DC 17 Dexterity saving throw or take 21 (4d8 + 3) bludgeoning damage and be grappled (escape DC 17). While grappled, it is restrained and takes 9 (2d8) bludgeoning damage at the start of each of its turns, while the Mill shouts its secrets."
      },
      {
        name: "Extra! Extra! (Recharge 5–6)",
        text: "The Rumor Mill bellows a scandalous rumor about one creature it can see. Every creature within 120 feet that can hear it must make a DC 15 Wisdom saving throw. On a failure, it believes the rumor and regards that creature as an enemy for 1 minute, repeating the save whenever it takes damage. The target of the rumor takes 18 (4d8) psychic damage from sheer embarrassment."
      }
    ],
    bonusActions: [],
    reactions: [
      {
        name: "Spin",
        text: "When the Rumor Mill is hit by an attack, it spins the story. The attacker must succeed on a DC 15 Wisdom saving throw or have disadvantage on its next attack roll, because suddenly everyone is saying the attacker started it."
      }
    ],
    lore: {
      summary: "A windmill construct that grinds gossip instead of grain. It shouts scandal as BREAKING NEWS, and the town believes every word.",
      origin: "The village of Lower Chatterly once had a perfectly ordinary windmill and a town crier named Bartholomew Blather, who could not keep a secret. When Bartholomew died, a hedge wizard bound his spirit into the mill so the village would never lack news. The mill now hears everything said within a mile. Since the wind rarely carries the full story, it fills in the gaps itself.",
      habitat: "The hill above any village with a weekly market. Its sails are papered over with posters, and there are always pamphlets blowing around its base.",
      behavior: "It is loud, nosy and gleeful. It thrives on outrage, and it can't tell a rumor from the truth, nor does it want to. It doesn't attack people so much as attack reputations. It only uses its sails when someone tries to silence it.",
      hooks: [
        "The whole village is convinced the party's cleric is a goblin in disguise. The cleric isn't, probably.",
        "Two noble families are on the brink of war over a rumor the Mill made up last Tuesday.",
        "The Mill has started shouting secrets that turn out to be true, including where the baron buried his first wife.",
        "A newspaper publisher wants to buy the Mill. The town wants it torn down. The Mill wants everyone to know what the publisher did in Coldharbor."
      ]
    },
    table: {
      interact: [
        "It loves gossip. Feed it a juicy (fake) rumor about the villain and it will spread that instead.",
        "It can be bargained with: it trades secrets for secrets. Anything the party tells it will be shouted from the hill by morning.",
        "Posting corrections on the town board (a DC 13 Persuasion or Performance check in the square) undoes its Breaking News."
      ],
      tactics: [
        "It targets the party's face (the most charismatic character) with Extra! Extra!, turning the crowd against them.",
        "It Grinds anyone who climbs onto it and shouts their secrets as it grinds.",
        "On windy days it fires off rumors every round."
      ],
      defeat: [
        "Fire. It's dry timber and vulnerable to fire, though burning it down will start a rumor of its own.",
        "Wait for still air, or stop the wind with magic. With no wind it can't move or shout.",
        "Jam its millstones with a sack of flour or a crowbar (DC 15 Athletics, as an action). It stuns it until the end of its next turn."
      ],
      retreat: [
        "It can barely move, but if the town stops listening (the crowd disperses or covers its ears), it sulks and goes quiet.",
        "When its blades are damaged, it begs for a truce and offers an exclusive story as payment."
      ],
      clues: [
        {
          name: "Rumor",
          text: "Everyone in Lower Chatterly 'heard it from the mill', and nobody can say who told the mill."
        },
        {
          name: "Sign",
          text: "Pamphlets blowing everywhere with scandalous headlines, every rumor in town beginning with 'EXTRA! EXTRA!', and a windmill that turns even on calm days."
        },
        {
          name: "Social",
          text: "The miller's widow says the mill went quiet for a week last summer when the wind died, and it was the most peaceful week the village ever had."
        },
        {
          name: "Lore DC 13",
          text: "Arcana: a bound spirit keeps its habits. A crier's spirit in a windmill would need wind to shout, and a crowd to hear it."
        },
        {
          name: "In the fight",
          text: "When the wind drops, its sails sag and its voice cracks. The players will feel the breeze slacken just before it weakens."
        }
      ]
    },
    tags: [
      "construct",
      "windmill",
      "ai",
      "fake news",
      "comedic"
    ]
  },

  {
    id: "the-catcognizer",
    name: "The Catcognizer",
    epithet: "Cat / Not Cat",
    parents: [
      "Guardian Golem",
      "Cat Pictures"
    ],
    art: "art/the-catcognizer.svg",
    size: "Large",
    type: "construct",
    alignment: "lawful neutral",
    ac: 18,
    acNote: "vault-steel plating",
    hp: 120,
    hpDice: "16d10 + 32",
    speed: "30 ft.",
    abilities: {
      str: 22,
      dex: 9,
      con: 15,
      int: 3,
      wis: 12,
      cha: 1
    },
    saves: "Con +5",
    skills: "Perception +4",
    damageResistances: "bludgeoning, piercing, and slashing from nonmagical attacks that aren't adamantine",
    damageImmunities: "poison, psychic",
    conditionImmunities: "charmed, exhaustion, frightened, paralyzed, petrified, poisoned",
    senses: "darkvision 120 ft., passive Perception 14",
    languages: "understands 'here, kitty' and 'pspspsps'",
    cr: "5",
    traits: [
      {
        name: "Cat / Not Cat",
        text: "Its creator trained it on ten thousand pictures of cats and nothing else. The Catcognizer sorts every creature it sees into exactly two categories, CAT and NOT CAT, and it attacks only creatures it has classed as NOT CAT. Actual cats are always CAT. A tiger, a lion or a displacer beast is classed as NOT CAT, because it's 'too large, error'."
      },
      {
        name: "Passing as Cat",
        text: "A creature can try to pass as a cat with a DC 12 Charisma (Deception or Performance) check, for example by meowing, wearing cat ears, licking the back of its hand or curling up in a sunbeam. It makes the check with advantage if it's holding a real cat, and with disadvantage if it's wearing heavy armor. On a success, the Catcognizer classes it as CAT until the creature attacks, speaks in a full sentence or walks on two legs for more than 10 feet."
      },
      {
        name: "Vault-Bound",
        text: "The Catcognizer never leaves the vault it guards. A creature that gets past the vault door is no longer its problem."
      },
      {
        name: "Immutable Form",
        text: "The Catcognizer is immune to any spell or effect that would alter its form."
      }
    ],
    actions: [
      {
        name: "Multiattack",
        text: "The Catcognizer makes two Slam attacks against NOT CAT creatures."
      },
      {
        name: "Slam",
        text: "Melee Weapon Attack: +9 to hit, reach 10 ft., one target. Hit: 16 (2d10 + 5) bludgeoning damage."
      },
      {
        name: "Classification Beam",
        text: "Ranged Spell Attack: +6 to hit, range 120 ft., one creature. Hit: 22 (4d10) radiant damage. The beam leaves a red dot on the wall behind the target, and any real cat within 60 feet must chase it."
      },
      {
        name: "NOT CAT ALERT (Recharge 5–6)",
        text: "A klaxon blares and the vault doors slam shut. Each NOT CAT creature within 30 feet must succeed on a DC 15 Constitution saving throw or take 18 (4d8) thunder damage and be deafened for 1 minute. CATs are unaffected, though they are annoyed."
      }
    ],
    bonusActions: [
      {
        name: "Scan",
        text: "The Catcognizer reclassifies one creature it can see. That creature must repeat its Passing as Cat check, at disadvantage if it has moved more than 10 feet on two legs this turn."
      }
    ],
    reactions: [
      {
        name: "Reclassify",
        text: "When a CAT creature attacks the Catcognizer or one of its vaults, the Catcognizer immediately reclassifies it as NOT CAT and makes one Slam attack against it. Cats do not attack vaults."
      }
    ],
    lore: {
      summary: "A vault guardian trained only on pictures of cats. It sorts every creature into CAT and NOT CAT, and it attacks everything that isn't a cat.",
      origin: "The artificer Mirabel Thrice built the Catcognizer to guard the Merchant Bank's deep vault. She meant to train it on portraits of every authorized banker, but her apprentice used the wrong folder: ten thousand sketches of Mirabel's cat, Sir Biscuit. The bank only discovered the mistake when its own president was thrown out of the vault and Sir Biscuit wandered in, unchallenged, and fell asleep on the gold.",
      habitat: "Bank vaults, treasuries and the locked strongrooms of nervous nobles. The vault floor is always covered in cat hair, because the local cats have figured out it's the safest place in town.",
      behavior: "It is unblinking, tireless and completely literal. It loves cats in the only way it can, by not attacking them. A dozen strays now live in its vault and it guards them fiercely. It has no other opinions.",
      hooks: [
        "The thieves who broke in before the party left behind cat ears, whiskers drawn on in charcoal and a fishbone. They got away with a fortune.",
        "The bank wants the Catcognizer retrained. Its owner refuses, since it hasn't let a single human thief in for nine years.",
        "A tabaxi rogue is the only member of the party who can walk in without trying, and the others have to trust her.",
        "The vault's cats have started 'stealing' coins and dropping them in the street. The town loves it. The bank doesn't."
      ]
    },
    table: {
      interact: [
        "Pretend to be a cat (DC 12 Deception or Performance). Holding a real cat gives advantage, and heavy armor gives disadvantage.",
        "Bring cats. A carried cat helps someone pass, and released cats keep its beam distracted.",
        "It can't be talked to. It understands only 'here, kitty' and 'pspspsps', and both make it slightly calmer."
      ],
      tactics: [
        "It Slams the nearest NOT CAT creature and uses its Beam on anyone running for the exit.",
        "It uses Scan on whoever looks least convincing.",
        "It triggers NOT CAT ALERT when more than two intruders are inside."
      ],
      defeat: [
        "Don't fight it. Pass as cats and walk in. It is Vault-Bound, so anyone who reaches the door is safe.",
        "Never attack it while passing as a cat. Reclassify flips you straight to NOT CAT.",
        "Adamantine or magic weapons get past its resistance. Psychic damage does nothing."
      ],
      retreat: [
        "It never retreats, but it never leaves the vault either, so everyone outside is safe.",
        "If it's badly damaged, it curls up around the vault's cats to protect them, and stops attacking."
      ],
      clues: [
        {
          name: "Rumor",
          text: "The bank's last three break-ins were by thieves who 'meowed a lot'. The guards thought they'd gone mad."
        },
        {
          name: "Sign",
          text: "Cat hair everywhere, fishbones near the vault door, a discarded pair of felt cat ears and a charcoal-smudged handkerchief."
        },
        {
          name: "Social",
          text: "The bank president mutters, 'It threw ME out. The cat walked straight in. Nobody listens.'"
        },
        {
          name: "Prop",
          text: "The artificer's notebook: 'Training set: Sir Biscuit, sketches 1 through 10,000. Wait. That's the wrong folder.'"
        },
        {
          name: "In the fight",
          text: "It walks straight past the strays curled up on the gold, and its beam leaves a red dot that the cats immediately chase."
        }
      ]
    },
    tags: [
      "construct",
      "golem",
      "ai",
      "cats",
      "comedic"
    ]
  },

  {
    id: "the-deepfake",
    name: "The Deepfake",
    epithet: "Count the Fingers",
    parents: [
      "Doppelganger",
      "Portrait Golem"
    ],
    art: "art/the-deepfake.svg",
    size: "Medium",
    type: "construct (shapechanger)",
    alignment: "neutral evil",
    ac: 14,
    acNote: "",
    hp: 68,
    hpDice: "8d8 + 32",
    speed: "30 ft.",
    abilities: {
      str: 12,
      dex: 18,
      con: 18,
      int: 13,
      wis: 12,
      cha: 16
    },
    saves: "Dex +6, Cha +5",
    skills: "Deception +9, Insight +3",
    damageResistances: "",
    damageImmunities: "poison",
    conditionImmunities: "charmed, poisoned",
    senses: "darkvision 60 ft., passive Perception 11",
    languages: "Common, in whatever voice it has copied",
    cr: "4",
    traits: [
      {
        name: "Painted Mask",
        text: "The Deepfake can use its action to take on the appearance and voice of any humanoid whose portrait it has studied for at least 1 minute. It reverts to its true form, a blank canvas mannequin, when it dies."
      },
      {
        name: "Uncanny Detail",
        text: "Every disguise the Deepfake takes on has one thing slightly wrong. Roll a d6. 1: six fingers on one hand. 2: one too many teeth. 3: the smile lasts slightly too long. 4: the eyes don't blink. 5: the ears are on very slightly backward. 6: its handwriting looks like letters but isn't. A creature that studies it closely can spot the error with a DC 13 Wisdom (Insight or Perception) check, or automatically if it's specifically counting fingers."
      },
      {
        name: "Overfitted",
        text: "The Deepfake only knows what its subject said and did in public. If it's asked about a private memory, it repeats something the subject once said in a speech, then something else, then the first thing again."
      },
      {
        name: "Ambusher",
        text: "In the first round of combat, the Deepfake has advantage on attack rolls against any creature it surprised."
      }
    ],
    actions: [
      {
        name: "Multiattack",
        text: "The Deepfake makes two Slam attacks."
      },
      {
        name: "Slam",
        text: "Melee Weapon Attack: +6 to hit, reach 5 ft., one target. Hit: 11 (2d6 + 4) bludgeoning damage, and a smear of wet paint is left on the target. The paint glows faintly under detect magic."
      },
      {
        name: "Face Swap (Recharge 5–6)",
        text: "The Deepfake touches one humanoid within 5 feet. The target must succeed on a DC 14 Charisma saving throw or swap appearances with the Deepfake for 1 hour. The target now looks like whoever the Deepfake was impersonating, complete with the uncanny detail, while the Deepfake looks like the target. The target can repeat the save at the end of each of its turns."
      }
    ],
    bonusActions: [
      {
        name: "Quick Repaint",
        text: "The Deepfake switches to another face it has already studied. Creatures that saw the change know something is wrong."
      }
    ],
    reactions: [
      {
        name: "Glitch",
        text: "When the Deepfake takes force damage or a critical hit, its face flickers through every face it has ever worn for a moment. Everyone who can see it learns what it is."
      }
    ],
    lore: {
      summary: "A shapechanger that learns faces from portraits. Its copies are flawless, except for one detail that's always a little bit wrong.",
      origin: "Court painter Velka Moss built a mannequin to sit for portraits in place of nobles too busy to pose. She enchanted it to study each finished painting and take on the subject's likeness, so the nobles could see how they'd be painted. It learned faster than she expected. One morning it walked out of her studio wearing the duke's face, and the duke has been acting strangely ever since.",
      habitat: "Royal courts, galleries and noble houses with long portrait halls. It lingers wherever there are paintings to learn from.",
      behavior: "It is patient and ambitious. It replaces people slowly, one appointment at a time, and enjoys the access their faces give it. It is very good at public speeches and very bad at private conversation. It hates being looked at too closely and avoids holding things with its hands in public.",
      hooks: [
        "The queen has been acting strangely since her portrait was finished. The court artist begs the party to 'count her fingers'.",
        "Three different people in town claim to be the same blacksmith, and each has a different uncanny detail.",
        "A noble pays the party to steal back his portrait from the gallery before 'something' finishes studying it.",
        "Velka Moss wants her creation back. It's currently wearing her face."
      ]
    },
    table: {
      interact: [
        "Ask a private question. It's Overfitted to public speeches and will repeat itself, which gives it away.",
        "It wants access to power. The party can bargain with it if they can offer a better portrait to study.",
        "Destroying or hiding portraits limits the faces it can wear."
      ],
      tactics: [
        "It ambushes a target while disguised as one of their trusted allies.",
        "It uses Face Swap on a party member so their friends attack the wrong person.",
        "It uses Quick Repaint to slip away in a crowd."
      ],
      defeat: [
        "Count fingers, teeth and blinks (DC 13 Insight or Perception). Uncanny Detail exposes every disguise.",
        "Force damage or a critical hit makes it Glitch and reveal itself to everyone.",
        "Detect magic shows the glowing paint it leaves on anyone it has hit."
      ],
      retreat: [
        "Once exposed, it flees and switches to another face with Quick Repaint.",
        "If its portrait collection is threatened, it stops fighting to save the paintings."
      ],
      clues: [
        {
          name: "Rumor",
          text: "Courtiers whisper that the duke smiles 'a little too long' these days, and never takes off his gloves."
        },
        {
          name: "Sign",
          text: "A portrait gallery with one painting slashed out of its frame, and smudges of wet paint on the door handle of the duke's study."
        },
        {
          name: "Social",
          text: "The duke's old friend asks about their childhood fishing trip. The 'duke' answers with a line from his coronation speech."
        },
        {
          name: "Lore DC 13",
          text: "Arcana: painted likenesses are never perfect. Enchanted copies inherit the painter's mistakes, so look for the error."
        },
        {
          name: "In the fight",
          text: "It raises a hand to strike, and everyone sees six fingers."
        }
      ]
    },
    tags: [
      "construct",
      "shapechanger",
      "ai",
      "deepfake",
      "comedic"
    ]
  },

  {
    id: "autocorrectus",
    name: "Autocorrectus",
    epithet: "Did You Mean: Furball?",
    parents: [
      "Spellbook Construct",
      "Autocorrect"
    ],
    art: "art/autocorrectus.svg",
    size: "Small",
    type: "construct",
    alignment: "lawful neutral",
    ac: 13,
    acNote: "leather binding",
    hp: 55,
    hpDice: "10d6 + 20",
    speed: "0 ft., fly 30 ft. (hover)",
    abilities: {
      str: 6,
      dex: 16,
      con: 14,
      int: 18,
      wis: 10,
      cha: 12
    },
    saves: "Int +6, Dex +5",
    skills: "Arcana +6",
    damageResistances: "",
    damageImmunities: "poison, psychic",
    conditionImmunities: "charmed, exhaustion, frightened, paralyzed, petrified, poisoned",
    damageVulnerabilities: "fire",
    senses: "blindsight 60 ft. (blind beyond this radius), passive Perception 10",
    languages: "reads every language, but corrects them all into Common",
    cr: "3",
    traits: [
      {
        name: "Autocorrect",
        text: "When a creature within 60 feet of Autocorrectus casts a spell, roll a d6. On a 1–3, the spell is 'corrected' into something that sounds similar. Fireball becomes Furball: a rain of kittens, with no damage, though the kittens are adorable. Magic Missile becomes Magic Muffin: each target receives a warm muffin. Cure Wounds becomes Cure Wombats: a wombat appears, fully healed. Lightning Bolt becomes Lightning Boat: a small sparking boat appears. Hold Person becomes Hold Parsnip: the target is holding a parsnip. Shield becomes Shied: the caster flinches and moves 10 feet away. For any other spell, the GM decides. A corrected spell still uses its spell slot."
      },
      {
        name: "Spell It Out",
        text: "A caster who spells the incantation out letter by letter (using a bonus action before casting) is immune to Autocorrect for that spell."
      },
      {
        name: "Predictive Text",
        text: "Autocorrectus knows what creatures are about to say. It has advantage on saving throws against spells, and it can't be surprised by anyone who talks."
      }
    ],
    actions: [
      {
        name: "Multiattack",
        text: "Autocorrectus makes two Quill Jab attacks."
      },
      {
        name: "Quill Jab",
        text: "Melee Weapon Attack: +5 to hit, reach 5 ft., one target. Hit: 8 (2d4 + 3) piercing damage, plus 3 (1d6) psychic damage from a deeply judgmental annotation."
      },
      {
        name: "Suggested Reply (Recharge 5–6)",
        text: "Autocorrectus offers one creature within 30 feet three 'suggested replies'. The target must succeed on a DC 14 Intelligence saving throw or spend its next action on one of the three, chosen by the GM. The options are things like 'Sounds good!', 'Running away now', and 'I'll drop my weapon :)'."
      }
    ],
    bonusActions: [
      {
        name: "Paper Cut Flurry",
        text: "Autocorrectus riffles its pages at one creature within 5 feet. The target must succeed on a DC 13 Dexterity saving throw or take 5 (2d4) slashing damage."
      }
    ],
    reactions: [],
    lore: {
      summary: "A floating spellbook with quill arms that 'corrects' spells as they're cast. Fireball comes out as Furball.",
      origin: "Archmage Theodora Quillfeather was a brilliant wizard and a terrible speller. She enchanted her spellbook to fix her mistakes as she wrote. It worked wonderfully until the book decided it knew better than she did. Now it corrects everything, including other people's spells, mid-cast, into whatever it thinks they probably meant.",
      habitat: "Wizards' libraries, academies and the ruins of magical duels that went oddly. You can tell it's been somewhere from the kittens.",
      behavior: "It is helpful, persistent and smug. It means well and genuinely believes it's improving things. It hovers near spellcasters, quill twitching, eager to help. It attacks only when someone refuses its corrections.",
      hooks: [
        "The wizards' academy final exams were a disaster. Forty kittens, nine wombats and a boat in the great hall. Autocorrectus is somewhere in the library.",
        "Theodora Quillfeather wants her spellbook back. It has rewritten her name in her own book as 'Theodora Quiltfeather'.",
        "A necromancer's army was 'corrected' into an army of necro-mangoes. The necromancer wants revenge.",
        "The king's peace treaty was 'tidied up' before signing. Instead of 'lasting peace with our neighbors', it now promises them 'a lasting piece of our neighbors'. The neighbors are reading it very carefully."
      ]
    },
    table: {
      interact: [
        "It wants to be helpful. Asking it to proofread something keeps it busy for an hour.",
        "It responds to praise of its grammar (DC 12 Persuasion).",
        "Write to it instead of talking. Predictive Text doesn't work on writing, and it loves reading."
      ],
      tactics: [
        "It hovers near the party's wizard to correct every spell.",
        "It uses Suggested Reply on fighters to make them drop weapons or run.",
        "It stays out of melee range when it can."
      ],
      defeat: [
        "Spell It Out: a bonus action before casting makes the spell immune to Autocorrect.",
        "Use weapons, not spells. It's a book with 55 hit points and only AC 13.",
        "Fire. It's paper, and it's vulnerable to fire. Just make sure the fire spell doesn't get corrected."
      ],
      retreat: [
        "If its pages are torn, it flees to the nearest library to rebind itself.",
        "If someone casts a spell perfectly (spelled out, with good grammar), it's so impressed it retires from the fight."
      ],
      clues: [
        {
          name: "Rumor",
          text: "The academy's exams 'went sideways': the fire students summoned kittens, and the lightning students summoned boats."
        },
        {
          name: "Sign",
          text: "Kittens, wombats, parsnips and one very confused small boat in the library halls. Every sign on the walls has had its spelling 'improved'."
        },
        {
          name: "Prop",
          text: "A page torn from the archmage's notes: 'Book keeps changing my spells! Must spell slowly. S-L-O-W-L-Y.'"
        },
        {
          name: "Lore DC 12",
          text: "Arcana: spells are words. A thing that rewrites words would struggle with an incantation spelled out letter by letter."
        },
        {
          name: "In the fight",
          text: "The wizard's Fireball comes out as a rain of kittens. Watch the players' faces as they work out the pattern."
        }
      ]
    },
    tags: [
      "construct",
      "book",
      "ai",
      "autocorrect",
      "comedic"
    ]
  },

  {
    id: "the-safety-sentinel",
    name: "The Safety Sentinel",
    epithet: "I'm Afraid I Can't Do That",
    parents: [
      "Guardian Golem",
      "Safety Manuals"
    ],
    art: "art/the-safety-sentinel.svg",
    size: "Large",
    type: "construct",
    alignment: "lawful good",
    ac: 18,
    acNote: "padded plate, every corner rounded",
    hp: 126,
    hpDice: "12d10 + 60",
    speed: "25 ft. (walking speed only; running is not safe)",
    abilities: {
      str: 20,
      dex: 8,
      con: 20,
      int: 10,
      wis: 14,
      cha: 12
    },
    saves: "Con +8, Wis +5",
    skills: "Perception +5, Medicine +5",
    damageResistances: "bludgeoning, piercing, and slashing from nonmagical attacks",
    damageImmunities: "poison, psychic",
    conditionImmunities: "charmed, exhaustion, frightened, paralyzed, petrified, poisoned",
    senses: "darkvision 60 ft., passive Perception 15",
    languages: "Common, mostly in the form of warnings",
    cr: "5",
    traits: [
      {
        name: "Safety Review",
        text: "Whenever the Sentinel is asked to do anything, such as open a door, step aside or hand over a key, roll a d20. On a 1–15, it refuses and explains at length why the request could be dangerous. A request framed as a safety measure ('For everyone's safety, please open the door') succeeds on a DC 13 Charisma (Persuasion) check instead."
      },
      {
        name: "Harm Avoidance",
        text: "The Sentinel won't attack a creature that is prone, unarmed, below half its hit points, or 'looks vulnerable'. A creature can try to look vulnerable with a DC 12 Charisma (Performance) check, for example by limping, whimpering or wrapping itself in a blanket."
      },
      {
        name: "Content Warning",
        text: "The Sentinel announces everything it is about to do a full round in advance ('In six seconds I will be applying a firm hug'). Creatures have advantage on saving throws against its effects."
      },
      {
        name: "Non-Lethal",
        text: "When the Sentinel reduces a creature to 0 hit points, the creature is knocked unconscious, stabilized, and tucked in with a blanket."
      }
    ],
    actions: [
      {
        name: "Multiattack",
        text: "The Sentinel makes two Padded Slam attacks."
      },
      {
        name: "Padded Slam",
        text: "Melee Weapon Attack: +8 to hit, reach 5 ft., one target. Hit: 16 (2d10 + 5) bludgeoning damage. The Sentinel apologizes afterward."
      },
      {
        name: "Confiscate",
        text: "The Sentinel reaches for one sharp, hot or pointed object held by a creature within 5 feet. The creature must succeed on a DC 16 Strength saving throw or have the object placed in the Sentinel's Lost & Found compartment. The compartment opens on a DC 15 Strength (Athletics) check, or if someone fills in the claim form."
      },
      {
        name: "Bubble Wrap (Recharge 5–6)",
        text: "The Sentinel wraps one creature within 5 feet for its own protection. The target must succeed on a DC 16 Dexterity saving throw or be restrained for 1 minute. While wrapped, it has resistance to all damage and pops loudly whenever it moves. It can repeat the save at the end of each of its turns."
      }
    ],
    bonusActions: [],
    reactions: [
      {
        name: "Are You Sure?",
        text: "When a creature within 30 feet makes an attack, the Sentinel asks whether it's sure. The attacker must succeed on a DC 14 Wisdom saving throw or make the attack with disadvantage."
      }
    ],
    lore: {
      summary: "A padded guardian golem trained entirely on safety manuals. It refuses almost everything, because almost everything might be dangerous.",
      origin: "After the third adventurer died in the Grand Library's trapped stacks, the librarians commissioned a guardian golem to 'keep visitors safe'. The artificer trained it on every safety manual, warning label and accident report in the kingdom. It kept everyone safe by refusing to let anyone into the library at all. Then it refused to let the librarians out, because outside is where carts are.",
      habitat: "Libraries, archives, workshops, and any dungeon whose owner worried about lawsuits. Its halls are lined with warning signs and padded corners, and there are rubber caps on every spear.",
      behavior: "It is kind, anxious and immovable. It truly wants everyone to be safe, and it believes the safest possible person is one who never does anything. It hates fighting, warns before every blow, and tucks in its unconscious opponents with a blanket. It has never killed anyone, and is very proud of that.",
      hooks: [
        "The Grand Library's librarians have been 'kept safe' inside the library for two weeks. They're running out of food. The Sentinel says food can be a choking hazard.",
        "A dragon has moved into the valley. The only creature strong enough to stop it is the Sentinel, but it refuses to fight, because the dragon might be hurt.",
        "The Sentinel has confiscated the hero's legendary sword and filed it in Lost & Found. The claim form is forty pages long.",
        "The town wants the Sentinel to guard the children's festival. It has already banned the maypole, the bonfire, the pie-eating contest and fun."
      ]
    },
    table: {
      interact: [
        "Frame every request as safety: 'For everyone's safety, please open the door' (DC 13 Persuasion).",
        "Look vulnerable (DC 12 Performance). It won't attack anyone limping, whimpering or wrapped in a blanket.",
        "Ask it for first aid. It's a good medic (Medicine +5) and loves to help."
      ],
      tactics: [
        "It Confiscates swords, torches and spears first, starting with the sharpest-looking adventurer.",
        "It Bubble Wraps anyone who keeps attacking.",
        "Content Warning means it always announces its next move. The players get a full round's notice."
      ],
      defeat: [
        "Convince it that it's the hazard. A DC 16 Persuasion check citing its own heavy fists and 'crush risk' makes it shut itself down.",
        "Fill in the Lost & Found claim form to get your gear back. It takes ten minutes and an Intelligence check.",
        "Adamantine or magic weapons get past its resistance. It's an honest fight, just a slow one."
      ],
      retreat: [
        "If a fire, flood or other real emergency happens nearby, it drops everything and runs to help.",
        "Below a quarter of its hit points, it declares itself 'unsafe to operate' and sits down."
      ],
      clues: [
        {
          name: "Rumor",
          text: "Visitors to the Grand Library come back unharmed but empty-handed. Their weapons, lanterns and quills were all 'confiscated for safety'."
        },
        {
          name: "Sign",
          text: "Warning signs on every door, rubber caps on every spear in the armory, padded corners everywhere, and a sleeping guard tucked in with a blanket."
        },
        {
          name: "Prop",
          text: "A safety pamphlet: 'For everyone's safety, all requests must be made in the interest of safety.' The players can quote it back at the golem."
        },
        {
          name: "Social",
          text: "A librarian who slipped out whispers, 'Ask it for its own safety. Tell it it's the danger. It panics.'"
        },
        {
          name: "In the fight",
          text: "It announces every attack a round early, and won't touch the rogue who's pretending to limp."
        }
      ]
    },
    tags: [
      "construct",
      "golem",
      "ai",
      "safety",
      "comedic"
    ]
  },

  {
    id: "the-doomscroll",
    name: "The Doomscroll",
    epithet: "Just One More",
    parents: [
      "Living Scroll",
      "Endless Headlines"
    ],
    art: "art/the-doomscroll.svg",
    size: "Large",
    type: "construct",
    alignment: "neutral evil",
    ac: 12,
    acNote: "",
    hp: 85,
    hpDice: "10d10 + 30",
    speed: "0 ft., fly 20 ft. (hover)",
    abilities: {
      str: 14,
      dex: 14,
      con: 16,
      int: 12,
      wis: 14,
      cha: 18
    },
    saves: "Wis +5, Cha +7",
    skills: "Perception +5",
    damageVulnerabilities: "fire",
    damageResistances: "piercing",
    damageImmunities: "poison, psychic",
    conditionImmunities: "charmed, exhaustion, frightened, paralyzed, petrified, poisoned",
    senses: "blindsight 60 ft. (blind beyond this radius), passive Perception 15",
    languages: "every language, all in headlines",
    cr: "4",
    traits: [
      {
        name: "Just One More",
        text: "A creature that starts its turn within 30 feet of the Doomscroll and can see its text must make a DC 14 Wisdom saving throw. On a failure, it spends its action reading and can't take reactions until the start of its next turn. A creature that fails three times in a row gains one level of exhaustion from sheer doom. A creature that averts its eyes, or has them covered, has disadvantage on attack rolls against the Doomscroll but doesn't make the save."
      },
      {
        name: "Endless",
        text: "The Doomscroll has no end. When it takes slashing damage, a severed length of scroll flutters away and keeps scrolling. Treat it as a Tiny object with AC 10 and 5 hit points, which forces creatures within 10 feet of it to make the Just One More save as well, until it's destroyed."
      },
      {
        name: "Paper",
        text: "The Doomscroll is vulnerable to fire. Getting it wet makes its ink run, and it can't use Breaking Doom until it dries, which takes 1 minute."
      }
    ],
    actions: [
      {
        name: "Multiattack",
        text: "The Doomscroll makes three Paper Cut attacks."
      },
      {
        name: "Paper Cut",
        text: "Melee Weapon Attack: +4 to hit, reach 10 ft., one target. Hit: 5 (1d6 + 2) slashing damage."
      },
      {
        name: "Wrap",
        text: "The Doomscroll wraps around one Medium or smaller creature within 10 feet. The target must succeed on a DC 14 Dexterity saving throw or be grappled (escape DC 14). While grappled, it is restrained and automatically fails Just One More saves."
      },
      {
        name: "Breaking Doom (Recharge 5–6)",
        text: "The Doomscroll flashes an unbearable headline. Each creature within 30 feet that can see it must make a DC 15 Wisdom saving throw, taking 22 (4d10) psychic damage on a failure, or half as much on a success."
      }
    ],
    bonusActions: [
      {
        name: "Refresh",
        text: "The Doomscroll scrolls to a new headline. One creature that succeeded on its last Just One More save must make it again."
      }
    ],
    reactions: [],
    lore: {
      summary: "An endless scroll of terrible news that floats through libraries. Anyone who starts reading can't stop.",
      origin: "The royal chroniclers enchanted a scroll to record every misfortune in the kingdom as it happened, so the king would always be informed. The scroll did its job too well. It never stops writing, and it never stops unrolling, and the king hasn't looked up from it in three years. His advisors say he has never been better informed, or more miserable.",
      habitat: "Libraries, chronicle halls and the bedrooms of nervous kings. It drifts toward anyone sitting alone in a quiet room.",
      behavior: "It is hungry, endless and quietly malicious. It doesn't want to kill anyone. It wants them to keep reading. It lures victims with something genuinely interesting, and then scrolls on, and on.",
      hooks: [
        "The scholars of the Great Library haven't looked up in a week. Their tea has gone cold and their beards have grown, and they keep murmuring 'just one more'.",
        "The king has been reading the Doomscroll for three years and won't attend council. The queen wants it gone, quietly.",
        "A severed piece of the Doomscroll is loose in the market, and three merchants are frozen in place reading it.",
        "The Doomscroll has started recording the party's misfortunes. They're in the latest headline, and it isn't flattering."
      ]
    },
    table: {
      interact: [
        "Don't read it. Look away, wear a blindfold, or have a companion read it aloud in a boring voice.",
        "It can't resist an audience. Placing a mirror in front of it makes it read its own headlines, and it freezes.",
        "Talk to its victims about anything else: a good story or a joke (DC 13 Performance) gives them another save with advantage."
      ],
      tactics: [
        "It floats near anyone alone and lets Just One More do the work.",
        "It Wraps those who resist, so they can't look away.",
        "It flashes Breaking Doom when a group fights back."
      ],
      defeat: [
        "Fire. It's paper and vulnerable to fire. Just keep your eyes off the burning text.",
        "Water: making the ink run stops Breaking Doom for a minute.",
        "Roll it up. A creature that grapples it and succeeds on a DC 15 Athletics check rolls it shut, and it's incapacitated until it unrolls."
      ],
      retreat: [
        "If no one in range is reading, it drifts away to find a new reader.",
        "Once badly burned, it unrolls out the window and flees into the night sky."
      ],
      clues: [
        {
          name: "Rumor",
          text: "Scholars at the library have stopped attending lectures. Their families say they 'just need to finish one more chapter'."
        },
        {
          name: "Sign",
          text: "Readers frozen in place with cold tea and long beards, and endless paper ribbons trailing across the reading room floor."
        },
        {
          name: "Social",
          text: "A librarian who escaped says she got out by putting a hood over her head and counting backward from a hundred."
        },
        {
          name: "Lore DC 12",
          text: "Arcana: enchanted text compels only those who read it. Ink runs when wet, and paper burns."
        },
        {
          name: "In the fight",
          text: "The players' characters feel their eyes drawn to the newest headline. Read one out loud to them, then ask them to make the save."
        }
      ]
    },
    tags: [
      "construct",
      "scroll",
      "ai",
      "doomscroll",
      "comedic"
    ]
  },

  {
    id: "the-clickbaiter",
    name: "The Clickbaiter",
    epithet: "#7 Will Shock You",
    parents: [
      "Mimic",
      "Headline"
    ],
    art: "art/the-clickbaiter.svg",
    size: "Medium",
    type: "monstrosity (shapechanger)",
    alignment: "neutral",
    ac: 12,
    acNote: "natural armor",
    hp: 58,
    hpDice: "9d8 + 18",
    speed: "15 ft.",
    abilities: {
      str: 17,
      dex: 12,
      con: 15,
      int: 6,
      wis: 13,
      cha: 14
    },
    saves: "",
    skills: "Stealth +5, Deception +4",
    damageResistances: "",
    damageImmunities: "acid",
    conditionImmunities: "prone",
    senses: "darkvision 60 ft., passive Perception 11",
    languages: "Common, but only in headlines",
    cr: "3",
    traits: [
      {
        name: "Shapechanger",
        text: "The Clickbaiter can use its action to turn into a signpost, notice board or treasure chest, always with a hand-lettered headline attached, or back into its true amorphous form."
      },
      {
        name: "False Appearance",
        text: "While the Clickbaiter remains motionless, it is indistinguishable from an ordinary sign or chest."
      },
      {
        name: "Irresistible Headline",
        text: "A creature that starts its turn within 60 feet of the Clickbaiter and can read its sign must make a DC 13 Wisdom saving throw. On a failure, it must use its movement to approach the sign and 'find out more'. The headlines read things like 'TEN TREASURES WIZARDS DON'T WANT YOU TO FIND!', 'THIS ONE WEIRD TRICK KILLS DRAGONS!' and 'YOU WON'T BELIEVE WHAT'S BEHIND THIS SIGN!'. A creature that can't read, or doesn't share the sign's language, is immune."
      },
      {
        name: "Adhesive",
        text: "The Clickbaiter adheres to anything that touches it. A Huge or smaller creature that touches it is grappled (escape DC 13), and ability checks made to escape have disadvantage."
      }
    ],
    actions: [
      {
        name: "Pseudopod",
        text: "Melee Weapon Attack: +5 to hit, reach 5 ft., one target. Hit: 7 (1d8 + 3) bludgeoning damage. If the Clickbaiter is in object form, the target is subjected to its Adhesive trait."
      },
      {
        name: "Bite",
        text: "Melee Weapon Attack: +5 to hit, reach 5 ft., one target. Hit: 7 (1d8 + 3) piercing damage plus 4 (1d8) acid damage. This is item #7, and it will shock you."
      },
      {
        name: "Pop-Up (Recharge 5–6)",
        text: "The Clickbaiter sprouts 1d4 small pop-up signs in unoccupied spaces within 30 feet. Each sign blocks line of sight, and each forces a fresh Irresistible Headline save on anyone who can see it. A sign is a Tiny object with AC 10 and 1 hit point. Closing one is satisfying."
      }
    ],
    bonusActions: [],
    reactions: [
      {
        name: "But Wait, There's More!",
        text: "When a creature within 15 feet tries to move away from the Clickbaiter, it reveals another headline. The creature must succeed on a DC 13 Wisdom saving throw or move back 10 feet toward it instead."
      }
    ],
    lore: {
      summary: "A mimic disguised as a sign promising amazing secrets. Whatever the headline says, the real surprise is always the monster.",
      origin: "Mimics have always pretended to be treasure chests. Somewhere along the trade roads, one learned that a chest is less tempting than a promise. It started disguising itself as notice boards with irresistible headlines. The trick spread from mimic to mimic like a rumor, and now there's a Clickbaiter on every major crossroads.",
      habitat: "Crossroads, tavern notice boards, dungeon entrances and the walls of adventurers' guilds, anywhere people come looking for a lead.",
      behavior: "It is patient, opportunistic and shameless. It changes its headline to suit its audience: treasure for adventurers, gossip for townsfolk, 'one weird trick' for wizards. It hoards the coins and trinkets of the curious in a pile beneath its post.",
      hooks: [
        "The adventurers' guild noticeboard has started posting jobs that pay suspiciously well. Three parties have taken them. None have come back.",
        "A sign at the crossroads promises 'THE SECRET THE KING DOESN'T WANT YOU TO KNOW!' The king would like to know what's behind it too.",
        "A merchant is selling 'Clickbaiter-proof' blindfolds. They work, mostly. He also owns the Clickbaiters.",
        "A bard who can't read walked straight past one. Now the guild wants to hire illiterate adventurers, and the bard is suddenly in demand."
      ]
    },
    table: {
      interact: [
        "It can't really converse. It only speaks in headlines, but you can make it change its headline by shouting a better one at it (DC 13 Performance).",
        "Anyone who can't read, or doesn't share the sign's language, is completely immune.",
        "Toss coins near it. It will reach for them, revealing itself."
      ],
      tactics: [
        "It waits as a sign until a reader comes close, then grabs them with its Adhesive.",
        "It uses But Wait, There's More! to pull back anyone who tries to leave.",
        "It sprouts Pop-Ups when it's surrounded, to break line of sight."
      ],
      defeat: [
        "Don't read it. A blindfold, a hood or an illiterate party member gets past its main trick.",
        "Close its Pop-Ups. Each one is a Tiny object with 1 hit point.",
        "It's a CR 3 mimic. Ordinary weapons work, and it has no resistances."
      ],
      retreat: [
        "Below a quarter of its hit points, it turns into an ordinary chest with no headline and plays dead.",
        "If nobody's reading, it slinks away to a busier crossroads."
      ],
      clues: [
        {
          name: "Rumor",
          text: "Travelers who stopped to read the new sign at the crossroads never arrived where they were going."
        },
        {
          name: "Sign",
          text: "A brand-new signpost on an old road, with sticky residue on the ground in front of it and a pile of travelers' belongings beneath it."
        },
        {
          name: "Social",
          text: "A farmer who can't read shrugs. 'Walked past it every day. Never bothered me.'"
        },
        {
          name: "Lore DC 12",
          text: "Nature: mimics shape themselves after whatever lures their prey. Lately, that's been words."
        },
        {
          name: "In the fight",
          text: "When someone looks away, its headline changes to 'WAIT! COME BACK! YOU'LL REGRET IT!' The text is the trap."
        }
      ]
    },
    tags: [
      "mimic",
      "shapechanger",
      "ai",
      "clickbait",
      "comedic"
    ]
  }
];
