import test from 'node:test';
import assert from 'node:assert/strict';
import { CSimulationEngine } from './c_bridge';
import { UnitType, Team, SimPhase, ArenaElementType, UNIT_CONFIGS } from '../types/game';

test('CSimulationEngine: initializes with clean state and dimensions', () => {
  const engine = new CSimulationEngine(1000, 600);
  assert.equal(engine.state.arenaWidth, 1000);
  assert.equal(engine.state.arenaHeight, 600);
  assert.equal(engine.state.phase, SimPhase.DEPLOYMENT);
  assert.equal(engine.state.unitCount, 0);
  assert.equal(engine.state.blueAlive, 0);
  assert.equal(engine.state.redAlive, 0);
});

test('CSimulationEngine: foundational getDistance matches Euclidean distance', () => {
  const engine = new CSimulationEngine();
  const d = engine.getDistance(0, 0, 30, 40);
  assert.equal(d, 50);
});

test('CSimulationEngine: foundational findNearestEnemy selects closest living target', () => {
  const engine = new CSimulationEngine();
  const id1 = engine.addUnit(UnitType.SQUARE, Team.PLAYER, 100, 100);
  const id2 = engine.addUnit(UnitType.SQUARE, Team.ENEMY, 500, 100); // Far
  const id3 = engine.addUnit(UnitType.TRIANGLE, Team.ENEMY, 150, 100); // Near

  const player = engine.getUnits().find(u => u.id === id1)!;
  const enemyArmy = engine.getUnits().filter(u => u.team === Team.ENEMY);
  const nearest = engine.findNearestEnemy(player, enemyArmy);

  assert.ok(nearest !== null);
  assert.equal(nearest.id, id3);
});

test('CSimulationEngine: foundational hasArmyLost detects when all units are dead', () => {
  const engine = new CSimulationEngine();
  engine.addUnit(UnitType.SQUARE, Team.PLAYER, 100, 100);
  const playerArmy = engine.getUnits().filter(u => u.team === Team.PLAYER);

  assert.equal(engine.hasArmyLost(playerArmy), false);

  playerArmy[0].hp = 0;
  playerArmy[0].isActive = false;
  assert.equal(engine.hasArmyLost(playerArmy), true);
});

test('CSimulationEngine: unit archetype configuration matches C specs', () => {
  assert.equal(UNIT_CONFIGS[UnitType.SQUARE].hp, 120);
  assert.equal(UNIT_CONFIGS[UnitType.TRIANGLE].range, 260);
  assert.equal(UNIT_CONFIGS[UnitType.CIRCLE].speed, 175);
  assert.equal(UNIT_CONFIGS[UnitType.PENTAGON].mass, 4.2);
  assert.equal(UNIT_CONFIGS[UnitType.HEXAGON].damage, 12);
  assert.equal(UNIT_CONFIGS[UnitType.STAR].cost, 320);
});

test('CSimulationEngine: unit placement and removal updates state', () => {
  const engine = new CSimulationEngine(1000, 600);
  const id1 = engine.addUnit(UnitType.SQUARE, Team.BLUE, 100, 300);
  const id2 = engine.addUnit(UnitType.TRIANGLE, Team.RED, 800, 300);

  assert.equal(engine.state.unitCount, 2);
  assert.equal(engine.state.blueAlive, 1);
  assert.equal(engine.state.redAlive, 1);
  assert.equal(engine.getUnits().length, 2);

  const removed = engine.removeUnit(id1);
  assert.equal(removed, true);
  assert.equal(engine.state.unitCount, 1);
  assert.equal(engine.state.blueAlive, 0);
  assert.equal(engine.state.redAlive, 1);
});

test('CSimulationEngine: units engage and battle loop progresses to victory', () => {
  // Add two melee units where Square has superior stats
  const engine = new CSimulationEngine(800, 400);
  engine.addUnit(UnitType.SQUARE, Team.BLUE, 380, 200);
  engine.addUnit(UnitType.SQUARE, Team.RED, 400, 200);
  // Modify red's hp to be lower for deterministic quick resolution
  engine.getUnits().find(u => u.team === Team.RED)!.hp = 20;

  engine.startBattle();
  assert.equal(engine.state.phase, SimPhase.BATTLE);

  for (let step = 0; step < 60; step++) {
    engine.step(0.016);
    if (engine.state.phase !== SimPhase.BATTLE) break;
  }

  assert.equal(engine.state.redAlive, 0);
  assert.equal(engine.state.phase, SimPhase.VICTORY_BLUE);
});

test('CSimulationEngine: elastic separation pushes overlapping units apart', () => {
  const engine = new CSimulationEngine(800, 400);
  // Spawn two units at exact same spot
  engine.addUnit(UnitType.SQUARE, Team.BLUE, 300, 200);
  engine.addUnit(UnitType.SQUARE, Team.BLUE, 301, 200);

  engine.startBattle();
  engine.step(0.016);

  const units = engine.getUnits();
  const dist = Math.hypot(units[0].pos.x - units[1].pos.x, units[0].pos.y - units[1].pos.y);
  assert.ok(dist > 1.0, 'Units should have pushed apart through separation forces');
});

test('CSimulationEngine: projectile spawns and deals damage to enemy', () => {
  const engine = new CSimulationEngine(800, 400);
  engine.addUnit(UnitType.TRIANGLE, Team.BLUE, 100, 200);
  engine.addUnit(UnitType.SQUARE, Team.RED, 200, 200);

  engine.startBattle();
  for (let i = 0; i < 40; i++) {
    engine.step(0.016);
  }

  const redUnits = engine.getUnits().filter(u => u.team === Team.RED);
  assert.ok(redUnits[0].hp < redUnits[0].maxHp, 'Red unit should take arrow projectile damage');
});

