import React, { useState, useEffect } from 'react';
import {
  ASAS_PAPER_1_PART4_TEXT,
  ASAS_PAPER_1_PART5_TEXT,
  ASAS_PAPER_1_PART6_TEXT,
  ASAS_PAPER_1_QUESTIONS,
  ASAS_PAPER_2_PART3_TALK,
  ASAS_PAPER_2_QUESTIONS,
  ASAS_PAPER_3_PART1,
  ASAS_PAPER_3_PART2_SENTENCES,
  ASAS_PAPER_3_PART2_LINES,
  ASAS_PAPER_3_PART3_PUNCTUATION,
  ASAS_PAPER_3_PART3_CLOZE,
  ASAS_PAPER_3_PART4_DIALOGUE
} from '../data/reviewData';
import { StudentProgress, VisualArtType } from '../types';
import { sound } from './SoundManager';
import { humanVoice } from '../utils/humanVoice';
import confetti from 'canvas-confetti';
import {
  Clock,
  Volume2,
  CheckCircle2,
  XCircle,
  RotateCcw,
  Award,
  BookOpen,
  Headphones,
  PenTool,
  Eye,
  EyeOff,
  ArrowUp,
  ArrowDown,
  ArrowRight,
  Play,
  Pause,
  AlertTriangle,
  FileCheck2
} from 'lucide-react';
import { motion } from 'motion/react';

const TOTAL_EXAM_SECONDS = 45 * 60;
const PAPER_TARGET_SECONDS: Record<1 | 2 | 3, number> = {
  1: 20 * 60, // 20 mins target for Paper 1 (34 marks)
  2: 12 * 60, // 12 mins target for Paper 2 (17 marks)
  3: 13 * 60  // 13 mins target for Paper 3 (20 marks)
};

interface SATMockExamProps {
  progress: StudentProgress;
  onSaveMockScore: (paper: 1 | 2 | 3, score: number, maxScore: number) => void;
  isTeacherMode: boolean;
  genAlphaMode: boolean;
}

// =============================================================================
// CUSTOM SVG ART RENDERER (PAPER 1 PART 1 CLUES & PAPER 2 PART 1 PICTURES)
// =============================================================================
const VisualArtRenderer = ({ type }: { type: VisualArtType }) => {
  switch (type) {
    // --- PAPER 1 PART 1 CLUES ---
    case 'p1-mountain':
      return (
        <svg viewBox="0 0 120 90" className="w-24 h-18 rounded-xl bg-sky-50 border-2 border-[#560e51]/25">
          <circle cx="95" cy="20" r="9" fill="#fde047" />
          <path d="M10 82 L44 26 L78 82 Z" fill="#64748b" stroke="#334155" strokeWidth="2" />
          <path d="M44 26 L34 44 L44 40 L54 44 Z" fill="#ffffff" />
          <path d="M52 82 L80 38 L112 82 Z" fill="#475569" stroke="#334155" strokeWidth="2" />
          <path d="M80 38 L72 52 L80 48 L88 52 Z" fill="#ffffff" />
        </svg>
      );
    case 'p1-pineapple':
      return (
        <svg viewBox="0 0 120 90" className="w-24 h-18 rounded-xl bg-lime-50 border-2 border-[#560e51]/25">
          <path d="M52 28 L44 10 L56 22 L60 6 L64 22 L76 10 L68 28 Z" fill="#16a34a" stroke="#14532d" strokeWidth="2" />
          <ellipse cx="60" cy="56" rx="20" ry="26" fill="#facc15" stroke="#a16207" strokeWidth="2" />
          <path d="M44 45 L76 66 M44 66 L76 45 M48 36 L72 54 M48 75 L72 56" stroke="#b45309" strokeWidth="1.5" />
        </svg>
      );
    case 'p1-backpack':
      return (
        <svg viewBox="0 0 120 90" className="w-24 h-18 rounded-xl bg-amber-50 border-2 border-[#560e51]/25">
          <path d="M46 22 Q60 8 74 22" fill="none" stroke="#560e51" strokeWidth="4" />
          <rect x="36" y="24" width="48" height="54" rx="14" fill="#9b2c98" stroke="#560e51" strokeWidth="3" />
          <rect x="44" y="48" width="32" height="22" rx="6" fill="#fdf2fe" stroke="#560e51" strokeWidth="2" />
          <line x1="44" y1="38" x2="76" y2="38" stroke="#facc15" strokeWidth="3" strokeLinecap="round" />
        </svg>
      );
    case 'p1-desert':
      return (
        <svg viewBox="0 0 120 90" className="w-24 h-18 rounded-xl bg-amber-50 border-2 border-[#560e51]/25">
          <circle cx="94" cy="20" r="10" fill="#f97316" />
          <path d="M0 70 Q35 45 70 68 Q95 50 120 68 L120 90 L0 90 Z" fill="#fcd34d" stroke="#d97706" strokeWidth="2" />
          <path d="M26 70 L26 42 M26 54 L18 54 L18 46 M26 50 L34 50 L34 42" fill="none" stroke="#15803d" strokeWidth="4" strokeLinecap="round" />
        </svg>
      );
    case 'p1-volcano':
      return (
        <svg viewBox="0 0 120 90" className="w-24 h-18 rounded-xl bg-orange-50 border-2 border-[#560e51]/25">
          <circle cx="56" cy="14" r="6" fill="#cbd5e1" />
          <circle cx="66" cy="11" r="8" fill="#94a3b8" />
          <path d="M18 84 L46 34 L74 34 L102 84 Z" fill="#78350f" stroke="#451a03" strokeWidth="2" />
          <path d="M46 34 Q60 40 74 34 L66 56 L58 46 L52 58 Z" fill="#ef4444" />
        </svg>
      );

    // --- PAPER 2 Q1: LANDSCAPES ---
    case 'p2-1-desert':
      return (
        <svg viewBox="0 0 120 90" className="w-28 h-20 rounded-xl bg-amber-50">
          <circle cx="95" cy="20" r="10" fill="#fb923c" />
          <path d="M0 68 Q35 46 72 68 Q96 52 120 68 L120 90 L0 90 Z" fill="#fde047" />
          <path d="M26 72 L26 44 M26 56 L18 56 L18 48 M26 52 L34 52 L34 45" stroke="#16a34a" strokeWidth="4" strokeLinecap="round" fill="none" />
        </svg>
      );
    case 'p2-1-mountain-river':
      return (
        <svg viewBox="0 0 120 90" className="w-28 h-20 rounded-xl bg-sky-50">
          <path d="M8 62 L38 22 L66 62 Z" fill="#64748b" />
          <path d="M48 62 L80 26 L112 62 Z" fill="#475569" />
          <path d="M0 62 L120 62 L120 90 L0 90 Z" fill="#86efac" />
          <path d="M52 62 Q40 75 62 90 L82 90 Q60 75 68 62 Z" fill="#38bdf8" />
          <rect x="44" y="69" width="34" height="6" rx="2" fill="#92400e" />
        </svg>
      );
    case 'p2-1-forest-lake':
      return (
        <svg viewBox="0 0 120 90" className="w-28 h-20 rounded-xl bg-emerald-50">
          <polygon points="22,55 10,55 16,28" fill="#15803d" />
          <polygon points="40,55 26,55 33,24" fill="#166534" />
          <polygon points="98,55 84,55 91,26" fill="#15803d" />
          <ellipse cx="60" cy="70" rx="46" ry="14" fill="#38bdf8" stroke="#0284c7" strokeWidth="2" />
        </svg>
      );

    // --- PAPER 2 Q2: SPORTS ---
    case 'p2-2-kayaking':
      return (
        <svg viewBox="0 0 120 90" className="w-28 h-20 rounded-xl bg-cyan-50">
          <path d="M0 64 Q30 58 60 64 T120 64 L120 90 L0 90 Z" fill="#38bdf8" />
          <path d="M18 58 Q60 72 102 58 Q60 50 18 58 Z" fill="#f97316" stroke="#560e51" strokeWidth="2" />
          <circle cx="60" cy="40" r="8" fill="#fde68a" stroke="#560e51" strokeWidth="2" />
          <line x1="36" y1="36" x2="86" y2="66" stroke="#560e51" strokeWidth="3" strokeLinecap="round" />
        </svg>
      );
    case 'p2-2-cycling':
      return (
        <svg viewBox="0 0 120 90" className="w-28 h-20 rounded-xl bg-lime-50">
          <circle cx="34" cy="64" r="16" fill="none" stroke="#334155" strokeWidth="4" />
          <circle cx="86" cy="64" r="16" fill="none" stroke="#334155" strokeWidth="4" />
          <path d="M34 64 L54 42 L78 42 L86 64 M54 42 L58 64 L34 64" fill="none" stroke="#9b2c98" strokeWidth="4" strokeLinejoin="round" />
        </svg>
      );
    case 'p2-2-swimming':
      return (
        <svg viewBox="0 0 120 90" className="w-28 h-20 rounded-xl bg-sky-100">
          <path d="M0 54 Q20 46 40 54 T80 54 T120 54 L120 90 L0 90 Z" fill="#0ea5e9" />
          <circle cx="78" cy="42" r="9" fill="#fde68a" stroke="#560e51" strokeWidth="2" />
          <path d="M26 48 Q48 34 66 48" fill="none" stroke="#fde68a" strokeWidth="6" strokeLinecap="round" />
        </svg>
      );

    // --- PAPER 2 Q3: HOMES ---
    case 'p2-3-stilt-river':
      return (
        <svg viewBox="0 0 120 90" className="w-28 h-20 rounded-xl bg-sky-50">
          <rect x="0" y="68" width="120" height="22" fill="#38bdf8" />
          <line x1="40" y1="54" x2="40" y2="78" stroke="#78350f" strokeWidth="4" />
          <line x1="80" y1="54" x2="80" y2="78" stroke="#78350f" strokeWidth="4" />
          <rect x="34" y="34" width="52" height="24" fill="#d97706" stroke="#560e51" strokeWidth="2" />
          <polygon points="28,34 60,14 92,34" fill="#92400e" />
        </svg>
      );
    case 'p2-3-busy-street':
      return (
        <svg viewBox="0 0 120 90" className="w-28 h-20 rounded-xl bg-slate-100">
          <rect x="10" y="18" width="28" height="44" fill="#64748b" />
          <rect x="44" y="12" width="30" height="50" fill="#94a3b8" />
          <rect x="80" y="22" width="28" height="40" fill="#475569" />
          <rect x="0" y="62" width="120" height="28" fill="#334155" />
          <rect x="22" y="68" width="22" height="10" rx="3" fill="#ef4444" />
          <rect x="68" y="70" width="24" height="10" rx="3" fill="#facc15" />
        </svg>
      );
    case 'p2-3-next-cafe':
      return (
        <svg viewBox="0 0 120 90" className="w-28 h-20 rounded-xl bg-amber-50">
          <rect x="14" y="34" width="42" height="44" fill="#fca5a5" stroke="#560e51" strokeWidth="2" />
          <path d="M12 34 L58 34 L54 44 L16 44 Z" fill="#dc2626" />
          <text x="24" y="29" fontSize="9" fontWeight="bold" fill="#991b1b">CAFE</text>
          <rect x="64" y="38" width="42" height="40" fill="#fde68a" stroke="#560e51" strokeWidth="2" />
          <polygon points="60,38 85,18 110,38" fill="#9b2c98" />
        </svg>
      );

    // --- PAPER 2 Q4: FOOD ---
    case 'p2-4-noodle-soup':
      return (
        <svg viewBox="0 0 120 90" className="w-28 h-20 rounded-xl bg-rose-50">
          <path d="M26 48 Q60 88 94 48 Z" fill="#ef4444" stroke="#560e51" strokeWidth="2" />
          <ellipse cx="60" cy="46" rx="34" ry="8" fill="#fde047" stroke="#ca8a04" strokeWidth="2" />
          <line x1="74" y1="20" x2="54" y2="45" stroke="#78350f" strokeWidth="3" />
          <line x1="84" y1="22" x2="60" y2="46" stroke="#78350f" strokeWidth="3" />
        </svg>
      );
    case 'p2-4-sandwich':
      return (
        <svg viewBox="0 0 120 90" className="w-28 h-20 rounded-xl bg-amber-50">
          <polygon points="22,64 98,64 60,24" fill="#fde68a" stroke="#b45309" strokeWidth="3" />
          <line x1="26" y1="58" x2="94" y2="58" stroke="#16a34a" strokeWidth="4" />
          <line x1="28" y1="62" x2="92" y2="62" stroke="#ef4444" strokeWidth="4" />
          <polygon points="22,68 98,68 98,74 22,74" fill="#d97706" />
        </svg>
      );
    case 'p2-4-fruit-salad':
      return (
        <svg viewBox="0 0 120 90" className="w-28 h-20 rounded-xl bg-lime-50">
          <path d="M26 48 Q60 86 94 48 Z" fill="#ffffff" stroke="#560e51" strokeWidth="2" />
          <circle cx="44" cy="42" r="9" fill="#ef4444" />
          <circle cx="62" cy="39" r="9" fill="#f97316" />
          <circle cx="78" cy="43" r="8" fill="#84cc16" />
        </svg>
      );

    // --- PAPER 2 Q5: ACTIVITIES ---
    case 'p2-5-tablet-research':
      return (
        <svg viewBox="0 0 120 90" className="w-28 h-20 rounded-xl bg-sky-50">
          <rect x="26" y="20" width="68" height="44" rx="4" fill="#1e293b" />
          <rect x="31" y="25" width="58" height="34" fill="#38bdf8" />
          <polygon points="20,68 100,68 92,64 28,64" fill="#64748b" />
        </svg>
      );
    case 'p2-5-painting-bird':
      return (
        <svg viewBox="0 0 120 90" className="w-28 h-20 rounded-xl bg-fuchsia-50">
          <rect x="28" y="16" width="52" height="58" fill="#ffffff" stroke="#560e51" strokeWidth="2" />
          <circle cx="54" cy="44" r="12" fill="#ef4444" />
          <polygon points="65,42 74,45 65,48" fill="#facc15" />
          <line x1="78" y1="68" x2="98" y2="30" stroke="#92400e" strokeWidth="4" />
        </svg>
      );
    case 'p2-5-camera-photo':
      return (
        <svg viewBox="0 0 120 90" className="w-28 h-20 rounded-xl bg-emerald-50">
          <rect x="44" y="18" width="22" height="10" rx="2" fill="#334155" />
          <rect x="24" y="26" width="72" height="46" rx="8" fill="#475569" stroke="#1e293b" strokeWidth="2" />
          <circle cx="60" cy="49" r="15" fill="#0ea5e9" stroke="#e2e8f0" strokeWidth="4" />
          <circle cx="84" cy="36" r="4" fill="#fde047" />
        </svg>
      );

    // --- PAPER 2 Q6: CALENDAR MONTHS ---
    case 'p2-6-cal-2m':
    case 'p2-6-cal-5m':
    case 'p2-6-cal-8m': {
      const num = type === 'p2-6-cal-2m' ? '2' : type === 'p2-6-cal-5m' ? '5' : '8';
      return (
        <svg viewBox="0 0 120 90" className="w-28 h-20 rounded-xl bg-fuchsia-50">
          <rect x="26" y="14" width="68" height="62" rx="8" fill="#ffffff" stroke="#560e51" strokeWidth="3" />
          <rect x="26" y="14" width="68" height="16" rx="4" fill="#9b2c98" />
          <text x="60" y="56" textAnchor="middle" fontSize="26" fontWeight="900" fill="#560e51">{num}</text>
          <text x="60" y="70" textAnchor="middle" fontSize="9" fontWeight="bold" fill="#9b2c98">MONTHS</text>
        </svg>
      );
    }

    // --- PAPER 2 Q7: SPORTS EQUIPMENT ---
    case 'p2-7-badminton':
      return (
        <svg viewBox="0 0 120 90" className="w-28 h-20 rounded-xl bg-lime-50">
          <ellipse cx="46" cy="36" rx="16" ry="20" transform="rotate(-35 46 36)" fill="none" stroke="#9b2c98" strokeWidth="3.5" />
          <line x1="58" y1="50" x2="78" y2="74" stroke="#560e51" strokeWidth="4" strokeLinecap="round" />
          <polygon points="84,26 96,18 98,32" fill="#ffffff" stroke="#560e51" strokeWidth="2" />
        </svg>
      );
    case 'p2-7-skateboard':
      return (
        <svg viewBox="0 0 120 90" className="w-28 h-20 rounded-xl bg-amber-50">
          <rect x="18" y="42" width="84" height="12" rx="6" fill="#78c222" stroke="#560e51" strokeWidth="3" />
          <circle cx="34" cy="62" r="7" fill="#ef4444" stroke="#560e51" strokeWidth="2" />
          <circle cx="86" cy="62" r="7" fill="#ef4444" stroke="#560e51" strokeWidth="2" />
        </svg>
      );
    case 'p2-7-surfboard':
      return (
        <svg viewBox="0 0 120 90" className="w-28 h-20 rounded-xl bg-sky-50">
          <path d="M0 64 Q30 50 60 64 T120 64 L120 90 L0 90 Z" fill="#0ea5e9" />
          <ellipse cx="60" cy="46" rx="14" ry="34" transform="rotate(28 60 46)" fill="#facc15" stroke="#560e51" strokeWidth="3" />
          <line x1="46" y1="70" x2="74" y2="22" stroke="#9b2c98" strokeWidth="3" />
        </svg>
      );
  }
};

