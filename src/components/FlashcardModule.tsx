import React, { useState } from 'react';
import { FLASHCARDS } from '../data/reviewData';
import { Flashcard, FlashcardCategory } from '../types';
import { sound } from './SoundManager';
import { humanVoice } from '../utils/humanVoice';
import {
  ChevronLeft,
  ChevronRight,
  RefreshCw,
  CheckCircle2,
  Volume2,
  Sparkles,
  Compass,
  Search,
  BookOpen,
  LayoutGrid,
  Layers,
  Shield,
  ArrowRightLeft
} from 'lucide-react';

const ALPHAZ_ADVENTURE_LINGO: { [word: string]: { slang: string; desc: string; eg: string } } = {
  'Keen on / Into': {
    slang: 'Hobby Buff Unlocked 🎯',
    desc: 'Ways to say what your family genuinely loves doing together.',
    eg: 'We\'re really keen on cooking = S-tier family bonding!'
  },
  'Hardly ever': {
    slang: 'Rare 5% Spawn Rate 📊',
    desc: 'Adverb of frequency meaning almost never (~5%).',
    eg: 'Tariq hardly ever misses practice—pure determination!'
  },
  Orbit: {
    slang: 'Cosmic Loop Path 🪐',
    desc: 'Moving around a star or planet in space.',
    eg: 'Earth takes 12 months to orbit the Sun—Paper 3 Part 1 classic!'
  },
  'Eco-house': {
    slang: 'Green Base Build 🏡',
    desc: 'Planet-friendly home using solar panels, mud, stone, and recycled wood.',
    eg: 'Dr. Karim\'s eco-house has zero wasted energy aura!'
  },
  'Must / Might / Can\'t': {
    slang: 'Detective Probability Meter 🔍',
    desc: 'Modal verbs for guessing: 100% must, 50% might, 0% can\'t!',
    eg: 'That tiny cabin can\'t be a palace—it might be a tree house!'
  },
  'Crunchy & Spiky': {
    slang: '5-Senses Food Stats 🍍',
    desc: 'Unit 4 adjectives describing texture & taste in poems and menus.',
    eg: 'Pineapple = spiky outside, juicy & sweet inside!'
  },
  'Greedy vs Generous': {
    slang: 'Factory Character Alignment 🍫',
    desc: 'Sharing freely (Charlie = generous) vs taking everything (Augustus = greedy).',
    eg: 'Stay generous like Charlie, zero Augustus energy!'
  },
  'Brave & Loyal': {
    slang: 'Heroic Duo Energy 🦁',
    desc: 'Never backing down from danger and always helping your friends.',
    eg: 'Kehan, Bariel, and Horaf = certified loyal Seekers squad!'
  },
  'Ravine & Sword': {
    slang: 'Quest Boss Obstacle ⚔️',
    desc: 'Deep cliff valley crossed by magic swords with a silent W!',
    eg: 'Remember the silent W in "sword" for Spelling Bee & Paper 3!'
  }
};

interface FlashcardModuleProps {
  progress: { vocabReviewed: string[] };
  onMarkReviewed: (id: string, mastered: boolean) => void;
  isTeacherMode: boolean;
  genAlphaMode?: boolean;
  forceCategory?: FlashcardCategory;
}

