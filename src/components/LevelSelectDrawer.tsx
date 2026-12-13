import React from 'react';
import { X, Lock, CheckCircle2, Play, Sparkles } from 'lucide-react';
import { TempleLevel } from '../types/game';
import { templeAudio } from '../audio/templeAudio';

interface LevelSelectDrawerProps {
  isOpen: boolean;
  levels: TempleLevel[];
  currentLevelIndex: number;
  highestUnlockedLevel: number;
  clearedLevels: Set<number>;
  onSelectLevel: (index: number) => void;
  onClose: () => void;
}

export const LevelSelectDrawer: React.FC<LevelSelectDrawerProps> = ({
  isOpen,
  levels,
  currentLevelIndex,
  highestUnlockedLevel,
  clearedLevels,
  onSelectLevel,
  onClose,
}) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-stone-950/85 backdrop-blur-md animate-fade-in">
      <div className="relative w-full max-w-2xl bg-stone-900 border border-amber-500/30 rounded-2xl shadow-2xl flex flex-col max-h-[90vh] overflow-hidden">
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-stone-800 bg-stone-950/60">
          <div>
            <h2 className="text-lg font-bold text-amber-100 font-temple">
              The Ten Sacred Chambers
            </h2>
            <span className="text-xs text-stone-400">
              Select an unlocked sanctum to traverse
            </span>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 text-stone-400 hover:text-white rounded-lg hover:bg-stone-800 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Level List */}
        <div className="p-6 overflow-y-auto space-y-2.5">
          {levels.map((lvl, index) => {
            const isUnlocked = index <= highestUnlockedLevel;
            const isCleared = clearedLevels.has(index);
            const isCurrent = index === currentLevelIndex;

            return (
              <div
                key={lvl.id}
                onClick={() => {
                  if (isUnlocked) {
                    templeAudio.playTempleBell(1.0);
                    onSelectLevel(index);
                    onClose();
                  }
                }}
                className={`flex items-center justify-between p-3.5 rounded-xl border transition-all ${
                  isCurrent
                    ? 'bg-amber-950/50 border-amber-500/80 shadow-md ring-1 ring-amber-400/40'
                    : isUnlocked
                    ? 'bg-stone-950/60 border-stone-800 hover:border-amber-500/40 cursor-pointer hover:bg-stone-800/40'
                    : 'bg-stone-950/30 border-stone-900 opacity-50 cursor-not-allowed'
                }`}
              >
                <div className="flex items-center gap-3.5">
                  {/* Number Badge */}
                  <div
                    className={`w-9 h-9 rounded-lg flex items-center justify-center text-xs font-bold font-temple ${
                      isCurrent
                        ? 'bg-amber-400 text-stone-950 shadow-md'
                        : isCleared
                        ? 'bg-emerald-950 text-emerald-300 border border-emerald-500/50'
                        : isUnlocked
                        ? 'bg-stone-800 text-stone-200 border border-stone-700'
                        : 'bg-stone-900 text-stone-600 border border-stone-900'
                    }`}
                  >
                    {isCleared ? (
                      <CheckCircle2 className="w-5 h-5 text-emerald-400" />
                    ) : isUnlocked ? (
                      lvl.id
                    ) : (
                      <Lock className="w-4 h-4 text-stone-600" />
                    )}
                  </div>

                  <div>
                    <div className="flex items-baseline gap-2">
                      <span className={`text-sm font-semibold font-temple ${isCurrent ? 'text-amber-300' : 'text-stone-200'}`}>
                        {lvl.title}
                      </span>
                      <span className="text-xs text-amber-500/70 font-serif">
                        · {lvl.sanskritName}
                      </span>
                    </div>
                    <span className="text-xs text-stone-400 line-clamp-1">
                      {lvl.description}
                    </span>
                  </div>
                </div>

                <div className="shrink-0 flex items-center gap-2">
                  {isCurrent && (
                    <span className="text-[11px] font-semibold text-amber-300 bg-amber-950/80 px-2 py-0.5 rounded border border-amber-500/40">
                      Active
                    </span>
                  )}
                  {isUnlocked && !isCurrent && (
                    <Play className="w-4 h-4 text-stone-400 hover:text-amber-300" />
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};
