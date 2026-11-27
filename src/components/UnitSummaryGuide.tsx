import React, { useState } from 'react';
import { ChevronDown, Heart, Compass } from 'lucide-react';
import { sound } from './SoundManager';

interface UnitSummaryGuideProps {
  onNavigateTab: (tabId: string) => void;
  genAlphaMode?: boolean;
}

const UNIT_GUIDES = [
  {
    unit: 1,
    badgeColor: 'bg-[#9b2c98] text-white',
    bgHeader: 'bg-fuchsia-50 hover:bg-fuchsia-100',
    borderColor: 'border-fuchsia-200',
    title: 'Unit 1: Our Community (LB pp. 11–26, WB pp. 8–19)',
    subtitle: '-ing vs to + V1 · Adverbs of Frequency · Both / Too / But · School Helpers & The Treasure',
    points: [
      'Vocabulary: caretaker, cook, librarian, nurse, P.E. teacher, determination, community centre, charity, treasure.',
      'Verb Patterns (1.2): Verbs like enjoy, love, prefer, finish, practise take "-ing" ("enjoy painting"). Verbs like learn, want, hope, plan take "to + Verb 1" ("learning to play").',
      'Adverbs of Frequency (1.3): always, usually, often, sometimes, hardly ever, never go BEFORE main verbs ("usually serves") and AFTER "to be" ("is hardly ever late").',
      'Literature (1.5): "The Treasure" — Omer and Azra discover kindness, sharing, and community helpers are the real treasure.'
    ]
  },
  {
    unit: 2,
    badgeColor: 'bg-sky-600 text-white',
    bgHeader: 'bg-sky-50 hover:bg-sky-100',
    borderColor: 'border-sky-200',
    title: 'Unit 2: Earth and Beyond (LB pp. 27–42, WB pp. 20–31)',
    subtitle: 'Comparatives & Superlatives · Present Continuous · Planets & Landscapes · Pluto Poem',
    points: [
      'Landscapes & Weather (2.1): desert, rainforest, mountain, volcano, river, Arctic; freezing, icy, humid, wide, high, rocky.',
      'Comparatives (2.1): short adjectives add "-er + than" (drier than, wider than); long adjectives use "more + adj + than"; irregular: good → better, bad → worse.',
      'Superlatives (2.2): "the + -est" (the largest planet, the cleanest spot) or "the most + long adj" (the most enormous / poisonous).',
      'Space & Present Continuous (2.3–2.5): Mercury, Venus, Earth, Mars, Jupiter, Saturn, Uranus, Neptune, Pluto (dwarf planet), orbit, satellite, solar system, northern lights ("are shining").'
    ]
  },
  {
    unit: 3,
    badgeColor: 'bg-amber-600 text-white',
    bgHeader: 'bg-amber-50 hover:bg-amber-100',
    borderColor: 'border-amber-200',
    title: 'Unit 3: Homes (LB pp. 43–58, WB pp. 32–43)',
    subtitle: 'Types of Homes · Infinitives of Purpose (to + V1) · Modals (must / might / could / can\'t) · The Hobbit',
    points: [
      'Types of Homes (3.1): bungalow, detached house, apartment/flat, yurt, eco-house, stilt house, skyscraper, treehouse, detached, cosy, spacious, mysterious.',
      'Infinitive of Purpose (3.2): Use "to + Verb 1" to explain WHY eco-features exist ("Solar panels provide electricity to light the house", "Turn off taps to save water").',
      'Modals of Deduction (3.3): must (95–100% sure true), might / could (50% possible), can\'t (0% impossible — e.g. "That wooden hut can\'t be a royal palace!").',
      'Literature (3.5): "The Hobbit" — comfort in a cosy round-doored hobbit-hole with tunnels, meadows, and pantries.'
    ]
  },
  {
    unit: 4,
    badgeColor: 'bg-emerald-700 text-white',
    bgHeader: 'bg-emerald-50 hover:bg-emerald-100',
    borderColor: 'border-emerald-200',
    title: 'Unit 4: Food (LB pp. 59–74, WB pp. 44–55)',
    subtitle: 'Some / Any · Quantifiers (a few / a little / plenty of) · Present Passive · Fruit Poems & Willy Wonka',
    points: [
      'Some & Any (4.1): Use "some" in positive statements & polite offers; use "any" in negative statements & general questions ("Are there any mushrooms?").',
      'Quantifiers & Present Passive (4.2): "a few" + countable plural (a few cacao beans), "a little" + uncountable (a little sugar), "plenty of / a lot of" + both. Process passive: "Cacao pods are cut... beans are roasted."',
      'Connectives & Sense Adjectives (4.3–4.4): because, so, after, then, when, where; pineapple (spiky), crunchy, juicy, bitter, salty, creamy.',
      'Literature (4.5): "Charlie and the Chocolate Factory" — tremendous chocolate waterfall, froth, greedy Augustus Gloop vs generous Charlie Bucket.'
    ]
  },
  {
    unit: 5,
    badgeColor: 'bg-[#78c222] text-[#560e51]',
    bgHeader: 'bg-lime-50 hover:bg-lime-100',
    borderColor: 'border-lime-200',
    title: 'Unit 5: Adventures (LB pp. 75–92, WB pp. 56–67)',
    subtitle: 'Story Elements · Hero Traits · Imperatives · Regular & Irregular Past Simple · Speech Marks · The Seekers',
    points: [
      'Story & Heroes (5.1–5.2): title, setting, characters, dilemma; traits: brave, loyal, honest, intelligent, powerful, athletic. Drawing imperatives: "Draw guidelines. Don\'t press too hard!"',
      'Past Simple Mastery (5.3–5.5): Regular traps (carry → carried, drop → dropped); Irregular verbs (hide → hid, choose → chose, give → gave, leap → leapt, build → built, fall → fell); negatives use "didn\'t + Verb 1" and "wasn\'t / weren\'t".',
      'Dialogue Punctuation (5.4): Wrap only spoken words in speech marks ("\'Let me out! Help!\' cried a voice.").',
      'Literature (5.5): "The Seekers" — Kehan, Bariel, and Horaf face fierce beasts at a deep ravine in the Kingdom of Raban.'
    ]
  }
];

