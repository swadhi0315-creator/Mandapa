import { TempleLevel } from '../types/game';

export const TEMPLE_LEVELS: TempleLevel[] = [
  {
    id: 1,
    title: 'The Outer Threshold',
    sanskritName: 'Maha-Dwara',
    description: 'Awaken the first seal using the ancient polished brass mirror.',
    lore: 'At the outer entrance of the sunlit courtyard, sacred morning light streams past the waterfalls. The lotus chalice awaits its first golden ray.',
    backgroundTheme: 'ch1_sunlit_courtyard',
    sources: [
      { id: 'src_1', x: 140, y: 170, angle: 0, color: 'gold' }
    ],
    mirrors: [
      { id: 'm_1', x: 520, y: 170, angle: 120, size: 84, name: 'Surya Darpana' }
    ],
    receptors: [
      { id: 'rec_1', x: 520, y: 440, requiredColor: 'gold', energized: false, name: 'Golden Surya Lotus' }
    ],
    hints: [
      'The morning sunbeam travels straight from the carved eastern pedestal.',
      'Drag the brass mirror mechanism or use the fine-tune controls to rotate it.',
      'Align the mirror to 45° so the solar ray bounces straight downward into the Golden Lotus.'
    ]
  },
  {
    id: 2,
    title: 'Hall of Thousand Pillars',
    sanskritName: 'Sahasra Mandapa',
    description: 'Guide the celestial light around the colossal fallen stone column.',
    lore: 'Weathered Dravidian pillars stand sentinel along the mossy courtyard. Deflect the sunbeam through the lower corridor to bypass the monolithic block.',
    backgroundTheme: 'ch2_ruined_pillars',
    sources: [
      { id: 'src_1', x: 110, y: 150, angle: 0, color: 'gold' }
    ],
    obstacles: [
      { id: 'obs_1', x: 520, y: 260, width: 90, height: 250, type: 'stone_pillar', name: 'Monolithic Pillar' }
    ],
    mirrors: [
      { id: 'm_1', x: 320, y: 150, angle: 90, size: 78, name: 'West Brass Mirror' },
      { id: 'm_2', x: 320, y: 450, angle: 0, size: 78, name: 'South Brass Mirror' },
      { id: 'm_3', x: 740, y: 450, angle: 90, size: 78, name: 'East Brass Mirror' }
    ],
    receptors: [
      { id: 'rec_1', x: 740, y: 160, requiredColor: 'gold', energized: false, name: 'Mandapa Lotus Altar' }
    ],
    hints: [
      'The monolithic stone pillar in the center absorbs any direct light.',
      'Turn Mirror 1 to 45° to send the beam downward beneath the column.',
      'Set Mirror 2 to 45° (eastward) and Mirror 3 to 135° (upward) to reach the altar.'
    ]
  },
  {
    id: 3,
    title: 'The Crystal Vault',
    sanskritName: 'Sphatika Garbha',
    description: 'Use the sacred quartz crystal to split the celestial ray into twin paths.',
    lore: 'Inside the vaulted chamber, a pure Sphatika crystal hovers above glowing emerald floor fissures, refracting white light into Agni Crimson and Varuna Sapphire.',
    backgroundTheme: 'ch3_emerald_vault',
    sources: [
      { id: 'src_1', x: 110, y: 280, angle: 0, color: 'white' }
    ],
    prisms: [
      { id: 'prism_1', x: 380, y: 280, angle: 0, size: 54 }
    ],
    mirrors: [
      { id: 'm_1', x: 540, y: 120, angle: 75, size: 78, name: 'Northern Mirror' },
      { id: 'm_2', x: 540, y: 440, angle: 105, size: 78, name: 'Southern Mirror' }
    ],
    receptors: [
      { id: 'rec_1', x: 780, y: 360, requiredColor: 'crimson', energized: false, name: 'Agni (Fire) Chalice' },
      { id: 'rec_2', x: 780, y: 200, requiredColor: 'sapphire', energized: false, name: 'Varuna (Water) Chalice' }
    ],
    hints: [
      'The Sphatika crystal splits pure white light into upper Crimson and lower Sapphire rays at 45° diagonals.',
      'Notice the two chalices sit across from each other on the far right.',
      'Set both the Northern and Southern mirrors flat at 0° (horizontal) so the angled beams cross cleanly into each chalice!'
    ]
  },
  {
    id: 4,
    title: 'Sanctum of the Sacred Flame',
    sanskritName: 'Agni Nilaya',
    description: 'Filter the solar beam through the ancient Ruby Lens to awaken the Flame Brazier.',
    lore: 'The holy flame altar only resonates with the deep crimson frequency of Agni. Channel the sunlight down through the suspended ruby gimbal.',
    backgroundTheme: 'ch4_agni_shrine',
    sources: [
      { id: 'src_1', x: 100, y: 140, angle: 0, color: 'gold' }
    ],
    filters: [
      { id: 'filt_1', x: 480, y: 440, angle: 0, color: 'crimson', size: 50 }
    ],
    obstacles: [
      { id: 'obs_1', x: 480, y: 150, width: 80, height: 180, type: 'carved_stela', name: 'Carved Yantra Wall' }
    ],
    mirrors: [
      { id: 'm_1', x: 260, y: 140, angle: 90, size: 78, name: 'Upper Drop Mirror' },
      { id: 'm_2', x: 260, y: 440, angle: 0, size: 78, name: 'Lower Channel Mirror' },
      { id: 'm_3', x: 680, y: 440, angle: 90, size: 78, name: 'Ascent Mirror' },
      { id: 'm_4', x: 680, y: 140, angle: 0, size: 78, name: 'Sanctum Deflector' }
    ],
    receptors: [
      { id: 'rec_1', x: 860, y: 140, requiredColor: 'crimson', energized: false, name: 'Sacred Agni Brazier' }
    ],
    hints: [
      'The carved Yantra Wall blocks the upper path; send the beam down first.',
      'Turn Mirror 1 (45°) and Mirror 2 (45°) to pass straight through the Ruby Lens along the bottom.',
      'Reflect the crimson ray upward at Mirror 3 (135°) and right at Mirror 4 (45°) into the Agni Brazier.'
    ]
  },
  {
    id: 5,
    title: 'Chamber of Celestial Rivers',
    sanskritName: 'Varuna Teertha',
    description: 'Weave Flame and Water rays around the central temple pier.',
    lore: 'Beneath the ancient waterfalls, twin subterranean channels carry contrasting energies. Guide both colored beams past the central stone pier.',
    backgroundTheme: 'ch5_water_teertha',
    sources: [
      { id: 'src_1', x: 100, y: 280, angle: 0, color: 'white' }
    ],
    prisms: [
      { id: 'prism_1', x: 300, y: 280, angle: 0, size: 54 }
    ],
    obstacles: [
      { id: 'obs_1', x: 480, y: 280, width: 80, height: 140, type: 'stone_pillar', name: 'Sanctum Central Pier' }
    ],
    mirrors: [
      { id: 'm_1', x: 480, y: 100, angle: 60, size: 76, name: 'North Crest Mirror' },
      { id: 'm_2', x: 680, y: 300, angle: 45, size: 76, name: 'East Lower Mirror' },
      { id: 'm_3', x: 480, y: 460, angle: 120, size: 76, name: 'South Crest Mirror' },
      { id: 'm_4', x: 680, y: 260, angle: 45, size: 76, name: 'East Upper Mirror' }
    ],
    receptors: [
      { id: 'rec_1', x: 820, y: 160, requiredColor: 'crimson', energized: false, name: 'North Agni Pedestal' },
      { id: 'rec_2', x: 820, y: 400, requiredColor: 'sapphire', energized: false, name: 'South Varuna Pedestal' }
    ],
    hints: [
      'The crystal splits the white ray upward (Crimson) and downward (Sapphire) at 45° angles.',
      'When a 45° diagonal ray hits a flat horizontal mirror (0°), it bounces cleanly at the opposite 45°!',
      'Set all four brass mirrors to 0° so the two rays weave in a crossing X-pattern past the pier!'
    ]
  },
  {
    id: 6,
    title: 'The Whispering Bronze Bells',
    sanskritName: 'Ghanta Dhvani',
    description: 'Strike the ancient bronze bell with light to resonate and lower the sunken gate.',
    lore: 'The heavy bronze bell of Sage Agastya commands the stone temple gates. First illuminate the bell, then redirect the beam through the opened passage.',
    backgroundTheme: 'ch6_bell_corridor',
    sources: [
      { id: 'src_1', x: 100, y: 200, angle: 0, color: 'gold' }
    ],
    bells: [
      { id: 'bell_1', x: 440, y: 120, rung: false, name: 'Bronze Bell of Agastya' }
    ],
    obstacles: [
      { id: 'obs_1', x: 620, y: 180, width: 70, height: 150, type: 'stone_pillar', name: 'Sanctum Upper Pier' },
      { id: 'obs_2', x: 620, y: 420, width: 70, height: 170, type: 'carved_stela', movable: true, isMoved: false, name: 'Sunken Stone Gate' }
    ],
    mirrors: [
      { id: 'm_1', x: 260, y: 200, angle: 90, size: 78, name: 'Gateway Switch Mirror' },
      { id: 'm_2', x: 260, y: 450, angle: 0, size: 78, name: 'Lower Corridor Mirror' },
      { id: 'm_3', x: 800, y: 450, angle: 90, size: 78, name: 'Sanctum Rise Mirror' },
      { id: 'm_4', x: 440, y: 200, angle: 45, size: 78, name: 'Bell Deflector' }
    ],
    receptors: [
      { id: 'rec_1', x: 800, y: 200, requiredColor: 'gold', energized: false, name: 'Inner Sanctuary Seal' }
    ],
    hints: [
      'The heavy stone gate blocks the bottom right passage until the bronze bell rings.',
      'First, set Mirror 1 flat (0°) so light reaches Mirror 4, and turn Mirror 4 to 135° to strike the Ghanta bell above!',
      'Once the gate sinks into the stone floor, turn Mirror 1 (45°), Mirror 2 (45°), and Mirror 3 (135°) to reach the seal.'
    ]
  },
  {
    id: 7,
    title: 'The Banyan Canopy',
    sanskritName: 'Vata Vriksha',
    description: 'Navigate an ancient tangle of sacred roots and weathered sandstone columns.',
    lore: 'A five-hundred-year-old banyan tree has woven its roots through the ruined arches. Guide the golden beam in a crisp zigzag around the ancient timber and stone.',
    backgroundTheme: 'ch7_banyan_canopy',
    sources: [
      { id: 'src_1', x: 100, y: 120, angle: 0, color: 'gold' }
    ],
    obstacles: [
      { id: 'obs_1', x: 380, y: 190, width: 80, height: 180, type: 'banyan_roots', name: 'Banyan Root Cluster' },
      { id: 'obs_2', x: 640, y: 380, width: 90, height: 180, type: 'stone_pillar', name: 'Overgrown Column' }
    ],
    mirrors: [
      { id: 'm_1', x: 240, y: 120, angle: 90, size: 76, name: 'Canopy Mirror 1' },
      { id: 'm_2', x: 240, y: 460, angle: 0, size: 76, name: 'Canopy Mirror 2' },
      { id: 'm_3', x: 500, y: 460, angle: 90, size: 76, name: 'Canopy Mirror 3' },
      { id: 'm_4', x: 500, y: 120, angle: 0, size: 76, name: 'Canopy Mirror 4' },
      { id: 'm_5', x: 800, y: 120, angle: 90, size: 76, name: 'Canopy Mirror 5' }
    ],
    receptors: [
      { id: 'rec_1', x: 800, y: 460, requiredColor: 'gold', energized: false, name: 'Vata Lotus Altar' }
    ],
    hints: [
      'The banyan roots block the upper corridor while the overgrown column guards the lower right.',
      'Weave the beam in an S-curve: Down at M1 (45°), Right at M2 (45°), Up at M3 (135°).',
      'Finish by turning M4 to 45° (East) and M5 to 45° (Down) into the Vata Lotus Altar.'
    ]
  },
  {
    id: 8,
    title: 'The Wheel of Destiny',
    sanskritName: 'Kala Chakra',
    description: 'Attune twin Agni and Soma frequencies across the cosmic chakra vault.',
    lore: 'The Wheel of Time balances fiery transformation with the emerald vitality of Soma. Split the ray and pass each stream through its matching celestial gem.',
    backgroundTheme: 'ch8_kalachakra_observatory',
    sources: [
      { id: 'src_1', x: 100, y: 280, angle: 0, color: 'white' }
    ],
    prisms: [
      { id: 'prism_1', x: 300, y: 280, angle: 0, size: 54 }
    ],
    filters: [
      { id: 'filt_1', x: 390, y: 190, angle: 0, color: 'crimson', size: 46 },
      { id: 'filt_2', x: 390, y: 370, angle: 0, color: 'emerald', size: 46 }
    ],
    obstacles: [
      { id: 'obs_1', x: 640, y: 120, width: 70, height: 110, type: 'carved_stela', name: 'North Time Stela' },
      { id: 'obs_2', x: 640, y: 440, width: 70, height: 110, type: 'carved_stela', name: 'South Time Stela' }
    ],
    mirrors: [
      { id: 'm_1', x: 480, y: 100, angle: 45, size: 76, name: 'Agni Crest Mirror' },
      { id: 'm_2', x: 480, y: 460, angle: 135, size: 76, name: 'Soma Crest Mirror' },
      { id: 'm_3', x: 760, y: 380, angle: 90, size: 76, name: 'Agni Convergence' },
      { id: 'm_4', x: 760, y: 180, angle: 90, size: 76, name: 'Soma Convergence' }
    ],
    receptors: [
      { id: 'rec_1', x: 880, y: 260, requiredColor: 'crimson', energized: false, name: 'Solar Agni Chakra' },
      { id: 'rec_2', x: 880, y: 300, requiredColor: 'emerald', energized: false, name: 'Earth Soma Chakra' }
    ],
    hints: [
      'Notice the Emerald and Ruby lenses sit directly along the prism split diagonals!',
      'Set M1 and M2 horizontal (0°) so the rays weave past the North and South stelae toward the far mirrors.',
      'Set M3 and M4 horizontal (0°) to reflect the crossing beams smoothly into their matching chakras!'
    ]
  },
  {
    id: 9,
    title: "The Serpent's Coil",
    sanskritName: 'Shesha Mandira',
    description: 'Master a coiled labyrinth of mirrors and sapphire filtration.',
    lore: 'Lord Shesha, the cosmic serpent of eternity, coils gently between twin carved stelae. Thread the golden ray through the central sapphire lens to awaken his seal.',
    backgroundTheme: 'ch9_shesha_cavern',
    sources: [
      { id: 'src_1', x: 100, y: 120, angle: 0, color: 'gold' }
    ],
    filters: [
      { id: 'filt_1', x: 500, y: 280, angle: 0, color: 'sapphire', size: 48 }
    ],
    obstacles: [
      { id: 'obs_1', x: 350, y: 280, width: 80, height: 220, type: 'carved_stela', name: 'Naga Carved Stela' },
      { id: 'obs_2', x: 660, y: 280, width: 80, height: 220, type: 'carved_stela', name: 'Garuda Carved Stela' }
    ],
    mirrors: [
      { id: 'm_1', x: 200, y: 120, angle: 90, size: 76, name: 'Coil Mirror 1' },
      { id: 'm_2', x: 200, y: 440, angle: 0, size: 76, name: 'Coil Mirror 2' },
      { id: 'm_3', x: 500, y: 440, angle: 0, size: 76, name: 'Coil Mirror 3' },
      { id: 'm_4', x: 500, y: 120, angle: 90, size: 76, name: 'Coil Mirror 4' },
      { id: 'm_5', x: 820, y: 120, angle: 90, size: 76, name: 'Coil Mirror 5' }
    ],
    receptors: [
      { id: 'rec_1', x: 820, y: 400, requiredColor: 'sapphire', energized: false, name: 'Shesha Sapphire Lotus' }
    ],
    hints: [
      'Route the beam down the left corridor (M1: 45°, M2: 45°) beneath the Naga Stela.',
      'At M3 (135°), send the golden light straight upward through the Sapphire Lens!',
      'At the top center M4 (45°), bounce the sapphire ray eastward to M5 (45°) and down into the lotus.'
    ]
  },
  {
    id: 10,
    title: 'The Garbhagriha of the Golden Kalasha',
    sanskritName: 'Amrita Garbhagriha',
    description: 'The Final Sanctum: Converge all sacred rays upon the Amrita Kalasha!',
    lore: 'The innermost womb-chamber of the temple. Celestial light pours straight down from the starry dome. Divide and focus both crimson and sapphire elements onto the lotus throne!',
    backgroundTheme: 'ch10_inner_garbhagriha',
    sources: [
      { id: 'src_1', x: 500, y: 50, angle: 90, color: 'white' }
    ],
    prisms: [
      { id: 'prism_1', x: 500, y: 150, angle: 0, size: 58 }
    ],
    filters: [
      { id: 'filt_1', x: 400, y: 250, angle: 0, color: 'crimson', size: 48 },
      { id: 'filt_2', x: 600, y: 250, angle: 0, color: 'sapphire', size: 48 }
    ],
    mirrors: [
      { id: 'm_1', x: 280, y: 370, angle: 45, size: 78, name: 'West Zenith Mirror' },
      { id: 'm_2', x: 720, y: 370, angle: 135, size: 78, name: 'East Zenith Mirror' },
      { id: 'm_3', x: 380, y: 470, angle: 90, size: 78, name: 'Southwest Throne Mirror' },
      { id: 'm_4', x: 620, y: 470, angle: 90, size: 78, name: 'Southeast Throne Mirror' }
    ],
    receptors: [
      { id: 'rec_1', x: 440, y: 410, requiredColor: 'crimson', energized: false, name: 'West Agni Seal' },
      { id: 'rec_2', x: 560, y: 410, requiredColor: 'sapphire', energized: false, name: 'East Varuna Seal' }
    ],
    hints: [
      'The dome ray splits symmetrically downward through the Crimson and Sapphire lenses.',
      'Set both outer Zenith mirrors (M1 and M2) vertically to 90° so the beams reflect inward downward.',
      'Set both lower Throne mirrors (M3 and M4) flat to 0° so the twin rays ascend straight onto the Amrita Kalasha seals!'
    ]
  }
];
