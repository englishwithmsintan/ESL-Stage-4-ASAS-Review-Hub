import React, { useState, useEffect } from 'react';
import { ClassroomScores } from '../types';
import { sound } from './SoundManager';
import { humanVoice } from '../utils/humanVoice';
import confetti from 'canvas-confetti';
import {
  Gamepad2,
  RotateCw,
  CheckCircle2,
  XCircle,
  Volume2,
  RotateCcw,
  Zap,
  Timer,
  Flame,
  Eye,
  EyeOff,
  Compass,
  ShieldAlert,
  Dice5,
  SearchCheck,
  Sparkles,
  Play,
  Square
} from 'lucide-react';
import { motion } from 'motion/react';

interface ClassroomGamesProps {
  isTeacherMode: boolean;
  onGamePlayed: (gameKey: string) => void;
  teamScores: ClassroomScores;
  setTeamScores: React.Dispatch<React.SetStateAction<ClassroomScores>>;
  genAlphaMode: boolean;
}

type GameModeKey =
  | 'buzzer-duel'
  | 'freeze-action'
  | 'four-corners'
  | 'dilemma-council'
  | 'story-remix'
  | 'bluff-buster'
  | 'wheel';

// =============================================================================
// 1. BUZZER SHOWDOWN DATA (HEAD-TO-HEAD SPEED & COMPETITIVE UNIT 5 DUELS)
// =============================================================================
interface BuzzerQuestion {
  category: string;
  q: string;
  options: string[];
  correct: string;
  explanation: string;
}

const BUZZER_QUESTIONS: BuzzerQuestion[] = [
  {
    category: 'Unit 1 · Verb Patterns',
    q: 'Choose the right form: "My classmates enjoy _____ pictures at Art Club."',
    options: ['painting', 'to paint', 'painted'],
    correct: 'painting',
    explanation: 'Unit 1.2: "enjoy, love, finish, practise" are followed by verb-ing!'
  },
  {
    category: 'Unit 2 · Superlatives',
    q: 'Complete the space fact: "Jupiter is the _____ planet in our solar system."',
    options: ['most enormous', 'more enormous', 'enormousest'],
    correct: 'most enormous',
    explanation: 'Unit 2.2: Long adjectives (enormous, poisonous) use "the most ...".'
  },
  {
    category: 'Unit 3 · Modals of Deduction',
    q: 'You are 0% sure it is real! Pick the right modal: "That wooden hut _____ be a royal palace!"',
    options: ["can't", "mustn't", 'might'],
    correct: "can't",
    explanation: 'Unit 3.3: Use "can\'t" when something is impossible based on clues!'
  },
  {
    category: 'Unit 4 · Quantifiers',
    q: 'Pick the right quantifier: "Add just _____ sweet sugar to the cacao paste."',
    options: ['a little', 'a few', 'many'],
    correct: 'a little',
    explanation: 'Unit 4.2: Sugar is uncountable, so small amounts use "a little"!'
  },
  {
    category: 'Unit 4 · Present Passive',
    q: 'Complete the chocolate step: "First, cacao pods _____ from the trees with machetes."',
    options: ['are cut', 'is cut', 'cutting'],
    correct: 'are cut',
    explanation: 'Unit 4.2 Present Passive: plural subject (pods) + are + Verb 3 (cut)!'
  },
  {
    category: 'Unit 5 · Imperatives',
    q: 'Pick the CORRECT negative imperative for a library sign:',
    options: ["Don't eat near the books.", 'Not eat near the books.', "Didn't eat near the books."],
    correct: "Don't eat near the books.",
    explanation: 'Unit 5.2: Negative commands always use "Don\'t + Base Verb 1"!'
  },
  {
    category: 'Unit 5 · Spelling Trap',
    q: 'Which Past Simple spelling pair is 100% CORRECT?',
    options: ['carried & dropped', 'carryed & droped', 'caried & dropped'],
    correct: 'carried & dropped',
    explanation: 'Unit 5.3: carry → carried (y→ied); drop → dropped (double p)!'
  },
  {
    category: 'Unit 5 · The Seekers',
    q: 'What is the Past Simple of CHOOSE & GIVE?',
    options: ['chose & gave', 'choosed & gived', 'chosen & given'],
    correct: 'chose & gave',
    explanation: 'Unit 5.5: Kehan CHOSE two loyal friends and the Guardians GAVE them magic swords.'
  },
  {
    category: 'Unit 5 · Dialogue Marks',
    q: 'Which dialogue sentence has PERFECT speech marks?',
    options: [
      "'Let me out!' cried a voice.",
      "'Let me out! cried a voice.'",
      "Let me out! 'cried a voice.'"
    ],
    correct: "'Let me out!' cried a voice.",
    explanation: 'Speech marks wrap ONLY the exact spoken words, with ! kept inside.'
  },
  {
    category: 'Unit 1 · Frequency Adverbs',
    q: 'Pick the right word order: "Our school librarian _____ late."',
    options: ['is hardly ever', 'hardly ever is', 'hardly is ever'],
    correct: 'is hardly ever',
    explanation: 'Unit 1.3: Frequency adverbs go AFTER "to be" (is/am/are)!'
  }
];

// =============================================================================
// 2. HERO FREEZE & ACT (MOVEMENT / TPR + CHARADES)
// =============================================================================
interface BossMoveCard {
  command: string;
  isValidImperative: boolean;
  movementHint: string;
  fix: string;
}

const BOSS_MOVE_CARDS: BossMoveCard[] = [
  {
    command: 'Hold your torch and tiptoe silently past the bush!',
    isValidImperative: true,
    movementHint: 'VALID IMPERATIVE! Everyone tiptoe quietly holding an imaginary torch!',
    fix: 'Starts directly with Base Verb 1 ("Hold... and tiptoe...")!'
  },
  {
    command: 'Not run near the swimming pool!',
    isValidImperative: false,
    movementHint: 'GRAMMAR TRAP! FREEZE LIKE A STATUE! Do NOT move!',
    fix: 'Mistake: "Not run" is broken! Fix it to: "Don\'t run near the swimming pool!"'
  },
  {
    command: 'Swing from jungle branches like a rainforest monkey!',
    isValidImperative: true,
    movementHint: 'VALID IMPERATIVE! Swing your arms in place like a jungle monkey!',
    fix: 'Starts with Base Verb 1 ("Swing...")!'
  },
  {
    command: 'Rub out the invisible guidelines in the air!',
    isValidImperative: true,
    movementHint: 'VALID IMPERATIVE! Grab an imaginary eraser and wipe the air!',
    fix: 'Lesson 5.2 phrasal verb imperative: "Rub out..."!'
  },
  {
    command: 'Talking loudly in the school library!',
    isValidImperative: false,
    movementHint: 'GRAMMAR TRAP! FREEZE! Never start an imperative with "-ing"!',
    fix: 'Mistake: "Talking loudly" is wrong (WB p. 59). Fix it to: "Talk quietly!"'
  },
  {
    command: 'Stare at the strange silver car in surprise!',
    isValidImperative: true,
    movementHint: 'VALID IMPERATIVE! Freeze wide-eyed and stare in amazement!',
    fix: 'Action verb imperative from Lesson 5.4: "Stare..."!'
  },
  {
    command: "Don't pressed too hard with your giant pencil!",
    isValidImperative: false,
    movementHint: 'GRAMMAR TRAP! FREEZE! Never use "-ed" after "Don\'t"!',
    fix: 'Mistake: "Don\'t pressed" -> Fix it to: "Don\'t press too hard!"'
  },
  {
    command: 'Leap over the deep ravine with your magic sword!',
    isValidImperative: true,
    movementHint: 'VALID IMPERATIVE! Do a big superhero jump across the ravine!',
    fix: 'Action verb imperative from Lesson 5.5: "Leap..."!'
  }
];

interface CharadeActionCard {
  present: string;
  past: string;
  clue: string;
  lesson: string;
}

const CHARADE_CARDS: CharadeActionCard[] = [
  {
    present: 'orbit',
    past: 'orbited',
    clue: 'Spin slowly while walking in a wide circle around a classmate pretending to be the Sun! (Unit 2)',
    lesson: 'Unit 2.2'
  },
  {
    present: 'plant / sprinkle',
    past: 'planted / sprinkled',
    clue: 'Wet cotton wool and gently sprinkle tiny cress seeds on top! (Unit 4)',
    lesson: 'Unit 4.3'
  },
  {
    present: 'hide',
    past: 'hid',
    clue: 'Spot danger in the forest and crouch down behind a bush without making a sound! (Unit 5)',
    lesson: 'Unit 5.3'
  },
  {
    present: 'screech',
    past: 'screeched',
    clue: 'Flap your wings like a green rainforest parrot and mime a loud high cry! (Unit 5)',
    lesson: 'Unit 5.4'
  },
  {
    present: 'leap',
    past: 'leapt',
    clue: 'Sprint to the edge of a deep ravine and jump high into the air with a magic sword! (Unit 5)',
    lesson: 'Unit 5.5'
  },
  {
    present: 'rub out',
    past: 'rubbed out',
    clue: 'Sketch stick-person guidelines in the air, then erase them carefully! (Unit 5)',
    lesson: 'Unit 5.2'
  },
  {
    present: 'sweep / repair',
    past: 'swept / repaired',
    clue: 'Act like a helpful school caretaker fixing a squeaky door and sweeping the hall! (Unit 1)',
    lesson: 'Unit 1.1'
  },
  {
    present: 'roast / stir',
    past: 'roasted / stirred',
    clue: 'Roast cacao beans and stir a giant bubbling river of melted chocolate! (Unit 4)',
    lesson: 'Unit 4.2 / 4.5'
  }
];

// =============================================================================
// 3. FOUR CORNERS SPRINT (WHOLE-CLASS MOVEMENT + CRITICAL THINKING)
// =============================================================================
interface CornerChallenge {
  type: string;
  question: string;
  corners: { letter: 'A' | 'B' | 'C' | 'D'; label: string }[];
  correct: 'A' | 'B' | 'C' | 'D';
  why: string;
}

