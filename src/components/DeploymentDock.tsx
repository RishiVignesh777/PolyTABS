/**
 * PolyTABS - Deployment Dock
 * Perimeter dock for selecting units, formations, budget allocation, and triggering the C battle loop.
 */

import React from 'react';
import {
  UnitType,
  Team,
  FormationType,
  ArenaElementType,
  UNIT_CONFIGS,
  ARENA_ELEMENT_CONFIGS
} from '../types/game';
import { Swords, Trash2, Wand2, Layers, Sparkles } from 'lucide-react';

interface DeploymentDockProps {
  unlockedUnits: UnitType[];
  selectedType: UnitType;
  onSelectType: (type: UnitType) => void;
  selectedFormation: FormationType;
  onSelectFormation: (formation: FormationType) => void;
  playerBudget: number;
  currentCost: number;
  onClearArmy: () => void;
  onAutoFill: () => void;
  onStartBattle: () => void;
  unitCount: number;
  isSandbox: boolean;
  sandboxTeam: Team;
  onToggleSandboxTeam: () => void;
  placementMode: 'unit' | 'element';
  onSetPlacementMode: (mode: 'unit' | 'element') => void;
  selectedElementType: ArenaElementType;
  onSelectElementType: (type: ArenaElementType) => void;
  onClearElements: () => void;
}

