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
    tags: ["vampire", "undead", "sloth", "comedic", "slow"]
  }
];