const FOUR_CORNER_CHALLENGES: CornerChallenge[] = [
  {
    type: 'Unit 1 · Verb Patterns Sprint',
    question: 'Sprint to the ONLY sentence that uses "-ing" or "to + Verb 1" 100% CORRECTLY!',
    corners: [
      { letter: 'A', label: 'Nadia enjoys to bake coconut rice.' },
      { letter: 'B', label: 'Tariq is learning cooking soup.' },
      { letter: 'C', label: 'Don hopes to play soccer this term.' },
      { letter: 'D', label: 'Sara finished to read her comic.' }
    ],
    correct: 'C',
    why: '"hope / learn / want + to + Verb 1" → hopes to play! (enjoy & finish take -ing!)'
  },
  {
    type: 'Unit 2 & 3 · Grammar Sprint',
    question: 'Run to the ONLY sentence that has ZERO grammar mistakes!',
    corners: [
      { letter: 'A', label: 'Solar panels are for save energy.' },
      { letter: 'B', label: 'That wooden hut mustn\'t be a royal castle!' },
      { letter: 'C', label: 'The Sahara Desert is drier than the Amazon.' },
      { letter: 'D', label: 'Mercury is the most small planet.' }
    ],
    correct: 'C',
    why: '"drier than" is right! A should be "to save", B "can\'t be", D "the smallest".'
  },
  {
    type: 'Unit 4 · Food & Passive Sprint',
    question: 'Which corner is the ONLY correct Present Passive or Quantifier sentence?',
    corners: [
      { letter: 'A', label: 'Add a few sugar to the hot milk.' },
      { letter: 'B', label: 'Cacao beans are roasted in hot ovens.' },
      { letter: 'C', label: 'Have we got some mushrooms?' },
      { letter: 'D', label: 'There is a little cacao pods left.' }
    ],
    correct: 'B',
    why: 'Plural "beans + are roasted" is perfect! Use "a little sugar", "any mushrooms", "a few pods".'
  },
  {
    type: 'Unit 5 · Punctuation Sprint',
    question: 'Sprint to the ONLY dialogue sentence with PERFECT speech marks!',
    corners: [
      { letter: 'A', label: "'Look! What is that?' whispered Maya." },
      { letter: 'B', label: "'Look! What is that? whispered Maya.'" },
      { letter: 'C', label: "Look! What is that? 'whispered Maya.'" },
      { letter: 'D', label: "'Look!' What is that? Whispered Maya." }
    ],
    correct: 'A',
    why: 'Speech marks surround only the spoken sentence with ? inside, followed by lowercase "whispered".'
  },
  {
    type: 'Unit 3 · Eco-Home Deduction',
    question: 'You see thick stone walls, a round green door, and pantries full of comfort food. Where are you?',
    corners: [
      { letter: 'A', label: 'a noisy city skyscraper' },
      { letter: 'B', label: 'Bilbo Baggins\' cosy hobbit-hole' },
      { letter: 'C', label: 'a nomad\'s tent in Mongolia (yurt)' },
      { letter: 'D', label: 'Ching Shih\'s pirate ship' }
    ],
    correct: 'B',
    why: 'Unit 3.5 (The Hobbit): A round green door and comfortable wooden tunnel describe a hobbit-hole!'
  },
  {
    type: 'Unit 5 · Regular vs Irregular Sprint',
    question: 'Run to the ONLY verb group where ALL verbs are IRREGULAR Past Simple!',
    corners: [
      { letter: 'A', label: 'carried, dropped, tried' },
      { letter: 'B', label: 'captured, lifted, jumped' },
      { letter: 'C', label: 'chose, gave, leapt' },
      { letter: 'D', label: 'baked, climbed, stayed' }
    ],
    correct: 'C',
    why: 'choose → chose, give → gave, leap → leapt are ALL irregular verbs from The Seekers!'
  }
];

// =============================================================================
// 4. DILEMMA SURVIVAL COUNCIL (CRITICAL & CREATIVE DEBATE)
// =============================================================================
interface DilemmaCase {
  title: string;
  source: string;
  scenario: string;
  constraint: string;
  bonusTarget: string;
}

const DILEMMA_CASES: DilemmaCase[] = [
  {
    title: 'Design a Zero-Waste Eco-Classroom!',
    source: 'Unit 3.2 · Eco-Homes & Infinitives of Purpose',
    scenario:
      'Your school wants to reduce electricity waste and single-use plastic this semester. You can install 2 new eco-features in every Grade 4 room!',
    constraint: 'Pitch your top 2 features using "to + Verb 1" (e.g. "to save electricity", "to collect rainwater").',
    bonusTarget: 'Include 1 Unit 1 community helper (caretaker / cook / librarian)!'
  },
  {
    title: 'The Chocolate River Dilemma!',
    source: 'Unit 4.5 · Charlie and the Chocolate Factory',
    scenario:
      'Greedy Augustus Gloop is leaning dangerously over Willy Wonka\'s frothy chocolate waterfall! What rules should keep visitors safe?',
    constraint: 'Compare greedy vs generous behaviour and give 2 clear Imperatives ("Don\'t lean...", "Stay...").',
    bonusTarget: 'Use 2 food adjectives (juicy, crunchy, frothy, tremendous)!'
  },
  {
    title: 'Three Beasts at the Deep Ravine',
    source: 'Unit 5.5 · The Seekers',
    scenario:
      'Three huge beasts block the valley behind Kehan, Bariel, and Horaf, and a deep ravine lies right in front! You only have your magic swords and loyalty.',
    constraint: 'Invent a brand-new ending for Part 2 of The Seekers using Past Simple verbs!',
    bonusTarget: 'Must show LOYALTY + use irregular past verbs (ran, leapt, lifted, fell)!'
  },
  {
    title: 'Midnight Black Bear Encounter',
    source: 'Unit 5.3 · Tom & Jack\'s Camp',
    scenario:
      'A hungry black bear is sniffing right outside your tent looking for leftover hamburgers, and someone accidentally dropped the torch in the grass!',
    constraint: 'Give 3 strict Imperative safety rules ("Don\'t...", "Stay...", "Hide...") to keep the camp safe!',
    bonusTarget: 'No "-ing" or "-ed" mistakes in your 3 imperatives!'
  },
  {
    title: 'Survival on a Frozen Dwarf Planet!',
    source: 'Unit 2.5 · Earth & Beyond',
    scenario:
      'Your space probe just landed near icy Pluto far beyond Neptune! Compare conditions here with sunny Earth to design an astronaut shelter.',
    constraint: 'Use 1 Comparative ("colder than") and 1 Superlative ("the farthest / most freezing")!',
    bonusTarget: 'Use 1 Modal of possibility ("must / might / can\'t")!'
  }
];

// =============================================================================
// 5. CHAOS STORY REMIX (CREATIVE STORYTELLING + DICE / SLOT ENGINE, LB P. 85)
// =============================================================================
const REMIX_TIMES = [
  'Two weeks ago',
  'Last summer',
  'One dark evening',
  'On a sunny morning',
  'Last weekend',
  'Long ago'
];

const REMIX_PLACES = [
  'deep in the Amazon jungle',
  'half way up a mountain',
  'on top of a skyscraper',
  'by a campsite near a huge lake',
  'on a pirate ship at sea',
  'at the edge of a deep ravine'
];

const REMIX_HEROES = [
  'an intelligent young scientist',
  'a brave & loyal superhero with a cape',
  'an athletic detective',
  'twin siblings with a glowing torch',
  'an honest astronaut',
  'a clever football team'
];

const REMIX_DILEMMAS = [
  'found an empty car with no tyres!',
  'heard a strange voice crying "Help!"',
  'got caught in a huge storm!',
  'spotted three fierce beasts on the path!',
  'accidentally dropped their map in a river!',
  'met a cheeky black bear by a rubbish bin!'
];

const REMIX_VERB_POOL = [
  'carried',
  'dropped',
  'chose',
  'leapt',
  'hid',
  'sniffed',
  'pushed',
  'stared',
  'screeched',
  'built',
  'found',
  'whispered'
];

// =============================================================================
// 6. LIE & RULE BUSTER (2 TRUTHS & 1 BLUFF - CRITICAL THINKING)
// =============================================================================
interface BluffRound {
  topic: string;
  statements: [string, string, string];
  bluffIndex: 0 | 1 | 2;
  fixExplanation: string;
}

const BLUFF_ROUNDS: BluffRound[] = [
  {
    topic: 'Unit 1 · Adverbs of Frequency & Verb Patterns',
    statements: [
      '1. Our school cook usually prepares healthy lunches.',
      '2. Sara and Nadia both enjoy painting landscapes.',
      '3. Don is learning playing soccer at his new school.'
    ],
    bluffIndex: 2,
    fixExplanation:
      'BLUFF #3! "learn" takes "to + Verb 1" → "Don is learning TO PLAY soccer"!'
  },
  {
    topic: 'Unit 2 & 3 · Planets, Homes & Modals',
    statements: [
      '1. Jupiter is the largest planet in our solar system.',
      '2. A tiny wooden treehouse mustn\'t be an apartment skyscraper.',
      '3. Eco-houses use solar panels on the roof to make electricity.'
    ],
    bluffIndex: 1,
    fixExplanation:
      'BLUFF #2! Use "can\'t" (NOT "mustn\'t") for 0% impossible deduction → "can\'t be a skyscraper"!'
  },
  {
    topic: 'Unit 4 · Some / Any, Quantifiers & Passive',
    statements: [
      '1. We have got a little cacao pods—only three on the tree!',
      '2. Cacao pods are cut from the tree and the beans are roasted.',
      '3. Have we got any fresh papayas or mushrooms for breakfast?'
    ],
    bluffIndex: 0,
    fixExplanation:
      'BLUFF #1! "pods" are countable plural, so use "a few cacao pods" (NOT "a little")!'
  },
  {
    topic: 'Unit 5 · Past Simple Negatives & Irregulars',
    statements: [
      '1. Tom and Jack didn\'t move behind the bush.',
      '2. Will and Finn didn\'t slept in their den because it rained.',
      '3. Kehan chose Bariel and Horaf, and the Guardians gave them swords.'
    ],
    bluffIndex: 1,
    fixExplanation:
      'BLUFF #2! After "didn\'t", ALWAYS use Verb 1 → "didn\'t sleep" (NOT "didn\'t slept")!'
  },
  {
    topic: 'Unit 5 · Imperatives & Spelling Rules',
    statements: [
      '1. Talk quietly when other students are reading books.',
      '2. Tom carried his backpack and dropped his torch.',
      '3. Not eating food or drinks in the school library!'
    ],
    bluffIndex: 2,
    fixExplanation:
      'BLUFF #3! Negative imperatives use "Don\'t + Verb 1" → "Don\'t eat food or drinks!"'
  },
  {
    topic: 'Paper 3 · Punctuation & Connectives',
    statements: [
      '1. Arctic berries only grow after the winter snow melts.',
      '2. Did you stay home i can lend you my science notes.',
      '3. "Where is your backpack?" asked the caretaker.'
    ],
    bluffIndex: 1,
    fixExplanation:
      'BLUFF #2! Missing question mark and capital pronoun "I" → "...home? I can lend..."!'
  }
];

// =============================================================================
// 7. UNIT 5 GRAMMAR CHALLENGE WHEEL (8 TOPICS · 24 QUESTIONS)
// =============================================================================
interface GrammarWheelPrompt {
  q: string;
  options: string[];
  correct: string;
  ans: string;
  rule: string;
}

interface GrammarWheelSegment {
  label: string;
  shortLabel: string;
  color: string;
  textColor: string;
  prompts: GrammarWheelPrompt[];
}

