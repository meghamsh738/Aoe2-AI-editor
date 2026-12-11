/**
 * Curated AoE2 DE facts derived from MIT-licensed SiegeEngineers/aoe2techtree
 * revision e56728e76b7d08301fba7b18d5f16bc8554c109a (Update 188329). Game
 * unit-line and civilization resource hashes are recorded here. No game
 * binaries, images, or extracted strings are distributed.
 */
export const PINNED_CIVILIZATION_SOURCE = {
  "source": {
    "project": "SiegeEngineers/aoe2techtree",
    "revision": "e56728e76b7d08301fba7b18d5f16bc8554c109a",
    "revisionDate": "2026-10-27",
    "dataJsonSha256": "e21b3d22d5101257a62fc6298377314852f929c12b0c997a9e986919658fd460",
    "gameBuild": "Update 188329",
    "gameUnitLinesSha256": "1d124ba1b66a2ee7b79472a03bdd38285afd1e1a0503a82691aacaa4d1cc6e53",
    "gameCivilizationsSha256": "04e19a8d86262cf94195b3ebd47f4e1cd0bed24d4e95231d973b478376a05226",
    "sourceLicense": "MIT",
    "installedDatSha256": "4aa2f0a719e88e5f1502517eddb27c669aeb40c2fe9d8c4f3eec7751c01e7baa",
    "installedCivTechTreesFileCount": 62,
    "installedCivTechTreesSha256": "07c1cff5e4b61d406e02462a65535515268e4c7c0e54a144ea233a02e1b8a3f7",
    "installedCivTechTreesScope": "all installed CivTechTrees JSON files; selected 56 standard civs only"
  },
  "civilizations": {
    "britons": {
      "label": "Britons",
      "uniqueUnitId": 8,
      "eliteUniqueUnitId": 530,
      "uniqueUnitLineId": -276,
      "uniqueUnit": "longbowman-line",
      "uniqueUnitLabel": "Longbow Man",
      "uniqueUnitNativeToken": "my-unique-unit-line",
      "uniqueUnitProducerId": 82,
      "uniqueUnitMinAge": 3,
      "uniqueUnitCost": {
        "Gold": 40,
        "Wood": 35
      },
      "uniqueUnitTrainTime": 18,
      "uniqueTechIds": [
        3,
        461
      ],
      "uniqueTechs": [
        {
          "id": 3,
          "label": "British Yeoman",
          "cost": {
            "Gold": 450,
            "Wood": 750
          },
          "age": 3
        },
        {
          "id": 461,
          "label": "Britons City Rights",
          "cost": {
            "Gold": 400,
            "Wood": 800
          },
          "age": 4
        }
      ],
      "requiresHouses": true,
      "foodProductionBuilding": "farm",
      "resourceDropoffBuildings": {
        "food": [
          "town-center",
          "mill"
        ],
        "wood": [
          "lumber-camp"
        ],
        "gold": [
          "mining-camp"
        ],
        "stone": [
          "mining-camp"
        ]
      },
      "sourceUnits": [
        4,
        6,
        7,
        8,
        13,
        17,
        21,
        24,
        38,
        74,
        75,
        77,
        83,
        93,
        125,
        128,
        279,
        280,
        283,
        331,
        358,
        359,
        420,
        422,
        440,
        442,
        448,
        473,
        492,
        527,
        528,
        529,
        530,
        532,
        539,
        542,
        545,
        546,
        550,
        567,
        1103,
        1104,
        1105,
        1258,
        2626,
        2627,
        2700,
        2701
      ],
      "sourceBuildings": [
        12,
        45,
        49,
        50,
        68,
        70,
        72,
        79,
        82,
        84,
        87,
        101,
        103,
        104,
        109,
        117,
        155,
        199,
        209,
        234,
        235,
        276,
        487,
        562,
        584,
        598,
        621,
        792
      ],
      "sourceTechnologies": [
        3,
        8,
        13,
        14,
        15,
        17,
        22,
        23,
        34,
        35,
        39,
        45,
        46,
        47,
        48,
        50,
        51,
        54,
        55,
        63,
        65,
        67,
        68,
        74,
        75,
        76,
        77,
        80,
        81,
        82,
        93,
        101,
        102,
        103,
        140,
        182,
        194,
        199,
        200,
        201,
        202,
        203,
        211,
        212,
        213,
        215,
        219,
        221,
        230,
        231,
        233,
        249,
        252,
        278,
        280,
        315,
        321,
        322,
        373,
        374,
        375,
        377,
        379,
        380,
        408,
        438,
        441,
        461,
        602,
        608,
        875,
        906,
        907,
        908,
        909,
        1452
      ],
      "uniqueUnitUpgradeId": 360,
      "unitProductionBuildings": {
        "villager": [
          "town-center"
        ],
        "scout-cavalry-line": [
          "stable"
        ],
        "archer": [
          "archery-range"
        ],
        "crossbowman": [
          "archery-range"
        ],
        "arbalest": [
          "archery-range"
        ],
        "skirmisher-line": [
          "archery-range"
        ],
        "elite-skirmisher": [
          "archery-range"
        ],
        "spearman-line": [
          "barracks"
        ],
        "pikeman": [
          "barracks"
        ],
        "halberdier": [
          "barracks"
        ],
        "knight-line": [
          "stable"
        ],
        "mangonel-line": [
          "siege-workshop"
        ],
        "scorpion-line": [
          "siege-workshop"
        ],
        "battering-ram-line": [
          "siege-workshop"
        ],
        "trebuchet": [
          "castle"
        ],
        "militia-line": [
          "barracks"
        ],
        "longbowman-line": [
          "castle"
        ]
      },
      "unitMinAge": {
        "villager": "dark",
        "scout-cavalry-line": "feudal",
        "archer": "feudal",
        "crossbowman": "castle",
        "arbalest": "imperial",
        "skirmisher-line": "feudal",
        "elite-skirmisher": "castle",
        "spearman-line": "feudal",
        "pikeman": "castle",
        "halberdier": "imperial",
        "knight-line": "castle",
        "mangonel-line": "castle",
        "scorpion-line": "castle",
        "battering-ram-line": "castle",
        "trebuchet": "imperial",
        "militia-line": "dark",
        "longbowman-line": "castle"
      },
      "researchAgeOverrides": {},
      "uniqueUnitUpgradeCost": {
        "Food": 850,
        "Gold": 850
      },
      "uniqueUnitProducerIds": [
        82
      ],
      "uniqueUnitUpgradeToken": "my-unique-unit-upgrade"
    },
    "franks": {
      "label": "Franks",
      "uniqueUnitId": 281,
      "eliteUniqueUnitId": 531,
      "uniqueUnitLineId": -271,
      "uniqueUnit": "throwing-axeman-line",
      "uniqueUnitLabel": "Throwing Axeman",
      "uniqueUnitNativeToken": "my-unique-unit-line",
      "uniqueUnitProducerId": 82,
      "uniqueUnitMinAge": 3,
      "uniqueUnitCost": {
        "Food": 55,
        "Gold": 25
      },
      "uniqueUnitTrainTime": 13,
      "uniqueTechIds": [
        493,
        1496
      ],
      "uniqueTechs": [
        {
          "id": 493,
          "label": "Franks UT",
          "cost": {
            "Gold": 500,
            "Wood": 600
          },
          "age": 3
        },
        {
          "id": 1496,
          "label": "Ordonnance Companies",
          "cost": {
            "Food": 400,
            "Gold": 250
          },
          "age": 4
        }
      ],
      "requiresHouses": true,
      "foodProductionBuilding": "farm",
      "resourceDropoffBuildings": {
        "food": [
          "town-center",
          "mill"
        ],
        "wood": [
          "lumber-camp"
        ],
        "gold": [
          "mining-camp"
        ],
        "stone": [
          "mining-camp"
        ]
      },
      "sourceUnits": [
        4,
        5,
        6,
        7,
        13,
        17,
        21,
        24,
        36,
        38,
        74,
        75,
        77,
        83,
        93,
        125,
        128,
        279,
        280,
        281,
        283,
        331,
        358,
        359,
        420,
        422,
        440,
        442,
        448,
        473,
        527,
        528,
        529,
        531,
        532,
        539,
        542,
        545,
        546,
        550,
        567,
        569,
        1103,
        1104,
        1105,
        1258,
        2626,
        2627,
        2628,
        2700,
        2701
      ],
      "sourceBuildings": [
        12,
        45,
        49,
        50,
        68,
        70,
        72,
        79,
        82,
        84,
        87,
        101,
        103,
        104,
        109,
        117,
        155,
        199,
        209,
        234,
        276,
        487,
        562,
        584,
        598,
        621,
        792
      ],
      "sourceTechnologies": [
        8,
        12,
        13,
        14,
        17,
        22,
        23,
        34,
        35,
        39,
        45,
        46,
        47,
        48,
        50,
        51,
        54,
        55,
        65,
        67,
        68,
        74,
        75,
        76,
        77,
        80,
        81,
        82,
        93,
        101,
        102,
        103,
        140,
        182,
        194,
        199,
        200,
        202,
        203,
        211,
        212,
        213,
        215,
        230,
        231,
        233,
        249,
        252,
        278,
        280,
        315,
        321,
        322,
        374,
        375,
        377,
        379,
        408,
        438,
        439,
        441,
        493,
        602,
        608,
        875,
        906,
        907,
        908,
        909,
        1452,
        1496
      ],
      "uniqueUnitUpgradeId": 363,
      "unitProductionBuildings": {
        "villager": [
          "town-center"
        ],
        "scout-cavalry-line": [
          "stable"
        ],
        "archer": [
          "archery-range"
        ],
        "crossbowman": [
          "archery-range"
        ],
        "skirmisher-line": [
          "archery-range"
        ],
        "elite-skirmisher": [
          "archery-range"
        ],
        "spearman-line": [
          "barracks"
        ],
        "pikeman": [
          "barracks"
        ],
        "halberdier": [
          "barracks"
        ],
        "knight-line": [
          "stable"
        ],
        "hand-cannoneer": [
          "archery-range"
        ],
        "mangonel-line": [
          "siege-workshop"
        ],
        "scorpion-line": [
          "siege-workshop"
        ],
        "battering-ram-line": [
          "siege-workshop"
        ],
        "trebuchet": [
          "castle"
        ],
        "militia-line": [
          "barracks"
        ],
        "throwing-axeman-line": [
          "castle"
        ]
      },
      "unitMinAge": {
        "villager": "dark",
        "scout-cavalry-line": "feudal",
        "archer": "feudal",
        "crossbowman": "castle",
        "skirmisher-line": "feudal",
        "elite-skirmisher": "castle",
        "spearman-line": "feudal",
        "pikeman": "castle",
        "halberdier": "imperial",
        "knight-line": "castle",
        "hand-cannoneer": "imperial",
        "mangonel-line": "castle",
        "scorpion-line": "castle",
        "battering-ram-line": "castle",
        "trebuchet": "imperial",
        "militia-line": "dark",
        "throwing-axeman-line": "castle"
      },
      "researchAgeOverrides": {},
      "uniqueUnitUpgradeCost": {
        "Food": 850,
        "Gold": 550
      },
      "uniqueUnitProducerIds": [
        82
      ],
      "uniqueUnitUpgradeToken": "my-unique-unit-upgrade"
    },
    "goths": {
      "label": "Goths",
      "uniqueUnitId": 41,
      "eliteUniqueUnitId": 555,
      "uniqueUnitLineId": -278,
      "uniqueUnit": "huskarl-line",
      "uniqueUnitLabel": "Huskarl",
      "uniqueUnitNativeToken": "my-unique-unit-line",
      "uniqueUnitProducerId": 12,
      "uniqueUnitMinAge": 3,
      "uniqueUnitCost": {
        "Food": 75,
        "Gold": 35
      },
      "uniqueUnitTrainTime": 13,
      "uniqueTechIds": [
        457,
        16
      ],
      "uniqueTechs": [
        {
          "id": 457,
          "label": "Gothic Perfusion",
          "cost": {
            "Gold": 600,
            "Wood": 400
          },
          "age": 3
        },
        {
          "id": 16,
          "label": "Gothic Anarchy",
          "cost": {
            "Food": 450,
            "Gold": 250
          },
          "age": 4
        }
      ],
      "requiresHouses": true,
      "foodProductionBuilding": "farm",
      "resourceDropoffBuildings": {
        "food": [
          "town-center",
          "mill"
        ],
        "wood": [
          "lumber-camp"
        ],
        "gold": [
          "mining-camp"
        ],
        "stone": [
          "mining-camp"
        ]
      },
      "sourceUnits": [
        4,
        5,
        6,
        7,
        13,
        17,
        21,
        24,
        36,
        38,
        39,
        41,
        74,
        75,
        77,
        83,
        93,
        125,
        128,
        279,
        280,
        283,
        331,
        358,
        359,
        422,
        440,
        441,
        442,
        448,
        473,
        474,
        527,
        528,
        529,
        532,
        539,
        542,
        545,
        546,
        550,
        555,
        567,
        759,
        761,
        1103,
        1104,
        1105,
        1258,
        1795,
        2626,
        2627,
        2628
      ],
      "sourceBuildings": [
        12,
        45,
        49,
        50,
        68,
        70,
        72,
        79,
        82,
        84,
        87,
        101,
        103,
        104,
        109,
        199,
        209,
        276,
        562,
        584,
        598,
        621,
        792
      ],
      "sourceTechnologies": [
        8,
        12,
        13,
        14,
        15,
        16,
        17,
        22,
        23,
        34,
        35,
        39,
        45,
        46,
        47,
        48,
        50,
        51,
        54,
        55,
        65,
        67,
        68,
        74,
        75,
        76,
        81,
        82,
        93,
        101,
        102,
        103,
        199,
        200,
        201,
        202,
        203,
        211,
        212,
        213,
        215,
        219,
        221,
        231,
        233,
        249,
        252,
        278,
        279,
        280,
        315,
        321,
        322,
        373,
        374,
        380,
        408,
        435,
        438,
        441,
        457,
        906,
        907,
        908,
        909,
        910
      ],
      "uniqueUnitUpgradeId": 365,
      "unitProductionBuildings": {
        "villager": [
          "town-center"
        ],
        "scout-cavalry-line": [
          "stable"
        ],
        "archer": [
          "archery-range"
        ],
        "crossbowman": [
          "archery-range"
        ],
        "skirmisher-line": [
          "archery-range"
        ],
        "elite-skirmisher": [
          "archery-range"
        ],
        "spearman-line": [
          "barracks"
        ],
        "pikeman": [
          "barracks"
        ],
        "halberdier": [
          "barracks"
        ],
        "knight-line": [
          "stable"
        ],
        "hand-cannoneer": [
          "archery-range"
        ],
        "mangonel-line": [
          "siege-workshop"
        ],
        "scorpion-line": [
          "siege-workshop"
        ],
        "battering-ram-line": [
          "siege-workshop"
        ],
        "trebuchet": [
          "castle"
        ],
        "cavalry-archer-line": [
          "archery-range"
        ],
        "militia-line": [
          "barracks"
        ],
        "huskarl-line": [
          "barracks",
          "castle"
        ]
      },
      "unitMinAge": {
        "villager": "dark",
        "scout-cavalry-line": "feudal",
        "archer": "feudal",
        "crossbowman": "castle",
        "skirmisher-line": "feudal",
        "elite-skirmisher": "castle",
        "spearman-line": "feudal",
        "pikeman": "castle",
        "halberdier": "imperial",
        "knight-line": "castle",
        "hand-cannoneer": "imperial",
        "mangonel-line": "castle",
        "scorpion-line": "castle",
        "battering-ram-line": "castle",
        "trebuchet": "imperial",
        "cavalry-archer-line": "castle",
        "militia-line": "dark",
        "huskarl-line": "castle"
      },
      "researchAgeOverrides": {},
      "uniqueUnitUpgradeCost": {
        "Food": 1200,
        "Gold": 550
      },
      "uniqueUnitProducerIds": [
        12,
        82
      ],
      "uniqueUnitUpgradeToken": "my-unique-unit-upgrade"
    },
    "teutons": {
      "label": "Teutons",
      "uniqueUnitId": 25,
      "eliteUniqueUnitId": 554,
      "uniqueUnitLineId": -272,
      "uniqueUnit": "teutonic-knight-line",
      "uniqueUnitLabel": "Teutonic Knight",
      "uniqueUnitNativeToken": "my-unique-unit-line",
      "uniqueUnitProducerId": 82,
      "uniqueUnitMinAge": 3,
      "uniqueUnitCost": {
        "Food": 85,
        "Gold": 30
      },
      "uniqueUnitTrainTime": 12,
      "uniqueTechIds": [
        11,
        489
      ],
      "uniqueTechs": [
        {
          "id": 11,
          "label": "Teuton Crenellations",
          "cost": {
            "Food": 600,
            "Stone": 400
          },
          "age": 3
        },
        {
          "id": 489,
          "label": "Teutons UT",
          "cost": {
            "Gold": 350,
            "Wood": 400
          },
          "age": 4
        }
      ],
      "requiresHouses": true,
      "foodProductionBuilding": "farm",
      "resourceDropoffBuildings": {
        "food": [
          "town-center",
          "mill"
        ],
        "wood": [
          "lumber-camp"
        ],
        "gold": [
          "mining-camp"
        ],
        "stone": [
          "mining-camp"
        ]
      },
      "sourceUnits": [
        4,
        5,
        6,
        7,
        13,
        17,
        21,
        24,
        25,
        36,
        38,
        74,
        75,
        77,
        83,
        93,
        125,
        128,
        279,
        280,
        283,
        331,
        358,
        359,
        420,
        422,
        440,
        442,
        448,
        473,
        527,
        528,
        529,
        532,
        539,
        542,
        545,
        550,
        554,
        567,
        569,
        588,
        1103,
        1104,
        1105,
        1258,
        2626,
        2627,
        2628,
        2700,
        2701
      ],
      "sourceBuildings": [
        12,
        45,
        49,
        50,
        68,
        70,
        72,
        79,
        82,
        84,
        87,
        101,
        103,
        104,
        109,
        117,
        155,
        199,
        209,
        234,
        235,
        236,
        276,
        487,
        562,
        584,
        598,
        621,
        792
      ],
      "sourceTechnologies": [
        8,
        11,
        12,
        13,
        14,
        15,
        17,
        22,
        23,
        34,
        35,
        45,
        46,
        47,
        48,
        50,
        55,
        63,
        64,
        65,
        67,
        68,
        74,
        75,
        76,
        77,
        80,
        81,
        82,
        93,
        101,
        102,
        103,
        140,
        194,
        199,
        200,
        202,
        203,
        211,
        212,
        213,
        215,
        219,
        221,
        230,
        231,
        233,
        249,
        252,
        278,
        279,
        280,
        315,
        316,
        319,
        321,
        322,
        374,
        377,
        379,
        380,
        408,
        435,
        438,
        439,
        441,
        489,
        602,
        608,
        875,
        906,
        907,
        908,
        909
      ],
      "uniqueUnitUpgradeId": 364,
      "unitProductionBuildings": {
        "villager": [
          "town-center"
        ],
        "scout-cavalry-line": [
          "stable"
        ],
        "archer": [
          "archery-range"
        ],
        "crossbowman": [
          "archery-range"
        ],
        "skirmisher-line": [
          "archery-range"
        ],
        "elite-skirmisher": [
          "archery-range"
        ],
        "spearman-line": [
          "barracks"
        ],
        "pikeman": [
          "barracks"
        ],
        "halberdier": [
          "barracks"
        ],
        "knight-line": [
          "stable"
        ],
        "hand-cannoneer": [
          "archery-range"
        ],
        "mangonel-line": [
          "siege-workshop"
        ],
        "scorpion-line": [
          "siege-workshop"
        ],
        "battering-ram-line": [
          "siege-workshop"
        ],
        "trebuchet": [
          "castle"
        ],
        "militia-line": [
          "barracks"
        ],
        "teutonic-knight-line": [
          "castle"
        ]
      },
      "unitMinAge": {
        "villager": "dark",
        "scout-cavalry-line": "feudal",
        "archer": "feudal",
        "crossbowman": "castle",
        "skirmisher-line": "feudal",
        "elite-skirmisher": "castle",
        "spearman-line": "feudal",
        "pikeman": "castle",
        "halberdier": "imperial",
        "knight-line": "castle",
        "hand-cannoneer": "imperial",
        "mangonel-line": "castle",
        "scorpion-line": "castle",
        "battering-ram-line": "castle",
        "trebuchet": "imperial",
        "militia-line": "dark",
        "teutonic-knight-line": "castle"
      },
      "researchAgeOverrides": {},
      "uniqueUnitUpgradeCost": {
        "Food": 950,
        "Gold": 500
      },
      "uniqueUnitProducerIds": [
        82
      ],
      "uniqueUnitUpgradeToken": "my-unique-unit-upgrade"
    },
    "japanese": {
      "label": "Japanese",
      "uniqueUnitId": 291,
      "eliteUniqueUnitId": 560,
      "uniqueUnitLineId": -273,
      "uniqueUnit": "samurai-line",
      "uniqueUnitLabel": "Samurai",
      "uniqueUnitNativeToken": "my-unique-unit-line",
      "uniqueUnitProducerId": 82,
      "uniqueUnitMinAge": 3,
      "uniqueUnitCost": {
        "Food": 45,
        "Gold": 30
      },
      "uniqueUnitTrainTime": 9,
      "uniqueTechIds": [
        59,
        484
      ],
      "uniqueTechs": [
        {
          "id": 59,
          "label": "Japanese Kataparuto",
          "cost": {
            "Gold": 300,
            "Wood": 550
          },
          "age": 3
        },
        {
          "id": 484,
          "label": "Japanese UT",
          "cost": {
            "Food": 300,
            "Wood": 300
          },
          "age": 4
        }
      ],
      "requiresHouses": true,
      "foodProductionBuilding": "farm",
      "resourceDropoffBuildings": {
        "food": [
          "town-center",
          "mill"
        ],
        "wood": [
          "lumber-camp"
        ],
        "gold": [
          "mining-camp"
        ],
        "stone": [
          "mining-camp"
        ]
      },
      "sourceUnits": [
        4,
        5,
        6,
        7,
        13,
        17,
        21,
        24,
        38,
        39,
        74,
        75,
        77,
        83,
        93,
        125,
        128,
        279,
        280,
        283,
        291,
        331,
        358,
        359,
        420,
        422,
        440,
        442,
        448,
        473,
        474,
        492,
        527,
        529,
        532,
        539,
        542,
        545,
        546,
        550,
        560,
        567,
        691,
        1103,
        1104,
        1105,
        1258,
        2626,
        2627,
        2628
      ],
      "sourceBuildings": [
        12,
        45,
        49,
        50,
        68,
        70,
        72,
        79,
        82,
        84,
        87,
        101,
        103,
        104,
        109,
        117,
        155,
        199,
        209,
        234,
        235,
        276,
        487,
        562,
        584,
        598,
        621,
        792
      ],
      "sourceTechnologies": [
        8,
        13,
        14,
        15,
        17,
        22,
        23,
        34,
        35,
        39,
        45,
        46,
        47,
        48,
        50,
        54,
        55,
        59,
        63,
        65,
        67,
        68,
        74,
        75,
        76,
        77,
        81,
        82,
        93,
        101,
        102,
        103,
        140,
        182,
        194,
        199,
        200,
        201,
        202,
        203,
        211,
        212,
        213,
        215,
        219,
        221,
        230,
        231,
        233,
        249,
        252,
        278,
        280,
        315,
        316,
        319,
        322,
        373,
        374,
        375,
        377,
        379,
        408,
        435,
        436,
        437,
        438,
        441,
        484,
        602,
        608,
        875,
        906,
        907,
        908
      ],
      "uniqueUnitUpgradeId": 366,
      "unitProductionBuildings": {
        "villager": [
          "town-center"
        ],
        "scout-cavalry-line": [
          "stable"
        ],
        "archer": [
          "archery-range"
        ],
        "crossbowman": [
          "archery-range"
        ],
        "arbalest": [
          "archery-range"
        ],
        "skirmisher-line": [
          "archery-range"
        ],
        "elite-skirmisher": [
          "archery-range"
        ],
        "spearman-line": [
          "barracks"
        ],
        "pikeman": [
          "barracks"
        ],
        "halberdier": [
          "barracks"
        ],
        "knight-line": [
          "stable"
        ],
        "hand-cannoneer": [
          "archery-range"
        ],
        "mangonel-line": [
          "siege-workshop"
        ],
        "scorpion-line": [
          "siege-workshop"
        ],
        "battering-ram-line": [
          "siege-workshop"
        ],
        "trebuchet": [
          "castle"
        ],
        "cavalry-archer-line": [
          "archery-range"
        ],
        "militia-line": [
          "barracks"
        ],
        "samurai-line": [
          "castle"
        ]
      },
      "unitMinAge": {
        "villager": "dark",
        "scout-cavalry-line": "feudal",
        "archer": "feudal",
        "crossbowman": "castle",
        "arbalest": "imperial",
        "skirmisher-line": "feudal",
        "elite-skirmisher": "castle",
        "spearman-line": "feudal",
        "pikeman": "castle",
        "halberdier": "imperial",
        "knight-line": "castle",
        "hand-cannoneer": "imperial",
        "mangonel-line": "castle",
        "scorpion-line": "castle",
        "battering-ram-line": "castle",
        "trebuchet": "imperial",
        "cavalry-archer-line": "castle",
        "militia-line": "dark",
        "samurai-line": "castle"
      },
      "researchAgeOverrides": {},
      "uniqueUnitUpgradeCost": {
        "Food": 750,
        "Gold": 650
      },
      "uniqueUnitProducerIds": [
        82
      ],
      "uniqueUnitUpgradeToken": "my-unique-unit-upgrade"
    },
    "chinese": {
      "label": "Chinese",
      "uniqueUnitId": 73,
      "eliteUniqueUnitId": 559,
      "uniqueUnitLineId": -279,
      "uniqueUnit": "chu-ko-nu-line",
      "uniqueUnitLabel": "Cho Ko Nu",
      "uniqueUnitNativeToken": "my-unique-unit-line",
      "uniqueUnitProducerId": 82,
      "uniqueUnitMinAge": 3,
      "uniqueUnitCost": {
        "Gold": 35,
        "Wood": 40
      },
      "uniqueUnitTrainTime": 16,
      "uniqueTechIds": [
        52,
        462
      ],
      "uniqueTechs": [
        {
          "id": 52,
          "label": "Chinese Rocketry",
          "cost": {
            "Food": 1100,
            "Gold": 900
          },
          "age": 3
        },
        {
          "id": 462,
          "label": "Chinese Great Wall",
          "cost": {
            "Stone": 200,
            "Wood": 400
          },
          "age": 4
        }
      ],
      "requiresHouses": true,
      "foodProductionBuilding": "farm",
      "resourceDropoffBuildings": {
        "food": [
          "town-center",
          "mill"
        ],
        "wood": [
          "lumber-camp"
        ],
        "gold": [
          "mining-camp"
        ],
        "stone": [
          "mining-camp"
        ]
      },
      "sourceUnits": [
        4,
        6,
        7,
        13,
        17,
        21,
        24,
        38,
        39,
        73,
        74,
        75,
        77,
        83,
        93,
        125,
        128,
        279,
        283,
        331,
        358,
        359,
        422,
        440,
        442,
        448,
        473,
        492,
        527,
        528,
        529,
        539,
        542,
        545,
        546,
        548,
        559,
        567,
        1103,
        1104,
        1105,
        1258,
        1302,
        1901,
        1903,
        1904,
        1907,
        1948,
        2626,
        2627,
        2628
      ],
      "sourceBuildings": [
        12,
        45,
        49,
        50,
        68,
        70,
        72,
        79,
        82,
        84,
        87,
        101,
        103,
        104,
        109,
        117,
        155,
        199,
        209,
        234,
        235,
        236,
        276,
        487,
        562,
        584,
        598,
        621,
        792
      ],
      "sourceTechnologies": [
        8,
        13,
        14,
        17,
        22,
        23,
        34,
        35,
        39,
        45,
        46,
        47,
        48,
        50,
        51,
        52,
        55,
        63,
        64,
        65,
        67,
        68,
        74,
        75,
        76,
        77,
        80,
        81,
        82,
        93,
        101,
        102,
        103,
        140,
        182,
        194,
        199,
        200,
        201,
        202,
        203,
        211,
        212,
        213,
        215,
        219,
        221,
        230,
        231,
        233,
        249,
        252,
        278,
        279,
        280,
        315,
        319,
        321,
        322,
        373,
        374,
        375,
        380,
        408,
        435,
        437,
        438,
        441,
        462,
        602,
        608,
        906,
        908,
        909
      ],
      "uniqueUnitUpgradeId": 362,
      "unitProductionBuildings": {
        "villager": [
          "town-center"
        ],
        "scout-cavalry-line": [
          "stable"
        ],
        "archer": [
          "archery-range"
        ],
        "crossbowman": [
          "archery-range"
        ],
        "arbalest": [
          "archery-range"
        ],
        "skirmisher-line": [
          "archery-range"
        ],
        "elite-skirmisher": [
          "archery-range"
        ],
        "spearman-line": [
          "barracks"
        ],
        "pikeman": [
          "barracks"
        ],
        "halberdier": [
          "barracks"
        ],
        "knight-line": [
          "stable"
        ],
        "scorpion-line": [
          "siege-workshop"
        ],
        "battering-ram-line": [
          "siege-workshop"
        ],
        "trebuchet": [
          "castle"
        ],
        "cavalry-archer-line": [
          "archery-range"
        ],
        "militia-line": [
          "barracks"
        ],
        "chu-ko-nu-line": [
          "castle"
        ]
      },
      "unitMinAge": {
        "villager": "dark",
        "scout-cavalry-line": "feudal",
        "archer": "feudal",
        "crossbowman": "castle",
        "arbalest": "imperial",
        "skirmisher-line": "feudal",
        "elite-skirmisher": "castle",
        "spearman-line": "feudal",
        "pikeman": "castle",
        "halberdier": "imperial",
        "knight-line": "castle",
        "scorpion-line": "castle",
        "battering-ram-line": "castle",
        "trebuchet": "imperial",
        "cavalry-archer-line": "castle",
        "militia-line": "dark",
        "chu-ko-nu-line": "castle"
      },
      "researchAgeOverrides": {},
      "uniqueUnitUpgradeCost": {
        "Food": 1300,
        "Gold": 1300
      },
      "uniqueUnitProducerIds": [
        82
      ],
      "uniqueUnitUpgradeToken": "my-unique-unit-upgrade"
    },
    "byzantines": {
      "label": "Byzantines",
      "uniqueUnitId": 40,
      "eliteUniqueUnitId": 553,
      "uniqueUnitLineId": -280,
      "uniqueUnit": "cataphract-line",
      "uniqueUnitLabel": "Cataphract",
      "uniqueUnitNativeToken": "my-unique-unit-line",
      "uniqueUnitProducerId": 82,
      "uniqueUnitMinAge": 3,
      "uniqueUnitCost": {
        "Food": 70,
        "Gold": 75
      },
      "uniqueUnitTrainTime": 20,
      "uniqueTechIds": [
        61,
        464
      ],
      "uniqueTechs": [
        {
          "id": 61,
          "label": "Byzantine Logistica",
          "cost": {
            "Food": 800,
            "Gold": 600
          },
          "age": 3
        },
        {
          "id": 464,
          "label": "Byzantines Greek Fire",
          "cost": {
            "Food": 250,
            "Gold": 300
          },
          "age": 4
        }
      ],
      "requiresHouses": true,
      "foodProductionBuilding": "farm",
      "resourceDropoffBuildings": {
        "food": [
          "town-center",
          "mill"
        ],
        "wood": [
          "lumber-camp"
        ],
        "gold": [
          "mining-camp"
        ],
        "stone": [
          "mining-camp"
        ]
      },
      "sourceUnits": [
        4,
        5,
        6,
        7,
        13,
        17,
        21,
        24,
        36,
        38,
        39,
        40,
        74,
        75,
        77,
        83,
        93,
        125,
        128,
        279,
        280,
        283,
        329,
        330,
        331,
        358,
        359,
        422,
        440,
        441,
        442,
        448,
        473,
        474,
        492,
        527,
        528,
        529,
        532,
        539,
        545,
        546,
        548,
        550,
        553,
        567,
        569,
        1103,
        1104,
        1105,
        1258,
        1795,
        2626,
        2627,
        2628,
        2703,
        2704
      ],
      "sourceBuildings": [
        12,
        45,
        49,
        50,
        68,
        70,
        72,
        79,
        82,
        84,
        87,
        101,
        103,
        104,
        109,
        117,
        155,
        199,
        209,
        234,
        235,
        236,
        276,
        487,
        562,
        584,
        598,
        621,
        792
      ],
      "sourceTechnologies": [
        8,
        12,
        13,
        14,
        15,
        17,
        22,
        23,
        34,
        35,
        39,
        45,
        46,
        47,
        48,
        54,
        55,
        61,
        63,
        64,
        65,
        67,
        68,
        74,
        76,
        77,
        80,
        81,
        82,
        93,
        101,
        102,
        103,
        140,
        182,
        194,
        199,
        200,
        201,
        202,
        203,
        211,
        212,
        213,
        215,
        219,
        221,
        230,
        231,
        233,
        249,
        252,
        278,
        279,
        280,
        315,
        316,
        319,
        322,
        373,
        374,
        375,
        379,
        408,
        437,
        438,
        439,
        464,
        602,
        608,
        875,
        906,
        907,
        908,
        909
      ],
      "uniqueUnitUpgradeId": 361,
      "unitProductionBuildings": {
        "villager": [
          "town-center"
        ],
        "scout-cavalry-line": [
          "stable"
        ],
        "archer": [
          "archery-range"
        ],
        "crossbowman": [
          "archery-range"
        ],
        "arbalest": [
          "archery-range"
        ],
        "skirmisher-line": [
          "archery-range"
        ],
        "elite-skirmisher": [
          "archery-range"
        ],
        "spearman-line": [
          "barracks"
        ],
        "pikeman": [
          "barracks"
        ],
        "halberdier": [
          "barracks"
        ],
        "knight-line": [
          "stable"
        ],
        "hand-cannoneer": [
          "archery-range"
        ],
        "mangonel-line": [
          "siege-workshop"
        ],
        "scorpion-line": [
          "siege-workshop"
        ],
        "battering-ram-line": [
          "siege-workshop"
        ],
        "trebuchet": [
          "castle"
        ],
        "camel-line": [
          "stable"
        ],
        "cavalry-archer-line": [
          "archery-range"
        ],
        "militia-line": [
          "barracks"
        ],
        "cataphract-line": [
          "castle"
        ]
      },
      "unitMinAge": {
        "villager": "dark",
        "scout-cavalry-line": "feudal",
        "archer": "feudal",
        "crossbowman": "castle",
        "arbalest": "imperial",
        "skirmisher-line": "feudal",
        "elite-skirmisher": "castle",
        "spearman-line": "feudal",
        "pikeman": "castle",
        "halberdier": "imperial",
        "knight-line": "castle",
        "hand-cannoneer": "imperial",
        "mangonel-line": "castle",
        "scorpion-line": "castle",
        "battering-ram-line": "castle",
        "trebuchet": "imperial",
        "camel-line": "castle",
        "cavalry-archer-line": "castle",
        "militia-line": "dark",
        "cataphract-line": "castle"
      },
      "researchAgeOverrides": {},
      "uniqueUnitUpgradeCost": {
        "Food": 1200,
        "Gold": 800
      },
      "uniqueUnitProducerIds": [
        82
      ],
      "uniqueUnitUpgradeToken": "my-unique-unit-upgrade"
    },
    "persians": {
      "label": "Persians",
      "uniqueUnitId": 239,
      "eliteUniqueUnitId": 558,
      "uniqueUnitLineId": -270,
      "uniqueUnit": "war-elephant-line",
      "uniqueUnitLabel": "War Elephant",
      "uniqueUnitNativeToken": "my-unique-unit-line",
      "uniqueUnitProducerId": 82,
      "uniqueUnitMinAge": 3,
      "uniqueUnitCost": {
        "Food": 170,
        "Gold": 85
      },
      "uniqueUnitTrainTime": 25,
      "uniqueTechIds": [
        7,
        488
      ],
      "uniqueTechs": [
        {
          "id": 7,
          "label": "Citadels",
          "cost": {
            "Gold": 300,
            "Wood": 600
          },
          "age": 3
        },
        {
          "id": 488,
          "label": "Persians UT",
          "cost": {
            "Food": 400,
            "Gold": 300
          },
          "age": 4
        }
      ],
      "requiresHouses": true,
      "foodProductionBuilding": "farm",
      "resourceDropoffBuildings": {
        "food": [
          "town-center",
          "mill"
        ],
        "wood": [
          "lumber-camp"
        ],
        "gold": [
          "mining-camp"
        ],
        "stone": [
          "mining-camp"
        ]
      },
      "sourceUnits": [
        4,
        5,
        6,
        7,
        13,
        17,
        21,
        24,
        36,
        38,
        39,
        74,
        75,
        77,
        83,
        93,
        125,
        128,
        239,
        279,
        280,
        283,
        329,
        330,
        331,
        358,
        359,
        420,
        422,
        440,
        441,
        442,
        448,
        474,
        527,
        528,
        529,
        532,
        539,
        542,
        545,
        546,
        548,
        550,
        558,
        691,
        1103,
        1104,
        1105,
        1258,
        1813,
        2626,
        2627,
        2628
      ],
      "sourceBuildings": [
        12,
        45,
        49,
        50,
        68,
        70,
        72,
        79,
        82,
        84,
        87,
        101,
        103,
        104,
        109,
        117,
        199,
        209,
        234,
        276,
        487,
        562,
        584,
        598,
        621,
        792,
        1754
      ],
      "sourceTechnologies": [
        7,
        8,
        12,
        13,
        14,
        15,
        17,
        22,
        23,
        34,
        35,
        39,
        45,
        46,
        47,
        48,
        50,
        51,
        55,
        65,
        67,
        68,
        74,
        75,
        76,
        77,
        80,
        81,
        82,
        93,
        101,
        102,
        103,
        140,
        182,
        199,
        200,
        202,
        203,
        211,
        212,
        213,
        215,
        219,
        221,
        230,
        249,
        252,
        278,
        279,
        280,
        315,
        321,
        322,
        374,
        375,
        379,
        380,
        408,
        435,
        436,
        437,
        438,
        441,
        488,
        602,
        875,
        906,
        907,
        908,
        909,
        910
      ],
      "uniqueUnitUpgradeId": 367,
      "unitProductionBuildings": {
        "villager": [
          "town-center"
        ],
        "scout-cavalry-line": [
          "stable"
        ],
        "archer": [
          "archery-range"
        ],
        "crossbowman": [
          "archery-range"
        ],
        "skirmisher-line": [
          "archery-range"
        ],
        "elite-skirmisher": [
          "archery-range"
        ],
        "spearman-line": [
          "barracks"
        ],
        "pikeman": [
          "barracks"
        ],
        "halberdier": [
          "barracks"
        ],
        "knight-line": [
          "stable"
        ],
        "hand-cannoneer": [
          "archery-range"
        ],
        "mangonel-line": [
          "siege-workshop"
        ],
        "scorpion-line": [
          "siege-workshop"
        ],
        "battering-ram-line": [
          "siege-workshop"
        ],
        "trebuchet": [
          "castle"
        ],
        "camel-line": [
          "stable"
        ],
        "cavalry-archer-line": [
          "archery-range"
        ],
        "militia-line": [
          "barracks"
        ],
        "war-elephant-line": [
          "castle"
        ]
      },
      "unitMinAge": {
        "villager": "dark",
        "scout-cavalry-line": "feudal",
        "archer": "feudal",
        "crossbowman": "castle",
        "skirmisher-line": "feudal",
        "elite-skirmisher": "castle",
        "spearman-line": "feudal",
        "pikeman": "castle",
        "halberdier": "imperial",
        "knight-line": "castle",
        "hand-cannoneer": "imperial",
        "mangonel-line": "castle",
        "scorpion-line": "castle",
        "battering-ram-line": "castle",
        "trebuchet": "imperial",
        "camel-line": "castle",
        "cavalry-archer-line": "castle",
        "militia-line": "dark",
        "war-elephant-line": "castle"
      },
      "researchAgeOverrides": {},
      "uniqueUnitUpgradeCost": {
        "Food": 1350,
        "Gold": 800
      },
      "uniqueUnitProducerIds": [
        82
      ],
      "uniqueUnitUpgradeToken": "my-unique-unit-upgrade"
    },
    "saracens": {
      "label": "Saracens",
      "uniqueUnitId": 282,
      "eliteUniqueUnitId": 556,
      "uniqueUnitLineId": -275,
      "uniqueUnit": "mameluke-line",
      "uniqueUnitLabel": "Mameluke",
      "uniqueUnitNativeToken": "my-unique-unit-line",
      "uniqueUnitProducerId": 82,
      "uniqueUnitMinAge": 3,
      "uniqueUnitCost": {
        "Food": 55,
        "Gold": 85
      },
      "uniqueUnitTrainTime": 23,
      "uniqueTechIds": [
        454,
        28
      ],
      "uniqueTechs": [
        {
          "id": 454,
          "label": "Counterweights",
          "cost": {
            "Food": 650,
            "Gold": 500
          },
          "age": 3
        },
        {
          "id": 28,
          "label": "Bimaristan",
          "cost": {
            "Gold": 200,
            "Wood": 300
          },
          "age": 4
        }
      ],
      "requiresHouses": true,
      "foodProductionBuilding": "farm",
      "resourceDropoffBuildings": {
        "food": [
          "town-center",
          "mill"
        ],
        "wood": [
          "lumber-camp"
        ],
        "gold": [
          "mining-camp"
        ],
        "stone": [
          "mining-camp"
        ]
      },
      "sourceUnits": [
        4,
        5,
        6,
        7,
        13,
        17,
        21,
        24,
        36,
        38,
        39,
        74,
        75,
        77,
        83,
        93,
        125,
        128,
        279,
        280,
        282,
        329,
        330,
        331,
        358,
        420,
        422,
        440,
        441,
        442,
        448,
        473,
        474,
        492,
        527,
        528,
        529,
        539,
        545,
        546,
        548,
        550,
        556,
        567,
        588,
        691,
        1103,
        1104,
        1105,
        1258,
        2626,
        2627,
        2628
      ],
      "sourceBuildings": [
        12,
        45,
        49,
        50,
        68,
        70,
        72,
        79,
        82,
        84,
        87,
        101,
        103,
        104,
        109,
        117,
        155,
        199,
        209,
        234,
        235,
        276,
        487,
        562,
        584,
        598,
        621,
        792
      ],
      "sourceTechnologies": [
        8,
        13,
        14,
        17,
        22,
        23,
        28,
        34,
        35,
        39,
        45,
        46,
        47,
        48,
        50,
        55,
        63,
        65,
        67,
        68,
        74,
        75,
        76,
        77,
        80,
        81,
        82,
        93,
        101,
        102,
        103,
        140,
        182,
        194,
        199,
        200,
        201,
        202,
        203,
        211,
        212,
        213,
        215,
        219,
        221,
        230,
        231,
        233,
        249,
        252,
        278,
        280,
        315,
        316,
        319,
        321,
        322,
        374,
        375,
        377,
        379,
        408,
        435,
        436,
        437,
        438,
        439,
        441,
        454,
        602,
        608,
        875,
        906,
        907,
        908,
        909,
        910
      ],
      "uniqueUnitUpgradeId": 368,
      "unitProductionBuildings": {
        "villager": [
          "town-center"
        ],
        "scout-cavalry-line": [
          "stable"
        ],
        "archer": [
          "archery-range"
        ],
        "crossbowman": [
          "archery-range"
        ],
        "arbalest": [
          "archery-range"
        ],
        "skirmisher-line": [
          "archery-range"
        ],
        "elite-skirmisher": [
          "archery-range"
        ],
        "spearman-line": [
          "barracks"
        ],
        "pikeman": [
          "barracks"
        ],
        "knight-line": [
          "stable"
        ],
        "hand-cannoneer": [
          "archery-range"
        ],
        "mangonel-line": [
          "siege-workshop"
        ],
        "scorpion-line": [
          "siege-workshop"
        ],
        "battering-ram-line": [
          "siege-workshop"
        ],
        "trebuchet": [
          "castle"
        ],
        "camel-line": [
          "stable"
        ],
        "cavalry-archer-line": [
          "archery-range"
        ],
        "militia-line": [
          "barracks"
        ],
        "mameluke-line": [
          "castle"
        ]
      },
      "unitMinAge": {
        "villager": "dark",
        "scout-cavalry-line": "feudal",
        "archer": "feudal",
        "crossbowman": "castle",
        "arbalest": "imperial",
        "skirmisher-line": "feudal",
        "elite-skirmisher": "castle",
        "spearman-line": "feudal",
        "pikeman": "castle",
        "knight-line": "castle",
        "hand-cannoneer": "imperial",
        "mangonel-line": "castle",
        "scorpion-line": "castle",
        "battering-ram-line": "castle",
        "trebuchet": "imperial",
        "camel-line": "castle",
        "cavalry-archer-line": "castle",
        "militia-line": "dark",
        "mameluke-line": "castle"
      },
      "researchAgeOverrides": {},
      "uniqueUnitUpgradeCost": {
        "Food": 600,
        "Gold": 500
      },
      "uniqueUnitProducerIds": [
        82
      ],
      "uniqueUnitUpgradeToken": "my-unique-unit-upgrade"
    },
    "turks": {
      "label": "Turks",
      "uniqueUnitId": 46,
      "eliteUniqueUnitId": 557,
      "uniqueUnitLineId": -277,
      "uniqueUnit": "janissary-line",
      "uniqueUnitLabel": "Janissary",
      "uniqueUnitNativeToken": "my-unique-unit-line",
      "uniqueUnitProducerId": 82,
      "uniqueUnitMinAge": 3,
      "uniqueUnitCost": {
        "Food": 60,
        "Gold": 55
      },
      "uniqueUnitTrainTime": 21,
      "uniqueTechIds": [
        10,
        491
      ],
      "uniqueTechs": [
        {
          "id": 10,
          "label": "Turkish Artillery",
          "cost": {
            "Food": 600,
            "Gold": 650
          },
          "age": 3
        },
        {
          "id": 491,
          "label": "Sipahi",
          "cost": {
            "Food": 350,
            "Gold": 150
          },
          "age": 4
        }
      ],
      "requiresHouses": true,
      "foodProductionBuilding": "farm",
      "resourceDropoffBuildings": {
        "food": [
          "town-center",
          "mill"
        ],
        "wood": [
          "lumber-camp"
        ],
        "gold": [
          "mining-camp"
        ],
        "stone": [
          "mining-camp"
        ]
      },
      "sourceUnits": [
        4,
        5,
        7,
        13,
        17,
        21,
        24,
        36,
        38,
        39,
        46,
        74,
        75,
        77,
        83,
        93,
        125,
        128,
        279,
        280,
        283,
        329,
        330,
        331,
        420,
        422,
        440,
        441,
        442,
        448,
        473,
        474,
        527,
        528,
        529,
        539,
        542,
        545,
        546,
        548,
        557,
        567,
        691,
        1103,
        1104,
        1105,
        1258,
        2626,
        2627,
        2628
      ],
      "sourceBuildings": [
        12,
        45,
        49,
        50,
        68,
        70,
        72,
        79,
        82,
        84,
        87,
        101,
        103,
        104,
        109,
        117,
        155,
        199,
        209,
        234,
        235,
        236,
        276,
        487,
        562,
        584,
        598,
        621,
        792
      ],
      "sourceTechnologies": [
        8,
        10,
        13,
        14,
        15,
        17,
        22,
        23,
        34,
        35,
        39,
        45,
        46,
        47,
        48,
        50,
        51,
        54,
        55,
        63,
        64,
        65,
        67,
        68,
        74,
        75,
        76,
        77,
        80,
        81,
        82,
        93,
        101,
        102,
        103,
        140,
        182,
        194,
        199,
        200,
        201,
        202,
        203,
        211,
        212,
        213,
        215,
        219,
        221,
        231,
        249,
        252,
        278,
        280,
        315,
        316,
        319,
        321,
        322,
        373,
        374,
        375,
        379,
        380,
        408,
        435,
        436,
        437,
        438,
        439,
        491,
        602,
        608,
        906,
        907,
        908,
        909,
        910
      ],
      "uniqueUnitUpgradeId": 369,
      "unitProductionBuildings": {
        "villager": [
          "town-center"
        ],
        "scout-cavalry-line": [
          "stable"
        ],
        "archer": [
          "archery-range"
        ],
        "crossbowman": [
          "archery-range"
        ],
        "skirmisher-line": [
          "archery-range"
        ],
        "spearman-line": [
          "barracks"
        ],
        "knight-line": [
          "stable"
        ],
        "hand-cannoneer": [
          "archery-range"
        ],
        "mangonel-line": [
          "siege-workshop"
        ],
        "scorpion-line": [
          "siege-workshop"
        ],
        "battering-ram-line": [
          "siege-workshop"
        ],
        "trebuchet": [
          "castle"
        ],
        "camel-line": [
          "stable"
        ],
        "cavalry-archer-line": [
          "archery-range"
        ],
        "militia-line": [
          "barracks"
        ],
        "janissary-line": [
          "castle"
        ]
      },
      "unitMinAge": {
        "villager": "dark",
        "scout-cavalry-line": "feudal",
        "archer": "feudal",
        "crossbowman": "castle",
        "skirmisher-line": "feudal",
        "spearman-line": "feudal",
        "knight-line": "castle",
        "hand-cannoneer": "imperial",
        "mangonel-line": "castle",
        "scorpion-line": "castle",
        "battering-ram-line": "castle",
        "trebuchet": "imperial",
        "camel-line": "castle",
        "cavalry-archer-line": "castle",
        "militia-line": "dark",
        "janissary-line": "castle"
      },
      "researchAgeOverrides": {},
      "uniqueUnitUpgradeCost": {
        "Food": 850,
        "Gold": 750
      },
      "uniqueUnitProducerIds": [
        82
      ],
      "uniqueUnitUpgradeToken": "my-unique-unit-upgrade"
    },
    "vikings": {
      "label": "Vikings",
      "uniqueUnitId": 692,
      "eliteUniqueUnitId": 694,
      "uniqueUnitLineId": -281,
      "uniqueUnit": "berserk-line",
      "uniqueUnitLabel": "Berserker",
      "uniqueUnitNativeToken": "my-unique-unit-line",
      "uniqueUnitProducerId": 82,
      "uniqueUnitMinAge": 3,
      "uniqueUnitCost": {
        "Food": 65,
        "Gold": 20
      },
      "uniqueUnitTrainTime": 14,
      "uniqueTechIds": [
        49,
        463
      ],
      "uniqueTechs": [
        {
          "id": 49,
          "label": "Bogsveigar",
          "cost": {
            "Food": 650,
            "Gold": 500
          },
          "age": 3
        },
        {
          "id": 463,
          "label": "Viking Chieftains",
          "cost": {
            "Food": 600,
            "Gold": 450
          },
          "age": 4
        }
      ],
      "requiresHouses": true,
      "foodProductionBuilding": "farm",
      "resourceDropoffBuildings": {
        "food": [
          "town-center",
          "mill"
        ],
        "wood": [
          "lumber-camp"
        ],
        "gold": [
          "mining-camp"
        ],
        "stone": [
          "mining-camp"
        ]
      },
      "sourceUnits": [
        4,
        6,
        7,
        13,
        17,
        21,
        24,
        38,
        74,
        75,
        77,
        83,
        93,
        125,
        128,
        250,
        279,
        280,
        283,
        331,
        358,
        422,
        440,
        442,
        448,
        473,
        492,
        529,
        533,
        539,
        542,
        545,
        546,
        548,
        550,
        567,
        692,
        694,
        1103,
        1105,
        1258,
        2626,
        2627,
        2628,
        2633,
        2700,
        2703,
        2704
      ],
      "sourceBuildings": [
        12,
        45,
        49,
        50,
        68,
        70,
        72,
        79,
        82,
        84,
        87,
        101,
        103,
        104,
        109,
        117,
        155,
        199,
        209,
        234,
        276,
        487,
        562,
        584,
        598,
        621,
        792
      ],
      "sourceTechnologies": [
        8,
        12,
        13,
        14,
        17,
        22,
        23,
        34,
        35,
        45,
        46,
        47,
        48,
        49,
        50,
        51,
        54,
        55,
        65,
        67,
        68,
        74,
        75,
        76,
        77,
        81,
        82,
        93,
        101,
        102,
        103,
        140,
        182,
        194,
        199,
        200,
        201,
        202,
        203,
        211,
        212,
        213,
        215,
        219,
        221,
        230,
        249,
        252,
        278,
        280,
        315,
        319,
        321,
        322,
        374,
        375,
        377,
        379,
        380,
        408,
        439,
        463,
        602,
        608,
        906,
        907,
        908,
        909
      ],
      "uniqueUnitUpgradeId": 398,
      "unitProductionBuildings": {
        "villager": [
          "town-center"
        ],
        "scout-cavalry-line": [
          "stable"
        ],
        "archer": [
          "archery-range"
        ],
        "crossbowman": [
          "archery-range"
        ],
        "arbalest": [
          "archery-range"
        ],
        "skirmisher-line": [
          "archery-range"
        ],
        "elite-skirmisher": [
          "archery-range"
        ],
        "spearman-line": [
          "barracks"
        ],
        "pikeman": [
          "barracks"
        ],
        "knight-line": [
          "stable"
        ],
        "mangonel-line": [
          "siege-workshop"
        ],
        "scorpion-line": [
          "siege-workshop"
        ],
        "battering-ram-line": [
          "siege-workshop"
        ],
        "trebuchet": [
          "castle"
        ],
        "militia-line": [
          "barracks"
        ],
        "berserk-line": [
          "castle"
        ]
      },
      "unitMinAge": {
        "villager": "dark",
        "scout-cavalry-line": "feudal",
        "archer": "feudal",
        "crossbowman": "castle",
        "arbalest": "imperial",
        "skirmisher-line": "feudal",
        "elite-skirmisher": "castle",
        "spearman-line": "feudal",
        "pikeman": "castle",
        "knight-line": "castle",
        "mangonel-line": "castle",
        "scorpion-line": "castle",
        "battering-ram-line": "castle",
        "trebuchet": "imperial",
        "militia-line": "dark",
        "berserk-line": "castle"
      },
      "researchAgeOverrides": {},
      "uniqueUnitUpgradeCost": {
        "Food": 1075,
        "Gold": 475
      },
      "uniqueUnitProducerIds": [
        82
      ],
      "uniqueUnitUpgradeToken": "my-unique-unit-upgrade"
    },
    "mongols": {
      "label": "Mongols",
      "uniqueUnitId": 11,
      "eliteUniqueUnitId": 561,
      "uniqueUnitLineId": -274,
      "uniqueUnit": "mangudai-line",
      "uniqueUnitLabel": "Mangudai",
      "uniqueUnitNativeToken": "my-unique-unit-line",
      "uniqueUnitProducerId": 82,
      "uniqueUnitMinAge": 3,
      "uniqueUnitCost": {
        "Gold": 65,
        "Wood": 55
      },
      "uniqueUnitTrainTime": 26,
      "uniqueTechIds": [
        6,
        487
      ],
      "uniqueTechs": [
        {
          "id": 6,
          "label": "Mongol Siege Drill",
          "cost": {
            "Gold": 450,
            "Wood": 500
          },
          "age": 3
        },
        {
          "id": 487,
          "label": "Mongols UT",
          "cost": {
            "Gold": 150,
            "Wood": 300
          },
          "age": 4
        }
      ],
      "requiresHouses": true,
      "foodProductionBuilding": "farm",
      "resourceDropoffBuildings": {
        "food": [
          "town-center",
          "mill"
        ],
        "wood": [
          "lumber-camp"
        ],
        "gold": [
          "mining-camp"
        ],
        "stone": [
          "mining-camp"
        ]
      },
      "sourceUnits": [
        4,
        6,
        7,
        11,
        13,
        17,
        21,
        24,
        38,
        39,
        74,
        75,
        77,
        83,
        93,
        125,
        128,
        279,
        280,
        283,
        329,
        330,
        331,
        358,
        420,
        422,
        440,
        441,
        442,
        448,
        473,
        474,
        492,
        527,
        528,
        529,
        532,
        539,
        542,
        545,
        546,
        548,
        550,
        561,
        567,
        588,
        1103,
        1104,
        1105,
        1258,
        1370,
        1372,
        2626,
        2627
      ],
      "sourceBuildings": [
        12,
        45,
        49,
        50,
        68,
        70,
        72,
        79,
        82,
        84,
        87,
        101,
        103,
        104,
        109,
        117,
        155,
        199,
        209,
        234,
        276,
        487,
        562,
        584,
        598,
        621,
        792
      ],
      "sourceTechnologies": [
        6,
        8,
        13,
        14,
        17,
        22,
        23,
        34,
        35,
        39,
        45,
        46,
        47,
        48,
        50,
        55,
        65,
        67,
        68,
        74,
        75,
        76,
        77,
        81,
        82,
        93,
        101,
        102,
        103,
        140,
        182,
        194,
        199,
        200,
        201,
        202,
        203,
        211,
        212,
        213,
        215,
        249,
        252,
        278,
        279,
        280,
        315,
        319,
        321,
        322,
        373,
        374,
        377,
        379,
        408,
        435,
        436,
        437,
        439,
        441,
        487,
        602,
        906,
        907,
        908,
        909
      ],
      "uniqueUnitUpgradeId": 371,
      "unitProductionBuildings": {
        "villager": [
          "town-center"
        ],
        "scout-cavalry-line": [
          "stable"
        ],
        "archer": [
          "archery-range"
        ],
        "crossbowman": [
          "archery-range"
        ],
        "arbalest": [
          "archery-range"
        ],
        "skirmisher-line": [
          "archery-range"
        ],
        "elite-skirmisher": [
          "archery-range"
        ],
        "spearman-line": [
          "barracks"
        ],
        "pikeman": [
          "barracks"
        ],
        "knight-line": [
          "stable"
        ],
        "mangonel-line": [
          "siege-workshop"
        ],
        "scorpion-line": [
          "siege-workshop"
        ],
        "battering-ram-line": [
          "siege-workshop"
        ],
        "trebuchet": [
          "castle"
        ],
        "camel-line": [
          "stable"
        ],
        "steppe-lancer-line": [
          "stable"
        ],
        "cavalry-archer-line": [
          "archery-range"
        ],
        "militia-line": [
          "barracks"
        ],
        "mangudai-line": [
          "castle"
        ]
      },
      "unitMinAge": {
        "villager": "dark",
        "scout-cavalry-line": "feudal",
        "archer": "feudal",
        "crossbowman": "castle",
        "arbalest": "imperial",
        "skirmisher-line": "feudal",
        "elite-skirmisher": "castle",
        "spearman-line": "feudal",
        "pikeman": "castle",
        "knight-line": "castle",
        "mangonel-line": "castle",
        "scorpion-line": "castle",
        "battering-ram-line": "castle",
        "trebuchet": "imperial",
        "camel-line": "castle",
        "steppe-lancer-line": "castle",
        "cavalry-archer-line": "castle",
        "militia-line": "dark",
        "mangudai-line": "castle"
      },
      "researchAgeOverrides": {},
      "uniqueUnitUpgradeCost": {
        "Food": 1100,
        "Gold": 675
      },
      "uniqueUnitProducerIds": [
        82
      ],
      "uniqueUnitUpgradeToken": "my-unique-unit-upgrade"
    },
    "celts": {
      "label": "Celts",
      "uniqueUnitId": 232,
      "eliteUniqueUnitId": 534,
      "uniqueUnitLineId": -268,
      "uniqueUnit": "woad-raider-line",
      "uniqueUnitLabel": "Woad Raider",
      "uniqueUnitNativeToken": "my-unique-unit-line",
      "uniqueUnitProducerId": 82,
      "uniqueUnitMinAge": 3,
      "uniqueUnitCost": {
        "Food": 70,
        "Gold": 25
      },
      "uniqueUnitTrainTime": 10,
      "uniqueTechIds": [
        5,
        482
      ],
      "uniqueTechs": [
        {
          "id": 5,
          "label": "Celtic Furor Celtica",
          "cost": {
            "Food": 750,
            "Gold": 450
          },
          "age": 3
        },
        {
          "id": 482,
          "label": "Stronghold",
          "cost": {
            "Food": 250,
            "Gold": 200
          },
          "age": 4
        }
      ],
      "requiresHouses": true,
      "foodProductionBuilding": "farm",
      "resourceDropoffBuildings": {
        "food": [
          "town-center",
          "mill"
        ],
        "wood": [
          "lumber-camp"
        ],
        "gold": [
          "mining-camp"
        ],
        "stone": [
          "mining-camp"
        ]
      },
      "sourceUnits": [
        4,
        6,
        7,
        13,
        17,
        21,
        24,
        38,
        74,
        75,
        77,
        83,
        93,
        125,
        128,
        232,
        279,
        280,
        283,
        331,
        358,
        359,
        420,
        422,
        440,
        441,
        442,
        448,
        473,
        527,
        528,
        529,
        534,
        539,
        542,
        545,
        546,
        548,
        550,
        567,
        569,
        588,
        1103,
        1104,
        1105,
        1258,
        2626,
        2627,
        2628,
        2700,
        2701
      ],
      "sourceBuildings": [
        12,
        45,
        49,
        50,
        68,
        70,
        72,
        79,
        82,
        84,
        87,
        101,
        103,
        104,
        109,
        117,
        155,
        199,
        209,
        234,
        235,
        276,
        487,
        562,
        584,
        598,
        621,
        792
      ],
      "sourceTechnologies": [
        5,
        8,
        13,
        14,
        15,
        17,
        22,
        23,
        34,
        35,
        39,
        45,
        46,
        47,
        48,
        50,
        55,
        63,
        65,
        67,
        68,
        74,
        75,
        76,
        77,
        81,
        82,
        93,
        101,
        102,
        103,
        140,
        182,
        194,
        199,
        200,
        202,
        203,
        211,
        212,
        213,
        219,
        231,
        249,
        252,
        278,
        279,
        280,
        315,
        321,
        322,
        373,
        374,
        375,
        377,
        379,
        380,
        408,
        439,
        441,
        482,
        602,
        608,
        875,
        906,
        907,
        908
      ],
      "uniqueUnitUpgradeId": 370,
      "unitProductionBuildings": {
        "villager": [
          "town-center"
        ],
        "scout-cavalry-line": [
          "stable"
        ],
        "archer": [
          "archery-range"
        ],
        "crossbowman": [
          "archery-range"
        ],
        "skirmisher-line": [
          "archery-range"
        ],
        "elite-skirmisher": [
          "archery-range"
        ],
        "spearman-line": [
          "barracks"
        ],
        "pikeman": [
          "barracks"
        ],
        "halberdier": [
          "barracks"
        ],
        "knight-line": [
          "stable"
        ],
        "mangonel-line": [
          "siege-workshop"
        ],
        "scorpion-line": [
          "siege-workshop"
        ],
        "battering-ram-line": [
          "siege-workshop"
        ],
        "trebuchet": [
          "castle"
        ],
        "militia-line": [
          "barracks"
        ],
        "woad-raider-line": [
          "castle"
        ]
      },
      "unitMinAge": {
        "villager": "dark",
        "scout-cavalry-line": "feudal",
        "archer": "feudal",
        "crossbowman": "castle",
        "skirmisher-line": "feudal",
        "elite-skirmisher": "castle",
        "spearman-line": "feudal",
        "pikeman": "castle",
        "halberdier": "imperial",
        "knight-line": "castle",
        "mangonel-line": "castle",
        "scorpion-line": "castle",
        "battering-ram-line": "castle",
        "trebuchet": "imperial",
        "militia-line": "dark",
        "woad-raider-line": "castle"
      },
      "researchAgeOverrides": {},
      "uniqueUnitUpgradeCost": {
        "Food": 1000,
        "Gold": 800
      },
      "uniqueUnitProducerIds": [
        82
      ],
      "uniqueUnitUpgradeToken": "my-unique-unit-upgrade"
    },
    "spanish": {
      "label": "Spanish",
      "uniqueUnitId": 771,
      "eliteUniqueUnitId": 773,
      "uniqueUnitLineId": -263,
      "uniqueUnit": "conquistador-line",
      "uniqueUnitLabel": "Conquistador",
      "uniqueUnitNativeToken": "my-unique-unit-line",
      "uniqueUnitProducerId": 82,
      "uniqueUnitMinAge": 3,
      "uniqueUnitCost": {
        "Food": 75,
        "Gold": 60
      },
      "uniqueUnitTrainTime": 26,
      "uniqueTechIds": [
        440,
        492
      ],
      "uniqueTechs": [
        {
          "id": 440,
          "label": "Spanish Supremacy",
          "cost": {
            "Food": 400,
            "Gold": 250
          },
          "age": 3
        },
        {
          "id": 492,
          "label": "Spanish UT",
          "cost": {
            "Food": 100,
            "Gold": 300
          },
          "age": 4
        }
      ],
      "requiresHouses": true,
      "foodProductionBuilding": "farm",
      "resourceDropoffBuildings": {
        "food": [
          "town-center",
          "mill"
        ],
        "wood": [
          "lumber-camp"
        ],
        "gold": [
          "mining-camp"
        ],
        "stone": [
          "mining-camp"
        ]
      },
      "sourceUnits": [
        4,
        5,
        6,
        7,
        13,
        17,
        21,
        36,
        38,
        74,
        75,
        77,
        83,
        93,
        125,
        128,
        279,
        280,
        283,
        331,
        358,
        359,
        420,
        422,
        440,
        441,
        442,
        448,
        473,
        527,
        528,
        529,
        532,
        539,
        545,
        546,
        548,
        550,
        567,
        569,
        691,
        771,
        773,
        775,
        1103,
        1104,
        1105,
        1258,
        2626,
        2627,
        2628,
        2700,
        2701
      ],
      "sourceBuildings": [
        12,
        45,
        49,
        50,
        68,
        70,
        72,
        79,
        82,
        84,
        87,
        101,
        103,
        104,
        109,
        117,
        155,
        199,
        209,
        234,
        235,
        236,
        276,
        487,
        562,
        584,
        598,
        621,
        792
      ],
      "sourceTechnologies": [
        8,
        13,
        14,
        15,
        17,
        22,
        23,
        34,
        35,
        39,
        45,
        46,
        47,
        48,
        50,
        51,
        55,
        63,
        64,
        65,
        67,
        68,
        74,
        75,
        76,
        77,
        80,
        81,
        82,
        93,
        101,
        102,
        103,
        140,
        194,
        199,
        200,
        201,
        202,
        203,
        211,
        212,
        213,
        215,
        219,
        221,
        230,
        231,
        233,
        249,
        252,
        278,
        279,
        280,
        315,
        316,
        319,
        321,
        322,
        373,
        374,
        375,
        379,
        408,
        435,
        437,
        438,
        439,
        440,
        441,
        492,
        602,
        608,
        875,
        906,
        907,
        908,
        909
      ],
      "uniqueUnitUpgradeId": 60,
      "unitProductionBuildings": {
        "villager": [
          "town-center"
        ],
        "scout-cavalry-line": [
          "stable"
        ],
        "archer": [
          "archery-range"
        ],
        "skirmisher-line": [
          "archery-range"
        ],
        "elite-skirmisher": [
          "archery-range"
        ],
        "spearman-line": [
          "barracks"
        ],
        "pikeman": [
          "barracks"
        ],
        "halberdier": [
          "barracks"
        ],
        "knight-line": [
          "stable"
        ],
        "hand-cannoneer": [
          "archery-range"
        ],
        "mangonel-line": [
          "siege-workshop"
        ],
        "scorpion-line": [
          "siege-workshop"
        ],
        "battering-ram-line": [
          "siege-workshop"
        ],
        "trebuchet": [
          "castle"
        ],
        "militia-line": [
          "barracks"
        ],
        "conquistador-line": [
          "castle"
        ]
      },
      "unitMinAge": {
        "villager": "dark",
        "scout-cavalry-line": "feudal",
        "archer": "feudal",
        "skirmisher-line": "feudal",
        "elite-skirmisher": "castle",
        "spearman-line": "feudal",
        "pikeman": "castle",
        "halberdier": "imperial",
        "knight-line": "castle",
        "hand-cannoneer": "imperial",
        "mangonel-line": "castle",
        "scorpion-line": "castle",
        "battering-ram-line": "castle",
        "trebuchet": "imperial",
        "militia-line": "dark",
        "conquistador-line": "castle"
      },
      "researchAgeOverrides": {},
      "uniqueUnitUpgradeCost": {
        "Food": 900,
        "Gold": 600
      },
      "uniqueUnitProducerIds": [
        82
      ],
      "uniqueUnitUpgradeToken": "my-unique-unit-upgrade"
    },
    "aztecs": {
      "label": "Aztecs",
      "uniqueUnitId": 725,
      "eliteUniqueUnitId": 726,
      "uniqueUnitLineId": -267,
      "uniqueUnit": "jaguar-warrior-line",
      "uniqueUnitLabel": "Jaguar Warrior",
      "uniqueUnitNativeToken": "my-unique-unit-line",
      "uniqueUnitProducerId": 82,
      "uniqueUnitMinAge": 3,
      "uniqueUnitCost": {
        "Food": 60,
        "Gold": 30
      },
      "uniqueUnitTrainTime": 12,
      "uniqueTechIds": [
        24,
        460
      ],
      "uniqueTechs": [
        {
          "id": 24,
          "label": "Aztec Garland Wars",
          "cost": {
            "Food": 450,
            "Gold": 750
          },
          "age": 3
        },
        {
          "id": 460,
          "label": "Aztec Sacrifice",
          "cost": {
            "Food": 400,
            "Gold": 350
          },
          "age": 4
        }
      ],
      "requiresHouses": true,
      "foodProductionBuilding": "farm",
      "resourceDropoffBuildings": {
        "food": [
          "town-center",
          "mill"
        ],
        "wood": [
          "lumber-camp"
        ],
        "gold": [
          "mining-camp"
        ],
        "stone": [
          "mining-camp"
        ]
      },
      "sourceUnits": [
        4,
        6,
        7,
        13,
        17,
        21,
        24,
        74,
        75,
        77,
        83,
        93,
        125,
        128,
        279,
        280,
        331,
        358,
        422,
        440,
        473,
        492,
        527,
        529,
        532,
        539,
        545,
        548,
        550,
        567,
        588,
        725,
        726,
        751,
        752,
        753,
        1103,
        1104,
        1105,
        1258,
        2626,
        2627,
        2628,
        2633
      ],
      "sourceBuildings": [
        12,
        45,
        49,
        50,
        68,
        70,
        72,
        79,
        82,
        84,
        87,
        103,
        104,
        109,
        117,
        155,
        199,
        209,
        234,
        276,
        487,
        562,
        584,
        598,
        621,
        792
      ],
      "sourceTechnologies": [
        8,
        12,
        13,
        14,
        17,
        22,
        23,
        24,
        34,
        35,
        45,
        46,
        47,
        48,
        54,
        55,
        65,
        67,
        68,
        74,
        75,
        76,
        77,
        93,
        101,
        102,
        103,
        140,
        182,
        194,
        199,
        200,
        201,
        202,
        203,
        211,
        212,
        213,
        215,
        230,
        231,
        233,
        249,
        252,
        278,
        279,
        280,
        315,
        316,
        319,
        321,
        322,
        373,
        374,
        377,
        380,
        408,
        438,
        439,
        441,
        460,
        602,
        608,
        875,
        906,
        908
      ],
      "uniqueUnitUpgradeId": 432,
      "unitProductionBuildings": {
        "villager": [
          "town-center"
        ],
        "archer": [
          "archery-range"
        ],
        "crossbowman": [
          "archery-range"
        ],
        "arbalest": [
          "archery-range"
        ],
        "skirmisher-line": [
          "archery-range"
        ],
        "elite-skirmisher": [
          "archery-range"
        ],
        "spearman-line": [
          "barracks"
        ],
        "pikeman": [
          "barracks"
        ],
        "mangonel-line": [
          "siege-workshop"
        ],
        "scorpion-line": [
          "siege-workshop"
        ],
        "battering-ram-line": [
          "siege-workshop"
        ],
        "trebuchet": [
          "castle"
        ],
        "eagle-warrior-line": [
          "barracks"
        ],
        "militia-line": [
          "barracks"
        ],
        "jaguar-warrior-line": [
          "castle"
        ]
      },
      "unitMinAge": {
        "villager": "dark",
        "archer": "feudal",
        "crossbowman": "castle",
        "arbalest": "imperial",
        "skirmisher-line": "feudal",
        "elite-skirmisher": "castle",
        "spearman-line": "feudal",
        "pikeman": "castle",
        "mangonel-line": "castle",
        "scorpion-line": "castle",
        "battering-ram-line": "castle",
        "trebuchet": "imperial",
        "eagle-warrior-line": "feudal",
        "militia-line": "dark",
        "jaguar-warrior-line": "castle"
      },
      "researchAgeOverrides": {},
      "uniqueUnitUpgradeCost": {
        "Food": 1000,
        "Gold": 500
      },
      "uniqueUnitProducerIds": [
        82
      ],
      "uniqueUnitUpgradeToken": "my-unique-unit-upgrade"
    },
    "mayans": {
      "label": "Mayans",
      "uniqueUnitId": 763,
      "eliteUniqueUnitId": 765,
      "uniqueUnitLineId": -265,
      "uniqueUnit": "plumed-archer-line",
      "uniqueUnitLabel": "Plumed Archer",
      "uniqueUnitNativeToken": "my-unique-unit-line",
      "uniqueUnitProducerId": 82,
      "uniqueUnitMinAge": 3,
      "uniqueUnitCost": {
        "Gold": 55,
        "Wood": 55
      },
      "uniqueUnitTrainTime": 16,
      "uniqueTechIds": [
        4,
        485
      ],
      "uniqueTechs": [
        {
          "id": 4,
          "label": "Mayan El Dorado",
          "cost": {
            "Food": 750,
            "Gold": 450
          },
          "age": 3
        },
        {
          "id": 485,
          "label": "Mayans UT",
          "cost": {
            "Food": 300,
            "Gold": 300
          },
          "age": 4
        }
      ],
      "requiresHouses": true,
      "foodProductionBuilding": "farm",
      "resourceDropoffBuildings": {
        "food": [
          "town-center",
          "mill"
        ],
        "wood": [
          "lumber-camp"
        ],
        "gold": [
          "mining-camp"
        ],
        "stone": [
          "mining-camp"
        ]
      },
      "sourceUnits": [
        4,
        6,
        7,
        13,
        17,
        21,
        24,
        74,
        75,
        77,
        83,
        93,
        125,
        128,
        279,
        280,
        331,
        358,
        359,
        422,
        440,
        442,
        473,
        492,
        527,
        528,
        529,
        532,
        539,
        542,
        545,
        548,
        550,
        751,
        752,
        753,
        763,
        765,
        1103,
        1104,
        1105,
        1258,
        2626,
        2627,
        2628,
        2633
      ],
      "sourceBuildings": [
        12,
        45,
        49,
        50,
        68,
        70,
        72,
        79,
        82,
        84,
        87,
        103,
        104,
        109,
        117,
        155,
        199,
        209,
        234,
        235,
        276,
        487,
        562,
        584,
        598,
        621,
        792
      ],
      "sourceTechnologies": [
        4,
        8,
        12,
        13,
        14,
        15,
        17,
        22,
        23,
        34,
        35,
        45,
        46,
        47,
        48,
        50,
        51,
        54,
        55,
        63,
        65,
        67,
        68,
        74,
        75,
        76,
        77,
        93,
        101,
        102,
        103,
        140,
        194,
        199,
        200,
        201,
        202,
        203,
        211,
        212,
        213,
        215,
        219,
        221,
        230,
        231,
        249,
        252,
        278,
        279,
        280,
        315,
        319,
        321,
        322,
        373,
        374,
        379,
        380,
        408,
        437,
        438,
        439,
        441,
        485,
        602,
        906,
        908
      ],
      "uniqueUnitUpgradeId": 27,
      "unitProductionBuildings": {
        "villager": [
          "town-center"
        ],
        "archer": [
          "archery-range"
        ],
        "crossbowman": [
          "archery-range"
        ],
        "arbalest": [
          "archery-range"
        ],
        "skirmisher-line": [
          "archery-range"
        ],
        "elite-skirmisher": [
          "archery-range"
        ],
        "spearman-line": [
          "barracks"
        ],
        "pikeman": [
          "barracks"
        ],
        "halberdier": [
          "barracks"
        ],
        "mangonel-line": [
          "siege-workshop"
        ],
        "scorpion-line": [
          "siege-workshop"
        ],
        "battering-ram-line": [
          "siege-workshop"
        ],
        "trebuchet": [
          "castle"
        ],
        "eagle-warrior-line": [
          "barracks"
        ],
        "militia-line": [
          "barracks"
        ],
        "plumed-archer-line": [
          "castle"
        ]
      },
      "unitMinAge": {
        "villager": "dark",
        "archer": "feudal",
        "crossbowman": "castle",
        "arbalest": "imperial",
        "skirmisher-line": "feudal",
        "elite-skirmisher": "castle",
        "spearman-line": "feudal",
        "pikeman": "castle",
        "halberdier": "imperial",
        "mangonel-line": "castle",
        "scorpion-line": "castle",
        "battering-ram-line": "castle",
        "trebuchet": "imperial",
        "eagle-warrior-line": "feudal",
        "militia-line": "dark",
        "plumed-archer-line": "castle"
      },
      "researchAgeOverrides": {},
      "uniqueUnitUpgradeCost": {
        "Food": 700,
        "Wood": 1000
      },
      "uniqueUnitProducerIds": [
        82
      ],
      "uniqueUnitUpgradeToken": "my-unique-unit-upgrade"
    },
    "huns": {
      "label": "Huns",
      "uniqueUnitId": 755,
      "eliteUniqueUnitId": 757,
      "uniqueUnitLineId": -264,
      "uniqueUnit": "tarkan-line",
      "uniqueUnitLabel": "Tarkan",
      "uniqueUnitNativeToken": "my-unique-unit-line",
      "uniqueUnitProducerId": 101,
      "uniqueUnitMinAge": 3,
      "uniqueUnitCost": {
        "Food": 60,
        "Gold": 60
      },
      "uniqueUnitTrainTime": 14,
      "uniqueTechIds": [
        21,
        483
      ],
      "uniqueTechs": [
        {
          "id": 21,
          "label": "Hun Atheism",
          "cost": {
            "Food": 500,
            "Wood": 300
          },
          "age": 3
        },
        {
          "id": 483,
          "label": "Huns UT",
          "cost": {
            "Gold": 200,
            "Wood": 300
          },
          "age": 4
        }
      ],
      "requiresHouses": false,
      "foodProductionBuilding": "farm",
      "resourceDropoffBuildings": {
        "food": [
          "town-center",
          "mill"
        ],
        "wood": [
          "lumber-camp"
        ],
        "gold": [
          "mining-camp"
        ],
        "stone": [
          "mining-camp"
        ]
      },
      "sourceUnits": [
        4,
        6,
        7,
        13,
        17,
        21,
        24,
        38,
        39,
        74,
        75,
        77,
        83,
        93,
        125,
        128,
        279,
        280,
        283,
        331,
        358,
        359,
        422,
        440,
        441,
        442,
        448,
        473,
        474,
        527,
        528,
        529,
        539,
        545,
        546,
        548,
        569,
        755,
        757,
        886,
        887,
        1103,
        1104,
        1105,
        1258,
        1795,
        2626,
        2627
      ],
      "sourceBuildings": [
        12,
        45,
        49,
        50,
        68,
        72,
        79,
        82,
        84,
        87,
        101,
        103,
        104,
        109,
        117,
        199,
        209,
        276,
        487,
        562,
        584,
        598,
        621,
        792
      ],
      "sourceTechnologies": [
        8,
        13,
        14,
        15,
        17,
        21,
        22,
        23,
        34,
        35,
        39,
        45,
        46,
        47,
        48,
        50,
        55,
        65,
        67,
        68,
        74,
        75,
        76,
        80,
        81,
        82,
        93,
        101,
        102,
        103,
        182,
        199,
        200,
        201,
        202,
        203,
        211,
        212,
        213,
        215,
        221,
        231,
        233,
        249,
        252,
        278,
        280,
        315,
        319,
        321,
        322,
        374,
        375,
        408,
        435,
        436,
        437,
        439,
        483,
        602,
        906,
        907,
        908
      ],
      "uniqueUnitUpgradeId": 2,
      "unitProductionBuildings": {
        "villager": [
          "town-center"
        ],
        "scout-cavalry-line": [
          "stable"
        ],
        "archer": [
          "archery-range"
        ],
        "crossbowman": [
          "archery-range"
        ],
        "skirmisher-line": [
          "archery-range"
        ],
        "elite-skirmisher": [
          "archery-range"
        ],
        "spearman-line": [
          "barracks"
        ],
        "pikeman": [
          "barracks"
        ],
        "halberdier": [
          "barracks"
        ],
        "knight-line": [
          "stable"
        ],
        "mangonel-line": [
          "siege-workshop"
        ],
        "scorpion-line": [
          "siege-workshop"
        ],
        "battering-ram-line": [
          "siege-workshop"
        ],
        "trebuchet": [
          "castle"
        ],
        "cavalry-archer-line": [
          "archery-range"
        ],
        "militia-line": [
          "barracks"
        ],
        "tarkan-line": [
          "stable",
          "castle"
        ]
      },
      "unitMinAge": {
        "villager": "dark",
        "scout-cavalry-line": "feudal",
        "archer": "feudal",
        "crossbowman": "castle",
        "skirmisher-line": "feudal",
        "elite-skirmisher": "castle",
        "spearman-line": "feudal",
        "pikeman": "castle",
        "halberdier": "imperial",
        "knight-line": "castle",
        "mangonel-line": "castle",
        "scorpion-line": "castle",
        "battering-ram-line": "castle",
        "trebuchet": "imperial",
        "cavalry-archer-line": "castle",
        "militia-line": "dark",
        "tarkan-line": "castle"
      },
      "researchAgeOverrides": {},
      "uniqueUnitUpgradeCost": {
        "Food": 1000,
        "Gold": 500
      },
      "uniqueUnitProducerIds": [
        101,
        82
      ],
      "uniqueUnitUpgradeToken": "my-unique-unit-upgrade"
    },
    "koreans": {
      "label": "Koreans",
      "uniqueUnitId": 827,
      "eliteUniqueUnitId": 829,
      "uniqueUnitLineId": -269,
      "uniqueUnit": "war-wagon-line",
      "uniqueUnitLabel": "War Wagon",
      "uniqueUnitNativeToken": "my-unique-unit-line",
      "uniqueUnitProducerId": 82,
      "uniqueUnitMinAge": 3,
      "uniqueUnitCost": {
        "Gold": 60,
        "Wood": 200
      },
      "uniqueUnitTrainTime": 21,
      "uniqueTechIds": [
        445,
        486
      ],
      "uniqueTechs": [
        {
          "id": 445,
          "label": "Korean catapults",
          "cost": {
            "Food": 1100,
            "Gold": 800
          },
          "age": 3
        },
        {
          "id": 486,
          "label": "Koreans UT",
          "cost": {
            "Food": 300,
            "Wood": 300
          },
          "age": 4
        }
      ],
      "requiresHouses": true,
      "foodProductionBuilding": "farm",
      "resourceDropoffBuildings": {
        "food": [
          "town-center",
          "mill"
        ],
        "wood": [
          "lumber-camp"
        ],
        "gold": [
          "mining-camp"
        ],
        "stone": [
          "mining-camp"
        ]
      },
      "sourceUnits": [
        4,
        5,
        6,
        7,
        13,
        17,
        21,
        24,
        36,
        38,
        39,
        74,
        75,
        77,
        83,
        93,
        125,
        128,
        279,
        283,
        331,
        358,
        359,
        420,
        422,
        440,
        441,
        442,
        448,
        473,
        474,
        492,
        529,
        532,
        539,
        545,
        546,
        567,
        691,
        827,
        829,
        831,
        832,
        1103,
        1105,
        1258,
        1901,
        1903,
        1904,
        1907,
        2626,
        2627,
        2628
      ],
      "sourceBuildings": [
        12,
        45,
        49,
        50,
        68,
        70,
        72,
        79,
        82,
        84,
        87,
        101,
        103,
        104,
        109,
        117,
        155,
        199,
        209,
        234,
        235,
        236,
        276,
        487,
        562,
        584,
        598,
        621,
        792
      ],
      "sourceTechnologies": [
        8,
        13,
        14,
        15,
        17,
        22,
        23,
        34,
        35,
        39,
        45,
        46,
        47,
        48,
        50,
        51,
        54,
        55,
        63,
        64,
        65,
        67,
        68,
        74,
        76,
        77,
        81,
        82,
        93,
        101,
        102,
        103,
        140,
        182,
        194,
        199,
        200,
        201,
        202,
        203,
        211,
        212,
        213,
        215,
        219,
        221,
        230,
        231,
        249,
        252,
        278,
        279,
        280,
        315,
        322,
        373,
        374,
        375,
        377,
        380,
        408,
        437,
        438,
        441,
        445,
        486,
        602,
        608,
        906,
        907,
        908,
        909,
        910
      ],
      "uniqueUnitUpgradeId": 450,
      "unitProductionBuildings": {
        "villager": [
          "town-center"
        ],
        "scout-cavalry-line": [
          "stable"
        ],
        "archer": [
          "archery-range"
        ],
        "crossbowman": [
          "archery-range"
        ],
        "arbalest": [
          "archery-range"
        ],
        "skirmisher-line": [
          "archery-range"
        ],
        "elite-skirmisher": [
          "archery-range"
        ],
        "spearman-line": [
          "barracks"
        ],
        "pikeman": [
          "barracks"
        ],
        "halberdier": [
          "barracks"
        ],
        "knight-line": [
          "stable"
        ],
        "hand-cannoneer": [
          "archery-range"
        ],
        "scorpion-line": [
          "siege-workshop"
        ],
        "battering-ram-line": [
          "siege-workshop"
        ],
        "trebuchet": [
          "castle"
        ],
        "cavalry-archer-line": [
          "archery-range"
        ],
        "militia-line": [
          "barracks"
        ],
        "war-wagon-line": [
          "castle"
        ]
      },
      "unitMinAge": {
        "villager": "dark",
        "scout-cavalry-line": "feudal",
        "archer": "feudal",
        "crossbowman": "castle",
        "arbalest": "imperial",
        "skirmisher-line": "feudal",
        "elite-skirmisher": "castle",
        "spearman-line": "feudal",
        "pikeman": "castle",
        "halberdier": "imperial",
        "knight-line": "castle",
        "hand-cannoneer": "imperial",
        "scorpion-line": "castle",
        "battering-ram-line": "castle",
        "trebuchet": "imperial",
        "cavalry-archer-line": "castle",
        "militia-line": "dark",
        "war-wagon-line": "castle"
      },
      "researchAgeOverrides": {},
      "uniqueUnitUpgradeCost": {
        "Gold": 800,
        "Wood": 1000
      },
      "uniqueUnitProducerIds": [
        82
      ],
      "uniqueUnitUpgradeToken": "my-unique-unit-upgrade"
    },
    "italians": {
      "label": "Italians",
      "uniqueUnitId": 866,
      "eliteUniqueUnitId": 868,
      "uniqueUnitLineId": -262,
      "uniqueUnit": "genoese-crossbowman-line",
      "uniqueUnitLabel": "Genoese Crossbow",
      "uniqueUnitNativeToken": "my-unique-unit-line",
      "uniqueUnitProducerId": 82,
      "uniqueUnitMinAge": 3,
      "uniqueUnitCost": {
        "Gold": 40,
        "Wood": 45
      },
      "uniqueUnitTrainTime": 14,
      "uniqueTechIds": [
        499,
        494
      ],
      "uniqueTechs": [
        {
          "id": 499,
          "label": "Silk Route",
          "cost": {
            "Food": 250,
            "Gold": 250
          },
          "age": 3
        },
        {
          "id": 494,
          "label": "Technology 494",
          "cost": {},
          "age": 4
        }
      ],
      "requiresHouses": true,
      "foodProductionBuilding": "farm",
      "resourceDropoffBuildings": {
        "food": [
          "town-center",
          "mill"
        ],
        "wood": [
          "lumber-camp"
        ],
        "gold": [
          "mining-camp"
        ],
        "stone": [
          "mining-camp"
        ]
      },
      "sourceUnits": [
        4,
        5,
        6,
        7,
        13,
        17,
        21,
        24,
        36,
        38,
        74,
        75,
        77,
        83,
        93,
        125,
        128,
        279,
        280,
        283,
        331,
        358,
        420,
        422,
        440,
        441,
        442,
        448,
        473,
        492,
        527,
        529,
        532,
        539,
        545,
        546,
        550,
        567,
        691,
        866,
        868,
        882,
        1103,
        1104,
        1105,
        1258,
        2626,
        2627,
        2628,
        2700
      ],
      "sourceBuildings": [
        12,
        45,
        49,
        50,
        68,
        70,
        72,
        79,
        82,
        84,
        87,
        101,
        103,
        104,
        109,
        117,
        155,
        199,
        209,
        234,
        235,
        236,
        276,
        487,
        562,
        584,
        598,
        621,
        792
      ],
      "sourceTechnologies": [
        8,
        12,
        13,
        14,
        15,
        17,
        22,
        23,
        34,
        35,
        39,
        45,
        46,
        47,
        48,
        50,
        51,
        54,
        55,
        63,
        64,
        65,
        67,
        68,
        74,
        75,
        76,
        77,
        80,
        81,
        82,
        93,
        101,
        102,
        103,
        140,
        194,
        199,
        200,
        201,
        202,
        203,
        211,
        212,
        213,
        215,
        219,
        221,
        230,
        231,
        233,
        249,
        252,
        278,
        279,
        280,
        315,
        316,
        319,
        322,
        373,
        374,
        375,
        379,
        380,
        408,
        435,
        437,
        438,
        441,
        499,
        602,
        608,
        902,
        906,
        907,
        908,
        909,
        910
      ],
      "uniqueUnitUpgradeId": 468,
      "unitProductionBuildings": {
        "villager": [
          "town-center"
        ],
        "scout-cavalry-line": [
          "stable"
        ],
        "archer": [
          "archery-range"
        ],
        "crossbowman": [
          "archery-range"
        ],
        "arbalest": [
          "archery-range"
        ],
        "skirmisher-line": [
          "archery-range"
        ],
        "elite-skirmisher": [
          "archery-range"
        ],
        "spearman-line": [
          "barracks"
        ],
        "pikeman": [
          "barracks"
        ],
        "knight-line": [
          "stable"
        ],
        "hand-cannoneer": [
          "archery-range"
        ],
        "mangonel-line": [
          "siege-workshop"
        ],
        "scorpion-line": [
          "siege-workshop"
        ],
        "battering-ram-line": [
          "siege-workshop"
        ],
        "trebuchet": [
          "castle"
        ],
        "militia-line": [
          "barracks"
        ],
        "genoese-crossbowman-line": [
          "castle"
        ]
      },
      "unitMinAge": {
        "villager": "dark",
        "scout-cavalry-line": "feudal",
        "archer": "feudal",
        "crossbowman": "castle",
        "arbalest": "imperial",
        "skirmisher-line": "feudal",
        "elite-skirmisher": "castle",
        "spearman-line": "feudal",
        "pikeman": "castle",
        "knight-line": "castle",
        "hand-cannoneer": "imperial",
        "mangonel-line": "castle",
        "scorpion-line": "castle",
        "battering-ram-line": "castle",
        "trebuchet": "imperial",
        "militia-line": "dark",
        "genoese-crossbowman-line": "castle"
      },
      "researchAgeOverrides": {},
      "uniqueUnitUpgradeCost": {
        "Food": 900,
        "Gold": 750
      },
      "uniqueUnitProducerIds": [
        82
      ],
      "uniqueUnitUpgradeToken": "my-unique-unit-upgrade"
    },
    "hindustanis": {
      "label": "Hindustanis",
      "uniqueUnitId": 1747,
      "eliteUniqueUnitId": 1749,
      "uniqueUnitLineId": -230,
      "uniqueUnit": "ghulam-line",
      "uniqueUnitLabel": "Ghulam",
      "uniqueUnitNativeToken": "my-unique-unit-line",
      "uniqueUnitProducerId": 82,
      "uniqueUnitMinAge": 3,
      "uniqueUnitCost": {
        "Food": 30,
        "Gold": 45
      },
      "uniqueUnitTrainTime": 12,
      "uniqueTechIds": [
        507,
        506
      ],
      "uniqueTechs": [
        {
          "id": 507,
          "label": "Indians UT2",
          "cost": {
            "Food": 500,
            "Gold": 650
          },
          "age": 3
        },
        {
          "id": 506,
          "label": "Indians UT",
          "cost": {
            "Food": 250,
            "Wood": 200
          },
          "age": 4
        }
      ],
      "requiresHouses": true,
      "foodProductionBuilding": "farm",
      "resourceDropoffBuildings": {
        "food": [
          "town-center",
          "mill"
        ],
        "wood": [
          "lumber-camp"
        ],
        "gold": [
          "mining-camp"
        ],
        "stone": [
          "mining-camp"
        ]
      },
      "sourceUnits": [
        4,
        5,
        6,
        7,
        13,
        17,
        21,
        24,
        36,
        39,
        74,
        75,
        77,
        83,
        93,
        125,
        128,
        207,
        279,
        280,
        329,
        330,
        331,
        358,
        420,
        440,
        441,
        442,
        448,
        473,
        474,
        527,
        529,
        539,
        545,
        546,
        550,
        567,
        691,
        1103,
        1104,
        1105,
        1744,
        1746,
        1747,
        1749,
        2626,
        2627,
        2628
      ],
      "sourceBuildings": [
        12,
        45,
        49,
        50,
        68,
        70,
        72,
        79,
        82,
        84,
        87,
        101,
        103,
        104,
        109,
        117,
        155,
        199,
        209,
        234,
        276,
        487,
        562,
        584,
        598,
        621,
        792,
        1754
      ],
      "sourceTechnologies": [
        8,
        13,
        14,
        17,
        22,
        23,
        34,
        35,
        39,
        45,
        46,
        47,
        48,
        50,
        55,
        65,
        67,
        68,
        74,
        75,
        76,
        80,
        81,
        82,
        93,
        101,
        102,
        103,
        140,
        182,
        194,
        199,
        200,
        201,
        202,
        203,
        211,
        212,
        213,
        215,
        219,
        221,
        230,
        231,
        233,
        249,
        252,
        278,
        279,
        280,
        315,
        316,
        322,
        374,
        377,
        379,
        408,
        435,
        437,
        438,
        441,
        506,
        507,
        602,
        906,
        907,
        908
      ],
      "uniqueUnitUpgradeId": 840,
      "unitProductionBuildings": {
        "villager": [
          "town-center"
        ],
        "scout-cavalry-line": [
          "stable"
        ],
        "archer": [
          "archery-range"
        ],
        "crossbowman": [
          "archery-range"
        ],
        "skirmisher-line": [
          "archery-range"
        ],
        "elite-skirmisher": [
          "archery-range"
        ],
        "spearman-line": [
          "barracks"
        ],
        "pikeman": [
          "barracks"
        ],
        "hand-cannoneer": [
          "archery-range"
        ],
        "mangonel-line": [
          "siege-workshop"
        ],
        "scorpion-line": [
          "siege-workshop"
        ],
        "trebuchet": [
          "castle"
        ],
        "camel-line": [
          "stable"
        ],
        "cavalry-archer-line": [
          "archery-range"
        ],
        "militia-line": [
          "barracks"
        ],
        "ghulam-line": [
          "castle"
        ]
      },
      "unitMinAge": {
        "villager": "dark",
        "scout-cavalry-line": "feudal",
        "archer": "feudal",
        "crossbowman": "castle",
        "skirmisher-line": "feudal",
        "elite-skirmisher": "castle",
        "spearman-line": "feudal",
        "pikeman": "castle",
        "hand-cannoneer": "imperial",
        "mangonel-line": "castle",
        "scorpion-line": "castle",
        "trebuchet": "imperial",
        "camel-line": "castle",
        "cavalry-archer-line": "castle",
        "militia-line": "dark",
        "ghulam-line": "castle"
      },
      "researchAgeOverrides": {},
      "uniqueUnitUpgradeCost": {
        "Food": 950,
        "Gold": 575
      },
      "uniqueUnitProducerIds": [
        82
      ],
      "uniqueUnitUpgradeToken": "my-unique-unit-upgrade"
    },
    "incas": {
      "label": "Incas",
      "uniqueUnitId": 879,
      "eliteUniqueUnitId": 881,
      "uniqueUnitLineId": -258,
      "uniqueUnit": "kamayuk-line",
      "uniqueUnitLabel": "Kamayuk",
      "uniqueUnitNativeToken": "my-unique-unit-line",
      "uniqueUnitProducerId": 82,
      "uniqueUnitMinAge": 3,
      "uniqueUnitCost": {
        "Food": 70,
        "Gold": 30
      },
      "uniqueUnitTrainTime": 10,
      "uniqueTechIds": [
        517,
        516
      ],
      "uniqueTechs": [
        {
          "id": 517,
          "label": "Indians UT",
          "cost": {
            "Food": 600,
            "Gold": 600
          },
          "age": 3
        },
        {
          "id": 516,
          "label": "Incas UT",
          "cost": {
            "Food": 200,
            "Gold": 300
          },
          "age": 4
        }
      ],
      "requiresHouses": true,
      "foodProductionBuilding": "farm",
      "resourceDropoffBuildings": {
        "food": [
          "town-center",
          "mill",
          "settlement"
        ],
        "wood": [
          "settlement"
        ],
        "gold": [
          "settlement"
        ],
        "stone": [
          "settlement"
        ]
      },
      "sourceUnits": [
        4,
        6,
        7,
        13,
        17,
        21,
        24,
        83,
        93,
        125,
        128,
        185,
        279,
        280,
        331,
        358,
        359,
        422,
        440,
        442,
        492,
        527,
        529,
        532,
        539,
        542,
        545,
        548,
        550,
        879,
        881,
        1103,
        1104,
        1105,
        1258,
        2550,
        2552,
        2554,
        2588,
        2626,
        2627,
        2628,
        2633
      ],
      "sourceBuildings": [
        12,
        45,
        49,
        50,
        70,
        72,
        79,
        82,
        84,
        87,
        103,
        104,
        109,
        117,
        155,
        199,
        209,
        234,
        235,
        276,
        487,
        598,
        621,
        792,
        2556
      ],
      "sourceTechnologies": [
        8,
        12,
        13,
        14,
        15,
        17,
        22,
        23,
        34,
        35,
        45,
        46,
        47,
        48,
        50,
        54,
        55,
        63,
        65,
        67,
        68,
        74,
        75,
        76,
        77,
        93,
        101,
        102,
        103,
        140,
        182,
        194,
        199,
        200,
        201,
        202,
        203,
        211,
        212,
        213,
        215,
        219,
        230,
        231,
        233,
        249,
        278,
        279,
        280,
        315,
        316,
        321,
        322,
        373,
        374,
        375,
        377,
        379,
        380,
        408,
        437,
        438,
        439,
        441,
        516,
        517,
        602,
        608,
        906,
        908
      ],
      "uniqueUnitUpgradeId": 509,
      "unitProductionBuildings": {
        "villager": [
          "town-center"
        ],
        "archer": [
          "archery-range"
        ],
        "crossbowman": [
          "archery-range"
        ],
        "arbalest": [
          "archery-range"
        ],
        "skirmisher-line": [
          "archery-range"
        ],
        "elite-skirmisher": [
          "archery-range"
        ],
        "spearman-line": [
          "barracks"
        ],
        "pikeman": [
          "barracks"
        ],
        "halberdier": [
          "barracks"
        ],
        "mangonel-line": [
          "siege-workshop"
        ],
        "scorpion-line": [
          "siege-workshop"
        ],
        "battering-ram-line": [
          "siege-workshop"
        ],
        "trebuchet": [
          "castle"
        ],
        "kamayuk-line": [
          "castle"
        ]
      },
      "unitMinAge": {
        "villager": "dark",
        "archer": "feudal",
        "crossbowman": "castle",
        "arbalest": "imperial",
        "skirmisher-line": "feudal",
        "elite-skirmisher": "castle",
        "spearman-line": "feudal",
        "pikeman": "castle",
        "halberdier": "imperial",
        "mangonel-line": "castle",
        "scorpion-line": "castle",
        "battering-ram-line": "castle",
        "trebuchet": "imperial",
        "kamayuk-line": "castle"
      },
      "researchAgeOverrides": {},
      "uniqueUnitUpgradeCost": {
        "Food": 900,
        "Gold": 500
      },
      "uniqueUnitProducerIds": [
        82
      ],
      "uniqueUnitUpgradeToken": "my-unique-unit-upgrade"
    },
    "magyars": {
      "label": "Magyars",
      "uniqueUnitId": 869,
      "eliteUniqueUnitId": 871,
      "uniqueUnitLineId": -259,
      "uniqueUnit": "magyar-huszar-line",
      "uniqueUnitLabel": "Huszar",
      "uniqueUnitNativeToken": "my-unique-unit-line",
      "uniqueUnitProducerId": 82,
      "uniqueUnitMinAge": 3,
      "uniqueUnitCost": {
        "Food": 35,
        "Gold": 45
      },
      "uniqueUnitTrainTime": 18,
      "uniqueTechIds": [
        515,
        514
      ],
      "uniqueTechs": [
        {
          "id": 515,
          "label": "Indians UT",
          "cost": {
            "Gold": 400,
            "Wood": 600
          },
          "age": 3
        },
        {
          "id": 514,
          "label": "Magyars UT",
          "cost": {
            "Food": 200,
            "Gold": 300
          },
          "age": 4
        }
      ],
      "requiresHouses": true,
      "foodProductionBuilding": "farm",
      "resourceDropoffBuildings": {
        "food": [
          "town-center",
          "mill"
        ],
        "wood": [
          "lumber-camp"
        ],
        "gold": [
          "mining-camp"
        ],
        "stone": [
          "mining-camp"
        ]
      },
      "sourceUnits": [
        4,
        6,
        7,
        13,
        17,
        21,
        24,
        38,
        39,
        74,
        75,
        77,
        83,
        93,
        125,
        128,
        279,
        280,
        283,
        331,
        358,
        359,
        420,
        422,
        440,
        441,
        442,
        448,
        473,
        474,
        492,
        527,
        529,
        532,
        539,
        542,
        545,
        546,
        550,
        567,
        569,
        869,
        871,
        1103,
        1104,
        1105,
        1258,
        2626,
        2627,
        2628
      ],
      "sourceBuildings": [
        12,
        45,
        49,
        50,
        68,
        70,
        72,
        79,
        82,
        84,
        87,
        101,
        103,
        104,
        109,
        117,
        199,
        209,
        234,
        276,
        487,
        562,
        584,
        598,
        621,
        792
      ],
      "sourceTechnologies": [
        8,
        12,
        13,
        14,
        17,
        22,
        23,
        34,
        35,
        39,
        46,
        47,
        48,
        50,
        54,
        55,
        65,
        67,
        68,
        74,
        75,
        76,
        80,
        81,
        82,
        93,
        101,
        102,
        103,
        140,
        182,
        199,
        200,
        201,
        202,
        203,
        211,
        212,
        213,
        219,
        221,
        230,
        231,
        233,
        249,
        252,
        278,
        280,
        315,
        321,
        322,
        373,
        374,
        375,
        377,
        379,
        380,
        408,
        435,
        436,
        437,
        438,
        439,
        441,
        514,
        515,
        602,
        906,
        908
      ],
      "uniqueUnitUpgradeId": 472,
      "unitProductionBuildings": {
        "villager": [
          "town-center"
        ],
        "scout-cavalry-line": [
          "stable"
        ],
        "archer": [
          "archery-range"
        ],
        "crossbowman": [
          "archery-range"
        ],
        "arbalest": [
          "archery-range"
        ],
        "skirmisher-line": [
          "archery-range"
        ],
        "elite-skirmisher": [
          "archery-range"
        ],
        "spearman-line": [
          "barracks"
        ],
        "pikeman": [
          "barracks"
        ],
        "halberdier": [
          "barracks"
        ],
        "knight-line": [
          "stable"
        ],
        "mangonel-line": [
          "siege-workshop"
        ],
        "scorpion-line": [
          "siege-workshop"
        ],
        "battering-ram-line": [
          "siege-workshop"
        ],
        "trebuchet": [
          "castle"
        ],
        "cavalry-archer-line": [
          "archery-range"
        ],
        "militia-line": [
          "barracks"
        ],
        "magyar-huszar-line": [
          "castle"
        ]
      },
      "unitMinAge": {
        "villager": "dark",
        "scout-cavalry-line": "feudal",
        "archer": "feudal",
        "crossbowman": "castle",
        "arbalest": "imperial",
        "skirmisher-line": "feudal",
        "elite-skirmisher": "castle",
        "spearman-line": "feudal",
        "pikeman": "castle",
        "halberdier": "imperial",
        "knight-line": "castle",
        "mangonel-line": "castle",
        "scorpion-line": "castle",
        "battering-ram-line": "castle",
        "trebuchet": "imperial",
        "cavalry-archer-line": "castle",
        "militia-line": "dark",
        "magyar-huszar-line": "castle"
      },
      "researchAgeOverrides": {},
      "uniqueUnitUpgradeCost": {
        "Food": 800,
        "Gold": 600
      },
      "uniqueUnitProducerIds": [
        82
      ],
      "uniqueUnitUpgradeToken": "my-unique-unit-upgrade"
    },
    "slavs": {
      "label": "Slavs",
      "uniqueUnitId": 876,
      "eliteUniqueUnitId": 878,
      "uniqueUnitLineId": -260,
      "uniqueUnit": "boyar-line",
      "uniqueUnitLabel": "Boyar",
      "uniqueUnitNativeToken": "my-unique-unit-line",
      "uniqueUnitProducerId": 82,
      "uniqueUnitMinAge": 3,
      "uniqueUnitCost": {
        "Food": 60,
        "Gold": 70
      },
      "uniqueUnitTrainTime": 15,
      "uniqueTechIds": [
        513,
        455
      ],
      "uniqueTechs": [
        {
          "id": 513,
          "label": "Slavs UT",
          "cost": {
            "Food": 900,
            "Gold": 500
          },
          "age": 3
        },
        {
          "id": 455,
          "label": "Detinets",
          "cost": {
            "Gold": 200,
            "Wood": 400
          },
          "age": 4
        }
      ],
      "requiresHouses": true,
      "foodProductionBuilding": "farm",
      "resourceDropoffBuildings": {
        "food": [
          "town-center",
          "mill"
        ],
        "wood": [
          "lumber-camp"
        ],
        "gold": [
          "mining-camp"
        ],
        "stone": [
          "mining-camp"
        ]
      },
      "sourceUnits": [
        4,
        6,
        7,
        13,
        17,
        21,
        24,
        38,
        39,
        74,
        75,
        77,
        83,
        93,
        125,
        128,
        279,
        280,
        283,
        331,
        358,
        359,
        420,
        422,
        440,
        441,
        442,
        448,
        473,
        474,
        527,
        529,
        532,
        539,
        542,
        545,
        546,
        548,
        550,
        567,
        588,
        876,
        878,
        1103,
        1104,
        1105,
        1258,
        2626,
        2627,
        2628
      ],
      "sourceBuildings": [
        12,
        45,
        49,
        50,
        68,
        70,
        72,
        79,
        82,
        84,
        87,
        101,
        103,
        104,
        109,
        117,
        155,
        199,
        209,
        234,
        276,
        487,
        562,
        584,
        598,
        621,
        792
      ],
      "sourceTechnologies": [
        8,
        12,
        13,
        14,
        17,
        22,
        23,
        34,
        35,
        39,
        45,
        46,
        47,
        48,
        50,
        55,
        65,
        67,
        68,
        74,
        75,
        76,
        77,
        80,
        81,
        82,
        93,
        101,
        102,
        103,
        140,
        182,
        194,
        199,
        200,
        202,
        203,
        211,
        212,
        213,
        215,
        219,
        221,
        230,
        231,
        233,
        249,
        278,
        280,
        315,
        316,
        319,
        321,
        322,
        374,
        375,
        377,
        379,
        408,
        435,
        438,
        441,
        455,
        513,
        602,
        875,
        906,
        907,
        908
      ],
      "uniqueUnitUpgradeId": 504,
      "unitProductionBuildings": {
        "villager": [
          "town-center"
        ],
        "scout-cavalry-line": [
          "stable"
        ],
        "archer": [
          "archery-range"
        ],
        "crossbowman": [
          "archery-range"
        ],
        "skirmisher-line": [
          "archery-range"
        ],
        "elite-skirmisher": [
          "archery-range"
        ],
        "spearman-line": [
          "barracks"
        ],
        "pikeman": [
          "barracks"
        ],
        "halberdier": [
          "barracks"
        ],
        "knight-line": [
          "stable"
        ],
        "mangonel-line": [
          "siege-workshop"
        ],
        "scorpion-line": [
          "siege-workshop"
        ],
        "battering-ram-line": [
          "siege-workshop"
        ],
        "trebuchet": [
          "castle"
        ],
        "cavalry-archer-line": [
          "archery-range"
        ],
        "militia-line": [
          "barracks"
        ],
        "boyar-line": [
          "castle"
        ]
      },
      "unitMinAge": {
        "villager": "dark",
        "scout-cavalry-line": "feudal",
        "archer": "feudal",
        "crossbowman": "castle",
        "skirmisher-line": "feudal",
        "elite-skirmisher": "castle",
        "spearman-line": "feudal",
        "pikeman": "castle",
        "halberdier": "imperial",
        "knight-line": "castle",
        "mangonel-line": "castle",
        "scorpion-line": "castle",
        "battering-ram-line": "castle",
        "trebuchet": "imperial",
        "cavalry-archer-line": "castle",
        "militia-line": "dark",
        "boyar-line": "castle"
      },
      "researchAgeOverrides": {},
      "uniqueUnitUpgradeCost": {
        "Food": 1000,
        "Gold": 600
      },
      "uniqueUnitProducerIds": [
        82
      ],
      "uniqueUnitUpgradeToken": "my-unique-unit-upgrade"
    },
    "portuguese": {
      "label": "Portuguese",
      "uniqueUnitId": 1001,
      "eliteUniqueUnitId": 1003,
      "uniqueUnitLineId": -256,
      "uniqueUnit": "organ-gun",
      "uniqueUnitLabel": "Organ Gun",
      "uniqueUnitNativeToken": "my-unique-unit-line",
      "uniqueUnitProducerId": 82,
      "uniqueUnitMinAge": 3,
      "uniqueUnitCost": {
        "Gold": 70,
        "Wood": 80
      },
      "uniqueUnitTrainTime": 28,
      "uniqueTechIds": [
        573,
        1404
      ],
      "uniqueTechs": [
        {
          "id": 573,
          "label": "Portuguese UT",
          "cost": {
            "Food": 700,
            "Gold": 400
          },
          "age": 3
        },
        {
          "id": 1404,
          "label": "Circumnavigation",
          "cost": {
            "Food": 250,
            "Wood": 150
          },
          "age": 4
        }
      ],
      "requiresHouses": true,
      "foodProductionBuilding": "farm",
      "resourceDropoffBuildings": {
        "food": [
          "town-center",
          "mill"
        ],
        "wood": [
          "lumber-camp"
        ],
        "gold": [
          "mining-camp"
        ],
        "stone": [
          "mining-camp"
        ]
      },
      "sourceUnits": [
        4,
        5,
        6,
        7,
        13,
        17,
        21,
        24,
        36,
        38,
        74,
        75,
        77,
        83,
        93,
        125,
        128,
        279,
        280,
        283,
        331,
        358,
        359,
        420,
        422,
        440,
        442,
        448,
        473,
        492,
        529,
        539,
        545,
        546,
        550,
        567,
        691,
        1001,
        1003,
        1004,
        1006,
        1103,
        1105,
        1258,
        2626,
        2627,
        2628,
        2700
      ],
      "sourceBuildings": [
        12,
        45,
        49,
        50,
        68,
        70,
        72,
        79,
        82,
        84,
        87,
        101,
        103,
        104,
        109,
        117,
        155,
        199,
        209,
        234,
        235,
        236,
        276,
        487,
        562,
        584,
        598,
        621,
        792,
        1021
      ],
      "sourceTechnologies": [
        8,
        12,
        13,
        14,
        15,
        17,
        22,
        23,
        34,
        35,
        39,
        45,
        46,
        47,
        48,
        50,
        51,
        54,
        55,
        63,
        64,
        65,
        67,
        68,
        74,
        75,
        76,
        77,
        80,
        81,
        82,
        93,
        101,
        102,
        103,
        140,
        194,
        199,
        200,
        201,
        202,
        203,
        211,
        212,
        213,
        219,
        221,
        230,
        231,
        249,
        252,
        278,
        279,
        280,
        315,
        319,
        321,
        322,
        374,
        375,
        377,
        380,
        408,
        435,
        437,
        438,
        439,
        441,
        573,
        602,
        875,
        906,
        907,
        908,
        909,
        1404
      ],
      "uniqueUnitUpgradeId": 563,
      "unitProductionBuildings": {
        "villager": [
          "town-center"
        ],
        "scout-cavalry-line": [
          "stable"
        ],
        "archer": [
          "archery-range"
        ],
        "crossbowman": [
          "archery-range"
        ],
        "arbalest": [
          "archery-range"
        ],
        "skirmisher-line": [
          "archery-range"
        ],
        "elite-skirmisher": [
          "archery-range"
        ],
        "spearman-line": [
          "barracks"
        ],
        "pikeman": [
          "barracks"
        ],
        "halberdier": [
          "barracks"
        ],
        "knight-line": [
          "stable"
        ],
        "hand-cannoneer": [
          "archery-range"
        ],
        "organ-gun": [
          "castle"
        ],
        "mangonel-line": [
          "siege-workshop"
        ],
        "scorpion-line": [
          "siege-workshop"
        ],
        "battering-ram-line": [
          "siege-workshop"
        ],
        "trebuchet": [
          "castle"
        ],
        "militia-line": [
          "barracks"
        ]
      },
      "unitMinAge": {
        "villager": "dark",
        "scout-cavalry-line": "feudal",
        "archer": "feudal",
        "crossbowman": "castle",
        "arbalest": "imperial",
        "skirmisher-line": "feudal",
        "elite-skirmisher": "castle",
        "spearman-line": "feudal",
        "pikeman": "castle",
        "halberdier": "imperial",
        "knight-line": "castle",
        "hand-cannoneer": "imperial",
        "organ-gun": "castle",
        "mangonel-line": "castle",
        "scorpion-line": "castle",
        "battering-ram-line": "castle",
        "trebuchet": "imperial",
        "militia-line": "dark"
      },
      "researchAgeOverrides": {},
      "uniqueUnitUpgradeCost": {
        "Food": 1200,
        "Gold": 500
      },
      "uniqueUnitProducerIds": [
        82
      ],
      "uniqueUnitUpgradeToken": "my-unique-unit-upgrade"
    },
    "ethiopians": {
      "label": "Ethiopians",
      "uniqueUnitId": 1016,
      "eliteUniqueUnitId": 1018,
      "uniqueUnitLineId": -254,
      "uniqueUnit": "shotel-warrior-line",
      "uniqueUnitLabel": "Shotel",
      "uniqueUnitNativeToken": "my-unique-unit-line",
      "uniqueUnitProducerId": 82,
      "uniqueUnitMinAge": 3,
      "uniqueUnitCost": {
        "Food": 50,
        "Gold": 30
      },
      "uniqueUnitTrainTime": 8,
      "uniqueTechIds": [
        574,
        575
      ],
      "uniqueTechs": [
        {
          "id": 574,
          "label": "Ethiopian UT",
          "cost": {
            "Food": 300,
            "Gold": 300
          },
          "age": 3
        },
        {
          "id": 575,
          "label": "Ethiopian UT",
          "cost": {
            "Food": 1000,
            "Gold": 600
          },
          "age": 4
        }
      ],
      "requiresHouses": true,
      "foodProductionBuilding": "farm",
      "resourceDropoffBuildings": {
        "food": [
          "town-center",
          "mill"
        ],
        "wood": [
          "lumber-camp"
        ],
        "gold": [
          "mining-camp"
        ],
        "stone": [
          "mining-camp"
        ]
      },
      "sourceUnits": [
        4,
        6,
        7,
        13,
        17,
        21,
        24,
        36,
        38,
        39,
        74,
        75,
        77,
        83,
        93,
        125,
        128,
        279,
        280,
        283,
        329,
        330,
        331,
        358,
        359,
        420,
        422,
        440,
        441,
        442,
        448,
        473,
        474,
        492,
        527,
        529,
        539,
        542,
        545,
        546,
        548,
        550,
        588,
        1016,
        1018,
        1103,
        1104,
        1105,
        1258,
        2626,
        2627,
        2628
      ],
      "sourceBuildings": [
        12,
        45,
        49,
        50,
        68,
        70,
        72,
        79,
        82,
        84,
        87,
        101,
        103,
        104,
        109,
        117,
        155,
        199,
        209,
        234,
        235,
        276,
        487,
        562,
        584,
        598,
        621,
        792
      ],
      "sourceTechnologies": [
        8,
        13,
        14,
        15,
        17,
        22,
        23,
        34,
        35,
        39,
        45,
        46,
        47,
        48,
        50,
        51,
        55,
        63,
        65,
        67,
        68,
        74,
        75,
        76,
        77,
        81,
        82,
        93,
        101,
        102,
        103,
        140,
        182,
        194,
        199,
        200,
        201,
        202,
        203,
        211,
        212,
        213,
        215,
        219,
        221,
        231,
        233,
        249,
        252,
        278,
        279,
        280,
        315,
        319,
        321,
        322,
        373,
        374,
        375,
        377,
        380,
        408,
        437,
        438,
        439,
        441,
        574,
        575,
        602,
        906,
        908
      ],
      "uniqueUnitUpgradeId": 569,
      "unitProductionBuildings": {
        "villager": [
          "town-center"
        ],
        "scout-cavalry-line": [
          "stable"
        ],
        "archer": [
          "archery-range"
        ],
        "crossbowman": [
          "archery-range"
        ],
        "arbalest": [
          "archery-range"
        ],
        "skirmisher-line": [
          "archery-range"
        ],
        "elite-skirmisher": [
          "archery-range"
        ],
        "spearman-line": [
          "barracks"
        ],
        "pikeman": [
          "barracks"
        ],
        "halberdier": [
          "barracks"
        ],
        "knight-line": [
          "stable"
        ],
        "mangonel-line": [
          "siege-workshop"
        ],
        "scorpion-line": [
          "siege-workshop"
        ],
        "battering-ram-line": [
          "siege-workshop"
        ],
        "trebuchet": [
          "castle"
        ],
        "camel-line": [
          "stable"
        ],
        "cavalry-archer-line": [
          "archery-range"
        ],
        "militia-line": [
          "barracks"
        ],
        "shotel-warrior-line": [
          "castle"
        ]
      },
      "unitMinAge": {
        "villager": "dark",
        "scout-cavalry-line": "feudal",
        "archer": "feudal",
        "crossbowman": "castle",
        "arbalest": "imperial",
        "skirmisher-line": "feudal",
        "elite-skirmisher": "castle",
        "spearman-line": "feudal",
        "pikeman": "castle",
        "halberdier": "imperial",
        "knight-line": "castle",
        "mangonel-line": "castle",
        "scorpion-line": "castle",
        "battering-ram-line": "castle",
        "trebuchet": "imperial",
        "camel-line": "castle",
        "cavalry-archer-line": "castle",
        "militia-line": "dark",
        "shotel-warrior-line": "castle"
      },
      "researchAgeOverrides": {},
      "uniqueUnitUpgradeCost": {
        "Food": 900,
        "Gold": 450
      },
      "uniqueUnitProducerIds": [
        82
      ],
      "uniqueUnitUpgradeToken": "my-unique-unit-upgrade"
    },
    "malians": {
      "label": "Malians",
      "uniqueUnitId": 1013,
      "eliteUniqueUnitId": 1015,
      "uniqueUnitLineId": -255,
      "uniqueUnit": "gbeto-line",
      "uniqueUnitLabel": "Gbeto",
      "uniqueUnitNativeToken": "my-unique-unit-line",
      "uniqueUnitProducerId": 82,
      "uniqueUnitMinAge": 3,
      "uniqueUnitCost": {
        "Food": 50,
        "Gold": 40
      },
      "uniqueUnitTrainTime": 17,
      "uniqueTechIds": [
        577,
        576
      ],
      "uniqueTechs": [
        {
          "id": 577,
          "label": "Malian UT",
          "cost": {
            "Food": 650,
            "Gold": 400
          },
          "age": 3
        },
        {
          "id": 576,
          "label": "Malian UT",
          "cost": {
            "Food": 200,
            "Wood": 300
          },
          "age": 4
        }
      ],
      "requiresHouses": true,
      "foodProductionBuilding": "farm",
      "resourceDropoffBuildings": {
        "food": [
          "town-center",
          "mill"
        ],
        "wood": [
          "lumber-camp"
        ],
        "gold": [
          "mining-camp"
        ],
        "stone": [
          "mining-camp"
        ]
      },
      "sourceUnits": [
        4,
        5,
        6,
        7,
        13,
        17,
        21,
        24,
        36,
        38,
        39,
        74,
        75,
        77,
        83,
        93,
        125,
        128,
        279,
        280,
        283,
        329,
        330,
        331,
        358,
        420,
        422,
        440,
        448,
        473,
        474,
        492,
        527,
        528,
        529,
        532,
        539,
        545,
        546,
        550,
        567,
        588,
        1013,
        1015,
        1103,
        1104,
        1105,
        1258,
        2626,
        2627,
        2628
      ],
      "sourceBuildings": [
        12,
        45,
        49,
        50,
        68,
        70,
        72,
        79,
        82,
        84,
        87,
        101,
        103,
        104,
        109,
        117,
        155,
        199,
        209,
        234,
        235,
        276,
        487,
        562,
        584,
        598,
        621,
        792
      ],
      "sourceTechnologies": [
        8,
        12,
        13,
        14,
        15,
        17,
        22,
        23,
        34,
        35,
        39,
        45,
        46,
        47,
        48,
        50,
        51,
        54,
        55,
        63,
        65,
        67,
        68,
        74,
        76,
        77,
        80,
        81,
        82,
        93,
        101,
        102,
        103,
        140,
        182,
        194,
        199,
        200,
        202,
        203,
        211,
        212,
        213,
        215,
        219,
        230,
        231,
        249,
        252,
        278,
        279,
        280,
        315,
        316,
        319,
        321,
        322,
        374,
        375,
        379,
        380,
        408,
        435,
        437,
        438,
        439,
        441,
        576,
        577,
        602,
        906,
        907,
        908
      ],
      "uniqueUnitUpgradeId": 567,
      "unitProductionBuildings": {
        "villager": [
          "town-center"
        ],
        "scout-cavalry-line": [
          "stable"
        ],
        "archer": [
          "archery-range"
        ],
        "crossbowman": [
          "archery-range"
        ],
        "arbalest": [
          "archery-range"
        ],
        "skirmisher-line": [
          "archery-range"
        ],
        "elite-skirmisher": [
          "archery-range"
        ],
        "spearman-line": [
          "barracks"
        ],
        "pikeman": [
          "barracks"
        ],
        "knight-line": [
          "stable"
        ],
        "hand-cannoneer": [
          "archery-range"
        ],
        "mangonel-line": [
          "siege-workshop"
        ],
        "scorpion-line": [
          "siege-workshop"
        ],
        "battering-ram-line": [
          "siege-workshop"
        ],
        "trebuchet": [
          "castle"
        ],
        "camel-line": [
          "stable"
        ],
        "cavalry-archer-line": [
          "archery-range"
        ],
        "militia-line": [
          "barracks"
        ],
        "gbeto-line": [
          "castle"
        ]
      },
      "unitMinAge": {
        "villager": "dark",
        "scout-cavalry-line": "feudal",
        "archer": "feudal",
        "crossbowman": "castle",
        "arbalest": "imperial",
        "skirmisher-line": "feudal",
        "elite-skirmisher": "castle",
        "spearman-line": "feudal",
        "pikeman": "castle",
        "knight-line": "castle",
        "hand-cannoneer": "imperial",
        "mangonel-line": "castle",
        "scorpion-line": "castle",
        "battering-ram-line": "castle",
        "trebuchet": "imperial",
        "camel-line": "castle",
        "cavalry-archer-line": "castle",
        "militia-line": "dark",
        "gbeto-line": "castle"
      },
      "researchAgeOverrides": {},
      "uniqueUnitUpgradeCost": {
        "Food": 900,
        "Gold": 600
      },
      "uniqueUnitProducerIds": [
        82
      ],
      "uniqueUnitUpgradeToken": "my-unique-unit-upgrade"
    },
    "berbers": {
      "label": "Berbers",
      "uniqueUnitId": 1007,
      "eliteUniqueUnitId": 1012,
      "uniqueUnitLineId": -285,
      "uniqueUnit": "camel-archer-line",
      "uniqueUnitLabel": "Camel Archer",
      "uniqueUnitNativeToken": "my-unique-unit-line",
      "uniqueUnitProducerId": 82,
      "uniqueUnitMinAge": 3,
      "uniqueUnitCost": {
        "Gold": 60,
        "Wood": 50
      },
      "uniqueUnitTrainTime": 25,
      "uniqueTechIds": [
        579,
        578
      ],
      "uniqueTechs": [
        {
          "id": 579,
          "label": "Berber UT",
          "cost": {
            "Food": 700,
            "Gold": 300
          },
          "age": 3
        },
        {
          "id": 578,
          "label": "Berber UT",
          "cost": {
            "Food": 250,
            "Gold": 250
          },
          "age": 4
        }
      ],
      "requiresHouses": true,
      "foodProductionBuilding": "farm",
      "resourceDropoffBuildings": {
        "food": [
          "town-center",
          "mill"
        ],
        "wood": [
          "lumber-camp"
        ],
        "gold": [
          "mining-camp"
        ],
        "stone": [
          "mining-camp"
        ]
      },
      "sourceUnits": [
        4,
        5,
        6,
        7,
        13,
        17,
        21,
        24,
        36,
        38,
        39,
        74,
        75,
        77,
        83,
        93,
        125,
        128,
        279,
        280,
        283,
        329,
        330,
        331,
        358,
        420,
        422,
        440,
        441,
        442,
        448,
        473,
        474,
        527,
        528,
        529,
        532,
        539,
        542,
        545,
        546,
        550,
        567,
        691,
        1007,
        1009,
        1010,
        1012,
        1103,
        1104,
        1105,
        1258,
        2626,
        2627,
        2628
      ],
      "sourceBuildings": [
        12,
        45,
        49,
        50,
        68,
        70,
        72,
        79,
        82,
        84,
        87,
        101,
        103,
        104,
        109,
        117,
        155,
        199,
        209,
        234,
        276,
        487,
        562,
        584,
        598,
        621,
        792
      ],
      "sourceTechnologies": [
        8,
        12,
        13,
        14,
        15,
        17,
        22,
        23,
        34,
        35,
        39,
        45,
        46,
        47,
        48,
        50,
        54,
        55,
        65,
        67,
        68,
        74,
        75,
        76,
        77,
        80,
        81,
        82,
        93,
        101,
        102,
        103,
        140,
        182,
        194,
        199,
        200,
        201,
        202,
        203,
        211,
        212,
        213,
        215,
        219,
        233,
        249,
        252,
        278,
        279,
        280,
        315,
        316,
        319,
        322,
        373,
        374,
        375,
        377,
        379,
        380,
        408,
        435,
        437,
        438,
        439,
        441,
        578,
        579,
        602,
        608,
        906,
        907,
        908,
        909
      ],
      "uniqueUnitUpgradeId": 565,
      "unitProductionBuildings": {
        "villager": [
          "town-center"
        ],
        "scout-cavalry-line": [
          "stable"
        ],
        "archer": [
          "archery-range"
        ],
        "crossbowman": [
          "archery-range"
        ],
        "skirmisher-line": [
          "archery-range"
        ],
        "elite-skirmisher": [
          "archery-range"
        ],
        "spearman-line": [
          "barracks"
        ],
        "pikeman": [
          "barracks"
        ],
        "knight-line": [
          "stable"
        ],
        "hand-cannoneer": [
          "archery-range"
        ],
        "mangonel-line": [
          "siege-workshop"
        ],
        "scorpion-line": [
          "siege-workshop"
        ],
        "battering-ram-line": [
          "siege-workshop"
        ],
        "trebuchet": [
          "castle"
        ],
        "camel-line": [
          "stable"
        ],
        "cavalry-archer-line": [
          "archery-range"
        ],
        "militia-line": [
          "barracks"
        ],
        "camel-archer-line": [
          "castle"
        ]
      },
      "unitMinAge": {
        "villager": "dark",
        "scout-cavalry-line": "feudal",
        "archer": "feudal",
        "crossbowman": "castle",
        "skirmisher-line": "feudal",
        "elite-skirmisher": "castle",
        "spearman-line": "feudal",
        "pikeman": "castle",
        "knight-line": "castle",
        "hand-cannoneer": "imperial",
        "mangonel-line": "castle",
        "scorpion-line": "castle",
        "battering-ram-line": "castle",
        "trebuchet": "imperial",
        "camel-line": "castle",
        "cavalry-archer-line": "castle",
        "militia-line": "dark",
        "camel-archer-line": "castle"
      },
      "researchAgeOverrides": {},
      "uniqueUnitUpgradeCost": {
        "Food": 500,
        "Wood": 450
      },
      "uniqueUnitProducerIds": [
        82
      ],
      "uniqueUnitUpgradeToken": "my-unique-unit-upgrade"
    },
    "khmer": {
      "label": "Khmer",
      "uniqueUnitId": 1120,
      "eliteUniqueUnitId": 1122,
      "uniqueUnitLineId": -252,
      "uniqueUnit": "ballista-elephant-line",
      "uniqueUnitLabel": "Ballista Elephant",
      "uniqueUnitNativeToken": "my-unique-unit-line",
      "uniqueUnitProducerId": 82,
      "uniqueUnitMinAge": 3,
      "uniqueUnitCost": {
        "Food": 100,
        "Gold": 80
      },
      "uniqueUnitTrainTime": 25,
      "uniqueTechIds": [
        623,
        622
      ],
      "uniqueTechs": [
        {
          "id": 623,
          "label": "Khmer UT",
          "cost": {
            "Food": 700,
            "Gold": 400
          },
          "age": 3
        },
        {
          "id": 622,
          "label": "Khmer UT",
          "cost": {
            "Gold": 450,
            "Wood": 300
          },
          "age": 4
        }
      ],
      "requiresHouses": true,
      "foodProductionBuilding": "farm",
      "resourceDropoffBuildings": {
        "food": [
          "town-center",
          "mill"
        ],
        "wood": [
          "lumber-camp"
        ],
        "gold": [
          "mining-camp"
        ],
        "stone": [
          "mining-camp"
        ]
      },
      "sourceUnits": [
        4,
        5,
        6,
        7,
        13,
        17,
        21,
        24,
        38,
        39,
        74,
        75,
        77,
        83,
        93,
        125,
        128,
        279,
        280,
        283,
        331,
        358,
        359,
        420,
        422,
        440,
        441,
        442,
        448,
        473,
        474,
        492,
        527,
        529,
        532,
        539,
        542,
        545,
        546,
        548,
        550,
        691,
        1103,
        1104,
        1105,
        1120,
        1122,
        1132,
        1134,
        1258,
        2626,
        2627,
        2628
      ],
      "sourceBuildings": [
        12,
        45,
        49,
        50,
        68,
        70,
        72,
        79,
        82,
        84,
        87,
        101,
        103,
        104,
        109,
        117,
        155,
        199,
        209,
        234,
        235,
        276,
        487,
        562,
        584,
        598,
        621,
        792
      ],
      "sourceTechnologies": [
        8,
        12,
        13,
        14,
        17,
        22,
        23,
        34,
        35,
        39,
        45,
        46,
        47,
        48,
        50,
        51,
        55,
        63,
        65,
        67,
        68,
        74,
        75,
        76,
        80,
        81,
        82,
        93,
        101,
        102,
        103,
        140,
        182,
        194,
        199,
        200,
        201,
        202,
        203,
        211,
        212,
        213,
        219,
        231,
        233,
        249,
        252,
        278,
        279,
        280,
        315,
        316,
        321,
        322,
        374,
        375,
        377,
        379,
        380,
        408,
        435,
        436,
        438,
        441,
        602,
        622,
        623,
        906,
        907,
        908,
        909
      ],
      "uniqueUnitUpgradeId": 615,
      "unitProductionBuildings": {
        "villager": [
          "town-center"
        ],
        "scout-cavalry-line": [
          "stable"
        ],
        "archer": [
          "archery-range"
        ],
        "crossbowman": [
          "archery-range"
        ],
        "arbalest": [
          "archery-range"
        ],
        "skirmisher-line": [
          "archery-range"
        ],
        "elite-skirmisher": [
          "archery-range"
        ],
        "spearman-line": [
          "barracks"
        ],
        "pikeman": [
          "barracks"
        ],
        "halberdier": [
          "barracks"
        ],
        "knight-line": [
          "stable"
        ],
        "hand-cannoneer": [
          "archery-range"
        ],
        "mangonel-line": [
          "siege-workshop"
        ],
        "scorpion-line": [
          "siege-workshop"
        ],
        "battering-ram-line": [
          "siege-workshop"
        ],
        "trebuchet": [
          "castle"
        ],
        "battle-elephant-line": [
          "stable"
        ],
        "cavalry-archer-line": [
          "archery-range"
        ],
        "militia-line": [
          "barracks"
        ],
        "ballista-elephant-line": [
          "castle"
        ]
      },
      "unitMinAge": {
        "villager": "dark",
        "scout-cavalry-line": "feudal",
        "archer": "feudal",
        "crossbowman": "castle",
        "arbalest": "imperial",
        "skirmisher-line": "feudal",
        "elite-skirmisher": "castle",
        "spearman-line": "feudal",
        "pikeman": "castle",
        "halberdier": "imperial",
        "knight-line": "castle",
        "hand-cannoneer": "imperial",
        "mangonel-line": "castle",
        "scorpion-line": "castle",
        "battering-ram-line": "castle",
        "trebuchet": "imperial",
        "battle-elephant-line": "castle",
        "cavalry-archer-line": "castle",
        "militia-line": "dark",
        "ballista-elephant-line": "castle"
      },
      "researchAgeOverrides": {},
      "uniqueUnitUpgradeCost": {
        "Food": 1000,
        "Gold": 500
      },
      "uniqueUnitProducerIds": [
        82
      ],
      "uniqueUnitUpgradeToken": "my-unique-unit-upgrade"
    },
    "malay": {
      "label": "Malay",
      "uniqueUnitId": 1123,
      "eliteUniqueUnitId": 1125,
      "uniqueUnitLineId": -248,
      "uniqueUnit": "karambit-warrior-line",
      "uniqueUnitLabel": "Karambit Warrior",
      "uniqueUnitNativeToken": "my-unique-unit-line",
      "uniqueUnitProducerId": 82,
      "uniqueUnitMinAge": 3,
      "uniqueUnitCost": {
        "Food": 25,
        "Gold": 15
      },
      "uniqueUnitTrainTime": 6,
      "uniqueTechIds": [
        625,
        624
      ],
      "uniqueTechs": [
        {
          "id": 625,
          "label": "Malay UT",
          "cost": {
            "Food": 850,
            "Gold": 500
          },
          "age": 3
        },
        {
          "id": 624,
          "label": "Malay UT",
          "cost": {
            "Food": 300,
            "Gold": 300
          },
          "age": 4
        }
      ],
      "requiresHouses": true,
      "foodProductionBuilding": "farm",
      "resourceDropoffBuildings": {
        "food": [
          "town-center",
          "mill"
        ],
        "wood": [
          "lumber-camp"
        ],
        "gold": [
          "mining-camp"
        ],
        "stone": [
          "mining-camp"
        ]
      },
      "sourceUnits": [
        4,
        6,
        7,
        13,
        17,
        21,
        24,
        36,
        38,
        39,
        74,
        75,
        77,
        83,
        93,
        125,
        128,
        279,
        280,
        283,
        331,
        358,
        359,
        420,
        422,
        440,
        442,
        448,
        473,
        492,
        527,
        529,
        532,
        539,
        542,
        545,
        546,
        550,
        691,
        1103,
        1104,
        1105,
        1123,
        1125,
        1132,
        1134,
        1258,
        2626,
        2627,
        2628
      ],
      "sourceBuildings": [
        12,
        45,
        49,
        50,
        68,
        70,
        72,
        79,
        82,
        84,
        87,
        101,
        103,
        104,
        109,
        117,
        199,
        209,
        234,
        235,
        236,
        276,
        487,
        562,
        584,
        598,
        621,
        792,
        1189
      ],
      "sourceTechnologies": [
        8,
        12,
        13,
        14,
        17,
        22,
        23,
        34,
        35,
        39,
        45,
        46,
        47,
        48,
        50,
        54,
        55,
        63,
        64,
        65,
        67,
        68,
        74,
        75,
        76,
        77,
        81,
        93,
        101,
        102,
        103,
        140,
        182,
        199,
        200,
        201,
        202,
        203,
        211,
        212,
        213,
        215,
        219,
        230,
        231,
        233,
        249,
        278,
        279,
        280,
        315,
        316,
        319,
        321,
        322,
        373,
        374,
        375,
        377,
        380,
        408,
        437,
        439,
        441,
        602,
        624,
        625,
        906,
        907,
        908,
        909
      ],
      "uniqueUnitUpgradeId": 617,
      "unitProductionBuildings": {
        "villager": [
          "town-center"
        ],
        "scout-cavalry-line": [
          "stable"
        ],
        "archer": [
          "archery-range"
        ],
        "crossbowman": [
          "archery-range"
        ],
        "arbalest": [
          "archery-range"
        ],
        "skirmisher-line": [
          "archery-range"
        ],
        "elite-skirmisher": [
          "archery-range"
        ],
        "spearman-line": [
          "barracks"
        ],
        "pikeman": [
          "barracks"
        ],
        "halberdier": [
          "barracks"
        ],
        "knight-line": [
          "stable"
        ],
        "mangonel-line": [
          "siege-workshop"
        ],
        "scorpion-line": [
          "siege-workshop"
        ],
        "battering-ram-line": [
          "siege-workshop"
        ],
        "trebuchet": [
          "castle"
        ],
        "battle-elephant-line": [
          "stable"
        ],
        "cavalry-archer-line": [
          "archery-range"
        ],
        "militia-line": [
          "barracks"
        ],
        "karambit-warrior-line": [
          "castle"
        ]
      },
      "unitMinAge": {
        "villager": "dark",
        "scout-cavalry-line": "feudal",
        "archer": "feudal",
        "crossbowman": "castle",
        "arbalest": "imperial",
        "skirmisher-line": "feudal",
        "elite-skirmisher": "castle",
        "spearman-line": "feudal",
        "pikeman": "castle",
        "halberdier": "imperial",
        "knight-line": "castle",
        "mangonel-line": "castle",
        "scorpion-line": "castle",
        "battering-ram-line": "castle",
        "trebuchet": "imperial",
        "battle-elephant-line": "castle",
        "cavalry-archer-line": "castle",
        "militia-line": "dark",
        "karambit-warrior-line": "castle"
      },
      "researchAgeOverrides": {},
      "uniqueUnitUpgradeCost": {
        "Food": 900,
        "Gold": 600
      },
      "uniqueUnitProducerIds": [
        82
      ],
      "uniqueUnitUpgradeToken": "my-unique-unit-upgrade"
    },
    "burmese": {
      "label": "Burmese",
      "uniqueUnitId": 1126,
      "eliteUniqueUnitId": 1128,
      "uniqueUnitLineId": -250,
      "uniqueUnit": "arambai-line",
      "uniqueUnitLabel": "Arambai",
      "uniqueUnitNativeToken": "my-unique-unit-line",
      "uniqueUnitProducerId": 82,
      "uniqueUnitMinAge": 3,
      "uniqueUnitCost": {
        "Gold": 60,
        "Wood": 75
      },
      "uniqueUnitTrainTime": 18,
      "uniqueTechIds": [
        627,
        626
      ],
      "uniqueTechs": [
        {
          "id": 627,
          "label": "Burmese UT",
          "cost": {
            "Food": 300,
            "Gold": 300
          },
          "age": 3
        },
        {
          "id": 626,
          "label": "Burmese UT",
          "cost": {
            "Food": 400,
            "Wood": 300
          },
          "age": 4
        }
      ],
      "requiresHouses": true,
      "foodProductionBuilding": "farm",
      "resourceDropoffBuildings": {
        "food": [
          "town-center",
          "mill"
        ],
        "wood": [
          "lumber-camp"
        ],
        "gold": [
          "mining-camp"
        ],
        "stone": [
          "mining-camp"
        ]
      },
      "sourceUnits": [
        4,
        6,
        7,
        13,
        17,
        21,
        24,
        36,
        38,
        39,
        74,
        75,
        77,
        83,
        93,
        125,
        128,
        279,
        280,
        283,
        331,
        358,
        359,
        420,
        422,
        440,
        441,
        442,
        448,
        473,
        474,
        527,
        529,
        539,
        542,
        545,
        546,
        550,
        567,
        691,
        1103,
        1104,
        1105,
        1126,
        1128,
        1132,
        1134,
        1258,
        2626,
        2627,
        2628
      ],
      "sourceBuildings": [
        12,
        45,
        49,
        50,
        68,
        70,
        72,
        79,
        82,
        84,
        87,
        101,
        103,
        104,
        109,
        117,
        155,
        199,
        209,
        234,
        235,
        276,
        487,
        562,
        584,
        598,
        621,
        792
      ],
      "sourceTechnologies": [
        8,
        12,
        13,
        14,
        15,
        17,
        22,
        23,
        34,
        35,
        39,
        45,
        46,
        47,
        48,
        50,
        51,
        54,
        55,
        63,
        65,
        67,
        68,
        74,
        75,
        76,
        77,
        80,
        81,
        82,
        93,
        101,
        102,
        103,
        140,
        182,
        194,
        199,
        200,
        201,
        202,
        203,
        211,
        213,
        215,
        221,
        230,
        231,
        233,
        249,
        252,
        278,
        280,
        315,
        316,
        319,
        322,
        374,
        375,
        377,
        380,
        408,
        435,
        436,
        438,
        441,
        602,
        626,
        627,
        875,
        906,
        907,
        908
      ],
      "uniqueUnitUpgradeId": 619,
      "unitProductionBuildings": {
        "villager": [
          "town-center"
        ],
        "scout-cavalry-line": [
          "stable"
        ],
        "archer": [
          "archery-range"
        ],
        "crossbowman": [
          "archery-range"
        ],
        "skirmisher-line": [
          "archery-range"
        ],
        "elite-skirmisher": [
          "archery-range"
        ],
        "spearman-line": [
          "barracks"
        ],
        "pikeman": [
          "barracks"
        ],
        "halberdier": [
          "barracks"
        ],
        "knight-line": [
          "stable"
        ],
        "mangonel-line": [
          "siege-workshop"
        ],
        "scorpion-line": [
          "siege-workshop"
        ],
        "battering-ram-line": [
          "siege-workshop"
        ],
        "trebuchet": [
          "castle"
        ],
        "battle-elephant-line": [
          "stable"
        ],
        "cavalry-archer-line": [
          "archery-range"
        ],
        "militia-line": [
          "barracks"
        ],
        "arambai-line": [
          "castle"
        ]
      },
      "unitMinAge": {
        "villager": "dark",
        "scout-cavalry-line": "feudal",
        "archer": "feudal",
        "crossbowman": "castle",
        "skirmisher-line": "feudal",
        "elite-skirmisher": "castle",
        "spearman-line": "feudal",
        "pikeman": "castle",
        "halberdier": "imperial",
        "knight-line": "castle",
        "mangonel-line": "castle",
        "scorpion-line": "castle",
        "battering-ram-line": "castle",
        "trebuchet": "imperial",
        "battle-elephant-line": "castle",
        "cavalry-archer-line": "castle",
        "militia-line": "dark",
        "arambai-line": "castle"
      },
      "researchAgeOverrides": {},
      "uniqueUnitUpgradeCost": {
        "Food": 1000,
        "Gold": 750
      },
      "uniqueUnitProducerIds": [
        82
      ],
      "uniqueUnitUpgradeToken": "my-unique-unit-upgrade"
    },
    "vietnamese": {
      "label": "Vietnamese",
      "uniqueUnitId": 1129,
      "eliteUniqueUnitId": 1131,
      "uniqueUnitLineId": -251,
      "uniqueUnit": "rattan-archer-line",
      "uniqueUnitLabel": "Rattan Archer",
      "uniqueUnitNativeToken": "my-unique-unit-line",
      "uniqueUnitProducerId": 82,
      "uniqueUnitMinAge": 3,
      "uniqueUnitCost": {
        "Gold": 45,
        "Wood": 50
      },
      "uniqueUnitTrainTime": 16,
      "uniqueTechIds": [
        629,
        628
      ],
      "uniqueTechs": [
        {
          "id": 629,
          "label": "Vietnamese UT",
          "cost": {
            "Food": 550,
            "Wood": 200
          },
          "age": 3
        },
        {
          "id": 628,
          "label": "Vietnamese UT",
          "cost": {
            "Food": 250,
            "Gold": 250
          },
          "age": 4
        }
      ],
      "requiresHouses": true,
      "foodProductionBuilding": "farm",
      "resourceDropoffBuildings": {
        "food": [
          "town-center",
          "mill"
        ],
        "wood": [
          "lumber-camp"
        ],
        "gold": [
          "mining-camp"
        ],
        "stone": [
          "mining-camp"
        ]
      },
      "sourceUnits": [
        4,
        6,
        7,
        13,
        17,
        21,
        24,
        36,
        38,
        39,
        74,
        75,
        77,
        83,
        93,
        125,
        128,
        279,
        280,
        283,
        331,
        358,
        359,
        420,
        422,
        440,
        442,
        448,
        473,
        474,
        492,
        527,
        528,
        529,
        539,
        545,
        546,
        550,
        567,
        691,
        1103,
        1104,
        1105,
        1129,
        1131,
        1132,
        1134,
        1155,
        1258,
        1901,
        1903,
        2626,
        2627,
        2628
      ],
      "sourceBuildings": [
        12,
        45,
        49,
        50,
        68,
        70,
        72,
        79,
        82,
        84,
        87,
        101,
        103,
        104,
        109,
        117,
        155,
        199,
        209,
        234,
        235,
        236,
        276,
        487,
        562,
        584,
        598,
        621,
        792
      ],
      "sourceTechnologies": [
        8,
        12,
        13,
        14,
        15,
        17,
        22,
        23,
        34,
        35,
        39,
        45,
        46,
        47,
        48,
        50,
        54,
        55,
        63,
        64,
        65,
        67,
        68,
        74,
        76,
        77,
        80,
        81,
        82,
        93,
        101,
        102,
        103,
        140,
        194,
        199,
        200,
        201,
        202,
        203,
        211,
        212,
        213,
        215,
        219,
        221,
        230,
        231,
        233,
        249,
        278,
        279,
        280,
        315,
        319,
        321,
        322,
        374,
        375,
        377,
        379,
        380,
        408,
        435,
        437,
        438,
        441,
        602,
        608,
        628,
        629,
        906,
        907,
        908
      ],
      "uniqueUnitUpgradeId": 621,
      "unitProductionBuildings": {
        "villager": [
          "town-center"
        ],
        "scout-cavalry-line": [
          "stable"
        ],
        "archer": [
          "archery-range"
        ],
        "crossbowman": [
          "archery-range"
        ],
        "arbalest": [
          "archery-range"
        ],
        "skirmisher-line": [
          "archery-range"
        ],
        "elite-skirmisher": [
          "archery-range"
        ],
        "spearman-line": [
          "barracks"
        ],
        "pikeman": [
          "barracks"
        ],
        "halberdier": [
          "barracks"
        ],
        "knight-line": [
          "stable"
        ],
        "mangonel-line": [
          "siege-workshop"
        ],
        "scorpion-line": [
          "siege-workshop"
        ],
        "battering-ram-line": [
          "siege-workshop"
        ],
        "trebuchet": [
          "castle"
        ],
        "battle-elephant-line": [
          "stable"
        ],
        "cavalry-archer-line": [
          "archery-range"
        ],
        "militia-line": [
          "barracks"
        ],
        "rattan-archer-line": [
          "castle"
        ]
      },
      "unitMinAge": {
        "villager": "dark",
        "scout-cavalry-line": "feudal",
        "archer": "feudal",
        "crossbowman": "castle",
        "arbalest": "imperial",
        "skirmisher-line": "feudal",
        "elite-skirmisher": "castle",
        "spearman-line": "feudal",
        "pikeman": "castle",
        "halberdier": "imperial",
        "knight-line": "castle",
        "mangonel-line": "castle",
        "scorpion-line": "castle",
        "battering-ram-line": "castle",
        "trebuchet": "imperial",
        "battle-elephant-line": "castle",
        "cavalry-archer-line": "castle",
        "militia-line": "dark",
        "rattan-archer-line": "castle"
      },
      "researchAgeOverrides": {},
      "uniqueUnitUpgradeCost": {
        "Food": 800,
        "Gold": 750
      },
      "uniqueUnitProducerIds": [
        82
      ],
      "uniqueUnitUpgradeToken": "my-unique-unit-upgrade"
    },
    "bulgarians": {
      "label": "Bulgarians",
      "uniqueUnitId": 1225,
      "eliteUniqueUnitId": 1254,
      "uniqueUnitLineId": -247,
      "uniqueUnit": "konnik-line",
      "uniqueUnitLabel": "Konnik",
      "uniqueUnitNativeToken": "my-unique-unit-line",
      "uniqueUnitProducerId": 82,
      "uniqueUnitMinAge": 3,
      "uniqueUnitCost": {
        "Food": 60,
        "Gold": 70
      },
      "uniqueUnitTrainTime": 16,
      "uniqueTechIds": [
        686,
        685
      ],
      "uniqueTechs": [
        {
          "id": 686,
          "label": "Khmer UT",
          "cost": {
            "Food": 900,
            "Gold": 450
          },
          "age": 3
        },
        {
          "id": 685,
          "label": "Khmer UT",
          "cost": {
            "Food": 400,
            "Gold": 200
          },
          "age": 4
        }
      ],
      "requiresHouses": true,
      "foodProductionBuilding": "farm",
      "resourceDropoffBuildings": {
        "food": [
          "town-center",
          "mill"
        ],
        "wood": [
          "lumber-camp"
        ],
        "gold": [
          "mining-camp"
        ],
        "stone": [
          "mining-camp"
        ]
      },
      "sourceUnits": [
        4,
        6,
        7,
        13,
        17,
        21,
        38,
        39,
        74,
        75,
        77,
        83,
        93,
        125,
        128,
        279,
        280,
        283,
        331,
        358,
        359,
        420,
        422,
        440,
        441,
        442,
        448,
        473,
        474,
        527,
        529,
        539,
        542,
        545,
        546,
        548,
        550,
        588,
        1103,
        1104,
        1105,
        1225,
        1227,
        1254,
        1255,
        1258,
        2626,
        2627,
        2628
      ],
      "sourceBuildings": [
        12,
        45,
        49,
        50,
        68,
        70,
        72,
        79,
        82,
        84,
        87,
        101,
        103,
        104,
        109,
        117,
        199,
        209,
        234,
        235,
        276,
        487,
        562,
        584,
        598,
        621,
        792,
        1251
      ],
      "sourceTechnologies": [
        8,
        12,
        13,
        14,
        15,
        17,
        22,
        23,
        34,
        35,
        39,
        46,
        47,
        48,
        50,
        51,
        55,
        63,
        65,
        67,
        68,
        74,
        75,
        76,
        77,
        80,
        81,
        82,
        93,
        101,
        102,
        103,
        140,
        182,
        199,
        200,
        201,
        202,
        203,
        211,
        212,
        213,
        215,
        233,
        249,
        252,
        278,
        279,
        280,
        315,
        316,
        321,
        322,
        374,
        377,
        380,
        408,
        435,
        436,
        437,
        438,
        439,
        441,
        602,
        685,
        686,
        875,
        906,
        908
      ],
      "uniqueUnitUpgradeId": 678,
      "unitProductionBuildings": {
        "villager": [
          "town-center"
        ],
        "scout-cavalry-line": [
          "stable"
        ],
        "archer": [
          "archery-range"
        ],
        "skirmisher-line": [
          "archery-range"
        ],
        "elite-skirmisher": [
          "archery-range"
        ],
        "spearman-line": [
          "barracks"
        ],
        "pikeman": [
          "barracks"
        ],
        "halberdier": [
          "barracks"
        ],
        "knight-line": [
          "stable"
        ],
        "mangonel-line": [
          "siege-workshop"
        ],
        "scorpion-line": [
          "siege-workshop"
        ],
        "battering-ram-line": [
          "siege-workshop"
        ],
        "trebuchet": [
          "castle"
        ],
        "cavalry-archer-line": [
          "archery-range"
        ],
        "militia-line": [
          "barracks"
        ],
        "konnik-line": [
          "castle",
          "krepost"
        ]
      },
      "unitMinAge": {
        "villager": "dark",
        "scout-cavalry-line": "feudal",
        "archer": "feudal",
        "skirmisher-line": "feudal",
        "elite-skirmisher": "castle",
        "spearman-line": "feudal",
        "pikeman": "castle",
        "halberdier": "imperial",
        "knight-line": "castle",
        "mangonel-line": "castle",
        "scorpion-line": "castle",
        "battering-ram-line": "castle",
        "trebuchet": "imperial",
        "cavalry-archer-line": "castle",
        "militia-line": "dark",
        "konnik-line": "castle"
      },
      "researchAgeOverrides": {},
      "uniqueUnitUpgradeCost": {},
      "uniqueUnitProducerIds": [
        82,
        1251
      ],
      "uniqueUnitUpgradeToken": "my-unique-unit-upgrade"
    },
    "tatars": {
      "label": "Tatars",
      "uniqueUnitId": 1228,
      "eliteUniqueUnitId": 1230,
      "uniqueUnitLineId": -242,
      "uniqueUnit": "keshik-line",
      "uniqueUnitLabel": "Keshik",
      "uniqueUnitNativeToken": "my-unique-unit-line",
      "uniqueUnitProducerId": 82,
      "uniqueUnitMinAge": 3,
      "uniqueUnitCost": {
        "Food": 60,
        "Gold": 40
      },
      "uniqueUnitTrainTime": 17,
      "uniqueTechIds": [
        688,
        687
      ],
      "uniqueTechs": [
        {
          "id": 688,
          "label": "Malay UT",
          "cost": {
            "Gold": 400,
            "Wood": 500
          },
          "age": 3
        },
        {
          "id": 687,
          "label": "Malay UT",
          "cost": {
            "Gold": 300,
            "Wood": 400
          },
          "age": 4
        }
      ],
      "requiresHouses": true,
      "foodProductionBuilding": "farm",
      "resourceDropoffBuildings": {
        "food": [
          "town-center",
          "mill"
        ],
        "wood": [
          "lumber-camp"
        ],
        "gold": [
          "mining-camp"
        ],
        "stone": [
          "mining-camp"
        ]
      },
      "sourceUnits": [
        4,
        5,
        6,
        7,
        13,
        17,
        21,
        24,
        38,
        39,
        74,
        75,
        77,
        83,
        93,
        125,
        128,
        279,
        280,
        283,
        329,
        330,
        331,
        358,
        359,
        420,
        422,
        440,
        441,
        442,
        448,
        473,
        474,
        527,
        529,
        532,
        539,
        542,
        545,
        546,
        548,
        550,
        691,
        1103,
        1104,
        1105,
        1228,
        1230,
        1258,
        1263,
        1370,
        1372,
        2626,
        2627,
        2628
      ],
      "sourceBuildings": [
        12,
        45,
        49,
        50,
        68,
        70,
        72,
        79,
        82,
        84,
        87,
        101,
        103,
        104,
        109,
        117,
        155,
        199,
        209,
        234,
        236,
        276,
        487,
        562,
        584,
        598,
        621,
        792
      ],
      "sourceTechnologies": [
        8,
        12,
        13,
        14,
        15,
        17,
        22,
        23,
        34,
        35,
        39,
        46,
        47,
        48,
        50,
        54,
        55,
        64,
        65,
        67,
        68,
        74,
        75,
        80,
        81,
        82,
        93,
        101,
        102,
        103,
        140,
        182,
        194,
        199,
        200,
        201,
        202,
        203,
        211,
        212,
        213,
        215,
        219,
        230,
        233,
        249,
        252,
        278,
        280,
        315,
        319,
        321,
        322,
        374,
        375,
        377,
        380,
        408,
        435,
        436,
        437,
        441,
        602,
        687,
        688,
        906,
        907,
        908
      ],
      "uniqueUnitUpgradeId": 680,
      "unitProductionBuildings": {
        "villager": [
          "town-center"
        ],
        "scout-cavalry-line": [
          "stable"
        ],
        "archer": [
          "archery-range"
        ],
        "crossbowman": [
          "archery-range"
        ],
        "skirmisher-line": [
          "archery-range"
        ],
        "elite-skirmisher": [
          "archery-range"
        ],
        "spearman-line": [
          "barracks"
        ],
        "pikeman": [
          "barracks"
        ],
        "halberdier": [
          "barracks"
        ],
        "knight-line": [
          "stable"
        ],
        "hand-cannoneer": [
          "archery-range"
        ],
        "mangonel-line": [
          "siege-workshop"
        ],
        "scorpion-line": [
          "siege-workshop"
        ],
        "battering-ram-line": [
          "siege-workshop"
        ],
        "trebuchet": [
          "castle"
        ],
        "camel-line": [
          "stable"
        ],
        "steppe-lancer-line": [
          "stable"
        ],
        "cavalry-archer-line": [
          "archery-range"
        ],
        "militia-line": [
          "barracks"
        ],
        "keshik-line": [
          "castle"
        ]
      },
      "unitMinAge": {
        "villager": "dark",
        "scout-cavalry-line": "feudal",
        "archer": "feudal",
        "crossbowman": "castle",
        "skirmisher-line": "feudal",
        "elite-skirmisher": "castle",
        "spearman-line": "feudal",
        "pikeman": "castle",
        "halberdier": "imperial",
        "knight-line": "castle",
        "hand-cannoneer": "imperial",
        "mangonel-line": "castle",
        "scorpion-line": "castle",
        "battering-ram-line": "castle",
        "trebuchet": "imperial",
        "camel-line": "castle",
        "steppe-lancer-line": "castle",
        "cavalry-archer-line": "castle",
        "militia-line": "dark",
        "keshik-line": "castle"
      },
      "researchAgeOverrides": {},
      "uniqueUnitUpgradeCost": {
        "Food": 700,
        "Gold": 600
      },
      "uniqueUnitProducerIds": [
        82
      ],
      "uniqueUnitUpgradeToken": "my-unique-unit-upgrade"
    },
    "cumans": {
      "label": "Cumans",
      "uniqueUnitId": 1231,
      "eliteUniqueUnitId": 1233,
      "uniqueUnitLineId": -243,
      "uniqueUnit": "kipchak-line",
      "uniqueUnitLabel": "Kipchak",
      "uniqueUnitNativeToken": "my-unique-unit-line",
      "uniqueUnitProducerId": 82,
      "uniqueUnitMinAge": 3,
      "uniqueUnitCost": {
        "Gold": 35,
        "Wood": 60
      },
      "uniqueUnitTrainTime": 20,
      "uniqueTechIds": [
        690,
        689
      ],
      "uniqueTechs": [
        {
          "id": 690,
          "label": "Burmese UT",
          "cost": {
            "Food": 650,
            "Gold": 400
          },
          "age": 3
        },
        {
          "id": 689,
          "label": "Burmese UT",
          "cost": {
            "Food": 200,
            "Wood": 300
          },
          "age": 4
        }
      ],
      "requiresHouses": true,
      "foodProductionBuilding": "farm",
      "resourceDropoffBuildings": {
        "food": [
          "town-center",
          "mill"
        ],
        "wood": [
          "lumber-camp"
        ],
        "gold": [
          "mining-camp"
        ],
        "stone": [
          "mining-camp"
        ]
      },
      "sourceUnits": [
        4,
        6,
        7,
        13,
        17,
        21,
        24,
        38,
        39,
        74,
        75,
        77,
        83,
        93,
        125,
        128,
        279,
        280,
        283,
        329,
        331,
        358,
        359,
        422,
        440,
        441,
        442,
        448,
        473,
        474,
        527,
        529,
        532,
        539,
        545,
        546,
        548,
        550,
        567,
        569,
        588,
        1103,
        1104,
        1105,
        1231,
        1233,
        1258,
        1260,
        1370,
        1372,
        2626,
        2627,
        2628,
        2633
      ],
      "sourceBuildings": [
        12,
        45,
        49,
        50,
        68,
        70,
        72,
        79,
        82,
        84,
        87,
        101,
        103,
        104,
        109,
        199,
        209,
        276,
        562,
        584,
        598,
        621,
        792
      ],
      "sourceTechnologies": [
        8,
        12,
        13,
        14,
        15,
        17,
        22,
        23,
        34,
        35,
        45,
        46,
        47,
        48,
        50,
        55,
        65,
        67,
        68,
        74,
        75,
        76,
        77,
        80,
        81,
        82,
        93,
        101,
        102,
        103,
        182,
        199,
        200,
        202,
        203,
        211,
        212,
        213,
        215,
        219,
        221,
        231,
        249,
        252,
        278,
        280,
        315,
        319,
        321,
        322,
        374,
        379,
        380,
        408,
        435,
        436,
        437,
        439,
        441,
        602,
        689,
        690,
        906,
        908
      ],
      "uniqueUnitUpgradeId": 682,
      "unitProductionBuildings": {
        "villager": [
          "town-center"
        ],
        "scout-cavalry-line": [
          "stable"
        ],
        "archer": [
          "archery-range"
        ],
        "crossbowman": [
          "archery-range"
        ],
        "skirmisher-line": [
          "archery-range"
        ],
        "elite-skirmisher": [
          "archery-range"
        ],
        "spearman-line": [
          "barracks"
        ],
        "pikeman": [
          "barracks"
        ],
        "halberdier": [
          "barracks"
        ],
        "knight-line": [
          "stable"
        ],
        "mangonel-line": [
          "siege-workshop"
        ],
        "scorpion-line": [
          "siege-workshop"
        ],
        "battering-ram-line": [
          "siege-workshop"
        ],
        "trebuchet": [
          "castle"
        ],
        "camel-line": [
          "stable"
        ],
        "steppe-lancer-line": [
          "stable"
        ],
        "cavalry-archer-line": [
          "archery-range"
        ],
        "militia-line": [
          "barracks"
        ],
        "kipchak-line": [
          "castle"
        ]
      },
      "unitMinAge": {
        "villager": "dark",
        "scout-cavalry-line": "feudal",
        "archer": "feudal",
        "crossbowman": "castle",
        "skirmisher-line": "feudal",
        "elite-skirmisher": "castle",
        "spearman-line": "feudal",
        "pikeman": "castle",
        "halberdier": "imperial",
        "knight-line": "castle",
        "mangonel-line": "castle",
        "scorpion-line": "castle",
        "battering-ram-line": "feudal",
        "trebuchet": "imperial",
        "camel-line": "castle",
        "steppe-lancer-line": "castle",
        "cavalry-archer-line": "castle",
        "militia-line": "dark",
        "kipchak-line": "castle"
      },
      "researchAgeOverrides": {
        "ri-capped-ram": "castle"
      },
      "uniqueUnitUpgradeCost": {
        "Food": 1100,
        "Wood": 1000
      },
      "uniqueUnitProducerIds": [
        82
      ],
      "uniqueUnitUpgradeToken": "my-unique-unit-upgrade"
    },
    "lithuanians": {
      "label": "Lithuanians",
      "uniqueUnitId": 1234,
      "eliteUniqueUnitId": 1236,
      "uniqueUnitLineId": -244,
      "uniqueUnit": "leitis-line",
      "uniqueUnitLabel": "Leitis",
      "uniqueUnitNativeToken": "my-unique-unit-line",
      "uniqueUnitProducerId": 82,
      "uniqueUnitMinAge": 3,
      "uniqueUnitCost": {
        "Food": 70,
        "Gold": 50
      },
      "uniqueUnitTrainTime": 20,
      "uniqueTechIds": [
        692,
        691
      ],
      "uniqueTechs": [
        {
          "id": 692,
          "label": "Vietnamese UT",
          "cost": {
            "Food": 500,
            "Gold": 200
          },
          "age": 3
        },
        {
          "id": 691,
          "label": "Vietnamese UT",
          "cost": {
            "Food": 250,
            "Gold": 250
          },
          "age": 4
        }
      ],
      "requiresHouses": true,
      "foodProductionBuilding": "farm",
      "resourceDropoffBuildings": {
        "food": [
          "town-center",
          "mill"
        ],
        "wood": [
          "lumber-camp"
        ],
        "gold": [
          "mining-camp"
        ],
        "stone": [
          "mining-camp"
        ]
      },
      "sourceUnits": [
        4,
        5,
        6,
        7,
        13,
        17,
        21,
        24,
        36,
        38,
        39,
        74,
        75,
        77,
        83,
        93,
        125,
        128,
        279,
        280,
        283,
        331,
        358,
        359,
        420,
        422,
        440,
        442,
        448,
        473,
        474,
        527,
        529,
        532,
        539,
        545,
        546,
        550,
        567,
        569,
        691,
        1103,
        1104,
        1105,
        1234,
        1236,
        1258,
        1707,
        2626,
        2627
      ],
      "sourceBuildings": [
        12,
        45,
        49,
        50,
        68,
        70,
        72,
        79,
        82,
        84,
        87,
        101,
        103,
        104,
        109,
        117,
        155,
        199,
        209,
        234,
        235,
        236,
        276,
        487,
        562,
        584,
        598,
        621,
        792
      ],
      "sourceTechnologies": [
        8,
        12,
        13,
        14,
        15,
        17,
        22,
        23,
        34,
        35,
        39,
        45,
        46,
        47,
        48,
        50,
        51,
        54,
        55,
        63,
        64,
        65,
        67,
        68,
        74,
        76,
        80,
        81,
        82,
        93,
        101,
        102,
        103,
        140,
        194,
        199,
        200,
        201,
        202,
        203,
        211,
        212,
        213,
        215,
        219,
        221,
        230,
        231,
        233,
        249,
        252,
        278,
        279,
        280,
        315,
        316,
        319,
        322,
        374,
        375,
        379,
        380,
        408,
        435,
        437,
        438,
        439,
        441,
        602,
        691,
        692,
        906,
        907,
        908
      ],
      "uniqueUnitUpgradeId": 684,
      "unitProductionBuildings": {
        "villager": [
          "town-center"
        ],
        "scout-cavalry-line": [
          "stable"
        ],
        "archer": [
          "archery-range"
        ],
        "crossbowman": [
          "archery-range"
        ],
        "skirmisher-line": [
          "archery-range"
        ],
        "elite-skirmisher": [
          "archery-range"
        ],
        "spearman-line": [
          "barracks"
        ],
        "pikeman": [
          "barracks"
        ],
        "halberdier": [
          "barracks"
        ],
        "knight-line": [
          "stable"
        ],
        "hand-cannoneer": [
          "archery-range"
        ],
        "mangonel-line": [
          "siege-workshop"
        ],
        "scorpion-line": [
          "siege-workshop"
        ],
        "battering-ram-line": [
          "siege-workshop"
        ],
        "trebuchet": [
          "castle"
        ],
        "cavalry-archer-line": [
          "archery-range"
        ],
        "militia-line": [
          "barracks"
        ],
        "leitis-line": [
          "castle"
        ]
      },
      "unitMinAge": {
        "villager": "dark",
        "scout-cavalry-line": "feudal",
        "archer": "feudal",
        "crossbowman": "castle",
        "skirmisher-line": "feudal",
        "elite-skirmisher": "castle",
        "spearman-line": "feudal",
        "pikeman": "castle",
        "halberdier": "imperial",
        "knight-line": "castle",
        "hand-cannoneer": "imperial",
        "mangonel-line": "castle",
        "scorpion-line": "castle",
        "battering-ram-line": "castle",
        "trebuchet": "imperial",
        "cavalry-archer-line": "castle",
        "militia-line": "dark",
        "leitis-line": "castle"
      },
      "researchAgeOverrides": {},
      "uniqueUnitUpgradeCost": {
        "Food": 750,
        "Gold": 750
      },
      "uniqueUnitProducerIds": [
        82
      ],
      "uniqueUnitUpgradeToken": "my-unique-unit-upgrade"
    },
    "burgundians": {
      "label": "Burgundians",
      "uniqueUnitId": 1655,
      "eliteUniqueUnitId": 1657,
      "uniqueUnitLineId": -240,
      "uniqueUnit": "coustillier-line",
      "uniqueUnitLabel": "Coustillier",
      "uniqueUnitNativeToken": "my-unique-unit-line",
      "uniqueUnitProducerId": 82,
      "uniqueUnitMinAge": 3,
      "uniqueUnitCost": {
        "Food": 55,
        "Gold": 55
      },
      "uniqueUnitTrainTime": 15,
      "uniqueTechIds": [
        755,
        754
      ],
      "uniqueTechs": [
        {
          "id": 755,
          "label": "Flemish Revolution",
          "cost": {
            "Food": 200,
            "Gold": 150
          },
          "age": 3
        },
        {
          "id": 754,
          "label": "Burgundian Vineyards",
          "cost": {
            "Food": 400,
            "Gold": 300
          },
          "age": 4
        }
      ],
      "requiresHouses": true,
      "foodProductionBuilding": "farm",
      "resourceDropoffBuildings": {
        "food": [
          "town-center",
          "mill"
        ],
        "wood": [
          "lumber-camp"
        ],
        "gold": [
          "mining-camp"
        ],
        "stone": [
          "mining-camp"
        ]
      },
      "sourceUnits": [
        4,
        5,
        6,
        7,
        13,
        17,
        21,
        24,
        36,
        38,
        74,
        75,
        77,
        83,
        93,
        125,
        128,
        279,
        280,
        283,
        331,
        358,
        359,
        420,
        422,
        440,
        441,
        442,
        448,
        473,
        527,
        529,
        532,
        539,
        545,
        546,
        550,
        567,
        569,
        691,
        1103,
        1104,
        1105,
        1258,
        1655,
        1657,
        1699,
        2626,
        2627,
        2628,
        2700
      ],
      "sourceBuildings": [
        12,
        45,
        49,
        50,
        68,
        70,
        72,
        79,
        82,
        84,
        87,
        101,
        103,
        104,
        109,
        117,
        155,
        199,
        209,
        234,
        235,
        236,
        276,
        487,
        562,
        584,
        598,
        621,
        792
      ],
      "sourceTechnologies": [
        8,
        12,
        13,
        14,
        15,
        17,
        22,
        23,
        34,
        35,
        39,
        45,
        46,
        47,
        48,
        50,
        51,
        54,
        55,
        63,
        64,
        65,
        67,
        68,
        74,
        75,
        76,
        77,
        80,
        81,
        82,
        93,
        101,
        102,
        103,
        140,
        182,
        194,
        199,
        200,
        201,
        202,
        203,
        211,
        212,
        213,
        215,
        221,
        230,
        231,
        233,
        249,
        252,
        278,
        279,
        280,
        315,
        316,
        319,
        321,
        322,
        374,
        379,
        408,
        441,
        602,
        608,
        754,
        755,
        906,
        907,
        908,
        909,
        910
      ],
      "uniqueUnitUpgradeId": 751,
      "unitProductionBuildings": {
        "villager": [
          "town-center"
        ],
        "scout-cavalry-line": [
          "stable"
        ],
        "archer": [
          "archery-range"
        ],
        "crossbowman": [
          "archery-range"
        ],
        "skirmisher-line": [
          "archery-range"
        ],
        "elite-skirmisher": [
          "archery-range"
        ],
        "spearman-line": [
          "barracks"
        ],
        "pikeman": [
          "barracks"
        ],
        "halberdier": [
          "barracks"
        ],
        "knight-line": [
          "stable"
        ],
        "hand-cannoneer": [
          "archery-range"
        ],
        "mangonel-line": [
          "siege-workshop"
        ],
        "scorpion-line": [
          "siege-workshop"
        ],
        "battering-ram-line": [
          "siege-workshop"
        ],
        "trebuchet": [
          "castle"
        ],
        "militia-line": [
          "barracks"
        ],
        "coustillier-line": [
          "castle"
        ]
      },
      "unitMinAge": {
        "villager": "dark",
        "scout-cavalry-line": "feudal",
        "archer": "feudal",
        "crossbowman": "castle",
        "skirmisher-line": "feudal",
        "elite-skirmisher": "castle",
        "spearman-line": "feudal",
        "pikeman": "castle",
        "halberdier": "imperial",
        "knight-line": "castle",
        "hand-cannoneer": "imperial",
        "mangonel-line": "castle",
        "scorpion-line": "castle",
        "battering-ram-line": "castle",
        "trebuchet": "imperial",
        "militia-line": "dark",
        "coustillier-line": "castle"
      },
      "researchAgeOverrides": {
        "ri-cavalier": "castle"
      },
      "uniqueUnitUpgradeCost": {
        "Food": 1000,
        "Gold": 800
      },
      "uniqueUnitProducerIds": [
        82
      ],
      "uniqueUnitUpgradeToken": "my-unique-unit-upgrade"
    },
    "sicilians": {
      "label": "Sicilians",
      "uniqueUnitId": 1658,
      "eliteUniqueUnitId": 1659,
      "uniqueUnitLineId": -239,
      "uniqueUnit": "serjeant-line",
      "uniqueUnitLabel": "Serjeant",
      "uniqueUnitNativeToken": "my-unique-unit-line",
      "uniqueUnitProducerId": 82,
      "uniqueUnitMinAge": 2,
      "uniqueUnitCost": {
        "Food": 55,
        "Gold": 25
      },
      "uniqueUnitTrainTime": 12,
      "uniqueTechIds": [
        757,
        756
      ],
      "uniqueTechs": [
        {
          "id": 757,
          "label": "Hauberk",
          "cost": {
            "Food": 700,
            "Gold": 600
          },
          "age": 3
        },
        {
          "id": 756,
          "label": "First Crusade",
          "cost": {
            "Food": 400,
            "Gold": 300
          },
          "age": 4
        }
      ],
      "requiresHouses": true,
      "foodProductionBuilding": "farm",
      "resourceDropoffBuildings": {
        "food": [
          "town-center",
          "mill"
        ],
        "wood": [
          "lumber-camp"
        ],
        "gold": [
          "mining-camp"
        ],
        "stone": [
          "mining-camp"
        ]
      },
      "sourceUnits": [
        4,
        6,
        7,
        13,
        17,
        21,
        24,
        38,
        74,
        75,
        77,
        83,
        93,
        125,
        128,
        279,
        280,
        283,
        331,
        358,
        359,
        420,
        422,
        440,
        442,
        448,
        473,
        492,
        527,
        528,
        529,
        532,
        539,
        542,
        545,
        546,
        548,
        550,
        567,
        588,
        1103,
        1104,
        1105,
        1258,
        1658,
        1659,
        1660,
        1661,
        1786,
        1787,
        1788,
        2626,
        2627,
        2628,
        2700,
        2701
      ],
      "sourceBuildings": [
        12,
        45,
        49,
        50,
        68,
        70,
        72,
        82,
        84,
        87,
        101,
        103,
        104,
        109,
        117,
        199,
        209,
        276,
        487,
        562,
        584,
        598,
        621,
        792,
        1665
      ],
      "sourceTechnologies": [
        8,
        12,
        13,
        14,
        15,
        17,
        22,
        23,
        34,
        35,
        39,
        45,
        46,
        47,
        48,
        50,
        55,
        65,
        67,
        68,
        74,
        75,
        76,
        77,
        80,
        81,
        82,
        93,
        101,
        102,
        103,
        182,
        199,
        200,
        201,
        202,
        203,
        211,
        212,
        213,
        215,
        231,
        233,
        249,
        252,
        278,
        279,
        280,
        315,
        321,
        322,
        373,
        374,
        375,
        377,
        379,
        380,
        408,
        435,
        441,
        602,
        608,
        756,
        757,
        875,
        906,
        907,
        908,
        909,
        1452
      ],
      "uniqueUnitUpgradeId": 753,
      "unitProductionBuildings": {
        "villager": [
          "town-center"
        ],
        "scout-cavalry-line": [
          "stable"
        ],
        "archer": [
          "archery-range"
        ],
        "crossbowman": [
          "archery-range"
        ],
        "arbalest": [
          "archery-range"
        ],
        "skirmisher-line": [
          "archery-range"
        ],
        "elite-skirmisher": [
          "archery-range"
        ],
        "spearman-line": [
          "barracks",
          "donjon"
        ],
        "pikeman": [
          "barracks"
        ],
        "halberdier": [
          "barracks"
        ],
        "knight-line": [
          "stable"
        ],
        "mangonel-line": [
          "siege-workshop"
        ],
        "scorpion-line": [
          "siege-workshop"
        ],
        "battering-ram-line": [
          "siege-workshop"
        ],
        "trebuchet": [
          "castle"
        ],
        "militia-line": [
          "barracks"
        ],
        "serjeant-line": [
          "castle",
          "donjon"
        ]
      },
      "unitMinAge": {
        "villager": "dark",
        "scout-cavalry-line": "feudal",
        "archer": "feudal",
        "crossbowman": "castle",
        "arbalest": "imperial",
        "skirmisher-line": "feudal",
        "elite-skirmisher": "castle",
        "spearman-line": "feudal",
        "pikeman": "castle",
        "halberdier": "imperial",
        "knight-line": "castle",
        "mangonel-line": "castle",
        "scorpion-line": "castle",
        "battering-ram-line": "castle",
        "trebuchet": "imperial",
        "militia-line": "dark",
        "serjeant-line": "feudal"
      },
      "researchAgeOverrides": {},
      "uniqueUnitUpgradeCost": {
        "Food": 800,
        "Gold": 675
      },
      "uniqueUnitProducerIds": [
        82,
        1665
      ],
      "uniqueUnitUpgradeToken": "my-unique-unit-upgrade"
    },
    "poles": {
      "label": "Poles",
      "uniqueUnitId": 1701,
      "eliteUniqueUnitId": 1703,
      "uniqueUnitLineId": -237,
      "uniqueUnit": "obuch-line",
      "uniqueUnitLabel": "Obuch",
      "uniqueUnitNativeToken": "my-unique-unit-line",
      "uniqueUnitProducerId": 82,
      "uniqueUnitMinAge": 3,
      "uniqueUnitCost": {
        "Food": 55,
        "Gold": 20
      },
      "uniqueUnitTrainTime": 12,
      "uniqueTechIds": [
        783,
        782
      ],
      "uniqueTechs": [
        {
          "id": 783,
          "label": "Lechitic Legacy",
          "cost": {
            "Food": 750,
            "Gold": 550
          },
          "age": 3
        },
        {
          "id": 782,
          "label": "Szlachta Privileges",
          "cost": {
            "Food": 500,
            "Gold": 300
          },
          "age": 4
        }
      ],
      "requiresHouses": true,
      "foodProductionBuilding": "farm",
      "resourceDropoffBuildings": {
        "food": [
          "town-center",
          "mill",
          "folwark"
        ],
        "wood": [
          "lumber-camp"
        ],
        "gold": [
          "mining-camp"
        ],
        "stone": [
          "mining-camp"
        ]
      },
      "sourceUnits": [
        4,
        6,
        7,
        13,
        17,
        21,
        24,
        36,
        38,
        74,
        75,
        77,
        83,
        93,
        125,
        128,
        279,
        280,
        283,
        331,
        358,
        420,
        422,
        440,
        442,
        448,
        473,
        492,
        527,
        529,
        532,
        539,
        545,
        546,
        548,
        550,
        567,
        1103,
        1104,
        1105,
        1258,
        1701,
        1703,
        1707,
        2626,
        2627,
        2628,
        2700,
        2701
      ],
      "sourceBuildings": [
        12,
        45,
        49,
        50,
        70,
        72,
        79,
        82,
        84,
        87,
        101,
        103,
        104,
        109,
        117,
        155,
        199,
        209,
        234,
        235,
        236,
        276,
        487,
        562,
        584,
        598,
        621,
        792,
        1734
      ],
      "sourceTechnologies": [
        8,
        12,
        13,
        14,
        17,
        22,
        23,
        34,
        35,
        39,
        45,
        46,
        47,
        48,
        50,
        54,
        55,
        63,
        64,
        65,
        67,
        68,
        74,
        75,
        76,
        77,
        81,
        82,
        93,
        101,
        102,
        103,
        140,
        194,
        199,
        200,
        201,
        202,
        203,
        211,
        212,
        213,
        215,
        230,
        231,
        249,
        252,
        278,
        279,
        280,
        315,
        316,
        321,
        322,
        374,
        377,
        379,
        408,
        435,
        437,
        438,
        441,
        602,
        608,
        782,
        783,
        906,
        907,
        908
      ],
      "uniqueUnitUpgradeId": 779,
      "unitProductionBuildings": {
        "villager": [
          "town-center"
        ],
        "scout-cavalry-line": [
          "stable"
        ],
        "archer": [
          "archery-range"
        ],
        "crossbowman": [
          "archery-range"
        ],
        "arbalest": [
          "archery-range"
        ],
        "skirmisher-line": [
          "archery-range"
        ],
        "elite-skirmisher": [
          "archery-range"
        ],
        "spearman-line": [
          "barracks"
        ],
        "pikeman": [
          "barracks"
        ],
        "knight-line": [
          "stable"
        ],
        "mangonel-line": [
          "siege-workshop"
        ],
        "scorpion-line": [
          "siege-workshop"
        ],
        "battering-ram-line": [
          "siege-workshop"
        ],
        "trebuchet": [
          "castle"
        ],
        "militia-line": [
          "barracks"
        ],
        "obuch-line": [
          "castle"
        ]
      },
      "unitMinAge": {
        "villager": "dark",
        "scout-cavalry-line": "feudal",
        "archer": "feudal",
        "crossbowman": "castle",
        "arbalest": "imperial",
        "skirmisher-line": "feudal",
        "elite-skirmisher": "castle",
        "spearman-line": "feudal",
        "pikeman": "castle",
        "knight-line": "castle",
        "mangonel-line": "castle",
        "scorpion-line": "castle",
        "battering-ram-line": "castle",
        "trebuchet": "imperial",
        "militia-line": "dark",
        "obuch-line": "castle"
      },
      "researchAgeOverrides": {},
      "uniqueUnitUpgradeCost": {
        "Food": 800,
        "Gold": 600
      },
      "uniqueUnitProducerIds": [
        82
      ],
      "uniqueUnitUpgradeToken": "my-unique-unit-upgrade"
    },
    "bohemians": {
      "label": "Bohemians",
      "uniqueUnitId": 1704,
      "eliteUniqueUnitId": 1706,
      "uniqueUnitLineId": -236,
      "uniqueUnit": "hussite-wagon-line",
      "uniqueUnitLabel": "Hussite Wagon",
      "uniqueUnitNativeToken": "my-unique-unit-line",
      "uniqueUnitProducerId": 82,
      "uniqueUnitMinAge": 3,
      "uniqueUnitCost": {
        "Gold": 80,
        "Wood": 110
      },
      "uniqueUnitTrainTime": 30,
      "uniqueTechIds": [
        785,
        784
      ],
      "uniqueTechs": [
        {
          "id": 785,
          "label": "Hussite Reforms",
          "cost": {
            "Food": 500,
            "Gold": 450
          },
          "age": 3
        },
        {
          "id": 784,
          "label": "Wagenburg Tactics",
          "cost": {
            "Food": 300,
            "Gold": 300
          },
          "age": 4
        }
      ],
      "requiresHouses": true,
      "foodProductionBuilding": "farm",
      "resourceDropoffBuildings": {
        "food": [
          "town-center",
          "mill"
        ],
        "wood": [
          "lumber-camp"
        ],
        "gold": [
          "mining-camp"
        ],
        "stone": [
          "mining-camp"
        ]
      },
      "sourceUnits": [
        4,
        5,
        6,
        7,
        13,
        17,
        21,
        24,
        36,
        38,
        74,
        75,
        77,
        83,
        93,
        125,
        128,
        279,
        280,
        283,
        331,
        358,
        359,
        420,
        422,
        440,
        442,
        448,
        473,
        492,
        527,
        529,
        539,
        542,
        545,
        546,
        550,
        567,
        691,
        1103,
        1104,
        1105,
        1258,
        1704,
        1706,
        1709,
        2626,
        2627,
        2628,
        2700
      ],
      "sourceBuildings": [
        12,
        45,
        49,
        50,
        68,
        70,
        72,
        79,
        82,
        84,
        87,
        101,
        103,
        104,
        109,
        117,
        155,
        199,
        209,
        234,
        235,
        236,
        276,
        487,
        562,
        584,
        598,
        621,
        792
      ],
      "sourceTechnologies": [
        8,
        13,
        14,
        15,
        17,
        22,
        23,
        34,
        35,
        39,
        45,
        46,
        47,
        48,
        50,
        51,
        55,
        63,
        64,
        65,
        67,
        68,
        74,
        75,
        76,
        77,
        81,
        82,
        93,
        101,
        102,
        103,
        140,
        182,
        194,
        199,
        200,
        201,
        202,
        203,
        211,
        212,
        213,
        215,
        219,
        221,
        230,
        231,
        233,
        249,
        252,
        278,
        279,
        280,
        315,
        316,
        319,
        321,
        322,
        374,
        377,
        408,
        438,
        439,
        441,
        602,
        608,
        784,
        785,
        906,
        908,
        909,
        910
      ],
      "uniqueUnitUpgradeId": 781,
      "unitProductionBuildings": {
        "villager": [
          "town-center"
        ],
        "scout-cavalry-line": [
          "stable"
        ],
        "archer": [
          "archery-range"
        ],
        "crossbowman": [
          "archery-range"
        ],
        "arbalest": [
          "archery-range"
        ],
        "skirmisher-line": [
          "archery-range"
        ],
        "elite-skirmisher": [
          "archery-range"
        ],
        "spearman-line": [
          "barracks"
        ],
        "pikeman": [
          "barracks"
        ],
        "halberdier": [
          "barracks"
        ],
        "knight-line": [
          "stable"
        ],
        "hand-cannoneer": [
          "archery-range"
        ],
        "mangonel-line": [
          "siege-workshop"
        ],
        "scorpion-line": [
          "siege-workshop"
        ],
        "battering-ram-line": [
          "siege-workshop"
        ],
        "trebuchet": [
          "castle"
        ],
        "militia-line": [
          "barracks"
        ],
        "hussite-wagon-line": [
          "castle"
        ]
      },
      "unitMinAge": {
        "villager": "dark",
        "scout-cavalry-line": "feudal",
        "archer": "feudal",
        "crossbowman": "castle",
        "arbalest": "imperial",
        "skirmisher-line": "feudal",
        "elite-skirmisher": "castle",
        "spearman-line": "feudal",
        "pikeman": "castle",
        "halberdier": "imperial",
        "knight-line": "castle",
        "hand-cannoneer": "castle",
        "mangonel-line": "castle",
        "scorpion-line": "castle",
        "battering-ram-line": "castle",
        "trebuchet": "imperial",
        "militia-line": "dark",
        "hussite-wagon-line": "castle"
      },
      "researchAgeOverrides": {},
      "uniqueUnitUpgradeCost": {
        "Gold": 600,
        "Wood": 800
      },
      "uniqueUnitProducerIds": [
        82
      ],
      "uniqueUnitUpgradeToken": "my-unique-unit-upgrade"
    },
    "dravidians": {
      "label": "Dravidians",
      "uniqueUnitId": 1735,
      "eliteUniqueUnitId": 1737,
      "uniqueUnitLineId": -234,
      "uniqueUnit": "urumi-swordsman-line",
      "uniqueUnitLabel": "Urumi Swordsman",
      "uniqueUnitNativeToken": "my-unique-unit-line",
      "uniqueUnitProducerId": 82,
      "uniqueUnitMinAge": 3,
      "uniqueUnitCost": {
        "Food": 65,
        "Gold": 20
      },
      "uniqueUnitTrainTime": 9,
      "uniqueTechIds": [
        832,
        831
      ],
      "uniqueTechs": [
        {
          "id": 832,
          "label": "Wootz Steel",
          "cost": {
            "Food": 650,
            "Gold": 550
          },
          "age": 3
        },
        {
          "id": 831,
          "label": "Medical Corps",
          "cost": {
            "Food": 300,
            "Gold": 200
          },
          "age": 4
        }
      ],
      "requiresHouses": true,
      "foodProductionBuilding": "farm",
      "resourceDropoffBuildings": {
        "food": [
          "town-center",
          "mill"
        ],
        "wood": [
          "lumber-camp"
        ],
        "gold": [
          "mining-camp"
        ],
        "stone": [
          "mining-camp"
        ]
      },
      "sourceUnits": [
        4,
        5,
        6,
        7,
        13,
        17,
        21,
        24,
        36,
        74,
        75,
        77,
        83,
        93,
        125,
        128,
        279,
        280,
        331,
        358,
        359,
        420,
        440,
        442,
        448,
        473,
        492,
        527,
        528,
        529,
        532,
        539,
        542,
        545,
        546,
        550,
        567,
        588,
        691,
        873,
        875,
        1103,
        1104,
        1105,
        1132,
        1735,
        1737,
        1744,
        1746,
        1750,
        2626,
        2627,
        2628
      ],
      "sourceBuildings": [
        12,
        45,
        49,
        50,
        68,
        70,
        72,
        79,
        82,
        84,
        87,
        101,
        103,
        104,
        109,
        117,
        155,
        199,
        209,
        234,
        235,
        236,
        276,
        487,
        562,
        584,
        598,
        621,
        792
      ],
      "sourceTechnologies": [
        8,
        13,
        14,
        15,
        17,
        22,
        23,
        34,
        35,
        39,
        45,
        46,
        47,
        48,
        50,
        55,
        63,
        64,
        65,
        67,
        68,
        74,
        75,
        76,
        77,
        81,
        82,
        93,
        101,
        102,
        103,
        140,
        194,
        199,
        200,
        201,
        202,
        203,
        211,
        212,
        213,
        215,
        219,
        221,
        230,
        231,
        249,
        278,
        280,
        315,
        319,
        322,
        373,
        374,
        375,
        379,
        380,
        408,
        437,
        438,
        441,
        602,
        608,
        831,
        832,
        875,
        906,
        907,
        908,
        909,
        910
      ],
      "uniqueUnitUpgradeId": 826,
      "unitProductionBuildings": {
        "villager": [
          "town-center"
        ],
        "scout-cavalry-line": [
          "stable"
        ],
        "archer": [
          "archery-range"
        ],
        "crossbowman": [
          "archery-range"
        ],
        "arbalest": [
          "archery-range"
        ],
        "skirmisher-line": [
          "archery-range"
        ],
        "elite-skirmisher": [
          "archery-range"
        ],
        "spearman-line": [
          "barracks"
        ],
        "pikeman": [
          "barracks"
        ],
        "halberdier": [
          "barracks"
        ],
        "hand-cannoneer": [
          "archery-range"
        ],
        "mangonel-line": [
          "siege-workshop"
        ],
        "scorpion-line": [
          "siege-workshop"
        ],
        "trebuchet": [
          "castle"
        ],
        "battle-elephant-line": [
          "stable"
        ],
        "militia-line": [
          "barracks"
        ],
        "urumi-swordsman-line": [
          "castle"
        ]
      },
      "unitMinAge": {
        "villager": "dark",
        "scout-cavalry-line": "feudal",
        "archer": "feudal",
        "crossbowman": "castle",
        "arbalest": "imperial",
        "skirmisher-line": "feudal",
        "elite-skirmisher": "castle",
        "spearman-line": "feudal",
        "pikeman": "castle",
        "halberdier": "imperial",
        "hand-cannoneer": "imperial",
        "mangonel-line": "castle",
        "scorpion-line": "castle",
        "trebuchet": "imperial",
        "battle-elephant-line": "castle",
        "militia-line": "dark",
        "urumi-swordsman-line": "castle"
      },
      "researchAgeOverrides": {},
      "uniqueUnitUpgradeCost": {
        "Food": 900,
        "Gold": 450
      },
      "uniqueUnitProducerIds": [
        82
      ],
      "uniqueUnitUpgradeToken": "my-unique-unit-upgrade"
    },
    "bengalis": {
      "label": "Bengalis",
      "uniqueUnitId": 1759,
      "eliteUniqueUnitId": 1761,
      "uniqueUnitLineId": -228,
      "uniqueUnit": "ratha-ranged-line",
      "uniqueUnitLabel": "Ratha Ranged",
      "uniqueUnitNativeToken": "my-unique-unit-line",
      "uniqueUnitProducerId": 82,
      "uniqueUnitMinAge": 3,
      "uniqueUnitCost": {
        "Gold": 60,
        "Wood": 60
      },
      "uniqueUnitTrainTime": 24,
      "uniqueTechIds": [
        834,
        833
      ],
      "uniqueTechs": [
        {
          "id": 834,
          "label": "Mahayana",
          "cost": {
            "Gold": 650,
            "Wood": 800
          },
          "age": 3
        },
        {
          "id": 833,
          "label": "Paiks",
          "cost": {
            "Gold": 275,
            "Wood": 375
          },
          "age": 4
        }
      ],
      "requiresHouses": true,
      "foodProductionBuilding": "farm",
      "resourceDropoffBuildings": {
        "food": [
          "town-center",
          "mill"
        ],
        "wood": [
          "lumber-camp"
        ],
        "gold": [
          "mining-camp"
        ],
        "stone": [
          "mining-camp"
        ]
      },
      "sourceUnits": [
        4,
        6,
        7,
        13,
        17,
        21,
        24,
        74,
        75,
        77,
        83,
        93,
        125,
        128,
        279,
        280,
        331,
        358,
        359,
        420,
        440,
        442,
        448,
        473,
        492,
        527,
        529,
        532,
        539,
        542,
        545,
        546,
        550,
        567,
        691,
        873,
        875,
        1103,
        1104,
        1105,
        1132,
        1134,
        1744,
        1746,
        1759,
        1761,
        2626,
        2627,
        2628
      ],
      "sourceBuildings": [
        12,
        45,
        49,
        50,
        68,
        70,
        72,
        79,
        82,
        84,
        87,
        101,
        103,
        104,
        109,
        117,
        155,
        199,
        209,
        234,
        235,
        276,
        487,
        562,
        584,
        598,
        621,
        792
      ],
      "sourceTechnologies": [
        8,
        12,
        13,
        14,
        15,
        17,
        22,
        23,
        34,
        35,
        39,
        45,
        46,
        47,
        48,
        50,
        51,
        55,
        63,
        65,
        67,
        68,
        74,
        75,
        76,
        80,
        81,
        82,
        93,
        101,
        102,
        103,
        140,
        182,
        194,
        199,
        200,
        201,
        202,
        203,
        211,
        212,
        213,
        215,
        219,
        221,
        230,
        231,
        233,
        249,
        252,
        278,
        280,
        315,
        316,
        319,
        322,
        373,
        374,
        375,
        377,
        380,
        408,
        435,
        438,
        441,
        602,
        608,
        833,
        834,
        875,
        906,
        907,
        908,
        909
      ],
      "uniqueUnitUpgradeId": 828,
      "unitProductionBuildings": {
        "villager": [
          "town-center"
        ],
        "scout-cavalry-line": [
          "stable"
        ],
        "archer": [
          "archery-range"
        ],
        "crossbowman": [
          "archery-range"
        ],
        "arbalest": [
          "archery-range"
        ],
        "skirmisher-line": [
          "archery-range"
        ],
        "elite-skirmisher": [
          "archery-range"
        ],
        "spearman-line": [
          "barracks"
        ],
        "pikeman": [
          "barracks"
        ],
        "halberdier": [
          "barracks"
        ],
        "mangonel-line": [
          "siege-workshop"
        ],
        "scorpion-line": [
          "siege-workshop"
        ],
        "trebuchet": [
          "castle"
        ],
        "battle-elephant-line": [
          "stable"
        ],
        "militia-line": [
          "barracks"
        ],
        "ratha-ranged-line": [
          "castle"
        ]
      },
      "unitMinAge": {
        "villager": "dark",
        "scout-cavalry-line": "feudal",
        "archer": "feudal",
        "crossbowman": "castle",
        "arbalest": "imperial",
        "skirmisher-line": "feudal",
        "elite-skirmisher": "castle",
        "spearman-line": "feudal",
        "pikeman": "castle",
        "halberdier": "imperial",
        "mangonel-line": "castle",
        "scorpion-line": "castle",
        "trebuchet": "imperial",
        "battle-elephant-line": "castle",
        "militia-line": "dark",
        "ratha-ranged-line": "castle"
      },
      "researchAgeOverrides": {},
      "uniqueUnitUpgradeCost": {
        "Food": 800,
        "Wood": 800
      },
      "uniqueUnitProducerIds": [
        82
      ],
      "uniqueUnitUpgradeToken": "my-unique-unit-upgrade"
    },
    "gurjaras": {
      "label": "Gurjaras",
      "uniqueUnitId": 1741,
      "eliteUniqueUnitId": 1743,
      "uniqueUnitLineId": -232,
      "uniqueUnit": "chakram-thrower-line",
      "uniqueUnitLabel": "Chakram Thrower",
      "uniqueUnitNativeToken": "my-unique-unit-line",
      "uniqueUnitProducerId": 82,
      "uniqueUnitMinAge": 3,
      "uniqueUnitCost": {
        "Food": 65,
        "Gold": 30
      },
      "uniqueUnitTrainTime": 15,
      "uniqueTechIds": [
        836,
        835
      ],
      "uniqueTechs": [
        {
          "id": 836,
          "label": "Frontier Guards",
          "cost": {
            "Food": 800,
            "Gold": 700
          },
          "age": 3
        },
        {
          "id": 835,
          "label": "Kshatriyas",
          "cost": {
            "Food": 500,
            "Gold": 450
          },
          "age": 4
        }
      ],
      "requiresHouses": true,
      "foodProductionBuilding": "farm",
      "resourceDropoffBuildings": {
        "food": [
          "town-center",
          "mill"
        ],
        "wood": [
          "lumber-camp"
        ],
        "gold": [
          "mining-camp"
        ],
        "stone": [
          "mining-camp"
        ]
      },
      "sourceUnits": [
        4,
        5,
        6,
        7,
        13,
        17,
        21,
        24,
        36,
        74,
        75,
        77,
        83,
        93,
        125,
        128,
        279,
        280,
        329,
        330,
        331,
        420,
        440,
        441,
        442,
        448,
        473,
        527,
        528,
        529,
        539,
        542,
        545,
        546,
        550,
        873,
        875,
        1103,
        1104,
        1105,
        1741,
        1743,
        1744,
        1746,
        1751,
        1753,
        1755,
        2626,
        2627,
        2628
      ],
      "sourceBuildings": [
        12,
        45,
        49,
        50,
        68,
        70,
        72,
        79,
        82,
        84,
        87,
        101,
        103,
        104,
        109,
        117,
        155,
        199,
        209,
        234,
        235,
        276,
        487,
        562,
        584,
        598,
        621,
        792
      ],
      "sourceTechnologies": [
        8,
        12,
        13,
        14,
        17,
        22,
        23,
        34,
        35,
        39,
        46,
        47,
        48,
        50,
        51,
        54,
        55,
        63,
        65,
        67,
        68,
        74,
        76,
        77,
        80,
        81,
        82,
        93,
        101,
        102,
        103,
        140,
        182,
        194,
        199,
        200,
        201,
        202,
        203,
        211,
        212,
        213,
        231,
        233,
        249,
        252,
        278,
        279,
        280,
        315,
        316,
        319,
        322,
        373,
        374,
        379,
        380,
        408,
        435,
        437,
        438,
        439,
        441,
        602,
        835,
        836,
        906,
        907,
        908
      ],
      "uniqueUnitUpgradeId": 830,
      "unitProductionBuildings": {
        "villager": [
          "town-center"
        ],
        "scout-cavalry-line": [
          "stable"
        ],
        "archer": [
          "archery-range"
        ],
        "crossbowman": [
          "archery-range"
        ],
        "skirmisher-line": [
          "archery-range"
        ],
        "elite-skirmisher": [
          "archery-range"
        ],
        "spearman-line": [
          "barracks"
        ],
        "hand-cannoneer": [
          "archery-range"
        ],
        "mangonel-line": [
          "siege-workshop"
        ],
        "scorpion-line": [
          "siege-workshop"
        ],
        "trebuchet": [
          "castle"
        ],
        "camel-line": [
          "stable"
        ],
        "militia-line": [
          "barracks"
        ],
        "chakram-thrower-line": [
          "castle"
        ]
      },
      "unitMinAge": {
        "villager": "dark",
        "scout-cavalry-line": "feudal",
        "archer": "feudal",
        "crossbowman": "castle",
        "skirmisher-line": "feudal",
        "elite-skirmisher": "castle",
        "spearman-line": "feudal",
        "hand-cannoneer": "imperial",
        "mangonel-line": "castle",
        "scorpion-line": "castle",
        "trebuchet": "imperial",
        "camel-line": "feudal",
        "militia-line": "dark",
        "chakram-thrower-line": "castle"
      },
      "researchAgeOverrides": {},
      "uniqueUnitUpgradeCost": {
        "Food": 1000,
        "Gold": 650
      },
      "uniqueUnitProducerIds": [
        82
      ],
      "uniqueUnitUpgradeToken": "my-unique-unit-upgrade"
    },
    "romans": {
      "label": "Romans",
      "uniqueUnitId": 1790,
      "eliteUniqueUnitId": 1792,
      "uniqueUnitLineId": -226,
      "uniqueUnit": "centurion-line",
      "uniqueUnitLabel": "Centurion",
      "uniqueUnitNativeToken": "my-unique-unit-line",
      "uniqueUnitProducerId": 82,
      "uniqueUnitMinAge": 3,
      "uniqueUnitCost": {
        "Food": 75,
        "Gold": 85
      },
      "uniqueUnitTrainTime": 24,
      "uniqueTechIds": [
        884,
        883
      ],
      "uniqueTechs": [
        {
          "id": 884,
          "label": "Comitatenses",
          "cost": {
            "Food": 700,
            "Gold": 800
          },
          "age": 3
        },
        {
          "id": 883,
          "label": "Ballistas",
          "cost": {
            "Gold": 300,
            "Wood": 400
          },
          "age": 4
        }
      ],
      "requiresHouses": true,
      "foodProductionBuilding": "farm",
      "resourceDropoffBuildings": {
        "food": [
          "town-center",
          "mill"
        ],
        "wood": [
          "lumber-camp"
        ],
        "gold": [
          "mining-camp"
        ],
        "stone": [
          "mining-camp"
        ]
      },
      "sourceUnits": [
        4,
        6,
        7,
        13,
        17,
        21,
        24,
        38,
        39,
        74,
        75,
        77,
        83,
        93,
        125,
        128,
        279,
        280,
        283,
        331,
        358,
        359,
        422,
        440,
        442,
        448,
        474,
        527,
        529,
        532,
        539,
        542,
        545,
        546,
        548,
        550,
        1103,
        1104,
        1105,
        1258,
        1790,
        1792,
        1793,
        1795,
        2626,
        2627
      ],
      "sourceBuildings": [
        12,
        45,
        49,
        50,
        68,
        70,
        72,
        79,
        82,
        84,
        87,
        101,
        103,
        104,
        109,
        117,
        155,
        199,
        209,
        234,
        235,
        276,
        487,
        562,
        584,
        598,
        621,
        792
      ],
      "sourceTechnologies": [
        8,
        12,
        13,
        14,
        15,
        17,
        22,
        23,
        34,
        35,
        39,
        45,
        46,
        47,
        48,
        50,
        51,
        55,
        63,
        65,
        67,
        68,
        74,
        75,
        76,
        80,
        81,
        82,
        93,
        101,
        102,
        103,
        140,
        182,
        194,
        199,
        200,
        202,
        203,
        211,
        212,
        213,
        215,
        219,
        230,
        233,
        249,
        252,
        278,
        280,
        315,
        316,
        319,
        321,
        322,
        373,
        374,
        377,
        408,
        435,
        441,
        883,
        884,
        906,
        907,
        908
      ],
      "uniqueUnitUpgradeId": 882,
      "unitProductionBuildings": {
        "villager": [
          "town-center"
        ],
        "scout-cavalry-line": [
          "stable"
        ],
        "archer": [
          "archery-range"
        ],
        "crossbowman": [
          "archery-range"
        ],
        "skirmisher-line": [
          "archery-range"
        ],
        "elite-skirmisher": [
          "archery-range"
        ],
        "spearman-line": [
          "barracks"
        ],
        "pikeman": [
          "barracks"
        ],
        "halberdier": [
          "barracks"
        ],
        "knight-line": [
          "stable"
        ],
        "mangonel-line": [
          "siege-workshop"
        ],
        "scorpion-line": [
          "siege-workshop"
        ],
        "battering-ram-line": [
          "siege-workshop"
        ],
        "trebuchet": [
          "castle"
        ],
        "cavalry-archer-line": [
          "archery-range"
        ],
        "militia-line": [
          "barracks"
        ],
        "centurion-line": [
          "castle"
        ]
      },
      "unitMinAge": {
        "villager": "dark",
        "scout-cavalry-line": "feudal",
        "archer": "feudal",
        "crossbowman": "castle",
        "skirmisher-line": "feudal",
        "elite-skirmisher": "castle",
        "spearman-line": "feudal",
        "pikeman": "castle",
        "halberdier": "imperial",
        "knight-line": "castle",
        "mangonel-line": "castle",
        "scorpion-line": "castle",
        "battering-ram-line": "castle",
        "trebuchet": "imperial",
        "cavalry-archer-line": "castle",
        "militia-line": "dark",
        "centurion-line": "castle"
      },
      "researchAgeOverrides": {},
      "uniqueUnitUpgradeCost": {
        "Food": 1100,
        "Gold": 900
      },
      "uniqueUnitProducerIds": [
        82
      ],
      "uniqueUnitUpgradeToken": "my-unique-unit-upgrade"
    },
    "armenians": {
      "label": "Armenians",
      "uniqueUnitId": 1800,
      "eliteUniqueUnitId": 1802,
      "uniqueUnitLineId": -225,
      "uniqueUnit": "composite-bowman-line",
      "uniqueUnitLabel": "Composite Bowman",
      "uniqueUnitNativeToken": "my-unique-unit-line",
      "uniqueUnitProducerId": 82,
      "uniqueUnitMinAge": 3,
      "uniqueUnitCost": {
        "Gold": 45,
        "Wood": 35
      },
      "uniqueUnitTrainTime": 12,
      "uniqueTechIds": [
        921,
        922
      ],
      "uniqueTechs": [
        {
          "id": 921,
          "label": "Fereters",
          "cost": {
            "Food": 550,
            "Gold": 400
          },
          "age": 3
        },
        {
          "id": 922,
          "label": "Cilician Fleet",
          "cost": {
            "Gold": 300,
            "Wood": 350
          },
          "age": 4
        }
      ],
      "requiresHouses": true,
      "foodProductionBuilding": "farm",
      "resourceDropoffBuildings": {
        "food": [
          "town-center",
          "mill"
        ],
        "wood": [
          "lumber-camp",
          "mule-cart"
        ],
        "gold": [
          "mining-camp",
          "mule-cart"
        ],
        "stone": [
          "mining-camp",
          "mule-cart"
        ]
      },
      "sourceUnits": [
        4,
        6,
        7,
        13,
        17,
        21,
        24,
        38,
        39,
        74,
        75,
        77,
        83,
        93,
        125,
        128,
        279,
        280,
        283,
        331,
        358,
        359,
        422,
        440,
        442,
        448,
        473,
        492,
        527,
        528,
        529,
        539,
        542,
        545,
        546,
        548,
        550,
        567,
        1103,
        1104,
        1105,
        1258,
        1795,
        1800,
        1802,
        1811,
        2626,
        2627,
        2628
      ],
      "sourceBuildings": [
        12,
        45,
        49,
        50,
        68,
        70,
        72,
        79,
        82,
        84,
        87,
        101,
        103,
        109,
        117,
        155,
        199,
        209,
        234,
        236,
        276,
        487,
        598,
        621,
        792,
        1806,
        1808
      ],
      "sourceTechnologies": [
        8,
        13,
        14,
        15,
        17,
        22,
        23,
        34,
        35,
        39,
        45,
        46,
        47,
        48,
        50,
        54,
        55,
        64,
        65,
        67,
        68,
        74,
        75,
        76,
        77,
        81,
        82,
        93,
        101,
        102,
        103,
        140,
        182,
        194,
        199,
        200,
        201,
        202,
        203,
        211,
        212,
        213,
        215,
        219,
        230,
        231,
        233,
        249,
        252,
        278,
        280,
        315,
        316,
        319,
        321,
        322,
        374,
        375,
        379,
        380,
        408,
        435,
        438,
        439,
        441,
        602,
        875,
        906,
        907,
        908,
        909,
        910,
        921,
        922
      ],
      "uniqueUnitUpgradeId": 918,
      "unitProductionBuildings": {
        "villager": [
          "town-center"
        ],
        "scout-cavalry-line": [
          "stable"
        ],
        "archer": [
          "archery-range"
        ],
        "crossbowman": [
          "archery-range"
        ],
        "arbalest": [
          "archery-range"
        ],
        "skirmisher-line": [
          "archery-range"
        ],
        "elite-skirmisher": [
          "archery-range"
        ],
        "spearman-line": [
          "barracks"
        ],
        "pikeman": [
          "barracks"
        ],
        "halberdier": [
          "barracks"
        ],
        "knight-line": [
          "stable"
        ],
        "mangonel-line": [
          "siege-workshop"
        ],
        "scorpion-line": [
          "siege-workshop"
        ],
        "battering-ram-line": [
          "siege-workshop"
        ],
        "trebuchet": [
          "castle"
        ],
        "cavalry-archer-line": [
          "archery-range"
        ],
        "militia-line": [
          "barracks"
        ],
        "composite-bowman-line": [
          "castle"
        ]
      },
      "unitMinAge": {
        "villager": "dark",
        "scout-cavalry-line": "feudal",
        "archer": "feudal",
        "crossbowman": "castle",
        "arbalest": "imperial",
        "skirmisher-line": "feudal",
        "elite-skirmisher": "castle",
        "spearman-line": "dark",
        "pikeman": "feudal",
        "halberdier": "castle",
        "knight-line": "castle",
        "mangonel-line": "castle",
        "scorpion-line": "castle",
        "battering-ram-line": "castle",
        "trebuchet": "imperial",
        "cavalry-archer-line": "castle",
        "militia-line": "dark",
        "composite-bowman-line": "castle"
      },
      "researchAgeOverrides": {
        "ri-pikeman": "feudal",
        "ri-halberdier": "castle",
        "ri-two-handed-swordsman": "castle",
        "ri-long-swordsman": "feudal"
      },
      "uniqueUnitUpgradeCost": {
        "Gold": 500,
        "Wood": 600
      },
      "uniqueUnitProducerIds": [
        82
      ],
      "uniqueUnitUpgradeToken": "my-unique-unit-upgrade"
    },
    "georgians": {
      "label": "Georgians",
      "uniqueUnitId": 1803,
      "eliteUniqueUnitId": 1805,
      "uniqueUnitLineId": -224,
      "uniqueUnit": "monaspa-line",
      "uniqueUnitLabel": "Monaspa",
      "uniqueUnitNativeToken": "my-unique-unit-line",
      "uniqueUnitProducerId": 82,
      "uniqueUnitMinAge": 3,
      "uniqueUnitCost": {
        "Food": 60,
        "Gold": 45
      },
      "uniqueUnitTrainTime": 14,
      "uniqueTechIds": [
        924,
        923
      ],
      "uniqueTechs": [
        {
          "id": 924,
          "label": "Aznauri Cavalry",
          "cost": {
            "Food": 550,
            "Gold": 250
          },
          "age": 3
        },
        {
          "id": 923,
          "label": "Svan Towers",
          "cost": {
            "Food": 300,
            "Gold": 200
          },
          "age": 4
        }
      ],
      "requiresHouses": true,
      "foodProductionBuilding": "farm",
      "resourceDropoffBuildings": {
        "food": [
          "town-center",
          "mill"
        ],
        "wood": [
          "lumber-camp",
          "mule-cart"
        ],
        "gold": [
          "mining-camp",
          "mule-cart"
        ],
        "stone": [
          "mining-camp",
          "mule-cart"
        ]
      },
      "sourceUnits": [
        4,
        5,
        6,
        7,
        13,
        17,
        21,
        24,
        38,
        39,
        74,
        75,
        77,
        83,
        93,
        125,
        128,
        279,
        280,
        283,
        331,
        358,
        359,
        420,
        422,
        440,
        441,
        442,
        448,
        473,
        474,
        527,
        529,
        532,
        539,
        542,
        545,
        546,
        548,
        550,
        567,
        588,
        1103,
        1104,
        1105,
        1258,
        1803,
        1805,
        2626,
        2627
      ],
      "sourceBuildings": [
        12,
        45,
        49,
        50,
        68,
        70,
        72,
        79,
        82,
        84,
        87,
        101,
        103,
        109,
        117,
        155,
        199,
        209,
        234,
        235,
        276,
        487,
        598,
        621,
        792,
        1806,
        1808
      ],
      "sourceTechnologies": [
        8,
        12,
        13,
        14,
        15,
        17,
        22,
        23,
        34,
        35,
        39,
        45,
        46,
        47,
        48,
        50,
        51,
        54,
        55,
        63,
        65,
        67,
        68,
        74,
        75,
        76,
        77,
        80,
        81,
        82,
        93,
        101,
        102,
        103,
        140,
        194,
        199,
        200,
        201,
        202,
        203,
        211,
        212,
        213,
        215,
        230,
        231,
        249,
        252,
        278,
        279,
        280,
        315,
        316,
        321,
        322,
        374,
        377,
        379,
        408,
        435,
        436,
        438,
        439,
        441,
        602,
        608,
        875,
        906,
        908,
        923,
        924
      ],
      "uniqueUnitUpgradeId": 920,
      "unitProductionBuildings": {
        "villager": [
          "town-center"
        ],
        "scout-cavalry-line": [
          "stable"
        ],
        "archer": [
          "archery-range"
        ],
        "crossbowman": [
          "archery-range"
        ],
        "skirmisher-line": [
          "archery-range"
        ],
        "elite-skirmisher": [
          "archery-range"
        ],
        "spearman-line": [
          "barracks"
        ],
        "pikeman": [
          "barracks"
        ],
        "halberdier": [
          "barracks"
        ],
        "knight-line": [
          "stable"
        ],
        "hand-cannoneer": [
          "archery-range"
        ],
        "mangonel-line": [
          "siege-workshop"
        ],
        "scorpion-line": [
          "siege-workshop"
        ],
        "battering-ram-line": [
          "siege-workshop"
        ],
        "trebuchet": [
          "castle"
        ],
        "cavalry-archer-line": [
          "archery-range"
        ],
        "militia-line": [
          "barracks"
        ],
        "monaspa-line": [
          "castle"
        ]
      },
      "unitMinAge": {
        "villager": "dark",
        "scout-cavalry-line": "feudal",
        "archer": "feudal",
        "crossbowman": "castle",
        "skirmisher-line": "feudal",
        "elite-skirmisher": "castle",
        "spearman-line": "feudal",
        "pikeman": "castle",
        "halberdier": "imperial",
        "knight-line": "castle",
        "hand-cannoneer": "imperial",
        "mangonel-line": "castle",
        "scorpion-line": "castle",
        "battering-ram-line": "castle",
        "trebuchet": "imperial",
        "cavalry-archer-line": "castle",
        "militia-line": "dark",
        "monaspa-line": "castle"
      },
      "researchAgeOverrides": {},
      "uniqueUnitUpgradeCost": {
        "Food": 1000,
        "Gold": 700
      },
      "uniqueUnitProducerIds": [
        82
      ],
      "uniqueUnitUpgradeToken": "my-unique-unit-upgrade"
    },
    "shu": {
      "label": "Shu",
      "uniqueUnitId": 1959,
      "eliteUniqueUnitId": 1961,
      "uniqueUnitLineId": -209,
      "uniqueUnit": "white-feather-guard-line",
      "uniqueUnitLabel": "White Feather Guard",
      "uniqueUnitNativeToken": "my-unique-unit-line",
      "uniqueUnitProducerId": 82,
      "uniqueUnitMinAge": 3,
      "uniqueUnitCost": {
        "Food": 60,
        "Gold": 15
      },
      "uniqueUnitTrainTime": 11,
      "uniqueTechIds": [
        1069,
        1070
      ],
      "uniqueTechs": [
        {
          "id": 1069,
          "label": "Bolt Magazine",
          "cost": {
            "Food": 650,
            "Gold": 750
          },
          "age": 3
        },
        {
          "id": 1070,
          "label": "Coiled Serpent Array",
          "cost": {
            "Food": 350,
            "Gold": 300
          },
          "age": 4
        }
      ],
      "requiresHouses": true,
      "foodProductionBuilding": "farm",
      "resourceDropoffBuildings": {
        "food": [
          "town-center",
          "mill"
        ],
        "wood": [
          "lumber-camp"
        ],
        "gold": [
          "mining-camp"
        ],
        "stone": [
          "mining-camp"
        ]
      },
      "sourceUnits": [
        4,
        6,
        7,
        13,
        17,
        21,
        24,
        39,
        74,
        75,
        77,
        83,
        93,
        125,
        128,
        280,
        358,
        359,
        422,
        440,
        442,
        448,
        473,
        474,
        492,
        527,
        528,
        529,
        539,
        545,
        546,
        548,
        550,
        567,
        1103,
        1104,
        1105,
        1258,
        1942,
        1944,
        1946,
        1948,
        1959,
        1961,
        1962,
        1966,
        2626,
        2627,
        2628
      ],
      "sourceBuildings": [
        12,
        45,
        49,
        50,
        68,
        70,
        72,
        79,
        82,
        84,
        87,
        101,
        103,
        104,
        109,
        117,
        155,
        199,
        209,
        234,
        276,
        487,
        562,
        584,
        598,
        621,
        792
      ],
      "sourceTechnologies": [
        8,
        13,
        14,
        15,
        17,
        22,
        23,
        34,
        35,
        39,
        45,
        46,
        47,
        48,
        50,
        51,
        54,
        55,
        65,
        67,
        74,
        76,
        77,
        80,
        81,
        82,
        93,
        101,
        102,
        103,
        140,
        182,
        194,
        199,
        200,
        201,
        202,
        203,
        211,
        212,
        213,
        215,
        219,
        221,
        233,
        249,
        252,
        278,
        280,
        315,
        319,
        321,
        322,
        373,
        374,
        375,
        377,
        379,
        380,
        408,
        437,
        438,
        439,
        602,
        608,
        875,
        906,
        907,
        908,
        1069,
        1070
      ],
      "uniqueUnitUpgradeId": 1064,
      "unitProductionBuildings": {
        "villager": [
          "town-center"
        ],
        "scout-cavalry-line": [
          "stable"
        ],
        "archer": [
          "archery-range"
        ],
        "crossbowman": [
          "archery-range"
        ],
        "arbalest": [
          "archery-range"
        ],
        "skirmisher-line": [
          "archery-range"
        ],
        "elite-skirmisher": [
          "archery-range"
        ],
        "spearman-line": [
          "barracks"
        ],
        "pikeman": [
          "barracks"
        ],
        "halberdier": [
          "barracks"
        ],
        "mangonel-line": [
          "siege-workshop"
        ],
        "battering-ram-line": [
          "siege-workshop"
        ],
        "cavalry-archer-line": [
          "archery-range"
        ],
        "militia-line": [
          "barracks"
        ],
        "white-feather-guard-line": [
          "castle"
        ],
        "traction-trebuchet": [
          "siege-workshop"
        ]
      },
      "unitMinAge": {
        "villager": "dark",
        "scout-cavalry-line": "feudal",
        "archer": "feudal",
        "crossbowman": "castle",
        "arbalest": "imperial",
        "skirmisher-line": "feudal",
        "elite-skirmisher": "castle",
        "spearman-line": "feudal",
        "pikeman": "castle",
        "halberdier": "imperial",
        "mangonel-line": "castle",
        "battering-ram-line": "castle",
        "cavalry-archer-line": "castle",
        "militia-line": "dark",
        "white-feather-guard-line": "castle",
        "traction-trebuchet": "imperial"
      },
      "researchAgeOverrides": {},
      "uniqueUnitUpgradeCost": {
        "Food": 900,
        "Gold": 500
      },
      "uniqueUnitProducerIds": [
        82
      ],
      "uniqueUnitUpgradeToken": "my-unique-unit-upgrade"
    },
    "wu": {
      "label": "Wu",
      "uniqueUnitId": 1968,
      "eliteUniqueUnitId": 1970,
      "uniqueUnitLineId": -208,
      "uniqueUnit": "fire-archer-line",
      "uniqueUnitLabel": "Fire Archer",
      "uniqueUnitNativeToken": "my-unique-unit-line",
      "uniqueUnitProducerId": 82,
      "uniqueUnitMinAge": 3,
      "uniqueUnitCost": {
        "Gold": 45,
        "Wood": 45
      },
      "uniqueUnitTrainTime": 17,
      "uniqueTechIds": [
        1081,
        1080
      ],
      "uniqueTechs": [
        {
          "id": 1081,
          "label": "Ming-Kuang Armor",
          "cost": {
            "Gold": 300,
            "Wood": 600
          },
          "age": 3
        },
        {
          "id": 1080,
          "label": "Red Cliffs Tactics",
          "cost": {
            "Food": 400,
            "Gold": 250
          },
          "age": 4
        }
      ],
      "requiresHouses": true,
      "foodProductionBuilding": "farm",
      "resourceDropoffBuildings": {
        "food": [
          "town-center",
          "mill"
        ],
        "wood": [
          "lumber-camp"
        ],
        "gold": [
          "mining-camp"
        ],
        "stone": [
          "mining-camp"
        ]
      },
      "sourceUnits": [
        4,
        6,
        7,
        13,
        17,
        21,
        24,
        39,
        74,
        75,
        77,
        83,
        93,
        125,
        128,
        279,
        280,
        358,
        359,
        440,
        441,
        442,
        448,
        473,
        492,
        527,
        528,
        529,
        532,
        539,
        542,
        545,
        546,
        550,
        567,
        1103,
        1104,
        1105,
        1258,
        1942,
        1944,
        1946,
        1948,
        1968,
        1970,
        1974,
        1978,
        2626,
        2627,
        2628
      ],
      "sourceBuildings": [
        12,
        45,
        49,
        50,
        68,
        70,
        72,
        79,
        82,
        84,
        87,
        101,
        103,
        104,
        109,
        117,
        199,
        209,
        234,
        235,
        276,
        487,
        562,
        584,
        598,
        621,
        792
      ],
      "sourceTechnologies": [
        8,
        13,
        14,
        15,
        17,
        22,
        23,
        34,
        35,
        39,
        45,
        46,
        47,
        48,
        50,
        51,
        54,
        55,
        63,
        65,
        67,
        68,
        74,
        75,
        76,
        77,
        80,
        81,
        82,
        93,
        101,
        102,
        103,
        140,
        182,
        199,
        200,
        201,
        202,
        203,
        211,
        212,
        213,
        215,
        221,
        231,
        233,
        249,
        252,
        278,
        279,
        280,
        315,
        316,
        319,
        322,
        374,
        375,
        380,
        408,
        435,
        438,
        441,
        602,
        906,
        907,
        908,
        909,
        1080,
        1081
      ],
      "uniqueUnitUpgradeId": 1074,
      "unitProductionBuildings": {
        "villager": [
          "town-center"
        ],
        "scout-cavalry-line": [
          "stable"
        ],
        "archer": [
          "archery-range"
        ],
        "crossbowman": [
          "archery-range"
        ],
        "arbalest": [
          "archery-range"
        ],
        "skirmisher-line": [
          "archery-range"
        ],
        "elite-skirmisher": [
          "archery-range"
        ],
        "spearman-line": [
          "barracks"
        ],
        "pikeman": [
          "barracks"
        ],
        "halberdier": [
          "barracks"
        ],
        "mangonel-line": [
          "siege-workshop"
        ],
        "scorpion-line": [
          "siege-workshop"
        ],
        "battering-ram-line": [
          "siege-workshop"
        ],
        "cavalry-archer-line": [
          "archery-range"
        ],
        "militia-line": [
          "barracks"
        ],
        "fire-archer-line": [
          "castle"
        ],
        "traction-trebuchet": [
          "siege-workshop"
        ]
      },
      "unitMinAge": {
        "villager": "dark",
        "scout-cavalry-line": "feudal",
        "archer": "feudal",
        "crossbowman": "castle",
        "arbalest": "imperial",
        "skirmisher-line": "feudal",
        "elite-skirmisher": "castle",
        "spearman-line": "feudal",
        "pikeman": "castle",
        "halberdier": "imperial",
        "mangonel-line": "castle",
        "scorpion-line": "castle",
        "battering-ram-line": "castle",
        "cavalry-archer-line": "castle",
        "militia-line": "dark",
        "fire-archer-line": "castle",
        "traction-trebuchet": "imperial"
      },
      "researchAgeOverrides": {},
      "uniqueUnitUpgradeCost": {
        "Food": 800,
        "Gold": 800
      },
      "uniqueUnitProducerIds": [
        82
      ],
      "uniqueUnitUpgradeToken": "my-unique-unit-upgrade"
    },
    "wei": {
      "label": "Wei",
      "uniqueUnitId": 1949,
      "eliteUniqueUnitId": 1951,
      "uniqueUnitLineId": -210,
      "uniqueUnit": "tiger-cavalry-line",
      "uniqueUnitLabel": "Tiger Cavalry",
      "uniqueUnitNativeToken": "my-unique-unit-line",
      "uniqueUnitProducerId": 82,
      "uniqueUnitMinAge": 3,
      "uniqueUnitCost": {
        "Food": 60,
        "Gold": 80
      },
      "uniqueUnitTrainTime": 18,
      "uniqueTechIds": [
        1062,
        1061
      ],
      "uniqueTechs": [
        {
          "id": 1062,
          "label": "Ming-Kuang Armor",
          "cost": {
            "Food": 600,
            "Gold": 450
          },
          "age": 3
        },
        {
          "id": 1061,
          "label": "Tuntian",
          "cost": {
            "Food": 250,
            "Wood": 300
          },
          "age": 4
        }
      ],
      "requiresHouses": true,
      "foodProductionBuilding": "farm",
      "resourceDropoffBuildings": {
        "food": [
          "town-center",
          "mill"
        ],
        "wood": [
          "lumber-camp"
        ],
        "gold": [
          "mining-camp"
        ],
        "stone": [
          "mining-camp"
        ]
      },
      "sourceUnits": [
        4,
        6,
        7,
        13,
        17,
        21,
        24,
        74,
        75,
        77,
        83,
        93,
        125,
        128,
        279,
        280,
        358,
        359,
        422,
        440,
        441,
        442,
        448,
        473,
        527,
        529,
        532,
        539,
        542,
        545,
        546,
        548,
        550,
        1103,
        1104,
        1105,
        1258,
        1942,
        1944,
        1946,
        1948,
        1949,
        1951,
        1952,
        1954,
        2626,
        2627,
        2628
      ],
      "sourceBuildings": [
        12,
        45,
        49,
        50,
        68,
        70,
        72,
        79,
        82,
        84,
        87,
        101,
        103,
        104,
        109,
        117,
        155,
        199,
        209,
        234,
        235,
        276,
        487,
        562,
        584,
        598,
        621,
        792
      ],
      "sourceTechnologies": [
        8,
        12,
        13,
        14,
        17,
        22,
        23,
        34,
        35,
        39,
        45,
        46,
        47,
        48,
        50,
        54,
        55,
        63,
        65,
        67,
        68,
        74,
        75,
        76,
        81,
        82,
        93,
        101,
        102,
        103,
        140,
        182,
        194,
        199,
        200,
        201,
        202,
        203,
        211,
        212,
        213,
        215,
        219,
        230,
        231,
        233,
        249,
        252,
        278,
        279,
        280,
        315,
        322,
        374,
        379,
        380,
        408,
        435,
        436,
        437,
        438,
        602,
        906,
        907,
        908,
        1061,
        1062
      ],
      "uniqueUnitUpgradeId": 1036,
      "unitProductionBuildings": {
        "villager": [
          "town-center"
        ],
        "scout-cavalry-line": [
          "stable"
        ],
        "archer": [
          "archery-range"
        ],
        "crossbowman": [
          "archery-range"
        ],
        "skirmisher-line": [
          "archery-range"
        ],
        "elite-skirmisher": [
          "archery-range"
        ],
        "spearman-line": [
          "barracks"
        ],
        "pikeman": [
          "barracks"
        ],
        "halberdier": [
          "barracks"
        ],
        "mangonel-line": [
          "siege-workshop"
        ],
        "scorpion-line": [
          "siege-workshop"
        ],
        "battering-ram-line": [
          "siege-workshop"
        ],
        "militia-line": [
          "barracks"
        ],
        "tiger-cavalry-line": [
          "castle"
        ],
        "traction-trebuchet": [
          "siege-workshop"
        ]
      },
      "unitMinAge": {
        "villager": "dark",
        "scout-cavalry-line": "feudal",
        "archer": "feudal",
        "crossbowman": "castle",
        "skirmisher-line": "feudal",
        "elite-skirmisher": "castle",
        "spearman-line": "feudal",
        "pikeman": "castle",
        "halberdier": "imperial",
        "mangonel-line": "castle",
        "scorpion-line": "castle",
        "battering-ram-line": "castle",
        "militia-line": "dark",
        "tiger-cavalry-line": "castle",
        "traction-trebuchet": "imperial"
      },
      "researchAgeOverrides": {},
      "uniqueUnitUpgradeCost": {
        "Food": 1000,
        "Gold": 800
      },
      "uniqueUnitProducerIds": [
        82
      ],
      "uniqueUnitUpgradeToken": "my-unique-unit-upgrade"
    },
    "jurchens": {
      "label": "Jurchens",
      "uniqueUnitId": 1908,
      "eliteUniqueUnitId": 1910,
      "uniqueUnitLineId": -205,
      "uniqueUnit": "iron-pagoda-line",
      "uniqueUnitLabel": "Iron Pagoda",
      "uniqueUnitNativeToken": "my-unique-unit-line",
      "uniqueUnitProducerId": 82,
      "uniqueUnitMinAge": 3,
      "uniqueUnitCost": {
        "Food": 80,
        "Gold": 55
      },
      "uniqueUnitTrainTime": 14,
      "uniqueTechIds": [
        997,
        996
      ],
      "uniqueTechs": [
        {
          "id": 997,
          "label": "Thunderclap Bombs",
          "cost": {
            "Food": 900,
            "Gold": 600
          },
          "age": 3
        },
        {
          "id": 996,
          "label": "Fortifed Bastions",
          "cost": {
            "Food": 350,
            "Wood": 250
          },
          "age": 4
        }
      ],
      "requiresHouses": true,
      "foodProductionBuilding": "farm",
      "resourceDropoffBuildings": {
        "food": [
          "town-center",
          "mill"
        ],
        "wood": [
          "lumber-camp"
        ],
        "gold": [
          "mining-camp"
        ],
        "stone": [
          "mining-camp"
        ]
      },
      "sourceUnits": [
        4,
        6,
        7,
        13,
        17,
        21,
        24,
        36,
        39,
        74,
        75,
        83,
        93,
        125,
        128,
        279,
        331,
        358,
        359,
        422,
        440,
        441,
        442,
        448,
        474,
        527,
        528,
        529,
        539,
        542,
        545,
        546,
        548,
        1103,
        1104,
        1105,
        1258,
        1370,
        1372,
        1901,
        1903,
        1904,
        1907,
        1908,
        1910,
        1911,
        1948,
        2626,
        2627,
        2628
      ],
      "sourceBuildings": [
        12,
        45,
        49,
        50,
        68,
        70,
        72,
        79,
        82,
        84,
        87,
        101,
        103,
        104,
        109,
        117,
        155,
        199,
        209,
        234,
        235,
        276,
        487,
        562,
        584,
        598,
        621,
        792
      ],
      "sourceTechnologies": [
        8,
        12,
        13,
        14,
        15,
        17,
        22,
        23,
        34,
        35,
        39,
        46,
        47,
        48,
        50,
        51,
        54,
        55,
        63,
        65,
        67,
        68,
        74,
        75,
        76,
        80,
        81,
        82,
        93,
        101,
        102,
        103,
        140,
        182,
        194,
        199,
        200,
        201,
        202,
        203,
        211,
        212,
        213,
        215,
        219,
        221,
        230,
        231,
        233,
        249,
        252,
        278,
        279,
        280,
        315,
        319,
        321,
        322,
        374,
        377,
        379,
        408,
        435,
        438,
        441,
        602,
        608,
        875,
        906,
        907,
        908,
        909,
        910,
        996,
        997
      ],
      "uniqueUnitUpgradeId": 991,
      "unitProductionBuildings": {
        "villager": [
          "town-center"
        ],
        "scout-cavalry-line": [
          "stable"
        ],
        "archer": [
          "archery-range"
        ],
        "crossbowman": [
          "archery-range"
        ],
        "skirmisher-line": [
          "archery-range"
        ],
        "elite-skirmisher": [
          "archery-range"
        ],
        "spearman-line": [
          "barracks"
        ],
        "pikeman": [
          "barracks"
        ],
        "halberdier": [
          "barracks"
        ],
        "scorpion-line": [
          "siege-workshop"
        ],
        "battering-ram-line": [
          "siege-workshop"
        ],
        "trebuchet": [
          "castle"
        ],
        "steppe-lancer-line": [
          "stable"
        ],
        "cavalry-archer-line": [
          "archery-range"
        ],
        "militia-line": [
          "barracks"
        ],
        "iron-pagoda-line": [
          "castle"
        ]
      },
      "unitMinAge": {
        "villager": "dark",
        "scout-cavalry-line": "feudal",
        "archer": "feudal",
        "crossbowman": "castle",
        "skirmisher-line": "feudal",
        "elite-skirmisher": "castle",
        "spearman-line": "feudal",
        "pikeman": "castle",
        "halberdier": "imperial",
        "scorpion-line": "castle",
        "battering-ram-line": "castle",
        "trebuchet": "imperial",
        "steppe-lancer-line": "castle",
        "cavalry-archer-line": "castle",
        "militia-line": "dark",
        "iron-pagoda-line": "castle"
      },
      "researchAgeOverrides": {},
      "uniqueUnitUpgradeCost": {
        "Food": 950,
        "Gold": 550
      },
      "uniqueUnitProducerIds": [
        82
      ],
      "uniqueUnitUpgradeToken": "my-unique-unit-upgrade"
    },
    "khitans": {
      "label": "Khitans",
      "uniqueUnitId": 1920,
      "eliteUniqueUnitId": 1922,
      "uniqueUnitLineId": -204,
      "uniqueUnit": "liao-dao-line",
      "uniqueUnitLabel": "Liao Dao",
      "uniqueUnitNativeToken": "my-unique-unit-line",
      "uniqueUnitProducerId": 82,
      "uniqueUnitMinAge": 3,
      "uniqueUnitCost": {
        "Food": 40,
        "Gold": 40
      },
      "uniqueUnitTrainTime": 12,
      "uniqueTechIds": [
        1007,
        1006
      ],
      "uniqueTechs": [
        {
          "id": 1007,
          "label": "Ordo Cavalry",
          "cost": {
            "Food": 600,
            "Gold": 300
          },
          "age": 3
        },
        {
          "id": 1006,
          "label": "Lamellar Armor",
          "cost": {
            "Food": 450,
            "Gold": 300
          },
          "age": 4
        }
      ],
      "requiresHouses": true,
      "foodProductionBuilding": "pasture",
      "resourceDropoffBuildings": {
        "food": [
          "town-center",
          "mill"
        ],
        "wood": [
          "lumber-camp"
        ],
        "gold": [
          "mining-camp"
        ],
        "stone": [
          "mining-camp"
        ]
      },
      "sourceUnits": [
        4,
        6,
        7,
        13,
        17,
        21,
        24,
        39,
        74,
        75,
        77,
        83,
        93,
        125,
        128,
        279,
        329,
        330,
        331,
        358,
        420,
        422,
        440,
        441,
        448,
        473,
        474,
        527,
        529,
        532,
        539,
        545,
        546,
        548,
        567,
        1103,
        1104,
        1105,
        1258,
        1370,
        1372,
        1901,
        1903,
        1904,
        1907,
        1920,
        1922,
        1923,
        2626,
        2627,
        2628
      ],
      "sourceBuildings": [
        12,
        45,
        49,
        68,
        70,
        72,
        79,
        82,
        84,
        87,
        101,
        103,
        104,
        109,
        117,
        155,
        199,
        209,
        234,
        276,
        487,
        562,
        584,
        598,
        621,
        792,
        1889
      ],
      "sourceTechnologies": [
        8,
        15,
        17,
        22,
        23,
        34,
        35,
        39,
        45,
        46,
        47,
        48,
        50,
        54,
        55,
        65,
        67,
        68,
        74,
        76,
        77,
        80,
        81,
        82,
        93,
        101,
        102,
        103,
        140,
        194,
        199,
        200,
        201,
        202,
        203,
        211,
        212,
        213,
        215,
        219,
        221,
        231,
        233,
        249,
        252,
        278,
        279,
        280,
        315,
        319,
        322,
        374,
        377,
        380,
        408,
        436,
        437,
        438,
        439,
        602,
        875,
        906,
        907,
        908,
        1006,
        1007,
        1012,
        1013,
        1014
      ],
      "uniqueUnitUpgradeId": 1002,
      "unitProductionBuildings": {
        "villager": [
          "town-center"
        ],
        "scout-cavalry-line": [
          "stable"
        ],
        "archer": [
          "archery-range"
        ],
        "crossbowman": [
          "archery-range"
        ],
        "skirmisher-line": [
          "archery-range"
        ],
        "elite-skirmisher": [
          "archery-range"
        ],
        "spearman-line": [
          "barracks"
        ],
        "pikeman": [
          "barracks"
        ],
        "scorpion-line": [
          "siege-workshop"
        ],
        "battering-ram-line": [
          "siege-workshop"
        ],
        "trebuchet": [
          "castle"
        ],
        "camel-line": [
          "stable"
        ],
        "steppe-lancer-line": [
          "stable"
        ],
        "cavalry-archer-line": [
          "archery-range"
        ],
        "militia-line": [
          "barracks"
        ],
        "liao-dao-line": [
          "castle"
        ]
      },
      "unitMinAge": {
        "villager": "dark",
        "scout-cavalry-line": "feudal",
        "archer": "feudal",
        "crossbowman": "castle",
        "skirmisher-line": "feudal",
        "elite-skirmisher": "castle",
        "spearman-line": "feudal",
        "pikeman": "castle",
        "scorpion-line": "castle",
        "battering-ram-line": "castle",
        "trebuchet": "imperial",
        "camel-line": "castle",
        "steppe-lancer-line": "castle",
        "cavalry-archer-line": "castle",
        "militia-line": "dark",
        "liao-dao-line": "castle"
      },
      "researchAgeOverrides": {
        "ri-heavy-cavalry-archer": "castle"
      },
      "uniqueUnitUpgradeCost": {
        "Food": 800,
        "Gold": 650
      },
      "uniqueUnitProducerIds": [
        82
      ],
      "uniqueUnitUpgradeToken": "my-unique-unit-upgrade"
    },
    "muisca": {
      "label": "Muisca",
      "uniqueUnitId": 2562,
      "eliteUniqueUnitId": 2564,
      "uniqueUnitLineId": -305,
      "uniqueUnit": "guecha-warrior-line",
      "uniqueUnitLabel": "Guecha Warrior",
      "uniqueUnitNativeToken": "my-unique-unit-line",
      "uniqueUnitProducerId": 82,
      "uniqueUnitMinAge": 3,
      "uniqueUnitCost": {
        "Gold": 60,
        "Wood": 50
      },
      "uniqueUnitTrainTime": 17,
      "uniqueTechIds": [
        1366,
        1365
      ],
      "uniqueTechs": [
        {
          "id": 1366,
          "label": "Huaracas",
          "cost": {
            "Gold": 350,
            "Wood": 450
          },
          "age": 3
        },
        {
          "id": 1365,
          "label": "Herbalism",
          "cost": {
            "Food": 300,
            "Gold": 350
          },
          "age": 4
        }
      ],
      "requiresHouses": true,
      "foodProductionBuilding": "farm",
      "resourceDropoffBuildings": {
        "food": [
          "town-center",
          "mill",
          "settlement"
        ],
        "wood": [
          "settlement"
        ],
        "gold": [
          "settlement"
        ],
        "stone": [
          "settlement"
        ]
      },
      "sourceUnits": [
        4,
        6,
        7,
        13,
        17,
        21,
        24,
        83,
        93,
        125,
        128,
        185,
        279,
        280,
        331,
        358,
        422,
        440,
        442,
        492,
        527,
        528,
        529,
        539,
        542,
        545,
        550,
        588,
        1103,
        1104,
        1105,
        1258,
        2550,
        2552,
        2554,
        2562,
        2564,
        2586,
        2587,
        2588,
        2626,
        2627,
        2628,
        2633
      ],
      "sourceBuildings": [
        12,
        45,
        49,
        50,
        70,
        72,
        79,
        82,
        84,
        87,
        103,
        104,
        109,
        117,
        199,
        209,
        234,
        235,
        276,
        487,
        598,
        621,
        792,
        2556
      ],
      "sourceTechnologies": [
        8,
        12,
        13,
        14,
        15,
        17,
        22,
        23,
        34,
        35,
        45,
        46,
        47,
        48,
        50,
        54,
        55,
        63,
        65,
        67,
        68,
        74,
        76,
        77,
        93,
        101,
        102,
        103,
        140,
        182,
        199,
        200,
        201,
        202,
        203,
        211,
        212,
        213,
        215,
        221,
        230,
        231,
        233,
        249,
        252,
        278,
        279,
        280,
        315,
        316,
        319,
        322,
        374,
        375,
        377,
        379,
        408,
        437,
        438,
        439,
        441,
        906,
        908,
        1365,
        1366
      ],
      "uniqueUnitUpgradeId": 1364,
      "unitProductionBuildings": {
        "villager": [
          "town-center"
        ],
        "archer": [
          "archery-range"
        ],
        "crossbowman": [
          "archery-range"
        ],
        "arbalest": [
          "archery-range"
        ],
        "skirmisher-line": [
          "archery-range"
        ],
        "elite-skirmisher": [
          "archery-range"
        ],
        "spearman-line": [
          "barracks"
        ],
        "pikeman": [
          "barracks"
        ],
        "mangonel-line": [
          "siege-workshop"
        ],
        "scorpion-line": [
          "siege-workshop"
        ],
        "battering-ram-line": [
          "siege-workshop"
        ],
        "trebuchet": [
          "castle"
        ],
        "guecha-warrior-line": [
          "castle"
        ]
      },
      "unitMinAge": {
        "villager": "dark",
        "archer": "feudal",
        "crossbowman": "castle",
        "arbalest": "imperial",
        "skirmisher-line": "feudal",
        "elite-skirmisher": "castle",
        "spearman-line": "feudal",
        "pikeman": "castle",
        "mangonel-line": "castle",
        "scorpion-line": "castle",
        "battering-ram-line": "castle",
        "trebuchet": "imperial",
        "guecha-warrior-line": "castle"
      },
      "researchAgeOverrides": {},
      "uniqueUnitUpgradeCost": {
        "Gold": 600,
        "Wood": 750
      },
      "uniqueUnitProducerIds": [
        82
      ],
      "uniqueUnitUpgradeToken": "my-unique-unit-upgrade"
    },
    "mapuche": {
      "label": "Mapuche",
      "uniqueUnitId": 2566,
      "eliteUniqueUnitId": 2568,
      "uniqueUnitLineId": -306,
      "uniqueUnit": "kona-line",
      "uniqueUnitLabel": "Kona",
      "uniqueUnitNativeToken": "my-unique-unit-line",
      "uniqueUnitProducerId": 82,
      "uniqueUnitMinAge": 3,
      "uniqueUnitCost": {
        "Food": 65,
        "Gold": 40
      },
      "uniqueUnitTrainTime": 14,
      "uniqueTechIds": [
        1380,
        1379
      ],
      "uniqueTechs": [
        {
          "id": 1380,
          "label": "Butalmapu",
          "cost": {
            "Food": 500,
            "Gold": 450
          },
          "age": 3
        },
        {
          "id": 1379,
          "label": "Malon",
          "cost": {
            "Food": 300,
            "Gold": 350
          },
          "age": 4
        }
      ],
      "requiresHouses": true,
      "foodProductionBuilding": "farm",
      "resourceDropoffBuildings": {
        "food": [
          "town-center",
          "mill",
          "settlement"
        ],
        "wood": [
          "settlement"
        ],
        "gold": [
          "settlement"
        ],
        "stone": [
          "settlement"
        ]
      },
      "sourceUnits": [
        4,
        6,
        7,
        13,
        17,
        21,
        24,
        83,
        93,
        125,
        128,
        185,
        279,
        280,
        331,
        358,
        359,
        422,
        440,
        442,
        527,
        529,
        532,
        539,
        542,
        545,
        550,
        1103,
        1104,
        1105,
        1258,
        2550,
        2552,
        2554,
        2566,
        2568,
        2569,
        2571,
        2588,
        2626,
        2627,
        2628,
        2633
      ],
      "sourceBuildings": [
        12,
        45,
        49,
        50,
        70,
        72,
        79,
        82,
        84,
        87,
        103,
        104,
        109,
        117,
        199,
        209,
        236,
        276,
        487,
        598,
        621,
        792,
        2556
      ],
      "sourceTechnologies": [
        8,
        12,
        13,
        14,
        17,
        22,
        23,
        34,
        35,
        45,
        46,
        47,
        48,
        50,
        51,
        54,
        55,
        64,
        65,
        67,
        68,
        74,
        75,
        76,
        77,
        93,
        101,
        102,
        103,
        182,
        199,
        200,
        202,
        203,
        211,
        212,
        213,
        219,
        231,
        249,
        278,
        279,
        280,
        315,
        319,
        321,
        322,
        374,
        377,
        379,
        408,
        438,
        439,
        441,
        602,
        608,
        906,
        907,
        908,
        909,
        1379,
        1380
      ],
      "uniqueUnitUpgradeId": 1376,
      "unitProductionBuildings": {
        "villager": [
          "town-center"
        ],
        "archer": [
          "archery-range"
        ],
        "crossbowman": [
          "archery-range"
        ],
        "skirmisher-line": [
          "archery-range",
          "settlement"
        ],
        "elite-skirmisher": [
          "archery-range",
          "settlement"
        ],
        "spearman-line": [
          "barracks",
          "settlement"
        ],
        "pikeman": [
          "barracks",
          "settlement"
        ],
        "halberdier": [
          "barracks",
          "settlement"
        ],
        "mangonel-line": [
          "siege-workshop"
        ],
        "scorpion-line": [
          "siege-workshop"
        ],
        "battering-ram-line": [
          "siege-workshop"
        ],
        "trebuchet": [
          "castle"
        ],
        "kona-line": [
          "castle"
        ]
      },
      "unitMinAge": {
        "villager": "dark",
        "archer": "feudal",
        "crossbowman": "castle",
        "skirmisher-line": "feudal",
        "elite-skirmisher": "castle",
        "spearman-line": "feudal",
        "pikeman": "castle",
        "halberdier": "imperial",
        "mangonel-line": "castle",
        "scorpion-line": "castle",
        "battering-ram-line": "castle",
        "trebuchet": "imperial",
        "kona-line": "castle"
      },
      "researchAgeOverrides": {},
      "uniqueUnitUpgradeCost": {
        "Food": 800,
        "Gold": 800
      },
      "uniqueUnitProducerIds": [
        82
      ],
      "uniqueUnitUpgradeToken": "my-unique-unit-upgrade"
    },
    "tupi": {
      "label": "Tupi",
      "uniqueUnitId": 2579,
      "eliteUniqueUnitId": 2581,
      "uniqueUnitLineId": -307,
      "uniqueUnit": "blackwood-archer-line",
      "uniqueUnitLabel": "Blackwood Archer",
      "uniqueUnitNativeToken": "my-unique-unit-line",
      "uniqueUnitProducerId": 82,
      "uniqueUnitMinAge": 3,
      "uniqueUnitCost": {
        "Gold": 45,
        "Wood": 40
      },
      "uniqueUnitTrainTime": 18,
      "uniqueTechIds": [
        1393,
        1392
      ],
      "uniqueTechs": [
        {
          "id": 1393,
          "label": "Curare",
          "cost": {
            "Food": 650,
            "Gold": 600
          },
          "age": 3
        },
        {
          "id": 1392,
          "label": "Caciques",
          "cost": {
            "Food": 400,
            "Gold": 200
          },
          "age": 4
        }
      ],
      "requiresHouses": true,
      "foodProductionBuilding": "farm",
      "resourceDropoffBuildings": {
        "food": [
          "town-center",
          "mill",
          "settlement"
        ],
        "wood": [
          "settlement"
        ],
        "gold": [
          "settlement"
        ],
        "stone": [
          "settlement"
        ]
      },
      "sourceUnits": [
        4,
        6,
        7,
        13,
        17,
        21,
        24,
        83,
        93,
        125,
        128,
        185,
        279,
        280,
        331,
        358,
        359,
        422,
        440,
        442,
        492,
        527,
        529,
        532,
        539,
        542,
        545,
        548,
        550,
        1103,
        1104,
        1105,
        1258,
        2550,
        2552,
        2554,
        2579,
        2581,
        2582,
        2584,
        2588,
        2626,
        2627,
        2633
      ],
      "sourceBuildings": [
        12,
        45,
        49,
        50,
        70,
        72,
        79,
        82,
        84,
        87,
        103,
        104,
        109,
        117,
        199,
        209,
        234,
        235,
        276,
        487,
        598,
        621,
        792,
        2556
      ],
      "sourceTechnologies": [
        8,
        13,
        14,
        17,
        22,
        23,
        34,
        35,
        45,
        46,
        47,
        48,
        54,
        55,
        63,
        65,
        67,
        68,
        74,
        76,
        77,
        93,
        101,
        102,
        103,
        140,
        182,
        199,
        200,
        201,
        202,
        203,
        211,
        212,
        213,
        215,
        219,
        221,
        231,
        233,
        249,
        278,
        280,
        315,
        316,
        321,
        322,
        374,
        375,
        379,
        380,
        408,
        438,
        439,
        441,
        602,
        608,
        906,
        908,
        1392,
        1393
      ],
      "uniqueUnitUpgradeId": 1389,
      "unitProductionBuildings": {
        "villager": [
          "town-center"
        ],
        "archer": [
          "archery-range"
        ],
        "crossbowman": [
          "archery-range"
        ],
        "arbalest": [
          "archery-range"
        ],
        "skirmisher-line": [
          "archery-range"
        ],
        "elite-skirmisher": [
          "archery-range"
        ],
        "spearman-line": [
          "barracks"
        ],
        "pikeman": [
          "barracks"
        ],
        "halberdier": [
          "barracks"
        ],
        "mangonel-line": [
          "siege-workshop"
        ],
        "scorpion-line": [
          "siege-workshop"
        ],
        "battering-ram-line": [
          "siege-workshop"
        ],
        "trebuchet": [
          "castle"
        ],
        "blackwood-archer-line": [
          "castle"
        ]
      },
      "unitMinAge": {
        "villager": "dark",
        "archer": "feudal",
        "crossbowman": "castle",
        "arbalest": "imperial",
        "skirmisher-line": "feudal",
        "elite-skirmisher": "castle",
        "spearman-line": "feudal",
        "pikeman": "castle",
        "halberdier": "imperial",
        "mangonel-line": "castle",
        "scorpion-line": "castle",
        "battering-ram-line": "castle",
        "trebuchet": "imperial",
        "blackwood-archer-line": "castle"
      },
      "researchAgeOverrides": {},
      "uniqueUnitUpgradeCost": {
        "Food": 600,
        "Gold": 500
      },
      "uniqueUnitProducerIds": [
        82
      ],
      "uniqueUnitUpgradeToken": "my-unique-unit-upgrade"
    },
    "saxons": {
      "label": "Saxons",
      "uniqueUnitId": 2705,
      "eliteUniqueUnitId": 2706,
      "uniqueUnitLineId": -312,
      "uniqueUnit": "hearth-troop-line",
      "uniqueUnitLabel": "Hearth Troop",
      "uniqueUnitNativeToken": "my-unique-unit-line",
      "uniqueUnitProducerId": 82,
      "uniqueUnitMinAge": 3,
      "uniqueUnitCost": {
        "Gold": 35,
        "Wood": 80
      },
      "uniqueUnitTrainTime": 16,
      "uniqueTechIds": [
        1464,
        1491
      ],
      "uniqueTechs": [
        {
          "id": 1464,
          "label": "Shield Wall",
          "cost": {
            "Food": 525,
            "Gold": 475
          },
          "age": 3
        },
        {
          "id": 1491,
          "label": "Clerical Recruitment",
          "cost": {
            "Food": 350,
            "Gold": 200
          },
          "age": 4
        }
      ],
      "requiresHouses": true,
      "foodProductionBuilding": "farm",
      "resourceDropoffBuildings": {
        "food": [
          "town-center",
          "mill"
        ],
        "wood": [
          "lumber-camp"
        ],
        "gold": [
          "mining-camp"
        ],
        "stone": [
          "mining-camp"
        ]
      },
      "sourceUnits": [
        4,
        6,
        7,
        13,
        17,
        21,
        24,
        38,
        74,
        75,
        77,
        83,
        93,
        125,
        128,
        250,
        279,
        280,
        283,
        331,
        358,
        359,
        422,
        440,
        441,
        442,
        448,
        473,
        492,
        529,
        533,
        539,
        542,
        545,
        546,
        548,
        550,
        567,
        1103,
        1105,
        1258,
        2626,
        2627,
        2628,
        2633,
        2700,
        2701,
        2703,
        2704,
        2705,
        2706
      ],
      "sourceBuildings": [
        12,
        45,
        49,
        50,
        68,
        70,
        72,
        79,
        82,
        84,
        87,
        101,
        103,
        104,
        109,
        117,
        155,
        199,
        209,
        234,
        235,
        276,
        487,
        562,
        584,
        598,
        621,
        792
      ],
      "sourceTechnologies": [
        8,
        12,
        13,
        14,
        15,
        17,
        22,
        23,
        34,
        35,
        39,
        45,
        46,
        47,
        48,
        50,
        51,
        54,
        55,
        63,
        65,
        67,
        68,
        74,
        76,
        77,
        81,
        82,
        93,
        101,
        102,
        103,
        140,
        182,
        194,
        199,
        200,
        201,
        202,
        203,
        211,
        212,
        213,
        215,
        219,
        221,
        230,
        231,
        233,
        249,
        278,
        280,
        315,
        316,
        319,
        321,
        322,
        373,
        374,
        375,
        377,
        379,
        380,
        408,
        435,
        437,
        438,
        439,
        441,
        602,
        608,
        875,
        906,
        909,
        1452,
        1464,
        1491
      ],
      "uniqueUnitUpgradeId": 1462,
      "unitProductionBuildings": {
        "villager": [
          "town-center"
        ],
        "scout-cavalry-line": [
          "stable"
        ],
        "archer": [
          "archery-range"
        ],
        "crossbowman": [
          "archery-range"
        ],
        "arbalest": [
          "archery-range"
        ],
        "skirmisher-line": [
          "archery-range"
        ],
        "elite-skirmisher": [
          "archery-range"
        ],
        "spearman-line": [
          "barracks"
        ],
        "pikeman": [
          "barracks"
        ],
        "halberdier": [
          "barracks"
        ],
        "knight-line": [
          "stable"
        ],
        "mangonel-line": [
          "siege-workshop"
        ],
        "scorpion-line": [
          "siege-workshop"
        ],
        "battering-ram-line": [
          "siege-workshop"
        ],
        "trebuchet": [
          "castle"
        ],
        "militia-line": [
          "barracks"
        ],
        "hearth-troop-line": [
          "castle"
        ]
      },
      "unitMinAge": {
        "villager": "dark",
        "scout-cavalry-line": "feudal",
        "archer": "feudal",
        "crossbowman": "castle",
        "arbalest": "imperial",
        "skirmisher-line": "feudal",
        "elite-skirmisher": "castle",
        "spearman-line": "feudal",
        "pikeman": "castle",
        "halberdier": "imperial",
        "knight-line": "castle",
        "mangonel-line": "castle",
        "scorpion-line": "castle",
        "battering-ram-line": "castle",
        "trebuchet": "imperial",
        "militia-line": "dark",
        "hearth-troop-line": "castle"
      },
      "researchAgeOverrides": {},
      "uniqueUnitUpgradeCost": {
        "Gold": 700,
        "Wood": 750
      },
      "uniqueUnitProducerIds": [
        82
      ],
      "uniqueUnitUpgradeToken": "my-unique-unit-upgrade"
    },
    "varangians": {
      "label": "Varangians",
      "uniqueUnitId": 2708,
      "eliteUniqueUnitId": 2709,
      "uniqueUnitLineId": -313,
      "uniqueUnit": "jarl-line",
      "uniqueUnitLabel": "Jarl",
      "uniqueUnitNativeToken": "my-unique-unit-line",
      "uniqueUnitProducerId": 82,
      "uniqueUnitMinAge": 3,
      "uniqueUnitCost": {
        "Food": 75,
        "Gold": 55
      },
      "uniqueUnitTrainTime": 23,
      "uniqueTechIds": [
        1474,
        1473
      ],
      "uniqueTechs": [
        {
          "id": 1474,
          "label": "Gothikon",
          "cost": {
            "Food": 475,
            "Gold": 400
          },
          "age": 3
        },
        {
          "id": 1473,
          "label": "Vendel Legacy",
          "cost": {
            "Food": 500,
            "Gold": 300
          },
          "age": 4
        }
      ],
      "requiresHouses": true,
      "foodProductionBuilding": "farm",
      "resourceDropoffBuildings": {
        "food": [
          "town-center",
          "mill"
        ],
        "wood": [
          "lumber-camp"
        ],
        "gold": [
          "mining-camp"
        ],
        "stone": [
          "mining-camp"
        ]
      },
      "sourceUnits": [
        4,
        6,
        7,
        13,
        17,
        21,
        24,
        38,
        74,
        75,
        77,
        83,
        93,
        125,
        128,
        250,
        279,
        280,
        283,
        331,
        358,
        359,
        422,
        440,
        441,
        442,
        448,
        473,
        529,
        532,
        533,
        539,
        542,
        545,
        546,
        548,
        550,
        1103,
        1105,
        1258,
        2626,
        2627,
        2628,
        2633,
        2700,
        2701,
        2703,
        2704,
        2708,
        2709
      ],
      "sourceBuildings": [
        12,
        45,
        49,
        50,
        68,
        70,
        72,
        79,
        82,
        84,
        87,
        101,
        103,
        104,
        109,
        117,
        155,
        199,
        209,
        234,
        276,
        487,
        562,
        584,
        598,
        621,
        792
      ],
      "sourceTechnologies": [
        8,
        12,
        13,
        14,
        15,
        17,
        22,
        23,
        34,
        35,
        39,
        45,
        46,
        47,
        48,
        50,
        51,
        54,
        55,
        65,
        67,
        68,
        74,
        75,
        76,
        77,
        80,
        81,
        82,
        93,
        101,
        102,
        103,
        140,
        194,
        199,
        200,
        201,
        202,
        203,
        211,
        212,
        213,
        215,
        219,
        221,
        233,
        249,
        252,
        278,
        279,
        280,
        315,
        319,
        322,
        373,
        374,
        375,
        377,
        380,
        408,
        435,
        438,
        441,
        602,
        875,
        906,
        907,
        908,
        909,
        910,
        1452,
        1473,
        1474
      ],
      "uniqueUnitUpgradeId": 1472,
      "unitProductionBuildings": {
        "villager": [
          "town-center"
        ],
        "scout-cavalry-line": [
          "stable"
        ],
        "archer": [
          "archery-range"
        ],
        "crossbowman": [
          "archery-range"
        ],
        "skirmisher-line": [
          "archery-range"
        ],
        "elite-skirmisher": [
          "archery-range"
        ],
        "spearman-line": [
          "barracks"
        ],
        "pikeman": [
          "barracks"
        ],
        "halberdier": [
          "barracks"
        ],
        "knight-line": [
          "stable"
        ],
        "mangonel-line": [
          "siege-workshop"
        ],
        "scorpion-line": [
          "siege-workshop"
        ],
        "battering-ram-line": [
          "siege-workshop"
        ],
        "trebuchet": [
          "castle"
        ],
        "militia-line": [
          "barracks"
        ],
        "jarl-line": [
          "castle"
        ]
      },
      "unitMinAge": {
        "villager": "dark",
        "scout-cavalry-line": "feudal",
        "archer": "feudal",
        "crossbowman": "castle",
        "skirmisher-line": "feudal",
        "elite-skirmisher": "castle",
        "spearman-line": "feudal",
        "pikeman": "castle",
        "halberdier": "imperial",
        "knight-line": "castle",
        "mangonel-line": "castle",
        "scorpion-line": "castle",
        "battering-ram-line": "castle",
        "trebuchet": "imperial",
        "militia-line": "dark",
        "jarl-line": "castle"
      },
      "researchAgeOverrides": {},
      "uniqueUnitUpgradeCost": {
        "Food": 825,
        "Gold": 725
      },
      "uniqueUnitProducerIds": [
        82
      ],
      "uniqueUnitUpgradeToken": "my-unique-unit-upgrade"
    },
    "danes": {
      "label": "Danes",
      "uniqueUnitId": 2711,
      "eliteUniqueUnitId": 2712,
      "uniqueUnitLineId": -314,
      "uniqueUnit": "jomsviking-line",
      "uniqueUnitLabel": "Jomsviking",
      "uniqueUnitNativeToken": "my-unique-unit-line",
      "uniqueUnitProducerId": 82,
      "uniqueUnitMinAge": 3,
      "uniqueUnitCost": {
        "Food": 65,
        "Gold": 15
      },
      "uniqueUnitTrainTime": 10,
      "uniqueTechIds": [
        1483,
        1484
      ],
      "uniqueTechs": [
        {
          "id": 1483,
          "label": "Northmen's Fury",
          "cost": {
            "Gold": 900,
            "Wood": 950
          },
          "age": 3
        },
        {
          "id": 1484,
          "label": "Hamask",
          "cost": {
            "Food": 250,
            "Gold": 450
          },
          "age": 4
        }
      ],
      "requiresHouses": true,
      "foodProductionBuilding": "farm",
      "resourceDropoffBuildings": {
        "food": [
          "town-center",
          "mill"
        ],
        "wood": [
          "lumber-camp"
        ],
        "gold": [
          "mining-camp"
        ],
        "stone": [
          "mining-camp"
        ]
      },
      "sourceUnits": [
        4,
        6,
        7,
        13,
        17,
        21,
        24,
        38,
        74,
        75,
        77,
        83,
        93,
        125,
        128,
        250,
        279,
        280,
        331,
        358,
        359,
        422,
        440,
        442,
        448,
        473,
        529,
        532,
        533,
        539,
        542,
        545,
        546,
        548,
        550,
        567,
        588,
        1103,
        1105,
        1258,
        2626,
        2627,
        2633,
        2700,
        2701,
        2703,
        2704,
        2711,
        2712
      ],
      "sourceBuildings": [
        12,
        45,
        49,
        50,
        68,
        70,
        72,
        79,
        82,
        84,
        87,
        101,
        103,
        104,
        109,
        117,
        199,
        209,
        234,
        235,
        276,
        487,
        562,
        584,
        598,
        621,
        792
      ],
      "sourceTechnologies": [
        8,
        13,
        14,
        17,
        22,
        23,
        34,
        35,
        39,
        46,
        47,
        48,
        50,
        55,
        63,
        65,
        67,
        68,
        74,
        75,
        76,
        77,
        80,
        81,
        82,
        93,
        101,
        102,
        103,
        140,
        182,
        199,
        200,
        201,
        202,
        203,
        211,
        212,
        213,
        215,
        219,
        230,
        231,
        233,
        249,
        252,
        278,
        279,
        280,
        315,
        316,
        322,
        373,
        374,
        375,
        377,
        379,
        380,
        408,
        435,
        437,
        438,
        602,
        608,
        875,
        906,
        907,
        908,
        1452,
        1483,
        1484
      ],
      "uniqueUnitUpgradeId": 1482,
      "unitProductionBuildings": {
        "villager": [
          "town-center"
        ],
        "scout-cavalry-line": [
          "stable"
        ],
        "archer": [
          "archery-range"
        ],
        "crossbowman": [
          "archery-range"
        ],
        "skirmisher-line": [
          "archery-range"
        ],
        "elite-skirmisher": [
          "archery-range"
        ],
        "spearman-line": [
          "barracks"
        ],
        "pikeman": [
          "barracks"
        ],
        "halberdier": [
          "barracks"
        ],
        "knight-line": [
          "stable"
        ],
        "mangonel-line": [
          "siege-workshop"
        ],
        "scorpion-line": [
          "siege-workshop"
        ],
        "battering-ram-line": [
          "siege-workshop"
        ],
        "trebuchet": [
          "castle"
        ],
        "militia-line": [
          "barracks"
        ],
        "jomsviking-line": [
          "castle"
        ]
      },
      "unitMinAge": {
        "villager": "dark",
        "scout-cavalry-line": "feudal",
        "archer": "feudal",
        "crossbowman": "castle",
        "skirmisher-line": "feudal",
        "elite-skirmisher": "castle",
        "spearman-line": "feudal",
        "pikeman": "castle",
        "halberdier": "imperial",
        "knight-line": "castle",
        "mangonel-line": "castle",
        "scorpion-line": "castle",
        "battering-ram-line": "castle",
        "trebuchet": "imperial",
        "militia-line": "dark",
        "jomsviking-line": "castle"
      },
      "researchAgeOverrides": {},
      "uniqueUnitUpgradeCost": {
        "Food": 825,
        "Gold": 825
      },
      "uniqueUnitProducerIds": [
        82
      ],
      "uniqueUnitUpgradeToken": "my-unique-unit-upgrade"
    }
  },
  "researchSourceIds": {
    "loom": 22,
    "feudal-age": 101,
    "castle-age": 102,
    "imperial-age": 103,
    "ri-wheel-barrow": 213,
    "ri-double-bit-axe": 211,
    "ri-horse-collar": 14,
    "ri-bow-saw": 203,
    "ri-fletching": 199,
    "ri-bodkin-arrow": 200,
    "ri-bracer": 201,
    "ri-crossbow": 100,
    "ri-arbalest": 237,
    "ri-chemistry": 47,
    "ri-pikeman": 197,
    "ri-yeoman": 3,
    "ri-elite-skirmisher": 98,
    "ri-halberdier": 429,
    "ri-cavalier": 209,
    "ri-paladin": 265,
    "ri-heavy-cavalry-archer": 218,
    "ri-light-cavalry": 254,
    "ri-hussar": 428,
    "ri-winged-hussar": 786,
    "ri-elite-steppe-lancer": 715,
    "ri-elite-battle-elephant": 631,
    "ri-capped-ram": 96,
    "ri-siege-ram": 255,
    "ri-onager": 257,
    "ri-siege-onager": 320,
    "ri-heavy-camel": 236,
    "ri-two-handed-swordsman": 217,
    "ri-long-swordsman": 207,
    "ri-man-at-arms": 222
  },
  "entities": {
    "units": {
      "villager": {
        "label": "Villager",
        "role": "worker",
        "nativeToken": "villager",
        "lineId": 83,
        "sourceUnitIds": [
          83
        ],
        "minAge": "dark",
        "populationCost": 1,
        "cost": {
          "Food": 50
        },
        "productionBuildings": [
          "town-center"
        ],
        "prerequisiteBuildingGroups": [],
        "prerequisiteResearch": [],
        "lineToken": "villager",
        "upgradeResearch": []
      },
      "scout-cavalry-line": {
        "label": "Scout Cavalry",
        "role": "cavalry",
        "nativeToken": "scout-cavalry-line",
        "lineId": -286,
        "sourceUnitIds": [
          448,
          546,
          441,
          1707
        ],
        "minAge": "feudal",
        "populationCost": 1,
        "cost": {
          "Food": 80
        },
        "productionBuildings": [
          "stable"
        ],
        "prerequisiteBuildingGroups": [],
        "prerequisiteResearch": [],
        "lineToken": "scout-cavalry-line",
        "upgradeResearch": [
          "ri-light-cavalry",
          "ri-hussar",
          "ri-winged-hussar"
        ]
      },
      "archer": {
        "label": "Archer",
        "role": "ranged",
        "nativeToken": "archer",
        "lineId": -299,
        "sourceUnitIds": [
          4
        ],
        "minAge": "feudal",
        "populationCost": 1,
        "cost": {
          "Gold": 45,
          "Wood": 25
        },
        "productionBuildings": [
          "archery-range"
        ],
        "prerequisiteBuildingGroups": [],
        "prerequisiteResearch": [],
        "lineToken": "archer-line",
        "upgradeResearch": []
      },
      "crossbowman": {
        "label": "Archery",
        "role": "ranged",
        "nativeToken": "crossbowman",
        "lineId": -299,
        "sourceUnitIds": [
          24
        ],
        "minAge": "castle",
        "populationCost": 1,
        "cost": {
          "Gold": 45,
          "Wood": 25
        },
        "productionBuildings": [
          "archery-range"
        ],
        "prerequisiteBuildingGroups": [],
        "prerequisiteResearch": [],
        "lineToken": "archer-line",
        "upgradeResearch": [
          "ri-crossbow"
        ]
      },
      "arbalest": {
        "label": "Archery",
        "role": "ranged",
        "nativeToken": "arbalest",
        "lineId": -299,
        "sourceUnitIds": [
          492
        ],
        "minAge": "castle",
        "populationCost": 1,
        "cost": {
          "Gold": 45,
          "Wood": 25
        },
        "productionBuildings": [
          "archery-range"
        ],
        "prerequisiteBuildingGroups": [],
        "prerequisiteResearch": [],
        "lineToken": "archer-line",
        "upgradeResearch": [
          "ri-arbalest"
        ]
      },
      "skirmisher-line": {
        "label": "Skirmisher",
        "role": "ranged",
        "nativeToken": "skirmisher-line",
        "lineId": -297,
        "sourceUnitIds": [
          7,
          6,
          1155
        ],
        "minAge": "feudal",
        "populationCost": 1,
        "cost": {
          "Food": 25,
          "Wood": 35
        },
        "productionBuildings": [
          "archery-range",
          "settlement"
        ],
        "prerequisiteBuildingGroups": [],
        "prerequisiteResearch": [],
        "lineToken": "skirmisher-line",
        "upgradeResearch": [
          "ri-elite-skirmisher"
        ]
      },
      "elite-skirmisher": {
        "label": "Skirmisher",
        "role": "ranged",
        "nativeToken": "elite-skirmisher",
        "lineId": -297,
        "sourceUnitIds": [
          6
        ],
        "minAge": "castle",
        "populationCost": 1,
        "cost": {
          "Food": 25,
          "Wood": 35
        },
        "productionBuildings": [
          "archery-range",
          "settlement"
        ],
        "prerequisiteBuildingGroups": [],
        "prerequisiteResearch": [],
        "lineToken": "skirmisher-line",
        "upgradeResearch": [
          "ri-elite-skirmisher"
        ]
      },
      "spearman-line": {
        "label": "Spearman",
        "role": "infantry",
        "nativeToken": "spearman-line",
        "lineId": -295,
        "sourceUnitIds": [
          93,
          358,
          359,
          1786,
          1787,
          1788
        ],
        "minAge": "dark",
        "populationCost": 1,
        "cost": {
          "Food": 35,
          "Wood": 25
        },
        "productionBuildings": [
          "barracks",
          "donjon",
          "settlement"
        ],
        "prerequisiteBuildingGroups": [],
        "prerequisiteResearch": [],
        "lineToken": "spearman-line",
        "upgradeResearch": [
          "ri-pikeman",
          "ri-halberdier"
        ]
      },
      "pikeman": {
        "label": "Spearman",
        "role": "infantry",
        "nativeToken": "pikeman",
        "lineId": -295,
        "sourceUnitIds": [
          358
        ],
        "minAge": "feudal",
        "populationCost": 1,
        "cost": {
          "Food": 35,
          "Wood": 25
        },
        "productionBuildings": [
          "barracks",
          "settlement"
        ],
        "prerequisiteBuildingGroups": [],
        "prerequisiteResearch": [],
        "lineToken": "spearman-line",
        "upgradeResearch": [
          "ri-pikeman"
        ]
      },
      "halberdier": {
        "label": "Spearman",
        "role": "infantry",
        "nativeToken": "halberdier",
        "lineId": -295,
        "sourceUnitIds": [
          359
        ],
        "minAge": "castle",
        "populationCost": 1,
        "cost": {
          "Food": 35,
          "Wood": 25
        },
        "productionBuildings": [
          "barracks",
          "settlement"
        ],
        "prerequisiteBuildingGroups": [],
        "prerequisiteResearch": [],
        "lineToken": "spearman-line",
        "upgradeResearch": [
          "ri-halberdier"
        ]
      },
      "knight-line": {
        "label": "Knight",
        "role": "cavalry",
        "nativeToken": "knight-line",
        "lineId": -287,
        "sourceUnitIds": [
          38,
          283,
          569,
          1813
        ],
        "minAge": "castle",
        "populationCost": 1,
        "cost": {
          "Food": 60,
          "Gold": 75
        },
        "productionBuildings": [
          "stable"
        ],
        "prerequisiteBuildingGroups": [],
        "prerequisiteResearch": [],
        "lineToken": "knight-line",
        "upgradeResearch": [
          "ri-cavalier",
          "ri-paladin"
        ]
      },
      "hand-cannoneer": {
        "label": "Hand Cannoneer",
        "role": "ranged",
        "nativeToken": "hand-cannoneer",
        "lineId": 5,
        "sourceUnitIds": [
          5
        ],
        "minAge": "castle",
        "populationCost": 1,
        "cost": {
          "Food": 45,
          "Gold": 50
        },
        "productionBuildings": [
          "archery-range"
        ],
        "prerequisiteBuildingGroups": [],
        "prerequisiteResearch": [],
        "lineToken": "hand-cannoneer",
        "upgradeResearch": []
      },
      "organ-gun": {
        "label": "Organ Gun",
        "role": "ranged",
        "nativeToken": "organ-gun-line",
        "lineId": -256,
        "sourceUnitIds": [
          1001,
          1003
        ],
        "minAge": "castle",
        "populationCost": 1,
        "cost": {
          "Gold": 70,
          "Wood": 80
        },
        "productionBuildings": [
          "castle"
        ],
        "prerequisiteBuildingGroups": [],
        "prerequisiteResearch": [],
        "lineToken": "organ-gun-line",
        "upgradeResearch": [],
        "enemyNativeToken": "1001"
      },
      "mangonel-line": {
        "label": "Mangonel",
        "role": "siege",
        "nativeToken": "mangonel-line",
        "lineId": -290,
        "sourceUnitIds": [
          280,
          550,
          588
        ],
        "minAge": "castle",
        "populationCost": 1,
        "cost": {
          "Gold": 135,
          "Wood": 160
        },
        "productionBuildings": [
          "siege-workshop"
        ],
        "prerequisiteBuildingGroups": [],
        "prerequisiteResearch": [],
        "lineToken": "mangonel-line",
        "upgradeResearch": [
          "ri-onager",
          "ri-siege-onager"
        ]
      },
      "scorpion-line": {
        "label": "Scorpion",
        "role": "siege",
        "nativeToken": "scorpion-line",
        "lineId": -289,
        "sourceUnitIds": [
          279,
          542
        ],
        "minAge": "feudal",
        "populationCost": 1,
        "cost": {
          "Gold": 75,
          "Wood": 75
        },
        "productionBuildings": [
          "siege-workshop"
        ],
        "prerequisiteBuildingGroups": [],
        "prerequisiteResearch": [],
        "lineToken": "scorpion-line",
        "upgradeResearch": []
      },
      "battering-ram-line": {
        "label": "Battering Ram",
        "role": "siege",
        "nativeToken": "battering-ram-line",
        "lineId": -291,
        "sourceUnitIds": [
          1258,
          35,
          422,
          548
        ],
        "minAge": "feudal",
        "populationCost": 1,
        "cost": {
          "Gold": 75,
          "Wood": 160
        },
        "productionBuildings": [
          "siege-workshop"
        ],
        "prerequisiteBuildingGroups": [],
        "prerequisiteResearch": [],
        "lineToken": "battering-ram-line",
        "upgradeResearch": [
          "ri-capped-ram",
          "ri-siege-ram"
        ]
      },
      "trebuchet": {
        "label": "Trebuchet",
        "role": "siege",
        "nativeToken": "trebuchet",
        "lineId": 42,
        "sourceUnitIds": [
          42,
          331
        ],
        "minAge": "imperial",
        "populationCost": 1,
        "cost": {
          "Gold": 200,
          "Wood": 200
        },
        "productionBuildings": [
          "castle"
        ],
        "prerequisiteBuildingGroups": [],
        "prerequisiteResearch": [],
        "lineToken": "trebuchet",
        "upgradeResearch": []
      },
      "traction-trebuchet": {
        "label": "Traction Trebuchet",
        "role": "siege",
        "nativeToken": "1942",
        "lineToken": "1942",
        "lineId": 1942,
        "sourceUnitIds": [
          1942
        ],
        "minAge": "imperial",
        "populationCost": 1,
        "cost": {
          "Wood": 175,
          "Gold": 210
        },
        "productionBuildings": [
          "siege-workshop"
        ],
        "prerequisiteBuildingGroups": [],
        "prerequisiteResearch": [],
        "upgradeResearch": []
      },
      "camel-line": {
        "label": "Camel",
        "role": "cavalry",
        "nativeToken": "camel-line",
        "lineId": -288,
        "sourceUnitIds": [
          1755,
          329,
          330,
          207
        ],
        "minAge": "feudal",
        "populationCost": 1,
        "cost": {
          "Food": 55,
          "Gold": 60
        },
        "productionBuildings": [
          "stable"
        ],
        "prerequisiteBuildingGroups": [],
        "prerequisiteResearch": [],
        "lineToken": "camel-line",
        "upgradeResearch": [
          "ri-heavy-camel"
        ]
      },
      "eagle-warrior-line": {
        "label": "Eagle Warrior",
        "role": "infantry",
        "nativeToken": "eagle-warrior-line",
        "lineId": -266,
        "sourceUnitIds": [
          751,
          753,
          752
        ],
        "minAge": "feudal",
        "populationCost": 1,
        "cost": {
          "Food": 20,
          "Gold": 50
        },
        "productionBuildings": [
          "barracks"
        ],
        "prerequisiteBuildingGroups": [],
        "prerequisiteResearch": [],
        "lineToken": "eagle-warrior-line",
        "upgradeResearch": []
      },
      "battle-elephant-line": {
        "label": "Battle Elephant",
        "role": "cavalry",
        "nativeToken": "battle-elephant-line",
        "lineId": -249,
        "sourceUnitIds": [
          1132,
          1134
        ],
        "minAge": "castle",
        "populationCost": 1,
        "cost": {
          "Food": 100,
          "Gold": 70
        },
        "productionBuildings": [
          "stable"
        ],
        "prerequisiteBuildingGroups": [],
        "prerequisiteResearch": [],
        "lineToken": "battle-elephant-line",
        "upgradeResearch": [
          "ri-elite-battle-elephant"
        ]
      },
      "steppe-lancer-line": {
        "label": "Steppe Lancer",
        "role": "cavalry",
        "nativeToken": "steppe-lancer-line",
        "lineId": -241,
        "sourceUnitIds": [
          1370,
          1372
        ],
        "minAge": "castle",
        "populationCost": 1,
        "cost": {
          "Food": 70,
          "Gold": 40
        },
        "productionBuildings": [
          "stable"
        ],
        "prerequisiteBuildingGroups": [],
        "prerequisiteResearch": [],
        "lineToken": "steppe-lancer-line",
        "upgradeResearch": [
          "ri-elite-steppe-lancer"
        ]
      },
      "cavalry-archer-line": {
        "label": "Cavalry Archer",
        "role": "ranged",
        "nativeToken": "cavalry-archer-line",
        "lineId": -298,
        "sourceUnitIds": [
          39,
          474
        ],
        "minAge": "castle",
        "populationCost": 1,
        "cost": {
          "Gold": 60,
          "Wood": 40
        },
        "productionBuildings": [
          "archery-range"
        ],
        "prerequisiteBuildingGroups": [],
        "prerequisiteResearch": [],
        "lineToken": "cavalry-archer-line",
        "upgradeResearch": [
          "ri-heavy-cavalry-archer"
        ]
      },
      "militia-line": {
        "label": "Militia",
        "role": "infantry",
        "nativeToken": "militia-line",
        "lineId": -296,
        "sourceUnitIds": [
          74,
          75,
          77,
          473,
          567,
          1793
        ],
        "minAge": "dark",
        "populationCost": 1,
        "cost": {
          "Food": 50,
          "Gold": 20
        },
        "productionBuildings": [
          "barracks"
        ],
        "prerequisiteBuildingGroups": [],
        "prerequisiteResearch": [],
        "lineToken": "militia-line",
        "upgradeResearch": [
          "ri-man-at-arms",
          "ri-long-swordsman",
          "ri-two-handed-swordsman"
        ]
      },
      "longbowman-line": {
        "label": "Longbow Man",
        "role": "ranged",
        "nativeToken": "my-unique-unit-line",
        "lineId": -276,
        "sourceUnitIds": [
          8,
          530
        ],
        "minAge": "castle",
        "populationCost": 1,
        "cost": {
          "Gold": 40,
          "Wood": 35
        },
        "productionBuildings": [
          "castle"
        ],
        "prerequisiteBuildingGroups": [],
        "prerequisiteResearch": [],
        "lineToken": "longbowman-line",
        "upgradeResearch": [
          "my-unique-unit-upgrade"
        ],
        "enemyNativeToken": "8"
      },
      "throwing-axeman-line": {
        "label": "Throwing Axeman",
        "role": "ranged",
        "nativeToken": "my-unique-unit-line",
        "lineId": -271,
        "sourceUnitIds": [
          281,
          531
        ],
        "minAge": "castle",
        "populationCost": 1,
        "cost": {
          "Food": 55,
          "Gold": 25
        },
        "productionBuildings": [
          "castle"
        ],
        "prerequisiteBuildingGroups": [],
        "prerequisiteResearch": [],
        "lineToken": "throwing-axeman-line",
        "upgradeResearch": [
          "my-unique-unit-upgrade"
        ],
        "enemyNativeToken": "281"
      },
      "huskarl-line": {
        "label": "Huskarl",
        "role": "infantry",
        "nativeToken": "my-unique-unit-line",
        "lineId": -278,
        "sourceUnitIds": [
          41,
          555
        ],
        "minAge": "castle",
        "populationCost": 1,
        "cost": {
          "Food": 75,
          "Gold": 35
        },
        "productionBuildings": [
          "barracks",
          "castle"
        ],
        "prerequisiteBuildingGroups": [],
        "prerequisiteResearch": [],
        "lineToken": "huskarl-line",
        "upgradeResearch": [
          "my-unique-unit-upgrade"
        ],
        "enemyNativeToken": "41"
      },
      "teutonic-knight-line": {
        "label": "Teutonic Knight",
        "role": "infantry",
        "nativeToken": "my-unique-unit-line",
        "lineId": -272,
        "sourceUnitIds": [
          25,
          554
        ],
        "minAge": "castle",
        "populationCost": 1,
        "cost": {
          "Food": 85,
          "Gold": 30
        },
        "productionBuildings": [
          "castle"
        ],
        "prerequisiteBuildingGroups": [],
        "prerequisiteResearch": [],
        "lineToken": "teutonic-knight-line",
        "upgradeResearch": [
          "my-unique-unit-upgrade"
        ],
        "enemyNativeToken": "25"
      },
      "samurai-line": {
        "label": "Samurai",
        "role": "infantry",
        "nativeToken": "my-unique-unit-line",
        "lineId": -273,
        "sourceUnitIds": [
          291,
          560
        ],
        "minAge": "castle",
        "populationCost": 1,
        "cost": {
          "Food": 45,
          "Gold": 30
        },
        "productionBuildings": [
          "castle"
        ],
        "prerequisiteBuildingGroups": [],
        "prerequisiteResearch": [],
        "lineToken": "samurai-line",
        "upgradeResearch": [
          "my-unique-unit-upgrade"
        ],
        "enemyNativeToken": "291"
      },
      "chu-ko-nu-line": {
        "label": "Cho Ko Nu",
        "role": "ranged",
        "nativeToken": "my-unique-unit-line",
        "lineId": -279,
        "sourceUnitIds": [
          73,
          559
        ],
        "minAge": "castle",
        "populationCost": 1,
        "cost": {
          "Gold": 35,
          "Wood": 40
        },
        "productionBuildings": [
          "castle"
        ],
        "prerequisiteBuildingGroups": [],
        "prerequisiteResearch": [],
        "lineToken": "chu-ko-nu-line",
        "upgradeResearch": [
          "my-unique-unit-upgrade"
        ],
        "enemyNativeToken": "73"
      },
      "cataphract-line": {
        "label": "Cataphract",
        "role": "cavalry",
        "nativeToken": "my-unique-unit-line",
        "lineId": -280,
        "sourceUnitIds": [
          40,
          553
        ],
        "minAge": "castle",
        "populationCost": 1,
        "cost": {
          "Food": 70,
          "Gold": 75
        },
        "productionBuildings": [
          "castle"
        ],
        "prerequisiteBuildingGroups": [],
        "prerequisiteResearch": [],
        "lineToken": "cataphract-line",
        "upgradeResearch": [
          "my-unique-unit-upgrade"
        ],
        "enemyNativeToken": "40"
      },
      "war-elephant-line": {
        "label": "War Elephant",
        "role": "cavalry",
        "nativeToken": "my-unique-unit-line",
        "lineId": -270,
        "sourceUnitIds": [
          239,
          558
        ],
        "minAge": "castle",
        "populationCost": 1,
        "cost": {
          "Food": 170,
          "Gold": 85
        },
        "productionBuildings": [
          "castle"
        ],
        "prerequisiteBuildingGroups": [],
        "prerequisiteResearch": [],
        "lineToken": "war-elephant-line",
        "upgradeResearch": [
          "my-unique-unit-upgrade"
        ],
        "enemyNativeToken": "239"
      },
      "mameluke-line": {
        "label": "Mameluke",
        "role": "cavalry",
        "nativeToken": "my-unique-unit-line",
        "lineId": -275,
        "sourceUnitIds": [
          282,
          556
        ],
        "minAge": "castle",
        "populationCost": 1,
        "cost": {
          "Food": 55,
          "Gold": 85
        },
        "productionBuildings": [
          "castle"
        ],
        "prerequisiteBuildingGroups": [],
        "prerequisiteResearch": [],
        "lineToken": "mameluke-line",
        "upgradeResearch": [
          "my-unique-unit-upgrade"
        ],
        "enemyNativeToken": "282"
      },
      "janissary-line": {
        "label": "Janissary",
        "role": "ranged",
        "nativeToken": "my-unique-unit-line",
        "lineId": -277,
        "sourceUnitIds": [
          46,
          557
        ],
        "minAge": "castle",
        "populationCost": 1,
        "cost": {
          "Food": 60,
          "Gold": 55
        },
        "productionBuildings": [
          "castle"
        ],
        "prerequisiteBuildingGroups": [],
        "prerequisiteResearch": [],
        "lineToken": "janissary-line",
        "upgradeResearch": [
          "my-unique-unit-upgrade"
        ],
        "enemyNativeToken": "46"
      },
      "berserk-line": {
        "label": "Berserker",
        "role": "infantry",
        "nativeToken": "my-unique-unit-line",
        "lineId": -281,
        "sourceUnitIds": [
          692,
          694
        ],
        "minAge": "castle",
        "populationCost": 1,
        "cost": {
          "Food": 65,
          "Gold": 20
        },
        "productionBuildings": [
          "castle"
        ],
        "prerequisiteBuildingGroups": [],
        "prerequisiteResearch": [],
        "lineToken": "berserk-line",
        "upgradeResearch": [
          "my-unique-unit-upgrade"
        ],
        "enemyNativeToken": "692"
      },
      "mangudai-line": {
        "label": "Mangudai",
        "role": "ranged",
        "nativeToken": "my-unique-unit-line",
        "lineId": -274,
        "sourceUnitIds": [
          11,
          561
        ],
        "minAge": "castle",
        "populationCost": 1,
        "cost": {
          "Gold": 65,
          "Wood": 55
        },
        "productionBuildings": [
          "castle"
        ],
        "prerequisiteBuildingGroups": [],
        "prerequisiteResearch": [],
        "lineToken": "mangudai-line",
        "upgradeResearch": [
          "my-unique-unit-upgrade"
        ],
        "enemyNativeToken": "11"
      },
      "woad-raider-line": {
        "label": "Woad Raider",
        "role": "infantry",
        "nativeToken": "my-unique-unit-line",
        "lineId": -268,
        "sourceUnitIds": [
          232,
          534
        ],
        "minAge": "castle",
        "populationCost": 1,
        "cost": {
          "Food": 70,
          "Gold": 25
        },
        "productionBuildings": [
          "castle"
        ],
        "prerequisiteBuildingGroups": [],
        "prerequisiteResearch": [],
        "lineToken": "woad-raider-line",
        "upgradeResearch": [
          "my-unique-unit-upgrade"
        ],
        "enemyNativeToken": "232"
      },
      "conquistador-line": {
        "label": "Conquistador",
        "role": "ranged",
        "nativeToken": "my-unique-unit-line",
        "lineId": -263,
        "sourceUnitIds": [
          771,
          773
        ],
        "minAge": "castle",
        "populationCost": 1,
        "cost": {
          "Food": 75,
          "Gold": 60
        },
        "productionBuildings": [
          "castle"
        ],
        "prerequisiteBuildingGroups": [],
        "prerequisiteResearch": [],
        "lineToken": "conquistador-line",
        "upgradeResearch": [
          "my-unique-unit-upgrade"
        ],
        "enemyNativeToken": "771"
      },
      "jaguar-warrior-line": {
        "label": "Jaguar Warrior",
        "role": "infantry",
        "nativeToken": "my-unique-unit-line",
        "lineId": -267,
        "sourceUnitIds": [
          725,
          726
        ],
        "minAge": "castle",
        "populationCost": 1,
        "cost": {
          "Food": 60,
          "Gold": 30
        },
        "productionBuildings": [
          "castle"
        ],
        "prerequisiteBuildingGroups": [],
        "prerequisiteResearch": [],
        "lineToken": "jaguar-warrior-line",
        "upgradeResearch": [
          "my-unique-unit-upgrade"
        ],
        "enemyNativeToken": "725"
      },
      "plumed-archer-line": {
        "label": "Plumed Archer",
        "role": "ranged",
        "nativeToken": "my-unique-unit-line",
        "lineId": -265,
        "sourceUnitIds": [
          763,
          765
        ],
        "minAge": "castle",
        "populationCost": 1,
        "cost": {
          "Gold": 55,
          "Wood": 55
        },
        "productionBuildings": [
          "castle"
        ],
        "prerequisiteBuildingGroups": [],
        "prerequisiteResearch": [],
        "lineToken": "plumed-archer-line",
        "upgradeResearch": [
          "my-unique-unit-upgrade"
        ],
        "enemyNativeToken": "763"
      },
      "tarkan-line": {
        "label": "Tarkan",
        "role": "cavalry",
        "nativeToken": "my-unique-unit-line",
        "lineId": -264,
        "sourceUnitIds": [
          755,
          757
        ],
        "minAge": "castle",
        "populationCost": 1,
        "cost": {
          "Food": 60,
          "Gold": 60
        },
        "productionBuildings": [
          "stable",
          "castle"
        ],
        "prerequisiteBuildingGroups": [],
        "prerequisiteResearch": [],
        "lineToken": "tarkan-line",
        "upgradeResearch": [
          "my-unique-unit-upgrade"
        ],
        "enemyNativeToken": "755"
      },
      "war-wagon-line": {
        "label": "War Wagon",
        "role": "ranged",
        "nativeToken": "my-unique-unit-line",
        "lineId": -269,
        "sourceUnitIds": [
          827,
          829
        ],
        "minAge": "castle",
        "populationCost": 1,
        "cost": {
          "Gold": 60,
          "Wood": 200
        },
        "productionBuildings": [
          "castle"
        ],
        "prerequisiteBuildingGroups": [],
        "prerequisiteResearch": [],
        "lineToken": "war-wagon-line",
        "upgradeResearch": [
          "my-unique-unit-upgrade"
        ],
        "enemyNativeToken": "827"
      },
      "genoese-crossbowman-line": {
        "label": "Genoese Crossbow",
        "role": "ranged",
        "nativeToken": "my-unique-unit-line",
        "lineId": -262,
        "sourceUnitIds": [
          866,
          868
        ],
        "minAge": "castle",
        "populationCost": 1,
        "cost": {
          "Gold": 40,
          "Wood": 45
        },
        "productionBuildings": [
          "castle"
        ],
        "prerequisiteBuildingGroups": [],
        "prerequisiteResearch": [],
        "lineToken": "genoese-crossbowman-line",
        "upgradeResearch": [
          "my-unique-unit-upgrade"
        ],
        "enemyNativeToken": "866"
      },
      "ghulam-line": {
        "label": "Ghulam",
        "role": "infantry",
        "nativeToken": "my-unique-unit-line",
        "lineId": -230,
        "sourceUnitIds": [
          1747,
          1749
        ],
        "minAge": "castle",
        "populationCost": 1,
        "cost": {
          "Food": 30,
          "Gold": 45
        },
        "productionBuildings": [
          "castle"
        ],
        "prerequisiteBuildingGroups": [],
        "prerequisiteResearch": [],
        "lineToken": "ghulam-line",
        "upgradeResearch": [
          "my-unique-unit-upgrade"
        ],
        "enemyNativeToken": "1747"
      },
      "kamayuk-line": {
        "label": "Kamayuk",
        "role": "infantry",
        "nativeToken": "my-unique-unit-line",
        "lineId": -258,
        "sourceUnitIds": [
          879,
          881
        ],
        "minAge": "castle",
        "populationCost": 1,
        "cost": {
          "Food": 70,
          "Gold": 30
        },
        "productionBuildings": [
          "castle"
        ],
        "prerequisiteBuildingGroups": [],
        "prerequisiteResearch": [],
        "lineToken": "kamayuk-line",
        "upgradeResearch": [
          "my-unique-unit-upgrade"
        ],
        "enemyNativeToken": "879"
      },
      "magyar-huszar-line": {
        "label": "Huszar",
        "role": "cavalry",
        "nativeToken": "my-unique-unit-line",
        "lineId": -259,
        "sourceUnitIds": [
          869,
          871
        ],
        "minAge": "castle",
        "populationCost": 1,
        "cost": {
          "Food": 35,
          "Gold": 45
        },
        "productionBuildings": [
          "castle"
        ],
        "prerequisiteBuildingGroups": [],
        "prerequisiteResearch": [],
        "lineToken": "magyar-huszar-line",
        "upgradeResearch": [
          "my-unique-unit-upgrade"
        ],
        "enemyNativeToken": "869"
      },
      "boyar-line": {
        "label": "Boyar",
        "role": "cavalry",
        "nativeToken": "my-unique-unit-line",
        "lineId": -260,
        "sourceUnitIds": [
          876,
          878
        ],
        "minAge": "castle",
        "populationCost": 1,
        "cost": {
          "Food": 60,
          "Gold": 70
        },
        "productionBuildings": [
          "castle"
        ],
        "prerequisiteBuildingGroups": [],
        "prerequisiteResearch": [],
        "lineToken": "boyar-line",
        "upgradeResearch": [
          "my-unique-unit-upgrade"
        ],
        "enemyNativeToken": "876"
      },
      "shotel-warrior-line": {
        "label": "Shotel",
        "role": "infantry",
        "nativeToken": "my-unique-unit-line",
        "lineId": -254,
        "sourceUnitIds": [
          1016,
          1018
        ],
        "minAge": "castle",
        "populationCost": 1,
        "cost": {
          "Food": 50,
          "Gold": 30
        },
        "productionBuildings": [
          "castle"
        ],
        "prerequisiteBuildingGroups": [],
        "prerequisiteResearch": [],
        "lineToken": "shotel-warrior-line",
        "upgradeResearch": [
          "my-unique-unit-upgrade"
        ],
        "enemyNativeToken": "1016"
      },
      "gbeto-line": {
        "label": "Gbeto",
        "role": "ranged",
        "nativeToken": "my-unique-unit-line",
        "lineId": -255,
        "sourceUnitIds": [
          1013,
          1015
        ],
        "minAge": "castle",
        "populationCost": 1,
        "cost": {
          "Food": 50,
          "Gold": 40
        },
        "productionBuildings": [
          "castle"
        ],
        "prerequisiteBuildingGroups": [],
        "prerequisiteResearch": [],
        "lineToken": "gbeto-line",
        "upgradeResearch": [
          "my-unique-unit-upgrade"
        ],
        "enemyNativeToken": "1013"
      },
      "camel-archer-line": {
        "label": "Camel Archer",
        "role": "cavalry",
        "nativeToken": "my-unique-unit-line",
        "lineId": -285,
        "sourceUnitIds": [
          1007,
          1009
        ],
        "minAge": "castle",
        "populationCost": 1,
        "cost": {
          "Gold": 60,
          "Wood": 50
        },
        "productionBuildings": [
          "castle"
        ],
        "prerequisiteBuildingGroups": [],
        "prerequisiteResearch": [],
        "lineToken": "camel-archer-line",
        "upgradeResearch": [
          "my-unique-unit-upgrade"
        ],
        "enemyNativeToken": "1007"
      },
      "ballista-elephant-line": {
        "label": "Ballista Elephant",
        "role": "siege",
        "nativeToken": "my-unique-unit-line",
        "lineId": -252,
        "sourceUnitIds": [
          1120,
          1122
        ],
        "minAge": "castle",
        "populationCost": 1,
        "cost": {
          "Food": 100,
          "Gold": 80
        },
        "productionBuildings": [
          "castle"
        ],
        "prerequisiteBuildingGroups": [],
        "prerequisiteResearch": [],
        "lineToken": "ballista-elephant-line",
        "upgradeResearch": [
          "my-unique-unit-upgrade"
        ],
        "enemyNativeToken": "1120"
      },
      "karambit-warrior-line": {
        "label": "Karambit Warrior",
        "role": "infantry",
        "nativeToken": "my-unique-unit-line",
        "lineId": -248,
        "sourceUnitIds": [
          1123,
          1125
        ],
        "minAge": "castle",
        "populationCost": 0.5,
        "cost": {
          "Food": 25,
          "Gold": 15
        },
        "productionBuildings": [
          "castle"
        ],
        "prerequisiteBuildingGroups": [],
        "prerequisiteResearch": [],
        "lineToken": "karambit-warrior-line",
        "upgradeResearch": [
          "my-unique-unit-upgrade"
        ],
        "enemyNativeToken": "1123"
      },
      "arambai-line": {
        "label": "Arambai",
        "role": "ranged",
        "nativeToken": "my-unique-unit-line",
        "lineId": -250,
        "sourceUnitIds": [
          1126,
          1128
        ],
        "minAge": "castle",
        "populationCost": 1,
        "cost": {
          "Gold": 60,
          "Wood": 75
        },
        "productionBuildings": [
          "castle"
        ],
        "prerequisiteBuildingGroups": [],
        "prerequisiteResearch": [],
        "lineToken": "arambai-line",
        "upgradeResearch": [
          "my-unique-unit-upgrade"
        ],
        "enemyNativeToken": "1126"
      },
      "rattan-archer-line": {
        "label": "Rattan Archer",
        "role": "ranged",
        "nativeToken": "my-unique-unit-line",
        "lineId": -251,
        "sourceUnitIds": [
          1129,
          1131
        ],
        "minAge": "castle",
        "populationCost": 1,
        "cost": {
          "Gold": 45,
          "Wood": 50
        },
        "productionBuildings": [
          "castle"
        ],
        "prerequisiteBuildingGroups": [],
        "prerequisiteResearch": [],
        "lineToken": "rattan-archer-line",
        "upgradeResearch": [
          "my-unique-unit-upgrade"
        ],
        "enemyNativeToken": "1129"
      },
      "konnik-line": {
        "label": "Konnik",
        "role": "cavalry",
        "nativeToken": "my-unique-unit-line",
        "lineId": -247,
        "sourceUnitIds": [
          1225,
          1227
        ],
        "minAge": "castle",
        "populationCost": 1,
        "cost": {
          "Food": 60,
          "Gold": 70
        },
        "productionBuildings": [
          "castle",
          "krepost"
        ],
        "prerequisiteBuildingGroups": [],
        "prerequisiteResearch": [],
        "lineToken": "konnik-line",
        "upgradeResearch": [
          "my-unique-unit-upgrade"
        ],
        "enemyNativeToken": "1225"
      },
      "keshik-line": {
        "label": "Keshik",
        "role": "cavalry",
        "nativeToken": "my-unique-unit-line",
        "lineId": -242,
        "sourceUnitIds": [
          1228,
          1230
        ],
        "minAge": "castle",
        "populationCost": 1,
        "cost": {
          "Food": 60,
          "Gold": 40
        },
        "productionBuildings": [
          "castle"
        ],
        "prerequisiteBuildingGroups": [],
        "prerequisiteResearch": [],
        "lineToken": "keshik-line",
        "upgradeResearch": [
          "my-unique-unit-upgrade"
        ],
        "enemyNativeToken": "1228"
      },
      "kipchak-line": {
        "label": "Kipchak",
        "role": "ranged",
        "nativeToken": "my-unique-unit-line",
        "lineId": -243,
        "sourceUnitIds": [
          1231,
          1233
        ],
        "minAge": "castle",
        "populationCost": 1,
        "cost": {
          "Gold": 35,
          "Wood": 60
        },
        "productionBuildings": [
          "castle"
        ],
        "prerequisiteBuildingGroups": [],
        "prerequisiteResearch": [],
        "lineToken": "kipchak-line",
        "upgradeResearch": [
          "my-unique-unit-upgrade"
        ],
        "enemyNativeToken": "1231"
      },
      "leitis-line": {
        "label": "Leitis",
        "role": "cavalry",
        "nativeToken": "my-unique-unit-line",
        "lineId": -244,
        "sourceUnitIds": [
          1234,
          1236
        ],
        "minAge": "castle",
        "populationCost": 1,
        "cost": {
          "Food": 70,
          "Gold": 50
        },
        "productionBuildings": [
          "castle"
        ],
        "prerequisiteBuildingGroups": [],
        "prerequisiteResearch": [],
        "lineToken": "leitis-line",
        "upgradeResearch": [
          "my-unique-unit-upgrade"
        ],
        "enemyNativeToken": "1234"
      },
      "coustillier-line": {
        "label": "Coustillier",
        "role": "cavalry",
        "nativeToken": "my-unique-unit-line",
        "lineId": -240,
        "sourceUnitIds": [
          1655,
          1657
        ],
        "minAge": "castle",
        "populationCost": 1,
        "cost": {
          "Food": 55,
          "Gold": 55
        },
        "productionBuildings": [
          "castle"
        ],
        "prerequisiteBuildingGroups": [],
        "prerequisiteResearch": [],
        "lineToken": "coustillier-line",
        "upgradeResearch": [
          "my-unique-unit-upgrade"
        ],
        "enemyNativeToken": "1655"
      },
      "serjeant-line": {
        "label": "Serjeant",
        "role": "infantry",
        "nativeToken": "my-unique-unit-line",
        "lineId": -239,
        "sourceUnitIds": [
          1658,
          1659
        ],
        "minAge": "castle",
        "populationCost": 1,
        "cost": {
          "Food": 55,
          "Gold": 25
        },
        "productionBuildings": [
          "castle",
          "donjon"
        ],
        "prerequisiteBuildingGroups": [],
        "prerequisiteResearch": [],
        "lineToken": "serjeant-line",
        "upgradeResearch": [
          "my-unique-unit-upgrade"
        ],
        "enemyNativeToken": "1658"
      },
      "obuch-line": {
        "label": "Obuch",
        "role": "infantry",
        "nativeToken": "my-unique-unit-line",
        "lineId": -237,
        "sourceUnitIds": [
          1701,
          1703
        ],
        "minAge": "castle",
        "populationCost": 1,
        "cost": {
          "Food": 55,
          "Gold": 20
        },
        "productionBuildings": [
          "castle"
        ],
        "prerequisiteBuildingGroups": [],
        "prerequisiteResearch": [],
        "lineToken": "obuch-line",
        "upgradeResearch": [
          "my-unique-unit-upgrade"
        ],
        "enemyNativeToken": "1701"
      },
      "hussite-wagon-line": {
        "label": "Hussite Wagon",
        "role": "siege",
        "nativeToken": "my-unique-unit-line",
        "lineId": -236,
        "sourceUnitIds": [
          1704,
          1706
        ],
        "minAge": "castle",
        "populationCost": 1,
        "cost": {
          "Gold": 80,
          "Wood": 110
        },
        "productionBuildings": [
          "castle"
        ],
        "prerequisiteBuildingGroups": [],
        "prerequisiteResearch": [],
        "lineToken": "hussite-wagon-line",
        "upgradeResearch": [
          "my-unique-unit-upgrade"
        ],
        "enemyNativeToken": "1704"
      },
      "urumi-swordsman-line": {
        "label": "Urumi Swordsman",
        "role": "infantry",
        "nativeToken": "my-unique-unit-line",
        "lineId": -234,
        "sourceUnitIds": [
          1735,
          1737
        ],
        "minAge": "castle",
        "populationCost": 1,
        "cost": {
          "Food": 65,
          "Gold": 20
        },
        "productionBuildings": [
          "castle"
        ],
        "prerequisiteBuildingGroups": [],
        "prerequisiteResearch": [],
        "lineToken": "urumi-swordsman-line",
        "upgradeResearch": [
          "my-unique-unit-upgrade"
        ],
        "enemyNativeToken": "1735"
      },
      "ratha-ranged-line": {
        "label": "Ratha Ranged",
        "role": "cavalry",
        "nativeToken": "my-unique-unit-line",
        "lineId": -228,
        "sourceUnitIds": [
          1759,
          1761
        ],
        "minAge": "castle",
        "populationCost": 1,
        "cost": {
          "Gold": 60,
          "Wood": 60
        },
        "productionBuildings": [
          "castle"
        ],
        "prerequisiteBuildingGroups": [],
        "prerequisiteResearch": [],
        "lineToken": "ratha-ranged-line",
        "upgradeResearch": [
          "my-unique-unit-upgrade"
        ],
        "enemyNativeToken": "1759"
      },
      "chakram-thrower-line": {
        "label": "Chakram Thrower",
        "role": "ranged",
        "nativeToken": "my-unique-unit-line",
        "lineId": -232,
        "sourceUnitIds": [
          1741,
          1743
        ],
        "minAge": "castle",
        "populationCost": 1,
        "cost": {
          "Food": 65,
          "Gold": 30
        },
        "productionBuildings": [
          "castle"
        ],
        "prerequisiteBuildingGroups": [],
        "prerequisiteResearch": [],
        "lineToken": "chakram-thrower-line",
        "upgradeResearch": [
          "my-unique-unit-upgrade"
        ],
        "enemyNativeToken": "1741"
      },
      "centurion-line": {
        "label": "Centurion",
        "role": "cavalry",
        "nativeToken": "my-unique-unit-line",
        "lineId": -226,
        "sourceUnitIds": [
          1790,
          1792
        ],
        "minAge": "castle",
        "populationCost": 1,
        "cost": {
          "Food": 75,
          "Gold": 85
        },
        "productionBuildings": [
          "castle"
        ],
        "prerequisiteBuildingGroups": [],
        "prerequisiteResearch": [],
        "lineToken": "centurion-line",
        "upgradeResearch": [
          "my-unique-unit-upgrade"
        ],
        "enemyNativeToken": "1790"
      },
      "composite-bowman-line": {
        "label": "Composite Bowman",
        "role": "ranged",
        "nativeToken": "my-unique-unit-line",
        "lineId": -225,
        "sourceUnitIds": [
          1800,
          1802
        ],
        "minAge": "castle",
        "populationCost": 1,
        "cost": {
          "Gold": 45,
          "Wood": 35
        },
        "productionBuildings": [
          "castle"
        ],
        "prerequisiteBuildingGroups": [],
        "prerequisiteResearch": [],
        "lineToken": "composite-bowman-line",
        "upgradeResearch": [
          "my-unique-unit-upgrade"
        ],
        "enemyNativeToken": "1800"
      },
      "monaspa-line": {
        "label": "Monaspa",
        "role": "cavalry",
        "nativeToken": "my-unique-unit-line",
        "lineId": -224,
        "sourceUnitIds": [
          1803,
          1805
        ],
        "minAge": "castle",
        "populationCost": 1,
        "cost": {
          "Food": 60,
          "Gold": 45
        },
        "productionBuildings": [
          "castle"
        ],
        "prerequisiteBuildingGroups": [],
        "prerequisiteResearch": [],
        "lineToken": "monaspa-line",
        "upgradeResearch": [
          "my-unique-unit-upgrade"
        ],
        "enemyNativeToken": "1803"
      },
      "white-feather-guard-line": {
        "label": "White Feather Guard",
        "role": "infantry",
        "nativeToken": "my-unique-unit-line",
        "lineId": -209,
        "sourceUnitIds": [
          1959,
          1961
        ],
        "minAge": "castle",
        "populationCost": 1,
        "cost": {
          "Food": 60,
          "Gold": 15
        },
        "productionBuildings": [
          "castle"
        ],
        "prerequisiteBuildingGroups": [],
        "prerequisiteResearch": [],
        "lineToken": "white-feather-guard-line",
        "upgradeResearch": [
          "my-unique-unit-upgrade"
        ],
        "enemyNativeToken": "1959"
      },
      "fire-archer-line": {
        "label": "Fire Archer",
        "role": "ranged",
        "nativeToken": "my-unique-unit-line",
        "lineId": -208,
        "sourceUnitIds": [
          1968,
          1970
        ],
        "minAge": "castle",
        "populationCost": 1,
        "cost": {
          "Gold": 45,
          "Wood": 45
        },
        "productionBuildings": [
          "castle"
        ],
        "prerequisiteBuildingGroups": [],
        "prerequisiteResearch": [],
        "lineToken": "fire-archer-line",
        "upgradeResearch": [
          "my-unique-unit-upgrade"
        ],
        "enemyNativeToken": "1968"
      },
      "tiger-cavalry-line": {
        "label": "Tiger Cavalry",
        "role": "cavalry",
        "nativeToken": "my-unique-unit-line",
        "lineId": -210,
        "sourceUnitIds": [
          1949,
          1951
        ],
        "minAge": "castle",
        "populationCost": 1,
        "cost": {
          "Food": 60,
          "Gold": 80
        },
        "productionBuildings": [
          "castle"
        ],
        "prerequisiteBuildingGroups": [],
        "prerequisiteResearch": [],
        "lineToken": "tiger-cavalry-line",
        "upgradeResearch": [
          "my-unique-unit-upgrade"
        ],
        "enemyNativeToken": "1949"
      },
      "iron-pagoda-line": {
        "label": "Iron Pagoda",
        "role": "cavalry",
        "nativeToken": "my-unique-unit-line",
        "lineId": -205,
        "sourceUnitIds": [
          1908,
          1910
        ],
        "minAge": "castle",
        "populationCost": 1,
        "cost": {
          "Food": 80,
          "Gold": 55
        },
        "productionBuildings": [
          "castle"
        ],
        "prerequisiteBuildingGroups": [],
        "prerequisiteResearch": [],
        "lineToken": "iron-pagoda-line",
        "upgradeResearch": [
          "my-unique-unit-upgrade"
        ],
        "enemyNativeToken": "1908"
      },
      "liao-dao-line": {
        "label": "Liao Dao",
        "role": "infantry",
        "nativeToken": "my-unique-unit-line",
        "lineId": -204,
        "sourceUnitIds": [
          1920,
          1922
        ],
        "minAge": "castle",
        "populationCost": 1,
        "cost": {
          "Food": 40,
          "Gold": 40
        },
        "productionBuildings": [
          "castle"
        ],
        "prerequisiteBuildingGroups": [],
        "prerequisiteResearch": [],
        "lineToken": "liao-dao-line",
        "upgradeResearch": [
          "my-unique-unit-upgrade"
        ],
        "enemyNativeToken": "1920"
      },
      "guecha-warrior-line": {
        "label": "Guecha Warrior",
        "role": "ranged",
        "nativeToken": "my-unique-unit-line",
        "lineId": -305,
        "sourceUnitIds": [
          2562,
          2564
        ],
        "minAge": "castle",
        "populationCost": 1,
        "cost": {
          "Gold": 60,
          "Wood": 50
        },
        "productionBuildings": [
          "castle"
        ],
        "prerequisiteBuildingGroups": [],
        "prerequisiteResearch": [],
        "lineToken": "guecha-warrior-line",
        "upgradeResearch": [
          "my-unique-unit-upgrade"
        ],
        "enemyNativeToken": "2562"
      },
      "kona-line": {
        "label": "Kona",
        "role": "cavalry",
        "nativeToken": "my-unique-unit-line",
        "lineId": -306,
        "sourceUnitIds": [
          2566,
          2568
        ],
        "minAge": "castle",
        "populationCost": 1,
        "cost": {
          "Food": 65,
          "Gold": 40
        },
        "productionBuildings": [
          "castle"
        ],
        "prerequisiteBuildingGroups": [],
        "prerequisiteResearch": [],
        "lineToken": "kona-line",
        "upgradeResearch": [
          "my-unique-unit-upgrade"
        ],
        "enemyNativeToken": "2566"
      },
      "blackwood-archer-line": {
        "label": "Blackwood Archer",
        "role": "ranged",
        "nativeToken": "my-unique-unit-line",
        "lineId": -307,
        "sourceUnitIds": [
          2579,
          2581
        ],
        "minAge": "castle",
        "populationCost": 1,
        "cost": {
          "Gold": 45,
          "Wood": 40
        },
        "productionBuildings": [
          "castle"
        ],
        "prerequisiteBuildingGroups": [],
        "prerequisiteResearch": [],
        "lineToken": "blackwood-archer-line",
        "upgradeResearch": [
          "my-unique-unit-upgrade"
        ],
        "enemyNativeToken": "2579"
      },
      "hearth-troop-line": {
        "label": "Hearth Troop",
        "role": "infantry",
        "nativeToken": "my-unique-unit-line",
        "lineId": -312,
        "sourceUnitIds": [
          2705,
          2706
        ],
        "minAge": "castle",
        "populationCost": 1,
        "cost": {
          "Gold": 35,
          "Wood": 80
        },
        "productionBuildings": [
          "castle"
        ],
        "prerequisiteBuildingGroups": [],
        "prerequisiteResearch": [],
        "lineToken": "hearth-troop-line",
        "upgradeResearch": [
          "my-unique-unit-upgrade"
        ],
        "enemyNativeToken": "2705"
      },
      "jarl-line": {
        "label": "Jarl",
        "role": "cavalry",
        "nativeToken": "my-unique-unit-line",
        "lineId": -313,
        "sourceUnitIds": [
          2708,
          2709
        ],
        "minAge": "castle",
        "populationCost": 1,
        "cost": {
          "Food": 75,
          "Gold": 55
        },
        "productionBuildings": [
          "castle"
        ],
        "prerequisiteBuildingGroups": [],
        "prerequisiteResearch": [],
        "lineToken": "jarl-line",
        "upgradeResearch": [
          "my-unique-unit-upgrade"
        ],
        "enemyNativeToken": "2708"
      },
      "jomsviking-line": {
        "label": "Jomsviking",
        "role": "infantry",
        "nativeToken": "my-unique-unit-line",
        "lineId": -314,
        "sourceUnitIds": [
          2711,
          2712
        ],
        "minAge": "castle",
        "populationCost": 1,
        "cost": {
          "Food": 65,
          "Gold": 15
        },
        "productionBuildings": [
          "castle"
        ],
        "prerequisiteBuildingGroups": [],
        "prerequisiteResearch": [],
        "lineToken": "jomsviking-line",
        "upgradeResearch": [
          "my-unique-unit-upgrade"
        ],
        "enemyNativeToken": "2711"
      }
    },
    "buildings": {
      "house": {
        "label": "House",
        "nativeToken": "house",
        "sourceId": 70,
        "minAge": "dark",
        "cost": {
          "Wood": 25
        },
        "prerequisiteBuildingGroups": []
      },
      "farm": {
        "label": "Farm",
        "nativeToken": "farm",
        "sourceId": 50,
        "minAge": "dark",
        "cost": {
          "Wood": 60
        },
        "prerequisiteBuildingGroups": []
      },
      "lumber-camp": {
        "label": "Lumber Camp",
        "nativeToken": "lumber-camp",
        "sourceId": 562,
        "minAge": "dark",
        "cost": {
          "Wood": 100
        },
        "prerequisiteBuildingGroups": []
      },
      "mill": {
        "label": "Mill",
        "nativeToken": "mill",
        "sourceId": 68,
        "minAge": "dark",
        "cost": {
          "Wood": 100
        },
        "prerequisiteBuildingGroups": []
      },
      "mining-camp": {
        "label": "Mining Camp",
        "nativeToken": "mining-camp",
        "sourceId": 584,
        "minAge": "dark",
        "cost": {
          "Wood": 100
        },
        "prerequisiteBuildingGroups": []
      },
      "barracks": {
        "label": "Barracks",
        "nativeToken": "barracks",
        "sourceId": 12,
        "minAge": "dark",
        "cost": {
          "Wood": 175
        },
        "prerequisiteBuildingGroups": []
      },
      "archery-range": {
        "label": "Archery Range",
        "nativeToken": "archery-range",
        "sourceId": 87,
        "minAge": "feudal",
        "cost": {
          "Wood": 175
        },
        "prerequisiteBuildingGroups": [
          [
            "barracks"
          ]
        ]
      },
      "blacksmith": {
        "label": "Blacksmith",
        "nativeToken": "blacksmith",
        "sourceId": 103,
        "minAge": "feudal",
        "cost": {
          "Wood": 150
        },
        "prerequisiteBuildingGroups": [
          [
            "barracks"
          ]
        ]
      },
      "stable": {
        "label": "Stable",
        "nativeToken": "stable",
        "sourceId": 101,
        "minAge": "feudal",
        "cost": {
          "Wood": 175
        },
        "prerequisiteBuildingGroups": [
          [
            "barracks"
          ]
        ]
      },
      "market": {
        "label": "Market",
        "nativeToken": "market",
        "sourceId": 84,
        "minAge": "feudal",
        "cost": {
          "Wood": 175
        },
        "prerequisiteBuildingGroups": []
      },
      "siege-workshop": {
        "label": "Siege Workshop",
        "nativeToken": "siege-workshop",
        "sourceId": 49,
        "minAge": "feudal",
        "cost": {
          "Wood": 200
        },
        "prerequisiteBuildingGroups": []
      },
      "university": {
        "label": "University",
        "nativeToken": "university",
        "sourceId": 209,
        "minAge": "castle",
        "cost": {
          "Wood": 200
        },
        "prerequisiteBuildingGroups": []
      },
      "monastery": {
        "label": "Monastery",
        "nativeToken": "monastery",
        "sourceId": 104,
        "minAge": "castle",
        "cost": {
          "Wood": 175
        },
        "prerequisiteBuildingGroups": []
      },
      "castle": {
        "label": "Castle",
        "nativeToken": "castle",
        "sourceId": 82,
        "minAge": "castle",
        "cost": {
          "Stone": 650,
          "Wood": 0
        },
        "prerequisiteBuildingGroups": []
      },
      "town-center": {
        "label": "Town Center",
        "nativeToken": "town-center",
        "sourceId": 109,
        "minAge": "dark",
        "cost": {
          "Stone": 100,
          "Wood": 275
        },
        "prerequisiteBuildingGroups": []
      },
      "palisade-wall": {
        "label": "Palisade Wall",
        "nativeToken": "palisade-wall",
        "sourceId": 72,
        "minAge": "dark",
        "cost": {
          "Wood": 3
        },
        "prerequisiteBuildingGroups": []
      },
      "stone-wall": {
        "label": "Stone Wall",
        "nativeToken": "stone-wall",
        "sourceId": 117,
        "minAge": "feudal",
        "cost": {
          "Stone": 5
        },
        "prerequisiteBuildingGroups": []
      },
      "watch-tower": {
        "label": "Watch Tower",
        "nativeToken": "watch-tower",
        "sourceId": 79,
        "minAge": "feudal",
        "cost": {
          "Stone": 125,
          "Wood": 35
        },
        "prerequisiteBuildingGroups": []
      },
      "donjon": {
        "label": "Donjon",
        "nativeToken": "donjon",
        "sourceId": 1665,
        "minAge": "dark",
        "cost": {
          "Stone": 175,
          "Wood": 50
        },
        "prerequisiteBuildingGroups": []
      },
      "pasture": {
        "label": "Pasture",
        "nativeToken": "pasture",
        "sourceId": 1889,
        "minAge": "dark",
        "cost": {
          "Wood": 110
        },
        "prerequisiteBuildingGroups": []
      },
      "mule-cart": {
        "label": "Mule Cart",
        "nativeToken": "mule-cart",
        "sourceId": 1808,
        "minAge": "dark",
        "cost": {
          "Food": 20,
          "Wood": 80
        },
        "prerequisiteBuildingGroups": []
      },
      "settlement": {
        "label": "Settlement",
        "nativeToken": "settlement",
        "sourceId": 2556,
        "minAge": "dark",
        "cost": {
          "Wood": 125
        },
        "prerequisiteBuildingGroups": []
      },
      "folwark": {
        "label": "Folwark",
        "nativeToken": "folwark",
        "sourceId": 1734,
        "minAge": "dark",
        "cost": {
          "Wood": 100
        },
        "prerequisiteBuildingGroups": []
      },
      "krepost": {
        "label": "Krepost",
        "nativeToken": "krepost",
        "sourceId": 1251,
        "minAge": "castle",
        "cost": {
          "Stone": 350
        },
        "prerequisiteBuildingGroups": []
      }
    },
    "research": {
      "loom": {
        "label": "Loom",
        "nativeToken": "loom",
        "sourceId": 22,
        "minAge": "dark",
        "cost": {
          "Gold": 50
        },
        "productionBuildings": [
          "town-center"
        ],
        "prerequisiteBuildingGroups": [],
        "prerequisiteResearch": []
      },
      "feudal-age": {
        "label": "Feudal Age",
        "nativeToken": "feudal-age",
        "sourceId": 101,
        "minAge": "dark",
        "cost": {
          "Food": 500
        },
        "productionBuildings": [
          "town-center"
        ],
        "prerequisiteBuildingGroups": [],
        "prerequisiteResearch": [],
        "minimumBuildingsFrom": {
          "count": 2,
          "candidates": [
            "mill",
            "lumber-camp",
            "mining-camp",
            "barracks",
            "mule-cart",
            "settlement"
          ]
        }
      },
      "castle-age": {
        "label": "Castle Age",
        "nativeToken": "castle-age",
        "sourceId": 102,
        "minAge": "feudal",
        "cost": {
          "Food": 800,
          "Gold": 200
        },
        "productionBuildings": [
          "town-center"
        ],
        "prerequisiteBuildingGroups": [],
        "prerequisiteResearch": [],
        "minimumBuildingsFrom": {
          "count": 2,
          "candidates": [
            "archery-range",
            "stable",
            "blacksmith",
            "market",
            "donjon"
          ]
        }
      },
      "imperial-age": {
        "label": "Imperial Age",
        "nativeToken": "imperial-age",
        "sourceId": 103,
        "minAge": "castle",
        "cost": {
          "Food": 1000,
          "Gold": 800
        },
        "productionBuildings": [
          "town-center"
        ],
        "prerequisiteBuildingGroups": [],
        "prerequisiteResearch": [],
        "minimumBuildingsFrom": {
          "count": 2,
          "candidates": [
            "siege-workshop",
            "university",
            "monastery",
            "town-center",
            "krepost"
          ],
          "alternatives": [
            {
              "count": 1,
              "candidates": [
                "castle"
              ]
            }
          ]
        }
      },
      "ri-wheel-barrow": {
        "label": "Wheelbarrow",
        "nativeToken": "ri-wheel-barrow",
        "sourceId": 213,
        "minAge": "feudal",
        "cost": {
          "Food": 175,
          "Wood": 50
        },
        "productionBuildings": [
          "town-center"
        ],
        "prerequisiteBuildingGroups": [],
        "prerequisiteResearch": []
      },
      "ri-double-bit-axe": {
        "label": "Double-Bit Axe",
        "nativeToken": "ri-double-bit-axe",
        "sourceId": 211,
        "minAge": "dark",
        "cost": {
          "Food": 100
        },
        "productionBuildings": [
          "blacksmith"
        ],
        "prerequisiteBuildingGroups": [],
        "prerequisiteResearch": []
      },
      "ri-horse-collar": {
        "label": "Horse Collar",
        "nativeToken": "ri-horse-collar",
        "sourceId": 14,
        "minAge": "feudal",
        "cost": {
          "Food": 75,
          "Wood": 75
        },
        "productionBuildings": [
          "folwark",
          "mill",
          "settlement"
        ],
        "prerequisiteBuildingGroups": [],
        "prerequisiteResearch": []
      },
      "ri-bow-saw": {
        "label": "Bow Saw",
        "nativeToken": "ri-bow-saw",
        "sourceId": 203,
        "minAge": "castle",
        "cost": {
          "Food": 150,
          "Wood": 100
        },
        "productionBuildings": [
          "lumber-camp",
          "mule-cart",
          "settlement"
        ],
        "prerequisiteBuildingGroups": [],
        "prerequisiteResearch": []
      },
      "ri-fletching": {
        "label": "Fletching",
        "nativeToken": "ri-fletching",
        "sourceId": 199,
        "minAge": "feudal",
        "cost": {
          "Food": 100,
          "Gold": 50
        },
        "productionBuildings": [
          "blacksmith"
        ],
        "prerequisiteBuildingGroups": [],
        "prerequisiteResearch": []
      },
      "ri-bodkin-arrow": {
        "label": "Bodkin Arrow",
        "nativeToken": "ri-bodkin-arrow",
        "sourceId": 200,
        "minAge": "castle",
        "cost": {
          "Food": 200,
          "Gold": 100
        },
        "productionBuildings": [
          "blacksmith"
        ],
        "prerequisiteBuildingGroups": [],
        "prerequisiteResearch": []
      },
      "ri-bracer": {
        "label": "Bracer",
        "nativeToken": "ri-bracer",
        "sourceId": 201,
        "minAge": "imperial",
        "cost": {
          "Food": 300,
          "Gold": 200
        },
        "productionBuildings": [
          "blacksmith"
        ],
        "prerequisiteBuildingGroups": [],
        "prerequisiteResearch": []
      },
      "ri-crossbow": {
        "label": "Crossbowman",
        "nativeToken": "ri-crossbow",
        "sourceId": 100,
        "unitSourceId": 24,
        "minAge": "castle",
        "cost": {
          "Food": 175,
          "Gold": 100
        },
        "productionBuildings": [
          "archery-range"
        ],
        "prerequisiteBuildingGroups": [],
        "prerequisiteResearch": []
      },
      "ri-arbalest": {
        "label": "Arbalester",
        "nativeToken": "ri-arbalest",
        "sourceId": 237,
        "unitSourceId": 492,
        "minAge": "imperial",
        "cost": {
          "Food": 450,
          "Gold": 350
        },
        "productionBuildings": [
          "archery-range"
        ],
        "prerequisiteBuildingGroups": [],
        "prerequisiteResearch": [
          "ri-crossbow"
        ]
      },
      "ri-chemistry": {
        "label": "Chemistry",
        "nativeToken": "ri-chemistry",
        "sourceId": 47,
        "minAge": "imperial",
        "cost": {
          "Food": 300,
          "Gold": 200
        },
        "productionBuildings": [
          "university"
        ],
        "prerequisiteBuildingGroups": [],
        "prerequisiteResearch": []
      },
      "ri-pikeman": {
        "label": "Pikeman",
        "nativeToken": "ri-pikeman",
        "sourceId": 197,
        "unitSourceId": 358,
        "minAge": "castle",
        "cost": {
          "Food": 160,
          "Gold": 90
        },
        "productionBuildings": [
          "barracks",
          "settlement"
        ],
        "prerequisiteBuildingGroups": [],
        "prerequisiteResearch": []
      },
      "ri-yeoman": {
        "label": "Yeoman",
        "nativeToken": "ri-yeoman",
        "sourceId": 3,
        "minAge": "castle",
        "cost": {
          "Gold": 450,
          "Wood": 750
        },
        "productionBuildings": [
          "castle"
        ],
        "prerequisiteBuildingGroups": [],
        "prerequisiteResearch": []
      },
      "my-unique-unit-upgrade": {
        "label": "Unique unit elite upgrade",
        "nativeToken": "my-unique-unit-upgrade",
        "sourceId": null,
        "minAge": "castle",
        "cost": {},
        "productionBuildings": [],
        "prerequisiteBuildingGroups": [],
        "prerequisiteResearch": []
      },
      "my-second-unique-research": {
        "label": "Civilization Imperial technology",
        "nativeToken": "my-second-unique-research",
        "sourceId": null,
        "minAge": "imperial",
        "cost": {},
        "productionBuildings": [],
        "prerequisiteBuildingGroups": [],
        "prerequisiteResearch": []
      },
      "my-unique-research": {
        "label": "Civilization unique technology",
        "nativeToken": "my-unique-research",
        "sourceId": null,
        "minAge": "castle",
        "cost": {},
        "productionBuildings": [],
        "prerequisiteBuildingGroups": [],
        "prerequisiteResearch": []
      },
      "ri-elite-skirmisher": {
        "label": "Elite Skirmisher",
        "nativeToken": "ri-elite-skirmisher",
        "sourceId": 98,
        "unitSourceId": 6,
        "minAge": "castle",
        "cost": {
          "Gold": 130,
          "Wood": 230
        },
        "productionBuildings": [
          "archery-range",
          "settlement"
        ],
        "prerequisiteBuildingGroups": [],
        "prerequisiteResearch": []
      },
      "ri-halberdier": {
        "label": "Halberdier",
        "nativeToken": "ri-halberdier",
        "sourceId": 429,
        "unitSourceId": 359,
        "minAge": "imperial",
        "cost": {
          "Food": 300,
          "Gold": 600
        },
        "productionBuildings": [
          "barracks",
          "settlement"
        ],
        "prerequisiteBuildingGroups": [],
        "prerequisiteResearch": [
          "ri-pikeman"
        ]
      },
      "ri-cavalier": {
        "label": "Cavalier",
        "nativeToken": "ri-cavalier",
        "sourceId": 209,
        "unitSourceId": 283,
        "minAge": "imperial",
        "cost": {
          "Food": 300,
          "Gold": 300
        },
        "productionBuildings": [
          "stable"
        ],
        "prerequisiteBuildingGroups": [],
        "prerequisiteResearch": []
      },
      "ri-paladin": {
        "label": "Paladin",
        "nativeToken": "ri-paladin",
        "sourceId": 265,
        "unitSourceId": 569,
        "minAge": "imperial",
        "cost": {
          "Food": 1300,
          "Gold": 750
        },
        "productionBuildings": [
          "stable"
        ],
        "prerequisiteBuildingGroups": [],
        "prerequisiteResearch": [
          "ri-cavalier"
        ]
      },
      "ri-heavy-cavalry-archer": {
        "label": "Heavy Cavalry Archer",
        "nativeToken": "ri-heavy-cavalry-archer",
        "sourceId": 218,
        "unitSourceId": 474,
        "minAge": "imperial",
        "cost": {
          "Food": 900,
          "Gold": 500
        },
        "productionBuildings": [
          "archery-range"
        ],
        "prerequisiteBuildingGroups": [],
        "prerequisiteResearch": []
      },
      "ri-light-cavalry": {
        "label": "Light Cavalry",
        "nativeToken": "ri-light-cavalry",
        "sourceId": 254,
        "unitSourceId": 546,
        "minAge": "castle",
        "cost": {
          "Food": 150,
          "Gold": 50
        },
        "productionBuildings": [
          "stable"
        ],
        "prerequisiteBuildingGroups": [],
        "prerequisiteResearch": []
      },
      "ri-hussar": {
        "label": "Hussar",
        "nativeToken": "ri-hussar",
        "sourceId": 428,
        "unitSourceId": 441,
        "minAge": "imperial",
        "cost": {
          "Food": 500,
          "Gold": 600
        },
        "productionBuildings": [
          "stable"
        ],
        "prerequisiteBuildingGroups": [],
        "prerequisiteResearch": []
      },
      "ri-winged-hussar": {
        "label": "Winged Hussar",
        "nativeToken": "ri-winged-hussar",
        "sourceId": 786,
        "unitSourceId": 1707,
        "minAge": "imperial",
        "cost": {
          "Food": 600,
          "Gold": 800
        },
        "productionBuildings": [
          "stable"
        ],
        "prerequisiteBuildingGroups": [],
        "prerequisiteResearch": []
      },
      "ri-elite-steppe-lancer": {
        "label": "Elite Steppe Lancer",
        "nativeToken": "ri-elite-steppe-lancer",
        "sourceId": 715,
        "unitSourceId": 1372,
        "minAge": "imperial",
        "cost": {
          "Food": 600,
          "Gold": 550
        },
        "productionBuildings": [
          "stable"
        ],
        "prerequisiteBuildingGroups": [],
        "prerequisiteResearch": []
      },
      "ri-elite-battle-elephant": {
        "label": "Elite Battle Elephant",
        "nativeToken": "ri-elite-battle-elephant",
        "sourceId": 631,
        "unitSourceId": 1134,
        "minAge": "imperial",
        "cost": {
          "Food": 1100,
          "Gold": 700
        },
        "productionBuildings": [
          "stable"
        ],
        "prerequisiteBuildingGroups": [],
        "prerequisiteResearch": []
      },
      "ri-capped-ram": {
        "label": "Capped Ram",
        "nativeToken": "ri-capped-ram",
        "sourceId": 96,
        "unitSourceId": 422,
        "minAge": "imperial",
        "cost": {
          "Food": 300
        },
        "productionBuildings": [
          "siege-workshop"
        ],
        "prerequisiteBuildingGroups": [],
        "prerequisiteResearch": []
      },
      "ri-siege-ram": {
        "label": "Siege Ram",
        "nativeToken": "ri-siege-ram",
        "sourceId": 255,
        "unitSourceId": 548,
        "minAge": "imperial",
        "cost": {
          "Food": 1000
        },
        "productionBuildings": [
          "siege-workshop"
        ],
        "prerequisiteBuildingGroups": [],
        "prerequisiteResearch": [
          "ri-capped-ram"
        ]
      },
      "ri-onager": {
        "label": "Onager",
        "nativeToken": "ri-onager",
        "sourceId": 257,
        "unitSourceId": 550,
        "minAge": "imperial",
        "cost": {
          "Food": 800,
          "Gold": 500
        },
        "productionBuildings": [
          "siege-workshop"
        ],
        "prerequisiteBuildingGroups": [],
        "prerequisiteResearch": []
      },
      "ri-siege-onager": {
        "label": "Siege Onager",
        "nativeToken": "ri-siege-onager",
        "sourceId": 320,
        "unitSourceId": 588,
        "minAge": "imperial",
        "cost": {
          "Food": 1450,
          "Gold": 1000
        },
        "productionBuildings": [
          "siege-workshop"
        ],
        "prerequisiteBuildingGroups": [],
        "prerequisiteResearch": [
          "ri-onager"
        ]
      },
      "ri-heavy-camel": {
        "label": "Heavy Camel",
        "nativeToken": "ri-heavy-camel",
        "sourceId": 236,
        "unitSourceId": 330,
        "minAge": "imperial",
        "cost": {
          "Food": 325,
          "Gold": 360
        },
        "productionBuildings": [
          "stable"
        ],
        "prerequisiteBuildingGroups": [],
        "prerequisiteResearch": []
      },
      "ri-two-handed-swordsman": {
        "label": "Two-Handed Swordsman",
        "nativeToken": "ri-two-handed-swordsman",
        "sourceId": 217,
        "unitSourceId": 473,
        "minAge": "imperial",
        "cost": {
          "Food": 200,
          "Gold": 100
        },
        "productionBuildings": [
          "barracks"
        ],
        "prerequisiteBuildingGroups": [],
        "prerequisiteResearch": []
      },
      "ri-long-swordsman": {
        "label": "Long Swordsman",
        "nativeToken": "ri-long-swordsman",
        "sourceId": 207,
        "unitSourceId": 77,
        "minAge": "castle",
        "cost": {
          "Food": 150,
          "Gold": 65
        },
        "productionBuildings": [
          "barracks"
        ],
        "prerequisiteBuildingGroups": [],
        "prerequisiteResearch": []
      },
      "ri-man-at-arms": {
        "label": "Man-at-Arms",
        "nativeToken": "ri-man-at-arms",
        "sourceId": 222,
        "unitSourceId": 75,
        "minAge": "feudal",
        "cost": {
          "Food": 100,
          "Gold": 40
        },
        "productionBuildings": [
          "barracks"
        ],
        "prerequisiteBuildingGroups": [],
        "prerequisiteResearch": []
      }
    }
  }
} as const;