export default function FlashcardModule({
  progress,
  onMarkReviewed,
  genAlphaMode = false,
  forceCategory
}: FlashcardModuleProps) {
  const [selectedCategory, setSelectedCategory] = useState<string>(forceCategory || 'all');
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isFlipped, setIsFlipped] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [viewMode, setViewMode] = useState<'card' | 'grid'>('card');
  const [frontLanguage, setFrontLanguage] = useState<'en' | 'id'>('en');

  const filteredCards = FLASHCARDS.filter(card => {
    const matchesCategory = selectedCategory === 'all' || card.category === selectedCategory;
    const q = searchQuery.toLowerCase().trim();
    if (!q) return matchesCategory;
    const matchesSearch =
      card.word.toLowerCase().includes(q) ||
      card.translation.toLowerCase().includes(q) ||
      (card.translationId && card.translationId.toLowerCase().includes(q)) ||
      card.example.toLowerCase().includes(q);
    return matchesCategory && matchesSearch;
  });

  const safeIndex = currentIndex < filteredCards.length ? currentIndex : 0;
  const activeCard: Flashcard | undefined = filteredCards[safeIndex];

  const handleNext = () => {
    sound.playClick();
    setIsFlipped(false);
    if (safeIndex < filteredCards.length - 1) {
      setCurrentIndex(safeIndex + 1);
    } else {
      setCurrentIndex(0);
    }
  };

  const handlePrev = () => {
    sound.playClick();
    setIsFlipped(false);
    if (safeIndex > 0) {
      setCurrentIndex(safeIndex - 1);
    } else {
      setCurrentIndex(filteredCards.length - 1);
    }
  };

  const handleFlip = () => {
    sound.playClick();
    setIsFlipped(prev => !prev);
  };

  const speakWord = (text: string, e?: React.MouseEvent) => {
    if (e) e.stopPropagation();
    sound.playClick();
    humanVoice.speak(text, { rate: 0.9 });
  };

  const toggleMastery = (cardId: string) => {
    const isMastered = progress.vocabReviewed.includes(cardId);
    if (!isMastered) {
      sound.playCorrect();
    } else {
      sound.playClick();
    }
    onMarkReviewed(cardId, !isMastered);
  };

  const categories = [
    { id: 'all', label: `All Units 1–5 (${FLASHCARDS.length}) 🗺️` },
    { id: 'u1-community', label: 'Unit 1: Our Community 👨‍👩‍👧‍👦' },
    { id: 'u2-earth-space', label: 'Unit 2: Earth & Beyond 🪐' },
    { id: 'u3-homes', label: 'Unit 3: Homes & Eco-Houses 🏡' },
    { id: 'u4-food', label: 'Unit 4: Food & Chocolate 🍫' },
    { id: 'u5-adventures', label: 'Unit 5: Adventures & Heroes ⚔️' }
  ];

  const getCategoryThemeClass = (cat: string) => {
    switch (cat) {
      case 'u1-community': return 'bg-sky-100 text-sky-900 border-sky-400';
      case 'u2-earth-space': return 'bg-indigo-100 text-indigo-900 border-indigo-400';
      case 'u3-homes': return 'bg-emerald-100 text-emerald-900 border-emerald-400';
      case 'u4-food': return 'bg-amber-100 text-amber-900 border-amber-400';
      case 'u5-adventures': return 'bg-fuchsia-100 text-fuchsia-900 border-fuchsia-400';
      default: return 'bg-slate-100 text-slate-700 border-slate-400';
    }
  };

  const getWordTypeBadge = (wt?: string) => {
    switch (wt) {
      case 'story-element': return '📖 Unsur Cerita (Story Element)';
      case 'adjective': return '✨ Kata Sifat (Personal Quality Adjective)';
      case 'verb': return '⚡ Kata Kerja (Action Verb / Imperative)';
      case 'past-simple': return '⏳ Kata Kerja Lampau (Past Simple Verb)';
      case 'phrase': return '💬 Frasa & Tata Bahasa Penting';
      case 'noun': return '🏷️ Kata Benda (Adventure Noun)';
      default: return null;
    }
  };

  const alphaData = activeCard && ALPHAZ_ADVENTURE_LINGO[activeCard.word];
  const isCurrentMastered = activeCard ? progress.vocabReviewed.includes(activeCard.id) : false;

  const showFrontEnglish = frontLanguage === 'en';

  return (
    <div className="space-y-6">
      {/* HEADER & CONTROLS */}
      <div className="bg-white p-5 rounded-3xl border-3 border-[#560e51] shadow-[4px_4px_0px_0px_#560e51] flex flex-col gap-4">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <div className="flex items-center gap-2">
              <span className="bg-[#78c222] text-[#560e51] px-2.5 py-0.5 rounded-full text-xs font-black uppercase tracking-wider border border-[#560e51]">
                Units 1–5 · Bilingual Flip Cards
              </span>
              <span className="text-xs font-bold text-[#9b2c98]">
                {progress.vocabReviewed.length} of {FLASHCARDS.length} Mastered
              </span>
            </div>
            <h2 className="text-2xl font-black text-slate-900 mt-1 flex items-center gap-2">
              <Compass className="h-6 w-6 text-[#9b2c98]" />
              <span>Units 1–5 ASAS Vocabulary Deck</span>
            </h2>
            <p className="text-xs text-slate-600 mt-0.5">
              <strong className="text-[#560e51]">Front:</strong> English · <strong className="text-emerald-700">Back:</strong> Bahasa Indonesia, examples &amp; ASAS Exam notes across all 5 units.
            </p>
          </div>

          {/* Quick Controls: View Mode & Direction Toggle */}
          <div className="flex flex-wrap items-center gap-2">
            <button
              onClick={() => {
                setFrontLanguage(prev => (prev === 'en' ? 'id' : 'en'));
                setIsFlipped(false);
                sound.playClick();
              }}
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl border-2 border-[#560e51] bg-fuchsia-50 hover:bg-fuchsia-100 text-xs font-black text-[#560e51] cursor-pointer shadow-[2px_2px_0px_0px_#560e51]"
              title="Toggle which side appears first"
            >
              <ArrowRightLeft className="h-3.5 w-3.5" />
              <span>
                Front:{' '}
                {frontLanguage === 'en' ? '🇬🇧 English (Standard)' : '🇮🇩 Indonesian (Quiz)'}
              </span>
            </button>

            <div className="flex items-center bg-slate-100 p-1 rounded-xl border-2 border-slate-300">
              <button
                onClick={() => { setViewMode('card'); sound.playClick(); }}
                className={`p-1.5 rounded-lg text-xs font-bold transition-all cursor-pointer ${
                  viewMode === 'card'
                    ? 'bg-[#560e51] text-white shadow-sm'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
                title="Single Flip Card View"
              >
                <Layers className="h-4 w-4" />
              </button>
              <button
                onClick={() => { setViewMode('grid'); sound.playClick(); }}
                className={`p-1.5 rounded-lg text-xs font-bold transition-all cursor-pointer ${
                  viewMode === 'grid'
                    ? 'bg-[#560e51] text-white shadow-sm'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
                title="All Words Grid View"
              >
                <LayoutGrid className="h-4 w-4" />
              </button>
            </div>
          </div>
        </div>

        {/* Search Bar */}
        <div className="flex flex-col sm:flex-row gap-3 pt-2 border-t-2 border-slate-100">
          <div className="relative flex-1">
            <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
            <input
              type="text"
              placeholder="Search adventure word, Indonesian meaning, or example..."
              value={searchQuery}
              onChange={(e) => {
                setSearchQuery(e.target.value);
                setCurrentIndex(0);
                setIsFlipped(false);
              }}
              className="w-full pl-10 pr-4 py-2 bg-slate-50 border-2 border-slate-300 rounded-2xl text-xs font-medium focus:outline-none focus:border-[#560e51] focus:bg-white transition-all"
            />
            {searchQuery && (
              <button
                onClick={() => {
                  setSearchQuery('');
                  setCurrentIndex(0);
                  setIsFlipped(false);
                }}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-xs font-bold text-slate-400 hover:text-slate-700 cursor-pointer"
              >
                ✕
              </button>
            )}
          </div>
        </div>

        {/* Category Filter Buttons */}
        <div className="flex flex-wrap gap-1.5">
          {categories.map(c => (
            <button
              key={c.id}
              onClick={() => {
                setSelectedCategory(c.id);
                setCurrentIndex(0);
                setIsFlipped(false);
                sound.playClick();
              }}
              className={`px-2.5 py-1 rounded-xl text-xs font-black transition-all cursor-pointer border-2 ${
                selectedCategory === c.id
                  ? 'bg-[#9b2c98] text-white border-[#560e51] shadow-[2px_2px_0px_0px_#560e51]'
                  : 'bg-fuchsia-50/70 text-slate-700 border-fuchsia-200 hover:border-[#560e51]'
              }`}
            >
              {c.label}
            </button>
          ))}
        </div>
      </div>

      {/* VIEW MODE 1: SINGLE INTERACTIVE FLIP CARD */}
      {viewMode === 'card' && (
        <>
          {filteredCards.length > 0 && activeCard ? (
            <div className="max-w-2xl mx-auto flex flex-col items-center">
              <div className="w-full flex items-center justify-between mb-3 text-xs font-black text-slate-600 px-2">
                <span>Card {safeIndex + 1} of {filteredCards.length}</span>
                <div className="flex items-center gap-2">
                  <span className="text-[11px] font-bold text-[#9b2c98] bg-fuchsia-100 px-2.5 py-0.5 rounded-full border border-fuchsia-300">
                    {showFrontEnglish ? '🇬🇧 Front: English ➔ 🇮🇩 Back: Indo' : '🇮🇩 Front: Indo ➔ 🇬🇧 Back: English'}
                  </span>
                  <button
                    onClick={() => toggleMastery(activeCard.id)}
                    className={`flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-black transition-all cursor-pointer border-2 ${
                      isCurrentMastered
                        ? 'bg-[#78c222] text-[#560e51] border-[#560e51] shadow-[1.5px_1.5px_0px_0px_#560e51]'
                        : 'bg-white text-slate-600 border-slate-300 hover:border-[#560e51]'
                    }`}
                  >
                    <CheckCircle2 className={`h-4 w-4 ${isCurrentMastered ? 'fill-[#560e51] text-white' : ''}`} />
                    <span>{isCurrentMastered ? 'Mastered! 🎉' : 'Mark Mastered'}</span>
                  </button>
                </div>
              </div>

              {/* 3D FLIP CONTAINER */}
              <div
                onClick={handleFlip}
                className="w-full cursor-pointer flashcard-scene group relative select-none"
              >
                <div
                  className={`w-full grid grid-cols-1 flashcard-inner ${
                    isFlipped ? 'is-flipped' : ''
                  }`}
                >
                  {/* FRONT SIDE */}
                  <div
                    aria-hidden={isFlipped}
                    className={`col-start-1 row-start-1 w-full min-h-[440px] p-6 sm:p-8 rounded-3xl border-4 border-[#560e51] shadow-[6px_6px_0px_0px_#560e51] bg-gradient-to-br from-white via-fuchsia-50/40 to-lime-50/40 flex flex-col justify-between flashcard-face flashcard-front ${
                      isFlipped ? 'pointer-events-none' : 'z-10'
                    }`}
                  >
                    <div>
                      <div className="flex items-center justify-between mb-4">
                        <div className="flex items-center gap-2">
                          <span className="px-2.5 py-1 rounded-full text-xs font-black uppercase tracking-wider bg-indigo-100 text-indigo-900 border border-indigo-300 flex items-center gap-1">
                            <span>{showFrontEnglish ? '🇬🇧 FRONT' : '🇮🇩 DEPAN'}</span>
                          </span>
                          <span className={`px-2.5 py-1 rounded-full text-xs font-black uppercase tracking-wider border-2 ${getCategoryThemeClass(activeCard.category)}`}>
                            Lesson {activeCard.lesson}
                          </span>
                        </div>

                        <button
                          onClick={(e) => speakWord(activeCard.word, e)}
                          className="p-2.5 rounded-2xl bg-[#9b2c98] text-white border-2 border-[#560e51] shadow-[2px_2px_0px_0px_#560e51] hover:bg-[#560e51] active:translate-y-[1px] transition-all cursor-pointer flex items-center gap-1.5 text-xs font-black"
                          title="Listen to native pronunciation"
                        >
                          <Volume2 className="h-4 w-4" />
                          <span>Listen</span>
                        </button>
                      </div>

                      <div className="my-4 text-center">
                        {activeCard.emoji && (
                          <div className="text-4xl mb-2 select-none">
                            {activeCard.emoji}
                          </div>
                        )}
                        <h3 className="text-3xl sm:text-5xl font-black text-slate-900 tracking-tight font-sans">
                          {showFrontEnglish ? activeCard.word : activeCard.translation}
                        </h3>

                        {showFrontEnglish && activeCard.pronunciation && (
                          <span className="inline-block mt-1 font-mono text-xs font-bold text-slate-500 bg-slate-100 px-2 py-0.5 rounded-md border border-slate-200">
                            {activeCard.pronunciation}
                          </span>
                        )}
                      </div>

                      <div className="p-3.5 bg-white/90 rounded-2xl border-2 border-fuchsia-200 shadow-sm mt-3">
                        <div className="flex items-center justify-between mb-1">
                          <span className="text-[10px] font-black uppercase text-[#9b2c98] tracking-wider flex items-center gap-1">
                            <BookOpen className="h-3 w-3" />
                            <span>{showFrontEnglish ? 'Example in Context (English):' : 'Penjelasan (Bahasa Indonesia):'}</span>
                          </span>
                          {showFrontEnglish && (
                            <button
                              onClick={(e) => speakWord(activeCard.example, e)}
                              className="text-[10px] font-bold text-[#560e51] hover:underline flex items-center gap-1 cursor-pointer"
                            >
                              <Volume2 className="h-3 w-3" /> Listen
                            </button>
                          )}
                        </div>
                        <p className="text-xs sm:text-sm font-semibold text-slate-800 leading-relaxed italic">
                          "{showFrontEnglish ? activeCard.example : (activeCard.translationId || activeCard.exampleId || activeCard.translation)}"
                        </p>
                      </div>

                      {genAlphaMode && alphaData && (
                        <div className="mt-3 p-2.5 bg-amber-50 border-2 border-amber-300 rounded-xl">
                          <div className="flex items-center gap-1.5 text-[10px] font-black text-amber-800 uppercase">
                            <Sparkles className="h-3 w-3" />
                            <span>Aura Log: {alphaData.slang}</span>
                          </div>
                          <p className="text-[11px] text-amber-900 mt-0.5 italic font-medium">"{alphaData.eg}"</p>
                        </div>
                      )}
                    </div>

                    <div className="mt-4 pt-3 border-t-2 border-slate-200/80 flex flex-col sm:flex-row items-center justify-between gap-2">
                      <span className="text-xs font-bold text-slate-500 flex items-center gap-1">
                        <span>💡 Tap card to flip</span>
                      </span>

                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          handleFlip();
                        }}
                        className="w-full sm:w-auto px-4 py-2 rounded-xl bg-amber-300 text-[#560e51] border-2 border-[#560e51] shadow-[2px_2px_0px_0px_#560e51] font-black text-xs uppercase tracking-wider hover:bg-amber-400 active:translate-y-[1px] cursor-pointer flex items-center justify-center gap-1.5"
                      >
                        <RefreshCw className="h-3.5 w-3.5" />
                        <span>{showFrontEnglish ? 'Lihat Bahasa Indonesia 🇮🇩 ↻' : 'Show English Answer 🇬🇧 ↻'}</span>
                      </button>
                    </div>
                  </div>

                  {/* BACK SIDE */}
                  <div
                    aria-hidden={!isFlipped}
                    className={`col-start-1 row-start-1 w-full min-h-[440px] p-6 sm:p-8 rounded-3xl border-4 border-[#560e51] shadow-[6px_6px_0px_0px_#560e51] bg-[#fdf2fe] flex flex-col justify-between flashcard-face flashcard-back ${
                      !isFlipped ? 'pointer-events-none' : 'z-10'
                    }`}
                  >
                    <div>
                      <div className="flex items-center justify-between mb-3">
                        <div className="flex items-center gap-2">
                          <span className="px-2.5 py-1 rounded-full text-xs font-black uppercase tracking-wider bg-rose-100 text-rose-900 border border-rose-300 flex items-center gap-1">
                            <span>{showFrontEnglish ? '🇮🇩 BELAKANG (INDONESIA)' : '🇬🇧 BACK (ENGLISH)'}</span>
                          </span>
                          <span className="text-xs font-black text-[#560e51]">
                            {showFrontEnglish ? activeCard.word : activeCard.translation}
                          </span>
                        </div>

                        <button
                          onClick={(e) => speakWord(`${activeCard.word}. ${activeCard.example}`, e)}
                          className="p-2 rounded-xl bg-white text-[#560e51] border-2 border-[#560e51] shadow-[2px_2px_0px_0px_#560e51] hover:bg-fuchsia-100 transition-all cursor-pointer flex items-center gap-1 text-xs font-black"
                          title="Listen to English pronunciation again"
                        >
                          <Volume2 className="h-3.5 w-3.5" />
                          <span>English 🇬🇧</span>
                        </button>
                      </div>

                      <div className="p-4 bg-gradient-to-r from-rose-50 via-white to-amber-50 rounded-2xl border-2 border-rose-300 text-center mb-3 shadow-sm">
                        <span className="text-[10px] font-black uppercase text-rose-700 tracking-wider block mb-0.5">
                          {showFrontEnglish ? 'Arti & Terjemahan Utama (🇮🇩):' : 'English Vocabulary Word (🇬🇧):'}
                        </span>
                        <h4 className="text-2xl sm:text-3xl font-black text-[#560e51]">
                          {showFrontEnglish ? `🇮🇩 ${activeCard.translation}` : `🇬🇧 ${activeCard.word}`}
                        </h4>

                        {showFrontEnglish && activeCard.translationId && (
                          <p className="text-xs text-slate-700 font-medium mt-1.5 max-w-lg mx-auto">
                            {activeCard.translationId}
                          </p>
                        )}
                      </div>

                      <div className="space-y-2.5">
                        {(showFrontEnglish ? activeCard.exampleId : activeCard.example) && (
                          <div className="p-3 bg-white rounded-2xl border-2 border-fuchsia-200">
                            <span className="text-[10px] font-black uppercase text-[#9b2c98] block tracking-wider mb-0.5">
                              {showFrontEnglish ? '🇮🇩 Terjemahan Contoh Kalimat:' : '🇬🇧 Example Sentence:'}
                            </span>
                            <p className="text-xs sm:text-sm font-semibold text-slate-800 leading-relaxed">
                              "{showFrontEnglish ? activeCard.exampleId : activeCard.example}"
                            </p>
                          </div>
                        )}

                        {activeCard.wordType && (
                          <div className="px-3 py-1.5 bg-emerald-50 rounded-xl border border-emerald-300 flex items-center gap-1.5 text-xs font-bold text-emerald-900">
                            <span>{getWordTypeBadge(activeCard.wordType)}</span>
                          </div>
                        )}

                        {activeCard.funFact && (
                          <div className="p-3 bg-lime-50 rounded-2xl border-2 border-[#78c222]">
                            <span className="text-[10px] font-black uppercase text-[#43780a] block tracking-wider mb-0.5 flex items-center gap-1">
                              <Shield className="h-3.5 w-3.5" />
                              <span>Catatan Buku Siswa & Ujian Unit 5:</span>
                            </span>
                            <p className="text-xs font-semibold text-slate-700">
                              {activeCard.funFact}
                            </p>
                          </div>
                        )}
                      </div>
                    </div>

                    <div className="mt-4 pt-3 border-t-2 border-fuchsia-200 flex flex-col sm:flex-row items-center justify-between gap-2">
                      <span className="text-xs font-bold text-slate-500">
                        Kata Asli: <strong className="text-slate-900">{activeCard.word}</strong>
                      </span>

                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          handleFlip();
                        }}
                        className="w-full sm:w-auto px-4 py-2 rounded-xl bg-white text-[#560e51] border-2 border-[#560e51] shadow-[2px_2px_0px_0px_#560e51] font-black text-xs uppercase tracking-wider hover:bg-fuchsia-50 active:translate-y-[1px] cursor-pointer flex items-center justify-center gap-1.5"
                      >
                        <RefreshCw className="h-3.5 w-3.5" />
                        <span>Flip Back ↺</span>
                      </button>
                    </div>
                  </div>
                </div>
              </div>

              {/* NAVIGATION BUTTONS */}
              <div className="flex items-center justify-between w-full mt-5 gap-3">
                <button
                  onClick={handlePrev}
                  className="flex-1 py-3 px-4 rounded-2xl bg-white border-3 border-[#560e51] text-[#560e51] font-black text-sm uppercase tracking-wider shadow-[3px_3px_0px_0px_#560e51] hover:bg-fuchsia-50 active:translate-y-[1px] active:shadow-none flex items-center justify-center gap-1 cursor-pointer"
                >
                  <ChevronLeft className="h-5 w-5" />
                  <span>Previous</span>
                </button>

                <button
                  onClick={handleFlip}
                  className="py-3 px-6 rounded-2xl bg-amber-200 border-3 border-[#560e51] text-[#560e51] font-black text-sm uppercase tracking-wider shadow-[3px_3px_0px_0px_#560e51] hover:bg-amber-300 active:translate-y-[1px] active:shadow-none flex items-center justify-center gap-1 cursor-pointer"
                >
                  <RefreshCw className="h-4 w-4" />
                  <span>Flip Card</span>
                </button>

                <button
                  onClick={handleNext}
                  className="flex-1 py-3 px-4 rounded-2xl bg-[#78c222] border-3 border-[#560e51] text-[#560e51] font-black text-sm uppercase tracking-wider shadow-[3px_3px_0px_0px_#560e51] hover:bg-lime-400 active:translate-y-[1px] active:shadow-none flex items-center justify-center gap-1 cursor-pointer"
                >
                  <span>Next</span>
                  <ChevronRight className="h-5 w-5" />
                </button>
              </div>
            </div>
          ) : (
            <div className="bg-white p-12 rounded-3xl border-3 border-[#560e51] text-center shadow-[4px_4px_0px_0px_#560e51]">
              <p className="text-slate-600 font-bold mb-2">No flashcards found matching your filter.</p>
              <button
                onClick={() => { setSelectedCategory('all'); setSearchQuery(''); }}
                className="px-4 py-2 bg-[#9b2c98] text-white rounded-xl text-xs font-black cursor-pointer"
              >
                Reset Filters
              </button>
            </div>
          )}
        </>
      )}

      {/* VIEW MODE 2: BILINGUAL VOCABULARY DICTIONARY GRID */}
      {viewMode === 'grid' && (
        <div className="space-y-4">
          <div className="flex items-center justify-between text-xs font-bold text-slate-600">
            <span>Showing {filteredCards.length} Units 1–5 vocabulary items</span>
            <button
              onClick={() => setViewMode('card')}
              className="text-[#9b2c98] hover:underline font-black cursor-pointer"
            >
              Switch back to Interactive Card Mode ➔
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {filteredCards.map(card => {
              const isMastered = progress.vocabReviewed.includes(card.id);
              return (
                <div
                  key={card.id}
                  className="bg-white p-4 rounded-2xl border-3 border-[#560e51] shadow-[3px_3px_0px_0px_#560e51] flex flex-col justify-between hover:translate-y-[-2px] transition-all"
                >
                  <div>
                    <div className="flex items-center justify-between mb-2">
                      <span className={`px-2 py-0.5 rounded-full text-[10px] font-black uppercase border ${getCategoryThemeClass(card.category)}`}>
                        {card.lesson} · {card.category.replace(/-/g, ' ')}
                      </span>
                      <button
                        onClick={() => toggleMastery(card.id)}
                        className="cursor-pointer"
                        title={isMastered ? 'Mastered' : 'Mark as mastered'}
                      >
                        <CheckCircle2 className={`h-4 w-4 ${isMastered ? 'fill-[#78c222] text-[#560e51]' : 'text-slate-300'}`} />
                      </button>
                    </div>

                    <div className="flex items-start justify-between gap-2 my-1">
                      <div>
                        <div className="flex items-center gap-1.5">
                          {card.emoji && <span className="text-xl">{card.emoji}</span>}
                          <h4 className="text-lg font-black text-slate-900 leading-tight">
                            {card.word}
                          </h4>
                        </div>
                        {card.pronunciation && (
                          <span className="font-mono text-[10px] text-slate-500 block">
                            {card.pronunciation}
                          </span>
                        )}
                      </div>

                      <button
                        onClick={() => speakWord(card.word)}
                        className="p-1.5 bg-fuchsia-50 hover:bg-[#9b2c98] hover:text-white text-[#560e51] rounded-xl border border-[#560e51] transition-all cursor-pointer"
                        title="Pronounce"
                      >
                        <Volume2 className="h-4 w-4" />
                      </button>
                    </div>

                    <div className="p-2.5 bg-rose-50 rounded-xl border border-rose-200 my-2">
                      <span className="text-[9px] font-black text-rose-700 uppercase tracking-wider block">
                        🇮🇩 Bahasa Indonesia:
                      </span>
                      <p className="text-xs font-black text-[#560e51]">
                        {card.translation}
                      </p>
                      {card.translationId && (
                        <p className="text-[11px] text-slate-600 mt-0.5 leading-snug">
                          {card.translationId}
                        </p>
                      )}
                    </div>

                    <div className="text-[11px] text-slate-700 bg-slate-50 p-2.5 rounded-xl border border-slate-200">
                      <p className="font-semibold italic">"{card.example}"</p>
                      {card.exampleId && (
                        <p className="text-slate-500 mt-1 border-t border-slate-200 pt-1 text-[10px]">
                          🇮🇩 "{card.exampleId}"
                        </p>
                      )}
                    </div>
                  </div>

                  {card.funFact && (
                    <div className="mt-2 pt-2 border-t border-slate-100 text-[10px] text-emerald-800 font-medium flex items-start gap-1">
                      <Shield className="h-3 w-3 shrink-0 mt-0.5 text-emerald-600" />
                      <span>{card.funFact}</span>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
}