export default function UnitSummaryGuide({ onNavigateTab }: UnitSummaryGuideProps) {
  const [activeSection, setActiveSection] = useState<'curriculum' | 'test-matrix' | 'islamic'>('curriculum');
  const [expandedUnit, setExpandedUnit] = useState<number | null>(1);

  const toggleUnit = (num: number) => {
    sound.playClick();
    setExpandedUnit((prev) => (prev === num ? null : num));
  };

  return (
    <div className="bg-white rounded-[32px] p-6 sm:p-8 border-4 border-[#560e51] shadow-[8px_8px_0px_0px_#560e51] space-y-6">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b-2 border-fuchsia-100 pb-5">
        <div>
          <div className="flex items-center gap-2 flex-wrap">
            <span className="text-xs font-black uppercase tracking-widest text-[#9b2c98] font-mono bg-[#fdf2fe] px-3.5 py-1 rounded-full border border-[#9b2c98]">
              Final Semester Assessment Blueprint
            </span>
            <span className="text-xs font-mono font-black text-[#43780a] bg-lime-100 px-3 py-1 rounded-full border border-lime-400">
              SD Auliya Stage 4 · S.Y 2026-2027
            </span>
          </div>
          <h3 className="text-2xl sm:text-3xl font-black text-[#560e51] uppercase tracking-tight mt-2 flex items-center gap-2">
            <Compass className="h-7 w-7 text-[#9b2c98] shrink-0" />
            <span>Units 1–5 Comprehensive ASAS Revision Guide</span>
          </h3>
          <p className="text-xs sm:text-sm font-bold text-slate-700 mt-1">
            Complete revision summary across Cambridge Global English Stage 4 (Units 1–5) aligned directly with ASAS Papers 1, 2, and 3.
          </p>
        </div>

        {/* Section Tabs */}
        <div className="flex items-center gap-2 bg-[#fdf2fe] p-1.5 rounded-2xl border-2 border-[#560e51] shrink-0 self-start md:self-auto flex-wrap">
          <button
            onClick={() => { setActiveSection('curriculum'); sound.playClick(); }}
            className={`px-3 py-1.5 rounded-xl text-xs font-black uppercase tracking-tight cursor-pointer transition ${
              activeSection === 'curriculum'
                ? 'bg-[#560e51] text-white shadow-[2px_2px_0px_0px_#78c222]'
                : 'text-[#560e51] hover:bg-fuchsia-100'
            }`}
          >
            Units 1–5 Map
          </button>
          <button
            onClick={() => { setActiveSection('test-matrix'); sound.playClick(); }}
            className={`px-3 py-1.5 rounded-xl text-xs font-black uppercase tracking-tight cursor-pointer transition ${
              activeSection === 'test-matrix'
                ? 'bg-[#560e51] text-white shadow-[2px_2px_0px_0px_#78c222]'
                : 'text-[#560e51] hover:bg-fuchsia-100'
            }`}
          >
            Papers 1–3 Blueprint
          </button>
          <button
            onClick={() => { setActiveSection('islamic'); sound.playClick(); }}
            className={`px-3 py-1.5 rounded-xl text-xs font-black uppercase tracking-tight cursor-pointer transition ${
              activeSection === 'islamic'
                ? 'bg-[#560e51] text-white shadow-[2px_2px_0px_0px_#78c222]'
                : 'text-[#560e51] hover:bg-fuchsia-100'
            }`}
          >
            Islamic Values ☪️
          </button>
        </div>
      </div>

      {/* SECTION 1: UNITS 1-5 ACCORDION */}
      {activeSection === 'curriculum' && (
        <div className="space-y-4">
          {UNIT_GUIDES.map((g) => (
            <div key={g.unit} className="border-3 border-[#560e51] rounded-2xl overflow-hidden bg-white shadow-[4px_4px_0px_0px_#560e51]">
              <button
                onClick={() => toggleUnit(g.unit)}
                className={`w-full p-4 ${g.bgHeader} flex items-center justify-between text-left cursor-pointer transition`}
              >
                <div className="flex items-center gap-3">
                  <span className={`w-10 h-10 rounded-xl ${g.badgeColor} font-black text-sm flex items-center justify-center border border-[#560e51] shrink-0`}>
                    U{g.unit}
                  </span>
                  <div>
                    <h4 className="text-base font-black text-slate-900">{g.title}</h4>
                    <p className="text-xs text-slate-600 font-semibold">{g.subtitle}</p>
                  </div>
                </div>
                <ChevronDown className={`h-5 w-5 text-[#560e51] transition-transform shrink-0 ${expandedUnit === g.unit ? 'rotate-180' : ''}`} />
              </button>

              {expandedUnit === g.unit && (
                <div className={`p-5 border-t-2 ${g.borderColor} bg-white space-y-2 text-xs sm:text-sm text-slate-700`}>
                  <ul className="list-disc pl-5 space-y-1.5">
                    {g.points.map((pt, idx) => (
                      <li key={idx} className="leading-relaxed font-medium">{pt}</li>
                    ))}
                  </ul>
                </div>
              )}
            </div>
          ))}
        </div>
      )}

      {/* SECTION 2: 3-PAPER ASAS BLUEPRINT */}
      {activeSection === 'test-matrix' && (
        <div className="space-y-4">
          <div className="p-4 bg-lime-50 rounded-2xl border-2 border-[#78c222] flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div>
              <h4 className="text-base font-black text-[#560e51] mb-1">
                SD Auliya Stage 4 ASAS Three-Paper Format (45 Minutes Total · 1 Sitting)
              </h4>
              <p className="text-xs text-slate-700">
                All three papers (Reading &amp; Usage, Listening, and Writing) are completed in one 45-minute sitting. Recommended pace: <strong>20m Paper 1 + 12m Paper 2 + 13m Paper 3</strong>.
              </p>
            </div>
            <button
              onClick={() => { onNavigateTab('mock-sat'); sound.playClick(); }}
              className="px-4 py-2 bg-[#560e51] text-[#78c222] font-black text-xs uppercase rounded-xl border-2 border-[#560e51] cursor-pointer shrink-0"
            >
              Launch 45m 3-Paper Test →
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="p-5 bg-white rounded-2xl border-3 border-[#560e51] shadow-[4px_4px_0px_0px_#560e51] space-y-2">
              <span className="text-xs font-black uppercase text-[#9b2c98] block">Paper 1: Reading &amp; Usage</span>
              <p className="text-xl font-black text-slate-900 font-mono">34 Questions · ~20m target</p>
              <ul className="text-xs text-slate-700 space-y-1 list-disc pl-4">
                <li><strong>Part 1 (Q1–5):</strong> Gapped spelling with picture clues.</li>
                <li><strong>Part 2 (Q6–12):</strong> Framed notes, phone texts, monitors &amp; signs (A/B/C).</li>
                <li><strong>Part 3 (Q13–17):</strong> Conversational replies (A/B/C).</li>
                <li><strong>Part 4 (Q18–24):</strong> Narrative cloze table (7 gaps).</li>
                <li><strong>Part 5 (Q25–29):</strong> 3-student reading profiles (A/B/C).</li>
                <li><strong>Part 6 (Q30–34):</strong> Non-fiction interview comprehension.</li>
              </ul>
            </div>

            <div className="p-5 bg-white rounded-2xl border-3 border-[#560e51] shadow-[4px_4px_0px_0px_#560e51] space-y-2">
              <span className="text-xs font-black uppercase text-[#43780a] block">Paper 2: Listening</span>
              <p className="text-xl font-black text-slate-900 font-mono">17 Questions · ~12m target</p>
              <ul className="text-xs text-slate-700 space-y-1 list-disc pl-4">
                <li><strong>Part 1 (Q1–7):</strong> Seven short dialogues with 3-picture choices (A, B, or C).</li>
                <li><strong>Part 2 (Q8–12):</strong> Five speaker conversations with text options (A, B, or C).</li>
                <li><strong>Part 3 (Q13–17):</strong> One extended monologue talk with 5 one-word/number note-completion gaps.</li>
              </ul>
            </div>

            <div className="p-5 bg-white rounded-2xl border-3 border-[#560e51] shadow-[4px_4px_0px_0px_#560e51] space-y-2">
              <span className="text-xs font-black uppercase text-amber-700 block">Paper 3: Writing</span>
              <p className="text-xl font-black text-slate-900 font-mono">11 Tasks (20 Marks) · ~13m target</p>
              <ul className="text-xs text-slate-700 space-y-1 list-disc pl-4">
                <li><strong>Part 1 (Q1–4):</strong> Sentence anagrams (unscramble letters).</li>
                <li><strong>Part 2 (Q5–8):</strong> Three word-order sentences + one 6-line email sequence task.</li>
                <li><strong>Part 3 (Q9–10):</strong> Fix 3 punctuation mistakes + 6-word box informational cloze (4 gaps).</li>
                <li><strong>Part 4 (Q11):</strong> Guided 4-turn interview completion (4+ words per line).</li>
              </ul>
            </div>
          </div>
        </div>
      )}

      {/* SECTION 3: ISLAMIC VALUES ACROSS UNITS 1-5 */}
      {activeSection === 'islamic' && (
        <div className="p-6 bg-gradient-to-br from-emerald-50 via-white to-lime-50 rounded-3xl border-3 border-emerald-600 space-y-4">
          <div className="flex items-center gap-3">
            <div className="p-3 rounded-2xl bg-emerald-600 text-white font-bold">
              <Heart className="h-6 w-6" />
            </div>
            <div>
              <span className="text-xs font-black uppercase tracking-wider text-emerald-800">
                SD Auliya Islamic Values Integration (Units 1–5)
              </span>
              <h4 className="text-xl font-black text-slate-900">
                Community Care, Tafakkur, Gratitude, Halal Food &amp; Amanah
              </h4>
            </div>
          </div>

          <div className="p-4 bg-white rounded-2xl border-2 border-emerald-200 space-y-2">
            <span className="text-xs font-black text-emerald-700 uppercase tracking-widest block">
              QS. Hud: 120 &amp; QS. Ali Imran: 190
            </span>
            <p className="text-sm sm:text-base font-bold text-slate-900 italic leading-relaxed">
              &ldquo;And each story We relate to you from the news of the messengers is that by which We make firm your heart...&rdquo;
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3 text-xs sm:text-sm text-slate-700">
            <div className="p-4 bg-white rounded-2xl border border-emerald-300">
              <strong className="text-emerald-800 block mb-1">Unit 1 &amp; 3 · Ukhuwah &amp; Stewardship:</strong>
              <p>Respect school helpers, serve the community with kindness, and save energy and water at home as responsible stewards (<em>Khalifah</em>).</p>
            </div>
            <div className="p-4 bg-white rounded-2xl border border-emerald-300">
              <strong className="text-emerald-800 block mb-1">Unit 2 &amp; 4 · Tafakkur &amp; Shukr:</strong>
              <p>Reflect on Allah&apos;s vast creation across Earth, oceans, and planets; be grateful for halal, nutritious foods and never be greedy or wasteful.</p>
            </div>
            <div className="p-4 bg-white rounded-2xl border border-emerald-300">
              <strong className="text-emerald-800 block mb-1">Unit 5 · Amanah &amp; Shaja&apos;ah:</strong>
              <p>Face dilemmas with honesty, bravery, and loyalty to friends, beginning every exam and effort with <em>Bismillahirrahmanirrahim</em>.</p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
