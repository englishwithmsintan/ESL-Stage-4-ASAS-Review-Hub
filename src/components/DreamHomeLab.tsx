import React, { useState } from 'react';
import { Sparkles, CheckCircle2, Volume2, RotateCcw, Award, Printer, Dices, Shield, Star, Zap, Copy, Check, BookOpen, PenTool, Home, Sun, Droplets, TreePine } from 'lucide-react';
import { motion } from 'motion/react';
import { sound } from './SoundManager';
import { humanVoice } from '../utils/humanVoice';

interface DreamHomeLabProps {
  genAlphaMode?: boolean;
}

const DICE_SETTINGS = [
  '1. A peaceful community river trail (Unit 1)',
  '2. A freezing snowy Arctic valley (Unit 2)',
  '3. A cosy underground hobbit-hole (Unit 3)',
  '4. A bright chocolate waterfall hall (Unit 4)',
  '5. A quiet mountain campsite (Unit 5)',
  '6. The Kingdom of Raban (Unit 5)'
];

const DICE_CHARACTERS = [
  '1. A brave explorer & loyal friend',
  '2. An intelligent young eco-architect',
  '3. Two campers carrying a bright torch',
  '4. An athletic superhero with a shield',
  '5. Kind and generous siblings',
  '6. An honest girl with a secret map'
];

const DICE_DILEMMAS = [
  '1. Heard a loud roar in the bushes',
  '2. Found an old bottle with a map',
  '3. Faced a huge black bear near camp',
  '4. Discovered a strange silver car',
  '5. Had to cross a deep dark ravine',
  '6. Got caught in a tropical storm'
];

const MODEL_STORY_TEXT = `The Mystery of the Jungle Torch

Last summer, two brave friends, Ali and Tariq, went on a camping trip to a quiet forest. Suddenly, they heard a strange noise in the bushes! Ali dropped his torch, and they hid behind a bush. They didn't move. When they looked closely, they found a tiny green frog and a golden key! They smiled and walked safely back to camp.`;

const TRAIT_LIST = [
  { id: 'brave', label: 'Brave', desc: 'not afraid of danger' },
  { id: 'intelligent', label: 'Intelligent', desc: 'solves difficult problems' },
  { id: 'powerful', label: 'Powerful', desc: 'very strong' },
  { id: 'honest', label: 'Honest', desc: 'always tells the truth' },
  { id: 'loyal', label: 'Loyal', desc: 'always helps friends' },
  { id: 'athletic', label: 'Athletic', desc: 'fast runner and jumper' }
];

const ECO_HOME_TYPES = [
  { id: 'eco-house', label: 'Eco-House 🌿', desc: 'Solar roof & green garden' },
  { id: 'stilt-house', label: 'Stilt House 🌊', desc: 'Built safely above water' },
  { id: 'treehouse', label: 'Treehouse 🌳', desc: 'High among shady leaves' },
  { id: 'hobbit-hole', label: 'Hobbit-Hole 🚪', desc: 'Cosy round green door' }
];

const ECO_MATERIALS = ['recycled wood', 'sun-dried mud bricks', 'local stone', 'bamboo'];

const ECO_FEATURES = [
  { id: 'solar', label: 'Solar panels on the roof', purpose: 'to provide clean electricity for the lamps' },
  { id: 'tank', label: 'A rainwater tank outside', purpose: 'to collect fresh water for our vegetable garden' },
  { id: 'windows', label: 'Big south-facing windows', purpose: 'to keep every room warm and bright in winter' },
  { id: 'roof-garden', label: 'A lush rooftop garden', purpose: 'to grow crisp herbs and cool the rooms inside' }
];