export const DeploymentDock: React.FC<DeploymentDockProps> = ({
  unlockedUnits,
  selectedType,
  onSelectType,
  selectedFormation,
  onSelectFormation,
  playerBudget,
  currentCost,
  onClearArmy,
  onAutoFill,
  onStartBattle,
  unitCount,
  isSandbox,
  sandboxTeam,
  onToggleSandboxTeam,
  placementMode,
  onSetPlacementMode,
  selectedElementType,
  onSelectElementType,
  onClearElements
}) => {
  const budgetRatio = isSandbox ? 0 : Math.min(1, currentCost / (playerBudget || 1));
  const isOverBudget = !isSandbox && currentCost > playerBudget;
  const canAttack = isSandbox ? unitCount >= 2 : unitCount > 0 && !isOverBudget;

  const allTypes = [
    UnitType.SQUARE,
    UnitType.TRIANGLE,
    UnitType.CIRCLE,
    UnitType.PENTAGON,
    UnitType.HEXAGON,
    UnitType.STAR
  ];

  const allElementTypes = [
    ArenaElementType.LAVA_PIT,
    ArenaElementType.SPEED_PAD,
    ArenaElementType.FROST_MIRE,
    ArenaElementType.HEAL_SHRINE
  ];

  const formations: Array<{ type: FormationType; label: string }> = [
    { type: 'single', label: 'Single' },
    { type: 'line', label: 'Line (5)' },
    { type: 'wedge', label: 'Wedge (5)' },
    { type: 'flank', label: 'Flank (4)' },
    { type: 'box', label: 'Box (4)' }
  ];

  return (
    <div className="absolute bottom-4 left-4 right-4 z-20 flex flex-col items-center pointer-events-none">
      <div className="w-full max-w-5xl bg-slate-900/95 border border-slate-700/80 rounded-xl p-3 shadow-2xl backdrop-blur-none pointer-events-auto flex flex-col gap-2.5">
        
        {/* Top Dock Bar: Budget & Formation Bar */}
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-800 pb-2">
          {/* Budget Meter / Sandbox Mode Switcher */}
          <div className="flex items-center gap-2.5 flex-wrap">
            <span className="text-xs font-mono font-semibold text-slate-400">
              {isSandbox ? 'SANDBOX:' : 'ARMY BUDGET:'}
            </span>
            {!isSandbox ? (
              <div className="flex items-center gap-2">
                <span
                  className={`font-mono text-sm font-bold tabular-nums ${
                    isOverBudget ? 'text-rose-400' : 'text-amber-400'
                  }`}
                >
                  ${currentCost} / ${playerBudget}
                </span>
                <div className="w-32 h-2.5 bg-slate-800 rounded-full overflow-hidden border border-slate-700">
                  <div
                    className={`h-full transition-all duration-200 ${
                      isOverBudget ? 'bg-rose-500' : 'bg-amber-400'
                    }`}
                    style={{ width: `${Math.min(100, budgetRatio * 100)}%` }}
                  />
                </div>
              </div>
            ) : (
              <>
                <div className="flex items-center rounded border border-slate-700 bg-slate-950/70 p-0.5">
                  <button
                    onClick={() => onSetPlacementMode('unit')}
                    className={`px-2.5 py-1 rounded text-xs font-mono font-bold flex items-center gap-1 transition-colors cursor-pointer ${
                      placementMode === 'unit'
                        ? 'bg-sky-500/25 text-sky-200 border border-sky-400/60'
                        : 'text-slate-400 hover:text-slate-200 border border-transparent'
                    }`}
                  >
                    <Layers className="w-3 h-3" />
                    <span>UNITS</span>
                  </button>
                  <button
                    onClick={() => onSetPlacementMode('element')}
                    className={`px-2.5 py-1 rounded text-xs font-mono font-bold flex items-center gap-1 transition-colors cursor-pointer ${
                      placementMode === 'element'
                        ? 'bg-amber-500/25 text-amber-200 border border-amber-400/60'
                        : 'text-slate-400 hover:text-slate-200 border border-transparent'
                    }`}
                  >
                    <Sparkles className="w-3 h-3" />
                    <span>ARENA TERRAIN</span>
                  </button>
                </div>

                {placementMode === 'unit' && (
                  <button
                    onClick={onToggleSandboxTeam}
                    className={`px-3 py-1 rounded text-xs font-mono font-bold border transition-colors cursor-pointer ${
                      sandboxTeam === Team.BLUE
                        ? 'bg-blue-900/60 border-blue-500 text-blue-200'
                        : 'bg-red-900/60 border-red-500 text-red-200'
                    }`}
                  >
                    TEAM: {sandboxTeam === Team.BLUE ? 'BLUE' : 'RED'}
                  </button>
                )}
              </>
            )}
          </div>

          {/* Formations Selector (hidden when placing terrain elements) */}
          {(!isSandbox || placementMode === 'unit') ? (
            <div className="flex items-center gap-1.5">
              <span className="text-xs font-mono text-slate-400 hidden sm:inline">FORMATION:</span>
              {formations.map(f => (
                <button
                  key={f.type}
                  onClick={() => onSelectFormation(f.type)}
                  className={`px-2.5 py-1 text-xs font-mono rounded border transition-colors cursor-pointer ${
                    selectedFormation === f.type
                      ? 'bg-sky-500/20 border-sky-400 text-sky-200 font-bold'
                      : 'bg-slate-800/80 border-slate-700 text-slate-400 hover:text-slate-200'
                  }`}
                >
                  {f.label}
                </button>
              ))}
            </div>
          ) : (
            <div className="text-xs font-mono text-amber-300/90 hidden sm:block">
              Click anywhere in arena to place · Right-click element to remove
            </div>
          )}

          {/* Actions: Auto-fill & Clear */}
          <div className="flex items-center gap-2">
            {!isSandbox && (
              <button
                onClick={onAutoFill}
                title="Auto-fill army within budget"
                className="px-2.5 py-1 text-xs font-mono text-slate-300 bg-slate-800 hover:bg-slate-700 rounded border border-slate-700 flex items-center gap-1 cursor-pointer transition-colors"
              >
                <Wand2 className="w-3 h-3 text-amber-400" />
                <span>Auto-Fill</span>
              </button>
            )}
            {isSandbox && placementMode === 'element' ? (
              <button
                onClick={onClearElements}
                title="Clear all interactive terrain elements"
                className="px-2.5 py-1 text-xs font-mono text-slate-400 hover:text-amber-300 bg-slate-800/70 hover:bg-amber-950/40 rounded border border-slate-700 hover:border-amber-700 flex items-center gap-1 cursor-pointer transition-colors"
              >
                <Trash2 className="w-3 h-3" />
                <span>Clear Terrain</span>
              </button>
            ) : (
              <button
                onClick={onClearArmy}
                title="Clear deployed units"
                className="px-2.5 py-1 text-xs font-mono text-slate-400 hover:text-rose-300 bg-slate-800/70 hover:bg-rose-950/40 rounded border border-slate-700 hover:border-rose-800 flex items-center gap-1 cursor-pointer transition-colors"
              >
                <Trash2 className="w-3 h-3" />
                <span>Clear</span>
              </button>
            )}
          </div>
        </div>

        {/* Unit or Arena Element Selection Cards + Big ATTACK Button */}
        <div className="flex items-center justify-between gap-3">
          {isSandbox && placementMode === 'element' ? (
            <div className="flex items-center gap-2 overflow-x-auto pb-1 flex-1">
              {allElementTypes.map((elType, idx) => {
                const cfg = ARENA_ELEMENT_CONFIGS[elType];
                const isSelected = selectedElementType === elType;
                return (
                  <button
                    key={elType}
                    onClick={() => onSelectElementType(elType)}
                    title={cfg.description}
                    className={`relative flex flex-col items-center min-w-[110px] sm:min-w-[128px] p-2 rounded-lg border transition-all cursor-pointer ${
                      isSelected
                        ? 'bg-slate-800 border-amber-400 ring-2 ring-amber-500/30'
                        : 'bg-slate-800/60 border-slate-700 hover:border-slate-500 hover:bg-slate-800'
                    }`}
                  >
                    <span className="absolute top-1 left-1.5 text-[10px] font-mono text-slate-400">
                      [{idx + 1}]
                    </span>
                    <div className="w-8 h-8 my-1 flex items-center justify-center">
                      <svg className="w-7 h-7" viewBox="0 0 40 40">
                        {elType === ArenaElementType.LAVA_PIT && (
                          <>
                            <circle cx="20" cy="20" r="15" fill="#9a3412" stroke="#fb923c" strokeWidth="2.5" />
                            <circle cx="15" cy="17" r="3.5" fill="#fbbf24" />
                            <circle cx="25" cy="23" r="2.5" fill="#fde047" />
                          </>
                        )}
                        {elType === ArenaElementType.SPEED_PAD && (
                          <>
                            <circle cx="20" cy="20" r="15" fill="#083344" stroke="#22d3ee" strokeWidth="2.5" />
                            <polyline points="12,13 20,20 12,27" fill="none" stroke="#67e8f9" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
                            <polyline points="21,13 29,20 21,27" fill="none" stroke="#a5f3fc" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
                          </>
                        )}
                        {elType === ArenaElementType.FROST_MIRE && (
                          <>
                            <circle cx="20" cy="20" r="15" fill="#0c4a6e" stroke="#93c5fd" strokeWidth="2.5" strokeDasharray="4 2" />
                            <line x1="20" y1="10" x2="20" y2="30" stroke="#bae6fd" strokeWidth="2" />
                            <line x1="11.5" y1="15" x2="28.5" y2="25" stroke="#bae6fd" strokeWidth="2" />
                            <line x1="28.5" y1="15" x2="11.5" y2="25" stroke="#bae6fd" strokeWidth="2" />
                          </>
                        )}
                        {elType === ArenaElementType.HEAL_SHRINE && (
                          <>
                            <circle cx="20" cy="20" r="15" fill="#064e3b" stroke="#34d399" strokeWidth="2.5" />
                            <rect x="17.5" y="11" width="5" height="18" rx="1" fill="#6ee7b7" />
                            <rect x="11" y="17.5" width="18" height="5" rx="1" fill="#6ee7b7" />
                          </>
                        )}
                      </svg>
                    </div>
                    <span className="text-xs font-display font-semibold text-slate-100 truncate w-full text-center">
                      {cfg.name}
                    </span>
                    <span className="text-[10px] font-mono font-bold mt-0.5" style={{ color: cfg.accent }}>
                      {cfg.effectLabel}
                    </span>
                  </button>
                );
              })}
            </div>
          ) : (
            <div className="flex items-center gap-2 overflow-x-auto pb-1 flex-1">
              {allTypes.map((type, idx) => {
                const cfg = UNIT_CONFIGS[type];
                const isUnlocked = isSandbox || unlockedUnits.includes(type);
                const isSelected = selectedType === type;

                return (
                  <button
                    key={type}
                    disabled={!isUnlocked}
                    onClick={() => onSelectType(type)}
                    className={`relative flex flex-col items-center min-w-[76px] sm:min-w-[88px] p-2 rounded-lg border transition-all cursor-pointer ${
                      !isUnlocked
                        ? 'opacity-35 bg-slate-900 border-slate-800 cursor-not-allowed'
                        : isSelected
                        ? 'bg-slate-800 border-sky-400 ring-2 ring-sky-500/30'
                        : 'bg-slate-800/60 border-slate-700 hover:border-slate-500 hover:bg-slate-800'
                    }`}
                  >
                    {/* Hotkey badge */}
                    <span className="absolute top-1 left-1.5 text-[10px] font-mono text-slate-400">
                      [{idx + 1}]
                    </span>

                    {/* Geometric Shape Icon */}
                    <div className="w-8 h-8 my-1 flex items-center justify-center">
                      <svg className="w-6 h-6" viewBox="0 0 40 40">
                        {type === UnitType.SQUARE && (
                          <rect x="6" y="6" width="28" height="28" fill="#3b82f6" stroke="#93c5fd" strokeWidth="2" />
                        )}
                        {type === UnitType.TRIANGLE && (
                          <polygon points="20,4 36,34 4,34" fill="#10b981" stroke="#6ee7b7" strokeWidth="2" />
                        )}
                        {type === UnitType.CIRCLE && (
                          <circle cx="20" cy="20" r="16" fill="#f59e0b" stroke="#fcd34d" strokeWidth="2" />
                        )}
                        {type === UnitType.PENTAGON && (
                          <polygon points="20,4 36,16 30,36 10,36 4,16" fill="#8b5cf6" stroke="#c4b5fd" strokeWidth="2" />
                        )}
                        {type === UnitType.HEXAGON && (
                          <polygon points="20,4 34,12 34,28 20,36 6,28 6,12" fill="#06b6d4" stroke="#67e8f9" strokeWidth="2" />
                        )}
                        {type === UnitType.STAR && (
                          <polygon points="20,2 25,14 38,14 27,22 31,34 20,26 9,34 13,22 2,14 15,14" fill="#ec4899" stroke="#f472b6" strokeWidth="2" />
                        )}
                      </svg>
                    </div>

                    {/* Name & Cost */}
                    <span className="text-xs font-display font-semibold text-slate-100 truncate w-full text-center">
                      {cfg.name}
                    </span>
                    <span className="text-[11px] font-mono text-amber-400 font-bold">
                      ${cfg.cost}
                    </span>

                    {!isUnlocked && (
                      <span className="text-[9px] font-mono text-slate-400 mt-0.5">LOCKED</span>
                    )}
                  </button>
                );
              })}
            </div>
          )}

          {/* ATTACK Button */}
          <button
            onClick={onStartBattle}
            disabled={!canAttack}
            className={`px-6 py-4 rounded-xl font-display font-black tracking-widest text-lg flex items-center gap-3 transition-all ${
              canAttack
                ? 'bg-gradient-to-r from-red-600 via-rose-500 to-amber-500 hover:brightness-110 active:scale-95 text-white shadow-lg shadow-rose-600/40 cursor-pointer animate-pulse'
                : 'bg-slate-800 text-slate-500 border border-slate-700 cursor-not-allowed'
            }`}
          >
            <Swords className="w-6 h-6" />
            <span>ATTACK!</span>
          </button>
        </div>

      </div>
    </div>
  );
};
