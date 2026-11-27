import {
  Flashcard,
  GrammarExercise,
  Paper1Question,
  Paper2Question,
  Paper3AnagramItem,
  Paper3ClozeBoxItem,
  Paper3GuidedDialogueItem,
  Paper3LineOrderItem,
  Paper3PunctuationItem,
  Paper3WordOrderItem,
  SpellingWord
} from '../types';

// =============================================================================
// FLASHCARDS: CAMBRIDGE GLOBAL ENGLISH STAGE 4 (UNITS 1–5)
// =============================================================================
export const FLASHCARDS: Flashcard[] = [
  // --- UNIT 1: OUR COMMUNITY ---
  {
    id: 'u1-fc-1',
    unit: 1,
    word: 'Keen on / Into',
    translation: 'Suka / Gemar melakukan',
    translationId: 'Ungkapan untuk menyatakan hobi atau minat keluarga (be into / be keen on + noun atau -ing).',
    category: 'u1-community',
    example: "We're really keen on cooking healthy meals together on weekends.",
    exampleId: 'Kami sangat gemar memasak makanan sehat bersama pada akhir pekan.',
    lesson: '1.1',
    funFact: 'Di Paper 1 Part 3 sering muncul: "What does your family like doing?" → "We\'re into / keen on..."',
    pronunciation: '/kiːn ɒn/',
    emoji: '👨‍👩‍👧‍👦',
    wordType: 'phrase'
  },
  {
    id: 'u1-fc-2',
    unit: 1,
    word: 'Both / Too / But',
    translation: 'Keduanya / Juga / Tetapi',
    translationId: 'Kata penghubung untuk membandingkan persamaan (both, too) dan perbedaan (but).',
    category: 'u1-community',
    example: 'Both Nadia and her sister enjoy swimming, but Nadia also loves art.',
    exampleId: 'Baik Nadia maupun kakaknya suka berenang, tetapi Nadia juga suka seni.',
    lesson: '1.1',
    funFact: '"Both" diikuti bentuk jamak ("Both boys like..."). "Too" biasanya diletakkan di akhir kalimat.',
    pronunciation: '/bəʊθ/',
    emoji: '🤝',
    wordType: 'phrase'
  },
  {
    id: 'u1-fc-3',
    unit: 1,
    word: 'Caretaker',
    translation: 'Penjaga sekolah / Pengurus gedung',
    translationId: 'Petugas di komunitas sekolah yang merawat, memperbaiki, dan menjaga kebersihan bangunan.',
    category: 'u1-community',
    example: 'The school caretaker unlocks the main gate and fixes broken chairs.',
    exampleId: 'Penjaga sekolah membuka gerbang utama dan memperbaiki kursi yang rusak.',
    lesson: '1.3',
    funFact: 'Anggota komunitas sekolah lain di Unit 1.3: cook, headteacher, class teacher, librarian, school nurse, P.E. teacher.',
    pronunciation: '/ˈkeə.teɪ.kər/',
    emoji: '🔧',
    wordType: 'noun'
  },
  {
    id: 'u1-fc-4',
    unit: 1,
    word: 'Librarian',
    translation: 'Pustakawan',
    translationId: 'Orang yang bekerja di perpustakaan untuk membantu siswa meminjam dan merawat buku.',
    category: 'u1-community',
    example: 'Our librarian always helps Grade 4 students find exciting storybooks.',
    exampleId: 'Pustakawan kami selalu membantu siswa kelas 4 menemukan buku cerita yang seru.',
    lesson: '1.3',
    funFact: 'Ingat aturan perpustakaan di Unit 1 & 5: Talk quietly and return books on time!',
    pronunciation: '/laɪˈbreə.ri.ən/',
    emoji: '📚',
    wordType: 'noun'
  },
  {
    id: 'u1-fc-5',
    unit: 1,
    word: 'School Cook / Chef',
    translation: 'Juru masak sekolah',
    translationId: 'Orang yang menyiapkan dan memasak makan siang sehat di kantin sekolah.',
    category: 'u1-community',
    example: 'The school cook usually serves healthy meals with fresh vegetables.',
    exampleId: 'Juru masak sekolah biasanya menyajikan makanan sehat dengan sayuran segar.',
    lesson: '1.3',
    funFact: 'Di Paper 3 Part 2, susun kata keterangan frekuensi sebelum kata kerja: "usually serves"!',
    pronunciation: '/kʊk/',
    emoji: '👩‍🍳',
    wordType: 'noun'
  },
  {
    id: 'u1-fc-6',
    unit: 1,
    word: 'Hardly ever',
    translation: 'Hampir tidak pernah',
    translationId: 'Adverb of frequency (~5%) yang menunjukkan kegiatan sangat jarang dilakukan.',
    category: 'u1-community',
    example: 'Tariq hardly ever misses his football practice after school.',
    exampleId: 'Tariq hampir tidak pernah melewatkan latihan sepak bolanya sepulang sekolah.',
    lesson: '1.3',
    funFact: 'Urutan frekuensi: never (0%) → hardly ever → sometimes → often → usually → always (100%).',
    pronunciation: '/ˈhɑːd.li ˈev.ər/',
    emoji: '📊',
    wordType: 'phrase'
  },
  {
    id: 'u1-fc-7',
    unit: 1,
    word: 'Determination',
    translation: 'Tekad kuat / Kegigihan',
    translationId: 'Sifat pantang menyerah untuk mencapai tujuan meski menghadapi tantangan (seperti Ezra Frech).',
    category: 'u1-community',
    example: 'Ezra Frech showed great determination in sports and inspired many children.',
    exampleId: 'Ezra Frech menunjukkan tekad kuat dalam olahraga dan menginspirasi banyak anak.',
    lesson: '1.2',
    funFact: 'Kata kunci Lesson 1.2 dan Paper 3 Part 1!',
    pronunciation: '/dɪˌtɜː.mɪˈneɪ.ʃən/',
    emoji: '🏅',
    wordType: 'noun'
  },
  {
    id: 'u1-fc-8',
    unit: 1,
    word: 'Practise + -ing',
    translation: 'Berlatih melakukan sesuatu',
    translationId: 'Kata kerja "practise", "enjoy", "prefer", dan "finish" selalu diikuti Verb-ing.',
    category: 'u1-community',
    example: 'I practise dribbling the basketball every afternoon with my friend.',
    exampleId: 'Saya berlatih menggiring bola basket setiap sore bersama teman saya.',
    lesson: '1.2',
    funFact: 'Bandingkan: enjoy/practise + -ing vs want/hope/learn/plan + to + Verb 1!',
    pronunciation: '/ˈpræk.tɪs/',
    emoji: '🏀',
    wordType: 'verb'
  },
  {
    id: 'u1-fc-9',
    unit: 1,
    word: 'Charity / Treasure',
    translation: 'Amal / Harta berharga',
    translationId: 'Kegiatan membantu sesama (charity) dan hal paling berharga dalam komunitas seperti persahabatan.',
    category: 'u1-community',
    example: 'Omer and Azra realised that friendship was the real treasure in their neighbourhood.',
    exampleId: 'Omer dan Azra menyadari bahwa persahabatan adalah harta sejati di lingkungan mereka.',
    lesson: '1.5',
    funFact: 'Dari cerita "The Treasure" di Lesson 1.5 (Mrs Damla & Mr Polat).',
    pronunciation: '/ˈtʃær.ə.ti/',
    emoji: '💎',
    wordType: 'noun'
  },

  // --- UNIT 2: EARTH AND BEYOND ---
  {
    id: 'u2-fc-1',
    unit: 2,
    word: 'Tropical rainforest',
    translation: 'Hutan hujan tropis',
    translationId: 'Hutan lebat yang panas dan lembap (hot and humid) dengan banyak pohon tinggi dan curah hujan tinggi.',
    category: 'u2-earth-space',
    example: 'It is hot and humid in the tropical rainforest, and all the plants are huge.',
    exampleId: 'Di hutan hujan tropis udaranya panas dan lembap, dan semua tumbuhannya sangat besar.',
    lesson: '2.1',
    funFact: 'Kata sifat kunci Rainforest di Paper 1 Part 2: "hot and humid" + "trees and plants"!',
    pronunciation: '/ˈreɪn.fɒr.ɪst/',
    emoji: '🌴',
    wordType: 'noun'
  },
  {
    id: 'u2-fc-2',
    unit: 2,
    word: 'Desert',
    translation: 'Gurun pasir',
    translationId: 'Bentang alam yang sangat panas di siang hari, kering (dry), dan jarang turun hujan.',
    category: 'u2-earth-space',
    example: 'What is the weather like in the desert? It is usually hot and dry.',
    exampleId: 'Bagaimana cuaca di gurun? Biasanya panas dan kering.',
    lesson: '2.1',
    funFact: 'Hati-hati ejaan: desert (1 huruf s = gurun) vs dessert (2 huruf s = makanan penutup)!',
    pronunciation: '/ˈdez.ət/',
    emoji: '🏜️',
    wordType: 'noun'
  },
  {
    id: 'u2-fc-3',
    unit: 2,
    word: 'The Arctic',
    translation: 'Wilayah Kutub Utara (Arktik)',
    translationId: 'Wilayah dingin membeku (freezing, icy) di puncak bumi tempat beruang kutub hidup.',
    category: 'u2-earth-space',
    example: 'The Arctic is freezing and icy, and it is much colder than a desert.',
    exampleId: 'Wilayah Arktik sangat dingin membeku dan penuh es, jauh lebih dingin daripada gurun.',
    lesson: '2.1',
    funFact: 'Gunakan comparative: "colder than" (1 suku kata + -er), "icier than" (y → -ier)!',
    pronunciation: '/ði ˈɑːk.tɪk/',
    emoji: '🧊',
    wordType: 'noun'
  },
  {
    id: 'u2-fc-4',
    unit: 2,
    word: 'Orbit',
    translation: 'Mengorbit / Mengelilingi',
    translationId: 'Bergerak mengikuti lintasan melingkar mengelilingi planet atau matahari.',
    category: 'u2-earth-space',
    example: 'Earth takes twelve months to orbit the sun once.',
    exampleId: 'Bumi membutuhkan dua belas bulan untuk mengorbit matahari satu kali.',
    lesson: '2.2',
    funFact: 'Muncul di Paper 3 Part 1! Jangan tertukar dengan kata "planet" atau "rover".',
    pronunciation: '/ˈɔː.bɪt/',
    emoji: '🪐',
    wordType: 'verb'
  },
  {
    id: 'u2-fc-5',
    unit: 2,
    word: 'Poisonous',
    translation: 'Beracun',
    translationId: 'Mengandung zat berbahaya yang dapat meracuni makhluk hidup (seperti atmosfer Venus).',
    category: 'u2-earth-space',
    example: 'Venus has thick clouds of poisonous gas that cannot support life.',
    exampleId: 'Venus memiliki awan gas beracun yang tebal sehingga tidak dapat mendukung kehidupan.',
    lesson: '2.2',
    funFact: 'Lawan katanya: planets that can "support life" like Earth.',
    pronunciation: '/ˈpɔɪ.zən.əs/',
    emoji: '☁️',
    wordType: 'adjective'
  },
  {
    id: 'u2-fc-6',
    unit: 2,
    word: 'The largest / fifth',
    translation: 'Terbesar / Kelima (Superlative)',
    translationId: 'Bentuk superlatif untuk membandingkan tiga hal atau lebih: the + -est atau the most + adjective.',
    category: 'u2-earth-space',
    example: 'Jupiter is the largest planet, while Earth is the fifth largest in our solar system.',
    exampleId: 'Jupiter adalah planet terbesar, sedangkan Bumi adalah yang terbesar kelima di tata surya kita.',
    lesson: '2.2',
    funFact: 'Ingat irregular forms: good → better → the best; bad → worse → the worst!',
    pronunciation: '/ˈlɑː.dʒɪst/',
    emoji: '🌌',
    wordType: 'phrase'
  },
  {
    id: 'u2-fc-7',
    unit: 2,
    word: 'Northern lights',
    translation: 'Aurora (Cahaya Utara)',
    translationId: 'Fenomena alam berupa pita cahaya hijau dan ungu menari di langit malam dekat kutub.',
    category: 'u2-earth-space',
    example: 'Look! The northern lights are shining across the freezing night sky.',
    exampleId: 'Lihat! Cahaya utara (aurora) sedang bersinar melintasi langit malam yang membeku.',
    lesson: '2.3',
    funFact: 'Keajaiban alam Unit 2.3 lainnya: rainbow, lightning, constellation, sunset.',
    pronunciation: '/ˌnɔː.ðən ˈlaɪts/',
    emoji: '✨',
    wordType: 'noun'
  },
  {
    id: 'u2-fc-8',
    unit: 2,
    word: 'Satellite & Rover',
    translation: 'Satelit & Kendaraan Penjelajah Planet',
    translationId: 'Teknologi luar angkasa: satelit mengorbit planet, sedangkan rover berjalan di permukaan planet.',
    category: 'u2-earth-space',
    example: 'Scientists use a space rover to explore rocks and dust on Mars.',
    exampleId: 'Para ilmuwan memakai rover antariksa untuk menjelajahi batu dan debu di Mars.',
    lesson: '2.4',
    funFact: 'Teknologi antariksa lainnya di Lesson 2.4: telescope dan space shuttle.',
    pronunciation: '/ˈsæt.əl.aɪt/',
    emoji: '🛰️',
    wordType: 'noun'
  },
  {
    id: 'u2-fc-9',
    unit: 2,
    word: 'Drought / Blizzard',
    translation: 'Kekeringan / Badai Salju',
    translationId: 'Bencana cuaca ekstrem: drought (musim kering tanpa hujan) dan blizzard (badai salju lebat).',
    category: 'u2-earth-space',
    example: "During a drought, save water by taking short showers and don't waste water outside.",
    exampleId: 'Saat terjadi kekeringan, hematlah air dengan mandi singkat dan jangan membuang air di luar.',
    lesson: '2.1',
    funFact: 'Kosakata penting dari Paper 1 Part 2 (notice tentang menghemat air saat drought!).',
    pronunciation: '/draʊt/ · /ˈblɪz.əd/',
    emoji: '☀️',
    wordType: 'noun'
  },

  // --- UNIT 3: HOMES ---
  {
    id: 'u3-fc-1',
    unit: 3,
    word: 'Eco-house',
    translation: 'Rumah ramah lingkungan',
    translationId: 'Rumah yang dibangun dengan bahan alami atau daur ulang serta hemat energi (panel surya).',
    category: 'u3-homes',
    example: "Paul's eco-house has walls made of stone and mud plus solar panels on the roof.",
    exampleId: 'Rumah ramah lingkungan Paul berdinding batu dan lumpur serta memiliki panel surya di atap.',
    lesson: '3.2',
    funFact: 'Muncul di Paper 1 Part 6! Bahan eco-house: stone, mud, wood, grass, solar panels, water tub.',
    pronunciation: '/ˈiː.kəʊ haʊs/',
    emoji: '🏡',
    wordType: 'noun'
  },
  {
    id: 'u3-fc-2',
    unit: 3,
    word: 'Stilt house & Yurt',
    translation: 'Rumah panggung & Tenda bundar yurt',
    translationId: 'Jenis rumah unik di dunia: stilt house dibangun di atas tiang kayu, yurt adalah tenda bundar tradisional.',
    category: 'u3-homes',
    example: 'A stilt house stands above water so floods cannot damage the wooden floor.',
    exampleId: 'Rumah panggung berdiri di atas air agar banjir tidak merusak lantai kayunya.',
    lesson: '3.1',
    funFact: 'Jenis rumah lain di Unit 3.1: detached house, bungalow, apartment, houseboat, tree house, castle.',
    pronunciation: '/stɪlt haʊs/',
    emoji: '🛖',
    wordType: 'noun'
  },
  {
    id: 'u3-fc-3',
    unit: 3,
    word: 'Spacious & Grand',
    translation: 'Luas & Megah',
    translationId: 'Kata sifat rumah: spacious (punya banyak ruang lega) dan grand (besar dan megah seperti istana).',
    category: 'u3-homes',
    example: 'The mysterious old castle has a spacious dining room and grand stone staircases.',
    exampleId: 'Kastil tua yang misterius itu memiliki ruang makan yang luas dan tangga batu yang megah.',
    lesson: '3.1',
    funFact: 'Adjectives Unit 3 juga diuji di Paper 2 Part 2: colourful, grand, mysterious, relaxing, modern, tiny!',
    pronunciation: '/ˈspeɪ.ʃəs/',
    emoji: '🏰',
    wordType: 'adjective'
  },
  {
    id: 'u3-fc-4',
    unit: 3,
    word: 'Solar panels',
    translation: 'Panel surya',
    translationId: 'Alat di atap rumah ramah lingkungan untuk mengubah cahaya matahari menjadi listrik.',
    category: 'u3-homes',
    example: 'They installed solar panels on the wooden roof to provide clean electricity.',
    exampleId: 'Mereka memasang panel surya di atap kayu untuk menghasilkan listrik bersih.',
    lesson: '3.2',
    funFact: 'Perhatikan penggunaan Infinitive of Purpose: "to provide electricity" (untuk menyediakan listrik)!',
    pronunciation: '/ˈsəʊ.lə ˈpæn.əlz/',
    emoji: '☀️',
    wordType: 'noun'
  },
  {
    id: 'u3-fc-5',
    unit: 3,
    word: 'Infinitive of Purpose',
    translation: 'Kata kerja tujuan (to + Verb 1)',
    translationId: 'Memakai "to + kata kerja dasar" untuk menjawab "mengapa / untuk tujuan apa" sesuatu dibuat.',
    category: 'u3-homes',
    example: 'People build houses from mud and stone to keep the rooms cool in summer.',
    exampleId: 'Orang membangun rumah dari lumpur dan batu untuk menjaga ruangan tetap sejuk saat musim panas.',
    lesson: '3.2',
    funFact: 'Setelah "to", selalu pakai Verb 1! Bukan "for keeping" atau "to keeps".',
    pronunciation: '/ɪnˈfɪn.ɪ.tɪv/',
    emoji: '🎯',
    wordType: 'phrase'
  },
  {
    id: 'u3-fc-6',
    unit: 3,
    word: 'Must / Might / Can\'t',
    translation: 'Pasti / Mungkin / Tidak mungkin',
    translationId: 'Modal verbs untuk menebak kemungkinan (100% yakin = must, 50% mungkin = might/could, 0% mustahil = can\'t).',
    category: 'u3-homes',
    example: "That tiny wooden cabin can't be a royal palace—it might be a tree house!",
    exampleId: 'Kabin kayu mungil itu tidak mungkin istana kerajaan—itu mungkin sebuah rumah pohon!',
    lesson: '3.3',
    funFact: 'Untuk menyatakan "tidak mungkin" dalam tebakan, pakai "can\'t" (bukan "mustn\'t")!',
    pronunciation: '/mʌst/ · /maɪt/ · /kɑːnt/',
    emoji: '🔍',
    wordType: 'phrase'
  },
  {
    id: 'u3-fc-7',
    unit: 3,
    word: 'Unplug & Turn off',
    translation: 'Mencabut colokan & Mematikan lampu',
    translationId: 'Kebiasaan hemat energi di rumah (Lesson 3.2): matikan lampu saat keluar dan cabut charger.',
    category: 'u3-homes',
    example: 'Turn off the lights and unplug your phone charger to save electricity at home.',
    exampleId: 'Matikan lampu dan cabut pengisi daya ponselmu untuk menghemat listrik di rumah.',
    lesson: '3.2',
    funFact: 'Tips lain: Put on a warm jumper instead of turning up the heater!',
    pronunciation: '/ʌnˈplʌɡ/',
    emoji: '🔌',
    wordType: 'verb'
  },
  {
    id: 'u3-fc-8',
    unit: 3,
    word: 'Mysterious',
    translation: 'Misterius / Penuh rahasia',
    translationId: 'Sesuatu yang aneh, menarik rasa ingin tahu, dan belum diketahui jelasnya.',
    category: 'u3-homes',
    example: 'Barbara likes the mysterious old house because it looks like a setting in a story.',
    exampleId: 'Barbara menyukai rumah tua yang misterius itu karena tampak seperti latar sebuah cerita.',
    lesson: '3.1',
    funFact: 'Muncul di Paper 2 Part 2 Q9!',
    pronunciation: '/mɪˈstɪə.ri.əs/',
    emoji: '🕯️',
    wordType: 'adjective'
  },
  {
    id: 'u3-fc-9',
    unit: 3,
    word: 'Hobbit hole & Meadows',
    translation: 'Rumah lubang Hobbit & Padang rumput',
    translationId: 'Kosakata sastra Lesson 3.5 ("The Hobbit"): Bilbo Baggins tinggal di lubang nyaman di dekat padang rumput.',
    category: 'u3-homes',
    example: 'Not a nasty, dirty, wet hole, it was a hobbit-hole, and that means comfort.',
    exampleId: 'Bukan lubang yang kotor dan basah, itu adalah lubang hobbit, yang berarti kenyamanan.',
    lesson: '3.5',
    funFact: 'Dalam "The Hobbit" karya J.R.R. Tolkien, "tunnel" berarti terowongan bundar berpanel kayu.',
    pronunciation: '/ˈmed.əʊz/',
    emoji: '🚪',
    wordType: 'noun'
  },

  // --- UNIT 4: FOOD ---
  {
    id: 'u4-fc-1',
    unit: 4,
    word: 'Papaya & Mushrooms',
    translation: 'Pepaya & Jamur',
    translationId: 'Kosakata makanan Unit 4.1: papaya tumbuh di pohon (on a tree), sedangkan jamur dan bawang tumbuh dekat tanah.',
    category: 'u4-food',
    example: 'There is some fresh papaya on the plate, and are there any mushrooms in the omelette?',
    exampleId: 'Ada sedikit pepaya segar di piring, dan apakah ada jamur di dalam telur dadar?',
    lesson: '4.1',
    funFact: 'Ingat! Sayuran lain di 4.1: onions, tomatoes, cheese, bread, orange juice, chicken, egg.',
    pronunciation: '/pəˈpaɪ.ə/',
    emoji: '🍈',
    wordType: 'noun'
  },
  {
    id: 'u4-fc-2',
    unit: 4,
    word: 'Some & Any',
    translation: 'Beberapa / Sedikit (Kalimat + vs -/?)',
    translationId: 'Gunakan "some" pada kalimat positif (+) dan "any" pada kalimat negatif (-) serta pertanyaan (?).',
    category: 'u4-food',
    example: 'We have got some cheese and bananas, but we haven\'t got any orange juice.',
    exampleId: 'Kita punya sedikit keju dan beberapa pisang, tetapi kita tidak punya jus jeruk.',
    lesson: '4.1',
    funFact: 'Pengecualian sopan: "Would you like some water?" memakai "some" untuk penawaran.',
    pronunciation: '/sʌm/ · /ˈen.i/',
    emoji: '🧀',
    wordType: 'phrase'
  },
  {
    id: 'u4-fc-3',
    unit: 4,
    word: 'Cacao pods',
    translation: 'Buah polong kakao',
    translationId: 'Buah kakao yang dipotong dengan parang (machete) lalu bijinya difermentasi dan dipanggang menjadi cokelat.',
    category: 'u4-food',
    example: 'Cacao pods are cut from the trees with machetes, and the beans are roasted in ovens.',
    exampleId: 'Buah kakao dipotong dari pohon memakai parang, lalu bijinya dipanggang dalam oven.',
    lesson: '4.2',
    funFact: 'Kalimat pasif Present Passive dari Unit 4.2: "are cut", "are roasted", "is made"!',
    pronunciation: '/kəˈkaʊ pɒdz/',
    emoji: '🍫',
    wordType: 'noun'
  },
  {
    id: 'u4-fc-4',
    unit: 4,
    word: 'Plenty of / A few / A little',
    translation: 'Banyak / Sedikit (Countable vs Uncountable)',
    translationId: '"A few" untuk benda bisa dihitung jamak (beans); "a little" untuk benda tak terhitung (sugar, water); "plenty of / a lot of" untuk keduanya.',
    category: 'u4-food',
    example: 'Add a lot of cacao paste, plenty of milk, and just a little sugar to make hot chocolate.',
    exampleId: 'Tambahkan banyak pasta kakao, cukup banyak susu, dan hanya sedikit gula untuk cokelat panas.',
    lesson: '4.2',
    funFact: 'Hati-hati: "few/little" (hampir habis, negatif) vs "a few/a little" (cukup/sedikit, positif)!',
    pronunciation: '/ˈplen.ti əv/',
    emoji: '🥣',
    wordType: 'phrase'
  },
  {
    id: 'u4-fc-5',
    unit: 4,
    word: 'Crunchy & Spiky',
    translation: 'Renyah & Berduri tajam',
    translationId: 'Kata sifat indra Unit 4.4 (puisi buah): crunchy (berbunyi renyah saat digigit) dan spiky (kulit tajam seperti nanas/durian).',
    category: 'u4-food',
    example: 'A pineapple looks spiky on the outside, while an apple tastes sweet and crunchy.',
    exampleId: 'Nanas tampak berduri di bagian luar, sedangkan apel terasa manis dan renyah.',
    lesson: '4.4',
    funFact: 'Adjectives Unit 4.4 lainnya: salty, bitter, chewy, sticky, juicy, smooth, creamy, spicy!',
    pronunciation: '/ˈkrʌn.tʃi/',
    emoji: '🍍',
    wordType: 'adjective'
  },
  {
    id: 'u4-fc-6',
    unit: 4,
    word: 'Juicy & Bitter',
    translation: 'Berair segar & Pahit',
    translationId: 'Juicy berarti penuh air buah segar (seperti semangka/jeruk); bitter berarti rasa pahit (seperti kakao murni).',
    category: 'u4-food',
    example: 'Pure cacao beans taste bitter at first, unlike juicy sweet oranges.',
    exampleId: 'Biji kakao murni terasa pahit pada awalnya, tidak seperti jeruk manis yang berair segar.',
    lesson: '4.4',
    funFact: 'Bitter adalah lawan kata dari sweet!',
    pronunciation: '/ˈdʒuː.si/ · /ˈbɪt.ər/',
    emoji: '🍊',
    wordType: 'adjective'
  },
  {
    id: 'u4-fc-7',
    unit: 4,
    word: 'Before / When / Then / After',
    translation: 'Urutan waktu proses (Connectives)',
    translationId: 'Kata penghubung urutan langkah menanam tanaman cress (Unit 4.3) atau proses cuaca/alam (Paper 3 Q10).',
    category: 'u4-food',
    example: 'First wet the cotton wool, then sprinkle the cress seeds, and water them after a few days.',
    exampleId: 'Pertama basahi kapas, lalu taburkan benih cress, dan siram setelah beberapa hari.',
    lesson: '4.3',
    funFact: 'Sangat sering muncul di Paper 3 Part 3 Cloze Box (because, so, then, after, where)!',
    pronunciation: '/bɪˈfɔːr/',
    emoji: '🌱',
    wordType: 'phrase'
  },
  {
    id: 'u4-fc-8',
    unit: 4,
    word: 'Greedy vs Generous',
    translation: 'Serakah vs Dermawan',
    translationId: 'Sifat tokoh dari "Charlie and the Chocolate Factory" (Lesson 4.5): Augustus Gloop serakah (greedy), sedangkan Charlie baik hati & dermawan (generous).',
    category: 'u4-food',
    example: 'Unlike greedy Augustus Gloop, Charlie Bucket was kind, polite, and generous.',
    exampleId: 'Tidak seperti Augustus Gloop yang serakah, Charlie Bucket baik hati, sopan, dan dermawan.',
    lesson: '4.5',
    funFact: 'Kata sifat negatif lain di 4.5: selfish (egois), mean (pelit/jahat).',
    pronunciation: '/ˈɡriː.di/',
    emoji: '🏭',
    wordType: 'adjective'
  },
  {
    id: 'u4-fc-9',
    unit: 4,
    word: 'Tremendous / Froth',
    translation: 'Luar biasa hebat / Buih air terjun',
    translationId: 'Kosakata dari Ruangan Cokelat Willy Wonka: air terjun cokelat ber-buih (froth) di lembah cokelat yang menakjubkan (tremendous).',
    category: 'u4-food',
    example: 'The chocolate waterfall fell with a tremendous roar, making white froth in the river.',
    exampleId: 'Air terjun cokelat jatuh dengan gemuruh luar biasa, menghasilkan buih di sungai cokelat.',
    lesson: '4.5',
    funFact: 'Sinonim kata luar biasa di Lesson 4.5: tremendous, astonishing, enormous!',
    pronunciation: '/trɪˈmen.dəs/',
    emoji: '🌊',
    wordType: 'adjective'
  },

  // --- UNIT 5: ADVENTURES ---
  {
    id: 'u5-fc-1',
    unit: 5,
    word: 'Title / Setting / Dilemma',
    translation: 'Judul / Latar / Masalah Cerita',
    translationId: 'Empat unsur cerita petualangan (Unit 5.1): Title (judul), Setting (tempat & waktu), Characters (tokoh), dan Dilemma (masalah yang harus dipecahkan).',
    category: 'u5-adventures',
    example: 'The dilemma in "Mei and the Pirate Queen" happened when pirates found Mei on the ship.',
    exampleId: 'Dilema dalam cerita "Mei and the Pirate Queen" terjadi ketika bajak laut menemukan Mei di kapal.',
    lesson: '5.1',
    funFact: 'Ingat definisi WB p.57: dilemma = a problem or difficult situation; pirate = a sea robber.',
    pronunciation: '/daɪˈlem.ə/',
    emoji: '📖',
    wordType: 'story-element'
  },
  {
    id: 'u5-fc-2',
    unit: 5,
    word: 'Brave & Loyal',
    translation: 'Berani & Setia',
    translationId: 'Kualitas pahlawan (Lesson 5.2 & Paper 2 Q8): brave (tidak takut bahaya), loyal (selalu mendukung & membantu teman).',
    category: 'u5-adventures',
    example: 'Bariel and Horaf were brave and loyal friends who never left Kehan alone.',
    exampleId: 'Bariel dan Horaf adalah sahabat yang berani dan setia yang tidak pernah meninggalkan Kehan.',
    lesson: '5.2',
    funFact: '6 Hero Traits Unit 5.2: brave, intelligent, powerful, honest, loyal, athletic.',
    pronunciation: '/breɪv/ · /ˈlɔɪ.əl/',
    emoji: '🦁',
    wordType: 'adjective'
  },
  {
    id: 'u5-fc-3',
    unit: 5,
    word: 'Honest & Intelligent',
    translation: 'Jujur & Cerdas',
    translationId: 'Honest (selalu berkata benar, huruf h tidak dibaca) dan Intelligent (sangat pandai memecahkan masalah).',
    category: 'u5-adventures',
    example: 'Milo says the main character in his book is intelligent because he solves every riddle.',
    exampleId: 'Milo berkata tokoh utama di bukunya sangat cerdas karena ia memecahkan setiap teka-teki.',
    lesson: '5.2',
    funFact: 'Keduanya diuji di Paper 2 Part 2 Q8! Ingat: honest = silent H, intelligent = double L.',
    pronunciation: '/ˈɒn.ɪst/',
    emoji: '🧠',
    wordType: 'adjective'
  },
  {
    id: 'u5-fc-4',
    unit: 5,
    word: 'Guidelines & Rub out',
    translation: 'Garis bantu & Menghapus pensil',
    translationId: 'Instruksi menggambar superhero (Lesson 5.2): gambar guidelines tipis dahulu, lalu rub out dengan penghapus.',
    category: 'u5-adventures',
    example: "Draw light stick-person guidelines, don't press too hard, and rub out the lines later.",
    exampleId: 'Gambarlah garis bantu orang lidi tipis-tipis, jangan tekan terlalu keras, lalu hapus garisnya nanti.',
    lesson: '5.2',
    funFact: 'Gunakan Imperatives (Verb 1) untuk memberi instruksi positif dan "Don\'t + Verb 1" untuk larangan!',
    pronunciation: '/ˈɡaɪd.laɪnz/',
    emoji: '✏️',
    wordType: 'verb'
  },
  {
    id: 'u5-fc-5',
    unit: 5,
    word: 'Campsite & Torch',
    translation: 'Area perkemahan & Senter',
    translationId: 'Benda & latar kisah Tom & Jack bertemu beruang hitam (Lesson 5.3): berkemah di campsite sambil membawa torch.',
    category: 'u5-adventures',
    example: 'Tom accidentally dropped his torch while walking back to the campsite.',
    exampleId: 'Tom tidak sengaja menjatuhkan senternya saat berjalan kembali ke perkemahan.',
    lesson: '5.3',
    funFact: 'Ejaan Past Simple jebakan: carry → carried (y→ied), drop → dropped (ganda p)!',
    pronunciation: '/ˈkæmp.saɪt/',
    emoji: '⛺',
    wordType: 'noun'
  },
  {
    id: 'u5-fc-6',
    unit: 5,
    word: 'Hide (hid) / Sniff',
    translation: 'Bersembunyi / Mengendus',
    translationId: 'Saat beruang mulai mengendus (sniff) di dekat tempat sampah, Tom dan Jack bersembunyi (hid) di balik semak.',
    category: 'u5-adventures',
    example: 'The boys hid behind a big bush and watched the bear sniff the rubbish bin.',
    exampleId: 'Anak-anak itu bersembunyi di balik semak besar dan melihat beruang mengendus tempat sampah.',
    lesson: '5.3',
    funFact: 'Irregular verb: hide → hid; didn\'t + Verb 1 ("They didn\'t move").',
    pronunciation: '/hɪd/ · /snɪf/',
    emoji: '🫣',
    wordType: 'past-simple'
  },
  {
    id: 'u5-fc-7',
    unit: 5,
    word: 'Stare / Screech / Buzz',
    translation: 'Menatap lekat / Memekik / Berdengung',
    translationId: 'Kata kerja aksi hutan dari "Selma\'s Strange Discovery" (Lesson 5.4): burung beo memekik (screech), serangga berdengung (buzz).',
    category: 'u5-adventures',
    example: 'Selma stopped to stare at the silver car while green parrots began to screech.',
    exampleId: 'Selma berhenti menatap mobil perak sementara burung beo hijau mulai memekik.',
    lesson: '5.4',
    funFact: 'Jangan lupa Speech Marks (\'...\') saat menulis dialog tokoh seperti Selma!',
    pronunciation: '/steər/ · /skriːtʃ/',
    emoji: '🦜',
    wordType: 'verb'
  },
  {
    id: 'u5-fc-8',
    unit: 5,
    word: 'Ravine & Sword',
    translation: 'Jurang sempit & Pedang ajaib',
    translationId: 'Dari cerita "The Seekers" (Lesson 5.5): Kehan, Bariel, dan Horaf melompat di tepi jurang (ravine) dan diangkat pedang ajaib (sword).',
    category: 'u5-adventures',
    example: 'At the edge of the deep ravine, their magic swords lifted them out of danger.',
    exampleId: 'Di tepi jurang yang dalam, pedang ajaib mereka mengangkat mereka keluar dari bahaya.',
    lesson: '5.5',
    funFact: 'Huruf "w" pada "sword" tidak diucapkan (/sɔːd/).',
    pronunciation: '/rəˈviːn/ · /sɔːd/',
    emoji: '⚔️',
    wordType: 'noun'
  },
  {
    id: 'u5-fc-9',
    unit: 5,
    word: 'Chose / Gave / Leapt',
    translation: 'Memilih / Memberi / Melompat menerkam',
    translationId: 'Trio kata kerja tak beraturan (Irregular Past Simple) dari Lesson 5.5: choose→chose, give→gave, leap→leapt.',
    category: 'u5-adventures',
    example: 'Kehan chose two loyal friends, the Guardians gave them swords, and the beasts leapt!',
    exampleId: 'Kehan memilih dua sahabat setia, Penjaga memberi mereka pedang, dan monster pun menerkam!',
    lesson: '5.5',
    funFact: 'Hafalkan juga: build→built, make→made, eat→ate, find→found, hear→heard, fall→fell.',
    pronunciation: '/tʃəʊz/ · /ɡeɪv/ · /lept/',
    emoji: '⚡',
    wordType: 'past-simple'
  }
];