export default function DreamHomeLab({ genAlphaMode = false }: DreamHomeLabProps) {
  const [labMode, setLabMode] = useState<'eco-home' | 'story-lab' | 'superhero-lab'>('story-lab');

  // === MODE 0: UNIT 3 ECO-HOME & INFINITIVES OF PURPOSE STUDIO ===
  const [homeType, setHomeType] = useState<string>('eco-house');
  const [homeMaterial, setHomeMaterial] = useState<string>('recycled wood');
  const [selectedFeatures, setSelectedFeatures] = useState<string[]>(['solar', 'tank']);

  const toggleEcoFeature = (id: string) => {
    setSelectedFeatures((prev) =>
      prev.includes(id) ? (prev.length > 1 ? prev.filter((f) => f !== id) : prev) : [...prev, id]
    );
    sound.playClick();
  };

  const activeFeatureObjs = ECO_FEATURES.filter((f) => selectedFeatures.includes(f.id));
  const ecoHomeBio = `My dream home is a spacious ${homeType.replace('-', ' ')} made of ${homeMaterial}. ${activeFeatureObjs
    .map((f) => `It has ${f.label.toLowerCase()} ${f.purpose}.`)
    .join(' ')}`;

  // === MODE 1: ADVENTURE STORY & PAPER 3 WRITING STUDIO ===
  const [storyTopic, setStoryTopic] = useState<string>('a lost treasure map');
  const [settingDice, setSettingDice] = useState<number>(4);
  const [charDice, setCharDice] = useState<number>(0);
  const [dilemmaDice, setDilemmaDice] = useState<number>(1);
  const [storyTitle, setStoryTitle] = useState<string>('The Secret of the Lost Treasure Map');
  const [storyText, setStoryText] = useState<string>(
    "Last summer, brave sisters Hana and Mina went to a quiet island. One afternoon, they found an old bottle with a treasure map inside! Suddenly, a big wave pushed their little boat away. 'Don't give up!' Hana shouted. They stayed loyal, climbed a tall cliff, and found a safe bridge back home before sunset."
  );
  const [copiedStory, setCopiedStory] = useState<boolean>(false);

  // === MODE 2: SUPERHERO & IMPERATIVES STUDIO ===
  const [heroName, setHeroName] = useState<string>('Captain Amanah');
  const [suitColor, setSuitColor] = useState<string>('#560e51');
  const [capeColor, setCapeColor] = useState<string>('#78c222');
  const [emblem, setEmblem] = useState<'star' | 'shield' | 'lightning'>('star');
  const [expression, setExpression] = useState<'smile' | 'determined'>('smile');
  const [selectedTraits, setSelectedTraits] = useState<string[]>(['brave', 'honest', 'loyal']);
  const [showGuidelines, setShowGuidelines] = useState<boolean>(true);

  const wordCount = storyText.trim() ? storyText.trim().split(/\s+/).length : 0;

  const rollStoryDice = () => {
    setSettingDice(Math.floor(Math.random() * DICE_SETTINGS.length));
    setCharDice(Math.floor(Math.random() * DICE_CHARACTERS.length));
    setDilemmaDice(Math.floor(Math.random() * DICE_DILEMMAS.length));
    sound.playFanfare();
  };

  const appendChipToStory = (chip: string) => {
    setStoryText((prev) => {
      const trimmed = prev.trim();
      if (!trimmed) return chip;
      return `${trimmed} ${chip}`;
    });
    sound.playClick();
  };

  const handleCopyStory = () => {
    const full = `${storyTitle}\n\n${storyText}`;
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(full).catch(() => {});
    }
    setCopiedStory(true);
    sound.playCorrect();
    setTimeout(() => setCopiedStory(false), 2000);
  };

  const toggleTrait = (traitId: string) => {
    setSelectedTraits((prev) => {
      if (prev.includes(traitId)) {
        return prev.length > 1 ? prev.filter((t) => t !== traitId) : prev;
      }
      if (prev.length >= 3) {
        return [...prev.slice(1), traitId];
      }
      return [...prev, traitId];
    });
    sound.playClick();
  };

  const colorLabel = (hex: string) => {
    switch (hex) {
      case '#560e51': return 'deep purple';
      case '#0284c7': return 'sky blue';
      case '#dc2626': return 'bright red';
      case '#059669': return 'emerald green';
      case '#d97706': return 'golden amber';
      case '#78c222': return 'lime green';
      case '#facc15': return 'bright gold';
      case '#f97316': return 'vibrant orange';
      default: return 'bright';
    }
  };

  const heroImperativeSteps = [
    '1. Draw a light stick-person first as guidelines for the head, body, arms, and legs.',
    "2. Don't press too hard with your pencil, so you can rub out the lines easily!",
    `3. Draw a ${colorLabel(suitColor)} costume, boots, mask, and a flowing ${colorLabel(capeColor)} cape.`,
    `4. Add a golden ${emblem} symbol in the centre of your superhero's chest.`,
    '5. Rub out the stick-person guidelines carefully with a rubber.',
    `6. Colour the picture neatly and write a description: "${heroName} is ${selectedTraits.join(', ')}!"`
  ];

  const heroBioText = `${heroName} is ${selectedTraits.join(' and ')}. Always helping friends in danger, ${heroName} wears a ${colorLabel(suitColor)} suit, a ${colorLabel(capeColor)} cape, and a ${emblem} emblem!`;

  return (
    <div className="space-y-6">
      {/* Header & Mode Switcher */}
      <div className="bg-white rounded-[32px] p-6 sm:p-8 border-4 border-[#560e51] shadow-[8px_8px_0px_0px_#560e51] space-y-5">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          <div>
            <span className="text-xs font-black uppercase tracking-widest text-[#9b2c98] font-mono">
              Units 1–5 Projects &amp; Writing Craft
            </span>
            <h2 className="text-2xl sm:text-3xl font-black text-slate-950 uppercase tracking-tight">
              Units 1–5 Writing &amp; Creative Studio ✍️🏡🦸
            </h2>
            <p className="text-xs sm:text-sm font-bold text-slate-600 mt-1">
              {genAlphaMode
                ? 'Build an Eco-House with infinitives of purpose, roll the Units 1–5 story dice, or forge an Imperatives Superhero!'
                : 'Practice Unit 3 Eco-Home descriptions, Units 1–5 Story Writing with connectives & past tense, and Unit 5 Imperatives.'}
            </p>
          </div>

          <div className="bg-fuchsia-50 p-1.5 rounded-2xl border-2 border-[#560e51] flex flex-wrap items-center gap-1 shadow-[3px_3px_0px_0px_#560e51] shrink-0">
            <button
              onClick={() => {
                setLabMode('eco-home');
                sound.playClick();
              }}
              className={`px-3.5 py-2 rounded-xl font-black text-xs uppercase tracking-tight cursor-pointer flex items-center gap-1.5 transition-all ${
                labMode === 'eco-home'
                  ? 'bg-[#560e51] text-[#78c222] shadow-[1.5px_1.5px_0px_0px_#560e51]'
                  : 'text-[#560e51] hover:bg-fuchsia-100'
              }`}
            >
              <Home className="h-3.5 w-3.5" />
              <span>1. Eco-House (U3) 🏡</span>
            </button>

            <button
              onClick={() => {
                setLabMode('story-lab');
                sound.playClick();
              }}
              className={`px-3.5 py-2 rounded-xl font-black text-xs uppercase tracking-tight cursor-pointer flex items-center gap-1.5 transition-all ${
                labMode === 'story-lab'
                  ? 'bg-[#9b2c98] text-white shadow-[1.5px_1.5px_0px_0px_#560e51]'
                  : 'text-[#560e51] hover:bg-fuchsia-100'
              }`}
            >
              <PenTool className="h-3.5 w-3.5" />
              <span>2. Story &amp; Essay (U1–5) 📖</span>
            </button>

            <button
              onClick={() => {
                setLabMode('superhero-lab');
                sound.playClick();
              }}
              className={`px-3.5 py-2 rounded-xl font-black text-xs uppercase tracking-tight cursor-pointer flex items-center gap-1.5 transition-all ${
                labMode === 'superhero-lab'
                  ? 'bg-[#78c222] text-[#560e51] shadow-[1.5px_1.5px_0px_0px_#560e51]'
                  : 'text-[#560e51] hover:bg-lime-100'
              }`}
            >
              <Shield className="h-3.5 w-3.5" />
              <span>3. Superhero (U5) 🦸</span>
            </button>
          </div>
        </div>
      </div>

      {/* =====================================================================
          MODE 0: UNIT 3 ECO-HOUSE & INFINITIVES OF PURPOSE BUILDER
          ===================================================================== */}
      {labMode === 'eco-home' && (
        <motion.div
          key="eco-home-panel"
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          className="grid grid-cols-1 lg:grid-cols-12 gap-6"
        >
          {/* Left Preview SVG */}
          <div className="lg:col-span-5 bg-white rounded-[32px] p-6 border-4 border-[#560e51] shadow-[8px_8px_0px_0px_#560e51] flex flex-col justify-between space-y-4">
            <div className="border-b-2 border-fuchsia-100 pb-3">
              <span className="text-[10px] font-mono font-black uppercase text-[#9b2c98]">Unit 3 · Lessons 3.1–3.2</span>
              <h3 className="text-xl font-black text-[#560e51] uppercase tracking-tight">Live Eco-Home Blueprint</h3>
            </div>

            <div className="bg-sky-50 rounded-2xl border-3 border-[#560e51] p-4 flex items-center justify-center">
              <svg viewBox="0 0 240 190" className="w-full max-w-[260px]">
                {/* Sun */}
                <circle cx="205" cy="30" r="16" fill="#fde047" stroke="#eab308" strokeWidth="2" />
                {/* Sky/Grass or Water for stilt house */}
                <rect x="0" y="145" width="240" height="45" fill={homeType === 'stilt-house' ? '#38bdf8' : '#86efac'} />
                {/* Tree trunk for treehouse */}
                {homeType === 'treehouse' && (
                  <rect x="106" y="115" width="28" height="45" fill="#78350f" stroke="#560e51" strokeWidth="2.5" />
                )}
                {/* Stilts */}
                {homeType === 'stilt-house' && (
                  <>
                    <line x1="75" y1="125" x2="75" y2="162" stroke="#78350f" strokeWidth="6" />
                    <line x1="165" y1="125" x2="165" y2="162" stroke="#78350f" strokeWidth="6" />
                  </>
                )}
                {/* Main House Body */}
                <rect
                  x="62"
                  y={homeType === 'stilt-house' || homeType === 'treehouse' ? 70 : 88}
                  width="116"
                  height="60"
                  rx={homeType === 'hobbit-hole' ? 28 : 6}
                  fill={
                    homeMaterial === 'recycled wood'
                      ? '#d97706'
                      : homeMaterial === 'sun-dried mud bricks'
                      ? '#fca5a5'
                      : homeMaterial === 'local stone'
                      ? '#cbd5e1'
                      : '#fde68a'
                  }
                  stroke="#560e51"
                  strokeWidth="3.5"
                />
                {/* Roof */}
                <polygon
                  points={
                    homeType === 'stilt-house' || homeType === 'treehouse'
                      ? '52,70 120,30 188,70'
                      : '52,88 120,44 188,88'
                  }
                  fill={selectedFeatures.includes('roof-garden') ? '#16a34a' : '#9b2c98'}
                  stroke="#560e51"
                  strokeWidth="3.5"
                />
                {/* Solar Panels */}
                {selectedFeatures.includes('solar') && (
                  <rect
                    x="125"
                    y={homeType === 'stilt-house' || homeType === 'treehouse' ? 42 : 58}
                    width="36"
                    height="14"
                    transform={homeType === 'stilt-house' || homeType === 'treehouse' ? 'rotate(28 143 49)' : 'rotate(30 143 65)'}
                    fill="#0284c7"
                    stroke="#e0f2fe"
                    strokeWidth="2"
                  />
                )}
                {/* Door */}
                <circle
                  cx={homeType === 'hobbit-hole' ? 120 : 120}
                  cy={homeType === 'stilt-house' || homeType === 'treehouse' ? 112 : 130}
                  r={homeType === 'hobbit-hole' ? 15 : 0}
                  fill="#78c222"
                  stroke="#560e51"
                  strokeWidth="3"
                />
                {homeType !== 'hobbit-hole' && (
                  <rect
                    x="108"
                    y={homeType === 'stilt-house' || homeType === 'treehouse' ? 96 : 114}
                    width="24"
                    height="34"
                    rx="4"
                    fill="#78c222"
                    stroke="#560e51"
                    strokeWidth="3"
                  />
                )}
                {/* Windows */}
                {selectedFeatures.includes('windows') && (
                  <>
                    <rect x="74" y={homeType === 'stilt-house' || homeType === 'treehouse' ? 88 : 106} width="22" height="20" rx="4" fill="#bae6fd" stroke="#560e51" strokeWidth="2.5" />
                    <rect x="144" y={homeType === 'stilt-house' || homeType === 'treehouse' ? 88 : 106} width="22" height="20" rx="4" fill="#bae6fd" stroke="#560e51" strokeWidth="2.5" />
                  </>
                )}
                {/* Rainwater Tank */}
                {selectedFeatures.includes('tank') && (
                  <rect x="184" y="108" width="24" height="38" rx="6" fill="#0ea5e9" stroke="#560e51" strokeWidth="2.5" />
                )}
              </svg>
            </div>

            <button
              onClick={() => {
                humanVoice.speak(ecoHomeBio, { rate: 0.9 });
                sound.playClick();
              }}
              className="w-full py-2.5 bg-[#78c222] hover:bg-[#68ab1c] text-[#560e51] font-black text-xs uppercase rounded-xl border-2 border-[#560e51] shadow-[2px_2px_0px_0px_#560e51] flex items-center justify-center gap-2 cursor-pointer"
            >
              <Volume2 className="h-4 w-4" />
              <span>Listen to Eco-Home Description 🔊</span>
            </button>
          </div>

          {/* Right Controls & Generated Infinitive Sentences */}
          <div className="lg:col-span-7 space-y-6">
            <div className="bg-white rounded-[28px] p-6 border-4 border-[#560e51] shadow-[6px_6px_0px_0px_#560e51] space-y-5">
              <div>
                <span className="text-xs font-black uppercase font-mono text-[#9b2c98] block mb-2">1. Pick House Type (Unit 3.1):</span>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                  {ECO_HOME_TYPES.map((h) => (
                    <button
                      key={h.id}
                      onClick={() => { setHomeType(h.id); sound.playClick(); }}
                      className={`p-2.5 rounded-xl border-2 text-left cursor-pointer ${
                        homeType === h.id
                          ? 'bg-[#9b2c98] text-white border-[#560e51] shadow-[2px_2px_0px_0px_#560e51]'
                          : 'bg-[#fefaf0] text-slate-900 border-[#560e51]/40'
                      }`}
                    >
                      <span className="text-xs font-black block">{h.label}</span>
                      <span className={`text-[10px] ${homeType === h.id ? 'text-fuchsia-100' : 'text-slate-500'}`}>{h.desc}</span>
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <span className="text-xs font-black uppercase font-mono text-[#9b2c98] block mb-2">2. Building Material (Unit 3.2):</span>
                <div className="flex flex-wrap gap-2">
                  {ECO_MATERIALS.map((mat) => (
                    <button
                      key={mat}
                      onClick={() => { setHomeMaterial(mat); sound.playClick(); }}
                      className={`px-3.5 py-1.5 rounded-xl border-2 text-xs font-black capitalize cursor-pointer ${
                        homeMaterial === mat ? 'bg-[#78c222] text-[#560e51] border-[#560e51]' : 'bg-white text-slate-700 border-[#560e51]/40'
                      }`}
                    >
                      {mat}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <span className="text-xs font-black uppercase font-mono text-[#9b2c98] block mb-2">
                  3. Select Eco-Features (Infinitives of Purpose: &ldquo;to + Verb 1&rdquo;):
                </span>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  {ECO_FEATURES.map((f) => {
                    const active = selectedFeatures.includes(f.id);
                    return (
                      <button
                        key={f.id}
                        onClick={() => toggleEcoFeature(f.id)}
                        className={`p-3 rounded-xl border-2 text-left cursor-pointer flex items-start gap-2 ${
                          active ? 'bg-lime-100 border-[#560e51] text-[#560e51]' : 'bg-white border-[#560e51]/30 text-slate-700'
                        }`}
                      >
                        {f.id === 'solar' && <Sun className="h-4 w-4 text-amber-600 shrink-0 mt-0.5" />}
                        {f.id === 'tank' && <Droplets className="h-4 w-4 text-sky-600 shrink-0 mt-0.5" />}
                        {f.id === 'windows' && <Sparkles className="h-4 w-4 text-amber-500 shrink-0 mt-0.5" />}
                        {f.id === 'roof-garden' && <TreePine className="h-4 w-4 text-emerald-700 shrink-0 mt-0.5" />}
                        <div>
                          <span className="text-xs font-black block">{f.label}</span>
                          <span className="text-[11px] font-semibold text-slate-600">{f.purpose}</span>
                        </div>
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="p-4 bg-[#fefaf0] rounded-2xl border-3 border-[#560e51] space-y-1">
                <span className="text-[10px] font-mono font-black uppercase text-[#43780a] block">Generated ASAS Model Paragraph:</span>
                <p className="text-xs sm:text-sm font-bold text-slate-900 leading-relaxed">{ecoHomeBio}</p>
              </div>
            </div>
          </div>
        </motion.div>
      )}

      {/* =====================================================================
          MODE 1: ROLL & WRITE STORY STUDIO (UNITS 1–5)
          ===================================================================== */}
      {labMode === 'story-lab' && (
        <motion.div
          key="story-lab-panel"
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          className="grid grid-cols-1 lg:grid-cols-12 gap-6"
        >
          <div className="lg:col-span-5 space-y-6">
            <div className="bg-white rounded-[28px] p-6 border-4 border-[#560e51] shadow-[6px_6px_0px_0px_#560e51] space-y-4">
              <div className="flex items-center justify-between border-b-2 border-fuchsia-100 pb-3">
                <div>
                  <span className="text-[10px] font-mono font-black uppercase text-[#9b2c98]">Units 1–5 Prompts</span>
                  <h3 className="text-lg font-black text-[#560e51] uppercase tracking-tight flex items-center gap-2">
                    <Dices className="h-5 w-5 text-[#9b2c98]" />
                    <span>Roll Adventure Dice</span>
                  </h3>
                </div>
                <button
                  onClick={rollStoryDice}
                  className="px-4 py-2 bg-[#78c222] hover:bg-[#68ab1c] text-[#560e51] font-black text-xs uppercase rounded-xl border-2 border-[#560e51] shadow-[2px_2px_0px_0px_#560e51] cursor-pointer flex items-center gap-1.5"
                >
                  <Dices className="h-4 w-4" />
                  <span>Roll All 3!</span>
                </button>
              </div>

              <div className="space-y-2.5 text-xs font-bold">
                <div className="p-3 bg-[#fefaf0] rounded-xl border-2 border-[#560e51]">
                  <span className="text-[10px] font-mono font-black uppercase text-[#9b2c98] block">Setting Dice (Where &amp; When):</span>
                  <p className="text-sm font-black text-slate-900 mt-0.5">{DICE_SETTINGS[settingDice]}</p>
                </div>
                <div className="p-3 bg-[#fefaf0] rounded-xl border-2 border-[#560e51]">
                  <span className="text-[10px] font-mono font-black uppercase text-[#43780a] block">Character Dice (Who):</span>
                  <p className="text-sm font-black text-slate-900 mt-0.5">{DICE_CHARACTERS[charDice]}</p>
                </div>
                <div className="p-3 bg-[#fefaf0] rounded-xl border-2 border-[#560e51]">
                  <span className="text-[10px] font-mono font-black uppercase text-amber-700 block">Dilemma Dice (Main Problem):</span>
                  <p className="text-sm font-black text-slate-900 mt-0.5">{DICE_DILEMMAS[dilemmaDice]}</p>
                </div>
              </div>
            </div>

            <div className="bg-white rounded-[28px] p-6 border-4 border-[#560e51] shadow-[6px_6px_0px_0px_#560e51] space-y-4">
              <div>
                <span className="text-[10px] font-mono font-black uppercase text-[#9b2c98]">ASAS Writing Prompts</span>
                <div className="flex flex-wrap gap-2 mt-2">
                  {[
                    { id: 'a lost treasure map', title: 'The Secret of the Lost Treasure Map' },
                    { id: 'our community eco-garden', title: 'Our Community Eco-Garden Project' },
                    { id: 'an eco-house adventure', title: 'The Mystery Inside the Eco-House' }
                  ].map((item) => (
                    <button
                      key={item.id}
                      onClick={() => {
                        setStoryTopic(item.id);
                        setStoryTitle(item.title);
                        sound.playClick();
                      }}
                      className={`px-3 py-1.5 rounded-xl text-xs font-black border-2 border-[#560e51] cursor-pointer transition-all ${
                        storyTopic === item.id
                          ? 'bg-[#9b2c98] text-white shadow-[2px_2px_0px_0px_#560e51]'
                          : 'bg-[#fefaf0] text-[#560e51] hover:bg-fuchsia-50'
                      }`}
                    >
                      {item.id}
                    </button>
                  ))}
                </div>
              </div>

              <div className="pt-2 border-t-2 border-fuchsia-100">
                <span className="text-[10px] font-mono font-black uppercase text-[#43780a] block mb-2">
                  Click to Insert Units 1–5 Connectors &amp; Verbs:
                </span>
                <div className="flex flex-wrap gap-1.5">
                  {[
                    'usually', 'because', 'so', 'after', 'where',
                    'to save energy', 'must be', "didn't move", 'went',
                    'found', 'carried', 'dropped', 'brave', 'loyal', 'honest'
                  ].map((chip) => (
                    <button
                      key={chip}
                      type="button"
                      onClick={() => appendChipToStory(chip)}
                      className="px-2.5 py-1 bg-lime-100 hover:bg-[#78c222] text-[#560e51] font-mono font-black text-[11px] rounded-lg border border-[#560e51] cursor-pointer"
                    >
                      + {chip}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </div>

          <div className="lg:col-span-7 bg-white rounded-[32px] p-6 sm:p-8 border-4 border-[#560e51] shadow-[8px_8px_0px_0px_#560e51] space-y-5">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b-2 border-fuchsia-100 pb-4">
              <div>
                <span className="text-xs font-mono font-black uppercase text-[#9b2c98]">Paper 3 Writing Craft (~60 Words)</span>
                <h3 className="text-xl sm:text-2xl font-black text-[#560e51] uppercase tracking-tight">
                  Your ASAS Writing Draft
                </h3>
              </div>

              <span className={`px-3.5 py-1.5 rounded-full text-xs font-mono font-black border-2 border-[#560e51] ${
                wordCount >= 45 ? 'bg-[#78c222] text-[#560e51]' : 'bg-amber-100 text-amber-900'
              }`}>
                {wordCount} / ~60 Words {wordCount >= 45 ? '✅ Ready!' : '(Target 45–80)'}
              </span>
            </div>

            <div className="space-y-4">
              <div>
                <label className="block text-xs font-black uppercase font-mono text-[#560e51] mb-1">Title:</label>
                <input
                  type="text"
                  value={storyTitle}
                  onChange={(e) => setStoryTitle(e.target.value)}
                  className="w-full p-3 bg-[#fefaf0] border-2 border-[#560e51] rounded-xl text-sm font-black text-slate-950 focus:outline-none shadow-[2px_2px_0px_0px_#560e51]"
                />
              </div>

              <div>
                <label className="block text-xs font-black uppercase font-mono text-[#560e51] mb-1">
                  Story Body (Setting, Connectives, Past Simple Verbs &amp; Ending):
                </label>
                <textarea
                  rows={7}
                  value={storyText}
                  onChange={(e) => setStoryText(e.target.value)}
                  className="w-full p-4 bg-[#fefaf0] border-3 border-[#560e51] rounded-2xl text-sm font-bold text-slate-900 leading-relaxed focus:outline-none shadow-[3px_3px_0px_0px_#560e51]"
                />
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 text-[11px] font-black">
                {[
                  { label: 'Title Included', ok: storyTitle.trim().length > 3 },
                  { label: 'Past Time Phrase', ok: /(last|yesterday|one |ago|suddenly)/i.test(storyText) },
                  { label: 'Past Simple Verbs', ok: /(went|saw|heard|hid|ran|found|dropped|made|ate|built|helped|climbed)/i.test(storyText) },
                  { label: '45+ Words Target', ok: wordCount >= 45 }
                ].map((chk) => (
                  <div
                    key={chk.label}
                    className={`p-2 rounded-xl border-2 flex items-center gap-1.5 ${
                      chk.ok ? 'bg-emerald-50 border-emerald-600 text-emerald-900' : 'bg-slate-50 border-slate-300 text-slate-500'
                    }`}
                  >
                    <CheckCircle2 className="h-3.5 w-3.5 shrink-0" />
                    <span>{chk.label}</span>
                  </div>
                ))}
              </div>

              <div className="flex flex-wrap items-center justify-between gap-2 pt-2 border-t-2 border-fuchsia-100">
                <div className="flex flex-wrap gap-2">
                  <button
                    onClick={() => {
                      humanVoice.speak(`${storyTitle}. ${storyText}`, { rate: 0.9 });
                      sound.playClick();
                    }}
                    className="px-4 py-2 bg-[#78c222] hover:bg-[#68ab1c] text-[#560e51] font-black text-xs uppercase rounded-xl border-2 border-[#560e51] shadow-[2px_2px_0px_0px_#560e51] flex items-center gap-1.5 cursor-pointer"
                  >
                    <Volume2 className="h-4 w-4" />
                    <span>Read Story Aloud 🔊</span>
                  </button>

                  <button
                    onClick={handleCopyStory}
                    className="px-4 py-2 bg-fuchsia-100 hover:bg-fuchsia-200 text-[#560e51] font-black text-xs uppercase rounded-xl border-2 border-[#560e51] shadow-[2px_2px_0px_0px_#560e51] flex items-center gap-1.5 cursor-pointer"
                  >
                    {copiedStory ? <Check className="h-4 w-4 text-emerald-700" /> : <Copy className="h-4 w-4" />}
                    <span>{copiedStory ? 'Copied!' : 'Copy Draft'}</span>
                  </button>

                  <button
                    onClick={() => window.print()}
                    className="px-4 py-2 bg-white hover:bg-slate-100 text-[#560e51] font-black text-xs uppercase rounded-xl border-2 border-[#560e51] shadow-[2px_2px_0px_0px_#560e51] flex items-center gap-1.5 cursor-pointer"
                  >
                    <Printer className="h-4 w-4" />
                    <span>Print</span>
                  </button>
                </div>

                <div className="flex gap-2">
                  <button
                    onClick={() => {
                      const lines = MODEL_STORY_TEXT.split('\n\n');
                      setStoryTitle(lines[0]);
                      setStoryText(lines[1]);
                      sound.playClick();
                    }}
                    className="px-3.5 py-2 bg-amber-100 hover:bg-amber-200 text-[#560e51] font-black text-xs uppercase rounded-xl border-2 border-[#560e51] cursor-pointer flex items-center gap-1"
                  >
                    <BookOpen className="h-3.5 w-3.5" />
                    <span>Load ~60-Word Model</span>
                  </button>

                  <button
                    onClick={() => {
                      setStoryTitle('');
                      setStoryText('');
                      sound.playClick();
                    }}
                    className="px-3 py-2 bg-white hover:bg-rose-50 text-rose-700 font-black text-xs uppercase rounded-xl border-2 border-rose-300 cursor-pointer flex items-center gap-1"
                  >
                    <RotateCcw className="h-3.5 w-3.5" />
                    <span>Clear</span>
                  </button>
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      )}

      {/* =====================================================================
          MODE 2: CREATE A SUPERHERO & IMPERATIVES STUDIO (UNIT 5.2)
          ===================================================================== */}
      {labMode === 'superhero-lab' && (
        <motion.div
          key="superhero-lab-panel"
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          className="grid grid-cols-1 lg:grid-cols-12 gap-6"
        >
          <div className="lg:col-span-5 bg-white rounded-[32px] p-6 border-4 border-[#560e51] shadow-[8px_8px_0px_0px_#560e51] flex flex-col items-center justify-between space-y-4">
            <div className="w-full flex items-center justify-between border-b-2 border-fuchsia-100 pb-3">
              <div>
                <span className="text-[10px] font-mono font-black uppercase text-[#9b2c98]">Lesson 5.2 &amp; WB p.66</span>
                <h3 className="text-xl font-black text-[#560e51] uppercase tracking-tight">{heroName || 'My Superhero'}</h3>
              </div>
              <button
                onClick={() => {
                  setShowGuidelines(!showGuidelines);
                  sound.playClick();
                }}
                className={`px-3 py-1.5 rounded-xl text-[11px] font-black uppercase border-2 border-[#560e51] cursor-pointer ${
                  showGuidelines ? 'bg-amber-100 text-[#560e51]' : 'bg-[#78c222] text-[#560e51]'
                }`}
              >
                {showGuidelines ? 'Rub Out Guidelines 🧽' : 'Show Guidelines 📏'}
              </button>
            </div>

            <div className="w-full bg-[#fefaf0] rounded-2xl border-3 border-[#560e51] p-4 flex items-center justify-center">
              <svg viewBox="0 0 240 280" className="w-56 h-64 drop-shadow-sm">
                {showGuidelines && (
                  <g stroke="#94a3b8" strokeWidth="2" strokeDasharray="4 4" fill="none" opacity="0.65">
                    <line x1="120" y1="20" x2="120" y2="265" />
                    <line x1="65" y1="120" x2="175" y2="120" />
                    <circle cx="120" cy="65" r="34" />
                    <line x1="120" y1="95" x2="120" y2="185" />
                    <line x1="85" y1="260" x2="155" y2="260" />
                  </g>
                )}

                <path
                  d="M80 112 L42 225 Q120 245 198 225 L160 112 Z"
                  fill={capeColor}
                  stroke="#560e51"
                  strokeWidth="4"
                  strokeLinejoin="round"
                />
                <rect x="92" y="180" width="20" height="58" rx="8" fill={suitColor} stroke="#560e51" strokeWidth="3.5" />
                <rect x="128" y="180" width="20" height="58" rx="8" fill={suitColor} stroke="#560e51" strokeWidth="3.5" />
                <path d="M88 225 L114 225 L114 252 Q92 255 82 246 Z" fill={capeColor} stroke="#560e51" strokeWidth="3.5" />
                <path d="M126 225 L152 225 L158 246 Q148 255 126 252 Z" fill={capeColor} stroke="#560e51" strokeWidth="3.5" />
                <path d="M84 114 L52 158 Q48 168 58 172 L78 148" fill={suitColor} stroke="#560e51" strokeWidth="3.5" strokeLinejoin="round" />
                <path d="M156 114 L188 158 Q192 168 182 172 L162 148" fill={suitColor} stroke="#560e51" strokeWidth="3.5" strokeLinejoin="round" />
                <circle cx="55" cy="166" r="8" fill="#fde68a" stroke="#560e51" strokeWidth="3" />
                <circle cx="185" cy="166" r="8" fill="#fde68a" stroke="#560e51" strokeWidth="3" />
                <path d="M82 108 Q120 100 158 108 L150 185 L90 185 Z" fill={suitColor} stroke="#560e51" strokeWidth="4" strokeLinejoin="round" />
                <rect x="90" y="168" width="60" height="14" rx="4" fill="#facc15" stroke="#560e51" strokeWidth="3" />
                <circle cx="120" cy="175" r="5" fill="#fff" stroke="#560e51" strokeWidth="2" />
                <circle cx="120" cy="138" r="18" fill="#fefaf0" stroke="#560e51" strokeWidth="3" />
                {emblem === 'star' && (
                  <polygon
                    points="120,124 124,133 134,134 126,141 128,150 120,145 112,150 114,141 106,134 116,133"
                    fill="#facc15"
                    stroke="#560e51"
                    strokeWidth="2"
                  />
                )}
                {emblem === 'shield' && (
                  <path d="M111 129 L129 129 L129 139 Q120 150 111 139 Z" fill={capeColor} stroke="#560e51" strokeWidth="2" />
                )}
                {emblem === 'lightning' && (
                  <polygon points="122,125 112,139 119,139 116,151 128,136 121,136" fill="#facc15" stroke="#560e51" strokeWidth="2" />
                )}
                <circle cx="120" cy="68" r="28" fill="#fde68a" stroke="#560e51" strokeWidth="4" />
                <path d="M93 60 Q120 53 147 60 L145 73 Q120 68 95 73 Z" fill={capeColor} stroke="#560e51" strokeWidth="3" />
                <circle cx="110" cy="66" r="3.5" fill="#ffffff" stroke="#560e51" strokeWidth="1.5" />
                <circle cx="130" cy="66" r="3.5" fill="#ffffff" stroke="#560e51" strokeWidth="1.5" />
                {expression === 'smile' ? (
                  <path d="M111 81 Q120 89 129 81" fill="none" stroke="#560e51" strokeWidth="3" strokeLinecap="round" />
                ) : (
                  <line x1="112" y1="83" x2="128" y2="83" stroke="#560e51" strokeWidth="3" strokeLinecap="round" />
                )}
              </svg>
            </div>

            <div className="flex flex-wrap justify-center gap-2">
              {selectedTraits.map((trait) => (
                <span
                  key={trait}
                  className="px-3 py-1 bg-[#78c222] text-[#560e51] font-black text-xs uppercase rounded-full border-2 border-[#560e51] shadow-[1.5px_1.5px_0px_0px_#560e51]"
                >
                  ✨ {trait}
                </span>
              ))}
            </div>

            <button
              onClick={() => {
                humanVoice.speak(heroBioText, { rate: 0.9 });
                sound.playClick();
              }}
              className="w-full py-2.5 bg-[#9b2c98] hover:bg-[#7d217a] text-white font-black text-xs uppercase rounded-xl border-2 border-[#560e51] shadow-[2px_2px_0px_0px_#560e51] flex items-center justify-center gap-2 cursor-pointer"
            >
              <Volume2 className="h-4 w-4" />
              <span>Listen to Superhero Bio 🔊</span>
            </button>
          </div>

          <div className="lg:col-span-7 space-y-6">
            <div className="bg-white rounded-[28px] p-6 border-4 border-[#560e51] shadow-[6px_6px_0px_0px_#560e51] space-y-4">
              <h3 className="text-lg font-black text-[#560e51] uppercase tracking-tight">Customize Your Superhero</h3>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-black uppercase font-mono text-[#560e51] mb-1">Hero Name:</label>
                  <input
                    type="text"
                    value={heroName}
                    onChange={(e) => setHeroName(e.target.value)}
                    className="w-full p-2.5 bg-[#fefaf0] border-2 border-[#560e51] rounded-xl text-sm font-black text-slate-900"
                  />
                </div>

                <div>
                  <label className="block text-xs font-black uppercase font-mono text-[#560e51] mb-1">Chest Emblem &amp; Face:</label>
                  <div className="flex gap-2">
                    {[
                      { id: 'star', icon: Star, label: 'Star' },
                      { id: 'shield', icon: Shield, label: 'Shield' },
                      { id: 'lightning', icon: Zap, label: 'Bolt' }
                    ].map((em) => {
                      const Icon = em.icon;
                      return (
                        <button
                          key={em.id}
                          onClick={() => {
                            setEmblem(em.id as 'star' | 'shield' | 'lightning');
                            sound.playClick();
                          }}
                          className={`flex-1 py-2 rounded-xl border-2 border-[#560e51] text-xs font-black flex items-center justify-center gap-1 cursor-pointer ${
                            emblem === em.id ? 'bg-[#78c222] text-[#560e51]' : 'bg-white text-slate-700'
                          }`}
                        >
                          <Icon className="h-3.5 w-3.5" />
                          <span>{em.label}</span>
                        </button>
                      );
                    })}
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <span className="block text-xs font-black uppercase font-mono text-[#560e51] mb-1.5">Suit Colour:</span>
                  <div className="flex gap-2">
                    {['#560e51', '#0284c7', '#dc2626', '#059669', '#d97706'].map((col) => (
                      <button
                        key={col}
                        onClick={() => { setSuitColor(col); sound.playClick(); }}
                        className={`w-8 h-8 rounded-full border-3 cursor-pointer ${suitColor === col ? 'border-slate-950 scale-110 ring-2 ring-[#78c222]' : 'border-white'}`}
                        style={{ backgroundColor: col }}
                        aria-label={`Suit colour ${col}`}
                      />
                    ))}
                  </div>
                </div>

                <div>
                  <span className="block text-xs font-black uppercase font-mono text-[#560e51] mb-1.5">Cape &amp; Mask Colour:</span>
                  <div className="flex gap-2 items-center">
                    {['#78c222', '#facc15', '#f97316', '#0284c7', '#dc2626'].map((col) => (
                      <button
                        key={col}
                        onClick={() => { setCapeColor(col); sound.playClick(); }}
                        className={`w-8 h-8 rounded-full border-3 cursor-pointer ${capeColor === col ? 'border-slate-950 scale-110 ring-2 ring-[#560e51]' : 'border-white'}`}
                        style={{ backgroundColor: col }}
                        aria-label={`Cape colour ${col}`}
                      />
                    ))}
                    <button
                      onClick={() => setExpression((prev) => (prev === 'smile' ? 'determined' : 'smile'))}
                      className="ml-auto px-3 py-1 bg-fuchsia-100 text-[#560e51] text-xs font-black rounded-lg border border-[#560e51] cursor-pointer"
                    >
                      Face: {expression === 'smile' ? '😄' : '😐'}
                    </button>
                  </div>
                </div>
              </div>

              <div>
                <span className="block text-xs font-black uppercase font-mono text-[#560e51] mb-1.5">
                  Pick up to 3 Personal Qualities (5.2 Vocabulary):
                </span>
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
                  {TRAIT_LIST.map((t) => {
                    const active = selectedTraits.includes(t.id);
                    return (
                      <button
                        key={t.id}
                        onClick={() => toggleTrait(t.id)}
                        className={`p-2 rounded-xl border-2 text-left cursor-pointer transition-all ${
                          active
                            ? 'bg-[#9b2c98] text-white border-[#560e51] shadow-[2px_2px_0px_0px_#560e51]'
                            : 'bg-[#fefaf0] text-slate-800 border-[#560e51]/40 hover:border-[#560e51]'
                        }`}
                      >
                        <span className="text-xs font-black uppercase block">{t.label}</span>
                        <span className={`text-[10px] ${active ? 'text-fuchsia-100' : 'text-slate-500'}`}>{t.desc}</span>
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>

            <div className="bg-lime-50 rounded-[28px] p-6 border-4 border-[#560e51] shadow-[6px_6px_0px_0px_#560e51] space-y-3">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <Award className="h-5 w-5 text-[#43780a]" />
                  <h4 className="text-base font-black text-[#560e51] uppercase tracking-tight">
                    How to Draw Your Superhero (Imperatives!)
                  </h4>
                </div>
                <button
                  onClick={() => {
                    humanVoice.speak(heroImperativeSteps.join(' '), { rate: 0.9 });
                    sound.playClick();
                  }}
                  className="px-3 py-1.5 bg-[#78c222] text-[#560e51] font-black text-xs uppercase rounded-xl border-2 border-[#560e51] cursor-pointer flex items-center gap-1"
                >
                  <Volume2 className="h-3.5 w-3.5" />
                  <span>Read Steps</span>
                </button>
              </div>
              <ol className="space-y-1.5 text-xs font-bold text-slate-800 bg-white p-4 rounded-2xl border-2 border-[#560e51]">
                {heroImperativeSteps.map((step, i) => (
                  <li key={i} className="leading-relaxed">
                    {step}
                  </li>
                ))}
              </ol>
            </div>
          </div>
        </motion.div>
      )}
    </div>
  );
}
