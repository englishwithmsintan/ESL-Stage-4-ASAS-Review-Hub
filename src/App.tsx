import React, { useState, useEffect } from 'react';
import Header from './components/Header';
import FlashcardModule from './components/FlashcardModule';
import GrammarPractice from './components/GrammarPractice';
import ClassroomGames from './components/ClassroomGames';
import SATMockExam from './components/SATMockExam';
import SpellingBeeContest from './components/SpellingBeeContest';
import ProgressTracker from './components/ProgressTracker';
import DreamHomeLab from './components/DreamHomeLab';
import UnitSummaryGuide from './components/UnitSummaryGuide';
import { StudentProgress, ClassroomScores } from './types';
import { STORIES, FLASHCARDS } from './data/reviewData';
import { sound } from './components/SoundManager';
import { humanVoice } from './utils/humanVoice';
import { BookOpen, Sparkles, Award, Volume2, CheckCircle2, ChevronRight, X, Shield, Play } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

const INITIAL_PROGRESS: StudentProgress = {
  vocabReviewed: [],
  grammarAccuracy: {},
  mockExamScore: null,
  mockExamCompleted: false,
  gamesPlayed: [],
  unlockedBadges: [],
  projectSaved: false
};

const INITIAL_SCORES: ClassroomScores = {
  teamA: 0,
  teamB: 0
};

