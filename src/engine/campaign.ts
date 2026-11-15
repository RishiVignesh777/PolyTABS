/**
 * PolyTABS - Campaign Levels & Progression System
 */

import { CampaignLevel, UnitType, ArenaElementType } from '../types/game';

export const CAMPAIGN_LEVELS: CampaignLevel[] = [
  {
    id: 1,
    name: 'Level 1: The Square Skirmish',
    subtitle: 'Frontline Basics',
    playerBudget: 600,
    rewardUnlockType: UnitType.CIRCLE, // Unlocks Circles (Cavalry)
    description: 'The enemy vanguard has deployed basic Square foot soldiers. Use the central Speed Pad to charge faster, and steer clear of the flanking Lava Pits!',
    elements: [
      { type: ArenaElementType.SPEED_PAD, x: 624, y: 375, radius: 52 },
      { type: ArenaElementType.LAVA_PIT, x: 624, y: 200, radius: 48 },
      { type: ArenaElementType.LAVA_PIT, x: 624, y: 550, radius: 48 }
    ],
    enemies: [
      { type: UnitType.SQUARE, x: 780, y: 320 },
      { type: UnitType.SQUARE, x: 780, y: 380 },
      { type: UnitType.SQUARE, x: 780, y: 440 },
      { type: UnitType.SQUARE, x: 840, y: 350 },
      { type: UnitType.SQUARE, x: 840, y: 410 }
    ]
  },
  {
    id: 2,
    name: 'Level 2: Rain of Triangles',
    subtitle: 'Ranged Salvo',
    playerBudget: 850,
    rewardUnlockType: UnitType.PENTAGON, // Unlocks Pentagons (Heavy Tanks)
    description: 'Enemy archers sit behind a Frost Mire chokepoint. Route fast units over the flanking Speed Pads to close the gap quickly!',
    elements: [
      { type: ArenaElementType.FROST_MIRE, x: 624, y: 375, radius: 64 },
      { type: ArenaElementType.SPEED_PAD, x: 624, y: 185, radius: 48 },
      { type: ArenaElementType.SPEED_PAD, x: 624, y: 565, radius: 48 }
    ],
    enemies: [
      { type: UnitType.SQUARE, x: 740, y: 330 },
      { type: UnitType.SQUARE, x: 740, y: 420 },
      { type: UnitType.TRIANGLE, x: 850, y: 280 },
      { type: UnitType.TRIANGLE, x: 850, y: 380 },
      { type: UnitType.TRIANGLE, x: 850, y: 480 },
      { type: UnitType.SQUARE, x: 800, y: 380 }
    ]
  },
  {
    id: 3,
    name: 'Level 3: Charge of the Spheres',
    subtitle: 'Cavalry Flankers',
    playerBudget: 1100,
    rewardUnlockType: UnitType.HEXAGON, // Unlocks Hexagons (Support Wardens)
    description: 'Fast enemy Circles wait on both flanks! Lure them into the outer Lava Pits while holding the central Heal Shrine.',
    elements: [
      { type: ArenaElementType.HEAL_SHRINE, x: 624, y: 375, radius: 50 },
      { type: ArenaElementType.LAVA_PIT, x: 624, y: 170, radius: 54 },
      { type: ArenaElementType.LAVA_PIT, x: 624, y: 580, radius: 54 }
    ],
    enemies: [
      { type: UnitType.CIRCLE, x: 720, y: 180 },
      { type: UnitType.CIRCLE, x: 720, y: 580 },
      { type: UnitType.SQUARE, x: 760, y: 340 },
      { type: UnitType.SQUARE, x: 760, y: 420 },
      { type: UnitType.TRIANGLE, x: 880, y: 380 },
      { type: UnitType.CIRCLE, x: 800, y: 240 }
    ]
  },
  {
    id: 4,
    name: 'Level 4: The Iron Bastion',
    subtitle: 'Heavy Juggernauts',
    playerBudget: 1400,
    rewardUnlockType: UnitType.STAR, // Unlocks Stars (Nova Sorcerers)
    description: 'Massive Pentagon tanks march slowly over twin Frost Mires and Lava Fissures. Punish their slow speed with ranged fire!',
    elements: [
      { type: ArenaElementType.FROST_MIRE, x: 615, y: 300, radius: 58 },
      { type: ArenaElementType.FROST_MIRE, x: 615, y: 460, radius: 58 },
      { type: ArenaElementType.LAVA_PIT, x: 660, y: 380, radius: 46 },
      { type: ArenaElementType.SPEED_PAD, x: 540, y: 150, radius: 46 }
    ],
    enemies: [
      { type: UnitType.PENTAGON, x: 750, y: 330 },
      { type: UnitType.PENTAGON, x: 750, y: 430 },
      { type: UnitType.SQUARE, x: 830, y: 280 },
      { type: UnitType.SQUARE, x: 830, y: 480 },
      { type: UnitType.TRIANGLE, x: 910, y: 340 },
      { type: UnitType.TRIANGLE, x: 910, y: 420 }
    ]
  },
  {
    id: 5,
    name: 'Level 5: Sanctuary Siege',
    subtitle: 'Wardens & Shield Pulse',
    playerBudget: 1700,
    description: 'Enemy Hexagon Wardens camp near a Sanctuary Heal Shrine. Use Speed Pads to blitz through their defenses!',
    elements: [
      { type: ArenaElementType.HEAL_SHRINE, x: 820, y: 380, radius: 55 },
      { type: ArenaElementType.SPEED_PAD, x: 590, y: 250, radius: 48 },
      { type: ArenaElementType.SPEED_PAD, x: 590, y: 510, radius: 48 },
      { type: ArenaElementType.LAVA_PIT, x: 640, y: 380, radius: 52 }
    ],
    enemies: [
      { type: UnitType.PENTAGON, x: 740, y: 380 },
      { type: UnitType.HEXAGON, x: 840, y: 380 },
      { type: UnitType.SQUARE, x: 760, y: 280 },
      { type: UnitType.SQUARE, x: 760, y: 480 },
      { type: UnitType.TRIANGLE, x: 900, y: 290 },
      { type: UnitType.TRIANGLE, x: 900, y: 470 }
    ]
  },
  {
    id: 6,
    name: 'Level 6: Prismatic Nova War',
    subtitle: 'Sorcery & Explosions',
    playerBudget: 2100,
    description: 'Star Nova Sorcerers hurl explosive orbs across a molten battlefield studded with Lava Pits and Speed Pads.',
    elements: [
      { type: ArenaElementType.LAVA_PIT, x: 600, y: 280, radius: 52 },
      { type: ArenaElementType.LAVA_PIT, x: 600, y: 480, radius: 52 },
      { type: ArenaElementType.SPEED_PAD, x: 625, y: 380, radius: 50 },
      { type: ArenaElementType.FROST_MIRE, x: 660, y: 170, radius: 52 },
      { type: ArenaElementType.FROST_MIRE, x: 660, y: 590, radius: 52 }
    ],
    enemies: [
      { type: UnitType.STAR, x: 920, y: 320 },
      { type: UnitType.STAR, x: 920, y: 440 },
      { type: UnitType.PENTAGON, x: 760, y: 380 },
      { type: UnitType.CIRCLE, x: 730, y: 200 },
      { type: UnitType.CIRCLE, x: 730, y: 560 },
      { type: UnitType.HEXAGON, x: 850, y: 380 }
    ]
  },
  {
    id: 7,
    name: 'Level 7: The Grand Melee',
    subtitle: 'Combined Arms Mastery',
    playerBudget: 2600,
    description: 'A complete enemy battalion clashes across twin Heal Shrines and scorching Lava Pits. Form a balanced battle line!',
    elements: [
      { type: ArenaElementType.HEAL_SHRINE, x: 520, y: 375, radius: 48 },
      { type: ArenaElementType.HEAL_SHRINE, x: 720, y: 375, radius: 48 },
      { type: ArenaElementType.LAVA_PIT, x: 624, y: 240, radius: 54 },
      { type: ArenaElementType.LAVA_PIT, x: 624, y: 510, radius: 54 },
      { type: ArenaElementType.SPEED_PAD, x: 624, y: 120, radius: 46 },
      { type: ArenaElementType.SPEED_PAD, x: 624, y: 630, radius: 46 }
    ],
    enemies: [
      { type: UnitType.PENTAGON, x: 740, y: 300 },
      { type: UnitType.PENTAGON, x: 740, y: 460 },
      { type: UnitType.SQUARE, x: 720, y: 380 },
      { type: UnitType.CIRCLE, x: 700, y: 150 },
      { type: UnitType.CIRCLE, x: 700, y: 610 },
      { type: UnitType.HEXAGON, x: 820, y: 380 },
      { type: UnitType.TRIANGLE, x: 880, y: 240 },
      { type: UnitType.TRIANGLE, x: 880, y: 520 },
      { type: UnitType.STAR, x: 940, y: 380 }
    ]
  },
  {
    id: 8,
    name: 'Level 8: The Geometry Overlord',
    subtitle: 'Apex Final Stand',
    playerBudget: 3200,
    description: 'The supreme geometric army defends a volcanic crucible. Master terrain hazards and shape synergies to claim victory!',
    elements: [
      { type: ArenaElementType.LAVA_PIT, x: 624, y: 375, radius: 60 },
      { type: ArenaElementType.LAVA_PIT, x: 624, y: 190, radius: 50 },
      { type: ArenaElementType.LAVA_PIT, x: 624, y: 560, radius: 50 },
      { type: ArenaElementType.SPEED_PAD, x: 540, y: 280, radius: 46 },
      { type: ArenaElementType.SPEED_PAD, x: 540, y: 470, radius: 46 },
      { type: ArenaElementType.FROST_MIRE, x: 700, y: 280, radius: 52 },
      { type: ArenaElementType.FROST_MIRE, x: 700, y: 470, radius: 52 }
    ],
    enemies: [
      { type: UnitType.PENTAGON, x: 730, y: 260 },
      { type: UnitType.PENTAGON, x: 730, y: 380 },
      { type: UnitType.PENTAGON, x: 730, y: 500 },
      { type: UnitType.HEXAGON, x: 820, y: 320 },
      { type: UnitType.HEXAGON, x: 820, y: 440 },
      { type: UnitType.CIRCLE, x: 700, y: 120 },
      { type: UnitType.CIRCLE, x: 700, y: 640 },
      { type: UnitType.STAR, x: 920, y: 280 },
      { type: UnitType.STAR, x: 920, y: 480 },
      { type: UnitType.TRIANGLE, x: 880, y: 380 }
    ]
  }
];