// =============================================================================
// GRAMMAR EXERCISES ACROSS ALL 5 UNITS (CAMBRIDGE GLOBAL ENGLISH STAGE 4)
// =============================================================================
export const GRAMMAR_EXERCISES: {
  unit1: GrammarExercise[];
  unit2: GrammarExercise[];
  unit3: GrammarExercise[];
  unit4: GrammarExercise[];
  unit5: GrammarExercise[];
} = {
  // UNIT 1: -ing vs to+V1, both/too/but, adverbs of frequency
  unit1: [
    {
      id: 'u1-g1',
      sentence: 'Don is learning _____ soccer and baseball at his new school.',
      options: ['to play', 'playing', 'play', 'played'],
      correct: 'to play',
      rule: 'Unit 1.2: Kata kerja "learn, want, hope, plan, choose" diikuti infinitive "to + Verb 1" (learning to play).'
    },
    {
      id: 'u1-g2',
      sentence: 'The school chef _____ healthy meals every day.',
      options: ['usually serves', 'serves usually', 'is usually serve', 'usually serving'],
      correct: 'usually serves',
      rule: 'Unit 1.3: Adverb of frequency (always, usually, often, sometimes, never) diletakkan SEBELUM kata kerja utama!'
    },
    {
      id: 'u1-g3',
      sentence: 'My sister and I both enjoy _____ pictures of animals at Art Club.',
      options: ['painting', 'to paint', 'paint', 'painted'],
      correct: 'painting',
      rule: 'Unit 1.2: Kata kerja "enjoy, like, love, prefer, finish, practise" diikuti bentuk "-ing"!'
    },
    {
      id: 'u1-g4',
      sentence: 'Our school librarian _____ ever late for morning assembly.',
      options: ['is hardly', 'hardly is', 'hardly does', 'are hardly'],
      correct: 'is hardly',
      rule: 'Unit 1.3: Jika memakai "to be" (is/am/are), adverb of frequency diletakkan SETELAH "to be" (is hardly ever).'
    },
    {
      id: 'u1-g5',
      sentence: '_____ Omar and Zaki are keen on swimming, _____ Omar also plays chess.',
      options: ['Both / but', 'Too / and', 'Both / too', 'All / so'],
      correct: 'Both / but',
      rule: 'Unit 1.1: "Both A and B" menunjukkan persamaan dua orang; "but" menunjukkan perbedaan.'
    },
    {
      id: 'u1-g6',
      sentence: 'What does your family like doing together? — We _____ cooking!',
      options: ["'re into", 'into', 'are keen', 'keen on'],
      correct: "'re into",
      rule: 'Unit 1.1: Ungkapan lengkap adalah "be into + -ing/noun" atau "be keen on + -ing/noun".'
    }
  ],

  // UNIT 2: Comparatives, Superlatives, Present Continuous & Space Facts
  unit2: [
    {
      id: 'u2-g1',
      sentence: 'Earth is the fifth _____ planet in our solar system.',
      options: ['largest', 'larger', 'most large', 'more large'],
      correct: 'largest',
      rule: 'Unit 2.2: Bentuk superlative kata sifat pendek memakai "the + -est" (the fifth largest planet).'
    },
    {
      id: 'u2-g2',
      sentence: 'The Sahara Desert is much _____ than a tropical rainforest.',
      options: ['drier', 'dryest', 'more dry', 'driest'],
      correct: 'drier',
      rule: 'Unit 2.1: Membandingkan 2 tempat memakai Comparative + "than". Kata berakhiran konsonan + y → -ier (drier than).'
    },
    {
      id: 'u2-g3',
      sentence: 'Which mountain trail is _____: the snowy path or the rocky path?',
      options: ['better', 'more good', 'best', 'gooder'],
      correct: 'better',
      rule: 'Unit 2.1–2.2: Irregular comparison: good → better (comparative) → the best (superlative)!'
    },
    {
      id: 'u2-g4',
      sentence: 'Jupiter is the _____ planet from the Sun that can still be seen with a telescope.',
      options: ['most enormous', 'more enormous', 'enormousest', 'most enormouser'],
      correct: 'most enormous',
      rule: 'Unit 2.2: Kata sifat panjang (2+ suku kata seperti enormous, beautiful, poisonous) memakai "the most ...".'
    },
    {
      id: 'u2-g5',
      sentence: 'Earth takes twelve months _____ the Sun.',
      options: ['to orbit', 'orbiting', 'orbits', 'orbited'],
      correct: 'to orbit',
      rule: 'Unit 2.2 & Paper 3: "takes [time] + to + Verb 1" → takes twelve months to orbit.'
    },
    {
      id: 'u2-g6',
      sentence: 'Look at the sky! The northern lights _____ brightly tonight.',
      options: ['are shining', 'shines', 'shining', 'is shine'],
      correct: 'are shining',
      rule: 'Unit 2.3: Kejadian yang sedang berlangsung sekarang ("Look!", "tonight") memakai Present Continuous (are + -ing).'
    }
  ],

  // UNIT 3: Infinitives of Purpose, Modals of Possibility, Yes/No Questions
  unit3: [
    {
      id: 'u3-g1',
      sentence: "Paul's eco-house has solar panels on the roof _____ clean electricity.",
      options: ['to provide', 'for provide', 'to providing', 'provide'],
      correct: 'to provide',
      rule: 'Unit 3.2: Infinitive of purpose memakai "to + Verb 1" untuk menjelaskan tujuan (to provide).'
    },
    {
      id: 'u3-g2',
      sentence: "That small wooden hut has no palace gates—it _____ be a royal castle!",
      options: ["can't", "mustn't", 'could', 'must'],
      correct: "can't",
      rule: 'Unit 3.3: Saat yakin 0% bahwa sesuatu tidak mungkin benar, gunakan "can\'t" (NOT mustn\'t).'
    },
    {
      id: 'u3-g3',
      sentence: 'Look at the thick stone walls and arched windows—this house _____ be hundreds of years old!',
      options: ['must', "can't", 'is', 'has'],
      correct: 'must',
      rule: 'Unit 3.3: Saat ada bukti kuat (95–100% yakin benar), gunakan modal "must + Verb 1".'
    },
    {
      id: 'u3-g4',
      sentence: 'We are not 100% sure yet, so the mysterious building _____ be an old library or a museum.',
      options: ['might', "can't", 'did', 'must not'],
      correct: 'might',
      rule: 'Unit 3.3: Untuk kemungkinan 50% (belum pasti), gunakan "might" atau "could".'
    },
    {
      id: 'u3-g5',
      sentence: '_____ your family live in an eco-house made of wood and stone?',
      options: ['Does', 'Is', 'Do', 'Has'],
      correct: 'Does',
      rule: 'Unit 3.3: Yes/No question Present Simple dengan subjek tunggal "your family" + kata kerja "live" memakai "Does".'
    },
    {
      id: 'u3-g6',
      sentence: 'Turn off the lights when you leave the room _____ energy.',
      options: ['to save', 'saving', 'for saved', 'saved'],
      correct: 'to save',
      rule: 'Unit 3.2: Tujuan menghemat energi dinyatakan dengan "to + Verb 1" (to save energy).'
    }
  ],

  // UNIT 4: some/any, quantifiers, present passive, connectives
  unit4: [
    {
      id: 'u4-g1',
      sentence: "Have we got _____ fresh papayas or mushrooms for breakfast?",
      options: ['any', 'some', 'a little', 'much'],
      correct: 'any',
      rule: 'Unit 4.1: Kalimat tanya umum dan negatif memakai "any" untuk benda jamak (papayas) maupun tak terhitung.'
    },
    {
      id: 'u4-g2',
      sentence: 'First, cacao beans _____ in the warm sun for five to seven days.',
      options: ['are dried', 'is dried', 'dried', 'are drying'],
      correct: 'are dried',
      rule: 'Unit 4.2: Present Simple Passive untuk proses: subjek jamak (beans) + are + Verb 3 (are dried).'
    },
    {
      id: 'u4-g3',
      sentence: 'Add _____ sweet sugar to the chocolate paste—just one small spoon!',
      options: ['a little', 'a few', 'many', 'any'],
      correct: 'a little',
      rule: 'Unit 4.2: "Sugar" tidak dapat dihitung (uncountable), jadi jumlah sedikit memakai "a little" (bukan "a few").'
    },
    {
      id: 'u4-g4',
      sentence: 'There are only _____ cacao pods left on this small tree, so we need more.',
      options: ['a few', 'a little', 'much', 'any'],
      correct: 'a few',
      rule: 'Unit 4.2: "Pods" dapat dihitung jamak (countable plural), jadi jumlah sedikit memakai "a few".'
    },
    {
      id: 'u4-g5',
      sentence: 'Desert plants only start to grow _____ heavy rain falls.',
      options: ['after', 'because', 'so', 'or'],
      correct: 'after',
      rule: 'Unit 4.3 & Paper 3 Q10: "after" menunjukkan urutan waktu bahwa tanaman tumbuh SETELAH hujan deras turun.'
    },
    {
      id: 'u4-g6',
      sentence: 'Many desert animals come out at night _____ the temperature is much cooler then.',
      options: ['because', 'so', 'then', 'before'],
      correct: 'because',
      rule: 'Unit 4.3 & Paper 3 Q10: "because" menjelaskan alasan (mengapa hewan keluar di malam hari).'
    }
  ],

  // UNIT 5: Imperatives, Regular/Irregular Past Simple, Negatives & Dialogue Marks
  unit5: [
    {
      id: 'u5-g1',
      sentence: "_____ too hard with your pencil when drawing stick-person guidelines!",
      options: ["Don't press", 'Not press', "Didn't press", "Don't pressing"],
      correct: "Don't press",
      rule: 'Unit 5.2: Negative imperative (larangan) memakai "Don\'t + Base Verb 1".'
    },
    {
      id: 'u5-g2',
      sentence: 'Tom _____ his heavy backpack, then accidentally _____ his torch in the river.',
      options: ['carried / dropped', 'carryed / droped', 'carried / droped', 'caried / dropped'],
      correct: 'carried / dropped',
      rule: 'Unit 5.3: Konsonan + y → -ied (carried); vokal pendek + konsonan tunggal → huruf akhir ganda (dropped).'
    },
    {
      id: 'u5-g3',
      sentence: "They _____ sleep in the den that night because it rained heavily.",
      options: ["didn't", "don't", "weren't", "wasn't"],
      correct: "didn't",
      rule: 'Unit 5.3: Kalimat negatif Past Simple sebelum kata kerja utama ("sleep") memakai "didn\'t + Verb 1".'
    },
    {
      id: 'u5-g4',
      sentence: 'Kehan _____ two loyal friends, and the Guardians _____ them magic swords.',
      options: ['chose / gave', 'choosed / gived', 'chosen / given', 'chose / gived'],
      correct: 'chose / gave',
      rule: 'Unit 5.5 (The Seekers): Irregular Past Simple → choose→chose, give→gave, leap→leapt, fall→fell.'
    },
    {
      id: 'u5-g5',
      sentence: 'Which dialogue sentence has PERFECT speech marks?',
      options: [
        "'Let me out! Help!' cried a voice.",
        "'Let me out! Help! cried a voice.'",
        "Let me out! 'Help!' cried a voice.",
        "'Let me out!' 'Help! cried a voice.'"
      ],
      correct: "'Let me out! Help!' cried a voice.",
      rule: 'Unit 5.4: Tanda kutip (\'...\') hanya membungkus kalimat yang diucapkan tokoh beserta tanda seru/tanyanya.'
    },
    {
      id: 'u5-g6',
      sentence: 'What _____ you do at the campsite two days _____?',
      options: ['did / ago', 'did / last', 'were / ago', 'do / before'],
      correct: 'did / ago',
      rule: 'Unit 5.3: Pertanyaan Past Simple memakai "did + Verb 1", dan "ago" selalu di akhir frasa waktu.'
    }
  ]
};

