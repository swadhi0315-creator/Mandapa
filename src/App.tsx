/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect, useMemo, useCallback, useRef } from 'react';
import {
  Volume2,
  VolumeX,
  Music,
  Sparkles,
  RotateCcw,
  ChevronRight,
  ChevronLeft,
  BookOpen,
  Compass,
  CheckCircle2,
  Map,
} from 'lucide-react';
import { TEMPLE_LEVELS } from './data/levels';
import { traceRays } from './utils/rayTracer';
import { TempleViewport } from './components/TempleViewport';
import { GuardianKiran } from './components/GuardianKiran';
import { PrologueModal } from './components/PrologueModal';
import { EpilogueModal } from './components/EpilogueModal';
import { CodexModal } from './components/CodexModal';
import { LevelSelectDrawer } from './components/LevelSelectDrawer';
import { KiranMood, TempleLevel, Mirror, Obstacle } from './types/game';
import { templeAudio } from './audio/templeAudio';

export default function App() {
  // Navigation & Modal States
  const [isPrologueOpen, setIsPrologueOpen] = useState(false);
  const [isEpilogueOpen, setIsEpilogueOpen] = useState(false);
  const [isCodexOpen, setIsCodexOpen] = useState(false);
  const [isLevelDrawerOpen, setIsLevelDrawerOpen] = useState(false);

  // Audio States
  const [isMuted, setIsMuted] = useState(false);
  const [isMusicMuted, setIsMusicMuted] = useState(false);
  const [isSfxMuted, setIsSfxMuted] = useState(false);
  const [showAudioMenu, setShowAudioMenu] = useState(false);

  // Level & Progression States
  const [currentLevelIndex, setCurrentLevelIndex] = useState(0);
  const [highestUnlockedLevel, setHighestUnlockedLevel] = useState(0);
  const [clearedLevels, setClearedLevels] = useState<Set<number>>(new Set());

  // Dynamic Level Interactive State
  const currentLevelTemplate = TEMPLE_LEVELS[currentLevelIndex];
  const [currentMirrors, setCurrentMirrors] = useState<Mirror[]>(() =>
    currentLevelTemplate.mirrors.map((m) => ({ ...m }))
  );
  const [currentObstacles, setCurrentObstacles] = useState<Obstacle[]>(() =>
    (currentLevelTemplate.obstacles || []).map((o) => ({ ...o }))
  );

  // Guardian Spirit Kiran States
  const [kiranMood, setKiranMood] = useState<KiranMood>('IDLE');
  const [activeHintIndex, setActiveHintIndex] = useState<number>(-1);

  // Track previously energized receptors to play sound only when a new chalice awakens
  const prevEnergizedRef = useRef<Set<string>>(new Set());

  // Gently start temple ambience on first user interaction anywhere in the game
  useEffect(() => {
    const startAudioOnGesture = () => {
      if (!templeAudio.getMuted() && !templeAudio.getMusicMuted()) {
        templeAudio.startTempleAmbience();
      }
      window.removeEventListener('pointerdown', startAudioOnGesture);
    };
    window.addEventListener('pointerdown', startAudioOnGesture);
    return () => window.removeEventListener('pointerdown', startAudioOnGesture);
  }, []);

  // Load new level template whenever currentLevelIndex changes
  useEffect(() => {
    const template = TEMPLE_LEVELS[currentLevelIndex];
    setCurrentMirrors(template.mirrors.map((m) => ({ ...m })));
    setCurrentObstacles((template.obstacles || []).map((o) => ({ ...o })));
    setActiveHintIndex(-1);
    setKiranMood('IDLE');
    prevEnergizedRef.current = new Set();
  }, [currentLevelIndex]);

  // Current Level Object with live mirrors & obstacles
  const activeLevel: TempleLevel = useMemo(() => {
    return {
      ...currentLevelTemplate,
      mirrors: currentMirrors,
      obstacles: currentObstacles,
    };
  }, [currentLevelTemplate, currentMirrors, currentObstacles]);

  // Ray Tracing Calculation
  const { segments, energizedReceptors, rungBells } = useMemo(() => {
    return traceRays(
      activeLevel.sources,
      activeLevel.mirrors,
      activeLevel.prisms || [],
      activeLevel.filters || [],
      activeLevel.obstacles || [],
      activeLevel.bells || [],
      activeLevel.receptors
    );
  }, [activeLevel]);

  // Check if all receptors in the current chamber are energized
  const isSanctumCleared = useMemo(() => {
    if (activeLevel.receptors.length === 0) return false;
    return activeLevel.receptors.every((r) => energizedReceptors.has(r.id));
  }, [activeLevel.receptors, energizedReceptors]);

  // Play harmonic chime & spark Kiran excitement whenever a new chalice awakens
  useEffect(() => {
    const prev = prevEnergizedRef.current;
    let newlyEnergizedColor: string | null = null;
    energizedReceptors.forEach((id) => {
      if (!prev.has(id)) {
        const rec = activeLevel.receptors.find((r) => r.id === id);
        newlyEnergizedColor = rec?.requiredColor ?? 'gold';
      }
    });
    prevEnergizedRef.current = new Set(energizedReceptors);

    if (newlyEnergizedColor && !isSanctumCleared) {
      templeAudio.playReceptorIgnite(newlyEnergizedColor);
      setKiranMood('EXCITED');
    }
  }, [energizedReceptors, activeLevel.receptors, isSanctumCleared]);

  // Handle bell triggering sunken gate
  useEffect(() => {
    if (rungBells.size > 0) {
      setCurrentObstacles((prev) =>
        prev.map((obs) => (obs.movable ? { ...obs, isMoved: true } : obs))
      );
      templeAudio.playTempleBell(0.9);
      setKiranMood('ALERT');
    }
  }, [rungBells]);

  // Handle sanctum clear trigger
  useEffect(() => {
    if (isSanctumCleared) {
      setClearedLevels((prev) => {
        const next = new Set(prev);
        next.add(currentLevelIndex);
        return next;
      });

      setHighestUnlockedLevel((prev) => Math.max(prev, currentLevelIndex + 1));
      setKiranMood('CELEBRATING');
      templeAudio.playShankhaFanfare();

      if (currentLevelIndex === TEMPLE_LEVELS.length - 1) {
        const timer = setTimeout(() => {
          setIsEpilogueOpen(true);
        }, 1600);
        return () => clearTimeout(timer);
      }
    }
  }, [isSanctumCleared, currentLevelIndex]);

  // Mirror Rotation Handler
  const handleMirrorRotate = useCallback((mirrorId: string, newAngle: number) => {
    setCurrentMirrors((prev) =>
      prev.map((m) => (m.id === mirrorId ? { ...m, angle: newAngle } : m))
    );
    setKiranMood('THINKING');
  }, []);

  // Obstacle Move Handler
  const handleToggleObstacleMove = useCallback((obstacleId: string) => {
    setCurrentObstacles((prev) =>
      prev.map((o) => (o.id === obstacleId ? { ...o, isMoved: !o.isMoved } : o))
    );
  }, []);

  // Reset Level Mirrors
  const handleResetLevel = () => {
    templeAudio.playTempleBell(1.3);
    const template = TEMPLE_LEVELS[currentLevelIndex];
    setCurrentMirrors(template.mirrors.map((m) => ({ ...m })));
    setCurrentObstacles((template.obstacles || []).map((o) => ({ ...o })));
    setActiveHintIndex(-1);
    setKiranMood('IDLE');
    prevEnergizedRef.current = new Set();
  };

  // Level Progression Navigation
  const handleNextLevel = () => {
    if (currentLevelIndex < TEMPLE_LEVELS.length - 1) {
      templeAudio.playChamberTransition();
      setCurrentLevelIndex((prev) => prev + 1);
    } else {
      setIsEpilogueOpen(true);
    }
  };

  const handlePrevLevel = () => {
    if (currentLevelIndex > 0) {
      templeAudio.playChamberTransition();
      setCurrentLevelIndex((prev) => prev - 1);
    }
  };

  const handleAdvanceHint = () => {
    const totalHints = currentLevelTemplate.hints.length;
    setActiveHintIndex((prev) => (prev + 1) % totalHints);
  };

  const toggleMasterSound = () => {
    const muted = templeAudio.toggleMute();
    setIsMuted(muted);
    if (!muted) {
      templeAudio.startTempleAmbience();
    }
  };

  const toggleMusicOnly = () => {
    const mMuted = templeAudio.toggleMusic();
    setIsMusicMuted(mMuted);
  };

  const toggleSfxOnly = () => {
    const sMuted = templeAudio.toggleSfx();
    setIsSfxMuted(sMuted);
  };

  return (
    <div className="relative w-screen h-screen overflow-hidden bg-stone-950 text-stone-100 selection:bg-amber-500 selection:text-stone-950 font-sans">
      {/* 1. Full-Viewport 2.5D Temple World & In-World Spirit Guide */}
      <TempleViewport
        level={activeLevel}
        segments={segments}
        energizedReceptors={energizedReceptors}
        rungBells={rungBells}
        onMirrorRotate={handleMirrorRotate}
        onToggleObstacleMove={handleToggleObstacleMove}
        isSanctumCleared={isSanctumCleared}
      >
        <GuardianKiran
          mood={kiranMood}
          currentLevelTitle={activeLevel.title}
          currentLevelSanskrit={activeLevel.sanskritName}
          hints={activeLevel.hints}
          activeHintIndex={activeHintIndex}
          onAdvanceHint={handleAdvanceHint}
          isSanctumCleared={isSanctumCleared}
        />
      </TempleViewport>

      {/* 2. Minimal Floating Top-Left Chamber HUD */}
      <div className="absolute top-3.5 left-4 z-30 flex items-center gap-3 bg-stone-950/60 backdrop-blur-md border border-amber-500/25 px-3.5 py-2 rounded-xl shadow-xl max-w-[calc(100vw-2rem)] sm:max-w-xl">
        <button
          onClick={() => setIsPrologueOpen(true)}
          className="text-xs sm:text-sm font-bold text-amber-200 hover:text-amber-100 font-temple whitespace-nowrap shrink-0 flex items-center gap-1.5 transition-colors"
          title="View Divine Quest"
        >
          <Sparkles className="w-3.5 h-3.5 text-amber-400" />
          <span>Mandapa</span>
        </button>

        <span className="text-stone-600" aria-hidden="true">/</span>

        <div className="flex items-baseline gap-2 min-w-0">
          <span className="text-xs font-semibold text-amber-300 tabular-nums whitespace-nowrap shrink-0">
            Chamber {currentLevelIndex + 1} of 10
          </span>
          <span className="text-stone-600 hidden sm:inline" aria-hidden="true">·</span>
          <h1 className="text-xs sm:text-sm font-semibold text-stone-100 font-temple truncate">
            {activeLevel.title}
          </h1>
          <span className="text-[11px] text-amber-400/75 font-serif hidden md:inline whitespace-nowrap">
            ({activeLevel.sanskritName})
          </span>
        </div>

        <span className="text-stone-600 hidden sm:inline" aria-hidden="true">·</span>

        <div className="hidden sm:flex items-center gap-1.5 text-xs text-stone-300 whitespace-nowrap shrink-0">
          <span className="text-stone-400">Chalices</span>
          <span className="font-mono font-bold text-amber-300 tabular-nums">
            {energizedReceptors.size}/{activeLevel.receptors.length}
          </span>
          {isSanctumCleared && <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />}
        </div>

        <div className="flex items-center gap-0.5 ml-1 shrink-0">
          <button
            onClick={handlePrevLevel}
            disabled={currentLevelIndex === 0}
            className="p-1 text-stone-300 hover:text-amber-200 disabled:opacity-30 transition-colors"
            title="Previous Chamber"
          >
            <ChevronLeft className="w-4 h-4" />
          </button>
          <button
            onClick={handleNextLevel}
            disabled={currentLevelIndex >= highestUnlockedLevel && !isSanctumCleared}
            className={`p-1 rounded-md transition-colors ${
              isSanctumCleared
                ? 'text-amber-200 bg-amber-500/25 hover:bg-amber-500/40'
                : 'text-stone-300 hover:text-amber-200 disabled:opacity-30'
            }`}
            title="Next Chamber"
          >
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* 3. Minimal Floating Top-Right Game Actions & Audio Controls */}
      <div className="absolute top-3.5 right-4 z-30 flex items-center gap-1.5 bg-stone-950/60 backdrop-blur-md border border-amber-500/25 px-2.5 py-1.5 rounded-xl shadow-xl">
        <button
          onClick={() => setIsLevelDrawerOpen(true)}
          className="flex items-center gap-1.5 px-2.5 py-1 text-xs font-medium text-stone-200 hover:text-amber-200 hover:bg-stone-800/50 rounded-lg transition-colors whitespace-nowrap shrink-0"
          title="Chambers Map"
        >
          <Map className="w-3.5 h-3.5 text-amber-400" />
          <span className="hidden md:inline">Chambers</span>
        </button>

        <button
          onClick={() => setIsCodexOpen(true)}
          className="flex items-center gap-1.5 px-2.5 py-1 text-xs font-medium text-stone-200 hover:text-amber-200 hover:bg-stone-800/50 rounded-lg transition-colors whitespace-nowrap shrink-0"
          title="Temple Codex"
        >
          <BookOpen className="w-3.5 h-3.5 text-amber-400" />
          <span className="hidden md:inline">Codex</span>
        </button>

        <button
          onClick={() => setIsPrologueOpen(true)}
          className="flex items-center gap-1.5 px-2.5 py-1 text-xs font-medium text-stone-200 hover:text-amber-200 hover:bg-stone-800/50 rounded-lg transition-colors whitespace-nowrap shrink-0"
          title="Sacred Quest Story"
        >
          <Compass className="w-3.5 h-3.5 text-amber-400" />
          <span className="hidden lg:inline">Story</span>
        </button>

        <button
          onClick={handleResetLevel}
          className="flex items-center gap-1.5 px-2.5 py-1 text-xs font-medium text-stone-200 hover:text-amber-200 hover:bg-stone-800/50 rounded-lg transition-colors whitespace-nowrap shrink-0"
          title="Reset Chamber"
        >
          <RotateCcw className="w-3.5 h-3.5 text-stone-300" />
          <span className="hidden sm:inline">Reset</span>
        </button>

        {/* Functional Audio Menu Trigger */}
        <div className="relative">
          <button
            onClick={() => setShowAudioMenu((v) => !v)}
            title="Sound & Music Settings"
            className="flex items-center gap-1.5 px-2.5 py-1 text-xs font-medium text-amber-200 bg-amber-950/50 hover:bg-amber-900/60 border border-amber-500/30 rounded-lg transition-colors whitespace-nowrap shrink-0"
          >
            {isMuted ? (
              <>
                <VolumeX className="w-3.5 h-3.5 text-stone-400" />
                <span className="hidden sm:inline">Muted</span>
              </>
            ) : (
              <>
                <Volume2 className="w-3.5 h-3.5 text-amber-400" />
                <span className="hidden sm:inline">Audio</span>
              </>
            )}
          </button>

          {showAudioMenu && (
            <div className="absolute right-0 mt-2 w-48 bg-stone-950/95 backdrop-blur-md border border-amber-500/30 rounded-xl shadow-2xl p-2 space-y-1 z-50">
              <button
                onClick={toggleMasterSound}
                className="w-full flex items-center justify-between px-2.5 py-1.5 text-xs rounded-lg hover:bg-stone-800/70 text-stone-200 transition-colors"
              >
                <span className="flex items-center gap-2">
                  {isMuted ? <VolumeX className="w-3.5 h-3.5 text-stone-400" /> : <Volume2 className="w-3.5 h-3.5 text-amber-400" />}
                  <span>All Audio</span>
                </span>
                <span className={isMuted ? 'text-stone-500' : 'text-emerald-400 font-medium'}>
                  {isMuted ? 'Off' : 'On'}
                </span>
              </button>

              <button
                onClick={toggleMusicOnly}
                className="w-full flex items-center justify-between px-2.5 py-1.5 text-xs rounded-lg hover:bg-stone-800/70 text-stone-200 transition-colors"
              >
                <span className="flex items-center gap-2">
                  <Music className="w-3.5 h-3.5 text-amber-400" />
                  <span>Temple Music</span>
                </span>
                <span className={isMusicMuted || isMuted ? 'text-stone-500' : 'text-emerald-400 font-medium'}>
                  {isMusicMuted || isMuted ? 'Off' : 'On'}
                </span>
              </button>

              <button
                onClick={toggleSfxOnly}
                className="w-full flex items-center justify-between px-2.5 py-1.5 text-xs rounded-lg hover:bg-stone-800/70 text-stone-200 transition-colors"
              >
                <span className="flex items-center gap-2">
                  <Sparkles className="w-3.5 h-3.5 text-amber-400" />
                  <span>Sound Effects</span>
                </span>
                <span className={isSfxMuted || isMuted ? 'text-stone-500' : 'text-emerald-400 font-medium'}>
                  {isSfxMuted || isMuted ? 'Off' : 'On'}
                </span>
              </button>
            </div>
          )}
        </div>
      </div>

      {/* 4. Floating Sanctum Cleared Benediction Banner */}
      {isSanctumCleared && (
        <div className="absolute top-16 left-1/2 -translate-x-1/2 z-30 flex items-center gap-3 bg-stone-950/85 border border-amber-400/70 px-5 py-2.5 rounded-2xl shadow-2xl backdrop-blur-md">
          <Sparkles className="w-4 h-4 text-amber-300 shrink-0" />
          <div className="min-w-0">
            <span className="text-xs font-bold text-emerald-300 font-temple block">
              Sanctum Seal Awakened
            </span>
            <span className="text-[11px] text-stone-200 block truncate">
              {currentLevelIndex === TEMPLE_LEVELS.length - 1
                ? 'The Amrita Kalasha shines with eternal light!'
                : 'The stone portal opens into the next chamber.'}
            </span>
          </div>
          <button
            onClick={handleNextLevel}
            className="ml-1 px-3.5 py-1.5 text-xs font-semibold text-stone-950 bg-gradient-to-r from-amber-400 to-amber-300 hover:brightness-110 rounded-lg shadow-md transition-all whitespace-nowrap shrink-0"
          >
            {currentLevelIndex === TEMPLE_LEVELS.length - 1 ? 'Claim Vessel' : 'Next Chamber'}
          </button>
        </div>
      )}

      {/* 5. Modals & Drawers */}
      <PrologueModal
        isOpen={isPrologueOpen}
        onStartQuest={() => setIsPrologueOpen(false)}
      />

      <EpilogueModal
        isOpen={isEpilogueOpen}
        onRestartQuest={() => {
          setIsEpilogueOpen(false);
          setCurrentLevelIndex(0);
        }}
        onOpenCodex={() => {
          setIsEpilogueOpen(false);
          setIsCodexOpen(true);
        }}
        onClose={() => setIsEpilogueOpen(false)}
      />

      <CodexModal
        isOpen={isCodexOpen}
        onClose={() => setIsCodexOpen(false)}
      />

      <LevelSelectDrawer
        isOpen={isLevelDrawerOpen}
        levels={TEMPLE_LEVELS}
        currentLevelIndex={currentLevelIndex}
        highestUnlockedLevel={highestUnlockedLevel}
        clearedLevels={clearedLevels}
        onSelectLevel={(idx) => {
          templeAudio.playChamberTransition();
          setCurrentLevelIndex(idx);
        }}
        onClose={() => setIsLevelDrawerOpen(false)}
      />
    </div>
  );
}