export default function App() {
  const [activeTab, setActiveTab] = useState<string>('dashboard');
  const [isTeacherMode, setIsTeacherMode] = useState<boolean>(false);
  const [genAlphaMode, setGenAlphaMode] = useState<boolean>(false);
  const [soundEnabled, setSoundEnabled] = useState<boolean>(true);
  const [isHeaderCollapsed, setIsHeaderCollapsed] = useState<boolean>(false);
  const [showProgressModal, setShowProgressModal] = useState<boolean>(false);

  // Student progress state with Units 1–5 ASAS LocalStorage persistence
  const [progress, setProgress] = useState<StudentProgress>(() => {
    const saved = localStorage.getItem('sdit_auliya_asas_u1_5_progress');
    if (saved) {
      try {
        const parsed = JSON.parse(saved);
        return {
          ...INITIAL_PROGRESS,
          ...parsed
        };
      } catch (e) {
        console.error('Failed to parse saved progress', e);
      }
    }
    return INITIAL_PROGRESS;
  });

  // Team scores state with Units 1–5 ASAS LocalStorage persistence
  const [teamScores, setTeamScores] = useState<ClassroomScores>(() => {
    const saved = localStorage.getItem('sdit_auliya_asas_u1_5_scores');
    if (saved) {
      try {
        return JSON.parse(saved);
      } catch (e) {
        console.error('Failed to parse saved scores', e);
      }
    }
    return INITIAL_SCORES;
  });

  useEffect(() => {
    localStorage.setItem('sdit_auliya_asas_u1_5_progress', JSON.stringify(progress));
  }, [progress]);

  useEffect(() => {
    localStorage.setItem('sdit_auliya_asas_u1_5_scores', JSON.stringify(teamScores));
  }, [teamScores]);

  // Calculate overall ASAS readiness across Vocab (30%), Papers 1-3 (50%), Games (20%)
  const totalVocab = FLASHCARDS.length;
  const vocabReviewedCount = progress.vocabReviewed?.length || 0;
  const vocabScore = totalVocab > 0 ? (vocabReviewedCount / totalVocab) * 30 : 0;
  const p1Points = progress.paper1Score ?? 0;
  const p2Points = progress.paper2Score ?? 0;
  const p3Points = progress.paper3Score ?? 0;
  const combinedPaperPct = ((p1Points + p2Points + p3Points) / 71) * 50;
  const gamesScore = Math.min(progress.gamesPlayed.length * 4, 20);
  const masteryPercentage = Math.min(100, Math.round(vocabScore + combinedPaperPct + gamesScore));

  const handleMarkVocabReviewed = (id: string, mastered: boolean) => {
    setProgress(prev => {
      const current = prev.vocabReviewed || [];
      const updated = mastered
        ? Array.from(new Set([...current, id]))
        : current.filter(x => x !== id);
      return { ...prev, vocabReviewed: updated };
    });
  };

  const handleUpdateGrammarAccuracy = (category: string, accuracy: number) => {
    setProgress(prev => ({
      ...prev,
      grammarAccuracy: {
        ...prev.grammarAccuracy,
        [category]: accuracy
      }
    }));
  };

  const handleSaveMockScore = (paper: 1 | 2 | 3, score: number, maxScore: number) => {
    setProgress(prev => {
      const next = {
        ...prev,
        mockExamCompleted: true,
        paper1Score: paper === 1 ? score : prev.paper1Score,
        paper2Score: paper === 2 ? score : prev.paper2Score,
        paper3Score: paper === 3 ? score : prev.paper3Score
      };
      next.mockExamScore = Math.round((score / maxScore) * 100);
      return next;
    });
  };

  const handleGamePlayed = (gameKey: string) => {
    setProgress(prev => ({
      ...prev,
      gamesPlayed: Array.from(new Set([...prev.gamesPlayed, gameKey]))
    }));
  };

  const handleResetProgress = () => {
    setProgress(INITIAL_PROGRESS);
    setTeamScores(INITIAL_SCORES);
    localStorage.removeItem('sdit_auliya_asas_u1_5_progress');
    localStorage.removeItem('sdit_auliya_asas_u1_5_scores');
  };

  // Story TTS Reader across Units 1–5
  const [spotlightUnit, setSpotlightUnit] = useState<1 | 2 | 3 | 4 | 5>(1);
  const [isPlayingStory, setIsPlayingStory] = useState(false);

  const spotlightMap = {
    1: STORIES.unit1Treasure,
    2: STORIES.unit2PlutoPoem,
    3: STORIES.unit3Hobbit,
    4: STORIES.unit4ChocolateFactory,
    5: STORIES.unit5Seekers
  };
  const currentSpotlight = spotlightMap[spotlightUnit];

  const playStoryTTS = () => {
    if (isPlayingStory) {
      humanVoice.stop();
      setIsPlayingStory(false);
      return;
    }
    humanVoice.speak(`${currentSpotlight.title}. ${currentSpotlight.text}`, {
      rate: 0.9,
      onStart: () => setIsPlayingStory(true),
      onEnd: () => setIsPlayingStory(false),
    });
  };

  return (
    <div className="min-h-screen bg-[#fcf9f2] text-slate-900 flex flex-col font-sans selection:bg-[#78c222] selection:text-[#560e51]">
      
      {/* Universal Sticky App Header */}
      <Header
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        isTeacherMode={isTeacherMode}
        setIsTeacherMode={setIsTeacherMode}
        soundEnabled={soundEnabled}
        setSoundEnabled={setSoundEnabled}
        masteryPercentage={masteryPercentage}
        genAlphaMode={genAlphaMode}
        setGenAlphaMode={setGenAlphaMode}
        isHeaderCollapsed={isHeaderCollapsed}
        setIsHeaderCollapsed={setIsHeaderCollapsed}
      />

      {/* Main View Area */}
      <main className="flex-1 max-w-7xl w-full mx-auto p-4 sm:p-6 lg:p-8">
        
        {/* Gen Alpha Slang Mode Alert Banner */}
        {genAlphaMode && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            className="mb-6 p-4 rounded-2xl bg-[#560e51] text-white border-3 border-[#78c222] shadow-[4px_4px_0px_0px_#78c222] flex items-center justify-between gap-3"
          >
            <div className="flex items-center gap-3">
              <span className="text-2xl">⚡</span>
              <div>
                <p className="text-xs font-black uppercase font-mono text-[#78c222] tracking-wider">
                  ASAS STAGE 4 AURA MODE ACTIVE! (+9999 Aura)
                </p>
                <p className="text-xs font-bold text-fuchsia-100">
                  All 5 Units explained with quick memory hacks, Papers 1–3 ASAS traps, and Cambridge Stage 4 Pro-Tips!
                </p>
              </div>
            </div>
            <button
              onClick={() => setGenAlphaMode(false)}
              className="px-3 py-1.5 bg-[#78c222] text-[#560e51] font-black text-xs rounded-xl uppercase tracking-tight border-2 border-white/30 cursor-pointer shrink-0"
            >
              Exit Aura
            </button>
          </motion.div>
        )}

        {/* Dashboard View */}
        {activeTab === 'dashboard' && (
          <motion.div
            key="view-dashboard"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="space-y-8"
          >
            {/* Hero Banner */}
            <div className="bg-white rounded-[32px] p-6 sm:p-8 md:p-10 border-4 border-[#560e51] shadow-[8px_8px_0px_0px_#560e51] flex flex-col md:flex-row items-center justify-between gap-6">
              <div className="space-y-3 text-center md:text-left max-w-2xl">
                <div className="flex flex-wrap gap-2 justify-center md:justify-start">
                  <span className="text-xs font-black uppercase tracking-widest text-[#560e51] font-mono bg-[#fdf2fe] px-4 py-1.5 rounded-full border-2 border-[#560e51] inline-block shadow-[2px_2px_0px_0px_#560e51]">
                    Cambridge Global English · Units 1–5
                  </span>
                  <span className="text-xs font-black uppercase tracking-widest text-[#43780a] font-mono bg-lime-100 px-3.5 py-1.5 rounded-full border-2 border-lime-500 inline-block shadow-[2px_2px_0px_0px_#43780a]">
                    Final Semester ASAS · S.Y 2026-2027 📝
                  </span>
                </div>
                <h2 className="text-3xl sm:text-4xl md:text-5xl font-black text-slate-950 uppercase tracking-tight leading-tight">
                  Grade 4 Final Semester Review Hub 🏆📚🌍
                </h2>
                <p className="text-sm sm:text-base font-bold text-slate-700 leading-relaxed">
                  Complete Cambridge Stage 4 preparation across <strong>Units 1–5</strong> (Community, Earth &amp; Space, Homes, Food, and Adventures)! 
                  Review 45 bilingual flashcards, drill every Unit 1–5 grammar rule, practice with audio &amp; writing studios, and conquer our brand-new parallel <strong>ASAS Papers 1, 2 &amp; 3 Mock Assessment</strong>!
                </p>
                <div className="flex flex-wrap gap-3 pt-2 justify-center md:justify-start">
                  <button
                    onClick={() => {
                      setActiveTab('mock-sat');
                      sound.playClick();
                    }}
                    className="px-6 py-3 bg-[#78c222] hover:bg-[#68ab1c] text-[#560e51] font-black text-xs sm:text-sm uppercase tracking-wide rounded-xl border-2 border-[#560e51] shadow-[3px_3px_0px_0px_#560e51] cursor-pointer flex items-center gap-2"
                  >
                    <Award className="h-4 w-4" /> Start ASAS Papers 1–3 Mock Test 📝
                  </button>
                  <button
                    onClick={() => {
                      setShowProgressModal(true);
                      sound.playClick();
                    }}
                    className="px-6 py-3 bg-[#fdf2fe] hover:bg-fuchsia-100 text-[#560e51] font-black text-xs sm:text-sm uppercase tracking-wide rounded-xl border-2 border-[#560e51] shadow-[3px_3px_0px_0px_#560e51] cursor-pointer flex items-center gap-2"
                  >
                    <Sparkles className="h-4 w-4 text-[#9b2c98]" /> View ASAS Scores &amp; Badges 🎖️
                  </button>
                </div>
              </div>

              {/* Stats Card */}
              <div className="w-full md:w-80 bg-[#fefaf0] border-3 border-[#560e51] p-5 rounded-2xl shadow-[4px_4px_0px_0px_#560e51] space-y-3 shrink-0">
                <div className="flex justify-between items-center border-b-2 border-[#560e51]/20 pb-2">
                  <span className="text-xs font-black uppercase font-mono text-[#560e51]">Overall ASAS Readiness</span>
                  <span className="text-lg font-black font-mono text-[#9b2c98]">{masteryPercentage}%</span>
                </div>
                <div className="space-y-2 text-xs font-bold text-slate-800">
                  <div className="flex justify-between">
                    <span>Units 1–5 Vocab:</span>
                    <span className="font-mono font-black text-[#560e51]">{vocabReviewedCount}/{totalVocab}</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Paper 1 (Reading):</span>
                    <span className="font-mono font-black text-[#560e51]">
                      {progress.paper1Score !== undefined && progress.paper1Score !== null ? `${progress.paper1Score}/34` : '—'}
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span>Paper 2 (Listening):</span>
                    <span className="font-mono font-black text-[#560e51]">
                      {progress.paper2Score !== undefined && progress.paper2Score !== null ? `${progress.paper2Score}/17` : '—'}
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span>Paper 3 (Writing):</span>
                    <span className="font-mono font-black text-[#560e51]">
                      {progress.paper3Score !== undefined && progress.paper3Score !== null ? `${progress.paper3Score}/20` : '—'}
                    </span>
                  </div>
                </div>
                <div className="pt-2 border-t-2 border-[#560e51]/20">
                  <span className="text-[10px] uppercase font-mono font-black text-[#9b2c98] block">CLASSROOM ARENA:</span>
                  <div className="flex justify-between mt-1 text-xs font-black">
                    <span className="text-emerald-700">Team A (Seekers): {teamScores.teamA} pts</span>
                    <span className="text-[#9b2c98]">Team B (Heroes): {teamScores.teamB} pts</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Quick Navigation Bento Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
              
              {/* Card 1: Flashcards */}
              <div 
                onClick={() => {
                  setActiveTab('flashcards');
                  sound.playClick();
                }}
                className="bg-white hover:bg-fuchsia-50/50 p-6 rounded-[28px] border-4 border-[#560e51] shadow-[6px_6px_0px_0px_#560e51] cursor-pointer transition-all hover:translate-y-[-2px] space-y-3 flex flex-col justify-between"
              >
                <div>
                  <div className="w-12 h-12 bg-fuchsia-100 rounded-2xl flex items-center justify-center border-2 border-[#560e51] shadow-[2px_2px_0px_0px_#560e51] mb-3">
                    <BookOpen className="h-6 w-6 text-[#9b2c98]" />
                  </div>
                  <span className="text-[10px] font-mono font-black uppercase text-[#9b2c98]">45 Core Cards · Units 1–5</span>
                  <h3 className="text-xl font-black text-[#560e51] uppercase tracking-tight">Vocab Units 1–5 📚</h3>
                  <p className="text-xs font-bold text-slate-600 leading-relaxed mt-1">
                    Master key words across Community helpers, Earth &amp; planets, Eco-homes, Food &amp; cacao, and Adventure stories!
                  </p>
                </div>
                <span className="text-xs font-black text-[#560e51] uppercase flex items-center gap-1 font-mono pt-2">
                  Open Flashcards <ChevronRight className="h-4 w-4" />
                </span>
              </div>

              {/* Card 2: Grammar */}
              <div 
                onClick={() => {
                  setActiveTab('grammar');
                  sound.playClick();
                }}
                className="bg-white hover:bg-lime-50/50 p-6 rounded-[28px] border-4 border-[#560e51] shadow-[6px_6px_0px_0px_#560e51] cursor-pointer transition-all hover:translate-y-[-2px] space-y-3 flex flex-col justify-between"
              >
                <div>
                  <div className="w-12 h-12 bg-lime-100 rounded-2xl flex items-center justify-center border-2 border-[#560e51] shadow-[2px_2px_0px_0px_#560e51] mb-3">
                    <CheckCircle2 className="h-6 w-6 text-[#43780a]" />
                  </div>
                  <span className="text-[10px] font-mono font-black uppercase text-[#43780a]">30 Grammar Drills · U1–U5</span>
                  <h3 className="text-xl font-black text-[#560e51] uppercase tracking-tight">Grammar Labs ⚙️</h3>
                  <p className="text-xs font-bold text-slate-600 leading-relaxed mt-1">
                    Drill -ing vs to+V1, Comparatives &amp; Superlatives, Modals (must/might/can&apos;t), Quantifiers &amp; Passive, and Past Simple!
                  </p>
                </div>
                <span className="text-xs font-black text-[#560e51] uppercase flex items-center gap-1 font-mono pt-2">
                  Open Grammar Lab <ChevronRight className="h-4 w-4" />
                </span>
              </div>

              {/* Card 3: Writing Studio */}
              <div 
                onClick={() => {
                  setActiveTab('adventure-lab');
                  sound.playClick();
                }}
                className="bg-white hover:bg-amber-50/50 p-6 rounded-[28px] border-4 border-[#560e51] shadow-[6px_6px_0px_0px_#560e51] cursor-pointer transition-all hover:translate-y-[-2px] space-y-3 flex flex-col justify-between"
              >
                <div>
                  <div className="w-12 h-12 bg-amber-100 rounded-2xl flex items-center justify-center border-2 border-[#560e51] shadow-[2px_2px_0px_0px_#560e51] mb-3">
                    <Shield className="h-6 w-6 text-amber-700" />
                  </div>
                  <span className="text-[10px] font-mono font-black uppercase text-amber-800">Unit 3 &amp; Unit 5 Studios</span>
                  <h3 className="text-xl font-black text-[#560e51] uppercase tracking-tight">Writing Studio ✍️</h3>
                  <p className="text-xs font-bold text-slate-600 leading-relaxed mt-1">
                    Design a Unit 3 Eco-House, roll the Units 1–5 Story Dice to write a 60-word draft, or craft a Superhero with Imperatives!
                  </p>
                </div>
                <span className="text-xs font-black text-[#560e51] uppercase flex items-center gap-1 font-mono pt-2">
                  Launch Writing Studio <ChevronRight className="h-4 w-4" />
                </span>
              </div>

              {/* Card 4: Classroom Arcade */}
              <div 
                onClick={() => {
                  setActiveTab('arcade');
                  sound.playClick();
                }}
                className="bg-white hover:bg-sky-50/50 p-6 rounded-[28px] border-4 border-[#560e51] shadow-[6px_6px_0px_0px_#560e51] cursor-pointer transition-all hover:translate-y-[-2px] space-y-3 flex flex-col justify-between"
              >
                <div>
                  <div className="w-12 h-12 bg-sky-100 rounded-2xl flex items-center justify-center border-2 border-[#560e51] shadow-[2px_2px_0px_0px_#560e51] mb-3">
                    <Play className="h-6 w-6 text-sky-700" />
                  </div>
                  <span className="text-[10px] font-mono font-black uppercase text-sky-700">7 Team Games · Units 1–5</span>
                  <h3 className="text-xl font-black text-[#560e51] uppercase tracking-tight">Classroom Games 🎮</h3>
                  <p className="text-xs font-bold text-slate-600 leading-relaxed mt-1">
                    Buzzer Showdown, Freeze &amp; Act, Four Corners Sprint, Survival Council, Chaos Story Remix, Bluff Buster &amp; Grammar Wheel!
                  </p>
                </div>
                <span className="text-xs font-black text-[#560e51] uppercase flex items-center gap-1 font-mono pt-2">
                  Play Arcade <ChevronRight className="h-4 w-4" />
                </span>
              </div>

              {/* Card 5: Spelling Bee Arena */}
              {isTeacherMode && (
                <div 
                  onClick={() => {
                    setActiveTab('spelling-bee');
                    sound.playClick();
                  }}
                  className="bg-white hover:bg-lime-50/50 p-6 rounded-[28px] border-4 border-[#560e51] shadow-[6px_6px_0px_0px_#560e51] cursor-pointer transition-all hover:translate-y-[-2px] space-y-3 flex flex-col justify-between"
                >
                  <div>
                    <div className="w-12 h-12 bg-lime-100 rounded-2xl flex items-center justify-center border-2 border-[#560e51] shadow-[2px_2px_0px_0px_#560e51] mb-3">
                      <Sparkles className="h-6 w-6 text-[#560e51]" />
                    </div>
                    <span className="text-[10px] font-mono font-black uppercase text-[#78c222] bg-[#560e51] px-2 py-0.5 rounded">Teacher Arena</span>
                    <h3 className="text-xl font-black text-[#560e51] uppercase tracking-tight mt-1">Spelling Bee Arena 🐝</h3>
                    <p className="text-xs font-bold text-slate-600 leading-relaxed mt-1">
                      Conduct auditions and launch championship finals across 25 core vocabulary words from Units 1–5!
                    </p>
                  </div>
                  <span className="text-xs font-black text-[#560e51] uppercase flex items-center gap-1 font-mono pt-2">
                    Enter Contest Arena <ChevronRight className="h-4 w-4" />
                  </span>
                </div>
              )}

              {/* Card 6: Mock Assessment */}
              <div 
                onClick={() => {
                  setActiveTab('mock-sat');
                  sound.playClick();
                }}
                className="bg-white hover:bg-rose-50/50 p-6 rounded-[28px] border-4 border-[#560e51] shadow-[6px_6px_0px_0px_#560e51] cursor-pointer transition-all hover:translate-y-[-2px] space-y-3 flex flex-col justify-between"
              >
                <div>
                  <div className="w-12 h-12 bg-rose-100 rounded-2xl flex items-center justify-center border-2 border-[#560e51] shadow-[2px_2px_0px_0px_#560e51] mb-3">
                    <Award className="h-6 w-6 text-rose-700" />
                  </div>
                  <span className="text-[10px] font-mono font-black uppercase text-rose-700">Papers 1, 2 &amp; 3 Parallel Mock</span>
                  <h3 className="text-xl font-black text-[#560e51] uppercase tracking-tight mt-1">ASAS Mock Test 📝</h3>
                  <p className="text-xs font-bold text-slate-600 leading-relaxed mt-1">
                    Full SD Auliya Stage 4 ASAS simulation: Paper 1 Reading &amp; Usage (34), Paper 2 Listening Audio (17), and Paper 3 Writing (20)!
                  </p>
                </div>
                <span className="text-xs font-black text-[#560e51] uppercase flex items-center gap-1 font-mono pt-2">
                  Open Assessment Terminal <ChevronRight className="h-4 w-4" />
                </span>
              </div>

            </div>

            {/* Featured Literature Spotlight Across Units 1–5 */}
            <div className="bg-white rounded-[32px] p-6 sm:p-8 border-4 border-[#560e51] shadow-[8px_8px_0px_0px_#560e51] space-y-5">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b-2 border-fuchsia-100 pb-4">
                <div>
                  <span className="text-xs font-black uppercase tracking-widest text-[#9b2c98] font-mono">
                    Units 1–5 Literature &amp; Audio Spotlight
                  </span>
                  <h3 className="text-xl sm:text-2xl font-black text-[#560e51] uppercase tracking-tight">
                    {currentSpotlight.title}
                  </h3>
                </div>
                <button
                  onClick={playStoryTTS}
                  className={`px-5 py-2.5 rounded-xl font-black text-xs uppercase tracking-tight border-2 border-[#560e51] flex items-center gap-2 cursor-pointer shadow-[2px_2px_0px_0px_#560e51] shrink-0 transition-all ${
                    isPlayingStory
                      ? 'bg-amber-400 text-[#560e51]'
                      : 'bg-[#78c222] hover:bg-[#68ab1c] text-[#560e51]'
                  }`}
                >
                  <Volume2 className="h-4 w-4" />
                  <span>{isPlayingStory ? 'Stop Audio' : 'Listen Aloud 🔊'}</span>
                </button>
              </div>

              {/* 5-Unit Literature Tabs */}
              <div className="flex flex-wrap gap-2">
                {([1, 2, 3, 4, 5] as const).map((u) => (
                  <button
                    key={u}
                    onClick={() => {
                      humanVoice.stop();
                      setIsPlayingStory(false);
                      setSpotlightUnit(u);
                      sound.playClick();
                    }}
                    className={`px-3.5 py-2 rounded-xl text-xs font-black uppercase border-2 border-[#560e51] cursor-pointer transition-all ${
                      spotlightUnit === u
                        ? 'bg-[#9b2c98] text-white shadow-[2px_2px_0px_0px_#560e51]'
                        : 'bg-[#fefaf0] text-[#560e51] hover:bg-fuchsia-50'
                    }`}
                  >
                    Unit {u} · Lesson {spotlightMap[u].lesson}
                  </button>
                ))}
              </div>

              <div className="p-5 bg-[#fefaf0] border-2 border-[#560e51] rounded-2xl shadow-[3px_3px_0px_0px_#560e51]">
                <p className="text-sm sm:text-base font-bold text-slate-800 leading-relaxed">
                  {currentSpotlight.text}
                </p>
              </div>

              {/* Islamic Values Integration Card */}
              <div className="bg-emerald-50 rounded-2xl p-5 border-3 border-emerald-700 shadow-[4px_4px_0px_0px_#047857]">
                <div className="flex items-center gap-2.5 mb-2">
                  <span className="text-xl">☪️</span>
                  <h4 className="text-sm sm:text-base font-black text-emerald-950 uppercase tracking-tight">
                    Faith, Community &amp; Truth (Surah Hud 11:120)
                  </h4>
                </div>
                <p className="text-center font-serif text-lg font-bold text-emerald-950 py-1">
                  وَكُلًّا نَّقُصُّ عَلَيْكَ مِنْ أَنبَاءِ الرُّسُلِ مَا نُثَبِّتُ بِهِ فُؤَادَكَ
                </p>
                <p className="text-xs sm:text-sm font-bold italic text-emerald-900 leading-relaxed text-center mb-2">
                  &ldquo;And each story We relate to you from the news of the messengers is that by which We make firm your heart...&rdquo;
                </p>
                <p className="text-xs font-semibold text-emerald-950">
                  💡 <strong>SD Auliya Character Reflection:</strong> Across Units 1–5 we learn caring <em>Ukhuwah</em> for neighbours, awe at Allah&apos;s universe, wise care of our homes, gratitude for wholesome food, and <em>Amanah</em> &amp; courage in every test!
                </p>
              </div>
            </div>

            {/* Revision Guide */}
            <UnitSummaryGuide
              onNavigateTab={(tab) => {
                setActiveTab(tab);
                sound.playClick();
              }}
              genAlphaMode={genAlphaMode}
            />

          </motion.div>
        )}

        {/* --- VIEW TABS --- */}
        <AnimatePresence mode="wait">
          
          {/* TAB 1: FLASHCARDS */}
          {activeTab === 'flashcards' && (
            <motion.div
              key="view-flashcards"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.15 }}
            >
              <FlashcardModule
                progress={progress}
                onMarkReviewed={handleMarkVocabReviewed}
                isTeacherMode={isTeacherMode}
                genAlphaMode={genAlphaMode}
              />
            </motion.div>
          )}

          {/* TAB 2: GRAMMAR LAB */}
          {activeTab === 'grammar' && (
            <motion.div
              key="view-grammar"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.15 }}
            >
              <GrammarPractice
                progress={progress}
                onUpdateAccuracy={handleUpdateGrammarAccuracy}
                isTeacherMode={isTeacherMode}
                genAlphaMode={genAlphaMode}
              />
            </motion.div>
          )}

          {/* TAB 3: STORY & SUPERHERO LAB */}
          {(activeTab === 'adventure-lab' || activeTab === 'food-lab' || activeTab === 'dream-home') && (
            <motion.div
              key="view-adventure-lab"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.15 }}
            >
              <DreamHomeLab
                genAlphaMode={genAlphaMode}
              />
            </motion.div>
          )}

          {/* TAB 4: CLASSROOM GAMES */}
          {activeTab === 'arcade' && (
            <motion.div
              key="view-games"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.15 }}
            >
              <ClassroomGames
                isTeacherMode={isTeacherMode}
                onGamePlayed={handleGamePlayed}
                teamScores={teamScores}
                setTeamScores={setTeamScores}
                genAlphaMode={genAlphaMode}
              />
            </motion.div>
          )}

          {/* TAB 5: SPELLING BEE (TEACHER ACCESS ONLY) */}
          {activeTab === 'spelling-bee' && (
            <motion.div
              key="spelling-bee"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.15 }}
            >
              {isTeacherMode ? (
                <SpellingBeeContest
                  isTeacherMode={isTeacherMode}
                  genAlphaMode={genAlphaMode}
                />
              ) : (
                <div className="max-w-md mx-auto p-8 bg-white border-4 border-[#560e51] rounded-[32px] shadow-[8px_8px_0px_0px_#560e51] text-center space-y-4">
                  <div className="w-16 h-16 bg-amber-100 rounded-2xl flex items-center justify-center mx-auto border-2 border-[#560e51] shadow-[2px_2px_0px_0px_#560e51]">
                    <Sparkles className="h-8 w-8 text-[#560e51]" />
                  </div>
                  <h3 className="text-xl font-black text-[#560e51] uppercase tracking-tight">Teacher Mode Required</h3>
                  <p className="text-xs font-bold text-slate-700 leading-relaxed">
                    The Spelling Bee Championship & Auditions console is reserved for teachers. Switch to <strong>Teacher Mode</strong> in the header bar to launch the tournament.
                  </p>
                  <button
                    onClick={() => {
                      setIsTeacherMode(true);
                      sound.playClick();
                    }}
                    className="w-full py-3 bg-[#9b2c98] text-white font-black rounded-xl border-2 border-[#560e51] text-xs uppercase shadow-[2px_2px_0px_0px_#560e51] cursor-pointer"
                  >
                    Switch to Teacher Mode 👨‍🏫
                  </button>
                </div>
              )}
            </motion.div>
          )}

          {/* TAB 6: MOCK ASSESSMENT */}
          {activeTab === 'mock-sat' && (
            <motion.div
              key="view-sat"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.15 }}
            >
              <SATMockExam
                progress={progress}
                onSaveMockScore={handleSaveMockScore}
                isTeacherMode={isTeacherMode}
                genAlphaMode={genAlphaMode}
              />
            </motion.div>
          )}

          {/* TAB 7: UNIT GUIDE */}
          {activeTab === 'guide' && (
            <motion.div
              key="view-guide"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.15 }}
            >
              <UnitSummaryGuide
                onNavigateTab={(tab) => {
                  setActiveTab(tab);
                  sound.playClick();
                }}
                genAlphaMode={genAlphaMode}
              />
            </motion.div>
          )}

        </AnimatePresence>

      </main>

      {/* Progress & Stamps Modal */}
      <AnimatePresence>
        {showProgressModal && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm animate-fade-in">
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              className="bg-white rounded-[32px] border-4 border-[#560e51] shadow-[8px_8px_0px_0px_#560e51] p-6 max-w-md w-full relative"
            >
              <div className="flex justify-between items-center pb-3 border-b-2 border-fuchsia-100 mb-4">
                <div className="flex items-center gap-2">
                  <Award className="h-5 w-5 text-[#9b2c98]" />
                  <h3 className="text-base font-black text-[#560e51] uppercase tracking-tight">Student Progress & Stamps</h3>
                </div>
                <button
                  onClick={() => setShowProgressModal(false)}
                  className="p-1.5 bg-fuchsia-50 hover:bg-fuchsia-100 text-[#560e51] rounded-full border-2 border-[#560e51] cursor-pointer"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>

              <ProgressTracker
                progress={progress}
                onResetProgress={handleResetProgress}
                isTeacherMode={isTeacherMode}
                teamScores={teamScores}
              />
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* Footer */}
      <footer className="w-full border-t-2 border-[#560e51]/20 bg-white py-4 px-6 mt-12 text-center text-xs text-[#560e51] font-bold">
        <p>Grade 4 ESL · Units 1–5 Final Semester (ASAS) Review Hub · Cambridge Global English Stage 4 (SD Auliya S.Y 2026-2027)</p>
      </footer>

    </div>
  );
}