// =============================================================================
// FEATURED LITERATURE & AUDIO TEXTS ACROSS UNITS 1–5
// =============================================================================
export const STORIES = {
  unit1Treasure: {
    unit: 1,
    lesson: '1.5',
    title: 'Unit 1 · The Treasure (Omer, Azra & the Community)',
    text:
      "Omer and Azra wanted to win a prize for finding the best treasure in their neighbourhood. Mrs Damla showed them her lovely garden, and Mr Polat let them taste delicious bakery treats. Together with their classmates and school helpers, Omer and Azra discovered that sharing kindness, teamwork, and caring for neighbours is the greatest treasure of all!"
  },
  unit2PlutoPoem: {
    unit: 2,
    lesson: '2.5',
    title: 'Unit 2 · Not a Planet Anymore (Space Poem)',
    text:
      "Pluto floated far out in the freezing dark of space, a tiny icy speck beyond Neptune's race. Scientists studied the eight giant planets that orbit the Sun and decided Pluto was too small, leaving it out. Though it was called a dwarf planet without a doubt, Pluto still shines brightly among shimmering stars!"
  },
  unit3Hobbit: {
    unit: 3,
    lesson: '3.5',
    title: 'Unit 3 · The Hobbit (Comfort in a Hobbit-Hole)',
    text:
      "In a hole in the ground there lived a hobbit—not a nasty, dirty, wet hole, but a cosy hobbit-hole, and that means comfort! It had a round green door with a shiny brass knob, leading into a spacious wooden tunnel filled with warm carpets, pantries full of food, and wide views of green meadows."
  },
  unit4ChocolateFactory: {
    unit: 4,
    lesson: '4.5',
    title: 'Unit 4 · Charlie and the Chocolate Factory',
    text:
      "Inside Willy Wonka's astonishing Chocolate Room, a tremendous brown waterfall thundered into a deep valley, churning up frothy chocolate foam while giant glass pipes sucked it away! While greedy Augustus Gloop leaned too far over the river, kind and generous Charlie Bucket stared in amazement at buttercups and trees made of sweets."
  },
  unit5Seekers: {
    unit: 5,
    lesson: '5.5',
    title: 'Unit 5 · The Seekers: Saving the Kingdom of Raban',
    text:
      "Long ago, the peaceful Kingdom of Raban was captured by the wicked Digons. Wise Guardians tested children and chose brave, strong, intelligent Kehan, who picked loyal friends Bariel and Horaf. Given magic swords, they entered a dark valley. Suddenly there was a flash of light and a roar! Three beasts leapt at them, so the children ran to a deep ravine, jumped into the air, and their magic swords lifted them out of danger!"
  },
  // Legacy alias used if needed
  theSeekersStory: {
    unit: 5,
    lesson: '5.5',
    title: 'Unit 5 · The Seekers: Saving the Kingdom of Raban',
    text:
      "Long ago, the peaceful Kingdom of Raban was captured by the wicked Digons. Wise Guardians tested children and chose brave, strong, intelligent Kehan, who picked loyal friends Bariel and Horaf. Given magic swords, they entered a dark valley. Suddenly there was a flash of light and a roar! Three beasts leapt at them, so the children ran to a deep ravine, jumped into the air, and their magic swords lifted them out of danger!"
  }
};

