import React from 'react';
import { Award, RotateCcw, Sparkles, BookOpen } from 'lucide-react';
import { templeAudio } from '../audio/templeAudio';
import garbhagrihaImg from '../assets/images/temple_inner_garbhagriha_1793494506011.jpg';

interface EpilogueModalProps {
  isOpen: boolean;
  onRestartQuest: () => void;
  onOpenCodex: () => void;
  onClose: () => void;
}

export const EpilogueModal: React.FC<EpilogueModalProps> = ({
  isOpen,
  onRestartQuest,
  onOpenCodex,
  onClose,
}) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-stone-950/90 backdrop-blur-md animate-fade-in">
      <div className="relative w-full max-w-2xl bg-stone-900 border border-amber-400/60 rounded-2xl shadow-2xl overflow-hidden flex flex-col max-h-[92vh]">
        {/* Divine Art Banner */}
        <div className="relative w-full h-56 bg-stone-950 shrink-0 overflow-hidden">
          <img
            src={garbhagrihaImg}
            alt="Restored Temple Garbhagriha"
            referrerPolicy="no-referrer"
            className="w-full h-full object-cover filter brightness-[0.95]"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-stone-900 via-stone-900/40 to-transparent" />

          <div className="absolute bottom-4 left-6 right-6 flex items-end justify-between">
            <div>
              <span className="text-xs uppercase tracking-widest text-emerald-400 font-temple font-semibold">
                Sanctum of Immortality Unlocked
              </span>
              <h2 className="text-2xl sm:text-3xl font-bold text-amber-200 font-temple">
                The Amrita Kalasha Restored
              </h2>
            </div>
            <div className="w-12 h-12 rounded-full bg-amber-400/20 border border-amber-400 flex items-center justify-center">
              <Award className="w-6 h-6 text-amber-300" />
            </div>
          </div>
        </div>

        {/* Narrative & Praise */}
        <div className="p-6 overflow-y-auto space-y-4 text-sm text-stone-300 leading-relaxed font-sans">
          <div className="bg-stone-950/60 p-4 rounded-xl border border-amber-900/50">
            <p className="italic text-amber-200/95 text-sm sm:text-base leading-relaxed">
              "Through patience, acute discernment, and reverence for sacred geometry, you have aligned the ten ancient chambers. The Amrita Kalasha glows once more with celestial nectar, breathing harmony and light into the ancient sanctum."
            </p>
          </div>

          <p>
            Kiran hovers beside you, his crystalline antlers shimmering with iridescent light. The guardian bows respectfully, acknowledging you with the ancient honorific of <strong>Dharmadhikari</strong>—the Custodian of Sacred Balance.
          </p>

          {/* Achievement Summary Strip */}
          <div className="grid grid-cols-3 gap-3 pt-2">
            <div className="bg-stone-950/70 p-3 rounded-xl border border-stone-800 text-center">
              <span className="text-xs text-stone-400 block mb-1">Chambers Cleared</span>
              <span className="text-xl font-bold text-amber-400 font-temple">10 / 10</span>
            </div>
            <div className="bg-stone-950/70 p-3 rounded-xl border border-stone-800 text-center">
              <span className="text-xs text-stone-400 block mb-1">Elements Attuned</span>
              <span className="text-xl font-bold text-emerald-400 font-temple">Surya · Agni · Varuna</span>
            </div>
            <div className="bg-stone-950/70 p-3 rounded-xl border border-stone-800 text-center">
              <span className="text-xs text-stone-400 block mb-1">Title Earned</span>
              <span className="text-sm font-bold text-sky-300 font-temple mt-1 block">Dharmadhikari</span>
            </div>
          </div>
        </div>

        {/* Controls */}
        <div className="p-4 bg-stone-950/80 border-t border-stone-800 flex flex-wrap items-center justify-between gap-3">
          <button
            onClick={() => {
              onOpenCodex();
            }}
            className="flex items-center gap-1.5 px-4 py-2 text-xs font-medium text-stone-300 hover:text-white bg-stone-800 hover:bg-stone-700 rounded-xl transition-colors"
          >
            <BookOpen className="w-3.5 h-3.5 text-amber-400" />
            <span>Read Temple Codex</span>
          </button>

          <div className="flex items-center gap-2">
            <button
              onClick={() => {
                templeAudio.playTempleBell(1.1);
                onRestartQuest();
              }}
              className="flex items-center gap-1.5 px-4 py-2 text-xs font-semibold text-stone-200 bg-stone-800 hover:bg-stone-700 rounded-xl transition-colors"
            >
              <RotateCcw className="w-3.5 h-3.5 text-amber-400" />
              <span>Replay from Level 1</span>
            </button>
            <button
              onClick={onClose}
              className="flex items-center gap-2 px-5 py-2 text-xs font-semibold text-stone-950 bg-gradient-to-r from-amber-400 to-amber-300 hover:brightness-110 rounded-xl transition-all shadow-md"
            >
              <Sparkles className="w-3.5 h-3.5" />
              <span>Explore Temple</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