const WHEEL_SEGMENTS: GrammarWheelSegment[] = [
  {
    label: 'Unit 1 · -ing vs to + V1',
    shortLabel: 'U1 Patterns',
    color: '#78c222',
    textColor: '#560e51',
    prompts: [
      {
        q: 'Complete the sentence: "Sara and Maya love _____ cartoons together."',
        options: ['drawing', 'to draw', 'draw'],
        correct: 'drawing',
        ans: 'drawing (enjoy / love / like + -ing)',
        rule: 'Unit 1.2: "enjoy, love, like, finish, practise" are followed by -ing.'
      },
      {
        q: 'Complete the sentence: "Don is learning _____ baseball at school."',
        options: ['to play', 'playing', 'played'],
        correct: 'to play',
        ans: 'to play (learn / want / hope + to + V1)',
        rule: 'Unit 1.2: Verbs like "learn, hope, want" take "to + Verb 1".'
      },
      {
        q: 'Fix the frequency adverb position: "Always our nurse smiles."',
        options: ['Our nurse always smiles.', 'Our nurse smiles always.', 'Always is our nurse smiling.'],
        correct: 'Our nurse always smiles.',
        ans: 'Our nurse always smiles.',
        rule: 'Unit 1.3: Frequency adverbs sit BEFORE the main verb!'
      }
    ]
  },
  {
    label: 'Unit 2 · Comparatives & Superlatives',
    shortLabel: 'U2 Compare',
    color: '#fdf2fe',
    textColor: '#560e51',
    prompts: [
      {
        q: 'Complete the space fact: "Jupiter is the _____ planet in the solar system."',
        options: ['most enormous', 'more enormous', 'enormousest'],
        correct: 'most enormous',
        ans: 'most enormous',
        rule: 'Unit 2.2: Long adjectives (3+ syllables) form superlatives with "the most ...".'
      },
      {
        q: 'Complete the weather comparison: "A desert is much _____ than a jungle."',
        options: ['drier', 'more dry', 'driest'],
        correct: 'drier',
        ans: 'drier (consonant + y → -ier)',
        rule: 'Unit 2.1: Short comparative adjectives ending in consonant+y use "-ier + than".'
      },
      {
        q: 'Pick the right verb: "Earth takes twelve months _____ the Sun."',
        options: ['to orbit', 'orbiting', 'orbits'],
        correct: 'to orbit',
        ans: 'to orbit',
        rule: 'Unit 2.2: Use "takes [time] + to + Verb 1"!'
      }
    ]
  },
  {
    label: 'Unit 3 · Modals & Purpose',
    shortLabel: 'U3 Modals',
    color: '#facc15',
    textColor: '#560e51',
    prompts: [
      {
        q: 'Complete the eco-home purpose: "We use solar panels _____ electricity."',
        options: ['to make', 'for make', 'making'],
        correct: 'to make',
        ans: 'to make (Infinitive of Purpose)',
        rule: 'Unit 3.2: Answer "Why?" with "to + Verb 1"!'
      },
      {
        q: 'Which modal means 0% impossible: "That tiny tent _____ be a castle!"',
        options: ["can't", "mustn't", 'could'],
        correct: "can't",
        ans: "can't (impossible deduction)",
        rule: 'Unit 3.3: Opposite of "must be" is "can\'t be" (never "mustn\'t be")!'
      },
      {
        q: 'Which modal means 95–100% sure: "It has solar panels—it _____ be an eco-house!"',
        options: ['must', "can't", 'was'],
        correct: 'must',
        ans: 'must (strong evidence)',
        rule: 'Unit 3.3: Use "must" when clues make you sure it is true!'
      }
    ]
  },
  {
    label: 'Unit 4 · Food & Quantifiers',
    shortLabel: 'U4 Food',
    color: '#e0f2fe',
    textColor: '#560e51',
    prompts: [
      {
        q: 'Choose the right word: "Have we got _____ juicy oranges?"',
        options: ['any', 'some', 'a little'],
        correct: 'any',
        ans: 'any (questions & negatives)',
        rule: 'Unit 4.1: General questions take "any".'
      },
      {
        q: 'Choose the right quantifier: "There are only _____ cacao pods left."',
        options: ['a few', 'a little', 'much'],
        correct: 'a few',
        ans: 'a few (countable plural)',
        rule: 'Unit 4.2: Use "a few" for countable plural nouns (pods, beans).'
      },
      {
        q: 'Choose Present Passive: "First, cacao beans _____ in the warm sun."',
        options: ['are dried', 'is dried', 'drying'],
        correct: 'are dried',
        ans: 'are dried (plural Present Passive)',
        rule: 'Unit 4.2: Plural subject (beans) + are + Verb 3 (dried).'
      }
    ]
  },
  {
    label: 'Unit 4 & 5 · Connectives',
    shortLabel: 'Connectives',
    color: '#78c222',
    textColor: '#560e51',
    prompts: [
      {
        q: 'Complete Paper 3 Q10 style: "Arctic flowers only open _____ snow melts."',
        options: ['after', 'because', 'so'],
        correct: 'after',
        ans: 'after (time sequence)',
        rule: 'Unit 4.3 / Paper 3 Q10: Use "after" for what happens next in time.'
      },
      {
        q: 'Complete the reason: "I rode my bike _____ I wanted to go faster."',
        options: ['because', 'so', 'where'],
        correct: 'because',
        ans: 'because (explains WHY)',
        rule: 'Paper 1 Q18 & Paper 3: "because" gives the reason!'
      },
      {
        q: 'Complete the place clause: "Polar bears hunt on the ice _____ seals swim."',
        options: ['where', 'after', 'and'],
        correct: 'where',
        ans: 'where (refers to a place)',
        rule: '"where" connects back to a location ("on the ice").'
      }
    ]
  },
  {
    label: 'Unit 5 · Imperatives & Traps',
    shortLabel: 'Imperatives',
    color: '#fdf2fe',
    textColor: '#560e51',
    prompts: [
      {
        q: 'Fix the library sign: "Not eat food or drinks here!"',
        options: ["Don't eat food or drinks here!", "Didn't eat here!", 'Not eating here!'],
        correct: "Don't eat food or drinks here!",
        ans: "Don't eat food or drinks here!",
        rule: 'Unit 5.2: Negative imperatives ALWAYS use "Don\'t + Verb 1"!'
      },
      {
        q: 'Write the Past Simple of CARRY & DROP:',
        options: ['carried / dropped', 'carryed / droped', 'caried / dropt'],
        correct: 'carried / dropped',
        ans: 'carried / dropped',
        rule: 'Unit 5.3: y→ied (carried), short vowel + single consonant → double p (dropped).'
      },
      {
        q: 'Fix the broken past sentence: "They didn\'t slept in a tent."',
        options: ["They didn't sleep in a tent.", "They wasn't sleep.", "They not slept."],
        correct: "They didn't sleep in a tent.",
        ans: "They didn't sleep in a tent.",
        rule: 'Unit 5.3: Always return to Verb 1 after "didn\'t"!'
      }
    ]
  },
  {
    label: 'Unit 5 · Irregulars & Seekers',
    shortLabel: 'Past Verbs',
    color: '#facc15',
    textColor: '#560e51',
    prompts: [
      {
        q: 'Past Simple of CHOOSE & GIVE: "Kehan _____ friends; Guardians _____ swords."',
        options: ['chose / gave', 'choosed / gived', 'chosen / given'],
        correct: 'chose / gave',
        ans: 'chose / gave',
        rule: 'Unit 5.5: choose → chose, give → gave.'
      },
      {
        q: 'Past Simple of LEAP & FALL: "Beasts _____ and the heroes _____ down!"',
        options: ['leapt / fell', 'leaped / felled', 'leapt / fallen'],
        correct: 'leapt / fell',
        ans: 'leapt / fell',
        rule: 'Unit 5.5: leap → leapt, fall → fell.'
      },
      {
        q: 'Pick the right be-verb: "Kehan, Bariel, and Horaf _____ afraid!"',
        options: ["weren't", "wasn't", "didn't"],
        correct: "weren't",
        ans: "weren't (plural + adjective)",
        rule: 'Plural subject + adjective ("afraid") takes "were / weren\'t".'
      }
    ]
  },
  {
    label: 'Paper 3 · Punctuation & Time',
    shortLabel: 'Punctuation',
    color: '#e0f2fe',
    textColor: '#560e51',
    prompts: [
      {
        q: 'Fix Paper 3 Q9 style: "Did you stay home i can help you. We ll build it."',
        options: ["home? I can ... We'll", "home. i can ... Well", "home! I can ... We ll"],
        correct: "home? I can ... We'll",
        ans: "home? I can ... We'll",
        rule: 'Always check all 3 Paper 3 targets: question mark (?), capital letter (I), and apostrophe (\')!'
      },
      {
        q: 'Where do speech marks go? "Help cried a voice."',
        options: ["'Help!' cried a voice.", "'Help! cried a voice.'", "Help! 'cried a voice.'"],
        correct: "'Help!' cried a voice.",
        ans: "'Help!' cried a voice.",
        rule: 'Unit 5.4: Wrap ONLY the spoken words inside speech marks!'
      },
      {
        q: 'Pick the past time word: "My family visited the forest two months _____."',
        options: ['ago', 'last', 'since'],
        correct: 'ago',
        ans: 'ago (two months ago)',
        rule: '"ago" sits at the end of a time duration.'
      }
    ]
  }
];