// =============================================================================
// ASAS PAPER 1 PARALLEL MOCK EXAM (34 QUESTIONS — READING & USAGE, 45 MINS)
// Exact mirror of SD Auliya Stage 4 Paper 1 (Parts 1–6)
// =============================================================================
export const ASAS_PAPER_1_PART4_TEXT = {
  title: 'Exploring our community cycle trail',
  text:
    "Two months ago, I ___(0)___ to explore the green river trail near my home. I always rode my bike ___(18)___ I could travel much more ___(19)___ along the path.\n\n" +
    "___(20)___ cleanest spot I found was a quiet wooden bridge with flowerbeds on ___(21)___ sides of the water. Nearby, I discovered a small community garden – what a lovely surprise! There were colourful fruit trees and even some helpful insects. ___(22)___ example, I spotted shiny ladybirds I never ___(23)___ before. I now know our neighbourhood much better ___(24)___ my cousins do!"
};

export const ASAS_PAPER_1_PART5_TEXT = {
  title: 'Growing and preparing food',
  profiles: [
    {
      name: 'Nadia',
      badge: 'A',
      color: 'bg-amber-100 text-amber-900',
      text:
        "My aunt and uncle run a small farm, so they wanted to teach me how to plant tomatoes. At first I preferred to read instructions on my own, so they gave me a simple gardening notebook. I've learnt plenty of tips that way, and now I grow crisp cress and fresh herbs for our family soup every week – everyone at home loves it! Next month I might look for a weekend greenhouse workshop."
    },
    {
      name: 'Tariq',
      badge: 'B',
      color: 'bg-sky-100 text-sky-900',
      text:
        "I've always helped my dad wash vegetables in the kitchen. One evening, I decided to cook a coconut rice dish by myself using a recipe card my grandad sent me as a gift. It was quite tricky! Everyone smiled politely, yet the rice tasted far too salty. Now I practise making fruit smoothies for my cousins, which they enjoy. I'm joining a Saturday junior chef club next month to learn extra skills, just like my older sister did!"
    },
    {
      name: 'Leo',
      badge: 'C',
      color: 'bg-lime-100 text-lime-900',
      text:
        "I didn't use to enjoy preparing food, but Mum and Dad gently taught me easy breakfasts like scrambled eggs and banana toast, which I really enjoyed! I'm glad they got me keen on cooking because healthy wraps and salads are now my favourites. When I began, cutting vegetables wasn't easy, so I borrowed a fantastic illustrated recipe book from our school library – that book has been super helpful!"
    }
  ]
};

export const ASAS_PAPER_1_PART6_TEXT = {
  title: 'Interview with an eco-home architect',
  lines: [
    { speaker: 'Maya', text: "What is your job, Dr. Karim?" },
    {
      speaker: 'Dr. Karim',
      text:
        "I'm an eco-architect. I believe protecting our planet and saving energy in homes is very important. Sometimes children think small daily habits don't matter, but that's not true!"
    },
    { speaker: 'Maya', text: "What is one big problem in modern neighbourhoods?" },
    {
      speaker: 'Dr. Karim',
      text:
        "Well, single-use plastic bags and bottles end up in rivers and hurt fish and sea birds. People often buy snacks wrapped in too much plastic. Since we can't recycle all of it, we shouldn't use so much plastic."
    },
    { speaker: 'Maya', text: "Do you live in an eco-house yourself?" },
    {
      speaker: 'Dr. Karim',
      text:
        "Yes, I do! I moved into my eco-house four years ago. It was actually built ten years ago by a local builder who lived there for six years before selling it to me."
    },
    { speaker: 'Maya', text: "What materials is your eco-house made from?" },
    {
      speaker: 'Dr. Karim',
      text:
        "The thick walls are made of recycled wood and sun-dried mud bricks. For the roof, builders used local stone tiles and put a rainwater tank beside the wall. I also have solar panels to make electricity."
    },
    { speaker: 'Maya', text: "Are you planning to change any food habits this year?" },
    {
      speaker: 'Dr. Karim',
      text:
        "I stopped drinking fizzy sweet sodas two years ago, though I'm really keen on chocolate biscuits! Starting next week, I'll stop eating sugary biscuits and choose fresh dates, berries, and crunchy apples instead."
    }
  ]
};

