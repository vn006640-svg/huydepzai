export type Language = 'vi' | 'en';

export type PageView =
  | 'home'
  | 'anatomy'
  | 'how-it-works'
  | 'types'
  | 'applications'
  | 'lab'
  | 'diy'
  | 'quiz'
  | 'glossary';

export interface NavItem {
  id: PageView;
  labelVi: string;
  labelEn: string;
  iconName: string;
  descriptionVi: string;
  descriptionEn: string;
}

export interface BatteryComponent {
  id: 'anode' | 'cathode' | 'electrolyte' | 'separator';
  nameVi: string;
  nameEn: string;
  sign: '-' | '+' | 'neutral' | 'barrier';
  colorCode: string;
  shortDescVi: string;
  shortDescEn: string;
  fullDescVi: string;
  fullDescEn: string;
  keyMaterialsVi: string[];
  keyMaterialsEn: string[];
  reactionExample: string;
  commonIssuesVi: string;
  commonIssuesEn: string;
}

export interface BatteryType {
  id: string;
  category: 'primary' | 'secondary';
  nameVi: string;
  nameEn: string;
  nominalVoltage: string;
  energyDensity: string; // Wh/kg
  cycleLife: string;
  anodeMaterial: string;
  cathodeMaterial: string;
  electrolyte: string;
  prosVi: string[];
  prosEn: string[];
  consVi: string[];
  consEn: string[];
  typicalUsesVi: string;
  typicalUsesEn: string;
  recyclabilityVi: string;
  recyclabilityEn: string;
}

export interface RealWorldApp {
  id: string;
  categoryVi: string;
  categoryEn: string;
  titleVi: string;
  titleEn: string;
  imagePath: string;
  batteryTechVi: string;
  batteryTechEn: string;
  keyMetricVi: string;
  keyMetricEn: string;
  descriptionVi: string;
  descriptionEn: string;
  challengesVi: string;
  challengesEn: string;
}

export interface QuizQuestion {
  id: number;
  questionVi: string;
  questionEn: string;
  optionsVi: string[];
  optionsEn: string[];
  correctIndex: number;
  explanationVi: string;
  explanationEn: string;
  difficulty: 'easy' | 'medium' | 'hard';
}

export interface GlossaryTerm {
  id: string;
  termVi: string;
  termEn: string;
  category: 'core' | 'electrochemistry' | 'technology' | 'metrics';
  definitionVi: string;
  definitionEn: string;
  formulaOrUnit?: string;
  relatedTermIds?: string[];
}
