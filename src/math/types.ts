export type DifficultyTier = 'base' | 'medium' | 'profi' | 'expert';

export type TopicId = 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10;

export type SvgGraphicKind =
  | 'venn-symdiff'
  | 'venn-inter'
  | 'venn-union'
  | 'venn-diff-ab'
  | 'log2-graph';

export interface GuideSection {
  pages: string;
  summary: string;
  keyFormulas: { title: string; latex: string; note?: string }[];
  traps: string[];
  workedExample: {
    prompt: string;
    stepsMode: string[];
    inlineMode: string[];
  };
}

export interface MathTopicMeta {
  id: TopicId;
  shortTitle: string;
  title: string;
  pages: string;
  examWeight: number; // 1..10 importance for session
  baseMinutes: number; // estimated study minutes to master topic
  accentColor: string;
  prerequisites: TopicId[];
  guide: GuideSection;
}

export interface CardOption {
  id: string;
  label: string; // mixed text + $...$ KaTeX
  svgKind?: SvgGraphicKind;
}

export interface MathCardProblem {
  id: string;
  topicId: TopicId;
  mode: 'card';
  difficulty: DifficultyTier;
  estimatedMinutes: number;
  title: string;
  prompt: string;
  svgKind?: SvgGraphicKind;
  options: CardOption[];
  correctOptionId: string;
  explanation: string;
}

export type AnswerSlotTemplate =
  | {
      kind: 'set';
      prefix: string; // e.g. "S = " or "A ∩ B = "
      slots: { placeholder: string; expected: string[] }[];
      orderInsensitive: true;
    }
  | {
      kind: 'interval';
      prefix: string; // e.g. "S = "
      leftBracket: '(' | '[';
      rightBracket: ')' | ']';
      leftExpected: string[];
      rightExpected: string[];
      leftPlaceholder?: string;
      rightPlaceholder?: string;
    }
  | {
      kind: 'single';
      prefix: string;
      expected: string[];
      placeholder?: string;
    };

export interface MathHardcoreProblem {
  id: string;
  topicId: TopicId;
  mode: 'hardcore';
  difficulty: DifficultyTier;
  estimatedMinutes: number;
  title: string;
  prompt: string;
  answerTemplate: AnswerSlotTemplate;
  solutionSummary: string;
}

export interface TutorStep {
  title: string;
  hint: string;
  stepsStyle: string; // "1) ... 2) ..."
  inlineStyle: string; // "... ⇔ ... ⇒ ..."
  whyExplanation: string; // opens on `?` button
}

export interface MathNotebookProblem {
  id: string;
  topicId: TopicId;
  mode: 'notebook';
  difficulty: DifficultyTier;
  estimatedMinutes: number;
  title: string;
  prompt: string;
  steps: TutorStep[];
  finalAnswer: string;
}

export type MathProblem = MathCardProblem | MathHardcoreProblem | MathNotebookProblem;