export default function ClassroomGames({
  isTeacherMode,
  onGamePlayed,
  teamScores,
  setTeamScores,
  genAlphaMode
}: ClassroomGamesProps) {
  const [activeGame, setActiveGame] = useState<GameModeKey>('buzzer-duel');
  const [activeTeam, setActiveTeam] = useState<'A' | 'B'>('A');

  // --- GAME 1: BUZZER SHOWDOWN ---
  const [buzzerIdx, setBuzzerIdx] = useState<number>(0);
  const [duelPhase, setDuelPhase] = useState<'ready' | 'racing' | 'buzzed' | 'steal' | 'result'>('ready');
  const [duelCountdown, setDuelCountdown] = useState<number>(10);
  const [buzzedTeam, setBuzzedTeam] = useState<'A' | 'B' | null>(null);
  const [streaks, setStreaks] = useState<{ A: number; B: number }>({ A: 0, B: 0 });
  const [duelOutcome, setDuelOutcome] = useState<string | null>(null);

  // --- GAME 2: HERO FREEZE & ACT (MOVEMENT / TPR + CHARADES) ---
  const [movementSubMode, setMovementSubMode] = useState<'boss-says' | 'charades'>('boss-says');
  const [bossMoveIdx, setBossMoveIdx] = useState<number>(0);
  const [bossRevealed, setBossRevealed] = useState<boolean>(false);
  const [charadeIdx, setCharadeIdx] = useState<number>(0);
  const [hideCharadeCard, setHideCharadeCard] = useState<boolean>(true);
  const [charadeSeconds, setCharadeSeconds] = useState<number>(20);
  const [charadeRunning, setCharadeRunning] = useState<boolean>(false);

  // --- GAME 3: FOUR CORNERS SPRINT ---
  const [cornerIdx, setCornerIdx] = useState<number>(0);
  const [cornerSeconds, setCornerSeconds] = useState<number>(12);
  const [cornerRunning, setCornerRunning] = useState<boolean>(false);
  const [cornerRevealed, setCornerRevealed] = useState<boolean>(false);

  // --- GAME 4: DILEMMA SURVIVAL COUNCIL ---
  const [dilemmaIdx, setDilemmaIdx] = useState<number>(0);
  const [huddleSeconds, setHuddleSeconds] = useState<number>(45);
  const [huddleRunning, setHuddleRunning] = useState<boolean>(false);
  const [councilChecks, setCouncilChecks] = useState<{ plan: boolean; vocab: boolean; grammar: boolean }>({
    plan: false,
    vocab: false,
    grammar: false
  });

  // --- GAME 5: CHAOS STORY REMIX ---
  const [remixRoll, setRemixRoll] = useState({
    time: REMIX_TIMES[0],
    place: REMIX_PLACES[0],
    hero: REMIX_HEROES[0],
    dilemma: REMIX_DILEMMAS[0],
    verbs: ['carried', 'hid', 'whispered']
  });
  const [isRollingRemix, setIsRollingRemix] = useState<boolean>(false);
  const [remixSeconds, setRemixSeconds] = useState<number>(60);
  const [remixRunning, setRemixRunning] = useState<boolean>(false);
  const [storyChecks, setStoryChecks] = useState<{
    setting: boolean;
    hero: boolean;
    verbs: boolean;
    speech: boolean;
  }>({ setting: false, hero: false, verbs: false, speech: false });

  // --- GAME 6: LIE & RULE BUSTER ---
  const [bluffIdx, setBluffIdx] = useState<number>(0);
  const [bluffPicked, setBluffPicked] = useState<number | null>(null);

  // --- GAME 7: GRAMMAR CHALLENGE WHEEL ---
  const [wheelRotation, setWheelRotation] = useState<number>(0);
  const [isSpinning, setIsSpinning] = useState<boolean>(false);
  const [wheelResult, setWheelResult] = useState<{
    segment: GrammarWheelSegment;
    prompt: GrammarWheelPrompt;
  } | null>(null);
  const [wheelPickedOption, setWheelPickedOption] = useState<string | null>(null);
  const [showWheelAnswer, setShowWheelAnswer] = useState<boolean>(false);

  const awardToTeam = (team: 'A' | 'B', pts: number) => {
    setTeamScores(prev => ({
      teamA: team === 'A' ? Math.max(0, prev.teamA + pts) : prev.teamA,
      teamB: team === 'B' ? Math.max(0, prev.teamB + pts) : prev.teamB
    }));
  };

  const awardPoint = (pts: number = 1) => {
    awardToTeam(activeTeam, pts);
  };

  // --- LIVE COUNTDOWN EFFECTS ---
  // 1. Buzzer Showdown 10s Race Timer
  useEffect(() => {
    if (activeGame !== 'buzzer-duel' || duelPhase !== 'racing') return;
    const timer = setInterval(() => {
      setDuelCountdown(prev => {
        if (prev <= 1) {
          sound.playBuzzer();
          setDuelPhase('result');
          setDuelOutcome("Time's up! Nobody buzzed in!");
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
    return () => clearInterval(timer);
  }, [activeGame, duelPhase]);

  // Keyboard buzzers: A = Team A, L = Team B during Buzzer Showdown
  useEffect(() => {
    if (activeGame !== 'buzzer-duel' || duelPhase !== 'racing') return;
    const onKey = (e: KeyboardEvent) => {
      if (e.target instanceof HTMLInputElement || e.target instanceof HTMLTextAreaElement) return;
      const key = e.key.toLowerCase();
      if (key === 'a') {
        setBuzzedTeam('A');
        setDuelPhase('buzzed');
        sound.playBell();
      } else if (key === 'l') {
        setBuzzedTeam('B');
        setDuelPhase('buzzed');
        sound.playBell();
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [activeGame, duelPhase]);

  // 2. Charades 20s Timer
  useEffect(() => {
    if (activeGame !== 'freeze-action' || !charadeRunning) return;
    const timer = setInterval(() => {
      setCharadeSeconds(prev => {
        if (prev <= 1) {
          setCharadeRunning(false);
          sound.playBuzzer();
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
    return () => clearInterval(timer);
  }, [activeGame, charadeRunning]);

  // 3. Four Corners 12s Move Timer
  useEffect(() => {
    if (activeGame !== 'four-corners' || !cornerRunning) return;
    const timer = setInterval(() => {
      setCornerSeconds(prev => {
        if (prev <= 1) {
          setCornerRunning(false);
          sound.playBell();
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
    return () => clearInterval(timer);
  }, [activeGame, cornerRunning]);

  // 4. Dilemma Council 45s Huddle Timer
  useEffect(() => {
    if (activeGame !== 'dilemma-council' || !huddleRunning) return;
    const timer = setInterval(() => {
      setHuddleSeconds(prev => {
        if (prev <= 1) {
          setHuddleRunning(false);
          sound.playBell();
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
    return () => clearInterval(timer);
  }, [activeGame, huddleRunning]);

  // 5. Chaos Story Remix 60s Sprint Timer
  useEffect(() => {
    if (activeGame !== 'story-remix' || !remixRunning) return;
    const timer = setInterval(() => {
      setRemixSeconds(prev => {
        if (prev <= 1) {
          setRemixRunning(false);
          sound.playBell();
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
    return () => clearInterval(timer);
  }, [activeGame, remixRunning]);

  // --- BUZZER HANDLERS ---
  const startDuelRound = () => {
    setDuelCountdown(10);
    setBuzzedTeam(null);
    setDuelOutcome(null);
    setDuelPhase('racing');
    sound.playClick();
  };

  const handleBuzzIn = (team: 'A' | 'B') => {
    if (duelPhase !== 'racing') return;
    setBuzzedTeam(team);
    setDuelPhase('buzzed');
    sound.playBell();
  };

  const handleDuelAnswer = (chosen: string) => {
    if (!buzzedTeam) return;
    const q = BUZZER_QUESTIONS[buzzerIdx];
    const otherTeam: 'A' | 'B' = buzzedTeam === 'A' ? 'B' : 'A';

    if (chosen === q.correct) {
      sound.playCorrect();
      onGamePlayed('buzzer-duel');
      if (duelPhase === 'steal') {
        awardToTeam(buzzedTeam, 2);
        setStreaks({ A: buzzedTeam === 'A' ? 1 : 0, B: buzzedTeam === 'B' ? 1 : 0 });
        setDuelOutcome(`STEAL SUCCESS! Team ${buzzedTeam} wins +2 pts!`);
      } else {
        const nextStreak = streaks[buzzedTeam] + 1;
        const pts = nextStreak >= 3 ? 5 : 3;
        awardToTeam(buzzedTeam, pts);
        setStreaks({
          A: buzzedTeam === 'A' ? nextStreak : 0,
          B: buzzedTeam === 'B' ? nextStreak : 0
        });
        setDuelOutcome(
          nextStreak >= 3
            ? `FIRE STREAK (${nextStreak}x)! Team ${buzzedTeam} scores +5 BONUS pts!`
            : `FAST BUZZ! Team ${buzzedTeam} scores +3 pts!`
        );
      }
      confetti({ particleCount: 55, spread: 60, origin: { y: 0.65 } });
      setDuelPhase('result');
    } else {
      sound.playBuzzer();
      if (duelPhase === 'buzzed') {
        awardToTeam(buzzedTeam, -1);
        setStreaks(prev => ({ ...prev, [buzzedTeam]: 0 }));
        setBuzzedTeam(otherTeam);
        setDuelPhase('steal');
        setDuelOutcome(`Wrong buzz (-1 pt)! STEAL CHANCE for Team ${otherTeam}!`);
      } else {
        setDuelPhase('result');
        setDuelOutcome(`Both teams missed! Correct answer: ${q.correct}`);
      }
    }
  };

  // --- REMIX DICE ROLL HANDLER ---
  const handleRollRemix = () => {
    if (isRollingRemix) return;
    setIsRollingRemix(true);
    setStoryChecks({ setting: false, hero: false, verbs: false, speech: false });
    sound.playClick();
    setTimeout(() => {
      const shuffledVerbs = [...REMIX_VERB_POOL].sort(() => Math.random() - 0.5).slice(0, 3);
      setRemixRoll({
        time: REMIX_TIMES[Math.floor(Math.random() * REMIX_TIMES.length)],
        place: REMIX_PLACES[Math.floor(Math.random() * REMIX_PLACES.length)],
        hero: REMIX_HEROES[Math.floor(Math.random() * REMIX_HEROES.length)],
        dilemma: REMIX_DILEMMAS[Math.floor(Math.random() * REMIX_DILEMMAS.length)],
        verbs: shuffledVerbs
      });
      setIsRollingRemix(false);
      sound.playBell();
      onGamePlayed('story-remix');
    }, 650);
  };

  // --- GRAMMAR WHEEL SPIN HANDLER ---
  const handleSpinWheel = () => {
    if (isSpinning) return;
    setIsSpinning(true);
    setShowWheelAnswer(false);
    setWheelPickedOption(null);
    sound.playClick();
    const chosenSlice = Math.floor(Math.random() * WHEEL_SEGMENTS.length);
    const sliceOffset = 8 + Math.random() * 29;
    const targetNormalized = (360 - (chosenSlice * 45 + sliceOffset)) % 360;
    const baseTurns = Math.floor(wheelRotation / 360) * 360 + 1440;
    const nextRot = baseTurns + targetNormalized;
    setWheelRotation(nextRot);
    setTimeout(() => {
      const segment = WHEEL_SEGMENTS[chosenSlice];
      const prevQ = wheelResult?.prompt.q;
      const candidates = segment.prompts.filter(p => p.q !== prevQ);
      const pickedPrompt = candidates[Math.floor(Math.random() * candidates.length)] || segment.prompts[0];
      setWheelResult({ segment, prompt: pickedPrompt });
      setIsSpinning(false);
      sound.playBell();
      onGamePlayed('wheel');
    }, 2200);
  };

  const gameTabs: { id: GameModeKey; label: string; tag: string; emoji: string }[] = [
    { id: 'buzzer-duel', label: '1. Buzzer Showdown', tag: 'Compete', emoji: '⚡' },
    { id: 'freeze-action', label: '2. Hero Freeze & Act', tag: 'Move', emoji: '🏃' },
    { id: 'four-corners', label: '3. Four Corners Sprint', tag: 'Move + Think', emoji: '🧭' },
    { id: 'dilemma-council', label: '4. Survival Council', tag: 'Debate', emoji: '🧠' },
    { id: 'story-remix', label: '5. Chaos Story Remix', tag: 'Create', emoji: '🎲' },
    { id: 'bluff-buster', label: '6. Bluff Buster', tag: 'Critical', emoji: '🕵️' },
    { id: 'wheel', label: '7. Grammar Wheel', tag: 'Rapid-Fire', emoji: '🎡' }
  ];

  const councilTotal =
    (councilChecks.plan ? 2 : 0) + (councilChecks.vocab ? 2 : 0) + (councilChecks.grammar ? 2 : 0);

  const storyTotal =
    (storyChecks.setting ? 1 : 0) +
    (storyChecks.hero ? 1 : 0) +
    (storyChecks.verbs ? 2 : 0) +
    (storyChecks.speech ? 1 : 0);

  return (
    <div className="space-y-6">
      {/* Top Classroom Team Scoreboard Banner */}
      <div className="bg-white rounded-[32px] p-6 border-4 border-[#560e51] shadow-[8px_8px_0px_0px_#560e51] flex flex-col lg:flex-row lg:items-center justify-between gap-4">
        <div>
          <span className="text-xs font-black uppercase tracking-widest text-[#9b2c98] font-mono">
            Units 1–5 ASAS · Live Classroom Arena
          </span>
          <h2 className="text-2xl sm:text-3xl font-black text-slate-950 uppercase tracking-tight flex items-center gap-2">
            <Gamepad2 className="h-7 w-7 text-[#9b2c98]" />
            <span>Active &amp; Competitive Games</span>
          </h2>
          <p className="text-xs font-bold text-slate-600 mt-1">
            {genAlphaMode
              ? 'Zero boring worksheets! Battle head-to-head with buzzers, sprint across classroom corners, freeze on grammar traps, and improvise chaotic adventures!'
              : '7 dynamic team games built for live buzzers, physical movement, creative storytelling, and critical-thinking debates.'}
          </p>
        </div>

        {/* Team Switcher & Score Controls */}
        <div className="flex flex-wrap items-center gap-3">
          <button
            onClick={() => {
              setActiveTeam('A');
              sound.playClick();
            }}
            className={`px-4 py-2.5 rounded-2xl border-3 border-[#560e51] cursor-pointer text-left transition-all ${
              activeTeam === 'A'
                ? 'bg-[#78c222] text-[#560e51] shadow-[3px_3px_0px_0px_#560e51]'
                : 'bg-[#fefaf0] text-slate-700'
            }`}
          >
            <span className="text-[10px] font-mono font-black uppercase block">
              {activeTeam === 'A' ? '★ Active Team' : 'Team A'}
            </span>
            <span className="text-sm font-black uppercase">Seekers: {teamScores.teamA} pts</span>
          </button>

          <button
            onClick={() => {
              setActiveTeam('B');
              sound.playClick();
            }}
            className={`px-4 py-2.5 rounded-2xl border-3 border-[#560e51] cursor-pointer text-left transition-all ${
              activeTeam === 'B'
                ? 'bg-[#9b2c98] text-white shadow-[3px_3px_0px_0px_#560e51]'
                : 'bg-[#fefaf0] text-slate-700'
            }`}
          >
            <span className="text-[10px] font-mono font-black uppercase block">
              {activeTeam === 'B' ? '★ Active Team' : 'Team B'}
            </span>
            <span className="text-sm font-black uppercase">Heroes: {teamScores.teamB} pts</span>
          </button>

          {isTeacherMode && (
            <button
              onClick={() => {
                setTeamScores({ teamA: 0, teamB: 0 });
                setStreaks({ A: 0, B: 0 });
                sound.playClick();
              }}
              className="p-2.5 bg-white hover:bg-rose-50 text-rose-700 rounded-xl border-2 border-[#560e51] cursor-pointer"
              title="Reset Team Scores"
            >
              <RotateCcw className="h-4 w-4" />
            </button>
          )}
        </div>
      </div>

      {/* Game Selector Tabs */}
      <div className="flex items-center gap-2 overflow-x-auto pb-2 no-scrollbar">
        {gameTabs.map((tab) => (
          <button
            key={tab.id}
            onClick={() => {
              setActiveGame(tab.id);
              sound.playClick();
            }}
            className={`px-3.5 py-2 rounded-2xl text-xs font-black uppercase tracking-tight border-2 border-[#560e51] whitespace-nowrap cursor-pointer transition-all shadow-[2px_2px_0px_0px_#560e51] flex items-center gap-1.5 ${
              activeGame === tab.id
                ? 'bg-[#560e51] text-[#78c222]'
                : 'bg-white hover:bg-fuchsia-50 text-[#560e51]'
            }`}
          >
            <span>{tab.emoji} {tab.label}</span>
            <span className={`text-[9px] font-mono px-1.5 py-0.5 rounded ${
              activeGame === tab.id ? 'bg-[#78c222] text-[#560e51]' : 'bg-fuchsia-100 text-[#9b2c98]'
            }`}>
              {tab.tag}
            </span>
          </button>
        ))}
      </div>

      {/* =====================================================================
          GAME 1: BUZZER SHOWDOWN (HEAD-TO-HEAD TEAM RACE + STREAK + STEAL)
          ===================================================================== */}
      {activeGame === 'buzzer-duel' && (
        <motion.div
          key="game-buzzer-duel"
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-white rounded-[32px] p-6 sm:p-8 border-4 border-[#560e51] shadow-[8px_8px_0px_0px_#560e51] space-y-6"
        >
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b-2 border-fuchsia-100 pb-4">
            <div>
              <span className="text-xs font-mono font-black uppercase text-[#9b2c98]">
                Competitiveness · Speed · Steal Rules
              </span>
              <h3 className="text-2xl font-black text-[#560e51] uppercase tracking-tight flex items-center gap-2">
                <Zap className="h-6 w-6 text-amber-500" />
                <span>Head-to-Head Buzzer Showdown</span>
              </h3>
              <p className="text-xs font-bold text-slate-600 mt-0.5">
                1 player from each team steps up! Hit START, race to buzz first (or press key <strong>A</strong> vs <strong>L</strong>). Wrong buzz = -1 pt &amp; Steal Chance!
              </p>
            </div>
            <div className="flex items-center gap-2">
              <span className="px-3 py-1 bg-lime-100 text-[#560e51] rounded-full border-2 border-[#560e51] font-mono font-black text-xs flex items-center gap-1">
                <Flame className="h-3.5 w-3.5 text-orange-600" />
                Seekers: {streaks.A} | Heroes: {streaks.B}
              </span>
              <span className="px-3 py-1 bg-[#fefaf0] rounded-full border-2 border-[#560e51] font-mono font-black text-xs">
                Duel {buzzerIdx + 1}/{BUZZER_QUESTIONS.length}
              </span>
            </div>
          </div>

          <div className="bg-[#fefaf0] p-6 rounded-[28px] border-4 border-[#560e51] shadow-[5px_5px_0px_0px_#560e51] space-y-5">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className="px-3 py-1 bg-[#560e51] text-[#78c222] text-xs font-mono font-black uppercase rounded-lg">
                {BUZZER_QUESTIONS[buzzerIdx].category}
              </span>
              <div className={`px-4 py-1.5 rounded-xl border-2 border-[#560e51] font-mono font-black text-base flex items-center gap-1.5 ${
                duelCountdown <= 3 && duelPhase === 'racing' ? 'bg-rose-500 text-white animate-pulse' : 'bg-white text-[#560e51]'
              }`}>
                <Timer className="h-4 w-4" />
                <span>{duelCountdown}s</span>
              </div>
            </div>

            {duelPhase === 'ready' ? (
              <div className="text-center py-8 space-y-4">
                <p className="text-lg font-black text-slate-900">
                  Challengers ready at the front? Keep your hands ready!
                </p>
                <button
                  onClick={startDuelRound}
                  className="px-8 py-4 bg-[#78c222] hover:bg-[#68ab1c] text-[#560e51] font-black text-base uppercase rounded-2xl border-3 border-[#560e51] shadow-[4px_4px_0px_0px_#560e51] cursor-pointer"
                >
                  Start 10s Buzzer Round! ⚡
                </button>
              </div>
            ) : (
              <>
                <h4 className="text-xl sm:text-2xl font-black text-slate-950 text-center py-2">
                  {BUZZER_QUESTIONS[buzzerIdx].q}
                </h4>

                {/* Big Head-to-Head Buzzers */}
                {duelPhase === 'racing' && (
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <button
                      onClick={() => handleBuzzIn('A')}
                      className="py-6 px-4 bg-[#78c222] hover:bg-[#68ab1c] text-[#560e51] font-black text-lg uppercase rounded-2xl border-4 border-[#560e51] shadow-[5px_5px_0px_0px_#560e51] active:translate-y-1 cursor-pointer"
                    >
                      ⚡ TEAM A BUZZ IN! <span className="block text-xs font-mono mt-1">(Key: A)</span>
                    </button>
                    <button
                      onClick={() => handleBuzzIn('B')}
                      className="py-6 px-4 bg-[#9b2c98] hover:bg-[#7d217a] text-white font-black text-lg uppercase rounded-2xl border-4 border-[#560e51] shadow-[5px_5px_0px_0px_#560e51] active:translate-y-1 cursor-pointer"
                    >
                      ⚡ TEAM B BUZZ IN! <span className="block text-xs font-mono mt-1">(Key: L)</span>
                    </button>
                  </div>
                )}

                {/* Answer Selection for Buzzed / Steal Team */}
                {(duelPhase === 'buzzed' || duelPhase === 'steal') && (
                  <div className="space-y-3">
                    <div className={`p-3 rounded-xl border-2 border-[#560e51] text-center font-black uppercase text-sm ${
                      buzzedTeam === 'A' ? 'bg-[#78c222] text-[#560e51]' : 'bg-[#9b2c98] text-white'
                    }`}>
                      {duelPhase === 'steal'
                        ? `STEAL CHANCE! Team ${buzzedTeam} (+2 pts if right):`
                        : `TEAM ${buzzedTeam} LOCKED IN! Pick the right answer (+3 pts):`}
                    </div>
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                      {BUZZER_QUESTIONS[buzzerIdx].options.map((opt) => (
                        <button
                          key={opt}
                          onClick={() => handleDuelAnswer(opt)}
                          className="p-4 bg-white hover:bg-amber-50 text-[#560e51] font-black text-sm rounded-2xl border-3 border-[#560e51] shadow-[3px_3px_0px_0px_#560e51] cursor-pointer"
                        >
                          {opt}
                        </button>
                      ))}
                    </div>
                  </div>
                )}

                {duelOutcome && (
                  <div className={`p-4 rounded-2xl border-2 text-sm font-black ${
                    duelPhase === 'steal'
                      ? 'bg-amber-100 border-amber-600 text-amber-950'
                      : duelOutcome.includes('missed') || duelOutcome.includes('Time')
                        ? 'bg-rose-100 border-rose-600 text-rose-950'
                        : 'bg-emerald-100 border-emerald-600 text-emerald-950'
                  }`}>
                    <p>{duelOutcome}</p>
                    {duelPhase === 'result' && (
                      <p className="text-xs font-bold mt-1 opacity-90">
                        Tip: {BUZZER_QUESTIONS[buzzerIdx].explanation}
                      </p>
                    )}
                  </div>
                )}

                {duelPhase === 'result' && (
                  <div className="flex justify-end">
                    <button
                      onClick={() => {
                        setBuzzerIdx(prev => (prev + 1) % BUZZER_QUESTIONS.length);
                        setDuelPhase('ready');
                        setDuelCountdown(10);
                        setBuzzedTeam(null);
                        setDuelOutcome(null);
                        sound.playClick();
                      }}
                      className="px-6 py-2.5 bg-[#560e51] text-[#78c222] font-black text-xs uppercase rounded-xl border-2 border-[#560e51] cursor-pointer"
                    >
                      Next Duel Challenger →
                    </button>
                  </div>
                )}
              </>
            )}
          </div>
        </motion.div>
      )}

      {/* =====================================================================
          GAME 2: HERO FREEZE & ACT (PHYSICAL MOVEMENT: BOSS SAYS + CHARADES)
          ===================================================================== */}
      {activeGame === 'freeze-action' && (
        <motion.div
          key="game-freeze-action"
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-white rounded-[32px] p-6 sm:p-8 border-4 border-[#560e51] shadow-[8px_8px_0px_0px_#560e51] space-y-6"
        >
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b-2 border-fuchsia-100 pb-4">
            <div>
              <span className="text-xs font-mono font-black uppercase text-[#9b2c98]">
                Active Movement · TPR · Grammar Reflexes
              </span>
              <h3 className="text-2xl font-black text-[#560e51] uppercase tracking-tight">
                Hero Freeze &amp; Action Arena 🏃
              </h3>
            </div>
            <div className="flex items-center gap-2">
              <button
                onClick={() => {
                  setMovementSubMode('boss-says');
                  sound.playClick();
                }}
                className={`px-3.5 py-2 rounded-xl text-xs font-black uppercase border-2 border-[#560e51] cursor-pointer ${
                  movementSubMode === 'boss-says' ? 'bg-[#78c222] text-[#560e51]' : 'bg-[#fefaf0] text-[#560e51]'
                }`}
              >
                🛑 Boss Says (Move / Freeze)
              </button>
              <button
                onClick={() => {
                  setMovementSubMode('charades');
                  sound.playClick();
                }}
                className={`px-3.5 py-2 rounded-xl text-xs font-black uppercase border-2 border-[#560e51] cursor-pointer ${
                  movementSubMode === 'charades' ? 'bg-[#9b2c98] text-white' : 'bg-[#fefaf0] text-[#560e51]'
                }`}
              >
                🎭 20s Action Charades
              </button>
            </div>
          </div>

          {movementSubMode === 'boss-says' ? (
            <div className="bg-[#fefaf0] p-6 sm:p-8 rounded-[28px] border-4 border-[#560e51] shadow-[5px_5px_0px_0px_#560e51] space-y-5 text-center">
              <p className="text-xs font-bold text-slate-700 max-w-2xl mx-auto">
                Whole class stands up! Read the command aloud: if it is a <strong>VALID Imperative</strong>, everyone <strong>ACTS IT OUT</strong> physically! If it has a <strong>GRAMMAR MISTAKE</strong>, everyone must <strong>FREEZE</strong>! Anyone who moves on a trap sits down!
              </p>

              <div className="p-6 bg-white rounded-2xl border-3 border-[#560e51] shadow-[3px_3px_0px_0px_#560e51] space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-mono font-black uppercase text-[#9b2c98]">
                    Mission {bossMoveIdx + 1} / {BOSS_MOVE_CARDS.length}
                  </span>
                  <button
                    onClick={() => humanVoice.speak(BOSS_MOVE_CARDS[bossMoveIdx].command, { rate: 0.92 })}
                    className="px-3 py-1 bg-[#78c222] text-[#560e51] font-black text-xs rounded-lg border border-[#560e51] cursor-pointer flex items-center gap-1"
                  >
                    <Volume2 className="h-3.5 w-3.5" /> Speak Command
                  </button>
                </div>
                <h4 className="text-2xl sm:text-3xl font-black text-slate-950 py-2">
                  &ldquo;{BOSS_MOVE_CARDS[bossMoveIdx].command}&rdquo;
                </h4>
              </div>

              {bossRevealed && (
                <div className={`p-4 rounded-2xl border-3 text-left space-y-1 ${
                  BOSS_MOVE_CARDS[bossMoveIdx].isValidImperative
                    ? 'bg-emerald-100 border-emerald-600 text-emerald-950'
                    : 'bg-rose-100 border-rose-600 text-rose-950'
                }`}>
                  <p className="text-base font-black">{BOSS_MOVE_CARDS[bossMoveIdx].movementHint}</p>
                  <p className="text-xs font-bold">{BOSS_MOVE_CARDS[bossMoveIdx].fix}</p>
                </div>
              )}

              <div className="flex flex-wrap justify-center gap-3">
                <button
                  onClick={() => {
                    setBossRevealed(true);
                    if (BOSS_MOVE_CARDS[bossMoveIdx].isValidImperative) sound.playCorrect();
                    else sound.playBuzzer();
                    onGamePlayed('freeze-action');
                  }}
                  className="px-6 py-3 bg-[#9b2c98] text-white font-black text-xs uppercase rounded-xl border-2 border-[#560e51] shadow-[3px_3px_0px_0px_#560e51] cursor-pointer"
                >
                  Reveal: ACT or FREEZE! 👀
                </button>
                <button
                  onClick={() => {
                    awardPoint(2);
                    sound.playCorrect();
                  }}
                  className="px-5 py-3 bg-[#78c222] text-[#560e51] font-black text-xs uppercase rounded-xl border-2 border-[#560e51] cursor-pointer"
                >
                  +2 pts Team {activeTeam}
                </button>
                <button
                  onClick={() => {
                    setBossRevealed(false);
                    setBossMoveIdx(prev => (prev + 1) % BOSS_MOVE_CARDS.length);
                    sound.playClick();
                  }}
                  className="px-5 py-3 bg-white text-[#560e51] font-black text-xs uppercase rounded-xl border-2 border-[#560e51] cursor-pointer"
                >
                  Next Command →
                </button>
              </div>
            </div>
          ) : (
            <div className="bg-[#fefaf0] p-6 sm:p-8 rounded-[28px] border-4 border-[#560e51] shadow-[5px_5px_0px_0px_#560e51] space-y-5 text-center">
              <p className="text-xs font-bold text-slate-700 max-w-2xl mx-auto">
                1 actor from Team {activeTeam} steps in front! Peek at the secret card, hide it, and act out the Units 1–5 scene with ZERO talking! Your team must guess BOTH the <strong>verb</strong> AND its <strong>Past Simple form</strong> in 20 seconds!
              </p>

              <div className="flex flex-wrap items-center justify-center gap-3">
                <span className={`px-4 py-2 rounded-xl border-2 border-[#560e51] font-mono font-black text-lg flex items-center gap-1.5 ${
                  charadeSeconds <= 5 && charadeRunning ? 'bg-rose-500 text-white animate-pulse' : 'bg-white text-[#560e51]'
                }`}>
                  <Timer className="h-5 w-5" /> {charadeSeconds}s
                </span>
                <button
                  onClick={() => {
                    if (charadeRunning) {
                      setCharadeRunning(false);
                    } else {
                      setCharadeSeconds(20);
                      setCharadeRunning(true);
                    }
                    sound.playClick();
                  }}
                  className="px-5 py-2.5 bg-[#78c222] text-[#560e51] font-black text-xs uppercase rounded-xl border-2 border-[#560e51] cursor-pointer flex items-center gap-1.5"
                >
                  {charadeRunning ? <Square className="h-4 w-4" /> : <Play className="h-4 w-4" />}
                  <span>{charadeRunning ? 'Stop Timer' : 'Start 20s Act!'}</span>
                </button>
                <button
                  onClick={() => setHideCharadeCard(!hideCharadeCard)}
                  className="px-5 py-2.5 bg-white text-[#560e51] font-black text-xs uppercase rounded-xl border-2 border-[#560e51] cursor-pointer flex items-center gap-1.5"
                >
                  {hideCharadeCard ? <Eye className="h-4 w-4" /> : <EyeOff className="h-4 w-4" />}
                  <span>{hideCharadeCard ? 'Peek Secret Card (Actor)' : 'Hide Card From Class'}</span>
                </button>
              </div>

              {!hideCharadeCard ? (
                <div className="max-w-lg mx-auto p-6 bg-white rounded-2xl border-3 border-[#560e51] space-y-2">
                  <span className="text-[10px] font-mono font-black uppercase text-[#9b2c98]">
                    {CHARADE_CARDS[charadeIdx].lesson} · Secret Action
                  </span>
                  <h4 className="text-3xl font-black text-[#560e51] uppercase font-mono">
                    {CHARADE_CARDS[charadeIdx].present} → {CHARADE_CARDS[charadeIdx].past}
                  </h4>
                  <p className="text-xs font-bold text-slate-700">{CHARADE_CARDS[charadeIdx].clue}</p>
                </div>
              ) : (
                <div className="max-w-lg mx-auto p-8 bg-fuchsia-100 rounded-2xl border-3 border-dashed border-[#560e51] text-sm font-black text-[#560e51]">
                  🔒 Card Hidden! Only the Actor peeks before acting!
                </div>
              )}

              <div className="flex flex-wrap justify-center gap-3">
                <button
                  onClick={() => {
                    awardPoint(3);
                    setCharadeRunning(false);
                    sound.playCorrect();
                    confetti({ particleCount: 45, spread: 55, origin: { y: 0.65 } });
                    onGamePlayed('freeze-action');
                  }}
                  className="px-6 py-3 bg-[#78c222] text-[#560e51] font-black text-xs uppercase rounded-xl border-2 border-[#560e51] cursor-pointer"
                >
                  Guessed Verb + Past Simple! (+3 pts Team {activeTeam})
                </button>
                <button
                  onClick={() => {
                    setCharadeRunning(false);
                    setCharadeSeconds(20);
                    setHideCharadeCard(true);
                    setCharadeIdx(prev => (prev + 1) % CHARADE_CARDS.length);
                    sound.playClick();
                  }}
                  className="px-5 py-3 bg-white text-[#560e51] font-black text-xs uppercase rounded-xl border-2 border-[#560e51] cursor-pointer"
                >
                  Next Secret Card →
                </button>
              </div>
            </div>
          )}
        </motion.div>
      )}

      {/* =====================================================================
          GAME 3: FOUR CORNERS SPRINT (ROOM MOVEMENT + CRITICAL DEDUCTION)
          ===================================================================== */}
      {activeGame === 'four-corners' && (
        <motion.div
          key="game-four-corners"
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-white rounded-[32px] p-6 sm:p-8 border-4 border-[#560e51] shadow-[8px_8px_0px_0px_#560e51] space-y-6"
        >
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b-2 border-fuchsia-100 pb-4">
            <div>
              <span className="text-xs font-mono font-black uppercase text-[#9b2c98]">
                Active Room Movement · Critical Reasoning
              </span>
              <h3 className="text-2xl font-black text-[#560e51] uppercase tracking-tight flex items-center gap-2">
                <Compass className="h-6 w-6 text-[#9b2c98]" />
                <span>Four Corners Sprint (A, B, C, D)</span>
              </h3>
              <p className="text-xs font-bold text-slate-600 mt-0.5">
                Assign Corners A, B, C, and D around the classroom! Students sprint/walk to their chosen corner before the 12s timer locks!
              </p>
            </div>
            <div className="flex items-center gap-2">
              <span className={`px-4 py-1.5 rounded-xl border-2 border-[#560e51] font-mono font-black text-base flex items-center gap-1.5 ${
                cornerSeconds <= 3 && cornerRunning ? 'bg-rose-500 text-white animate-pulse' : 'bg-[#fefaf0] text-[#560e51]'
              }`}>
                <Timer className="h-4 w-4" /> {cornerSeconds}s
              </span>
              <button
                onClick={() => {
                  setCornerSeconds(12);
                  setCornerRevealed(false);
                  setCornerRunning(true);
                  sound.playClick();
                }}
                className="px-4 py-2 bg-[#78c222] text-[#560e51] font-black text-xs uppercase rounded-xl border-2 border-[#560e51] cursor-pointer"
              >
                Start 12s Move! 🏃
              </button>
            </div>
          </div>

          <div className="bg-[#fefaf0] p-6 rounded-[28px] border-4 border-[#560e51] space-y-5">
            <span className="inline-block px-3 py-1 bg-[#560e51] text-[#78c222] text-xs font-mono font-black uppercase rounded-lg">
              {FOUR_CORNER_CHALLENGES[cornerIdx].type} · Round {cornerIdx + 1}/{FOUR_CORNER_CHALLENGES.length}
            </span>
            <h4 className="text-xl sm:text-2xl font-black text-slate-950">
              {FOUR_CORNER_CHALLENGES[cornerIdx].question}
            </h4>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
              {FOUR_CORNER_CHALLENGES[cornerIdx].corners.map((c) => {
                const isWinner = cornerRevealed && c.letter === FOUR_CORNER_CHALLENGES[cornerIdx].correct;
                return (
                  <div
                    key={c.letter}
                    className={`p-4 rounded-2xl border-3 flex items-center gap-3 transition-all ${
                      isWinner
                        ? 'bg-[#78c222] border-[#560e51] shadow-[4px_4px_0px_0px_#560e51]'
                        : cornerRevealed
                          ? 'bg-white/60 border-slate-300 opacity-60'
                          : 'bg-white border-[#560e51] shadow-[3px_3px_0px_0px_#560e51]'
                    }`}
                  >
                    <span className="w-10 h-10 rounded-xl bg-[#560e51] text-[#78c222] font-mono font-black text-lg flex items-center justify-center shrink-0">
                      {c.letter}
                    </span>
                    <span className="text-sm font-black text-slate-900">{c.label}</span>
                  </div>
                );
              })}
            </div>

            {cornerRevealed && (
              <div className="p-4 bg-emerald-100 border-2 border-emerald-600 rounded-2xl text-sm font-black text-emerald-950">
                Winning Corner {FOUR_CORNER_CHALLENGES[cornerIdx].correct}: {FOUR_CORNER_CHALLENGES[cornerIdx].why}
              </div>
            )}

            <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
              <div className="flex flex-wrap gap-2">
                <button
                  onClick={() => {
                    setCornerRunning(false);
                    setCornerRevealed(true);
                    sound.playBell();
                    onGamePlayed('four-corners');
                  }}
                  className="px-5 py-2.5 bg-[#9b2c98] text-white font-black text-xs uppercase rounded-xl border-2 border-[#560e51] cursor-pointer"
                >
                  Lock &amp; Reveal Winner!
                </button>
                <button
                  onClick={() => { awardToTeam('A', 2); sound.playCorrect(); }}
                  className="px-4 py-2.5 bg-[#78c222] text-[#560e51] font-black text-xs uppercase rounded-xl border-2 border-[#560e51] cursor-pointer"
                >
                  +2 Seekers
                </button>
                <button
                  onClick={() => { awardToTeam('B', 2); sound.playCorrect(); }}
                  className="px-4 py-2.5 bg-fuchsia-200 text-[#560e51] font-black text-xs uppercase rounded-xl border-2 border-[#560e51] cursor-pointer"
                >
                  +2 Heroes
                </button>
              </div>
              <button
                onClick={() => {
                  setCornerIdx(prev => (prev + 1) % FOUR_CORNER_CHALLENGES.length);
                  setCornerRevealed(false);
                  setCornerRunning(false);
                  setCornerSeconds(12);
                  sound.playClick();
                }}
                className="px-5 py-2.5 bg-white text-[#560e51] font-black text-xs uppercase rounded-xl border-2 border-[#560e51] cursor-pointer"
              >
                Next Corner Puzzle →
              </button>
            </div>
          </div>
        </motion.div>
      )}

      {/* =====================================================================
          GAME 4: DILEMMA SURVIVAL COUNCIL (CRITICAL & CREATIVE DEBATE)
          ===================================================================== */}
      {activeGame === 'dilemma-council' && (
        <motion.div
          key="game-dilemma-council"
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-white rounded-[32px] p-6 sm:p-8 border-4 border-[#560e51] shadow-[8px_8px_0px_0px_#560e51] space-y-6"
        >
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b-2 border-fuchsia-100 pb-4">
            <div>
              <span className="text-xs font-mono font-black uppercase text-[#9b2c98]">
                Critical Thinking · Persuasion · Oral English
              </span>
              <h3 className="text-2xl font-black text-[#560e51] uppercase tracking-tight flex items-center gap-2">
                <ShieldAlert className="h-6 w-6 text-rose-600" />
                <span>Units 1–5 Dilemma Survival Council</span>
              </h3>
            </div>
            <div className="flex items-center gap-2">
              <span className="px-3.5 py-1.5 bg-[#fefaf0] rounded-xl border-2 border-[#560e51] font-mono font-black text-sm flex items-center gap-1.5">
                <Timer className="h-4 w-4 text-[#9b2c98]" /> {huddleSeconds}s
              </span>
              <button
                onClick={() => {
                  if (huddleRunning) {
                    setHuddleRunning(false);
                  } else {
                    setHuddleSeconds(45);
                    setHuddleRunning(true);
                  }
                  sound.playClick();
                }}
                className="px-4 py-2 bg-[#78c222] text-[#560e51] font-black text-xs uppercase rounded-xl border-2 border-[#560e51] cursor-pointer"
              >
                {huddleRunning ? 'Pause Huddle' : 'Start 45s Team Huddle'}
              </button>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
            <div className="lg:col-span-7 bg-[#fefaf0] p-6 rounded-[28px] border-4 border-[#560e51] space-y-4">
              <div className="flex items-center justify-between gap-2">
                <span className="text-xs font-mono font-black uppercase text-[#9b2c98]">
                  {DILEMMA_CASES[dilemmaIdx].source}
                </span>
                <button
                  onClick={() => humanVoice.speak(DILEMMA_CASES[dilemmaIdx].scenario, { rate: 0.9 })}
                  className="px-2.5 py-1 bg-white text-[#560e51] text-xs font-black rounded-lg border border-[#560e51] cursor-pointer flex items-center gap-1"
                >
                  <Volume2 className="h-3.5 w-3.5" /> Read Crisis
                </button>
              </div>
              <h4 className="text-2xl font-black text-[#560e51]">{DILEMMA_CASES[dilemmaIdx].title}</h4>
              <p className="text-sm sm:text-base font-bold text-slate-900 leading-relaxed">
                {DILEMMA_CASES[dilemmaIdx].scenario}
              </p>
              <div className="p-3.5 bg-amber-50 rounded-2xl border-2 border-amber-400 space-y-1 text-xs font-bold text-amber-950">
                <p><strong>Mission Rule:</strong> {DILEMMA_CASES[dilemmaIdx].constraint}</p>
                <p><strong>Language Target:</strong> {DILEMMA_CASES[dilemmaIdx].bonusTarget}</p>
              </div>
            </div>

            <div className="lg:col-span-5 bg-fuchsia-50 p-6 rounded-[28px] border-4 border-[#560e51] space-y-4">
              <span className="text-xs font-mono font-black uppercase text-[#9b2c98] block">
                Live Pitch Score Rubric (Up to +6 pts):
              </span>
              {[
                { key: 'plan' as const, label: 'Logical & Creative Survival Plan (+2)' },
                { key: 'vocab' as const, label: 'Used Units 1–5 Target Vocabulary (+2)' },
                { key: 'grammar' as const, label: 'Accurate Past Simple / Imperatives (+2)' }
              ].map((item) => (
                <button
                  key={item.key}
                  onClick={() => {
                    setCouncilChecks(prev => ({ ...prev, [item.key]: !prev[item.key] }));
                    sound.playClick();
                  }}
                  className={`w-full p-3 rounded-xl border-2 border-[#560e51] text-left text-xs font-black flex items-center justify-between cursor-pointer ${
                    councilChecks[item.key] ? 'bg-[#78c222] text-[#560e51]' : 'bg-white text-slate-800'
                  }`}
                >
                  <span>{item.label}</span>
                  {councilChecks[item.key] && <CheckCircle2 className="h-4 w-4 shrink-0" />}
                </button>
              ))}

              <div className="flex flex-wrap gap-2 pt-2">
                <button
                  onClick={() => {
                    const pts = Math.max(2, councilTotal);
                    awardPoint(pts);
                    sound.playFanfare();
                    confetti({ particleCount: 55, spread: 60, origin: { y: 0.65 } });
                    onGamePlayed('dilemma-council');
                  }}
                  className="flex-1 px-4 py-3 bg-[#560e51] text-[#78c222] font-black text-xs uppercase rounded-xl border-2 border-[#560e51] cursor-pointer"
                >
                  Award +{Math.max(2, councilTotal)} pts to Team {activeTeam}
                </button>
                <button
                  onClick={() => {
                    setDilemmaIdx(prev => (prev + 1) % DILEMMA_CASES.length);
                    setCouncilChecks({ plan: false, vocab: false, grammar: false });
                    setHuddleRunning(false);
                    setHuddleSeconds(45);
                    sound.playClick();
                  }}
                  className="px-4 py-3 bg-white text-[#560e51] font-black text-xs uppercase rounded-xl border-2 border-[#560e51] cursor-pointer"
                >
                  Next Crisis →
                </button>
              </div>
            </div>
          </div>
        </motion.div>
      )}

      {/* =====================================================================
          GAME 5: CHAOS STORY REMIX (CREATIVE STORY DICE + 60S IMPROV)
          ===================================================================== */}
      {activeGame === 'story-remix' && (
        <motion.div
          key="game-story-remix"
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-white rounded-[32px] p-6 sm:p-8 border-4 border-[#560e51] shadow-[8px_8px_0px_0px_#560e51] space-y-6"
        >
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b-2 border-fuchsia-100 pb-4">
            <div>
              <span className="text-xs font-mono font-black uppercase text-[#9b2c98]">
                Learner&apos;s Book p. 85 Remix · Creative Improv
              </span>
              <h3 className="text-2xl font-black text-[#560e51] uppercase tracking-tight flex items-center gap-2">
                <Dice5 className="h-6 w-6 text-[#9b2c98]" />
                <span>Chaos Adventure Story Remix</span>
              </h3>
              <p className="text-xs font-bold text-slate-600 mt-0.5">
                Roll the 4 Story Reels + 3 Secret Verbs! Act out or tell an unforgettable 4-sentence story in 60 seconds!
              </p>
            </div>
            <button
              onClick={handleRollRemix}
              disabled={isRollingRemix}
              className="px-6 py-3 bg-[#78c222] hover:bg-[#68ab1c] text-[#560e51] font-black text-xs uppercase rounded-2xl border-3 border-[#560e51] shadow-[4px_4px_0px_0px_#560e51] flex items-center gap-2 cursor-pointer"
            >
              <Sparkles className={`h-4 w-4 ${isRollingRemix ? 'animate-spin' : ''}`} />
              <span>{isRollingRemix ? 'Rolling Reels...' : 'Roll Story Chaos! 🎲'}</span>
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5">
            {[
              { label: '1. WHEN', val: remixRoll.time, bg: 'bg-lime-100' },
              { label: '2. WHERE', val: remixRoll.place, bg: 'bg-sky-100' },
              { label: '3. HERO & TRAIT', val: remixRoll.hero, bg: 'bg-amber-100' },
              { label: '4. DILEMMA TWIST', val: remixRoll.dilemma, bg: 'bg-fuchsia-100' }
            ].map((slot) => (
              <div
                key={slot.label}
                className={`${slot.bg} p-4 rounded-2xl border-3 border-[#560e51] shadow-[3px_3px_0px_0px_#560e51] space-y-1`}
              >
                <span className="text-[10px] font-mono font-black uppercase text-[#560e51]">{slot.label}</span>
                <p className="text-sm sm:text-base font-black text-slate-950">{slot.val}</p>
              </div>
            ))}
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-center bg-[#fefaf0] p-5 rounded-[24px] border-3 border-[#560e51]">
            <div className="lg:col-span-6 space-y-3">
              <span className="text-xs font-mono font-black uppercase text-[#9b2c98] block">
                Must-Use 3 Past Simple Action Verbs:
              </span>
              <div className="flex flex-wrap gap-2">
                {remixRoll.verbs.map((v) => (
                  <span
                    key={v}
                    className="px-4 py-2 bg-[#560e51] text-[#78c222] font-mono font-black text-sm uppercase rounded-xl border-2 border-[#560e51]"
                  >
                    {v}
                  </span>
                ))}
              </div>
              <div className="flex items-center gap-2 pt-2">
                <span className="px-3.5 py-1.5 bg-white rounded-xl border-2 border-[#560e51] font-mono font-black text-sm flex items-center gap-1.5">
                  <Timer className="h-4 w-4 text-[#9b2c98]" /> {remixSeconds}s
                </span>
                <button
                  onClick={() => {
                    if (remixRunning) setRemixRunning(false);
                    else {
                      setRemixSeconds(60);
                      setRemixRunning(true);
                    }
                    sound.playClick();
                  }}
                  className="px-4 py-2 bg-[#9b2c98] text-white font-black text-xs uppercase rounded-xl border-2 border-[#560e51] cursor-pointer"
                >
                  {remixRunning ? 'Pause 60s' : 'Start 60s Story Sprint!'}
                </button>
              </div>
            </div>

            <div className="lg:col-span-6 space-y-2.5">
              <span className="text-xs font-mono font-black uppercase text-[#9b2c98] block">
                Creative Performance Checklist:
              </span>
              <div className="grid grid-cols-2 gap-2">
                {[
                  { key: 'setting' as const, label: 'Setting & Plot (+1)' },
                  { key: 'hero' as const, label: 'Hero Trait Shown (+1)' },
                  { key: 'verbs' as const, label: 'Used All 3 Verbs (+2)' },
                  { key: 'speech' as const, label: 'Dialogue + Drama (+1)' }
                ].map((c) => (
                  <button
                    key={c.key}
                    onClick={() => {
                      setStoryChecks(prev => ({ ...prev, [c.key]: !prev[c.key] }));
                      sound.playClick();
                    }}
                    className={`p-2.5 rounded-xl border-2 border-[#560e51] text-left text-xs font-black cursor-pointer flex items-center justify-between ${
                      storyChecks[c.key] ? 'bg-[#78c222] text-[#560e51]' : 'bg-white text-slate-800'
                    }`}
                  >
                    <span>{c.label}</span>
                    {storyChecks[c.key] && <CheckCircle2 className="h-3.5 w-3.5 shrink-0" />}
                  </button>
                ))}
              </div>
              <button
                onClick={() => {
                  const pts = Math.max(1, storyTotal);
                  awardPoint(pts);
                  sound.playFanfare();
                  confetti({ particleCount: 55, spread: 60, origin: { y: 0.65 } });
                  onGamePlayed('story-remix');
                }}
                className="w-full py-2.5 bg-[#560e51] text-[#78c222] font-black text-xs uppercase rounded-xl border-2 border-[#560e51] cursor-pointer"
              >
                Award +{Math.max(1, storyTotal)} Story Points to Team {activeTeam}!
              </button>
            </div>
          </div>
        </motion.div>
      )}

      {/* =====================================================================
          GAME 6: LIE & RULE BUSTER (2 TRUTHS & 1 SNEAKY BLUFF)
          ===================================================================== */}
      {activeGame === 'bluff-buster' && (
        <motion.div
          key="game-bluff-buster"
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-white rounded-[32px] p-6 sm:p-8 border-4 border-[#560e51] shadow-[8px_8px_0px_0px_#560e51] space-y-6"
        >
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b-2 border-fuchsia-100 pb-4">
            <div>
              <span className="text-xs font-mono font-black uppercase text-[#9b2c98]">
                Critical Analysis · Spot &amp; Fix the Bluff
              </span>
              <h3 className="text-2xl font-black text-[#560e51] uppercase tracking-tight flex items-center gap-2">
                <SearchCheck className="h-6 w-6 text-[#9b2c98]" />
                <span>Units 1–5 Bluff Buster (2 Truths, 1 Lie!)</span>
              </h3>
              <p className="text-xs font-bold text-slate-600 mt-0.5">
                Two statements are 100% TRUE, and one hides a sneaky grammar or story bluff! Bust the bluff AND explain the fix to earn +3 pts!
              </p>
            </div>
            <span className="px-3 py-1 bg-[#fefaf0] rounded-full border-2 border-[#560e51] font-mono font-black text-xs">
              Case {bluffIdx + 1}/{BLUFF_ROUNDS.length}
            </span>
          </div>

          <div className="bg-[#fefaf0] p-6 rounded-[28px] border-4 border-[#560e51] space-y-4">
            <span className="inline-block px-3 py-1 bg-[#560e51] text-[#78c222] text-xs font-mono font-black uppercase rounded-lg">
              {BLUFF_ROUNDS[bluffIdx].topic}
            </span>

            <div className="space-y-3">
              {BLUFF_ROUNDS[bluffIdx].statements.map((stmt, idx) => {
                const isBluff = idx === BLUFF_ROUNDS[bluffIdx].bluffIndex;
                const isPicked = bluffPicked === idx;
                return (
                  <button
                    key={stmt}
                    onClick={() => {
                      if (bluffPicked !== null) return;
                      setBluffPicked(idx);
                      if (isBluff) {
                        sound.playCorrect();
                        awardPoint(3);
                        confetti({ particleCount: 45, spread: 50, origin: { y: 0.65 } });
                        onGamePlayed('bluff-buster');
                      } else {
                        sound.playBuzzer();
                      }
                    }}
                    className={`w-full p-4 rounded-2xl border-3 text-left text-sm sm:text-base font-bold cursor-pointer transition-all flex items-center justify-between gap-3 ${
                      bluffPicked !== null
                        ? isBluff
                          ? 'bg-[#78c222] text-[#560e51] border-[#560e51] font-black shadow-[4px_4px_0px_0px_#560e51]'
                          : isPicked
                            ? 'bg-rose-200 text-rose-950 border-rose-600'
                            : 'bg-white/70 border-slate-300 text-slate-600'
                        : 'bg-white hover:bg-amber-50 border-[#560e51] text-slate-900 shadow-[3px_3px_0px_0px_#560e51]'
                    }`}
                  >
                    <span>{stmt}</span>
                    {bluffPicked !== null && isBluff && <CheckCircle2 className="h-5 w-5 shrink-0" />}
                    {bluffPicked !== null && isPicked && !isBluff && <XCircle className="h-5 w-5 shrink-0" />}
                  </button>
                );
              })}
            </div>

            {bluffPicked !== null && (
              <div className="p-4 bg-emerald-100 border-2 border-emerald-600 rounded-2xl text-sm font-black text-emerald-950 space-y-1">
                <p>{BLUFF_ROUNDS[bluffIdx].fixExplanation}</p>
              </div>
            )}

            <div className="flex justify-end">
              <button
                onClick={() => {
                  setBluffPicked(null);
                  setBluffIdx(prev => (prev + 1) % BLUFF_ROUNDS.length);
                  sound.playClick();
                }}
                className="px-6 py-2.5 bg-[#9b2c98] text-white font-black text-xs uppercase rounded-xl border-2 border-[#560e51] cursor-pointer"
              >
                Next Bluff Case →
              </button>
            </div>
          </div>
        </motion.div>
      )}

      {/* =====================================================================
          GAME 7: UNIT 5 GRAMMAR CHALLENGE WHEEL
          ===================================================================== */}
      {activeGame === 'wheel' && (
        <motion.div
          key="game-wheel"
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-white rounded-[32px] p-6 sm:p-8 border-4 border-[#560e51] shadow-[8px_8px_0px_0px_#560e51] grid grid-cols-1 lg:grid-cols-2 gap-8 items-center"
        >
          <div className="flex flex-col items-center space-y-4">
            <div className="relative w-72 h-72 sm:w-80 sm:h-80 flex items-center justify-center">
              <div className="absolute -top-3.5 z-20 text-3xl text-[#560e51] drop-shadow-sm">▼</div>
              <div
                className="w-full h-full rounded-full border-4 border-[#560e51] shadow-[6px_6px_0px_0px_#560e51] transition-transform duration-[2200ms] ease-out overflow-hidden relative bg-white"
                style={{
                  transform: `rotate(${wheelRotation}deg)`
                }}
              >
                <svg viewBox="0 0 300 300" className="w-full h-full">
                  {WHEEL_SEGMENTS.map((seg, idx) => {
                    const startDeg = idx * 45;
                    const endDeg = (idx + 1) * 45;
                    const midDeg = startDeg + 22.5;
                    const x1 = 150 + 150 * Math.sin(startDeg * Math.PI / 180);
                    const y1 = 150 - 150 * Math.cos(startDeg * Math.PI / 180);
                    const x2 = 150 + 150 * Math.sin(endDeg * Math.PI / 180);
                    const y2 = 150 - 150 * Math.cos(endDeg * Math.PI / 180);
                    return (
                      <g key={seg.label}>
                        <path
                          d={`M150,150 L${x1},${y1} A150,150 0 0,1 ${x2},${y2} Z`}
                          fill={seg.color}
                          stroke="#560e51"
                          strokeWidth="2.5"
                        />
                        <g transform={`rotate(${midDeg}, 150, 150)`}>
                          <text
                            x="150"
                            y="52"
                            textAnchor="middle"
                            fill={seg.textColor}
                            fontSize="10.5"
                            fontWeight="900"
                            fontFamily="monospace"
                          >
                            {seg.shortLabel}
                          </text>
                        </g>
                      </g>
                    );
                  })}
                  <circle cx="150" cy="150" r="30" fill="#560e51" stroke="#ffffff" strokeWidth="4" />
                  <text x="150" y="154" textAnchor="middle" fill="#ffffff" fontSize="11" fontWeight="900">
                    SPIN
                  </text>
                </svg>
              </div>
            </div>

            <button
              onClick={handleSpinWheel}
              disabled={isSpinning}
              className="px-8 py-3.5 bg-[#78c222] hover:bg-[#68ab1c] text-[#560e51] font-black text-sm uppercase rounded-2xl border-3 border-[#560e51] shadow-[4px_4px_0px_0px_#560e51] flex items-center gap-2 cursor-pointer"
            >
              <RotateCw className={`h-5 w-5 ${isSpinning ? 'animate-spin' : ''}`} />
              <span>{isSpinning ? 'Spinning...' : 'Spin Grammar Wheel!'}</span>
            </button>
          </div>

          <div className="bg-[#fefaf0] p-6 rounded-[28px] border-4 border-[#560e51] shadow-[5px_5px_0px_0px_#560e51] space-y-4">
            <div className="flex items-center justify-between gap-2">
              <span className="text-xs font-mono font-black uppercase text-[#9b2c98]">Units 1–5 Grammar Rapid-Fire Challenge</span>
              {wheelResult && (
                <button
                  onClick={() => humanVoice.speak(wheelResult.prompt.q, { rate: 0.9 })}
                  className="px-2.5 py-1 bg-white text-[#560e51] font-black text-[11px] rounded-lg border border-[#560e51] cursor-pointer flex items-center gap-1"
                >
                  <Volume2 className="h-3 w-3" /> Read
                </button>
              )}
            </div>
            {wheelResult ? (
              <div className="space-y-4">
                <span className="inline-block px-3 py-1 bg-[#560e51] text-[#78c222] text-xs font-black uppercase rounded-lg">
                  {wheelResult.segment.label}
                </span>
                <h4 className="text-lg sm:text-xl font-black text-slate-950">{wheelResult.prompt.q}</h4>

                <div className="space-y-2">
                  {wheelResult.prompt.options.map((opt) => {
                    const isPicked = wheelPickedOption === opt;
                    const isRight = opt === wheelResult.prompt.correct;
                    return (
                      <button
                        key={opt}
                        disabled={wheelPickedOption !== null}
                        onClick={() => {
                          if (wheelPickedOption !== null) return;
                          setWheelPickedOption(opt);
                          setShowWheelAnswer(true);
                          if (isRight) {
                            sound.playCorrect();
                            awardPoint(2);
                          } else {
                            sound.playBuzzer();
                          }
                        }}
                        className={`w-full p-3 rounded-xl border-2 text-left text-xs sm:text-sm font-bold cursor-pointer transition-all ${
                          isPicked
                            ? isRight
                              ? 'bg-[#78c222] text-[#560e51] border-[#560e51] font-black'
                              : 'bg-rose-200 text-rose-950 border-rose-600'
                            : showWheelAnswer && isRight
                              ? 'bg-emerald-100 text-emerald-950 border-emerald-600 font-black'
                              : 'bg-white hover:bg-fuchsia-50 border-[#560e51] text-slate-900'
                        }`}
                      >
                        {opt}
                      </button>
                    );
                  })}
                </div>

                {showWheelAnswer && (
                  <div className="p-3.5 bg-emerald-100 border-2 border-emerald-600 rounded-xl space-y-1">
                    <p className="text-sm font-black text-emerald-950">
                      Answer: {wheelResult.prompt.ans}
                    </p>
                    <p className="text-xs font-bold text-emerald-900">
                      Rule: {wheelResult.prompt.rule}
                    </p>
                  </div>
                )}

                <div className="flex flex-wrap gap-2">
                  <button
                    onClick={() => setShowWheelAnswer(!showWheelAnswer)}
                    className="px-4 py-2 bg-white text-[#560e51] font-black text-xs uppercase rounded-xl border-2 border-[#560e51] cursor-pointer"
                  >
                    {showWheelAnswer ? 'Hide Answer & Rule' : 'Reveal Answer & Rule'}
                  </button>
                  <button
                    onClick={() => { awardPoint(2); sound.playCorrect(); }}
                    className="px-4 py-2 bg-[#78c222] text-[#560e51] font-black text-xs uppercase rounded-xl border-2 border-[#560e51] cursor-pointer"
                  >
                    Award +2 pts to Team {activeTeam}!
                  </button>
                </div>
              </div>
            ) : (
              <div className="space-y-2 py-6">
                <p className="text-sm font-bold text-slate-800">
                  Spin the wheel to practice 8 core Units 1–5 Grammar &amp; Usage topics (24 randomized challenges):
                </p>
                <p className="text-xs font-bold text-slate-600 leading-relaxed">
                  Positive &amp; Negative Imperatives, Regular Past Spelling (-ed / -ied / double consonant), Irregular Past Verbs (Lessons 5.3 &amp; 5.5), Past Negatives (didn&apos;t + V1), Questions &amp; Was/Were, Time Expressions (ago / last), and Dialogue Speech Marks!
                </p>
              </div>
            )}
          </div>
        </motion.div>
      )}
    </div>
  );
}
