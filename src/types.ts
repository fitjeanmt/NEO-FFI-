export type Dimension = 'E' | 'A' | 'C' | 'N' | 'O';

export interface Question {
  id: number;
  text: string;
  dimension: Dimension;
  isReverse: boolean;
}

export interface StudentInfo {
  name: string;
  studentId: string;
}

export interface DimensionScores {
  E: number; // 外向性 (Extraversion)
  A: number; // 宜人性 (Agreeableness)
  C: number; // 尽责性 (Conscientiousness)
  N: number; // 神经质 (Neuroticism)
  O: number; // 开放性 (Openness)
}

export interface DimensionDetail {
  code: Dimension;
  name: string;
  englishName: string;
  subTraits: string[];
  description: string;
  lowTraits: {
    description: string;
    strengths: string[];
    suggestions: string[];
  };
  mediumTraits: {
    description: string;
    strengths: string[];
    suggestions: string[];
  };
  highTraits: {
    description: string;
    strengths: string[];
    suggestions: string[];
  };
}