export const ASAS_PAPER_1_QUESTIONS: Paper1Question[] = [
  // PART 1 (Q1–5): Gapped word spelling with picture clues
  {
    id: 'p1-q1',
    number: 1,
    part: 1,
    question: "Last weekend, Adam and his father climbed a tall m _ _ _ t _ _ _ near the valley.",
    pattern: 'm _ _ _ t _ _ _',
    visualClue: 'p1-mountain',
    correctAnswer: 'mountain',
    hint: 'Unit 2 landscape word with 8 letters (starts with m, 5th letter t).',
    explanation: 'The missing 8-letter word is "mountain" (m-o-u-n-t-a-i-n).'
  },
  {
    id: 'p1-q2',
    number: 2,
    part: 1,
    question: "For breakfast, Zahra cut a spiky yellow p _ _ _ a _ p _ _.",
    pattern: 'p _ _ _ a _ p _ _',
    visualClue: 'p1-pineapple',
    correctAnswer: 'pineapple',
    hint: 'Unit 4 spiky tropical fruit with 9 letters (p + i-n-e + a-p-p-l-e).',
    explanation: 'The missing 9-letter fruit word is "pineapple" (p-i-n-e-a-p-p-l-e).'
  },
  {
    id: 'p1-q3',
    number: 3,
    part: 1,
    question: "Before hiking, Tom packed a heavy b _ _ k _ _ _ _ with his torch and water bottle.",
    pattern: 'b _ _ k _ _ _ _',
    visualClue: 'p1-backpack',
    correctAnswer: 'backpack',
    hint: 'Bag carried on your back (8 letters: back + pack).',
    explanation: 'The missing 8-letter word is "backpack" (b-a-c-k-p-a-c-k).'
  },
  {
    id: 'p1-q4',
    number: 4,
    part: 1,
    question: "Camels can walk across a hot, dry d _ _ _ _ t for many days.",
    pattern: 'd _ _ _ _ t',
    visualClue: 'p1-desert',
    correctAnswer: 'desert',
    hint: 'Unit 2 hot dry landscape with 6 letters (only one "s"!).',
    explanation: 'The missing 6-letter word is "desert" (d-e-s-e-r-t).'
  },
  {
    id: 'p1-q5',
    number: 5,
    part: 1,
    question: "From the hill, the hikers saw smoke rising from a huge v _ _ c _ _ _.",
    pattern: 'v _ _ c _ _ _',
    visualClue: 'p1-volcano',
    correctAnswer: 'volcano',
    hint: 'Unit 2 mountain that can erupt with lava (7 letters).',
    explanation: 'The missing 7-letter word is "volcano" (v-o-l-c-a-n-o).'
  },

  // PART 2 (Q6–12): Short Notices / Messages (7 MCQs)
  {
    id: 'p1-q6',
    number: 6,
    part: 2,
    noticeFrame: 'note',
    noticeText: "Bilal,\nWe're helping Grandma plant her garden tomorrow, so tell your coach you can't go to swimming practice – sorry!\nDad",
    question: "What is Bilal's dad telling Bilal?",
    options: [
      'A. He has an important swimming race tomorrow.',
      'B. His swimming lesson is at a new pool tomorrow.',
      'C. He is visiting Grandma tomorrow instead of swimming.'
    ],
    correctAnswer: 'C. He is visiting Grandma tomorrow instead of swimming.',
    hint: 'Notice Dad says he "can\'t go to swimming practice" because they are helping Grandma.',
    explanation: 'Dad tells Bilal to inform his coach that he cannot swim tomorrow because they are helping Grandma.'
  },
  {
    id: 'p1-q7',
    number: 7,
    part: 2,
    noticeFrame: 'phone',
    noticeText: "Yusuf\nScience Club sounds brilliant – let's join! My dad can pick us up in his car.\nAmina",
    question: 'What does Amina want Yusuf to do?',
    options: [
      'A. give her a ride to Science Club',
      'B. tell her what Science Club does',
      'C. become a member of Science Club with her'
    ],
    correctAnswer: 'C. become a member of Science Club with her',
    hint: 'Amina says "let\'s join!" and offers her own dad\'s car.',
    explanation: '"let\'s join!" means Amina wants Yusuf to join Science Club together with her.'
  },
  {
    id: 'p1-q8',
    number: 8,
    part: 2,
    noticeFrame: 'monitor',
    noticeText: "Eco Alert:\nUnplug chargers tonight, turn off hallway lights, and put on a warm jumper instead of heating!",
    question: 'What is this message about?',
    options: [
      'A. saving energy at home',
      'B. building a wooden roof',
      'C. planting cress seeds'
    ],
    correctAnswer: 'A. saving energy at home',
    hint: 'Unit 3.2 actions: unplug chargers, turn off lights, put on a jumper.',
    explanation: 'All three imperatives are Unit 3.2 energy-saving habits.'
  },
  {
    id: 'p1-q9',
    number: 9,
    part: 2,
    noticeFrame: 'phone',
    noticeText: "It's freezing and icy outside, with snow everywhere, yet the green northern lights look amazing!\nRania",
    question: 'Where is Rania?',
    options: [
      'A. in a tropical rainforest',
      'B. in the Arctic',
      'C. in a rocky desert'
    ],
    correctAnswer: 'B. in the Arctic',
    hint: 'Check the clues: "freezing", "icy", "snow", and "northern lights".',
    explanation: 'Freezing icy weather and northern lights belong to the Arctic (Unit 2.1 & 2.3).'
  },
  {
    id: 'p1-q10',
    number: 10,
    part: 2,
    noticeFrame: 'note',
    noticeText: "Library Room,\nThe main shelves are being painted today!\nPlease return your adventure books in the hall instead.",
    question: 'What does the notice say?',
    options: [
      'A. The school hall has no books today.',
      'B. Students should return books in the hall today.',
      'C. Nobody is allowed to read books today.'
    ],
    correctAnswer: 'B. Students should return books in the hall today.',
    hint: 'Read the last line: "return your adventure books in the hall instead."',
    explanation: 'Instead of the library room, students must bring back their books in the hall today.'
  },
  {
    id: 'p1-q11',
    number: 11,
    part: 2,
    noticeFrame: 'poster',
    noticeText: "Reading Club\nRead 'The Hobbit' extract at home. Meet in Room 3 on Friday to talk about Bilbo's home.",
    question: 'What does the notice say?',
    options: [
      'A. Students will read the extract after Friday.',
      'B. Students should read the extract before Friday\'s meeting.',
      'C. Students can only borrow the book on Friday.'
    ],
    correctAnswer: 'B. Students should read the extract before Friday\'s meeting.',
    hint: 'You need to read it at home so you can talk about it in Room 3 on Friday.',
    explanation: 'Students must prepare by reading the extract at home before Friday\'s discussion.'
  },
  {
    id: 'p1-q12',
    number: 12,
    part: 2,
    noticeFrame: 'board',
    noticeText: "Put your rulers and rubbers away, then I'll collect your superhero drawings and checklists.",
    question: 'Who wrote this message?',
    options: [
      'A. a swimming coach',
      'B. an Art teacher',
      'C. a school cook'
    ],
    correctAnswer: 'B. an Art teacher',
    hint: 'Look at the equipment: rulers, rubbers, and superhero drawings.',
    explanation: 'Collecting drawings after putting away rubbers and rulers is an Art teacher\'s instruction.'
  },

  // PART 3 (Q13–17): Conversational Responses (5 MCQs)
  {
    id: 'p1-q13',
    number: 13,
    part: 3,
    question: 'What does your brother like doing after school?',
    options: [
      "A. He's keen on skateboarding.",
      'B. He has a skateboard at home.',
      'C. He will buy a skateboard tomorrow.'
    ],
    correctAnswer: "A. He's keen on skateboarding.",
    hint: 'The question asks what he likes doing (use "keen on / into / enjoys + -ing").',
    explanation: '"He\'s keen on skateboarding" directly answers what activity he likes doing.'
  },
  {
    id: 'p1-q14',
    number: 14,
    part: 3,
    question: "Sorry – I can't join your eco-club project this afternoon.",
    options: [
      'A. I hope so.',
      "B. That's a pity.",
      "C. You're welcome."
    ],
    correctAnswer: "B. That's a pity.",
    hint: 'How do we respond politely when a friend cannot join us?',
    explanation: '"That\'s a pity" is the natural polite reply to disappointing news.'
  },
  {
    id: 'p1-q15',
    number: 15,
    part: 3,
    question: "What's the weather like in a tropical rainforest?",
    options: [
      "A. It's hot and humid.",
      "B. It's freezing and dry.",
      "C. It's narrow and deep."
    ],
    correctAnswer: "A. It's hot and humid.",
    hint: 'Remember Unit 2.1 landscape weather adjectives for the Amazon rainforest!',
    explanation: 'Tropical rainforests are warm/hot and humid with heavy rain.'
  },
  {
    id: 'p1-q16',
    number: 16,
    part: 3,
    question: 'Where did you stay last summer?',
    options: [
      'A. I stay in a stilt house.',
      'B. I stayed in a small yurt.',
      "C. I'm going to stay in a tent."
    ],
    correctAnswer: 'B. I stayed in a small yurt.',
    hint: 'Match the Past Simple tense ("did you stay ... last summer?").',
    explanation: '"did ... stay" asks about the past, so answer with Past Simple "stayed".'
  },
  {
    id: 'p1-q17',
    number: 17,
    part: 3,
    question: 'How did the Seekers escape the three fierce beasts?',
    options: [
      'A. Their magic swords lift them up.',
      'B. Their magic swords lifted them out of danger.',
      'C. Their magic swords are lifting them tomorrow.'
    ],
    correctAnswer: 'B. Their magic swords lifted them out of danger.',
    hint: 'Check the Past Simple question ("How did...") and choose the Past Simple verb.',
    explanation: 'Story events are told in Past Simple: "lifted them out of danger".'
  },

  // PART 4 (Q18–24): Narrative Cloze ("Exploring our community cycle trail")
  {
    id: 'p1-q18',
    number: 18,
    part: 4,
    question: 'Gap (18): "I always rode my bike _____ I could travel..."',
    options: ['if', 'because', 'but'],
    correctAnswer: 'because',
    hint: 'Explaining the reason why you chose to ride a bike.',
    explanation: '"because" introduces the reason why riding a bike was helpful.'
  },
  {
    id: 'p1-q19',
    number: 19,
    part: 4,
    question: 'Gap (19): "...I could travel much more _____ along the path."',
    options: ['quick', 'quicker', 'quickly'],
    correctAnswer: 'quickly',
    hint: 'You need an adverb after "much more" to describe the verb "travel".',
    explanation: '"more quickly" is the comparative adverb modifying the verb "travel".'
  },
  {
    id: 'p1-q20',
    number: 20,
    part: 4,
    question: 'Gap (20): "_____ cleanest spot I found was a quiet wooden bridge..."',
    options: ['A', 'One', 'The'],
    correctAnswer: 'The',
    hint: 'Superlative adjectives ("cleanest") always take which article?',
    explanation: 'Superlatives ("cleanest") require "The" -> "The cleanest spot".'
  },
  {
    id: 'p1-q21',
    number: 21,
    part: 4,
    question: 'Gap (21): "...with flowerbeds on _____ sides of the water."',
    options: ['both', 'each', 'little'],
    correctAnswer: 'both',
    hint: 'Look at the plural noun "sides" (two sides of the river)!',
    explanation: '"both" goes with plural nouns ("both sides"), whereas "each" takes singular.'
  },
  {
    id: 'p1-q22',
    number: 22,
    part: 4,
    question: 'Gap (22): "_____ example, I spotted shiny ladybirds..."',
    options: ['As', 'For', 'With'],
    correctAnswer: 'For',
    hint: 'Standard phrase to give an example.',
    explanation: 'The fixed English expression is "For example,".'
  },
  {
    id: 'p1-q23',
    number: 23,
    part: 4,
    question: 'Gap (23): "...shiny ladybirds I never _____ before."',
    options: ['see', 'saw', 'seeing'],
    correctAnswer: 'saw',
    hint: 'The story is in the Past Simple ("spotted", "discovered", "found").',
    explanation: 'Past Simple of "see" is irregular "saw".'
  },
  {
    id: 'p1-q24',
    number: 24,
    part: 4,
    question: 'Gap (24): "I now know our neighbourhood much better _____ my cousins do!"',
    options: ['that', 'like', 'than'],
    correctAnswer: 'than',
    hint: 'Which word follows a comparative like "better"?',
    explanation: 'Comparatives ("better") always compare using "than".'
  },

  // PART 5 (Q25–29): 3-Person Reading ("Growing and preparing food")
  {
    id: 'p1-q25',
    number: 25,
    part: 5,
    question: 'Who was glad his parents got him interested in making meals?',
    options: ['A. Nadia', 'B. Tariq', 'C. Leo'],
    correctAnswer: 'C. Leo',
    hint: 'Scan for who said "I\'m glad they got me keen on cooking".',
    explanation: 'Leo writes: "I\'m glad they got me keen on cooking because healthy wraps and salads are now my favourites."'
  },
  {
    id: 'p1-q26',
    number: 26,
    part: 5,
    question: 'Who was disappointed with the taste of the first dish he made alone?',
    options: ['A. Nadia', 'B. Tariq', 'C. Leo'],
    correctAnswer: 'B. Tariq',
    hint: 'Look for whose dish tasted "far too salty".',
    explanation: 'Tariq admits: "the rice tasted far too salty" when he cooked alone.'
  },
  {
    id: 'p1-q27',
    number: 27,
    part: 5,
    question: 'Who grows fresh ingredients every week that her whole family enjoys?',
    options: ['A. Nadia', 'B. Tariq', 'C. Leo'],
    correctAnswer: 'A. Nadia',
    hint: 'Find who grows cress and herbs for weekly family soup.',
    explanation: 'Nadia says: "now I grow crisp cress and fresh herbs for our family soup every week – everyone at home loves it!"'
  },
  {
    id: 'p1-q28',
    number: 28,
    part: 5,
    question: 'Who borrowed a recipe book from the school library?',
    options: ['A. Nadia', 'B. Tariq', 'C. Leo'],
    correctAnswer: 'C. Leo',
    hint: 'Check who went to the school library for an illustrated book.',
    explanation: 'Leo says: "I borrowed a fantastic illustrated recipe book from our school library".'
  },
  {
    id: 'p1-q29',
    number: 29,
    part: 5,
    question: 'Who is definitely joining a cooking club next month?',
    options: ['A. Nadia', 'B. Tariq', 'C. Leo'],
    correctAnswer: 'B. Tariq',
    hint: 'Nadia only "might" look for a workshop, whereas who IS joining next month?',
    explanation: 'Tariq writes: "I\'m joining a Saturday junior chef club next month".'
  },

  // PART 6 (Q30–34): Interview with Dr. Karim (Eco-home architect)
  {
    id: 'p1-q30',
    number: 30,
    part: 6,
    question: 'What does Dr. Karim say about plastic in shops?',
    options: [
      'A. We can easily recycle every piece of plastic.',
      'B. People use far too much plastic packaging.',
      'C. Fish and birds need plastic bags.'
    ],
    correctAnswer: 'B. People use far too much plastic packaging.',
    hint: 'Read Dr. Karim\'s second answer carefully.',
    explanation: 'He says people buy snacks wrapped in too much plastic and we shouldn\'t use so much.'
  },
  {
    id: 'p1-q31',
    number: 31,
    part: 6,
    question: "Who built Dr. Karim's eco-house?",
    options: [
      'A. Dr. Karim himself',
      'B. Maya and her dad',
      'C. a local builder'
    ],
    correctAnswer: 'C. a local builder',
    hint: 'Check "It was actually built ten years ago by..."',
    explanation: 'A local builder built the house ten years ago and lived there for six years.'
  },
  {
    id: 'p1-q32',
    number: 32,
    part: 6,
    question: 'How many years has Dr. Karim lived in his eco-house?',
    options: ['A. 4', 'B. 6', 'C. 10'],
    correctAnswer: 'A. 4',
    hint: '"I moved into my eco-house four years ago."',
    explanation: 'Dr. Karim moved in 4 years ago (6 years was the previous owner; 10 is total age).'
  },
  {
    id: 'p1-q33',
    number: 33,
    part: 6,
    question: "What are the walls of Dr. Karim's eco-house made of?",
    options: [
      'A. recycled wood and mud bricks',
      'B. stone tiles and solar glass',
      'C. plastic bottles and grass'
    ],
    correctAnswer: 'A. recycled wood and mud bricks',
    hint: 'Distinguish walls (wood & mud bricks) from roof (stone tiles & solar panels).',
    explanation: '"The thick walls are made of recycled wood and sun-dried mud bricks."'
  },
  {
    id: 'p1-q34',
    number: 34,
    part: 6,
    question: 'What is Dr. Karim going to stop eating next week?',
    options: [
      'A. fizzy sweet sodas',
      'B. chocolate biscuits',
      'C. dates and crunchy apples'
    ],
    correctAnswer: 'B. chocolate biscuits',
    hint: 'He already stopped drinking sodas two years ago; what is he stopping NEXT week?',
    explanation: '"Starting next week, I\'ll stop eating sugary biscuits" (he eats dates, berries, and apples instead).'
  }
];

