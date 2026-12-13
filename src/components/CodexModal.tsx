import React from 'react';
import { X, Sparkles, Compass } from 'lucide-react';

interface CodexModalProps {
  isOpen: boolean;
  onClose: () => void;
}

interface CodexEntry {
  term: string;
  sanskrit: string;
  category: string;
  description: string;
  significance: string;
}

const CODEX_ENTRIES: CodexEntry[] = [
  {
    term: 'Mandapa',
    sanskrit: 'मण्डप',
    category: 'Sacred Architecture',
    description: 'A pillared outdoor hall or pavilion in Hindu temple architecture, serving as a space for devotees to gather, chant, and transition from the outer worldly realm toward the inner sanctum.',
    significance: 'Carved with intricate monolithic pillars depicting celestial guardians, nature motifs, and astronomical alignments with solstices.'
  },
  {
    term: 'Garbhagriha',
    sanskrit: 'गर्भगृह',
    category: 'Sacred Architecture',
    description: 'Literally translated as "womb-chamber," this is the innermost sanctum sanctorum of the Hindu temple where the primary deity or sacred presence resides.',
    significance: 'Built as a quiet, unadorned cubical chamber to concentrate spiritual energy (Prana) and invite profound meditation.'
  },
  {
    term: 'Amrita Kalasha',
    sanskrit: 'अमृत कलश',
    category: 'Sacred Vessel',
    description: 'A holy brass or copper pot crowned with fresh mango leaves and a coconut, symbolizing the primordial cosmic vessel that held the divine nectar of vitality and immortality during the Churning of the Ocean (Samudra Manthana).',
    significance: 'In Indian philosophy, the Kalasha embodies the physical universe: its water represents the primordial ocean, and the leaves represent boundless flourishing life.'
  },
  {
    term: 'Diya (Deepa)',
    sanskrit: 'दीप / दिया',
    category: 'Sacred Light',
    description: 'An ancient oil lamp, traditionally crafted from clay or polished brass and fueled by ghee or sesame oil with a cotton wick.',
    significance: 'The flame of the diya represents knowledge (Jnana) dispelling the darkness of ignorance (Avidya). "Tamaso Ma Jyotir Gamaya" — Lead me from darkness to light.'
  },
  {
    term: 'Sphatika (Quartz Crystal)',
    sanskrit: 'स्फटिक',
    category: 'Sacred Mineral',
    description: 'Pure, unblemished crystalline quartz celebrated since Vedic times for its crystalline clarity and cooling prana.',
    significance: 'Sphatika Shivalingas and prisms are revered in ancient Indian temples for refracting pure white light into harmonic spectrums without retaining physical heat.'
  },
  {
    term: 'Ghanta (Temple Bell)',
    sanskrit: 'घण्टा',
    category: 'Acoustic Resonance',
    description: 'A cast bronze bell rung upon entering the temple sanctuary. Forged with sacred alloy ratios of copper, zinc, and silver.',
    significance: 'The bell produces a clear, long-resonating note that stimulates left and right brain hemisphere harmony, clearing mental wandering and attuning the mind to devotion.'
  },
  {
    term: 'Tanpura',
    sanskrit: 'तानपूरा',
    category: 'Acoustic Ground',
    description: 'A long-necked plucked string instrument that provides the continuous drone foundation for Indian classical music.',
    significance: 'Its unyielding acoustic fundamental (Sa-Pa-Sa) represents the unchanging, eternal cosmic fabric (Brahman) beneath all changing melodies of existence.'
  }
];

export const CodexModal: React.FC<CodexModalProps> = ({ isOpen, onClose }) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-stone-950/85 backdrop-blur-md animate-fade-in">
      <div className="relative w-full max-w-2xl bg-stone-900 border border-amber-500/30 rounded-2xl shadow-2xl flex flex-col max-h-[90vh] overflow-hidden">
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-stone-800 bg-stone-950/60">
          <div className="flex items-center gap-2">
            <Compass className="w-5 h-5 text-amber-400" />
            <h2 className="text-lg font-bold text-amber-100 font-temple">
              Ancient Temple Codex & Cultural Symbolism
            </h2>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 text-stone-400 hover:text-white rounded-lg hover:bg-stone-800 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Entries List */}
        <div className="p-6 overflow-y-auto space-y-4">
          <p className="text-xs text-stone-300 leading-relaxed">
            The architecture and mechanisms of <em>Mandapa</em> are drawn from real historical Dravidian and Nagara stone temple engineering, Vedic optics, and Indian classical acoustic traditions.
          </p>

          <div className="space-y-3">
            {CODEX_ENTRIES.map((entry, idx) => (
              <div
                key={idx}
                className="bg-stone-950/60 p-4 rounded-xl border border-stone-800/80 hover:border-amber-500/30 transition-colors"
              >
                <div className="flex items-baseline justify-between gap-2 mb-1.5">
                  <div className="flex items-baseline gap-2">
                    <h3 className="text-sm font-bold text-amber-300 font-temple">
                      {entry.term}
                    </h3>
                    <span className="text-xs text-amber-400/70 font-serif">
                      ({entry.sanskrit})
                    </span>
                  </div>
                  <span className="text-[11px] text-stone-400">
                    {entry.category}
                  </span>
                </div>

                <p className="text-xs text-stone-300 leading-relaxed mb-2 font-sans">
                  {entry.description}
                </p>

                <div className="text-[11px] text-amber-200/80 bg-stone-900/50 px-3 py-1.5 rounded-lg border border-amber-900/30 font-sans">
                  <span className="font-semibold text-amber-300">Significance: </span>
                  {entry.significance}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Footer */}
        <div className="px-6 py-3.5 bg-stone-950/80 border-t border-stone-800 flex justify-end">
          <button
            onClick={onClose}
            className="px-5 py-2 text-xs font-semibold text-stone-950 bg-amber-400 hover:bg-amber-300 rounded-xl transition-colors"
          >
            Return to Sanctuary
          </button>
        </div>
      </div>
    </div>
  );
};
