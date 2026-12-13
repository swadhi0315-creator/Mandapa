export type BeamColor = 'gold' | 'crimson' | 'sapphire' | 'emerald' | 'white';

export interface Point {
  x: number;
  y: number;
}

export interface LightSource {
  id: string;
  x: number;
  y: number;
  angle: number; // in degrees
  color: BeamColor;
}

export interface Mirror {
  id: string;
  x: number;
  y: number;
  angle: number; // in degrees
  size: number;
  locked?: boolean;
  name?: string;
}

export interface Prism {
  id: string;
  x: number;
  y: number;
  angle: number; // rotation in degrees
  size: number;
}

export interface Filter {
  id: string;
  x: number;
  y: number;
  angle: number;
  color: BeamColor;
  size: number;
}

export interface Obstacle {
  id: string;
  x: number;
  y: number;
  width: number;
  height: number;
  type: 'stone_pillar' | 'carved_stela' | 'banyan_roots';
  movable?: boolean;
  isMoved?: boolean;
  name?: string;
}

export interface Bell {
  id: string;
  x: number;
  y: number;
  rung: boolean;
  name: string;
}

export interface Receptor {
  id: string;
  x: number;
  y: number;
  requiredColor: BeamColor;
  energized: boolean;
  name: string;
}

export interface BeamSegment {
  x1: number;
  y1: number;
  x2: number;
  y2: number;
  color: BeamColor;
  intensity: number;
}

export type ChamberBackdrop =
  | 'ch1_sunlit_courtyard'
  | 'ch2_ruined_pillars'
  | 'ch3_emerald_vault'
  | 'ch4_agni_shrine'
  | 'ch5_water_teertha'
  | 'ch6_bell_corridor'
  | 'ch7_banyan_canopy'
  | 'ch8_kalachakra_observatory'
  | 'ch9_shesha_cavern'
  | 'ch10_inner_garbhagriha';

export interface TempleLevel {
  id: number;
  title: string;
  sanskritName: string;
  description: string;
  lore: string;
  backgroundTheme: ChamberBackdrop;
  sources: LightSource[];
  mirrors: Mirror[];
  prisms?: Prism[];
  filters?: Filter[];
  obstacles?: Obstacle[];
  bells?: Bell[];
  receptors: Receptor[];
  hints: string[];
}

export type KiranMood = 'IDLE' | 'THINKING' | 'ALERT' | 'EXCITED' | 'CELEBRATING';
