export type QuestionId = 'trips' | 'memory' | 'style' | 'shopping' | 'goal2027';

export interface QuestionOption {
  id: string;
  label: string;
  sublabel: string;
}

export interface QuestionItem {
  id: QuestionId;
  stepNumber: number;
  title: string;
  subtitle: string;
  options: QuestionOption[];
}

export type AnswersMap = Record<QuestionId, string>;

export type FortuneRankId =
  | 'chodaikichi'
  | 'daikichi'
  | 'chukichi'
  | 'shokichi'
  | 'kichi'
  | 'nobishiro';

export type HoloStyle = 'rainbow' | 'gold' | 'silver' | 'warm';

export type BadgeStyle = 'ribbon-rainbow' | 'fuda-vermilion' | 'fuda-indigo' | 'fuda-teal' | 'stamp-warm';

export interface FortuneRankConfig {
  id: FortuneRankId;
  label: string;
  subLabel: string;
  leadNote: string;
  holoStyle: HoloStyle;
  badgeStyle: BadgeStyle;
  confettiCount: number;
  confettiPalette: string[];
  accentHex: string;
  secondaryHex: string;
}

export type LureShapeType =
  | 'alabama'
  | 'bigbait'
  | 'crank'
  | 'downshot'
  | 'fuzzy'
  | 'jerkbait'
  | 'midstroll'
  | 'neko'
  | 'pencil'
  | 'popper'
  | 'rubberjig'
  | 'spinnerbait'
  | 'stickbait'
  | 'texas'
  | 'vibration';

export interface LureSpec {
  id: string;
  file: string;
  name: string;
  category: 'winding' | 'finesse' | 'topwater' | 'bigbait' | 'cover';
  luckTrait: string;
  blessing: string;
  bestScene: string;
  shape: LureShapeType;
  bgGradient: [string, string];
}

export interface FortuneCategoryScore {
  id: 'size' | 'numbers' | 'landing' | 'spending' | 'weather';
  label: string;
  stars: number; // 1 to 5
  comment: string;
}

export interface LuckyColorSpec {
  name: string;
  hex: string;
  accentHex?: string;
  reason: string;
}

export interface OmikujiResult {
  drawId: string;
  rank: FortuneRankConfig;
  catchTitle: string;
  overallOracle: string;
  lure: LureSpec;
  categories: FortuneCategoryScore[];
  luckyColor: LuckyColorSpec;
  luckyAction: string;
  answers: AnswersMap;
}
