import React, { useState } from 'react';
import { GRAMMAR_EXERCISES } from '../data/reviewData';
import { sound } from './SoundManager';
import { humanVoice } from '../utils/humanVoice';
import { AlertTriangle, RefreshCw, Volume2, Check, ArrowRight } from 'lucide-react';

interface GrammarPracticeProps {
  progress: { grammarAccuracy: { [key: string]: number } };
  onUpdateAccuracy: (category: string, accuracy: number) => void;
  isTeacherMode: boolean;
  genAlphaMode?: boolean;
}

type GrammarTab = 'unit1' | 'unit2' | 'unit3' | 'unit4' | 'unit5';

export default function GrammarPractice({
  progress,
  onUpdateAccuracy,
  genAlphaMode = false
}: GrammarPracticeProps) {
  const [activeTab, setActiveTab] = useState<GrammarTab>('unit1');
  const [userAnswers, setUserAnswers] = useState<{ [qId: string]: string }>({});
  const [showResults, setShowResults] = useState(false);

  const currentExercises = GRAMMAR_EXERCISES[activeTab] || GRAMMAR_EXERCISES.unit1;

  const handleSelectOption = (qId: string, option: string) => {
    sound.playClick();
    setUserAnswers(prev => ({
      ...prev,
      [qId]: option
    }));
  };

  const calculateScore = () => {
    let correctCount = 0;
    currentExercises.forEach(ex => {
      if (userAnswers[ex.id] === ex.correct) {
        correctCount++;
      }
    });
    const percentage = Math.round((correctCount / currentExercises.length) * 100);
    onUpdateAccuracy(activeTab, percentage);
    setShowResults(true);
    if (percentage >= 80) {
      sound.playWin();
    } else {
      sound.playCorrect();
    }
  };

  const handleReset = () => {
    sound.playClick();
    setUserAnswers({});
    setShowResults(false);
  };

  const speakSentence = (sentence: string) => {
    humanVoice.speak(sentence, { rate: 0.9 });
  };

  const tabs: { id: GrammarTab; label: string; icon: string; topic: string }[] = [
    { id: 'unit1', label: 'Unit 1: Community', icon: '👨‍👩‍👧‍👦', topic: '-ing / to+V1 & Frequency' },
    { id: 'unit2', label: 'Unit 2: Earth & Space', icon: '🪐', topic: 'Comparatives & Superlatives' },
    { id: 'unit3', label: 'Unit 3: Homes', icon: '🏡', topic: 'Modals & Infinitive Purpose' },
    { id: 'unit4', label: 'Unit 4: Food', icon: '🍫', topic: 'Quantifiers & Passive' },
    { id: 'unit5', label: 'Unit 5: Adventures', icon: '⚔️', topic: 'Imperatives & Past Simple' }
  ];

  const currentAccuracy = progress.grammarAccuracy[activeTab] || 0;

  return (
    <div className="space-y-6">
      {/* HEADER BANNER */}
      <div className="bg-white p-6 rounded-3xl border-3 border-[#560e51] shadow-[4px_4px_0px_0px_#560e51] flex flex-col lg:flex-row lg:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2">
            <span className="bg-[#9b2c98] text-white px-3 py-0.5 rounded-full text-xs font-black uppercase tracking-wider border border-[#560e51]">
              Units 1–5 Grammar Labs
            </span>
            <span className="text-xs font-black text-[#78c222] bg-[#560e51] px-2.5 py-0.5 rounded-full">
              Unit Accuracy: {currentAccuracy}%
            </span>
          </div>
          <h2 className="text-2xl sm:text-3xl font-black text-slate-900 mt-1">
            Final Semester Grammar Mastery (Units 1–5)
          </h2>
          <p className="text-xs sm:text-sm text-slate-600 mt-1">
            Practice every core Use-of-English skill tested in ASAS Papers 1 &amp; 3 across Cambridge Global English Stage 4 Units 1–5!
            {genAlphaMode && ' (Clean 100% accuracy = +9999 ASAS Scholar Aura!)'}
          </p>
        </div>

        {/* UNIT TABS SELECTOR */}
        <div className="flex flex-wrap gap-1.5 max-w-2xl">
          {tabs.map(t => (
            <button
              key={t.id}
              onClick={() => {
                setActiveTab(t.id);
                setUserAnswers({});
                setShowResults(false);
                sound.playClick();
              }}
              className={`px-3 py-1.5 rounded-xl text-xs font-black transition-all cursor-pointer border-2 flex items-center gap-1.5 ${
                activeTab === t.id
                  ? 'bg-[#560e51] text-[#78c222] border-[#560e51] shadow-[2px_2px_0px_0px_#78c222]'
                  : 'bg-fuchsia-50 text-slate-700 border-fuchsia-200 hover:border-[#560e51]'
              }`}
            >
              <span>{t.icon}</span>
              <span>{t.label}</span>
            </button>
          ))}
        </div>
      </div>

      {/* RULE CHEAT SHEET BOX */}
      <div className="bg-gradient-to-r from-fuchsia-50 via-white to-lime-50 p-5 rounded-3xl border-2 border-[#560e51] shadow-[3px_3px_0px_0px_#560e51]">
        {activeTab === 'unit1' && (
          <div>
            <h3 className="text-sm font-black uppercase tracking-wider text-[#9b2c98]">
              👨‍👩‍👧‍👦 Unit 1 Cheat Sheet: -ing vs Infinitive (to+V1), Both/Too/But &amp; Frequency Adverbs
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-3 mt-3 text-xs">
              <div className="p-3 bg-white rounded-2xl border-2 border-sky-300">
                <span className="font-black text-sky-900 block mb-1">Verb + -ing vs Verb + to + V1:</span>
                <p className="text-slate-700"><strong>enjoy / like / practise / prefer + -ing</strong> (enjoy painting)</p>
                <p className="text-slate-700"><strong>learn / want / hope / plan + to + V1</strong> (learning to play)</p>
              </div>
              <div className="p-3 bg-white rounded-2xl border-2 border-emerald-300">
                <span className="font-black text-emerald-800 block mb-1">Adverbs of Frequency Order:</span>
                <p className="text-slate-700">Before main verb: <em>usually <strong>serves</strong></em></p>
                <p className="text-slate-700">After &ldquo;to be&rdquo;: <em><strong>is</strong> hardly ever</em></p>
              </div>
              <div className="p-3 bg-white rounded-2xl border-2 border-amber-300">
                <span className="font-black text-amber-900 block mb-1">Both, Too &amp; But:</span>
                <p className="text-slate-700"><strong>Both</strong> A and B share hobbies.</p>
                <p className="text-slate-700">Use <strong>but</strong> to contrast differences.</p>
              </div>
            </div>
          </div>
        )}

        {activeTab === 'unit2' && (
          <div>
            <h3 className="text-sm font-black uppercase tracking-wider text-[#9b2c98]">
              🪐 Unit 2 Cheat Sheet: Comparatives, Superlatives &amp; Present Continuous
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-3 mt-3 text-xs">
              <div className="p-3 bg-white rounded-2xl border-2 border-sky-300">
                <span className="font-black text-sky-900 block mb-1">Comparatives (2 things + than):</span>
                <p className="text-slate-700">dry → <strong>drier than</strong> · hot → <strong>hotter than</strong></p>
                <p className="text-slate-700">Long adj: <strong>more beautiful than</strong></p>
              </div>
              <div className="p-3 bg-white rounded-2xl border-2 border-indigo-300">
                <span className="font-black text-indigo-900 block mb-1">Superlatives (3+ things with &ldquo;the&rdquo;):</span>
                <p className="text-slate-700">large → <strong>the largest</strong> · icy → <strong>the iciest</strong></p>
                <p className="text-slate-700">Irregular: good → better → <strong>best</strong> | bad → worse → <strong>worst</strong></p>
              </div>
              <div className="p-3 bg-white rounded-2xl border-2 border-emerald-300">
                <span className="font-black text-emerald-800 block mb-1">Orbit Facts vs Now:</span>
                <p className="text-slate-700">Space facts = Present Simple (<em>takes 12 months to orbit</em>)</p>
                <p className="text-slate-700">Right now = Present Continuous (<em>are shining</em>)</p>
              </div>
            </div>
          </div>
        )}

        {activeTab === 'unit3' && (
          <div>
            <h3 className="text-sm font-black uppercase tracking-wider text-[#9b2c98]">
              🏡 Unit 3 Cheat Sheet: Infinitives of Purpose, Modals of Possibility &amp; Yes/No Questions
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-3 mt-3 text-xs">
              <div className="p-3 bg-white rounded-2xl border-2 border-emerald-300">
                <span className="font-black text-emerald-800 block mb-1">Infinitive of Purpose (Why?):</span>
                <p className="text-slate-700">Use <strong>to + Base Verb 1</strong> for purpose:</p>
                <p className="text-slate-700"><em>solar panels <strong>to provide</strong> electricity</em></p>
              </div>
              <div className="p-3 bg-white rounded-2xl border-2 border-amber-300">
                <span className="font-black text-amber-900 block mb-1">Modals of Possibility:</span>
                <p className="text-slate-700">100% sure = <strong>must</strong> | Maybe = <strong>might / could</strong></p>
                <p className="text-slate-700">0% impossible = <strong>can&apos;t</strong> (never mustn&apos;t!)</p>
              </div>
              <div className="p-3 bg-white rounded-2xl border-2 border-sky-300">
                <span className="font-black text-sky-900 block mb-1">Yes / No Questions:</span>
                <p className="text-slate-700">Action verb: <strong>Do / Does</strong> + Subj + V1?</p>
                <p className="text-slate-700">Adjective/Noun: <strong>Is / Are</strong> + Subj...?</p>
              </div>
            </div>
          </div>
        )}

        {activeTab === 'unit4' && (
          <div>
            <h3 className="text-sm font-black uppercase tracking-wider text-[#9b2c98]">
              🍫 Unit 4 Cheat Sheet: Some/Any, Quantifiers, Present Passive &amp; Connectives
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-3 mt-3 text-xs">
              <div className="p-3 bg-white rounded-2xl border-2 border-amber-300">
                <span className="font-black text-amber-900 block mb-1">Countable vs Uncountable:</span>
                <p className="text-slate-700">Countable: <strong>a few</strong> pods | Uncountable: <strong>a little</strong> sugar</p>
                <p className="text-slate-700">Both: <strong>a lot of / plenty of</strong></p>
              </div>
              <div className="p-3 bg-white rounded-2xl border-2 border-fuchsia-300">
                <span className="font-black text-[#560e51] block mb-1">Present Simple Passive (Process):</span>
                <p className="text-slate-700"><strong>is / are + Past Participle (V3)</strong></p>
                <p className="text-slate-700"><em>Cacao beans <strong>are dried</strong> in the sun.</em></p>
              </div>
              <div className="p-3 bg-white rounded-2xl border-2 border-emerald-300">
                <span className="font-black text-emerald-800 block mb-1">Connectives (Paper 3 Q10!):</span>
                <p className="text-slate-700"><strong>because</strong> (reason) · <strong>so</strong> (result)</p>
                <p className="text-slate-700"><strong>after / then / before</strong> (time) · <strong>where</strong> (place)</p>
              </div>
            </div>
          </div>
        )}

        {activeTab === 'unit5' && (
          <div>
            <h3 className="text-sm font-black uppercase tracking-wider text-[#9b2c98]">
              ⚔️ Unit 5 Cheat Sheet: Imperatives, Past Simple Spelling, Irregulars &amp; Speech Marks
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-3 mt-3 text-xs">
              <div className="p-3 bg-white rounded-2xl border-2 border-emerald-300">
                <span className="font-black text-emerald-800 block mb-1">Imperatives &amp; Don&apos;t:</span>
                <p className="text-slate-700">Positive: <strong>Draw</strong> a circle. <strong>Talk</strong> quietly.</p>
                <p className="text-slate-700">Negative: <strong>Don&apos;t press</strong> too hard!</p>
              </div>
              <div className="p-3 bg-white rounded-2xl border-2 border-sky-300">
                <span className="font-black text-sky-900 block mb-1">Past Simple &amp; Negatives:</span>
                <p className="text-slate-700">carry → <strong>carried</strong> · drop → <strong>dropped</strong></p>
                <p className="text-slate-700"><strong>didn&apos;t + V1</strong> (<em>didn&apos;t sleep</em>) · choose → <strong>chose</strong></p>
              </div>
              <div className="p-3 bg-white rounded-2xl border-2 border-fuchsia-300">
                <span className="font-black text-[#560e51] block mb-1">Dialogue Punctuation:</span>
                <p className="text-slate-700"><strong>&apos;Let me out! Help!&apos;</strong> cried a voice.</p>
                <p className="text-slate-700">Put ? or ! inside the speech marks.</p>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* QUESTIONS LIST */}
      <div className="space-y-4">
        {currentExercises.map((ex, index) => {
          const selected = userAnswers[ex.id];
          const isCorrect = selected === ex.correct;

          return (
            <div
              key={ex.id}
              className={`p-5 rounded-3xl border-3 transition-all ${
                showResults
                  ? isCorrect
                    ? 'bg-lime-50 border-[#78c222] shadow-[3px_3px_0px_0px_#78c222]'
                    : 'bg-rose-50 border-rose-400 shadow-[3px_3px_0px_0px_#f43f5e]'
                  : 'bg-white border-[#560e51] shadow-[3px_3px_0px_0px_#560e51]'
              }`}
            >
              <div className="flex items-start justify-between gap-3">
                <div className="flex-1">
                  <div className="flex items-center gap-2 mb-2">
                    <span className="px-2 py-0.5 rounded-md bg-[#9b2c98] text-white text-[10px] font-black uppercase">
                      Question {index + 1}
                    </span>
                    <button
                      onClick={() => speakSentence(ex.sentence.replace('_____', 'blank'))}
                      className="p-1 rounded-lg bg-fuchsia-100 text-[#560e51] hover:bg-fuchsia-200 cursor-pointer"
                      title="Read aloud"
                    >
                      <Volume2 className="h-3.5 w-3.5" />
                    </button>
                  </div>

                  <p className="text-base sm:text-lg font-black text-slate-900">
                    {ex.sentence}
                  </p>
                </div>

                {showResults && (
                  <div className="shrink-0">
                    {isCorrect ? (
                      <span className="p-1.5 rounded-full bg-[#78c222] text-[#560e51] block font-black">
                        <Check className="h-5 w-5 stroke-[3]" />
                      </span>
                    ) : (
                      <span className="p-1.5 rounded-full bg-rose-500 text-white block font-black">
                        <AlertTriangle className="h-5 w-5" />
                      </span>
                    )}
                  </div>
                )}
              </div>

              <div className="flex flex-wrap gap-2.5 mt-4">
                {ex.options.map((opt: string) => {
                  const isOptSelected = selected === opt;
                  let btnClass = 'bg-white text-slate-800 border-2 border-slate-300 hover:border-[#560e51]';

                  if (showResults) {
                    if (opt === ex.correct) {
                      btnClass = 'bg-[#78c222] text-[#560e51] border-2 border-[#560e51] font-black';
                    } else if (isOptSelected && !isCorrect) {
                      btnClass = 'bg-rose-500 text-white border-2 border-rose-700 font-bold';
                    }
                  } else if (isOptSelected) {
                    btnClass = 'bg-[#9b2c98] text-white border-2 border-[#560e51] font-black shadow-[2px_2px_0px_0px_#560e51]';
                  }

                  return (
                    <button
                      key={opt}
                      disabled={showResults}
                      onClick={() => handleSelectOption(ex.id, opt)}
                      className={`px-4 py-2 rounded-2xl text-sm font-bold transition-all cursor-pointer ${btnClass}`}
                    >
                      {opt}
                    </button>
                  );
                })}
              </div>

              {showResults && (
                <div className="mt-3 pt-3 border-t-2 border-dashed border-slate-200 text-xs font-semibold text-slate-700">
                  <span className="font-black text-[#560e51]">Rule: </span>
                  {ex.rule}
                </div>
              )}
            </div>
          );
        })}
      </div>

      {/* SUBMISSION / ACTION CONTROLS */}
      <div className="flex items-center justify-between p-4 bg-white rounded-3xl border-3 border-[#560e51] shadow-[3px_3px_0px_0px_#560e51]">
        <button
          onClick={handleReset}
          className="px-4 py-2.5 rounded-2xl bg-slate-100 hover:bg-slate-200 text-slate-700 font-black text-xs uppercase tracking-wider border-2 border-slate-300 cursor-pointer flex items-center gap-1.5"
        >
          <RefreshCw className="h-4 w-4" />
          <span>Reset Answers</span>
        </button>

        {!showResults ? (
          <button
            onClick={calculateScore}
            disabled={Object.keys(userAnswers).length === 0}
            className="px-6 py-2.5 rounded-2xl bg-[#78c222] hover:bg-lime-400 text-[#560e51] font-black text-xs uppercase tracking-wider border-2 border-[#560e51] shadow-[2px_2px_0px_0px_#560e51] cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed flex items-center gap-1.5"
          >
            <span>Check Answers</span>
            <ArrowRight className="h-4 w-4" />
          </button>
        ) : (
          <div className="flex items-center gap-2">
            <span className="text-xs font-black text-slate-700">
              Completed! Switch to another Unit 1–5 grammar tab above.
            </span>
          </div>
        )}
      </div>
    </div>
  );
}
