import React from 'react';
import { StudentProgress, ClassroomScores } from '../types';
import { sound } from './SoundManager';
import { Award, RotateCcw } from 'lucide-react';
import { FLASHCARDS } from '../data/reviewData';

interface ProgressTrackerProps {
  progress: StudentProgress;
  onResetProgress: () => void;
  isTeacherMode: boolean;
  teamScores: ClassroomScores;
}

export default function ProgressTracker({
  progress,
  onResetProgress
}: ProgressTrackerProps) {
  const totalVocab = FLASHCARDS.length;
  const masteredVocab = progress.vocabReviewed ? progress.vocabReviewed.length : 0;
  const vocabPct = totalVocab > 0 ? Math.round((masteredVocab / totalVocab) * 100) : 0;

  const p1Done = progress.paper1Score !== undefined && progress.paper1Score !== null;
  const p2Done = progress.paper2Score !== undefined && progress.paper2Score !== null;
  const p3Done = progress.paper3Score !== undefined && progress.paper3Score !== null;

  const stickers = [
    {
      id: 'badge-vocab',
      title: 'Units 1–5 Vocab Explorer 📚',
      desc: 'Mastered 10+ key words across Community, Earth, Homes, Food & Adventures.',
      unlocked: masteredVocab >= 10,
      badgeColor: 'bg-amber-300 text-amber-950 border-amber-600'
    },
    {
      id: 'badge-scholar',
      title: 'ASAS Bilingual Scholar 🏅',
      desc: 'Mastered 25+ flashcards across Units 1–5.',
      unlocked: masteredVocab >= 25,
      badgeColor: 'bg-fuchsia-300 text-fuchsia-950 border-fuchsia-600'
    },
    {
      id: 'badge-grammar',
      title: 'Use of English Master ⚙️',
      desc: 'Practiced Grammar Labs from Units 1–5.',
      unlocked: Object.keys(progress.grammarAccuracy).length > 0,
      badgeColor: 'bg-purple-300 text-purple-950 border-purple-600'
    },
    {
      id: 'badge-asas',
      title: 'ASAS Mock Champion 📝',
      desc: 'Completed at least one ASAS Mock Paper (Paper 1, 2, or 3).',
      unlocked: progress.mockExamCompleted || p1Done || p2Done || p3Done,
      badgeColor: 'bg-[#78c222] text-[#560e51] border-[#560e51]'
    },
    {
      id: 'badge-arcade',
      title: 'Classroom Team Pro 🎮',
      desc: 'Played Units 1–5 interactive classroom team games.',
      unlocked: progress.gamesPlayed.length > 0,
      badgeColor: 'bg-sky-300 text-sky-950 border-sky-600'
    }
  ];

  const totalBadgesEarned = stickers.filter(s => s.unlocked).length;

  return (
    <div className="w-full space-y-5">
      {/* Lesson Progress Breakdown */}
      <div className="space-y-3.5">
        <div>
          <div className="flex justify-between text-xs font-black text-slate-900 mb-1">
            <span className="text-[#560e51]">UNITS 1–5 VOCABULARY MASTERY</span>
            <span className="font-mono text-[#9b2c98]">{masteredVocab}/{totalVocab} cards</span>
          </div>
          <div className="h-3.5 w-full bg-fuchsia-100 border-2 border-[#560e51] rounded-full overflow-hidden">
            <div
              className="h-full bg-[#78c222] border-r-2 border-[#560e51] transition-all duration-700"
              style={{ width: `${vocabPct}%` }}
            />
          </div>
        </div>

        {/* 3-Paper Exam track log */}
        <div className="bg-[#fdf2fe] border-2 border-[#560e51] rounded-xl p-3 space-y-2 text-xs shadow-[2px_2px_0px_0px_#560e51]">
          <span className="font-black text-[#9b2c98] font-mono text-[10px] block uppercase leading-none">
            ASAS STAGE 4 MOCK SCORES (PAPERS 1–3)
          </span>
          <div className="grid grid-cols-3 gap-2 pt-1 text-center">
            <div className="bg-white rounded-lg p-1.5 border border-[#560e51]/30">
              <span className="text-[10px] font-mono font-bold text-slate-500 block">Paper 1</span>
              <span className="font-black text-[#560e51]">
                {p1Done ? `${progress.paper1Score}/34` : '—'}
              </span>
            </div>
            <div className="bg-white rounded-lg p-1.5 border border-[#560e51]/30">
              <span className="text-[10px] font-mono font-bold text-slate-500 block">Paper 2</span>
              <span className="font-black text-[#560e51]">
                {p2Done ? `${progress.paper2Score}/17` : '—'}
              </span>
            </div>
            <div className="bg-white rounded-lg p-1.5 border border-[#560e51]/30">
              <span className="text-[10px] font-mono font-bold text-slate-500 block">Paper 3</span>
              <span className="font-black text-[#560e51]">
                {p3Done ? `${progress.paper3Score}/20` : '—'}
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Grid of Badges */}
      <div className="border-t-2 border-fuchsia-100 pt-4">
        <div className="flex justify-between items-center mb-3">
          <span className="text-[10px] font-black tracking-widest text-[#560e51] uppercase font-mono">
            ASAS BADGES ({totalBadgesEarned}/{stickers.length})
          </span>
        </div>

        <div className="grid grid-cols-1 gap-2">
          {stickers.map(stamp => (
            <div
              key={stamp.id}
              className={`flex items-center gap-2.5 p-2 rounded-xl border-2 transition-all ${
                stamp.unlocked
                  ? 'bg-[#fefaf0] border-[#560e51] text-slate-900 shadow-[2px_2px_0px_0px_#560e51]'
                  : 'bg-slate-50 border-slate-200 text-slate-400 opacity-55'
              }`}
            >
              <div className={`w-8 h-8 rounded-lg border-2 ${stamp.unlocked ? `${stamp.badgeColor} shadow-[1px_1px_0px_0px_#560e51]` : 'bg-slate-200 border-slate-300 text-slate-400'} flex items-center justify-center shrink-0`}>
                <Award className="h-4 w-4" />
              </div>
              <div className="flex-1 min-w-0">
                <p className={`text-xs font-black tracking-tight leading-none ${stamp.unlocked ? 'text-slate-900' : 'text-slate-400'}`}>{stamp.title}</p>
                <p className="text-[10px] text-slate-500 truncate mt-0.5 leading-tight font-medium">{stamp.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Reset progress */}
      <div className="border-t-2 border-fuchsia-100 pt-3 flex justify-end">
        <button
          id="btn-wipe-analytics"
          onClick={() => {
            onResetProgress();
            sound.playWrong();
          }}
          className="flex items-center gap-1.5 text-rose-500 hover:text-rose-600 text-[10px] font-black uppercase font-mono tracking-tight cursor-pointer"
        >
          <RotateCcw className="h-3 w-3" /> Reset Student Log
        </button>
      </div>
    </div>
  );
}
