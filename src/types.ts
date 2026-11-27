export type FlashcardCategory =
  | 'u1-community'
  | 'u2-earth-space'
  | 'u3-homes'
  | 'u4-food'
  | 'u5-adventures';

export interface Flashcard {
  id: string;
  unit: 1 | 2 | 3 | 4 | 5;
  word: string;
  translation: string;
  translationId?: string;
  exampleId?: string;
  category: FlashcardCategory;
  example: string;
  lesson: string;
  funFact?: string;
  pronunciation?: string;
  emoji?: string;
  wordType?: 'noun' | 'adjective' | 'verb' | 'story-element' | 'past-simple' | 'phrase';
}

export interface GrammarExercise {
  id: string;
  sentence: string;
  options: string[];
  correct: string;
  rule: string;
}

export interface MatchPair {
  id: string;
  sentence: string;
  purpose: string;
  verb: string;
}

export type QuestionCategory =
  | 'listening'
  | 'vocabulary'
  | 'grammar'
  | 'reading'
  | 'writing';

export type VisualArtType =
  // Paper 1 Part 1 gapped-word picture clues
  | 'p1-mountain'
  | 'p1-pineapple'
  | 'p1-backpack'
  | 'p1-desert'
  | 'p1-volcano'
  // Paper 2 Part 1 listening picture sets (7 x 3 = 21)
  | 'p2-1-desert'
  | 'p2-1-mountain-river'
  | 'p2-1-forest-lake'
  | 'p2-2-kayaking'
  | 'p2-2-cycling'
  | 'p2-2-swimming'
  | 'p2-3-stilt-river'
  | 'p2-3-busy-street'
  | 'p2-3-next-cafe'
  | 'p2-4-noodle-soup'
  | 'p2-4-sandwich'
  | 'p2-4-fruit-salad'
  | 'p2-5-tablet-research'
  | 'p2-5-painting-bird'
  | 'p2-5-camera-photo'
  | 'p2-6-cal-2m'
  | 'p2-6-cal-5m'
  | 'p2-6-cal-8m'
  | 'p2-7-badminton'
  | 'p2-7-skateboard'
  | 'p2-7-surfboard';

export interface VisualOption {
  letter: 'A' | 'B' | 'C';
  label: string;
  visualType: VisualArtType;
}

// =============================================================================
// ASAS PAPER 1 (READING & USAGE - 34 QUESTIONS, PARTS 1-6)
// =============================================================================
export interface Paper1Question {
  id: string;
  number: number;
  part: 1 | 2 | 3 | 4 | 5 | 6;
  question: string;
  // Part 1: gapped spelling
  pattern?: string; // e.g. "m _ _ _ _ _ _ _"
  visualClue?: VisualArtType;
  // Part 2: styled notice / message
  noticeFrame?: 'note' | 'phone' | 'monitor' | 'poster' | 'board';
  noticeText?: string;
  // Shared MCQ options
  options?: string[];
  correctAnswer: string;
  explanation: string;
  hint: string;
}

// =============================================================================
// ASAS PAPER 2 (LISTENING - 17 QUESTIONS, PARTS 1-3)
// =============================================================================
export interface Paper2Question {
  id: string;
  number: number;
  part: 1 | 2 | 3;
  question: string;
  audioScript?: string;
  visualOptions?: VisualOption[];
  options?: string[];
  // Part 3 note-completion fields
  notePrefix?: string;
  noteSuffix?: string;
  acceptedAnswers?: string[];
  correctAnswer: string;
  explanation: string;
  hint: string;
}

// =============================================================================
// ASAS PAPER 3 (WRITING - 11 ITEMS, PARTS 1-4)
// =============================================================================
export interface Paper3AnagramItem {
  id: string;
  number: number;
  part: 1;
  sentenceBefore: string;
  sentenceAfter: string;
  scrambledLetters: string[];
  correctAnswer: string;
  hint: string;
  explanation: string;
}

export interface Paper3WordOrderItem {
  id: string;
  number: number;
  part: 2;
  kind: 'sentence-order';
  starter: string;
  ending: string;
  words: string[];
  correctSentence: string;
  hint: string;
  explanation: string;
}

