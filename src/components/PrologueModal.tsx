import React from 'react';
import { Sparkles, Compass } from 'lucide-react';
import { templeAudio } from '../audio/templeAudio';
import deityDarshanImg from '../assets/images/temple_deity_darshan_1793494505735.jpg';

interface PrologueModalProps {
  isOpen: boolean;
  onStartQuest: () => void;
}

export const PrologueModal: React.FC<PrologueModalProps> = ({ isOpen, onStartQuest }) => {
  if (!isOpen) return null;

  const handleStart = () => {
    templeAudio.startTempleAmbience();
    templeAudio.playTempleBell(1.0);
    onStartQuest();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-stone-950/85 backdrop-blur-md animate-fade-in">
      <div className="relative w-full max-w-2xl bg-stone-900 border border-amber-500/40 rounded-2xl shadow-2xl overflow-hidden flex flex-col max-h-[92vh]">
        {/* Divine Artwork Header */}
        <div className="relative w-full h-56 sm:h-64 bg-stone-950 shrink-0 overflow-hidden">
          <img
            src={deityDarshanImg}
            alt="Lord Vishnu Cosmic Darshan"
            referrerPolicy="no-referrer"
            className="w-full h-full object-cover filter brightness-[0.9] contrast-[1.1]"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-stone-900 via-stone-900/30 to-transparent" />

          <div className="absolute bottom-4 left-6 right-6">
            <span className="text-xs uppercase tracking-widest text-amber-300 font-temple font-semibold">
              The Divine Benediction
            </span>
            <h2 className="text-2xl sm:text-3xl font-bold text-amber-100 font-temple">
              Quest for the Amrita Kalasha
            </h2>
          </div>
        </div>

        {/* Narrative & Quest Briefing */}
        <div className="p-6 overflow-y-auto space-y-4 text-sm text-stone-300 leading-relaxed font-sans">
          <div className="bg-stone-950/60 p-4 rounded-xl border border-amber-900/50">
            <p className="italic text-amber-200/90 text-sm sm:text-base leading-relaxed">
              "O Seeker of Harmony, the cosmic balance has begun to drift. Deep within the forgotten subterranean halls of the ancient Mandapa, the sacred <strong>Amrita Kalasha</strong>—vessel of cosmic vitality and truth—rests protected behind ten ancient light seals."
            </p>
          </div>

          <p>
            The temple was carved centuries ago by master architects who tuned its sandstone chambers to the path of the sun. As morning light enters through broken ceilings, it can be deflected with sacred brass mirrors, split by quartz crystals, and filtered into pure elemental energies.
          </p>

          <p>
            To aid you on this pilgrimage, the benevolent spirit <strong>Kiran</strong>—a celestial winged fawn born of dawn's first ray—will stand by your side. Listen to his whispers, solve the sacred geometric riddles, and awaken each chamber to restore the divine vessel.
          </p>

          <div className="flex items-center gap-3 pt-2 text-xs text-amber-300/80">
            <Compass className="w-4 h-4 shrink-0 text-amber-400" />
            <span>10 Progressive Sanctum Chambers · Real 2D Depth Light Physics · Ancient Temple Audio</span>
          </div>
        </div>

        {/* Action Button */}
        <div className="p-4 bg-stone-950/80 border-t border-stone-800 flex justify-end">
          <button
            onClick={handleStart}
            className="flex items-center gap-2 px-6 py-2.5 text-sm font-semibold text-stone-950 bg-gradient-to-r from-amber-400 via-amber-300 to-amber-400 hover:brightness-110 rounded-xl shadow-lg transition-all transform hover:scale-[1.02] whitespace-nowrap"
          >
            <Sparkles className="w-4 h-4 text-stone-950" />
            <span>Accept Quest & Enter Temple</span>
          </button>
        </div>
      </div>
    </div>
  );
};