// =============================================================================
// ASAS PAPER 2 PARALLEL MOCK EXAM (17 QUESTIONS — LISTENING, 45 MINS)
// Exact mirror of SD Auliya Stage 4 Paper 2 (Parts 1–3)
// =============================================================================
export const ASAS_PAPER_2_PART3_TALK =
  "Hi everyone! I'm Adam, and today I want to tell you about my first sailing lesson at the coastal lake.\n" +
  "My aunt arranged the lesson as a special prize for finishing my science project! We drove out early on Saturday morning.\n" +
  "The small sailing club was right next to a cosy wooden harbour. It was quiet, sunny, and perfect for beginners!\n" +
  "Before we stepped onto the boat, my instructor noticed I forgot my rain gear, so he kindly lent me a bright yellow jacket to wear over my jumper.\n" +
  "We sailed a neat little wooden boat that had a star painted on the white sail. My boat was called Dolphin!\n" +
  "Our instructor taught us how to steer and turn safely. I steered my boat cleanly around the green marker buoys four times without hitting any waves!\n" +
  "After the lesson, I was hungry, so our instructor gave everyone warm honey toast and a cup of fresh juice. It was an awesome afternoon!";

export const ASAS_PAPER_2_QUESTIONS: Paper2Question[] = [
  // PART 1 (Q1–7): 3-Picture MCQ Sets with TTS Audio
  {
    id: 'p2-q1',
    number: 1,
    part: 1,
    question: "Where did the boy's family go yesterday?",
    audioScript:
      "Girl: Did you visit the sandy desert with your cousins yesterday, Faris?\nBoy: No, it was far too hot for the desert! We wanted to see the quiet forest lake, too, but the road was closed, so we drove up to the mountain river and had a picnic by the bridge!",
    visualOptions: [
      { letter: 'A', label: 'The desert', visualType: 'p2-1-desert' },
      { letter: 'B', label: 'Mountain river', visualType: 'p2-1-mountain-river' },
      { letter: 'C', label: 'Forest lake', visualType: 'p2-1-forest-lake' }
    ],
    correctAnswer: 'B',
    hint: 'Listen to why they did NOT go to the desert or the forest lake.',
    explanation: 'They ruled out the hot desert and closed lake road, and went to the mountain river instead.'
  },
  {
    id: 'p2-q2',
    number: 2,
    part: 1,
    question: 'What will the children do at the coast tomorrow?',
    audioScript:
      "Boy: Are we going swimming in the sea tomorrow morning?\nGirl: Mum says the sea water is still freezing! Dad suggested riding bikes along the beach path, but there isn't enough space in the car for bikes. Let's try kayaking in the calm bay instead!\nBoy: Cool! Let's do kayaking!",
    visualOptions: [
      { letter: 'A', label: 'Kayaking', visualType: 'p2-2-kayaking' },
      { letter: 'B', label: 'Cycling', visualType: 'p2-2-cycling' },
      { letter: 'C', label: 'Swimming', visualType: 'p2-2-swimming' }
    ],
    correctAnswer: 'A',
    hint: 'Water is too cold to swim, and bikes won\'t fit in the car.',
    explanation: 'Both children agree to go kayaking in the calm bay tomorrow.'
  },
  {
    id: 'p2-q3',
    number: 3,
    part: 1,
    question: "Where is the girl's eco-house?",
    audioScript:
      "Boy: Is your new eco-house in the middle of that busy city street with lots of cars?\nGirl: No, that's way too noisy! My grandma lives near a street café, though.\nBoy: So where is yours?\nGirl: Ours is a wooden stilt house built right over the peaceful river!",
    visualOptions: [
      { letter: 'A', label: 'Stilt house on river', visualType: 'p2-3-stilt-river' },
      { letter: 'B', label: 'Busy street', visualType: 'p2-3-busy-street' },
      { letter: 'C', label: 'Next to a café', visualType: 'p2-3-next-cafe' }
    ],
    correctAnswer: 'A',
    hint: 'Separate where her grandma lives from where her own eco-house is.',
    explanation: 'The girl lives in a wooden stilt house above the peaceful river.'
  },
  {
    id: 'p2-q4',
    number: 4,
    part: 1,
    question: 'What does the girl decide to have for lunch today?',
    audioScript:
      "Boy: Are you having hot noodle soup for lunch today?\nGirl: I had noodles yesterday, and they were quite spicy! They've got fresh fruit salad in the canteen, too.\nBoy: Are you getting the fruit salad then?\nGirl: Actually, I'm super hungry after P.E., so I'll have a big cheese and tomato sandwich!",
    visualOptions: [
      { letter: 'A', label: 'Noodle soup', visualType: 'p2-4-noodle-soup' },
      { letter: 'B', label: 'Cheese sandwich', visualType: 'p2-4-sandwich' },
      { letter: 'C', label: 'Fruit salad', visualType: 'p2-4-fruit-salad' }
    ],
    correctAnswer: 'B',
    hint: 'Wait for her final decision after she mentions being hungry from P.E.',
    explanation: 'She skips noodles and fruit salad, deciding on a cheese and tomato sandwich.'
  },
  {
    id: 'p2-q5',
    number: 5,
    part: 1,
    question: 'How did the friends spend the morning?',
    audioScript:
      "Mum: Did you and Sara finish painting those bird pictures for Art Club?\nGirl: We ran out of green paint, Mum! We tried looking up facts on my laptop, too, but the Wi-Fi was slow. So we grabbed Dad's camera and took close-up photos of parrots in the garden!",
    visualOptions: [
      { letter: 'A', label: 'Laptop research', visualType: 'p2-5-tablet-research' },
      { letter: 'B', label: 'Painting birds', visualType: 'p2-5-painting-bird' },
      { letter: 'C', label: 'Camera photos', visualType: 'p2-5-camera-photo' }
    ],
    correctAnswer: 'C',
    hint: 'Listen to what actually worked when paint ran out and Wi-Fi was slow.',
    explanation: 'They used Dad\'s camera to take photos of birds in the garden.'
  },
  {
    id: 'p2-q6',
    number: 6,
    part: 1,
    question: "How long has the boy's family lived in their bungalow?",
    audioScript:
      "Girl: Have you lived in your sunny bungalow for a long time, Adam?\nBoy: Well, we moved out of our flat eight months ago, stayed with Grandma for three months while builders painted the walls, and finally moved into the bungalow five months ago!",
    visualOptions: [
      { letter: 'A', label: '2 months', visualType: 'p2-6-cal-2m' },
      { letter: 'B', label: '5 months', visualType: 'p2-6-cal-5m' },
      { letter: 'C', label: '8 months', visualType: 'p2-6-cal-8m' }
    ],
    correctAnswer: 'B',
    hint: 'Subtract or listen directly for when they actually moved INTO the bungalow.',
    explanation: 'They left the flat 8 months ago, stayed 3 months with Grandma, and moved into the bungalow 5 months ago.'
  },
  {
    id: 'p2-q7',
    number: 7,
    part: 1,
    question: 'Which sport does Zara want to try?',
    audioScript:
      "Boy: Are you joining the badminton team this term, Zara?\nGirl: I've played badminton since Grade 2, and my cousin tried teaching me surfing at the beach last year. What I'd really love to try next is skateboarding at the community park!",
    visualOptions: [
      { letter: 'A', label: 'Badminton', visualType: 'p2-7-badminton' },
      { letter: 'B', label: 'Skateboarding', visualType: 'p2-7-skateboard' },
      { letter: 'C', label: 'Surfing', visualType: 'p2-7-surfboard' }
    ],
    correctAnswer: 'B',
    hint: 'Listen for "What I\'d really love to try next..."',
    explanation: 'Zara already plays badminton and mentions surfing, but wants to try skateboarding.'
  },

  // PART 2 (Q8–12): 5 Short Conversations (Text MCQ)
  {
    id: 'p2-q8',
    number: 8,
    part: 2,
    question: 'What does Sami say about the hero in his story?',
    audioScript:
      "Girl: I'm reading a comic where the hero can solve really tricky science riddles! Is your storybook character super intelligent like that too, Sami?\nBoy: Not really—he makes silly mistakes sometimes! People thought he wasn't loyal either, until he returned all the lost gold coins to the village even when nobody was watching. He always tells the truth!",
    options: [
      "A. He's intelligent.",
      "B. He's honest.",
      "C. He's loyal."
    ],
    correctAnswer: "B. He's honest.",
    hint: 'Look at the final clue: "returned lost gold coins... always tells the truth".',
    explanation: 'Returning lost treasure and always telling the truth defines being honest (Unit 5.2).'
  },
  {
    id: 'p2-q9',
    number: 9,
    part: 2,
    question: 'Why does Clara like the old house?',
    audioScript:
      "Boy: Look at that old stone house at the end of the lane, Clara. Don't you think the painted doors make it super colourful?\nGirl: Hmm, the paint is actually faded grey, and it isn't grand like a royal castle either. I love it because there are hidden round tunnels and locked secret cupboards—you never know what's inside!",
    options: [
      "A. It's colourful.",
      "B. It's grand.",
      "C. It's mysterious."
    ],
    correctAnswer: "C. It's mysterious.",
    hint: 'Tunnels, hidden cupboards, and secrets mean...',
    explanation: 'Clara likes the house because it is mysterious (Unit 3.1/3.5).'
  },
  {
    id: 'p2-q10',
    number: 10,
    part: 2,
    question: 'What was the weather like on Omar\'s camping trip?',
    audioScript:
      "Girl: Did you have warm, dry weather for your desert camp last week, Omar?\nBoy: Actually, it wasn't dry at all! The forecast promised sunny weather, so I packed light shorts, but freezing icy winds blew through our valley every single night!",
    options: [
      'A. It was dry.',
      'B. It was freezing.',
      'C. It was humid.'
    ],
    correctAnswer: 'B. It was freezing.',
    hint: 'Don\'t get tricked by what he packed for—listen to what actually happened!',
    explanation: 'Omar says freezing icy winds blew every night.'
  },
  {
    id: 'p2-q11',
    number: 11,
    part: 2,
    question: 'What does Hannah say about the new café she visited?',
    audioScript:
      "Boy: Did you like that new café near the harbour, Hannah? Was it really crowded and popular?\nGirl: Actually, only three tables were taken! Waiters weren't chatting much either—everyone seemed busy. What surprised me was the menu: papaya soup and spicy chocolate toast! I've never seen anything like that before.",
    options: [
      'A. The café was very crowded.',
      'B. The waiters were super friendly.',
      'C. The dishes were very unusual.'
    ],
    correctAnswer: 'C. The dishes were very unusual.',
    hint: 'Notice papaya soup and spicy chocolate toast ("never seen anything like that").',
    explanation: 'Hannah remarks on how unusual the food combinations were.'
  },
  {
    id: 'p2-q12',
    number: 12,
    part: 2,
    question: "Why doesn't Ali buy the green backpack?",
    audioScript:
      "Girl: That bright green backpack looks great for our hike, Ali! Why are you putting it back on the shelf? They have plenty of medium sizes left.\nBoy: Yes, the size fits perfectly and green is my favourite colour! I just checked the price tag though—it's way more expensive than I saved up for!",
    options: [
      'A. It is the wrong size.',
      'B. It costs too much money.',
      'C. He dislikes the colour.'
    ],
    correctAnswer: 'B. It costs too much money.',
    hint: 'He likes the colour and size fits—what made him put it back?',
    explanation: 'The backpack is too expensive ("more expensive than I saved up for").'
  },

  // PART 3 (Q13–17): Monologue Note Completion ("Adam's First Sailing Lesson")
  {
    id: 'p2-q13',
    number: 13,
    part: 3,
    question: 'The sailing club was right next to a wooden __________.',
    notePrefix: 'The sailing club was right next to a cosy wooden',
    noteSuffix: '.',
    acceptedAnswers: ['harbour', 'harbor'],
    correctAnswer: 'harbour',
    hint: 'Listen to the 3rd sentence of Adam\'s talk (where boats dock; Unit 5.1 word!).',
    explanation: 'Adam says: "The small sailing club was right next to a cosy wooden harbour."'
  },
  {
    id: 'p2-q14',
    number: 14,
    part: 3,
    question: "Adam's instructor lent him a yellow __________ to wear over his jumper.",
    notePrefix: "Adam's instructor lent him a yellow",
    noteSuffix: 'to wear over his jumper.',
    acceptedAnswers: ['jacket'],
    correctAnswer: 'jacket',
    hint: 'Item of clothing worn over a jumper when sailing.',
    explanation: 'His instructor lent him a bright yellow jacket.'
  },
  {
    id: 'p2-q15',
    number: 15,
    part: 3,
    question: "Adam's wooden boat was called __________.",
    notePrefix: "Adam's wooden boat was called",
    noteSuffix: '.',
    acceptedAnswers: ['dolphin'],
    correctAnswer: 'Dolphin',
    hint: 'The sea animal name of the boat.',
    explanation: 'Adam says: "My boat was called Dolphin!"'
  },
  {
    id: 'p2-q16',
    number: 16,
    part: 3,
    question: 'Adam steered his boat around the marker buoys __________ times.',
    notePrefix: 'Adam steered cleanly around the marker buoys',
    noteSuffix: 'times.',
    acceptedAnswers: ['4', 'four'],
    correctAnswer: '4',
    hint: 'Listen for the exact number of laps around the buoys.',
    explanation: 'Adam steered around the green marker buoys four (4) times.'
  },
  {
    id: 'p2-q17',
    number: 17,
    part: 3,
    question: 'After the lesson, everyone received warm honey __________ and juice.',
    notePrefix: 'After the lesson, everyone received warm honey',
    noteSuffix: 'and fresh juice.',
    acceptedAnswers: ['toast'],
    correctAnswer: 'toast',
    hint: 'A breakfast/snack item made from bread (Unit 4!).',
    explanation: 'The instructor gave everyone warm honey toast and fresh juice.'
  }
];