test('CSimulationEngine: arena boundary constraint keeps units within arena', () => {
  const engine = new CSimulationEngine(400, 400);
  engine.addUnit(UnitType.CIRCLE, Team.BLUE, 10, 10);
  const units = engine.getUnits();
  units[0].vel = { x: -500, y: -500 }; // High outward speed

  engine.startBattle();
  engine.step(0.05);

  assert.ok(units[0].pos.x >= units[0].radius, 'Unit must not cross left arena boundary');
  assert.ok(units[0].pos.y >= units[0].radius, 'Unit must not cross top arena boundary');
});

test('CSimulationEngine: arena elements can be added, removed, and cleared', () => {
  const engine = new CSimulationEngine(1200, 750);
  const el1 = engine.addElement(ArenaElementType.LAVA_PIT, 400, 300, 50);
  const el2 = engine.addElement(ArenaElementType.SPEED_PAD, 600, 300, 48);

  assert.equal(engine.getElements().length, 2);
  assert.equal(engine.removeElement(el1), true);
  assert.equal(engine.getElements().length, 1);
  assert.equal(engine.getElements()[0].id, el2);

  engine.clearElements();
  assert.equal(engine.getElements().length, 0);
});

test('CSimulationEngine: Lava Pit damages, slows, and can eliminate units stepping inside', () => {
  const engine = new CSimulationEngine(1200, 750);
  engine.addElement(ArenaElementType.LAVA_PIT, 200, 200, 80);
  const blueId = engine.addUnit(UnitType.TRIANGLE, Team.BLUE, 200, 200); // 60 HP
  engine.addUnit(UnitType.SQUARE, Team.RED, 950, 200); // Far enemy

  engine.startBattle();
  // Step ~0.5s -> should take ~14 lava damage and be slowed
  for (let i = 0; i < 30; i++) {
    engine.step(0.016);
  }

  const blueUnit = engine.getUnits().find(u => u.id === blueId)!;
  assert.ok(blueUnit.hp < blueUnit.maxHp, 'Unit standing in Lava Pit should lose HP');
  assert.equal(blueUnit.terrainEffect, 'burn');
  assert.equal(blueUnit.speedModifier, 0.75);

  // Step 3 more seconds -> 60 HP unit standing on lava should die
  for (let i = 0; i < 180; i++) {
    engine.step(0.016);
    if (engine.state.phase !== SimPhase.BATTLE) break;
  }

  assert.equal(blueUnit.isActive, false);
  assert.equal(engine.state.blueAlive, 0);
  assert.equal(engine.state.phase, SimPhase.VICTORY_RED);
});

test('CSimulationEngine: Speed Pad accelerates unit travel compared to neutral terrain', () => {
  const boostedEngine = new CSimulationEngine(1200, 750);
  boostedEngine.addElement(ArenaElementType.SPEED_PAD, 200, 200, 120);
  boostedEngine.addUnit(UnitType.SQUARE, Team.BLUE, 150, 200);
  boostedEngine.addUnit(UnitType.SQUARE, Team.RED, 900, 200);

  const normalEngine = new CSimulationEngine(1200, 750);
  normalEngine.addUnit(UnitType.SQUARE, Team.BLUE, 150, 200);
  normalEngine.addUnit(UnitType.SQUARE, Team.RED, 900, 200);

  boostedEngine.startBattle();
  normalEngine.startBattle();

  for (let i = 0; i < 30; i++) {
    boostedEngine.step(0.016);
    normalEngine.step(0.016);
  }

  const boostedBlue = boostedEngine.getUnits().find(u => u.team === Team.BLUE)!;
  const normalBlue = normalEngine.getUnits().find(u => u.team === Team.BLUE)!;

  assert.equal(boostedBlue.terrainEffect, 'boost');
  assert.equal(boostedBlue.speedModifier, 1.85);
  assert.ok(boostedBlue.pos.x > normalBlue.pos.x + 10, 'Boosted unit must advance significantly farther than normal unit');
});

test('CSimulationEngine: Frost Mire slows movement and Heal Shrine regenerates HP up to maxHp', () => {
  const engine = new CSimulationEngine(1200, 750);
  engine.addElement(ArenaElementType.FROST_MIRE, 200, 200, 80);
  engine.addElement(ArenaElementType.HEAL_SHRINE, 500, 200, 80);

  const slowId = engine.addUnit(UnitType.SQUARE, Team.BLUE, 200, 200);
  const healId = engine.addUnit(UnitType.SQUARE, Team.BLUE, 500, 200);
  engine.addUnit(UnitType.PENTAGON, Team.RED, 1000, 200);

  const healUnit = engine.getUnits().find(u => u.id === healId)!;
  healUnit.hp = 60; // Wounded (maxHp = 120)

  engine.startBattle();
  for (let i = 0; i < 30; i++) {
    engine.step(0.016);
  }

  const slowUnit = engine.getUnits().find(u => u.id === slowId)!;
  assert.equal(slowUnit.terrainEffect, 'slow');
  assert.equal(slowUnit.speedModifier, 0.45);
  assert.equal(healUnit.terrainEffect, 'heal');
  assert.ok(healUnit.hp > 60 && healUnit.hp <= healUnit.maxHp, 'Heal Shrine should restore HP without exceeding maxHp');
});
