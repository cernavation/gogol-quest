export type SectionId =
  | 'planner'
  | 'task1'
  | 'task2'
  | 'task3'
  | 'task4'
  | 'task5'
  | 'task6'
  | 'task7'
  | 'task8'
  | 'variants'
  | 'cheatsheets';

export type TaskNumber = 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8;

export type InputMode = 'ro_strict' | 'ro_en' | 'ru_translit' | 'puzzle';

export type ExerciseFilter = 'all' | 'unsolved' | 'mistakes';

export interface GuideExample {
  title: string;
  source: string;
  prompt: string;
  badAnswer?: string;
  goodAnswer: string;
  explanationRu: string;
}

export interface GuidePhrase {
  ro: string;
  ru: string;
  usage?: string;
}

export interface TaskGuideData {
  taskNumber: TaskNumber;
  title: string;
  examFormat: string;
  maxPoints: number;
  algorithm: string[];
  templates: GuidePhrase[];
  topMistakes: { mistake: string; fix: string }[];
  strictTeachersLove: string[];
  pointsDeductedFor: string[];
  cheatCode?: {
    title: string;
    summary: string;
    bullets: string[];
  };
  examples: GuideExample[];
}

/* Task 1: Synonyms */
export type ImportanceTier = 'critical' | 'important' | 'extra';
export type SynonymTopic = 'Blaga' | 'Dragoste' | 'Lectura' | 'Baza';

export interface SynonymEntry {
  id: string;
  word: string;
  synonyms: string[];
  ruMeaning: string[];
  importance: ImportanceTier;
  topic: SynonymTopic;
  sourcePage: number;
  exampleRo: string;
  exampleRu: string;
}

export interface SynonymContextQuestion {
  id: string;
  sentenceRo: string;
  targetWord: string;
  options: string[];
  correctAnswer: string;
  acceptedAnswers: string[];
  ruMeanings: string[];
  topic: SynonymTopic;
  importance: ImportanceTier;
  sourceRef: string;
  explanationRu: string;
}

export interface SynonymPair {
  id: string;
  left: string;
  right: string;
  ruHint: string;
  topic: SynonymTopic;
}

/* Task 2: Verbs a / a se / a-și */
export type VerbMechanic = 'fill' | 'puzzle' | 'form' | 'error_hardcore';

export interface VerbExercise {
  id: string;
  mechanic: VerbMechanic;
  verbGroup: string; // e.g. "a prezenta / a se prezenta / a-și prezenta"
  promptRu: string;
  sentenceRo: string; // with ___ or flawed sentence
  options?: string[];
  puzzleTokens?: string[];
  correctAnswer: string;
  acceptedAnswers: string[];
  ruMeanings: string[];
  explanationRu: string;
  examTip?: string;
  hintRu?: string;
}

/* Task 3: Character analysis */
export type CharacterMechanic = 'puzzle' | 'trait' | 'agreement' | 'four_step';

export interface HeroProfile {
  id: string;
  name: string;
  work: string;
  author: string;
  pages: string;
  origin: string;
  traits: string[];
  keyEpisode: string;
  sampleSentenceRo: string;
  sampleSentenceRu: string;
}

export interface CharacterExercise {
  id: string;
  mechanic: CharacterMechanic;
  heroName: string;
  promptRu: string;
  contextRo?: string;
  options?: string[];
  puzzleTokens?: string[];
  correctAnswer: string;
  acceptedAnswers?: string[];
  ruMeanings?: string[];
  explanationRu: string;
  hintRu?: string;
}

/* Task 4: 3 Arguments */
export type ArgumentMechanic = 'select3' | 'puzzle' | 'weak_vs_strong';

export interface ArgumentExercise {
  id: string;
  mechanic: ArgumentMechanic;
  sourceTitle: string;
  miniTextRo: string;
  thesisRo: string;
  thesisRu: string;
  // For select3: 6 options, 3 strong indices
  options?: string[];
  correctOptions?: string[];
  // For puzzle: tokens to order
  puzzleTokens?: string[];
  correctAnswer?: string;
  explanationRu: string;
}

/* Task 5: Apreciați / Criticați / Nu acceptați */
export type ReactionMechanic = 'match_reaction' | 'puzzle' | 'upgrade';

export interface ReactionExercise {
  id: string;
  mechanic: ReactionMechanic;
  situationRo: string;
  situationRu: string;
  sourceRef: string;
  weakAnswerRo?: string;
  options?: string[];
  puzzleTokens?: string[];
  correctAnswer: string;
  explanationRu: string;
}

/* Task 6: Grammar (Verb / Pronume / Adjectiv / Substantiv) strictly p.6-68 */
export type GrammarTopic = 'Adjectiv' | 'Pronume' | 'Substantiv' | 'Verb';

export interface GrammarExercise {
  id: string;
  topic: GrammarTopic;
  pageRef: string;
  promptRu: string;
  sentenceRo: string;
  options: string[];
  correctAnswer: string;
  acceptedAnswers: string[];
  ruMeanings: string[];
  explanationRu: string;
  hintRu?: string;
}

/* Task 7: Proverb in 4 sentences */
export type ProverbMechanic = 'meaning' | 'order4' | 'puzzle';
export type ProverbTheme = 'prietenie' | 'dragoste' | 'copii_parinti' | 'lectura';

export interface ProverbExercise {
  id: string;
  mechanic: ProverbMechanic;
  theme: ProverbTheme;
  pageRef: string;
  proverbRo: string;
  proverbRu: string;
  promptRu: string;
  options?: string[];
  // For order4: shuffled 4 sentences vs ordered 4 sentences
  sentences?: string[];
  orderedSentences?: string[];
  puzzleTokens?: string[];
  correctAnswer: string;
  explanationRu: string;
  hintRu?: string;
}

/* Task 8: Dialog in 6-8 replies */
export type DialogMechanic = 'cliche_match' | 'insert_reply' | 'build_8';

export interface DialogExercise {
  id: string;
  mechanic: DialogMechanic;
  actType: string;
  pageRef: string;
  situationRu: string;
  dialogContext?: string[];
  options?: string[];
  // For build_8: 8 replies in correct order
  orderedReplies?: string[];
  correctAnswer: string;
  acceptedAnswers: string[];
  ruMeanings: string[];
  explanationRu: string;
  hintRu?: string;
}

/* Mock Exam Variants (5 variants) */
export interface VariantTaskItem {
  taskNumber: TaskNumber;
  titleRo: string;
  instructionRu: string;
  maxPoints: number;
  // Interactive mode data
  interactiveType: 'smart_input' | 'choice' | 'puzzle' | 'multi_input';
  promptRo: string;
  hintRu?: string;
  subPrompts?: { label: string; answer: string; accepted: string[]; ruMeanings: string[] }[];
  options?: string[];
  puzzleTokens?: string[];
  modelAnswerRo: string;
  shortAnswerRu: string;
  detailedExplanationRu: string;
  scoringCriteriaRu: string;
}

export interface ExamVariant {
  id: string;
  number: 1 | 2 | 3 | 4 | 5;
  title: string;
  author: string;
  sourcePages: string;
  textTitleRo: string;
  textContentRo: string[];
  glossary: { ro: string; ru: string }[];
  tasks: VariantTaskItem[];
}