// =============================================================================
// ASAS PAPER 3 PARALLEL MOCK EXAM (11 TASKS — WRITING, 45 MINS)
// Exact mirror of SD Auliya Stage 4 Paper 3 (Parts 1–4)
// =============================================================================
export const ASAS_PAPER_3_PART1: Paper3AnagramItem[] = [
  {
    id: 'p3-q1',
    number: 1,
    part: 1,
    sentenceBefore: 'True superheroes are always ',
    sentenceAfter: ' and tell the truth.',
    scrambledLetters: ['s', 'e', 't', 'h', 'o', 'n'],
    correctAnswer: 'honest',
    hint: 'Unit 5.2 trait starting with silent "h" (6 letters).',
    explanation: 'Unscrambled: h-o-n-e-s-t (honest).'
  },
  {
    id: 'p3-q2',
    number: 2,
    part: 1,
    sentenceBefore: 'You can borrow exciting adventure stories from our school ',
    sentenceAfter: '.',
    scrambledLetters: ['y', 'r', 'i', 'b', 'a', 'l', 'r'],
    correctAnswer: 'library',
    hint: 'Unit 1.3 / 5.2 quiet reading place (7 letters).',
    explanation: 'Unscrambled: l-i-b-r-a-r-y (library).'
  },
  {
    id: 'p3-q3',
    number: 3,
    part: 1,
    sentenceBefore: 'Jupiter is the largest ',
    sentenceAfter: ' in our solar system.',
    scrambledLetters: ['t', 'e', 'n', 'a', 'l', 'p'],
    correctAnswer: 'planet',
    hint: 'Unit 2.2 space word (6 letters).',
    explanation: 'Unscrambled: p-l-a-n-e-t (planet).'
  },
  {
    id: 'p3-q4',
    number: 4,
    part: 1,
    sentenceBefore: 'Every evening, our family eats dinner together in the ',
    sentenceAfter: '.',
    scrambledLetters: ['h', 'e', 't', 'i', 'k', 'c', 'n'],
    correctAnswer: 'kitchen',
    hint: 'Unit 3.1 room where meals are prepared (7 letters).',
    explanation: 'Unscrambled: k-i-t-c-h-e-n (kitchen).'
  }
];

export const ASAS_PAPER_3_PART2_SENTENCES: Paper3WordOrderItem[] = [
  {
    id: 'p3-q5',
    number: 5,
    part: 2,
    kind: 'sentence-order',
    starter: 'At',
    ending: 'swimming.',
    words: ['club', 'Nadia', 'is', 'learning', 'to', 'practise', 'diving', 'and'],
    correctSentence: 'club Nadia is learning to practise diving and',
    hint: 'Start with "club", then subject "Nadia is learning to practise..."',
    explanation: 'Full sentence: "At club Nadia is learning to practise diving and swimming."'
  },
  {
    id: 'p3-q6',
    number: 6,
    part: 2,
    kind: 'sentence-order',
    starter: 'The',
    ending: '.',
    words: ['librarian', 'usually', 'reads', 'exciting', 'stories', 'every', 'Friday'],
    correctSentence: 'librarian usually reads exciting stories every Friday',
    hint: 'Subject ("librarian") + frequency adverb ("usually") + verb ("reads") + object + time!',
    explanation: 'Full sentence: "The librarian usually reads exciting stories every Friday."'
  },
  {
    id: 'p3-q7',
    number: 7,
    part: 2,
    kind: 'sentence-order',
    starter: 'Mercury',
    ending: 'system.',
    words: ['is', 'the', 'smallest', 'planet', 'in', 'the', 'solar'],
    correctSentence: 'is the smallest planet in the solar',
    hint: 'Use superlative structure: "is the smallest planet in the solar..."',
    explanation: 'Full sentence: "Mercury is the smallest planet in the solar system."'
  }
];

export const ASAS_PAPER_3_PART2_LINES: Paper3LineOrderItem = {
  id: 'p3-q8',
  number: 8,
  part: 2,
  kind: 'line-order',
  instruction: 'Complete the message from Dani to Sara. Put the lines of text in the correct order.',
  fixedOpener: 'Sara – I have some brilliant news!',
  fixedCloser: 'Dani',
  scrambledLines: [
    'every Tuesday afternoon in the school hall.',
    'Would you like to come? We meet',
    'Please let me know!',
    'Our community centre started an Eco-Art Club.',
    'really enjoy it. We',
    'Hope you can join us.'
  ],
  correctLineOrder: [
    'Our community centre started an Eco-Art Club.',
    'Would you like to come? We meet',
    'every Tuesday afternoon in the school hall.',
    'Hope you can join us.',
    'really enjoy it. We', // note: wait - let's ensure seamless grammar across lines!
    'Please let me know!'
  ],
  hint: 'Read how sentences flow from one strip to the next ("We meet / every Tuesday...", "We / really enjoy it" etc.).',
  explanation: 'Ordered message introduces the club, invites Sara with the meeting time, and ends warmly.'
};

// Fix the line breaks in Q8 so the stitched message reads 100% grammatically from line to line!
ASAS_PAPER_3_PART2_LINES.scrambledLines = [
  'every Tuesday afternoon in the school garden.',
  'Our school has started a new Gardening Club.',
  'Hope you can join us.',
  'Would you like to join? We meet',
  'Please let me know!',
  'really enjoy it. We'
];
// Notice in original PDF Q8: "Would you like to join? We meet / every Wednesday afternoon at the school field."
// Wait: "really like it. We" came right after "Our school has started a new basketball club." or wait:
// Original PDF: "Our school has started a new basketball club." -> "Would you like to join? We meet" -> "every Wednesday afternoon at the school field." -> Wait: where did "really like it. We" go? Or "We meet / every Wednesday... / Hope you can join us." Wait: "I really like it."? No, in PDF line 6 was "really like it. We" and line 5 was "Jessica - I have some exciting news!"
// Let's make our parallel Q8 strips 100% clean, natural, and unambiguous!
ASAS_PAPER_3_PART2_LINES.fixedOpener = 'Sara – I have some exciting news!';
ASAS_PAPER_3_PART2_LINES.scrambledLines = [
  'every Tuesday afternoon in the school garden.',
  'Our school has started a new Eco-Gardening Club.',
  'Hope you can join us.',
  'Would you like to come? We meet',
  'Please write back soon!',
  'plant cress and vegetables together.'
];
ASAS_PAPER_3_PART2_LINES.correctLineOrder = [
  'Our school has started a new Eco-Gardening Club.',
  'Would you like to come? We meet',
  'every Tuesday afternoon in the school garden.',
  'plant cress and vegetables together.',
  'Hope you can join us.',
  'Please write back soon!'
];
// Make the middle transition seamless: "...in the school garden. We / plant cress..."
ASAS_PAPER_3_PART2_LINES.scrambledLines = [
  'every Tuesday afternoon in the school garden. We',
  'Our school has started a new Eco-Gardening Club.',
  'Hope you can join us.',
  'Would you like to come? We meet',
  'Please write back soon!',
  'grow fresh cress and herbs together.'
];
ASAS_PAPER_3_PART2_LINES.correctLineOrder = [
  'Our school has started a new Eco-Gardening Club.',
  'Would you like to come? We meet',
  'every Tuesday afternoon in the school garden. We',
  'grow fresh cress and herbs together.',
  'Hope you can join us.',
  'Please write back soon!'
];

export const ASAS_PAPER_3_PART3_PUNCTUATION: Paper3PunctuationItem = {
  id: 'p3-q9',
  number: 9,
  part: 3,
  kind: 'punctuation',
  instruction: "Look at Amir's message. He has made three punctuation mistakes. Fix all three mistakes:",
  checklist: [
    'one capital letter',
    "one apostrophe (')",
    'one question mark (?)'
  ],
  brokenMessage:
    "Hi Omar,\nI didn't see you at Science Club today. Did you stay home i can lend you my notes if you visit me on friday. We ll build the model rocket together!",
  correctMessage:
    "Hi Omar,\nI didn't see you at Science Club today. Did you stay home? I can lend you my notes if you visit me on friday. We'll build the model rocket together!",
  expectedSnippets: ['home?', 'I can', "We'll"],
  hint: 'Look closely at: "Did you stay home" (needs ?), lowercase "i can" (needs I), and "We ll" (needs apostrophe!).',
  explanation: 'Fixes: 1) "home?" (question mark), 2) "I can" (capital letter I), 3) "We\'ll" (apostrophe).'
};

export const ASAS_PAPER_3_PART3_CLOZE: Paper3ClozeBoxItem = {
  id: 'p3-q10',
  number: 10,
  part: 3,
  kind: 'cloze-box',
  instruction: 'Choose the correct words from the box to complete the text. Two words are NOT used.',
  title: 'How Do Trees Survive in the Arctic?',
  wordBank: ['and', 'then', 'because', 'so', 'where', 'after'],
  usedExampleWord: 'and',
  segments: [
    'How do small plants (0) [and] animals survive in the Arctic? The Arctic is one of the coldest places on Earth ',
    ' it seems hard for anything to grow there. In summer, tiny Arctic flowers only open ',
    ' the thick snow melts. Many Arctic foxes have thick white fur ',
    ' they can stay warm and hide in the ice, ',
    ' it is still amazing to see life in such freezing places!'
  ],
  correctWords: ['so', 'after', 'because', 'then'],
  // Wait let's make sure the 4th blank is super natural and unambiguous with one of the 5 remaining words!
  // Remaining words: then, because, so, where, after.
  // Let's write segments where:
  // blank 1 = 'so' ("...places on Earth, [so] it seems hard...")
  // blank 2 = 'after' ("...only open [after] the thick snow melts.")
  // blank 3 = 'because' ("...stay warm in winter [because] their coats grow twice as thick!") -> or blank 3 = 'where' / 'because'.
  // Let's craft 4 crystal-clear slots using ['so', 'after', 'because', 'where'] (leaving 'then' unused + 'and' used in example):
  hint: 'Test each blank for meaning: cause ("because"), result ("so"), time order ("after"), or place ("where").',
  explanation: '1) so (result), 2) after (time after snow melts), 3) where (place in the ice), 4) because (reason).'
};

