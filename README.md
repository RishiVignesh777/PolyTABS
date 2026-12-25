# POLYTABS

A single-player 2D tactical battle simulator inspired by Totally Accurate Battle Simulator — deploy armies of geometric-shape units, pick your formation, hit Attack, and let physics-driven chaos decide the outcome. Under the hood, the entire battle simulation runs in a C engine compiled to WebAssembly for speed; everything you see and click is TypeScript/React layered on top.

![screenshot](link-to-a-screenshot-or-gif)

## 🎮 Play it

👉 **[Play live here](https://rishivignesh777.github.io/PolyTABS/)**

## 🕹️ Controls

| Action | Key |
|---|---|
| Pan camera | `WASD` |
| Zoom | Scroll |
| Select shape | `1`–`6` |
| Attack (start battle) | `Space` |
| Pause | `Esc` |

## ⚔️ How it plays

**Deployment phase** — pick units from your unlocked roster, place them on your side of the arena, and arrange them into a formation within your budget. **Battle phase** — hit Attack, and the C-powered simulation takes over: units march, flank, and fight entirely on their own until one side is wiped out (or it's a draw).

## 🔷 Unit roster

Unlocked progressively through the 8-level campaign:
- **Squares** — balanced melee foot soldiers
- **Triangles** — ranged archers, low health
- **Circles** (Level 1) — fast cavalry that flank toward enemy archers and casters
- **Pentagons** (Level 2) — heavy tanks, high HP and knockback resistance
- **Hexagons** (Level 3) — support wardens, healing aura
- **Stars** (Level 4) — sorcerers casting explosive AoE bursts

**Formations:** Single, Line, Wedge, Flank, Box.

## 🌋 Arena hazards

- **Lava Pit** — continuous damage and a movement slow to anyone standing in it
- **Frost Mire** — slows units passing through
- **Speed Pad** — boosts movement speed
- **Heal Shrine** — regenerates HP for units standing in its radius

## 🏆 Modes

- **Campaign** — 8 handcrafted levels with progressive unlocks
- **Custom Sandbox** — freeform deployment for both armies, no budget or unlock restrictions

## 🔍 Peek under the hood

An in-app **C Engine Inspector** lets you browse the actual C source, memory layout, and compiled architecture powering the battle simulation — a rare look at the engine driving a browser game.

## 🛠 Built with

- Google AI Studio
- C99 simulation core, compiled to WebAssembly (Emscripten)
- TypeScript + React frontend, communicating with the WASM core via a zero-copy memory bridge
- Procedural Web Audio sound effects

## 💻 Run it locally

```bash
git clone https://github.com/RishiVignesh777/PolyTABS.git
cd PolyTABS
npm install --legacy-peer-deps
npm run dev
```
The compiled WebAssembly engine ships with the repo, so this is all you need to play it locally. If you want to modify the C source itself, you'll additionally need [Emscripten](https://emscripten.org/) installed to recompile it (see `c_src/build_wasm.sh`).

## 📄 License

MIT