export interface Paper3LineOrderItem {
  id: string;
  number: number;
  part: 2;
  kind: 'line-order';
  instruction: string;
  fixedOpener: string;
  fixedCloser: string;
  scrambledLines: string[];
  correctLineOrder: string[];
  hint: string;
  explanation: string;
}

export interface Paper3PunctuationItem {
  id: string;
  number: number;
  part: 3;
  kind: 'punctuation';
  instruction: string;
  checklist: string[];
  brokenMessage: string;
  correctMessage: string;
  expectedSnippets: string[];
  hint: string;
  explanation: string;
}

export interface Paper3ClozeBoxItem {
  id: string;
  number: number;
  part: 3;
  kind: 'cloze-box';
  instruction: string;
  title: string;
  wordBank: string[]; // 6 words total: 1 used in example, 4 answers, 1 distractor
  usedExampleWord: string;
  segments: string[]; // 5 text chunks around 4 gaps (with Example already shown)
  correctWords: [string, string, string, string];
  hint: string;
  explanation: string;
}

export interface Paper3GuidedTurn {
  id: string;
  prompt: string;
  starter: string;
  endingPunctuation: '.' | '!' | '?';
  hint: string;
  sampleAnswer: string;
  suggestedWords: string[];
}

export interface Paper3GuidedDialogueItem {
  id: string;
  number: number;
  part: 4;
  kind: 'guided-dialogue';
  instruction: string;
  introLines: { speaker: 'interviewer' | 'student'; text: string }[];
  exampleTurn: { prompt: string; answer: string };
  turns: Paper3GuidedTurn[];
  closingLine: string;
}

// Legacy SATQuestion kept compatible if referenced anywhere
export interface SATQuestion {
  id: number;
  number: number;
  category: QuestionCategory;
  part: 1 | 2 | 3 | 4 | 5;
  section?: '1' | '2A' | '2B' | '3A' | '3B' | '4A' | '4B' | '5';
  inputType?: 'mcq' | 'letter' | 'text' | 'essay';
  points: number;
  question: string;
  promptSubtext?: string;
  options?: string[];
  visualOptions?: { letter: string; label: string; visualType: string }[];
  correctAnswer: string | boolean;
  explanation: string;
  hint: string;
  matchLetter?: string;
  adjective?: string;
  baseVerb?: string;
}

export interface StudentProgress {
  vocabReviewed: string[];
  grammarAccuracy: { [key: string]: number };
  paper1Score?: number | null;
  paper2Score?: number | null;
  paper3Score?: number | null;
  mockExamScore: number | null;
  mockExamCompleted: boolean;
  gamesPlayed: string[];
  unlockedBadges: string[];
  projectSaved?: boolean;
}

export interface ClassroomScores {
  teamA: number;
  teamB: number;
}

export interface AdventureProjectData {
  title: string;
  topicPrompt: string;
  setting: string;
  characters: string;
  dilemma: string;
  storyText: string;
}

export type DreamHomeProjectData = AdventureProjectData | {
  [key: string]: unknown;
};

export type ShuttleProjectData = DreamHomeProjectData;

// =============================================================================
// SPELLING BEE CONTEST TYPES (UNITS 1–5 FINAL SEMESTER)
// =============================================================================
export type SpellingTopic =
  | 'Unit 1: Community'
  | 'Unit 2: Earth & Space'
  | 'Unit 3: Homes'
  | 'Unit 4: Food'
  | 'Unit 5: Adventures'
  | 'Custom';

export type SpellingDifficulty = 'Easy' | 'Medium' | 'Hard' | 'Championship';

export interface SpellingWord {
  id: string;
  word: string;
  topic: SpellingTopic;
  sentence: string;
  translation: string;
  definition: string;
  syllables: string;
  difficulty: SpellingDifficulty;
  phoneticHint?: string;
  isFromOfficialList?: boolean;
}

export interface AuditionCandidate {
  id: string;
  name: string;
  classroom: string;
  score: number;
  totalTested: number;
  status: 'pending' | 'qualified' | 'eliminated';
  notes?: string;
  wordsHistory?: {
    word: string;
    isCorrect: boolean;
    timestamp: number;
  }[];
}

export interface Finalist {
  id: string;
  name: string;
  classroom: string;
  score: number;
  strikes: number;
  isEliminated: boolean;
  stageRank?: number;
  wordsHistory: {
    word: string;
    isCorrect: boolean;
  }[];
}