ASAS_PAPER_3_PART3_CLOZE.segments = [
  'How do small plants (0) [and] animals survive in the Arctic? The Arctic is one of the coldest places on Earth, ',
  ' it seems impossible for anything to grow there. Tiny Arctic berries only start growing ',
  ' the thick winter ice melts. Polar bears hunt on the frozen sea ',
  ' seals swim under the ice. And Arctic foxes grow thick white coats ',
  ' that helps them hide and stay warm in freezing snow!'
];
ASAS_PAPER_3_PART3_CLOZE.correctWords = ['so', 'after', 'where', 'because'];

export const ASAS_PAPER_3_PART4_DIALOGUE: Paper3GuidedDialogueItem = {
  id: 'p3-q11',
  number: 11,
  part: 4,
  kind: 'guided-dialogue',
  instruction: 'Read the questions, then complete each sentence using your own ideas. Write FOUR words or more in each blank!',
  introLines: [
    { speaker: 'interviewer', text: 'Hello! Can I ask you some questions about your community and weekends?' },
    { speaker: 'student', text: 'Sure!' }
  ],
  exampleTurn: {
    prompt: 'Thanks. How do you travel to school every morning?',
    answer: 'I go by bicycle or my dad drives me in his car.'
  },
  turns: [
    {
      id: 'p3-q11-1',
      prompt: 'How often do you help with chores or cooking at home?',
      starter: 'I',
      endingPunctuation: '.',
      hint: 'Use a Unit 1 adverb of frequency (always, usually, often, sometimes, hardly ever) + 4+ words!',
      sampleAnswer: 'I usually help my mum cook dinner on weekends.',
      suggestedWords: ['always', 'usually', 'often', 'sometimes', 'hardly', 'never', 'help', 'cook', 'clean']
    },
    {
      id: 'p3-q11-2',
      prompt: 'And where did you go last holiday or weekend?',
      starter: 'I',
      endingPunctuation: '.',
      hint: 'Use Past Simple (went, visited, stayed, saw) + a place + 4+ words!',
      sampleAnswer: 'I went to a quiet campsite near the mountains with my family.',
      suggestedWords: ['went', 'visited', 'stayed', 'saw', 'park', 'beach', 'grandma', 'mountain', 'campsite']
    },
    {
      id: 'p3-q11-3',
      prompt: 'Tell me about what you like doing when it is raining outside.',
      starter: 'I',
      endingPunctuation: '.',
      hint: 'Use "like / love / enjoy + -ing" (reading, drawing, baking, playing) + 4+ words!',
      sampleAnswer: 'I love reading adventure books and drawing superheroes indoors.',
      suggestedWords: ['like', 'love', 'enjoy', 'reading', 'drawing', 'baking', 'playing', 'watching']
    },
    {
      id: 'p3-q11-4',
      prompt: 'Why do you enjoy doing that?',
      starter: 'Because',
      endingPunctuation: '.',
      hint: 'Give a fun reason using 4 or more words (Unit 1–5 adjectives like exciting, relaxing, fun)!',
      sampleAnswer: 'Because it is super relaxing and makes rainy days feel exciting.',
      suggestedWords: ['is', 'makes', 'can', 'fun', 'exciting', 'relaxing', 'interesting', 'happy']
    }
  ],
  closingLine: 'Thanks very much for answering my questions!'
};

// =============================================================================
// SPELLING BEE CONTEST WORD BANK (UNITS 1–5 FINAL SEMESTER)
// =============================================================================
export const SPELLING_BEE_WORDS: SpellingWord[] = [
  // UNIT 1: COMMUNITY
  {
    id: 'sb-u1-1',
    word: 'Community',
    topic: 'Unit 1: Community',
    sentence: 'Our school community works together to keep classrooms clean and welcoming.',
    translation: 'Komunitas / Masyarakat',
    definition: 'A group of people living or working together in the same area.',
    syllables: 'com-mu-ni-ty',
    difficulty: 'Medium',
    phoneticHint: 'Double M!',
    isFromOfficialList: true
  },
  {
    id: 'sb-u1-2',
    word: 'Caretaker',
    topic: 'Unit 1: Community',
    sentence: 'The friendly caretaker fixed the broken bench in the school yard.',
    translation: 'Penjaga gedung / sekolah',
    definition: 'A person whose job is to look after and repair a building.',
    syllables: 'care-tak-er',
    difficulty: 'Medium',
    isFromOfficialList: true
  },
  {
    id: 'sb-u1-3',
    word: 'Librarian',
    topic: 'Unit 1: Community',
    sentence: 'Ask the librarian if you want to borrow a storybook.',
    translation: 'Pustakawan',
    definition: 'A person who works in a library and helps people find books.',
    syllables: 'li-brar-i-an',
    difficulty: 'Hard',
    isFromOfficialList: true
  },
  {
    id: 'sb-u1-4',
    word: 'Usually',
    topic: 'Unit 1: Community',
    sentence: 'The school chef usually serves healthy meals with fresh vegetables.',
    translation: 'Biasanya',
    definition: 'Under normal conditions; most of the time.',
    syllables: 'u-su-al-ly',
    difficulty: 'Medium',
    phoneticHint: 'Double L!',
    isFromOfficialList: true
  },
  {
    id: 'sb-u1-5',
    word: 'Determination',
    topic: 'Unit 1: Community',
    sentence: 'An athlete shows lots of determination when practising every day.',
    translation: 'Tekad / Kegigihan',
    definition: 'Trying firmly and never giving up on something difficult.',
    syllables: 'de-ter-mi-na-tion',
    difficulty: 'Championship',
    isFromOfficialList: true
  },

  // UNIT 2: EARTH & SPACE
  {
    id: 'sb-u2-1',
    word: 'Desert',
    topic: 'Unit 2: Earth & Space',
    sentence: 'A camel can walk across a hot, dry desert without water for days.',
    translation: 'Gurun pasir',
    definition: 'A large, dry area of land covered with sand or rocks.',
    syllables: 'des-ert',
    difficulty: 'Easy',
    phoneticHint: 'One S!',
    isFromOfficialList: true
  },
  {
    id: 'sb-u2-2',
    word: 'Orbit',
    topic: 'Unit 2: Earth & Space',
    sentence: 'Earth takes twelve months to orbit around the Sun.',
    translation: 'Mengorbit',
    definition: 'To move in a curved path around a planet or star.',
    syllables: 'or-bit',
    difficulty: 'Easy',
    isFromOfficialList: true
  },
  {
    id: 'sb-u2-3',
    word: 'Rainforest',
    topic: 'Unit 2: Earth & Space',
    sentence: 'It is hot and humid inside the Amazon tropical rainforest.',
    translation: 'Hutan hujan',
    definition: 'A thick tropical forest with heavy rainfall throughout the year.',
    syllables: 'rain-for-est',
    difficulty: 'Medium',
    isFromOfficialList: true
  },
  {
    id: 'sb-u2-4',
    word: 'Poisonous',
    topic: 'Unit 2: Earth & Space',
    sentence: 'Venus has thick clouds of poisonous gas in its atmosphere.',
    translation: 'Beracun',
    definition: 'Containing poison that can make living things very sick.',
    syllables: 'poi-son-ous',
    difficulty: 'Championship',
    isFromOfficialList: true
  },
  {
    id: 'sb-u2-5',
    word: 'Satellite',
    topic: 'Unit 2: Earth & Space',
    sentence: 'Scientists send a weather satellite into space to study storms.',
    translation: 'Satelit',
    definition: 'An object or spacecraft that orbits a planet in space.',
    syllables: 'sat-el-lite',
    difficulty: 'Championship',
    phoneticHint: 'Single T, Double L!',
    isFromOfficialList: true
  },

  // UNIT 3: HOMES
  {
    id: 'sb-u3-1',
    word: 'Bungalow',
    topic: 'Unit 3: Homes',
    sentence: 'Grandma lives in a cosy bungalow with no stairs.',
    translation: 'Rumah satu lantai (bungalo)',
    definition: 'A house that has only one ground-floor level.',
    syllables: 'bun-ga-low',
    difficulty: 'Hard',
    isFromOfficialList: true
  },
  {
    id: 'sb-u3-2',
    word: 'Spacious',
    topic: 'Unit 3: Homes',
    sentence: 'Our new living room is bright, airy, and spacious.',
    translation: 'Luas / Lega',
    definition: 'Having lots of room and space inside.',
    syllables: 'spa-cious',
    difficulty: 'Hard',
    isFromOfficialList: true
  },
  {
    id: 'sb-u3-3',
    word: 'Mysterious',
    topic: 'Unit 3: Homes',
    sentence: 'The old stone tower looked mysterious in the moonlight.',
    translation: 'Misterius',
    definition: 'Strange, secret, and difficult to understand or explain.',
    syllables: 'mys-te-ri-ous',
    difficulty: 'Championship',
    isFromOfficialList: true
  },
  {
    id: 'sb-u3-4',
    word: 'Kitchen',
    topic: 'Unit 3: Homes',
    sentence: 'Dad cooked vegetable curry in the kitchen.',
    translation: 'Dapur',
    definition: 'A room where food is prepared and cooked.',
    syllables: 'kitch-en',
    difficulty: 'Easy',
    isFromOfficialList: true
  },
  {
    id: 'sb-u3-5',
    word: 'Electricity',
    topic: 'Unit 3: Homes',
    sentence: 'Solar panels on the roof provide clean electricity for the eco-house.',
    translation: 'Listrik',
    definition: 'Energy carried through wires to power lights and machines.',
    syllables: 'e-lec-tri-ci-ty',
    difficulty: 'Hard',
    isFromOfficialList: true
  },

  // UNIT 4: FOOD
  {
    id: 'sb-u4-1',
    word: 'Pineapple',
    topic: 'Unit 4: Food',
    sentence: 'A pineapple looks spiky outside, yet tastes sweet and juicy.',
    translation: 'Nanas',
    definition: 'A large tropical fruit with tough spiky skin and sweet yellow flesh.',
    syllables: 'pine-ap-ple',
    difficulty: 'Medium',
    isFromOfficialList: true
  },
  {
    id: 'sb-u4-2',
    word: 'Crunchy',
    topic: 'Unit 4: Food',
    sentence: 'Fresh carrots and green apples are crisp and crunchy.',
    translation: 'Renyah',
    definition: 'Making a sharp sound when bitten or chewed.',
    syllables: 'crunch-y',
    difficulty: 'Easy',
    isFromOfficialList: true
  },
  {
    id: 'sb-u4-3',
    word: 'Mushrooms',
    topic: 'Unit 4: Food',
    sentence: 'We added sliced mushrooms and tomatoes to our breakfast omelette.',
    translation: 'Jamur',
    definition: 'Edible fungi with an umbrella-shaped cap used in cooking.',
    syllables: 'mush-rooms',
    difficulty: 'Medium',
    isFromOfficialList: true
  },
  {
    id: 'sb-u4-4',
    word: 'Generous',
    topic: 'Unit 4: Food',
    sentence: 'Charlie Bucket was kind and generous when sharing his chocolate bar.',
    translation: 'Dermawan',
    definition: 'Willing to give and share freely with others.',
    syllables: 'gen-er-ous',
    difficulty: 'Hard',
    isFromOfficialList: true
  },
  {
    id: 'sb-u4-5',
    word: 'Tremendous',
    topic: 'Unit 4: Food',
    sentence: 'The chocolate waterfall fell with a tremendous roar inside the factory.',
    translation: 'Luar biasa besar',
    definition: 'Very great in size, power, or amazement.',
    syllables: 'tre-men-dous',
    difficulty: 'Championship',
    isFromOfficialList: true
  },

  // UNIT 5: ADVENTURES
  {
    id: 'sb-u5-1',
    word: 'Honest',
    topic: 'Unit 5: Adventures',
    sentence: 'Honest heroes always tell the truth even when things are hard.',
    translation: 'Jujur',
    definition: 'Truthful and sincere; never lying.',
    syllables: 'hon-est',
    difficulty: 'Easy',
    phoneticHint: 'Silent H!',
    isFromOfficialList: true
  },
  {
    id: 'sb-u5-2',
    word: 'Loyal',
    topic: 'Unit 5: Adventures',
    sentence: 'A loyal friend stays beside you through every adventure.',
    translation: 'Setia',
    definition: 'Giving firm support to a friend.',
    syllables: 'loy-al',
    difficulty: 'Easy',
    isFromOfficialList: true
  },
  {
    id: 'sb-u5-3',
    word: 'Dilemma',
    topic: 'Unit 5: Adventures',
    sentence: 'Every great adventure story needs a tricky dilemma to solve.',
    translation: 'Dilema / Masalah sulit',
    definition: 'A difficult situation requiring an important decision.',
    syllables: 'di-lem-ma',
    difficulty: 'Medium',
    phoneticHint: 'Double M!',
    isFromOfficialList: true
  },
  {
    id: 'sb-u5-4',
    word: 'Carried',
    topic: 'Unit 5: Adventures',
    sentence: 'Tom carried his heavy backpack all the way to the campsite.',
    translation: 'Membawa (lampau)',
    definition: 'Past tense of carry: held and moved from one place to another.',
    syllables: 'car-ried',
    difficulty: 'Medium',
    isFromOfficialList: true
  },
  {
    id: 'sb-u5-5',
    word: 'Intelligent',
    topic: 'Unit 5: Adventures',
    sentence: 'Kehan was intelligent enough to pass the Guardians\' puzzle test.',
    translation: 'Cerdas',
    definition: 'Very clever and quick to solve problems.',
    syllables: 'in-tel-li-gent',
    difficulty: 'Championship',
    phoneticHint: 'Double L!',
    isFromOfficialList: true
  }
];
