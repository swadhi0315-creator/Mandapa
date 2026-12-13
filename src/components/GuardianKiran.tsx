import React, { useState } from 'react';
import { motion } from 'motion/react';
import { HelpCircle, ChevronDown, ChevronUp, Sparkles } from 'lucide-react';
import { KiranMood } from '../types/game';
import { templeAudio } from '../audio/templeAudio';
import spiritGuideImg from '../assets/images/spirit_guide_celestial_v2_1797124279283.jpg';

interface GuardianKiranProps {
  mood: KiranMood;
  currentLevelTitle: string;
  currentLevelSanskrit: string;
  hints: string[];
  activeHintIndex: number;
  onAdvanceHint: () => void;
  isSanctumCleared: boolean;
}

export const GuardianKiran: React.FC<GuardianKiranProps> = ({
  mood,
  currentLevelTitle,
  currentLevelSanskrit,
  hints,
  activeHintIndex,
  onAdvanceHint,
  isSanctumCleared,
}) => {
  const [isWhisperExpanded, setIsWhisperExpanded] = useState(true);
  const [imageFailed, setImageFailed] = useState(false);

  const getDialogueText = () => {
    if (isSanctumCleared) {
      return 'Subham! The sacred light resonates in full harmony. The way deeper into the temple is unsealed.';
    }
    if (activeHintIndex >= 0 && activeHintIndex < hints.length) {
      return hints[activeHintIndex];
    }
    switch (mood) {
      case 'EXCITED':
        return 'Look! The lotus chalice awakens—we are drawing closer to full harmony!';
      case 'THINKING':
        return 'Trace the beam path carefully. Rotate each brass mechanism until the rays meet the lotus altar.';
      case 'ALERT':
        return 'The bronze Ghanta echoes through the stone! A hidden temple gate has sunk into the floor.';
      case 'CELEBRATING':
        return 'The Amrita Kalasha shines once more! You have restored balance to the ancient sanctum.';
      case 'IDLE':
      default:
        return `Welcome to ${currentLevelTitle} (${currentLevelSanskrit}). Guide the sacred ray to awaken the lotus seal.`;
    }
  };

  const handleSpiritTap = () => {
    templeAudio.playSpiritVoice();
    if (!isWhisperExpanded) {
      setIsWhisperExpanded(true);
    } else {
      onAdvanceHint();
    }
  };

  // Expressive motion values based on spirit mood
  const spiritAnimate =
    mood === 'CELEBRATING' || isSanctumCleared
      ? { y: [0, -14, -4, -12, 0], scale: [1, 1.08, 1.04, 1.07, 1], rotate: [0, 2, -2, 0] }
      : mood === 'EXCITED' || mood === 'ALERT'
      ? { y: [0, -11, 0], scale: [1, 1.06, 1], rotate: [0, -2, 2, 0] }
      : mood === 'THINKING'
      ? { y: [0, -6, 0], rotate: [-1.5, 1.5, -1.5] }
      : { y: [0, -8, 0], rotate: [0, 0.8, 0, -0.8, 0] };

  const spiritTransition =
    mood === 'EXCITED' || mood === 'ALERT'
      ? { duration: 2.2, repeat: Infinity, ease: 'easeInOut' as const }
      : { duration: 4.2, repeat: Infinity, ease: 'easeInOut' as const };

  return (
    <div className="absolute bottom-3 left-3 sm:bottom-5 sm:left-6 z-30 flex items-end gap-3 pointer-events-none max-w-[92vw] sm:max-w-lg">
      {/* Physically Present Animated Spirit Character inside the Temple */}
      <div
        onClick={handleSpiritTap}
        title="Click Kiran for sacred guidance"
        className="relative pointer-events-auto cursor-pointer group shrink-0 w-28 h-36 sm:w-36 sm:h-48 flex items-center justify-center"
      >
        {/* Floor Contact Luminous Lotus Aura */}
        <div
          className={`absolute bottom-1 w-24 h-6 rounded-full blur-md transition-all duration-700 ${
            isSanctumCleared
              ? 'bg-emerald-400/55 scale-125'
              : mood === 'EXCITED' || mood === 'ALERT'
              ? 'bg-amber-300/65 scale-115'
              : 'bg-amber-400/35 group-hover:bg-amber-300/50'
          }`}
        />

        {/* Expressive Ripple Ring on Excitement / Alert / Celebration */}
        {(isSanctumCleared || mood === 'EXCITED' || mood === 'ALERT') && (
          <motion.div
            key={mood + String(isSanctumCleared)}
            initial={{ scale: 0.7, opacity: 0.8 }}
            animate={{ scale: 1.45, opacity: 0 }}
            transition={{ duration: 1.6, repeat: Infinity, ease: 'easeOut' }}
            className="absolute w-24 h-24 rounded-full border border-amber-300/70 pointer-events-none"
          />
        )}

        {/* Rotating Golden Sacred Mandala Halo Behind Spirit */}
        <svg
          viewBox="0 0 120 120"
          className={`absolute w-28 h-28 sm:w-36 sm:h-36 -top-1 pointer-events-none transition-opacity duration-500 ${
            isSanctumCleared ? 'opacity-85 animate-slow-spin' : 'opacity-55 animate-slow-spin'
          }`}
        >
          <circle
            cx="60"
            cy="60"
            r="50"
            fill="none"
            stroke={isSanctumCleared ? '#6ee7b7' : '#fbbf24'}
            strokeWidth="1.1"
            strokeDasharray="4 4"
          />
          <circle
            cx="60"
            cy="60"
            r="38"
            fill="none"
            stroke="#fde68a"
            strokeWidth="0.9"
            strokeDasharray="8 3"
          />
        </svg>

        {/* Floating Expressive Spirit Sprite */}
        <motion.div
          animate={spiritAnimate}
          transition={spiritTransition}
          whileHover={{ scale: 1.07 }}
          whileTap={{ scale: 0.96 }}
          className="relative w-full h-full will-change-transform"
        >
          {!imageFailed ? (
            <img
              src={spiritGuideImg}
              alt="Kiran, Celestial Temple Spirit Guide"
              referrerPolicy="no-referrer"
              onError={() => setImageFailed(true)}
              className="w-full h-full object-contain mix-blend-screen spirit-radial-mask drop-shadow-[0_0_16px_rgba(251,191,36,0.65)]"
            />
          ) : (
            <div className="w-full h-full flex items-center justify-center">
              <div className="w-16 h-16 rounded-full bg-amber-400/30 border border-amber-300 flex items-center justify-center">
                <Sparkles className="w-8 h-8 text-amber-200" />
              </div>
            </div>
          )}
        </motion.div>
      </div>

      {/* Subtle Floating Glass Whisper Bubble Next to Kiran */}
      <motion.div
        key={getDialogueText()}
        initial={{ opacity: 0.75, y: 4 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.25 }}
        className="pointer-events-auto mb-3 bg-stone-950/75 backdrop-blur-md border border-amber-400/30 rounded-2xl px-3.5 py-2.5 shadow-2xl max-w-xs sm:max-w-sm"
      >
        <div className="flex items-center justify-between gap-3">
          <div className="flex items-center gap-2 min-w-0">
            <span className="text-xs font-bold text-amber-300 font-temple truncate">
              Kiran
            </span>
            <span className="text-[11px] text-stone-400 truncate">
              {isSanctumCleared
                ? 'Harmonized'
                : activeHintIndex >= 0
                ? `Hint ${activeHintIndex + 1}/${hints.length}`
                : mood === 'EXCITED'
                ? 'Resonating'
                : 'Temple Spirit'}
            </span>
          </div>

          <div className="flex items-center gap-1 shrink-0">
            <button
              onClick={() => {
                templeAudio.playSpiritVoice();
                setIsWhisperExpanded(true);
                onAdvanceHint();
              }}
              className="flex items-center gap-1 px-2 py-0.5 text-[11px] font-medium text-amber-200 bg-amber-900/50 hover:bg-amber-800/60 border border-amber-400/30 rounded-lg transition-colors whitespace-nowrap"
              title="Ask Kiran for next hint"
            >
              <HelpCircle className="w-3 h-3" />
              <span>Hint</span>
            </button>
            <button
              onClick={() => setIsWhisperExpanded((v) => !v)}
              className="p-1 text-stone-400 hover:text-amber-200 transition-colors"
              title={isWhisperExpanded ? 'Minimize dialogue' : 'Expand dialogue'}
            >
              {isWhisperExpanded ? <ChevronDown className="w-3.5 h-3.5" /> : <ChevronUp className="w-3.5 h-3.5" />}
            </button>
          </div>
        </div>

        {isWhisperExpanded && (
          <p className="mt-1.5 text-xs text-stone-100 leading-relaxed font-sans">
            {getDialogueText()}
          </p>
        )}
      </motion.div>
    </div>
  );
};