export default function SATMockExam({
  progress,
  onSaveMockScore,
  isTeacherMode,
  genAlphaMode
}: SATMockExamProps) {
  const [activePaper, setActivePaper] = useState<1 | 2 | 3>(1);
  const [examMode, setExamMode] = useState<'practice' | 'exam'>('practice');
  const [timeLeft, setTimeLeft] = useState<number>(TOTAL_EXAM_SECONDS);
  const [isTimerRunning, setIsTimerRunning] = useState<boolean>(false);
  const [paperTimeSpent, setPaperTimeSpent] = useState<{ 1: number; 2: number; 3: number }>({ 1: 0, 2: 0, 3: 0 });
  const [fullExamSubmitted, setFullExamSubmitted] = useState<boolean>(false);
  const [isAutoSubmitted, setIsAutoSubmitted] = useState<boolean>(false);
  const [pacingAlert, setPacingAlert] = useState<{ message: string; targetPaper?: 1 | 2 | 3 } | null>(null);
  const [triggeredMilestones, setTriggeredMilestones] = useState<{ p1?: boolean; p2?: boolean; last5?: boolean }>({});

  // Paper 1 State (Q1–34)
  const [p1Answers, setP1Answers] = useState<{ [qId: string]: string }>({});
  const [p1Submitted, setP1Submitted] = useState<boolean>(false);

  // Paper 2 State (Q1–17)
  const [p2Answers, setP2Answers] = useState<{ [qId: string]: string }>({});
  const [p2Submitted, setP2Submitted] = useState<boolean>(false);
  const [audioRate, setAudioRate] = useState<number>(0.9);
  const [playingAudioId, setPlayingAudioId] = useState<string | null>(null);
  const [showTranscripts, setShowTranscripts] = useState<{ [id: string]: boolean }>({});

  // Paper 3 State (Q1–11 -> 20 Marks total)
  const [p3Anagrams, setP3Anagrams] = useState<{ [id: string]: string }>({});
  const [p3SentenceOrders, setP3SentenceOrders] = useState<{ [id: string]: string }>({});
  const [p3LineOrder, setP3LineOrder] = useState<string[]>(ASAS_PAPER_3_PART2_LINES.scrambledLines);
  const [p3PunctuationText, setP3PunctuationText] = useState<string>(ASAS_PAPER_3_PART3_PUNCTUATION.brokenMessage);
  const [p3ClozeWords, setP3ClozeWords] = useState<[string, string, string, string]>(['', '', '', '']);
  const [p3DialogueTurns, setP3DialogueTurns] = useState<{ [id: string]: string }>({});
  const [p3ShowSampleTurn, setP3ShowSampleTurn] = useState<{ [id: string]: boolean }>({});
  const [p3Submitted, setP3Submitted] = useState<boolean>(false);

  // Shared hints & immediate practice checks
  const [revealedHints, setRevealedHints] = useState<{ [id: string]: boolean }>({});
  const [checkedPractice, setCheckedPractice] = useState<{ [id: string]: boolean }>({});

  // Timer Effect: counts down shared 45:00 clock & tracks seconds spent on active paper
  useEffect(() => {
    if (!isTimerRunning || examMode !== 'exam' || fullExamSubmitted) return;
    const interval = setInterval(() => {
      setPaperTimeSpent((prev) => ({
        ...prev,
        [activePaper]: prev[activePaper] + 1
      }));
      setTimeLeft((prev) => {
        if (prev <= 1) {
          setIsTimerRunning(false);
          sound.playBuzzer();
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
    return () => clearInterval(interval);
  }, [isTimerRunning, examMode, fullExamSubmitted, activePaper]);

  // Pacing Milestone Checkpoints during the 45-minute 3-paper sprint
  useEffect(() => {
    if (examMode !== 'exam' || fullExamSubmitted || !isTimerRunning) return;
    if (timeLeft <= 25 * 60 && timeLeft > 13 * 60 && !triggeredMilestones.p1) {
      setTriggeredMilestones((prev) => ({ ...prev, p1: true }));
      if (activePaper === 1) {
        sound.playClick();
        setPacingAlert({
          message: '25:00 left (20 minutes used)! Checkpoint reached: move to Paper 2 (Listening) now to keep 12m for Listening and 13m for Writing.',
          targetPaper: 2
        });
      }
    } else if (timeLeft <= 13 * 60 && timeLeft > 5 * 60 && !triggeredMilestones.p2) {
      setTriggeredMilestones((prev) => ({ ...prev, p2: true }));
      if (activePaper !== 3) {
        sound.playClick();
        setPacingAlert({
          message: '13:00 left! Checkpoint reached: jump to Paper 3 (Writing) now so you have time for sentences, punctuation, and the guided interview.',
          targetPaper: 3
        });
      }
    } else if (timeLeft <= 5 * 60 && timeLeft > 0 && !triggeredMilestones.last5) {
      setTriggeredMilestones((prev) => ({ ...prev, last5: true }));
      sound.playClick();
      setPacingAlert({
        message: 'Final 5 Minutes! Check any blank answers across Papers 1–3 and click Finish & Grade All 3 Papers before 00:00.'
      });
    }
  }, [timeLeft, examMode, fullExamSubmitted, isTimerRunning, activePaper, triggeredMilestones]);

  const formatTime = (secs: number) => {
    const mins = Math.floor(secs / 60);
    const rem = secs % 60;
    return `${String(mins).padStart(2, '0')}:${String(rem).padStart(2, '0')}`;
  };

  const toggleHint = (id: string) => {
    setRevealedHints((prev) => ({ ...prev, [id]: !prev[id] }));
    sound.playClick();
  };

  const toggleCheck = (id: string) => {
    setCheckedPractice((prev) => ({ ...prev, [id]: !prev[id] }));
    sound.playClick();
  };

  const speakAudio = (id: string, text: string) => {
    if (playingAudioId === id) {
      humanVoice.stop();
      setPlayingAudioId(null);
      return;
    }
    humanVoice.speak(text, {
      rate: audioRate,
      onStart: () => setPlayingAudioId(id),
      onEnd: () => setPlayingAudioId(null)
    });
  };

  // ===========================================================================
  // SCORING HELPERS
  // ===========================================================================
  const scorePaper1 = () => {
    let score = 0;
    ASAS_PAPER_1_QUESTIONS.forEach((q) => {
      const userAns = (p1Answers[q.id] || '').trim().toLowerCase();
      if (userAns === q.correctAnswer.trim().toLowerCase()) score++;
    });
    return score;
  };

  const scorePaper2 = () => {
    let score = 0;
    ASAS_PAPER_2_QUESTIONS.forEach((q) => {
      const userAns = (p2Answers[q.id] || '').trim().toLowerCase();
      if (q.part === 3 && q.acceptedAnswers) {
        if (q.acceptedAnswers.map((a) => a.toLowerCase()).includes(userAns)) score++;
      } else if (userAns === q.correctAnswer.trim().toLowerCase()) {
        score++;
      }
    });
    return score;
  };

  const countWords = (text: string) => (text.trim() ? text.trim().split(/\s+/).length : 0);

  const scorePaper3 = () => {
    let score = 0;
    // Part 1: 4 anagrams (1 pt each = 4)
    ASAS_PAPER_3_PART1.forEach((item) => {
      if ((p3Anagrams[item.id] || '').trim().toLowerCase() === item.correctAnswer.toLowerCase()) score++;
    });
    // Part 2 Q5-7: 3 sentence orders (1 pt each = 3)
    ASAS_PAPER_3_PART2_SENTENCES.forEach((item) => {
      const cleanUser = (p3SentenceOrders[item.id] || '').trim().toLowerCase().replace(/\s+/g, ' ').replace(/[.?!]$/, '');
      const cleanTarget = item.correctSentence.trim().toLowerCase().replace(/\s+/g, ' ').replace(/[.?!]$/, '');
      if (cleanUser === cleanTarget) score++;
    });
    // Part 2 Q8: line ordering (2 pts: 6/6 exact = 2 pts, 3+ matching positions = 1 pt)
    let matchedLines = 0;
    p3LineOrder.forEach((line, idx) => {
      if (line === ASAS_PAPER_3_PART2_LINES.correctLineOrder[idx]) matchedLines++;
    });
    if (matchedLines === 6) score += 2;
    else if (matchedLines >= 3) score += 1;

    // Part 3 Q9: punctuation (3 pts: 1 per fixed snippet)
    ASAS_PAPER_3_PART3_PUNCTUATION.expectedSnippets.forEach((snippet) => {
      if (p3PunctuationText.includes(snippet)) score++;
    });

    // Part 3 Q10: cloze box (4 pts: 1 per gap)
    ASAS_PAPER_3_PART3_CLOZE.correctWords.forEach((word, idx) => {
      if ((p3ClozeWords[idx] || '').trim().toLowerCase() === word.toLowerCase()) score++;
    });

    // Part 4 Q11: 4 guided turns (4 pts: 1 pt per turn with >= 4 added words)
    ASAS_PAPER_3_PART4_DIALOGUE.turns.forEach((turn) => {
      if (countWords(p3DialogueTurns[turn.id] || '') >= 4) score++;
    });

    return score; // Total out of 20 Marks
  };

  const resetAllPapersState = () => {
    humanVoice.stop();
    setPlayingAudioId(null);
    setP1Answers({});
    setP1Submitted(false);
    setP2Answers({});
    setP2Submitted(false);
    setP3Anagrams({});
    setP3SentenceOrders({});
    setP3LineOrder(ASAS_PAPER_3_PART2_LINES.scrambledLines);
    setP3PunctuationText(ASAS_PAPER_3_PART3_PUNCTUATION.brokenMessage);
    setP3ClozeWords(['', '', '', '']);
    setP3DialogueTurns({});
    setP3Submitted(false);
    setCheckedPractice({});
    setRevealedHints({});
    setShowTranscripts({});
    setFullExamSubmitted(false);
    setIsAutoSubmitted(false);
    setPacingAlert(null);
    setTriggeredMilestones({});
    setPaperTimeSpent({ 1: 0, 2: 0, 3: 0 });
    setTimeLeft(TOTAL_EXAM_SECONDS);
  };

  const startFullTimedTest = () => {
    sound.playClick();
    resetAllPapersState();
    setExamMode('exam');
    setActivePaper(1);
    setIsTimerRunning(true);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const submitAllThreePapers = (auto = false) => {
    const s1 = scorePaper1();
    const s2 = scorePaper2();
    const s3 = scorePaper3();
    humanVoice.stop();
    setPlayingAudioId(null);
    setP1Submitted(true);
    setP2Submitted(true);
    setP3Submitted(true);
    setFullExamSubmitted(true);
    setIsAutoSubmitted(auto);
    setIsTimerRunning(false);
    setPacingAlert(null);
    onSaveMockScore(1, s1, 34);
    onSaveMockScore(2, s2, 17);
    onSaveMockScore(3, s3, 20);
    if (!auto) sound.playFanfare();
    if (s1 + s2 + s3 >= 50) confetti({ particleCount: 110, spread: 75, origin: { y: 0.6 } });
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // Auto-submit all 3 papers if 45-minute countdown reaches 00:00
  useEffect(() => {
    if (examMode === 'exam' && timeLeft === 0 && !fullExamSubmitted) {
      submitAllThreePapers(true);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [examMode, timeLeft, fullExamSubmitted]);

  const handleSubmitPaper = () => {
    if (examMode === 'exam') {
      submitAllThreePapers(false);
      return;
    }
    if (activePaper === 1) {
      const s = scorePaper1();
      setP1Submitted(true);
      onSaveMockScore(1, s, 34);
      sound.playFanfare();
      if (s >= 25) confetti({ particleCount: 90, spread: 70, origin: { y: 0.6 } });
    } else if (activePaper === 2) {
      const s = scorePaper2();
      setP2Submitted(true);
      onSaveMockScore(2, s, 17);
      sound.playFanfare();
      if (s >= 13) confetti({ particleCount: 90, spread: 70, origin: { y: 0.6 } });
    } else {
      const s = scorePaper3();
      setP3Submitted(true);
      onSaveMockScore(3, s, 20);
      sound.playFanfare();
      if (s >= 15) confetti({ particleCount: 90, spread: 70, origin: { y: 0.6 } });
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleResetPaper = () => {
    sound.playClick();
    if (examMode === 'exam') {
      startFullTimedTest();
      return;
    }
    if (activePaper === 1) {
      setP1Answers({});
      setP1Submitted(false);
    } else if (activePaper === 2) {
      setP2Answers({});
      setP2Submitted(false);
      humanVoice.stop();
      setPlayingAudioId(null);
    } else {
      setP3Anagrams({});
      setP3SentenceOrders({});
      setP3LineOrder(ASAS_PAPER_3_PART2_LINES.scrambledLines);
      setP3PunctuationText(ASAS_PAPER_3_PART3_PUNCTUATION.brokenMessage);
      setP3ClozeWords(['', '', '', '']);
      setP3DialogueTurns({});
      setP3Submitted(false);
    }
    setCheckedPractice({});
    setRevealedHints({});
  };

  // Helper to move Paper 3 Q8 line strip
  const moveLine = (idx: number, dir: -1 | 1) => {
    const target = idx + dir;
    if (target < 0 || target >= p3LineOrder.length) return;
    const next = [...p3LineOrder];
    const tmp = next[idx];
    next[idx] = next[target];
    next[target] = tmp;
    setP3LineOrder(next);
    sound.playClick();
  };

  // Helper to place Paper 3 Q10 word into first empty slot (or replace clicked slot)
  const handlePickClozeWord = (word: string) => {
    if (word === ASAS_PAPER_3_PART3_CLOZE.usedExampleWord) return;
    sound.playClick();
    setP3ClozeWords((prev) => {
      const existingIdx = prev.indexOf(word);
      if (existingIdx !== -1) {
        const next = [...prev] as [string, string, string, string];
        next[existingIdx] = '';
        return next;
      }
      const emptyIdx = prev.findIndex((w) => !w);
      if (emptyIdx === -1) return prev;
      const next = [...prev] as [string, string, string, string];
      next[emptyIdx] = word;
      return next;
    });
  };

  const p1Score = p1Submitted ? scorePaper1() : null;
  const p2Score = p2Submitted ? scorePaper2() : null;
  const p3Score = p3Submitted ? scorePaper3() : null;

  const p1AnsweredCount = ASAS_PAPER_1_QUESTIONS.filter((q) => (p1Answers[q.id] || '').trim().length > 0).length;
  const p2AnsweredCount = ASAS_PAPER_2_QUESTIONS.filter((q) => (p2Answers[q.id] || '').trim().length > 0).length;
  const p3AnsweredCount =
    ASAS_PAPER_3_PART1.filter((item) => (p3Anagrams[item.id] || '').trim().length > 0).length +
    ASAS_PAPER_3_PART2_SENTENCES.filter((item) => (p3SentenceOrders[item.id] || '').trim().length > 0).length +
    (p3LineOrder.join('|') !== ASAS_PAPER_3_PART2_LINES.scrambledLines.join('|') ? 1 : 0) +
    (p3PunctuationText !== ASAS_PAPER_3_PART3_PUNCTUATION.brokenMessage ? 1 : 0) +
    (p3ClozeWords.some(Boolean) ? 1 : 0) +
    (ASAS_PAPER_3_PART4_DIALOGUE.turns.some((t) => (p3DialogueTurns[t.id] || '').trim().length > 0) ? 1 : 0);

  const switchPaper = (paper: 1 | 2 | 3) => {
    setActivePaper(paper);
    setPacingAlert(null);
    humanVoice.stop();
    setPlayingAudioId(null);
    sound.playClick();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // ===========================================================================
  // RENDER NOTICE FRAME FOR PAPER 1 PART 2
  // ===========================================================================
  const renderNoticeFrame = (frame: string | undefined, text: string | undefined) => {
    if (!text) return null;
    switch (frame) {
      case 'phone':
        return (
          <div className="max-w-xs mx-auto bg-slate-900 text-white rounded-3xl p-3 border-4 border-slate-700 shadow-md">
            <div className="w-12 h-1.5 bg-slate-700 rounded-full mx-auto mb-2" />
            <div className="bg-sky-50 text-slate-900 rounded-2xl p-3.5 text-xs font-bold whitespace-pre-line border border-sky-200">
              {text}
            </div>
          </div>
        );
      case 'monitor':
        return (
          <div className="max-w-sm mx-auto bg-slate-800 rounded-2xl p-3 border-4 border-slate-600 shadow-md">
            <div className="bg-emerald-50 text-emerald-950 rounded-xl p-3.5 text-xs font-mono font-bold whitespace-pre-line border border-emerald-300">
              {text}
            </div>
          </div>
        );
      case 'poster':
        return (
          <div className="max-w-sm mx-auto bg-amber-100 text-amber-950 rounded-xl p-4 border-3 border-amber-700 shadow-md text-center text-xs font-bold whitespace-pre-line">
            {text}
          </div>
        );
      case 'board':
        return (
          <div className="max-w-sm mx-auto bg-emerald-900 text-white rounded-xl p-4 border-4 border-amber-700 shadow-md text-xs font-bold whitespace-pre-line">
            {text}
          </div>
        );
      default:
        return (
          <div className="max-w-sm mx-auto bg-[#fefaf0] text-slate-900 rounded-xl p-4 border-2 border-dashed border-[#560e51] shadow-sm text-xs font-bold whitespace-pre-line">
            {text}
          </div>
        );
    }
  };

  return (
    <div className="space-y-6">
      {/* TOP HEADER & PAPER SWITCHER */}
      <div className="bg-white rounded-[32px] p-6 sm:p-8 border-4 border-[#560e51] shadow-[8px_8px_0px_0px_#560e51] space-y-5">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          <div>
            <div className="flex flex-wrap items-center gap-2">
              <span className="text-xs font-black uppercase tracking-widest text-[#9b2c98] font-mono bg-[#fdf2fe] px-3 py-1 rounded-full border border-[#9b2c98]">
                SD Auliya Stage 4 ASAS Parallel Mock
              </span>
              <span className="text-xs font-mono font-black text-[#43780a] bg-lime-100 px-3 py-1 rounded-full border border-lime-500">
                Units 1–5 · Papers 1–3
              </span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-black text-slate-950 uppercase tracking-tight mt-2">
              Final Semester ASAS Mock Assessment 📝
            </h2>
            <p className="text-xs sm:text-sm font-bold text-slate-600 mt-1">
              {genAlphaMode
                ? 'Brand-new parallel questions crafted to match the exact format of Paper 1, Paper 2, and Paper 3!'
                : 'Practice or simulate all three Cambridge Stage 4 ASAS papers with fresh, structurally identical questions.'}
            </p>
          </div>

          {/* Mode & Timer Controls */}
          <div className="flex flex-wrap items-center gap-2 shrink-0">
            <div className="bg-fuchsia-50 p-1 rounded-xl border-2 border-[#560e51] flex gap-1">
              <button
                onClick={() => {
                  setExamMode('practice');
                  setIsTimerRunning(false);
                  setPacingAlert(null);
                  sound.playClick();
                }}
                className={`px-3 py-1.5 rounded-lg text-xs font-black uppercase cursor-pointer ${
                  examMode === 'practice' ? 'bg-[#9b2c98] text-white' : 'text-[#560e51]'
                }`}
              >
                Practice + Hints
              </button>
              <button
                onClick={startFullTimedTest}
                className={`px-3 py-1.5 rounded-lg text-xs font-black uppercase cursor-pointer ${
                  examMode === 'exam' ? 'bg-[#560e51] text-[#78c222]' : 'text-[#560e51]'
                }`}
              >
                45m 3-Paper Timed Test
              </button>
            </div>

            {examMode === 'exam' && (
              <>
                <div
                  className={`px-3.5 py-2 rounded-xl border-2 border-[#560e51] font-mono font-black text-xs flex items-center gap-1.5 ${
                    timeLeft <= 5 * 60 ? 'bg-rose-100 text-rose-800 animate-pulse' : 'bg-amber-100 text-[#560e51]'
                  }`}
                >
                  <Clock className="h-4 w-4" />
                  <span>{formatTime(timeLeft)} / 45:00</span>
                </div>
                {!fullExamSubmitted && (
                  <button
                    onClick={() => {
                      setIsTimerRunning((r) => !r);
                      sound.playClick();
                    }}
                    className="px-3 py-2 bg-white hover:bg-fuchsia-50 text-[#560e51] font-black text-xs uppercase rounded-xl border-2 border-[#560e51] flex items-center gap-1 cursor-pointer"
                  >
                    {isTimerRunning ? <Pause className="h-3.5 w-3.5" /> : <Play className="h-3.5 w-3.5" />}
                    <span>{isTimerRunning ? 'Pause' : 'Resume'}</span>
                  </button>
                )}
              </>
            )}

            <button
              onClick={handleResetPaper}
              className="px-3 py-2 bg-white hover:bg-rose-50 text-rose-700 font-black text-xs uppercase rounded-xl border-2 border-rose-300 flex items-center gap-1 cursor-pointer"
            >
              <RotateCcw className="h-3.5 w-3.5" />
              <span>{examMode === 'exam' ? 'Restart 45m Test' : 'Reset Paper'}</span>
            </button>
          </div>
        </div>

        {/* 45-MINUTE TIME MANAGEMENT BAR (ACTIVE IN 45M 3-PAPER TIMED TEST) */}
        {examMode === 'exam' && (
          <div className="p-4 bg-[#fefaf0] rounded-2xl border-3 border-[#560e51] space-y-3">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div>
                <span className="text-[11px] font-mono font-black uppercase text-[#9b2c98]">
                  ⏱️ 1-Day Exam Time Manager (45 Minutes Total Across All 3 Papers)
                </span>
                <p className="text-xs font-bold text-slate-700">
                  Suggested Pace: <strong>20m Paper 1</strong> → <strong>12m Paper 2</strong> → <strong>13m Paper 3</strong>. Click any paper card below to switch without losing your answers or timer!
                </p>
              </div>
              {!fullExamSubmitted && (
                <button
                  onClick={() => submitAllThreePapers(false)}
                  className="px-4 py-2 bg-[#78c222] hover:bg-[#68ab1c] text-[#560e51] font-black text-xs uppercase rounded-xl border-2 border-[#560e51] shadow-[2px_2px_0px_0px_#560e51] cursor-pointer flex items-center gap-1.5 shrink-0"
                >
                  <FileCheck2 className="h-4 w-4" />
                  <span>Finish &amp; Grade All 3 Papers (71)</span>
                </button>
              )}
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-2.5">
              {([
                { paper: 1 as const, label: 'Paper 1 · Reading', answered: p1AnsweredCount, total: 34, target: PAPER_TARGET_SECONDS[1], targetLabel: '20:00' },
                { paper: 2 as const, label: 'Paper 2 · Listening', answered: p2AnsweredCount, total: 17, target: PAPER_TARGET_SECONDS[2], targetLabel: '12:00' },
                { paper: 3 as const, label: 'Paper 3 · Writing', answered: p3AnsweredCount, total: 11, target: PAPER_TARGET_SECONDS[3], targetLabel: '13:00' }
              ]).map((item) => {
                const spent = paperTimeSpent[item.paper];
                const pct = Math.min(100, Math.round((spent / item.target) * 100));
                const overBudget = spent > item.target;
                const nearBudget = spent >= item.target * 0.8 && !overBudget;
                return (
                  <button
                    key={item.paper}
                    type="button"
                    onClick={() => switchPaper(item.paper)}
                    className={`p-3 rounded-xl border-2 text-left cursor-pointer transition-all space-y-1.5 ${
                      activePaper === item.paper
                        ? 'bg-white border-[#560e51] ring-2 ring-[#9b2c98]'
                        : 'bg-white/70 border-[#560e51]/40 hover:border-[#560e51]'
                    }`}
                  >
                    <div className="flex items-center justify-between text-xs font-black text-[#560e51]">
                      <span>{item.label}</span>
                      <span className="font-mono text-[11px] bg-fuchsia-50 px-2 py-0.5 rounded border border-[#560e51]/30">
                        {item.answered}/{item.total} done
                      </span>
                    </div>
                    <div className="flex items-center justify-between text-[11px] font-mono font-bold">
                      <span className={overBudget ? 'text-rose-700 font-black' : nearBudget ? 'text-amber-700' : 'text-slate-600'}>
                        Used: {formatTime(spent)} / {item.targetLabel}
                      </span>
                      <span className={overBudget ? 'text-rose-700 font-black' : nearBudget ? 'text-amber-700' : 'text-emerald-700'}>
                        {overBudget ? 'Move On!' : nearBudget ? 'Wrap Up' : 'On Pace'}
                      </span>
                    </div>
                    <div className="w-full h-2 bg-slate-200 rounded-full overflow-hidden">
                      <div
                        className={`h-full transition-all ${overBudget ? 'bg-rose-500' : nearBudget ? 'bg-amber-400' : 'bg-[#78c222]'}`}
                        style={{ width: `${pct}%` }}
                      />
                    </div>
                  </button>
                );
              })}
            </div>

            {pacingAlert && (
              <div className="p-3 bg-amber-100 border-2 border-[#560e51] rounded-xl flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                <div className="flex items-center gap-2 text-xs font-black text-[#560e51]">
                  <AlertTriangle className="h-4 w-4 text-amber-700 shrink-0" />
                  <span>{pacingAlert.message}</span>
                </div>
                <div className="flex items-center gap-2 shrink-0">
                  {pacingAlert.targetPaper && (
                    <button
                      type="button"
                      onClick={() => switchPaper(pacingAlert.targetPaper!)}
                      className="px-3 py-1.5 bg-[#560e51] text-[#78c222] text-xs font-black uppercase rounded-lg cursor-pointer"
                    >
                      Go to Paper {pacingAlert.targetPaper} →
                    </button>
                  )}
                  <button
                    type="button"
                    onClick={() => setPacingAlert(null)}
                    className="px-2.5 py-1.5 bg-white text-[#560e51] text-xs font-black rounded-lg border border-[#560e51] cursor-pointer"
                  >
                    Dismiss
                  </button>
                </div>
              </div>
            )}
          </div>
        )}

        {/* 3 PAPER SELECTOR TABS */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-3 pt-2">
          <button
            onClick={() => switchPaper(1)}
            className={`p-4 rounded-2xl border-3 border-[#560e51] text-left cursor-pointer transition-all flex items-center justify-between ${
              activePaper === 1
                ? 'bg-[#9b2c98] text-white shadow-[4px_4px_0px_0px_#560e51]'
                : 'bg-[#fefaf0] text-[#560e51] hover:bg-fuchsia-50'
            }`}
          >
            <div>
              <span className={`text-[10px] font-mono font-black uppercase block ${activePaper === 1 ? 'text-lime-200' : 'text-[#9b2c98]'}`}>
                Reading &amp; Usage · ~20m target
              </span>
              <span className="text-base font-black uppercase flex items-center gap-1.5">
                <BookOpen className="h-4 w-4" /> Paper 1 (34 Marks)
              </span>
            </div>
            {(p1Score !== null || (progress.paper1Score !== undefined && progress.paper1Score !== null)) && (
              <span className="px-2.5 py-1 bg-[#78c222] text-[#560e51] font-mono font-black text-xs rounded-lg border border-[#560e51]">
                {p1Score !== null ? p1Score : progress.paper1Score}/34
              </span>
            )}
          </button>

          <button
            onClick={() => switchPaper(2)}
            className={`p-4 rounded-2xl border-3 border-[#560e51] text-left cursor-pointer transition-all flex items-center justify-between ${
              activePaper === 2
                ? 'bg-[#78c222] text-[#560e51] shadow-[4px_4px_0px_0px_#560e51]'
                : 'bg-[#fefaf0] text-[#560e51] hover:bg-lime-50'
            }`}
          >
            <div>
              <span className={`text-[10px] font-mono font-black uppercase block ${activePaper === 2 ? 'text-[#560e51]' : 'text-[#43780a]'}`}>
                Listening · ~12m target
              </span>
              <span className="text-base font-black uppercase flex items-center gap-1.5">
                <Headphones className="h-4 w-4" /> Paper 2 (17 Marks)
              </span>
            </div>
            {(p2Score !== null || (progress.paper2Score !== undefined && progress.paper2Score !== null)) && (
              <span className="px-2.5 py-1 bg-[#560e51] text-white font-mono font-black text-xs rounded-lg border border-[#560e51]">
                {p2Score !== null ? p2Score : progress.paper2Score}/17
              </span>
            )}
          </button>

          <button
            onClick={() => switchPaper(3)}
            className={`p-4 rounded-2xl border-3 border-[#560e51] text-left cursor-pointer transition-all flex items-center justify-between ${
              activePaper === 3
                ? 'bg-[#560e51] text-white shadow-[4px_4px_0px_0px_#78c222]'
                : 'bg-[#fefaf0] text-[#560e51] hover:bg-amber-50'
            }`}
          >
            <div>
              <span className={`text-[10px] font-mono font-black uppercase block ${activePaper === 3 ? 'text-[#78c222]' : 'text-amber-700'}`}>
                Writing · ~13m target
              </span>
              <span className="text-base font-black uppercase flex items-center gap-1.5">
                <PenTool className="h-4 w-4" /> Paper 3 (20 Marks)
              </span>
            </div>
            {(p3Score !== null || (progress.paper3Score !== undefined && progress.paper3Score !== null)) && (
              <span className="px-2.5 py-1 bg-[#78c222] text-[#560e51] font-mono font-black text-xs rounded-lg border border-white">
                {p3Score !== null ? p3Score : progress.paper3Score}/20
              </span>
            )}
          </button>
        </div>

        {/* COMBINED 45-MINUTE 3-PAPER REPORT CARD (EXAM MODE) */}
        {examMode === 'exam' && fullExamSubmitted && (
          <motion.div
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            className="p-5 sm:p-6 bg-lime-100 rounded-2xl border-3 border-[#560e51] shadow-[5px_5px_0px_0px_#560e51] space-y-4"
          >
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div className="flex items-center gap-3">
                <Award className="h-10 w-10 text-[#560e51] shrink-0" />
                <div>
                  <span className="text-[11px] font-mono font-black uppercase text-[#43780a]">
                    {isAutoSubmitted ? "Time's Up! 45:00 Auto-Submitted" : '45-Minute 3-Paper Test Complete!'}
                  </span>
                  <h3 className="text-xl font-black text-[#560e51] uppercase">
                    Total Score: {(p1Score || 0) + (p2Score || 0) + (p3Score || 0)} / 71 Marks ({Math.round((((p1Score || 0) + (p2Score || 0) + (p3Score || 0)) / 71) * 100)}%)
                  </h3>
                  <p className="text-xs font-bold text-slate-800">
                    Total Time Used: <strong>{formatTime(TOTAL_EXAM_SECONDS - timeLeft)}</strong> out of 45:00. Switch papers above to review every answer!
                  </p>
                </div>
              </div>
              <button
                onClick={startFullTimedTest}
                className="px-4 py-2.5 bg-[#560e51] text-[#78c222] font-black text-xs uppercase rounded-xl cursor-pointer shrink-0"
              >
                New 45m Timed Attempt
              </button>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              <div className="p-3 bg-white rounded-xl border-2 border-[#560e51] text-xs font-bold">
                <span className="text-[#9b2c98] font-black uppercase block">Paper 1 · Reading</span>
                <div className="text-lg font-black text-[#560e51] font-mono">{p1Score}/34</div>
                <div className="text-[11px] text-slate-600">Time: {formatTime(paperTimeSpent[1])} (Target 20:00)</div>
              </div>
              <div className="p-3 bg-white rounded-xl border-2 border-[#560e51] text-xs font-bold">
                <span className="text-[#43780a] font-black uppercase block">Paper 2 · Listening</span>
                <div className="text-lg font-black text-[#560e51] font-mono">{p2Score}/17</div>
                <div className="text-[11px] text-slate-600">Time: {formatTime(paperTimeSpent[2])} (Target 12:00)</div>
              </div>
              <div className="p-3 bg-white rounded-xl border-2 border-[#560e51] text-xs font-bold">
                <span className="text-amber-700 font-black uppercase block">Paper 3 · Writing</span>
                <div className="text-lg font-black text-[#560e51] font-mono">{p3Score}/20</div>
                <div className="text-[11px] text-slate-600">Time: {formatTime(paperTimeSpent[3])} (Target 13:00)</div>
              </div>
            </div>

            <p className="text-xs font-bold bg-white/90 p-3 rounded-xl border border-[#560e51]/30 text-[#560e51]">
              ⏱️ <strong>Pacing Coach Tip:</strong>{' '}
              {paperTimeSpent[1] > PAPER_TARGET_SECONDS[1] + 120
                ? 'You spent over 22 minutes on Paper 1. On exam day, move briskly through Parts 1–3 (~8 mins) so Paper 2 and Paper 3 do not feel rushed!'
                : p3AnsweredCount < 11
                ? 'Try reaching Paper 3 with at least 13 minutes left on the clock so you have time to finish the word-box cloze and 4-turn guided dialogue.'
                : 'Great time management across all three papers! Stick to your 20m / 12m / 13m rhythm on exam day.'}
            </p>
          </motion.div>
        )}

        {/* RESULT BANNER FOR SINGLE PAPER IN PRACTICE MODE */}
        {examMode === 'practice' && ((activePaper === 1 && p1Submitted) || (activePaper === 2 && p2Submitted) || (activePaper === 3 && p3Submitted)) && (
          <motion.div
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            className="p-5 bg-lime-100 rounded-2xl border-3 border-[#560e51] shadow-[4px_4px_0px_0px_#560e51] flex flex-col sm:flex-row items-center justify-between gap-4"
          >
            <div className="flex items-center gap-3">
              <Award className="h-9 w-9 text-[#560e51] shrink-0" />
              <div>
                <h3 className="text-lg font-black text-[#560e51] uppercase">
                  Paper {activePaper} Graded!
                </h3>
                <p className="text-xs font-bold text-slate-800">
                  {activePaper === 1 && `You scored ${p1Score} out of 34 marks (${Math.round(((p1Score || 0) / 34) * 100)}%). Review all explanations below!`}
                  {activePaper === 2 && `You scored ${p2Score} out of 17 marks (${Math.round(((p2Score || 0) / 17) * 100)}%). Review audio transcripts below!`}
                  {activePaper === 3 && `You scored ${p3Score} out of 20 marks (${Math.round(((p3Score || 0) / 20) * 100)}%). Review answers below!`}
                </p>
              </div>
            </div>
            <button
              onClick={handleResetPaper}
              className="px-4 py-2 bg-[#560e51] text-[#78c222] font-black text-xs uppercase rounded-xl cursor-pointer"
            >
              Retake Paper {activePaper}
            </button>
          </motion.div>
        )}
      </div>

      {/* =====================================================================
          PAPER 1: READING AND USAGE (34 QUESTIONS, PARTS 1–6)
          ===================================================================== */}
      {activePaper === 1 && (
        <div className="space-y-6">
          {/* PART 1: Q1–5 */}
          <section className="bg-white rounded-[28px] p-6 border-4 border-[#560e51] shadow-[6px_6px_0px_0px_#560e51] space-y-4">
            <div className="border-b-2 border-fuchsia-100 pb-3">
              <span className="text-xs font-mono font-black uppercase text-[#9b2c98]">Paper 1 · Part 1 (Questions 1–5)</span>
              <h3 className="text-xl font-black text-[#560e51] uppercase">Look at the picture clues and spell the missing word</h3>
            </div>

            {/* Example 0 */}
            <div className="p-3 bg-fuchsia-50 rounded-xl border-2 border-[#560e51]/40 text-xs font-bold text-slate-700">
              <strong>Example (0):</strong> You use a wooden b <span className="underline">r</span> <span className="underline">i</span> <span className="underline">d</span> <span className="underline">g</span> e to cross a mountain river. → <strong>bridge</strong>
            </div>

            <div className="space-y-4">
              {ASAS_PAPER_1_QUESTIONS.filter((q) => q.part === 1).map((q) => {
                const val = p1Answers[q.id] || '';
                const showFeedback = p1Submitted || checkedPractice[q.id];
                const isCorrect = val.trim().toLowerCase() === q.correctAnswer.toLowerCase();
                return (
                  <div key={q.id} className="p-4 bg-[#fefaf0] rounded-2xl border-2 border-[#560e51] space-y-3">
                    <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4">
                      {q.visualClue && <VisualArtRenderer type={q.visualClue} />}
                      <div className="flex-1 space-y-2">
                        <p className="text-sm font-black text-slate-900">
                          {q.number}. {q.question}
                        </p>
                        <div className="flex flex-wrap items-center gap-2">
                          <span className="font-mono text-xs font-black bg-white px-2.5 py-1 rounded-lg border border-[#560e51]/40 text-[#9b2c98]">
                            Pattern: {q.pattern}
                          </span>
                          <input
                            type="text"
                            disabled={p1Submitted}
                            value={val}
                            onChange={(e) => setP1Answers((prev) => ({ ...prev, [q.id]: e.target.value }))}
                            placeholder="Type full word..."
                            className="px-3 py-1.5 bg-white border-2 border-[#560e51] rounded-xl text-sm font-mono font-black text-slate-950 focus:outline-none w-48"
                          />
                          {examMode === 'practice' && !p1Submitted && (
                            <>
                              <button
                                onClick={() => toggleCheck(q.id)}
                                className="px-3 py-1.5 bg-[#78c222] text-[#560e51] text-xs font-black uppercase rounded-lg border border-[#560e51] cursor-pointer"
                              >
                                Check
                              </button>
                              <button
                                onClick={() => toggleHint(q.id)}
                                className="px-2.5 py-1.5 bg-amber-100 text-[#560e51] text-xs font-black rounded-lg border border-[#560e51] cursor-pointer"
                              >
                                Hint 💡
                              </button>
                            </>
                          )}
                        </div>
                      </div>
                    </div>
                    {revealedHints[q.id] && <p className="text-xs font-bold text-amber-800 bg-amber-50 p-2 rounded-lg">💡 {q.hint}</p>}
                    {showFeedback && (
                      <div className={`p-2.5 rounded-xl text-xs font-bold flex items-center gap-2 ${isCorrect ? 'bg-emerald-100 text-emerald-900' : 'bg-rose-100 text-rose-900'}`}>
                        {isCorrect ? <CheckCircle2 className="h-4 w-4 shrink-0" /> : <XCircle className="h-4 w-4 shrink-0" />}
                        <span>{isCorrect ? 'Correct!' : `Answer: ${q.correctAnswer}.`} {q.explanation}</span>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </section>

          {/* PART 2: Q6–12 */}
          <section className="bg-white rounded-[28px] p-6 border-4 border-[#560e51] shadow-[6px_6px_0px_0px_#560e51] space-y-4">
            <div className="border-b-2 border-fuchsia-100 pb-3">
              <span className="text-xs font-mono font-black uppercase text-[#9b2c98]">Paper 1 · Part 2 (Questions 6–12)</span>
              <h3 className="text-xl font-black text-[#560e51] uppercase">Read the notices and messages, then choose A, B, or C</h3>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {ASAS_PAPER_1_QUESTIONS.filter((q) => q.part === 2).map((q) => {
                const picked = p1Answers[q.id] || '';
                const showFeedback = p1Submitted || checkedPractice[q.id];
                const isCorrect = picked === q.correctAnswer;
                return (
                  <div key={q.id} className="p-4 bg-[#fefaf0] rounded-2xl border-2 border-[#560e51] space-y-3 flex flex-col justify-between">
                    <div className="space-y-3">
                      <div className="flex justify-between items-center">
                        <span className="text-xs font-mono font-black text-[#9b2c98]">Question {q.number}</span>
                        {examMode === 'practice' && !p1Submitted && (
                          <button onClick={() => toggleHint(q.id)} className="text-[11px] font-black text-amber-800 hover:underline cursor-pointer">
                            Hint 💡
                          </button>
                        )}
                      </div>
                      {renderNoticeFrame(q.noticeFrame, q.noticeText)}
                      <p className="text-sm font-black text-slate-900">{q.question}</p>
                      <div className="space-y-1.5">
                        {q.options?.map((opt) => {
                          const isSelected = picked === opt;
                          let cls = 'bg-white text-slate-800 border-[#560e51]/40 hover:border-[#560e51]';
                          if (showFeedback && opt === q.correctAnswer) cls = 'bg-emerald-100 text-emerald-950 border-emerald-600';
                          else if (showFeedback && isSelected && opt !== q.correctAnswer) cls = 'bg-rose-100 text-rose-950 border-rose-600';
                          else if (isSelected) cls = 'bg-[#9b2c98] text-white border-[#560e51]';
                          return (
                            <button
                              key={opt}
                              disabled={p1Submitted}
                              onClick={() => {
                                setP1Answers((prev) => ({ ...prev, [q.id]: opt }));
                                if (examMode === 'practice') setCheckedPractice((prev) => ({ ...prev, [q.id]: true }));
                                sound.playClick();
                              }}
                              className={`w-full text-left p-2.5 rounded-xl border-2 text-xs font-bold cursor-pointer transition-all ${cls}`}
                            >
                              {opt}
                            </button>
                          );
                        })}
                      </div>
                    </div>
                    <div>
                      {revealedHints[q.id] && <p className="text-xs font-bold text-amber-800 bg-amber-50 p-2 rounded-lg mt-2">💡 {q.hint}</p>}
                      {showFeedback && (
                        <p className={`text-[11px] font-bold p-2 rounded-lg mt-2 ${isCorrect ? 'bg-emerald-50 text-emerald-900' : 'bg-rose-50 text-rose-900'}`}>
                          {isCorrect ? '✅ ' : '❌ '} {q.explanation}
                        </p>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          </section>

          {/* PART 3: Q13–17 */}
          <section className="bg-white rounded-[28px] p-6 border-4 border-[#560e51] shadow-[6px_6px_0px_0px_#560e51] space-y-4">
            <div className="border-b-2 border-fuchsia-100 pb-3">
              <span className="text-xs font-mono font-black uppercase text-[#9b2c98]">Paper 1 · Part 3 (Questions 13–17)</span>
              <h3 className="text-xl font-black text-[#560e51] uppercase">Complete the five conversations</h3>
            </div>
            <div className="p-3 bg-fuchsia-50 rounded-xl border border-fuchsia-200 text-xs font-bold text-slate-700">
              <strong>Example (0):</strong> Why didn&apos;t you come to Eco-Club? → <strong>A. I had to help my grandfather.</strong>
            </div>

            <div className="space-y-3">
              {ASAS_PAPER_1_QUESTIONS.filter((q) => q.part === 3).map((q) => {
                const picked = p1Answers[q.id] || '';
                const showFeedback = p1Submitted || checkedPractice[q.id];
                const isCorrect = picked === q.correctAnswer;
                return (
                  <div key={q.id} className="p-4 bg-[#fefaf0] rounded-2xl border-2 border-[#560e51] space-y-2.5">
                    <div className="flex justify-between items-start gap-2">
                      <p className="text-sm font-black text-slate-950">{q.number}. &ldquo;{q.question}&rdquo;</p>
                      {examMode === 'practice' && !p1Submitted && (
                        <button onClick={() => toggleHint(q.id)} className="text-xs font-black text-amber-800 shrink-0 cursor-pointer">Hint 💡</button>
                      )}
                    </div>
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
                      {q.options?.map((opt) => {
                        const isSelected = picked === opt;
                        let cls = 'bg-white text-slate-800 border-[#560e51]/40 hover:border-[#560e51]';
                        if (showFeedback && opt === q.correctAnswer) cls = 'bg-emerald-100 text-emerald-950 border-emerald-600';
                        else if (showFeedback && isSelected && opt !== q.correctAnswer) cls = 'bg-rose-100 text-rose-950 border-rose-600';
                        else if (isSelected) cls = 'bg-[#9b2c98] text-white border-[#560e51]';
                        return (
                          <button
                            key={opt}
                            disabled={p1Submitted}
                            onClick={() => {
                              setP1Answers((prev) => ({ ...prev, [q.id]: opt }));
                              if (examMode === 'practice') setCheckedPractice((prev) => ({ ...prev, [q.id]: true }));
                              sound.playClick();
                            }}
                            className={`text-left p-2.5 rounded-xl border-2 text-xs font-bold cursor-pointer ${cls}`}
                          >
                            {opt}
                          </button>
                        );
                      })}
                    </div>
                    {revealedHints[q.id] && <p className="text-xs font-bold text-amber-800 bg-amber-50 p-2 rounded-lg">💡 {q.hint}</p>}
                    {showFeedback && (
                      <p className={`text-xs font-bold p-2 rounded-lg ${isCorrect ? 'bg-emerald-50 text-emerald-900' : 'bg-rose-50 text-rose-900'}`}>
                        {isCorrect ? '✅ ' : '❌ '} {q.explanation}
                      </p>
                    )}
                  </div>
                );
              })}
            </div>
          </section>

          {/* PART 4: Q18–24 */}
          <section className="bg-white rounded-[28px] p-6 border-4 border-[#560e51] shadow-[6px_6px_0px_0px_#560e51] space-y-4">
            <div className="border-b-2 border-fuchsia-100 pb-3">
              <span className="text-xs font-mono font-black uppercase text-[#9b2c98]">Paper 1 · Part 4 (Questions 18–24)</span>
              <h3 className="text-xl font-black text-[#560e51] uppercase">Choose the best word (A, B, or C) for each space</h3>
            </div>

            <div className="p-5 bg-[#fefaf0] rounded-2xl border-3 border-[#560e51] space-y-2">
              <h4 className="text-base font-black text-[#560e51] uppercase">{ASAS_PAPER_1_PART4_TEXT.title}</h4>
              <p className="text-xs sm:text-sm font-semibold text-slate-800 whitespace-pre-line leading-relaxed">
                {ASAS_PAPER_1_PART4_TEXT.text}
              </p>
              <p className="text-xs font-bold text-[#9b2c98] pt-1">
                Example (0): A. deciding · <strong>B. decided ✓</strong> · C. decide
              </p>
            </div>

            <div className="space-y-2.5">
              {ASAS_PAPER_1_QUESTIONS.filter((q) => q.part === 4).map((q) => {
                const picked = p1Answers[q.id] || '';
                const showFeedback = p1Submitted || checkedPractice[q.id];
                const isCorrect = picked === q.correctAnswer;
                return (
                  <div key={q.id} className="p-3 bg-[#fefaf0] rounded-xl border-2 border-[#560e51]/50 space-y-2">
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                      <span className="text-xs font-black text-slate-900 w-24 shrink-0">Gap ({q.number})</span>
                      <div className="grid grid-cols-3 gap-2 flex-1">
                        {q.options?.map((opt, idx) => {
                          const letter = ['A', 'B', 'C'][idx];
                          const isSelected = picked === opt;
                          let cls = 'bg-white text-slate-800 border-[#560e51]/40';
                          if (showFeedback && opt === q.correctAnswer) cls = 'bg-emerald-100 text-emerald-950 border-emerald-600';
                          else if (showFeedback && isSelected && opt !== q.correctAnswer) cls = 'bg-rose-100 text-rose-950 border-rose-600';
                          else if (isSelected) cls = 'bg-[#9b2c98] text-white border-[#560e51]';
                          return (
                            <button
                              key={opt}
                              disabled={p1Submitted}
                              onClick={() => {
                                setP1Answers((prev) => ({ ...prev, [q.id]: opt }));
                                if (examMode === 'practice') setCheckedPractice((prev) => ({ ...prev, [q.id]: true }));
                                sound.playClick();
                              }}
                              className={`py-2 px-3 rounded-xl border-2 text-xs font-black cursor-pointer ${cls}`}
                            >
                              {letter}. {opt}
                            </button>
                          );
                        })}
                      </div>
                    </div>
                    {showFeedback && (
                      <p className={`text-[11px] font-bold px-2.5 py-1 rounded-lg ${isCorrect ? 'bg-emerald-50 text-emerald-900' : 'bg-rose-50 text-rose-900'}`}>
                        {isCorrect ? '✅ ' : '❌ '} {q.explanation}
                      </p>
                    )}
                  </div>
                );
              })}
            </div>
          </section>

          {/* PART 5: Q25–29 */}
          <section className="bg-white rounded-[28px] p-6 border-4 border-[#560e51] shadow-[6px_6px_0px_0px_#560e51] space-y-4">
            <div className="border-b-2 border-fuchsia-100 pb-3">
              <span className="text-xs font-mono font-black uppercase text-[#9b2c98]">Paper 1 · Part 5 (Questions 25–29)</span>
              <h3 className="text-xl font-black text-[#560e51] uppercase">{ASAS_PAPER_1_PART5_TEXT.title}</h3>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
              {ASAS_PAPER_1_PART5_TEXT.profiles.map((p) => (
                <div key={p.name} className="p-4 bg-[#fefaf0] rounded-2xl border-2 border-[#560e51] space-y-2">
                  <span className={`px-2.5 py-0.5 rounded-full text-xs font-black ${p.color}`}>
                    {p.badge}. {p.name}
                  </span>
                  <p className="text-xs font-semibold text-slate-800 leading-relaxed">{p.text}</p>
                </div>
              ))}
            </div>

            <div className="space-y-3 pt-2">
              {ASAS_PAPER_1_QUESTIONS.filter((q) => q.part === 5).map((q) => {
                const picked = p1Answers[q.id] || '';
                const showFeedback = p1Submitted || checkedPractice[q.id];
                const isCorrect = picked === q.correctAnswer;
                return (
                  <div key={q.id} className="p-3.5 bg-[#fefaf0] rounded-xl border-2 border-[#560e51] space-y-2">
                    <p className="text-xs sm:text-sm font-black text-slate-900">{q.number}. {q.question}</p>
                    <div className="grid grid-cols-3 gap-2">
                      {q.options?.map((opt) => {
                        const isSelected = picked === opt;
                        let cls = 'bg-white text-slate-800 border-[#560e51]/40';
                        if (showFeedback && opt === q.correctAnswer) cls = 'bg-emerald-100 text-emerald-950 border-emerald-600';
                        else if (showFeedback && isSelected && opt !== q.correctAnswer) cls = 'bg-rose-100 text-rose-950 border-rose-600';
                        else if (isSelected) cls = 'bg-[#9b2c98] text-white border-[#560e51]';
                        return (
                          <button
                            key={opt}
                            disabled={p1Submitted}
                            onClick={() => {
                              setP1Answers((prev) => ({ ...prev, [q.id]: opt }));
                              if (examMode === 'practice') setCheckedPractice((prev) => ({ ...prev, [q.id]: true }));
                              sound.playClick();
                            }}
                            className={`py-2 px-3 rounded-xl border-2 text-xs font-black cursor-pointer ${cls}`}
                          >
                            {opt}
                          </button>
                        );
                      })}
                    </div>
                    {showFeedback && (
                      <p className={`text-[11px] font-bold px-2.5 py-1 rounded-lg ${isCorrect ? 'bg-emerald-50 text-emerald-900' : 'bg-rose-50 text-rose-900'}`}>
                        {isCorrect ? '✅ ' : '❌ '} {q.explanation}
                      </p>
                    )}
                  </div>
                );
              })}
            </div>
          </section>

          {/* PART 6: Q30–34 */}
          <section className="bg-white rounded-[28px] p-6 border-4 border-[#560e51] shadow-[6px_6px_0px_0px_#560e51] space-y-4">
            <div className="border-b-2 border-fuchsia-100 pb-3">
              <span className="text-xs font-mono font-black uppercase text-[#9b2c98]">Paper 1 · Part 6 (Questions 30–34)</span>
              <h3 className="text-xl font-black text-[#560e51] uppercase">{ASAS_PAPER_1_PART6_TEXT.title}</h3>
            </div>

            <div className="p-5 bg-[#fefaf0] rounded-2xl border-3 border-[#560e51] space-y-2.5 text-xs sm:text-sm">
              {ASAS_PAPER_1_PART6_TEXT.lines.map((line, i) => (
                <p key={i} className="leading-relaxed text-slate-800">
                  <strong className={line.speaker === 'Maya' ? 'text-[#9b2c98]' : 'text-[#43780a]'}>{line.speaker}:</strong> {line.text}
                </p>
              ))}
            </div>

            <div className="space-y-3">
              {ASAS_PAPER_1_QUESTIONS.filter((q) => q.part === 6).map((q) => {
                const picked = p1Answers[q.id] || '';
                const showFeedback = p1Submitted || checkedPractice[q.id];
                const isCorrect = picked === q.correctAnswer;
                return (
                  <div key={q.id} className="p-4 bg-[#fefaf0] rounded-2xl border-2 border-[#560e51] space-y-2.5">
                    <p className="text-sm font-black text-slate-900">{q.number}. {q.question}</p>
                    <div className="space-y-1.5">
                      {q.options?.map((opt) => {
                        const isSelected = picked === opt;
                        let cls = 'bg-white text-slate-800 border-[#560e51]/40';
                        if (showFeedback && opt === q.correctAnswer) cls = 'bg-emerald-100 text-emerald-950 border-emerald-600';
                        else if (showFeedback && isSelected && opt !== q.correctAnswer) cls = 'bg-rose-100 text-rose-950 border-rose-600';
                        else if (isSelected) cls = 'bg-[#9b2c98] text-white border-[#560e51]';
                        return (
                          <button
                            key={opt}
                            disabled={p1Submitted}
                            onClick={() => {
                              setP1Answers((prev) => ({ ...prev, [q.id]: opt }));
                              if (examMode === 'practice') setCheckedPractice((prev) => ({ ...prev, [q.id]: true }));
                              sound.playClick();
                            }}
                            className={`w-full text-left p-2.5 rounded-xl border-2 text-xs font-bold cursor-pointer ${cls}`}
                          >
                            {opt}
                          </button>
                        );
                      })}
                    </div>
                    {showFeedback && (
                      <p className={`text-xs font-bold p-2 rounded-lg ${isCorrect ? 'bg-emerald-50 text-emerald-900' : 'bg-rose-50 text-rose-900'}`}>
                        {isCorrect ? '✅ ' : '❌ '} {q.explanation}
                      </p>
                    )}
                  </div>
                );
              })}
            </div>
          </section>

          {!p1Submitted && (
            <div className="flex flex-wrap justify-center gap-3 pt-2">
              {examMode === 'exam' ? (
                <>
                  <button
                    onClick={() => switchPaper(2)}
                    className="px-8 py-4 bg-[#78c222] hover:bg-[#68ab1c] text-[#560e51] font-black text-sm sm:text-base uppercase rounded-2xl border-4 border-[#560e51] shadow-[6px_6px_0px_0px_#560e51] cursor-pointer flex items-center gap-2"
                  >
                    <span>Next: Paper 2 (Listening)</span>
                    <ArrowRight className="h-5 w-5" />
                  </button>
                  <button
                    onClick={() => submitAllThreePapers(false)}
                    className="px-6 py-4 bg-white hover:bg-fuchsia-50 text-[#560e51] font-black text-xs sm:text-sm uppercase rounded-2xl border-3 border-[#560e51] cursor-pointer flex items-center gap-2"
                  >
                    <FileCheck2 className="h-4 w-4" />
                    <span>Finish &amp; Grade All 3 Papers</span>
                  </button>
                </>
              ) : (
                <button
                  onClick={handleSubmitPaper}
                  className="px-8 py-4 bg-[#78c222] hover:bg-[#68ab1c] text-[#560e51] font-black text-sm sm:text-base uppercase rounded-2xl border-4 border-[#560e51] shadow-[6px_6px_0px_0px_#560e51] cursor-pointer flex items-center gap-2"
                >
                  <FileCheck2 className="h-5 w-5" />
                  <span>Submit &amp; Grade Paper 1 (34 Marks)</span>
                </button>
              )}
            </div>
          )}
        </div>
      )}

      {/* =====================================================================
          PAPER 2: LISTENING (17 QUESTIONS, PARTS 1–3)
          ===================================================================== */}
      {activePaper === 2 && (
        <div className="space-y-6">
          {/* Audio Speed Control Bar */}
          <div className="bg-white rounded-2xl p-4 border-3 border-[#560e51] shadow-[4px_4px_0px_0px_#560e51] flex flex-wrap items-center justify-between gap-3">
            <span className="text-xs font-black uppercase text-[#560e51] flex items-center gap-2">
              <Headphones className="h-4 w-4 text-[#9b2c98]" /> Paper 2 Audio Speed Controls
            </span>
            <div className="flex items-center gap-2">
              {[
                { rate: 0.78, label: '0.8x ESL Slow' },
                { rate: 0.92, label: '1.0x Clear' },
                { rate: 1.08, label: '1.15x Fast' }
              ].map((s) => (
                <button
                  key={s.label}
                  onClick={() => {
                    setAudioRate(s.rate);
                    sound.playClick();
                  }}
                  className={`px-3 py-1.5 rounded-xl text-xs font-black border-2 border-[#560e51] cursor-pointer ${
                    audioRate === s.rate ? 'bg-[#78c222] text-[#560e51]' : 'bg-[#fefaf0] text-slate-700'
                  }`}
                >
                  {s.label}
                </button>
              ))}
            </div>
          </div>

          {/* PART 1: Q1–7 Picture MCQs */}
          <section className="bg-white rounded-[28px] p-6 border-4 border-[#560e51] shadow-[6px_6px_0px_0px_#560e51] space-y-4">
            <div className="border-b-2 border-fuchsia-100 pb-3">
              <span className="text-xs font-mono font-black uppercase text-[#9b2c98]">Paper 2 · Part 1 (Questions 1–7)</span>
              <h3 className="text-xl font-black text-[#560e51] uppercase">Listen and choose the correct picture (A, B, or C)</h3>
            </div>

            <div className="space-y-4">
              {ASAS_PAPER_2_QUESTIONS.filter((q) => q.part === 1).map((q) => {
                const picked = p2Answers[q.id] || '';
                const showFeedback = p2Submitted || checkedPractice[q.id];
                const isCorrect = picked === q.correctAnswer;
                return (
                  <div key={q.id} className="p-4 bg-[#fefaf0] rounded-2xl border-2 border-[#560e51] space-y-3">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <p className="text-sm font-black text-slate-950">{q.number}. {q.question}</p>
                      <div className="flex items-center gap-2">
                        <button
                          onClick={() => q.audioScript && speakAudio(q.id, q.audioScript)}
                          className={`px-3.5 py-1.5 rounded-xl text-xs font-black uppercase border-2 border-[#560e51] flex items-center gap-1.5 cursor-pointer ${
                            playingAudioId === q.id ? 'bg-amber-300 text-[#560e51]' : 'bg-[#78c222] text-[#560e51]'
                          }`}
                        >
                          <Volume2 className="h-3.5 w-3.5" />
                          <span>{playingAudioId === q.id ? 'Stop Audio' : 'Play Audio 🔊'}</span>
                        </button>
                        {(examMode === 'practice' || isTeacherMode || p2Submitted) && (
                          <button
                            onClick={() => setShowTranscripts((prev) => ({ ...prev, [q.id]: !prev[q.id] }))}
                            className="px-2.5 py-1.5 bg-white text-[#560e51] text-xs font-black rounded-xl border border-[#560e51] flex items-center gap-1 cursor-pointer"
                          >
                            {showTranscripts[q.id] ? <EyeOff className="h-3.5 w-3.5" /> : <Eye className="h-3.5 w-3.5" />}
                            <span>Script</span>
                          </button>
                        )}
                      </div>
                    </div>

                    {showTranscripts[q.id] && q.audioScript && (
                      <div className="p-3 bg-white rounded-xl border border-fuchsia-300 text-xs font-semibold text-slate-700 whitespace-pre-line">
                        {q.audioScript}
                      </div>
                    )}

                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                      {q.visualOptions?.map((vo) => {
                        const isSelected = picked === vo.letter;
                        let cls = 'bg-white border-[#560e51]/40 hover:border-[#560e51]';
                        if (showFeedback && vo.letter === q.correctAnswer) cls = 'bg-emerald-100 border-emerald-600 ring-2 ring-emerald-500';
                        else if (showFeedback && isSelected && vo.letter !== q.correctAnswer) cls = 'bg-rose-100 border-rose-600';
                        else if (isSelected) cls = 'bg-fuchsia-100 border-[#9b2c98] ring-2 ring-[#9b2c98]';
                        return (
                          <button
                            key={vo.letter}
                            disabled={p2Submitted}
                            onClick={() => {
                              setP2Answers((prev) => ({ ...prev, [q.id]: vo.letter }));
                              if (examMode === 'practice') setCheckedPractice((prev) => ({ ...prev, [q.id]: true }));
                              sound.playClick();
                            }}
                            className={`p-3 rounded-2xl border-2 flex flex-col items-center gap-2 cursor-pointer transition-all ${cls}`}
                          >
                            <VisualArtRenderer type={vo.visualType} />
                            <span className="text-xs font-black text-[#560e51]">
                              {vo.letter}. {vo.label}
                            </span>
                          </button>
                        );
                      })}
                    </div>

                    {showFeedback && (
                      <p className={`text-xs font-bold p-2 rounded-lg ${isCorrect ? 'bg-emerald-50 text-emerald-900' : 'bg-rose-50 text-rose-900'}`}>
                        {isCorrect ? '✅ ' : `❌ Answer: ${q.correctAnswer}. `} {q.explanation}
                      </p>
                    )}
                  </div>
                );
              })}
            </div>
          </section>

          {/* PART 2: Q8–12 Conversation MCQs */}
          <section className="bg-white rounded-[28px] p-6 border-4 border-[#560e51] shadow-[6px_6px_0px_0px_#560e51] space-y-4">
            <div className="border-b-2 border-fuchsia-100 pb-3">
              <span className="text-xs font-mono font-black uppercase text-[#9b2c98]">Paper 2 · Part 2 (Questions 8–12)</span>
              <h3 className="text-xl font-black text-[#560e51] uppercase">Listen to five conversations and choose A, B, or C</h3>
            </div>

            <div className="space-y-3">
              {ASAS_PAPER_2_QUESTIONS.filter((q) => q.part === 2).map((q) => {
                const picked = p2Answers[q.id] || '';
                const showFeedback = p2Submitted || checkedPractice[q.id];
                const isCorrect = picked === q.correctAnswer;
                return (
                  <div key={q.id} className="p-4 bg-[#fefaf0] rounded-2xl border-2 border-[#560e51] space-y-2.5">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <p className="text-sm font-black text-slate-950">{q.number}. {q.question}</p>
                      <div className="flex items-center gap-2">
                        <button
                          onClick={() => q.audioScript && speakAudio(q.id, q.audioScript)}
                          className={`px-3.5 py-1.5 rounded-xl text-xs font-black uppercase border-2 border-[#560e51] flex items-center gap-1.5 cursor-pointer ${
                            playingAudioId === q.id ? 'bg-amber-300 text-[#560e51]' : 'bg-[#78c222] text-[#560e51]'
                          }`}
                        >
                          <Volume2 className="h-3.5 w-3.5" />
                          <span>{playingAudioId === q.id ? 'Stop' : 'Play Conversation 🔊'}</span>
                        </button>
                        {(examMode === 'practice' || isTeacherMode || p2Submitted) && (
                          <button
                            onClick={() => setShowTranscripts((prev) => ({ ...prev, [q.id]: !prev[q.id] }))}
                            className="px-2.5 py-1.5 bg-white text-[#560e51] text-xs font-black rounded-xl border border-[#560e51] cursor-pointer"
                          >
                            {showTranscripts[q.id] ? 'Hide' : 'Script'}
                          </button>
                        )}
                      </div>
                    </div>

                    {showTranscripts[q.id] && q.audioScript && (
                      <div className="p-3 bg-white rounded-xl border border-fuchsia-300 text-xs font-semibold text-slate-700 whitespace-pre-line">
                        {q.audioScript}
                      </div>
                    )}

                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
                      {q.options?.map((opt) => {
                        const isSelected = picked === opt;
                        let cls = 'bg-white text-slate-800 border-[#560e51]/40';
                        if (showFeedback && opt === q.correctAnswer) cls = 'bg-emerald-100 text-emerald-950 border-emerald-600';
                        else if (showFeedback && isSelected && opt !== q.correctAnswer) cls = 'bg-rose-100 text-rose-950 border-rose-600';
                        else if (isSelected) cls = 'bg-[#9b2c98] text-white border-[#560e51]';
                        return (
                          <button
                            key={opt}
                            disabled={p2Submitted}
                            onClick={() => {
                              setP2Answers((prev) => ({ ...prev, [q.id]: opt }));
                              if (examMode === 'practice') setCheckedPractice((prev) => ({ ...prev, [q.id]: true }));
                              sound.playClick();
                            }}
                            className={`text-left p-2.5 rounded-xl border-2 text-xs font-bold cursor-pointer ${cls}`}
                          >
                            {opt}
                          </button>
                        );
                      })}
                    </div>

                    {showFeedback && (
                      <p className={`text-xs font-bold p-2 rounded-lg ${isCorrect ? 'bg-emerald-50 text-emerald-900' : 'bg-rose-50 text-rose-900'}`}>
                        {isCorrect ? '✅ ' : '❌ '} {q.explanation}
                      </p>
                    )}
                  </div>
                );
              })}
            </div>
          </section>

          {/* PART 3: Q13–17 Note Completion Monologue */}
          <section className="bg-white rounded-[28px] p-6 border-4 border-[#560e51] shadow-[6px_6px_0px_0px_#560e51] space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-3 border-b-2 border-fuchsia-100 pb-3">
              <div>
                <span className="text-xs font-mono font-black uppercase text-[#9b2c98]">Paper 2 · Part 3 (Questions 13–17)</span>
                <h3 className="text-xl font-black text-[#560e51] uppercase">Adam&apos;s First Sailing Lesson (Write ONE word or a number)</h3>
              </div>
              <div className="flex items-center gap-2">
                <button
                  onClick={() => speakAudio('p2-talk', ASAS_PAPER_2_PART3_TALK)}
                  className={`px-4 py-2 rounded-xl text-xs font-black uppercase border-2 border-[#560e51] flex items-center gap-1.5 cursor-pointer ${
                    playingAudioId === 'p2-talk' ? 'bg-amber-300 text-[#560e51]' : 'bg-[#78c222] text-[#560e51]'
                  }`}
                >
                  <Volume2 className="h-4 w-4" />
                  <span>{playingAudioId === 'p2-talk' ? 'Stop Talk' : 'Play Adam\'s Talk 🔊'}</span>
                </button>
                {(examMode === 'practice' || isTeacherMode || p2Submitted) && (
                  <button
                    onClick={() => setShowTranscripts((prev) => ({ ...prev, 'p2-talk': !prev['p2-talk'] }))}
                    className="px-3 py-2 bg-fuchsia-50 text-[#560e51] text-xs font-black rounded-xl border border-[#560e51] cursor-pointer"
                  >
                    {showTranscripts['p2-talk'] ? 'Hide Script' : 'Show Script'}
                  </button>
                )}
              </div>
            </div>

            {showTranscripts['p2-talk'] && (
              <div className="p-4 bg-fuchsia-50 rounded-2xl border-2 border-[#560e51]/40 text-xs font-semibold text-slate-800 whitespace-pre-line leading-relaxed">
                {ASAS_PAPER_2_PART3_TALK}
              </div>
            )}

            <div className="p-5 bg-[#fefaf0] rounded-2xl border-3 border-[#560e51] space-y-3">
              <p className="text-xs font-bold text-slate-700 bg-white p-2.5 rounded-xl border border-[#560e51]/30">
                <strong>Example (0):</strong> Adam received the sailing lesson as a prize for his <strong className="underline text-[#9b2c98]">science</strong> project.
              </p>
              {ASAS_PAPER_2_QUESTIONS.filter((q) => q.part === 3).map((q) => {
                const val = p2Answers[q.id] || '';
                const showFeedback = p2Submitted || checkedPractice[q.id];
                const isCorrect = (q.acceptedAnswers || [q.correctAnswer]).map((a) => a.toLowerCase()).includes(val.trim().toLowerCase());
                return (
                  <div key={q.id} className="space-y-1.5 bg-white p-3 rounded-xl border border-[#560e51]/30">
                    <div className="flex flex-wrap items-center gap-2 text-xs sm:text-sm font-bold text-slate-900">
                      <span className="font-mono text-[#9b2c98] font-black">{q.number}.</span>
                      <span>{q.notePrefix}</span>
                      <input
                        type="text"
                        disabled={p2Submitted}
                        value={val}
                        onChange={(e) => setP2Answers((prev) => ({ ...prev, [q.id]: e.target.value }))}
                        placeholder="1 word/number"
                        className="px-2.5 py-1 bg-[#fefaf0] border-2 border-[#560e51] rounded-lg text-xs sm:text-sm font-mono font-black text-slate-950 w-36 focus:outline-none"
                      />
                      <span>{q.noteSuffix}</span>
                      {examMode === 'practice' && !p2Submitted && (
                        <button
                          onClick={() => toggleCheck(q.id)}
                          className="ml-auto px-2.5 py-1 bg-[#78c222] text-[#560e51] text-[11px] font-black uppercase rounded-lg border border-[#560e51] cursor-pointer"
                        >
                          Check
                        </button>
                      )}
                    </div>
                    {showFeedback && (
                      <p className={`text-[11px] font-bold px-2.5 py-1 rounded-lg ${isCorrect ? 'bg-emerald-50 text-emerald-900' : 'bg-rose-50 text-rose-900'}`}>
                        {isCorrect ? '✅ Correct!' : `❌ Answer: ${q.correctAnswer}.`} {q.explanation}
                      </p>
                    )}
                  </div>
                );
              })}
            </div>
          </section>

          {!p2Submitted && (
            <div className="flex flex-wrap justify-center gap-3 pt-2">
              {examMode === 'exam' ? (
                <>
                  <button
                    onClick={() => switchPaper(3)}
                    className="px-8 py-4 bg-[#560e51] hover:bg-[#420a3e] text-[#78c222] font-black text-sm sm:text-base uppercase rounded-2xl border-4 border-[#560e51] shadow-[6px_6px_0px_0px_#78c222] cursor-pointer flex items-center gap-2"
                  >
                    <span>Next: Paper 3 (Writing)</span>
                    <ArrowRight className="h-5 w-5" />
                  </button>
                  <button
                    onClick={() => submitAllThreePapers(false)}
                    className="px-6 py-4 bg-white hover:bg-fuchsia-50 text-[#560e51] font-black text-xs sm:text-sm uppercase rounded-2xl border-3 border-[#560e51] cursor-pointer flex items-center gap-2"
                  >
                    <FileCheck2 className="h-4 w-4" />
                    <span>Finish &amp; Grade All 3 Papers</span>
                  </button>
                </>
              ) : (
                <button
                  onClick={handleSubmitPaper}
                  className="px-8 py-4 bg-[#9b2c98] hover:bg-[#7d217a] text-white font-black text-sm sm:text-base uppercase rounded-2xl border-4 border-[#560e51] shadow-[6px_6px_0px_0px_#560e51] cursor-pointer flex items-center gap-2"
                >
                  <FileCheck2 className="h-5 w-5" />
                  <span>Submit &amp; Grade Paper 2 (17 Marks)</span>
                </button>
              )}
            </div>
          )}
        </div>
      )}

      {/* =====================================================================
          PAPER 3: WRITING (11 ITEMS, PARTS 1–4 — 20 MARKS)
          ===================================================================== */}
      {activePaper === 3 && (
        <div className="space-y-6">
          {/* PART 1: Q1–4 Anagrams */}
          <section className="bg-white rounded-[28px] p-6 border-4 border-[#560e51] shadow-[6px_6px_0px_0px_#560e51] space-y-4">
            <div className="border-b-2 border-fuchsia-100 pb-3">
              <span className="text-xs font-mono font-black uppercase text-[#9b2c98]">Paper 3 · Part 1 (Questions 1–4 · 4 Marks)</span>
              <h3 className="text-xl font-black text-[#560e51] uppercase">Put the letters in the correct order to make a word</h3>
            </div>

            <div className="p-3 bg-fuchsia-50 rounded-xl border border-[#560e51]/30 text-xs font-bold text-slate-700">
              <strong>Example (0):</strong> You carry your lunch and books in a <strong>b a c k p a c k</strong>. &nbsp;[k p b a k c a c]
            </div>

            <div className="space-y-3">
              {ASAS_PAPER_3_PART1.map((item) => {
                const val = p3Anagrams[item.id] || '';
                const showFeedback = p3Submitted || checkedPractice[item.id];
                const isCorrect = val.trim().toLowerCase() === item.correctAnswer.toLowerCase();
                return (
                  <div key={item.id} className="p-4 bg-[#fefaf0] rounded-2xl border-2 border-[#560e51] space-y-2.5">
                    <div className="flex flex-wrap items-center gap-2 text-xs sm:text-sm font-bold text-slate-900">
                      <span className="font-mono font-black text-[#9b2c98]">{item.number}.</span>
                      <span>{item.sentenceBefore}</span>
                      <input
                        type="text"
                        disabled={p3Submitted}
                        value={val}
                        onChange={(e) => setP3Anagrams((prev) => ({ ...prev, [item.id]: e.target.value }))}
                        placeholder="Type or tap letters..."
                        className="px-3 py-1 bg-white border-2 border-[#560e51] rounded-lg text-sm font-mono font-black text-slate-950 w-40 focus:outline-none"
                      />
                      <span>{item.sentenceAfter}</span>
                    </div>

                    <div className="flex flex-wrap items-center gap-1.5">
                      <span className="text-[11px] font-mono font-black text-slate-500 mr-1">Letters:</span>
                      {item.scrambledLetters.map((l, idx) => (
                        <button
                          key={idx}
                          type="button"
                          disabled={p3Submitted}
                          onClick={() => {
                            setP3Anagrams((prev) => ({ ...prev, [item.id]: (prev[item.id] || '') + l }));
                            sound.playClick();
                          }}
                          className="w-7 h-7 bg-white hover:bg-lime-100 text-[#560e51] font-mono font-black text-xs uppercase rounded-lg border-2 border-[#560e51] cursor-pointer"
                        >
                          {l}
                        </button>
                      ))}
                      {!p3Submitted && (
                        <button
                          type="button"
                          onClick={() => setP3Anagrams((prev) => ({ ...prev, [item.id]: '' }))}
                          className="px-2 py-1 bg-rose-50 text-rose-700 text-[11px] font-black rounded-lg border border-rose-300 cursor-pointer"
                        >
                          Clear
                        </button>
                      )}
                      {examMode === 'practice' && !p3Submitted && (
                        <button
                          type="button"
                          onClick={() => toggleCheck(item.id)}
                          className="ml-auto px-2.5 py-1 bg-[#78c222] text-[#560e51] text-[11px] font-black uppercase rounded-lg border border-[#560e51] cursor-pointer"
                        >
                          Check
                        </button>
                      )}
                    </div>

                    {showFeedback && (
                      <p className={`text-xs font-bold p-2 rounded-lg ${isCorrect ? 'bg-emerald-50 text-emerald-900' : 'bg-rose-50 text-rose-900'}`}>
                        {isCorrect ? '✅ Correct!' : `❌ Answer: ${item.correctAnswer}.`} {item.explanation}
                      </p>
                    )}
                  </div>
                );
              })}
            </div>
          </section>

          {/* PART 2: Q5–7 Sentence Ordering + Q8 Line Reordering */}
          <section className="bg-white rounded-[28px] p-6 border-4 border-[#560e51] shadow-[6px_6px_0px_0px_#560e51] space-y-5">
            <div className="border-b-2 border-fuchsia-100 pb-3">
              <span className="text-xs font-mono font-black uppercase text-[#9b2c98]">Paper 3 · Part 2 (Questions 5–8 · 5 Marks)</span>
              <h3 className="text-xl font-black text-[#560e51] uppercase">Put words in order to make sentences &amp; sequence a message</h3>
            </div>

            <div className="p-3 bg-fuchsia-50 rounded-xl border border-[#560e51]/30 text-xs font-bold text-slate-700">
              <strong>Example (0):</strong> [I / at / have / usually / lunch / home] → <strong>I usually have lunch at home.</strong>
            </div>

            {/* Q5–7 Sentence Order */}
            <div className="space-y-3">
              {ASAS_PAPER_3_PART2_SENTENCES.map((item) => {
                const val = p3SentenceOrders[item.id] || '';
                const showFeedback = p3Submitted || checkedPractice[item.id];
                const cleanUser = val.trim().toLowerCase().replace(/\s+/g, ' ').replace(/[.?!]$/, '');
                const cleanTarget = item.correctSentence.trim().toLowerCase().replace(/\s+/g, ' ').replace(/[.?!]$/, '');
                const isCorrect = cleanUser === cleanTarget;
                return (
                  <div key={item.id} className="p-4 bg-[#fefaf0] rounded-2xl border-2 border-[#560e51] space-y-2.5">
                    <p className="text-xs font-mono font-black text-[#9b2c98]">Question {item.number} (Tap word tiles or type)</p>
                    <div className="flex flex-wrap gap-1.5">
                      {item.words.map((w, i) => (
                        <button
                          key={`${w}-${i}`}
                          type="button"
                          disabled={p3Submitted}
                          onClick={() => {
                            setP3SentenceOrders((prev) => ({
                              ...prev,
                              [item.id]: prev[item.id] ? `${prev[item.id].trim()} ${w}` : w
                            }));
                            sound.playClick();
                          }}
                          className="px-2.5 py-1 bg-white hover:bg-lime-100 text-[#560e51] font-bold text-xs rounded-lg border-2 border-[#560e51] cursor-pointer"
                        >
                          {w}
                        </button>
                      ))}
                    </div>
                    <div className="flex flex-wrap items-center gap-2 text-xs sm:text-sm font-black text-slate-900">
                      <span className="bg-fuchsia-100 px-2.5 py-1 rounded-lg border border-[#560e51]/30">{item.starter}</span>
                      <input
                        type="text"
                        disabled={p3Submitted}
                        value={val}
                        onChange={(e) => setP3SentenceOrders((prev) => ({ ...prev, [item.id]: e.target.value }))}
                        placeholder="Arrange middle words here..."
                        className="flex-1 min-w-[200px] px-3 py-1.5 bg-white border-2 border-[#560e51] rounded-xl text-xs sm:text-sm font-bold text-slate-950 focus:outline-none"
                      />
                      <span className="bg-fuchsia-100 px-2.5 py-1 rounded-lg border border-[#560e51]/30">{item.ending}</span>
                      {!p3Submitted && (
                        <button
                          type="button"
                          onClick={() => setP3SentenceOrders((prev) => ({ ...prev, [item.id]: '' }))}
                          className="px-2.5 py-1 bg-rose-50 text-rose-700 text-xs font-black rounded-lg border border-rose-300 cursor-pointer"
                        >
                          Clear
                        </button>
                      )}
                      {examMode === 'practice' && !p3Submitted && (
                        <button
                          type="button"
                          onClick={() => toggleCheck(item.id)}
                          className="px-2.5 py-1 bg-[#78c222] text-[#560e51] text-xs font-black uppercase rounded-lg border border-[#560e51] cursor-pointer"
                        >
                          Check
                        </button>
                      )}
                    </div>
                    {showFeedback && (
                      <p className={`text-xs font-bold p-2 rounded-lg ${isCorrect ? 'bg-emerald-50 text-emerald-900' : 'bg-rose-50 text-rose-900'}`}>
                        {isCorrect ? '✅ Spot on!' : `❌ Correct: "${item.starter} ${item.correctSentence} ${item.ending}".`}
                      </p>
                    )}
                  </div>
                );
              })}
            </div>

            {/* Q8: Email Line Ordering */}
            <div className="p-5 bg-amber-50 rounded-2xl border-3 border-[#560e51] space-y-3">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div>
                  <span className="text-xs font-mono font-black text-[#9b2c98]">Question {ASAS_PAPER_3_PART2_LINES.number} (2 Marks)</span>
                  <h4 className="text-sm font-black text-[#560e51]">{ASAS_PAPER_3_PART2_LINES.instruction}</h4>
                </div>
                {!p3Submitted && (
                  <button
                    type="button"
                    onClick={() => setP3LineOrder(ASAS_PAPER_3_PART2_LINES.scrambledLines)}
                    className="px-3 py-1 bg-white text-[#560e51] text-xs font-black rounded-lg border border-[#560e51] cursor-pointer"
                  >
                    Reset Lines
                  </button>
                )}
              </div>

              <div className="bg-white rounded-xl p-4 border-2 border-[#560e51] space-y-2">
                <div className="p-2.5 bg-fuchsia-100 rounded-lg text-xs font-black text-[#560e51]">
                  Fixed Opener: {ASAS_PAPER_3_PART2_LINES.fixedOpener}
                </div>
                {p3LineOrder.map((line, idx) => {
                  const isRightPos = line === ASAS_PAPER_3_PART2_LINES.correctLineOrder[idx];
                  return (
                    <div
                      key={line}
                      className={`p-2.5 rounded-xl border-2 flex items-center justify-between gap-2 text-xs font-bold ${
                        p3Submitted
                          ? isRightPos
                            ? 'bg-emerald-50 border-emerald-500 text-emerald-950'
                            : 'bg-rose-50 border-rose-400 text-rose-950'
                          : 'bg-[#fefaf0] border-[#560e51]/50 text-slate-900'
                      }`}
                    >
                      <span>
                        <strong className="font-mono text-[#9b2c98] mr-2">{idx + 1}.</strong>
                        {line}
                      </span>
                      {!p3Submitted && (
                        <div className="flex items-center gap-1 shrink-0">
                          <button
                            type="button"
                            disabled={idx === 0}
                            onClick={() => moveLine(idx, -1)}
                            className="p-1 bg-white rounded border border-[#560e51] disabled:opacity-30 cursor-pointer"
                            title="Move up"
                          >
                            <ArrowUp className="h-3.5 w-3.5" />
                          </button>
                          <button
                            type="button"
                            disabled={idx === p3LineOrder.length - 1}
                            onClick={() => moveLine(idx, 1)}
                            className="p-1 bg-white rounded border border-[#560e51] disabled:opacity-30 cursor-pointer"
                            title="Move down"
                          >
                            <ArrowDown className="h-3.5 w-3.5" />
                          </button>
                        </div>
                      )}
                    </div>
                  );
                })}
                <div className="p-2.5 bg-fuchsia-100 rounded-lg text-xs font-black text-[#560e51]">
                  Fixed Sign-off: {ASAS_PAPER_3_PART2_LINES.fixedCloser}
                </div>
              </div>

              {(p3Submitted || examMode === 'practice') && (
                <button
                  type="button"
                  onClick={() => toggleCheck('p3-q8')}
                  className="px-3 py-1 bg-[#78c222] text-[#560e51] text-xs font-black rounded-lg border border-[#560e51] cursor-pointer"
                >
                  {checkedPractice['p3-q8'] ? 'Hide Correct Order' : 'Check / Reveal Order'}
                </button>
              )}
              {checkedPractice['p3-q8'] && (
                <div className="p-3 bg-white rounded-xl border border-emerald-500 text-xs font-bold text-emerald-950 space-y-0.5">
                  {ASAS_PAPER_3_PART2_LINES.correctLineOrder.map((l, i) => (
                    <div key={i}>{i + 1}. {l}</div>
                  ))}
                </div>
              )}
            </div>
          </section>

          {/* PART 3: Q9 Punctuation + Q10 Cloze Box */}
          <section className="bg-white rounded-[28px] p-6 border-4 border-[#560e51] shadow-[6px_6px_0px_0px_#560e51] space-y-5">
            <div className="border-b-2 border-fuchsia-100 pb-3">
              <span className="text-xs font-mono font-black uppercase text-[#9b2c98]">Paper 3 · Part 3 (Questions 9–10 · 7 Marks)</span>
              <h3 className="text-xl font-black text-[#560e51] uppercase">Fix 3 Punctuation Mistakes &amp; Complete the Word-Box Text</h3>
            </div>

            {/* Q9 Punctuation */}
            <div className="p-5 bg-[#fefaf0] rounded-2xl border-3 border-[#560e51] space-y-3">
              <div className="flex flex-wrap justify-between items-center gap-2">
                <h4 className="text-sm font-black text-[#560e51]">
                  Question {ASAS_PAPER_3_PART3_PUNCTUATION.number} (3 Marks): {ASAS_PAPER_3_PART3_PUNCTUATION.instruction}
                </h4>
              </div>
              <div className="flex flex-wrap gap-2">
                {ASAS_PAPER_3_PART3_PUNCTUATION.checklist.map((item, idx) => {
                  const found = p3PunctuationText.includes(ASAS_PAPER_3_PART3_PUNCTUATION.expectedSnippets[idx]);
                  return (
                    <span
                      key={item}
                      className={`px-3 py-1 rounded-full text-xs font-black border ${
                        found ? 'bg-emerald-100 text-emerald-900 border-emerald-500' : 'bg-white text-slate-600 border-slate-300'
                      }`}
                    >
                      {found ? '✅' : '⬜'} {item}
                    </span>
                  );
                })}
              </div>
              <textarea
                rows={4}
                disabled={p3Submitted}
                value={p3PunctuationText}
                onChange={(e) => setP3PunctuationText(e.target.value)}
                className="w-full p-3.5 bg-white border-2 border-[#560e51] rounded-xl text-sm font-bold text-slate-900 focus:outline-none"
              />
              {p3Submitted && (
                <p className="text-xs font-bold text-emerald-900 bg-emerald-50 p-2.5 rounded-xl">
                  💡 {ASAS_PAPER_3_PART3_PUNCTUATION.explanation}
                </p>
              )}
            </div>

            {/* Q10 Cloze Box */}
            <div className="p-5 bg-lime-50 rounded-2xl border-3 border-[#560e51] space-y-4">
              <div>
                <span className="text-xs font-mono font-black text-[#9b2c98]">Question {ASAS_PAPER_3_PART3_CLOZE.number} (4 Marks)</span>
                <h4 className="text-base font-black text-[#560e51] uppercase">{ASAS_PAPER_3_PART3_CLOZE.title}</h4>
                <p className="text-xs font-bold text-slate-700">{ASAS_PAPER_3_PART3_CLOZE.instruction}</p>
              </div>

              {/* Word Bank */}
              <div className="flex flex-wrap gap-2 p-3 bg-white rounded-xl border-2 border-[#560e51]">
                {ASAS_PAPER_3_PART3_CLOZE.wordBank.map((w) => {
                  const isExample = w === ASAS_PAPER_3_PART3_CLOZE.usedExampleWord;
                  const isUsed = p3ClozeWords.includes(w);
                  return (
                    <button
                      key={w}
                      type="button"
                      disabled={isExample || p3Submitted}
                      onClick={() => handlePickClozeWord(w)}
                      className={`px-3.5 py-1.5 rounded-xl text-xs font-mono font-black border-2 cursor-pointer ${
                        isExample
                          ? 'bg-slate-200 text-slate-500 border-slate-300 line-through cursor-not-allowed'
                          : isUsed
                          ? 'bg-[#9b2c98] text-white border-[#560e51]'
                          : 'bg-[#fefaf0] text-[#560e51] border-[#560e51] hover:bg-lime-100'
                      }`}
                    >
                      {w}
                    </button>
                  );
                })}
              </div>

              {/* Passage with 4 Interactive Gaps */}
              <div className="p-4 bg-white rounded-xl border-2 border-[#560e51] text-xs sm:text-sm font-semibold text-slate-900 leading-loose">
                {ASAS_PAPER_3_PART3_CLOZE.segments.map((seg, idx) => (
                  <React.Fragment key={idx}>
                    <span>{seg}</span>
                    {idx < 4 && (
                      <button
                        type="button"
                        disabled={p3Submitted}
                        onClick={() => {
                          if (!p3ClozeWords[idx]) return;
                          const next = [...p3ClozeWords] as [string, string, string, string];
                          next[idx] = '';
                          setP3ClozeWords(next);
                          sound.playClick();
                        }}
                        className={`inline-flex items-center px-3 py-0.5 mx-1 rounded-lg border-2 font-mono font-black text-xs cursor-pointer ${
                          p3Submitted
                            ? p3ClozeWords[idx]?.toLowerCase() === ASAS_PAPER_3_PART3_CLOZE.correctWords[idx].toLowerCase()
                              ? 'bg-emerald-100 border-emerald-600 text-emerald-950'
                              : 'bg-rose-100 border-rose-500 text-rose-950'
                            : p3ClozeWords[idx]
                            ? 'bg-[#78c222] border-[#560e51] text-[#560e51]'
                            : 'bg-fuchsia-50 border-dashed border-[#9b2c98] text-[#9b2c98]'
                        }`}
                      >
                        ({idx + 1}) {p3ClozeWords[idx] || 'tap word'}
                      </button>
                    )}
                  </React.Fragment>
                ))}
              </div>

              {p3Submitted && (
                <p className="text-xs font-bold bg-white p-2.5 rounded-xl border border-[#560e51]/30 text-emerald-900">
                  ✅ Correct Words: {ASAS_PAPER_3_PART3_CLOZE.correctWords.map((w, i) => `(${i + 1}) ${w}`).join(' · ')}
                </p>
              )}
            </div>
          </section>

          {/* PART 4: Q11 Guided Dialogue */}
          <section className="bg-white rounded-[28px] p-6 border-4 border-[#560e51] shadow-[6px_6px_0px_0px_#560e51] space-y-4">
            <div className="border-b-2 border-fuchsia-100 pb-3">
              <span className="text-xs font-mono font-black uppercase text-[#9b2c98]">Paper 3 · Part 4 (Question 11 · 4 Marks)</span>
              <h3 className="text-xl font-black text-[#560e51] uppercase">Guided Interview Completion (Write 4+ words per answer)</h3>
              <p className="text-xs font-bold text-slate-600 mt-1">{ASAS_PAPER_3_PART4_DIALOGUE.instruction}</p>
            </div>

            <div className="p-4 bg-[#fefaf0] rounded-2xl border-2 border-[#560e51] space-y-2 text-xs font-bold">
              {ASAS_PAPER_3_PART4_DIALOGUE.introLines.map((l, i) => (
                <p key={i} className={l.speaker === 'interviewer' ? 'text-[#560e51]' : 'text-[#43780a]'}>
                  <strong>{l.speaker === 'interviewer' ? 'Interviewer:' : 'You:'}</strong> {l.text}
                </p>
              ))}
              <div className="p-2.5 bg-white rounded-xl border border-[#560e51]/30 space-y-1">
                <p className="text-[#560e51]"><strong>Example — Interviewer:</strong> {ASAS_PAPER_3_PART4_DIALOGUE.exampleTurn.prompt}</p>
                <p className="text-[#43780a]"><strong>You:</strong> {ASAS_PAPER_3_PART4_DIALOGUE.exampleTurn.answer}</p>
              </div>
            </div>

            <div className="space-y-3">
              {ASAS_PAPER_3_PART4_DIALOGUE.turns.map((turn, idx) => {
                const ans = p3DialogueTurns[turn.id] || '';
                const wc = countWords(ans);
                const ok = wc >= 4;
                return (
                  <div key={turn.id} className="p-4 bg-[#fefaf0] rounded-2xl border-2 border-[#560e51] space-y-2.5">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <p className="text-xs sm:text-sm font-black text-[#560e51]">
                        Turn {idx + 1} · Interviewer: &ldquo;{turn.prompt}&rdquo;
                      </p>
                      <span className={`px-2.5 py-0.5 rounded-full text-[11px] font-mono font-black border ${
                        ok ? 'bg-emerald-100 text-emerald-900 border-emerald-500' : 'bg-amber-100 text-amber-900 border-amber-400'
                      }`}>
                        {wc} words {ok ? '✅ (4+)' : '(Need 4+ words)'}
                      </span>
                    </div>

                    <div className="flex flex-wrap items-center gap-2">
                      <span className="px-3 py-1.5 bg-fuchsia-100 text-[#560e51] font-black text-xs rounded-lg border border-[#560e51]/30">
                        You: {turn.starter}
                      </span>
                      <input
                        type="text"
                        disabled={p3Submitted}
                        value={ans}
                        onChange={(e) => setP3DialogueTurns((prev) => ({ ...prev, [turn.id]: e.target.value }))}
                        placeholder="Complete with 4 or more words..."
                        className="flex-1 min-w-[220px] px-3 py-1.5 bg-white border-2 border-[#560e51] rounded-xl text-xs sm:text-sm font-bold text-slate-950 focus:outline-none"
                      />
                      <span className="font-black text-[#560e51]">{turn.endingPunctuation}</span>
                    </div>

                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="text-[11px] font-semibold text-slate-600">💡 {turn.hint}</span>
                      <button
                        type="button"
                        onClick={() => setP3ShowSampleTurn((prev) => ({ ...prev, [turn.id]: !prev[turn.id] }))}
                        className="text-[11px] font-black text-[#9b2c98] hover:underline cursor-pointer"
                      >
                        {p3ShowSampleTurn[turn.id] ? 'Hide Model Answer' : 'Show Model Answer ✨'}
                      </button>
                    </div>

                    {p3ShowSampleTurn[turn.id] && (
                      <div className="p-2.5 bg-white rounded-xl border border-[#9b2c98]/40 text-xs font-bold text-[#560e51]">
                        Model Answer: <em>{turn.sampleAnswer}</em>
                      </div>
                    )}
                  </div>
                );
              })}
              <p className="text-xs font-black text-[#560e51] px-2">
                Interviewer: {ASAS_PAPER_3_PART4_DIALOGUE.closingLine}
              </p>
            </div>
          </section>

          {!p3Submitted && (
            <div className="flex justify-center pt-2">
              <button
                onClick={handleSubmitPaper}
                className="px-8 py-4 bg-[#78c222] hover:bg-[#68ab1c] text-[#560e51] font-black text-sm sm:text-base uppercase rounded-2xl border-4 border-[#560e51] shadow-[6px_6px_0px_0px_#560e51] cursor-pointer flex items-center gap-2"
              >
                <FileCheck2 className="h-5 w-5" />
                <span>
                  {examMode === 'exam'
                    ? 'Finish & Grade All 3 Papers (71 Marks)'
                    : 'Submit & Grade Paper 3 (20 Marks)'}
                </span>
              </button>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
