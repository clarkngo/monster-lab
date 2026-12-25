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
  }
];
