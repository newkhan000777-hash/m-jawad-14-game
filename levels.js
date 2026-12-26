// M Jawad 14 — Class 6 Islamabad (NBF/SNC) Complete Curriculum Bank
// Naya level add karna bohat aasan hai: kisi subject ke levels array mein naya object add karein!

window.GAME_DATA = {
  trophies: [
    { id: 'first_win', icon: '🌟', name: 'First Spark', desc: 'Complete your first level' },
    { id: 'perfect', icon: '💯', name: 'Perfect 100%', desc: 'Get 100% accuracy in any level' },
    { id: 'streak5', icon: '🔥', name: 'Streak Master', desc: 'Get 5 right answers in a row' },
    { id: 'english_hero', icon: '🏏', name: 'English Sixer', desc: 'Finish all English levels' },
    { id: 'math_turbo', icon: '🏎️', name: 'Math Turbo', desc: 'Finish all Math levels' },
    { id: 'science_pro', icon: '🔬', name: 'Science Genius', desc: 'Finish all Science levels' },
    { id: 'history_king', icon: '🏛️', name: 'History Explorer', desc: 'Finish all History levels' },
    { id: 'geo_master', icon: '🌍', name: 'Geo Navigator', desc: 'Finish all Geography levels' },
    { id: 'comp_wizard', icon: '💻', name: 'Tech Wizard', desc: 'Finish all Computer levels' },
    { id: 'grand_champ', icon: '👑', name: 'Grand Champion', desc: 'Earn 36 or more total Stars' }
  ],

  subjects: [
    {
      id: 'english', name: 'English', icon: '🏏', actor: '🏏', color: '#00f0ff',
      modeTag: '🏏 CRICKET POWER HIT',
      desc: 'Sentences, Tenses, Grammar & Spoken English',
      levels: [
        {
          id: 'eng1', title: 'Level 1: Sentence Builder', sub: 'Sahi tarteeb mein jumla banayein',
          questions: [
            { type: 'sentence', v: 'english-cricket', vm: { label: 'Make the Sentence!' }, q: 'Build a correct English sentence:', ur: 'Roman Urdu: "Ali rozana cricket khelta hai."', words: ['Ali', 'plays', 'cricket', 'every', 'day.'], fact: 'Present Simple: "He/She/Ali" ke saath verb mein -s/-es lagta hai (plays).' },
            { type: 'sentence', v: 'english-parts', vm: { label: 'Subject + Verb + Object' }, q: 'Arrange the words correctly:', ur: 'Roman Urdu: "Meri behen ek kitab parh rahi hai."', words: ['My', 'sister', 'is', 'reading', 'a', 'book.'], fact: 'Present Continuous mein is/am/are + verb-ing use hota hai.' },
            { type: 'sentence', v: 'english-cricket', vm: { label: 'Question Sentence!' }, q: 'Make a proper question:', ur: 'Roman Urdu: "Aap kahan rehte hain?"', words: ['Where', 'do', 'you', 'live?'], fact: 'Question mein "Where" ke baad helping verb "do" phir subject "you" aata hai.' },
            { type: 'sentence', v: 'english-parts', vm: { label: 'Past Tense Action' }, q: 'Build the past tense sentence:', ur: 'Roman Urdu: "Hum kal school gaye thay."', words: ['We', 'went', 'to', 'school', 'yesterday.'], fact: '"Go" ka past tense "went" hai. "Yesterday" hamesha past tense batata hai.' },
            { type: 'sentence', v: 'english-cricket', vm: { label: 'Winning Shot!' }, q: 'Arrange this good-habit sentence:', ur: 'Roman Urdu: "Hamain apne waldain ki izzat karni chahiye."', words: ['We', 'should', 'respect', 'our', 'parents.'], fact: '"Should" ke baad hamesha verb ki first form (respect) aati hai.' }
          ]
        },
        {
          id: 'eng2', title: 'Level 2: Grammar Fixer', sub: 'Ghalti pakar kar SIX maarein',
          questions: [
            { v: 'english-parts', vm: { label: 'Present Simple Rule' }, q: 'Choose the correct sentence:', ur: 'Sahi English sentence kaunsa hai?', opts: ['She go to school daily.', 'She goes to school daily.', 'She going to school daily.', 'She gone to school daily.'], a: 1, fact: 'He, She, It ke saath present simple mein verb mein -s/-es lagta hai: "She goes".' },
            { v: 'english-cricket', vm: { label: 'Article Check' }, q: 'Fill in the blank: He ate ___ apple.', ur: 'Apple vowel sound (a) se shuru hota hai.', opts: ['a', 'an', 'the', 'two'], a: 1, fact: 'Vowel sound (a, e, i, o, u) se pehle "an" lagta hai: an apple, an orange.' },
            { v: 'english-parts', vm: { label: 'Plural Form' }, q: 'What is the plural of "child"?', ur: '"Child" (bacha) ki jama kya hai?', opts: ['Childs', 'Childes', 'Children', 'Childrens'], a: 2, fact: '"Child" irregular noun hai, iska sahi plural "children" hota hai.' },
            { v: 'english-cricket', vm: { label: 'Preposition' }, q: 'The match starts ___ 4 o’clock.', ur: 'Exact waqt (time) ke liye kya lagta hai?', opts: ['in', 'on', 'at', 'by'], a: 2, fact: 'Exact clock time ke saath "at" lagta hai: at 4 o’clock, at 7 AM.' },
            { v: 'english-parts', vm: { label: 'Past Tense' }, q: 'Choose the past tense of "write":', ur: '"Write" (likhna) ki 2nd form kya hai?', opts: ['Writed', 'Wrote', 'Writing', 'Writes'], a: 1, fact: 'Write → Wrote (past) → Written (past participle).' }
          ]
        },
        {
          id: 'eng3', title: 'Level 3: Daily English', sub: 'Vocabulary, Opposites & Speaking',
          questions: [
            { v: 'english-cricket', vm: { label: 'Antonym (Opposite)' }, q: 'What is the opposite of "Brave"?', ur: '"Brave" (bahadur) ka ulta lafz kya hai?', opts: ['Strong', 'Coward', 'Kind', 'Smart'], a: 1, fact: 'Brave = bahadur, Coward = buzdil.' },
            { v: 'english-parts', vm: { label: 'Synonym (Same Meaning)' }, q: 'Which word means the same as "Huge"?', ur: '"Huge" (bohat bara) ka ham-maani lafz?', opts: ['Tiny', 'Enormous', 'Slow', 'Soft'], a: 1, fact: 'Huge aur Enormous dono ka matlab "bohat bara" hota hai.' },
            { v: 'english-cricket', vm: { label: 'Polite Request' }, q: 'How do you politely ask for water?', ur: 'Adab se paani kaise maangein?', opts: ['Give me water now.', 'Please give me a glass of water.', 'Water fast!', 'I want water.'], a: 1, fact: '"Please" use karne se request polite aur respectful lagti hai.' },
            { v: 'english-parts', vm: { label: 'Pronoun' }, q: 'Sara is happy because ___ won the race.', ur: 'Sara (larki) ke liye kaunsa pronoun lagta hai?', opts: ['he', 'she', 'it', 'they'], a: 1, fact: 'Larki (female singular) ke liye "she" use hota hai.' },
            { v: 'english-cricket', vm: { label: 'Adjective' }, q: 'Find the adjective: "The fast car won."', ur: 'Is jumle mein khaasiyat (adjective) kya hai?', opts: ['The', 'fast', 'car', 'won'], a: 1, fact: 'Jo lafz noun (car) ki khoobi bataye usay Adjective kehte hain: "fast".' }
          ]
        }
      ]
    },

    {
      id: 'math', name: 'Math', icon: '🏎️', actor: '🏎️', color: '#ffd43b',
      modeTag: '🏎️ NITRO MATH RACE',
      desc: 'Factors, Fractions, % & Geometry',
      levels: [
        {
          id: 'math1', title: 'Level 1: Turbo Numbers', sub: 'Tables, BODMAS & Prime Numbers',
          questions: [
            { v: 'math-race', vm: { label: '8 + 4 × 3 = ?' }, q: 'Solve using BODMAS:', ur: 'Pehle multiply (×) karein, phir add (+) karein!', opts: ['36', '20', '24', '15'], a: 1, fact: 'BODMAS rule: 4 × 3 = 12, phir 8 + 12 = 20.' },
            { v: 'math-race', vm: { label: 'Prime Number?' }, q: 'Which of these is a PRIME number?', ur: 'Sirf 1 aur apne aap par divide hone wala number?', opts: ['9', '15', '17', '21'], a: 2, fact: '17 sirf 1 aur 17 se divide hota hai — isliye ye Prime number hai.' },
            { v: 'math-race', vm: { label: '48 ÷ 6 = ?' }, q: 'A team needs 48 runs in 6 overs. Runs per over?', ur: 'Har over mein kitne runs chahiye?', opts: ['6', '7', '8', '9'], a: 2, fact: '48 ÷ 6 = 8 runs per over.' },
            { v: 'math-race', vm: { label: 'LCM (4, 6)' }, q: 'What is the LCM of 4 and 6?', ur: '4 aur 6 ke table mein sab se pehla common number?', opts: ['8', '12', '18', '24'], a: 1, fact: 'Multiples of 4: 4, 8, 12... Multiples of 6: 6, 12... So LCM = 12.' },
            { v: 'math-race', vm: { label: 'HCF (12, 18)' }, q: 'What is the HCF of 12 and 18?', ur: '12 aur 18 ko poora divide karne wala sab se bara number?', opts: ['2', '3', '6', '9'], a: 2, fact: '12 = 6×2 aur 18 = 6×3, isliye Highest Common Factor (HCF) = 6.' }
          ]
        },
        {
          id: 'math2', title: 'Level 2: Fractions & %', sub: 'Visual bars dekh kar solve karein',
          questions: [
            { v: 'math-fraction', vm: { num: 3, den: 4, label: '3 / 4 = ? %' }, q: 'Convert the shaded fraction 3/4 to percentage:', ur: '4 mein se 3 hissay = kitne percent?', opts: ['25%', '50%', '75%', '80%'], a: 2, fact: '(3 ÷ 4) × 100 = 75%.' },
            { v: 'math-fraction', vm: { num: 2, den: 5, label: '2/5 + 1/5 = ?' }, q: 'Add: 2/5 + 1/5 =', ur: 'Jab neeche wala number (denominator) same ho, sirf upar wale jama karein.', opts: ['3/5', '3/10', '2/5', '4/5'], a: 0, fact: '(2 + 1)/5 = 3/5.' },
            { v: 'math-fraction', vm: { num: 1, den: 2, label: '1/2 = 0.?' }, q: 'Write 1/2 as a decimal:', ur: 'Aadha (half) decimal mein kaise likhte hain?', opts: ['0.2', '0.5', '0.25', '1.2'], a: 1, fact: '1 ÷ 2 = 0.5.' },
            { v: 'math-race', vm: { label: '10% of 200' }, q: 'Find 10% of 200:', ur: '10% nikalne ke liye number ko 10 se divide karein.', opts: ['10', '15', '20', '25'], a: 2, fact: '10% of 200 = (10/100) × 200 = 20.' },
            { v: 'math-fraction', vm: { num: 2, den: 4, label: 'Simplify 2/4' }, q: 'What is the simplest form of 2/4?', ur: '2 aur 4 dono ko 2 se divide karein.', opts: ['1/4', '1/2', '2/2', '3/4'], a: 1, fact: '2÷2 = 1 aur 4÷2 = 2, so 2/4 = 1/2.' }
          ]
        },
        {
          id: 'math3', title: 'Level 3: Geometry & Speed', sub: 'Angles, Area & Distance',
          questions: [
            { v: 'math-geometry', vm: { label: 'Triangle: 60° + 60° + ?' }, q: 'Two angles of a triangle are 60° and 60°. Find the third:', ur: 'Triangle ke teeno angles ka total 180° hota hai.', opts: ['30°', '45°', '60°', '90°'], a: 2, fact: '180° − (60° + 60°) = 60°.' },
            { v: 'math-race', vm: { label: 'Speed = 60 km/h' }, q: 'A car travels at 60 km/h for 3 hours. Distance?', ur: 'Formula: Distance = Speed × Time', opts: ['120 km', '150 km', '180 km', '200 km'], a: 2, fact: '60 × 3 = 180 km!' },
            { v: 'math-geometry', vm: { label: 'Square Side = 5 cm' }, q: 'Find the perimeter of a square with side 5 cm:', ur: 'Square ki 4 barabar sides hoti hain: 4 × side.', opts: ['15 cm', '20 cm', '25 cm', '10 cm'], a: 1, fact: 'Perimeter = 4 × 5 = 20 cm.' },
            { v: 'math-geometry', vm: { label: 'Right Angle = ?' }, q: 'How many degrees is a Right Angle?', ur: 'Seedha L-shape corner angle kitne degrees ka hota hai?', opts: ['45°', '90°', '120°', '180°'], a: 1, fact: 'Right angle hamesha exactly 90° ka hota hai.' },
            { v: 'math-race', vm: { label: 'Area: 8 m × 5 m' }, q: 'Area of a rectangle (length 8 m, width 5 m):', ur: 'Formula: Area = Length × Width', opts: ['13 m²', '26 m²', '40 m²', '45 m²'], a: 2, fact: '8 × 5 = 40 m².' }
          ]
        }
      ]
    },

    {
      id: 'science', name: 'Science', icon: '🔬', actor: '🚀', color: '#2dff96',
      modeTag: '🔬 NBF SCIENCE LAB',
      desc: 'Units 1–12 • Cells, Matter, Energy & Space',
      levels: [
        {
          id: 'sci1', title: 'Level 1: Cells, Plants & Diet', sub: 'NBF Units 1, 2 & 3',
          questions: [
            { v: 'plant-cell', q: 'Which structure is found in a PLANT cell but NOT in an animal cell?', ur: 'Tasveer dekhein: kaunsi cheez sirf plant cell mein hoti hai?', opts: ['Nucleus', 'Cell membrane', 'Cell wall & Chloroplast', 'Cytoplasm'], a: 2, fact: 'Plant cell mein rigid Cell Wall aur photosynthesis ke liye Chloroplast hota hai.' },
            { v: 'cell-levels', q: 'What is the correct order of cellular organization?', ur: 'Chote hissay se poore jism tak sahi tarteeb chunein:', opts: ['Organ → Cell → Tissue', 'Cell → Tissue → Organ → System → Organism', 'Tissue → Cell → System', 'System → Organ → Cell'], a: 1, fact: 'Similar cells mil kar Tissue, tissues mil kar Organ, organs mil kar Organ System banate hain.' },
            { v: 'animal-cell', q: 'Which part controls all activities of a cell (the brain of cell)?', ur: 'Cell ke center mein control center kya hai?', opts: ['Nucleus', 'Vacuole', 'Cell wall', 'Chloroplast'], a: 0, fact: 'Nucleus cell ki tamam activities ko control karta hai.' },
            { v: 'plant-repro', q: 'Potatoes reproduce asexually using a:', ur: 'Aloo (potato) kis cheez se naya pauda banata hai?', opts: ['Seed', 'Tuber', 'Bulb', 'Flower'], a: 1, fact: 'Potato = Tuber, Onion = Bulb, aur Strawberry = Runner (asexual reproduction).' },
            { v: 'balanced-diet', q: 'Which mineral is needed for strong bones and teeth?', ur: 'Mazboot haddiyon aur daanton ke liye kaunsa mineral zaroori hai?', opts: ['Iron', 'Calcium', 'Sodium', 'Gold'], a: 1, fact: 'Calcium bones/teeth ko strong rakhta hai; Iron khoon (blood) ke liye zaroori hai.' }
          ]
        },
        {
          id: 'sci2', title: 'Level 2: Digestion, Matter & Atoms', sub: 'NBF Units 4, 5 & 6',
          questions: [
            { v: 'digestive', q: 'Where does most digested food get absorbed into the blood?', ur: 'Khana hazam ho kar blood mein kahan jata hai?', opts: ['Mouth', 'Oesophagus', 'Small Intestine', 'Large Intestine'], a: 2, fact: 'Small intestine mein nutrients blood mein absorb hote hain; Large intestine paani absorb karta hai.' },
            { v: 'particles', q: 'In which state of matter are particles tightly packed?', ur: 'Tasveer dekhein: kis state mein particles bilkul qareeb bandhe hote hain?', opts: ['Solid', 'Liquid', 'Gas', 'Air'], a: 0, fact: 'Solids mein particles tightly packed hote hain isliye inki fixed shape hoti hai.' },
            { v: 'state-change', q: 'When a SOLID changes directly into a GAS, it is called:', ur: 'Solid ka liquid bane baghair seedha gas ban jana?', opts: ['Melting', 'Freezing', 'Sublimation', 'Condensation'], a: 2, fact: 'Solid → Gas directly = Sublimation (jaise naphthalene balls / dry ice).' },
            { v: 'elements', q: 'What is the chemical formula of a water molecule?', ur: '2 Hydrogen + 1 Oxygen mil kar kya banate hain?', opts: ['CO₂', 'H₂O', 'O₂', 'NaCl'], a: 1, fact: 'Water (H₂O) ek compound hai jismein 2 Hydrogen aur 1 Oxygen atom hota hai.' },
            { v: 'elements', q: 'What is the chemical symbol for Carbon?', ur: 'Periodic Table mein Carbon ka symbol?', opts: ['Ca', 'C', 'Co', 'Cr'], a: 1, fact: 'First 10 elements: H, He, Li, Be, B, C (Carbon), N, O, F, Ne.' }
          ]
        },
        {
          id: 'sci3', title: 'Level 3: Mixtures, Energy & Magnets', sub: 'NBF Units 7, 8 & 10',
          questions: [
            { v: 'mixtures', q: 'Which gas makes up the largest part (about 78%) of air?', ur: 'Hawa (mixture of gases) mein sab se zyada kaunsi gas hai?', opts: ['Oxygen', 'Carbon dioxide', 'Nitrogen', 'Argon'], a: 2, fact: 'Air mein ~78% Nitrogen, ~21% Oxygen aur ~1% doosri gases hoti hain.' },
            { v: 'mixtures', q: 'How do you separate sand from water?', ur: 'Ret (sand) aur paani ko kaise alag karte hain?', opts: ['Filtration', 'Freezing', 'Magnetism', 'Burning'], a: 0, fact: 'Insoluble solid (sand) ko filter paper se guzar kar Filtration ke zariye alag karte hain.' },
            { v: 'energy', q: 'Energy due to motion (movement) is called:', ur: 'Chalti hui ball ya car mein kaunsi energy hoti hai?', opts: ['Potential Energy', 'Kinetic Energy', 'Sound Energy', 'Chemical Energy'], a: 1, fact: 'Stored/height energy = Potential Energy; Motion energy = Kinetic Energy.' },
            { v: 'energy', q: 'Which one is a RENEWABLE source of energy?', ur: 'Jo energy khatam nahi hoti:', opts: ['Coal', 'Crude oil', 'Sunlight (Solar)', 'Natural gas'], a: 2, fact: 'Sun, wind, aur water Renewable energy sources hain — saaf aur khatam na hone wale!' },
            { v: 'magnet', q: 'A freely suspended bar magnet always points:', ur: 'Azaad latka hua magnet kis simt (direction) mein rukta hai?', opts: ['East–West', 'North–South', 'Up–Down', 'Random'], a: 1, fact: 'Earth ke magnetic field ki wajah se magnet North–South direction mein rukta hai.' }
          ]
        },
        {
          id: 'sci4', title: 'Level 4: Tech & Solar System', sub: 'NBF Units 11 & 12',
          questions: [
            { v: 'solar-oven', q: 'A solar oven changes sunlight into:', ur: 'Solar oven mein dhoop kis energy mein badalti hai?', opts: ['Sound energy', 'Heat energy', 'Magnetic energy', 'Wind energy'], a: 1, fact: 'Solar oven foil se dhoop reflect karke food ko Heat Energy se pakata hai.' },
            { v: 'solar-oven', vm: { emoji: '🥛', label: 'Beneficial Microorganisms' }, q: 'Yogurt and cheese are made from milk using helpful:', ur: 'Dahi aur cheese kis ki madad se bante hain?', opts: ['Rocks', 'Beneficial microorganisms (bacteria)', 'Magnets', 'Metals'], a: 1, fact: 'Useful bacteria milk ko yogurt aur cheese mein convert karte hain.' },
            { v: 'solar-system', q: 'Which planet is famous for its bright rings?', ur: 'Chamakte rings wala planet kaunsa hai?', opts: ['Mars', 'Jupiter', 'Saturn', 'Mercury'], a: 2, fact: 'Saturn apne khoobsurat ice aur rock rings ke liye sab se mashhoor hai.' },
            { v: 'solar-system', q: 'Which satellite helps your phone find maps and location?', ur: 'Mobile maps aur location ke liye kaunsa satellite use hota hai?', opts: ['GPS Satellite', 'Comet', 'Asteroid', 'Meteor'], a: 0, fact: 'Artificial satellites GPS, weather forecast aur communication ke kaam aate hain.' },
            { v: 'solar-system', q: 'Pluto is now classified as a:', ur: 'Pluto ko ab kya kaha jata hai?', opts: ['Star', 'Dwarf planet', 'Comet', 'Gas giant'], a: 1, fact: 'Hamare Solar System mein 8 planets hain; Pluto ek Dwarf Planet hai.' }
          ]
        }
      ]
    },

    {
      id: 'history', name: 'History', icon: '🏛️', actor: '🧭', color: '#ff8a00',
      modeTag: '🏛️ TIME MACHINE HISTORY',
      desc: 'NBF Ch 1–5 • Ancient Civilizations & Islam',
      levels: [
        {
          id: 'his1', title: 'Level 1: Mesopotamia & Egypt', sub: 'NBF Unit 01',
          questions: [
            { v: 'mesopotamia', q: 'Egyptian civilization grew along which famous river?', ur: 'Misr (Egypt) ki tehzeeb kis darya ke kinare aabad hui?', opts: ['River Indus', 'River Nile', 'River Amazon', 'River Ravi'], a: 1, fact: 'River Nile ko "Gift of Egypt" kaha jata hai — is se kheti aur zindagi chalti thi.' },
            { v: 'mesopotamia', q: 'Mesopotamia lay between which two rivers?', ur: 'Mesopotamia kin do daryaon ke darmiyan tha?', opts: ['Nile & Amazon', 'Tigris & Euphrates', 'Indus & Jhelum', 'Ganges & Nile'], a: 1, fact: 'Mesopotamia ka matlab hi "land between rivers" (Tigris aur Euphrates) hai.' },
            { v: 'mesopotamia', q: 'The famous law code of ancient Babylon was made by:', ur: 'Qadeem qanoon (Code of Laws) kis badshah ne banaya?', opts: ['Hammurabi', 'Ashoka', 'Alexander', 'Kanishka'], a: 0, fact: 'Code of Hammurabi duniya ke sab se purane likhe hue qawaneen mein se hai.' },
            { v: 'mesopotamia', q: 'A coin or inscription from the actual past time is a:', ur: 'Usi zamane ki asli cheez (source) ko kya kehte hain?', opts: ['Primary source', 'Secondary source', 'Fiction', 'Cartoon'], a: 0, fact: 'Primary source = usi daur ki asli cheez (coins, letters, buildings).' },
            { v: 'mesopotamia', q: 'Which period came BEFORE written records?', ur: 'Likhne ke fan se pehle wala zamana?', opts: ['Modern Age', 'Pre-History', 'Digital Age', 'Industrial Age'], a: 1, fact: 'Pre-History = written records se pehle ka zamana (Stone Age waghera).' }
          ]
        },
        {
          id: 'his2', title: 'Level 2: Indus, Persia, Greece & Rome', sub: 'NBF Units 02 & 03',
          questions: [
            { v: 'indus-valley', q: 'Which famous water pool is found in Mohenjodaro?', ur: 'Mohenjodaro ki sab se mashhoor imaarat?', opts: ['The Great Bath', 'Eiffel Tower', 'Colosseum', 'Great Wall'], a: 0, fact: 'Mohenjodaro mein Great Bath, pakki eenton ke ghar aur covered drains thay.' },
            { v: 'indus-valley', q: 'Which early farming settlement is located in Balochistan, Pakistan?', ur: 'Pakistan mein sab se purani kheti-baari wali basti?', opts: ['Mehrgarh', 'Athens', 'Sparta', 'Rome'], a: 0, fact: 'Mehrgarh Balochistan mein hai — ye Indus civilization se bhi purani settlement thi.' },
            { v: 'indus-valley', q: 'Shang and Zhou were early dynasties of which civilization?', ur: 'Shang aur Zhou khandaan kis mulk ki qadeem tehzeeb se thay?', opts: ['Egypt', 'China', 'Greece', 'Rome'], a: 1, fact: 'Ancient China (Yellow River) mein Shang aur Zhou dynasties ne hukumat ki.' },
            { v: 'greek-roman', q: 'Who was the founder of the Persian (Achaemenid) Empire?', ur: 'Persian Empire ki bunyad kis ne rakhi?', opts: ['Cyrus the Great', 'Hammurabi', 'Tutankhamun', 'Ashoka'], a: 0, fact: 'Cyrus the Great ne Persian Empire ko bohat wasee aur mazboot banaya.' },
            { v: 'greek-roman', q: 'Which Greek conqueror marched up to the Indian subcontinent?', ur: 'Kaunsa Yunani (Greek) fateh Hindustan tak pohancha?', opts: ['Julius Caesar', 'Alexander the Great', 'Nero', 'Qin Shi Huang'], a: 1, fact: 'Alexander the Great ne Persia aur phir River Indus tak conquest kiya.' }
          ]
        },
        {
          id: 'his3', title: 'Level 3: Mauryas, Guptas & Islam', sub: 'NBF Unit 04 & Ch 05',
          questions: [
            { v: 'aryans-gupta', q: 'Who was the greatest king of the Kushan Empire?', ur: 'Kushan saltanat ka sab se mashhoor badshah?', opts: ['Kanishka', 'Cyrus', 'Hammurabi', 'Darius'], a: 0, fact: 'King Kanishka ke daur mein Kushan Empire aur art/culture bohat taraqqi kar gaye.' },
            { v: 'aryans-gupta', q: 'Who founded the Gupta Empire?', ur: 'Gupta Empire ki bunyad kis ne rakhi?', opts: ['Chandra Gupta I', 'Alexander', 'Ramesses II', 'Sargon'], a: 0, fact: 'Chandra Gupta I ne Gupta Empire shuru ki jise Golden Age bhi kaha jata hai.' },
            { v: 'islamic-era', q: 'After migrating to Madinah, Rasoolullah (SAW) signed which historic agreement?', ur: 'Madinah mein amn o insaaf ka mashhoor muahida?', opts: ['Charter of Madina', 'Treaty of Rome', 'Code of Hammurabi', 'Magna Carta'], a: 0, fact: 'Meesaq-e-Madina (Charter of Madina) mein mukhtalif qabeelon ke huqooq tay hue.' },
            { v: 'islamic-era', q: 'Which sermon laid the foundation of universal Human Rights?', ur: 'Insani huqooq ka pehla azeem khutba?', opts: ['Farewell Sermon (Khutba Hijjat-ul-Wida)', 'Athens Speech', 'Senate Speech', 'Edict of Cyrus'], a: 0, fact: 'Khutba Hijjat-ul-Wida mein tamam insaanon ko barabar aur izzat wala qarar diya gaya.' },
            { v: 'islamic-era', q: 'Who was the FIRST Pious Caliph (Khulafa-e-Rashideen)?', ur: 'Pehle Khalifa-e-Rashid kaun thay?', opts: ['Hazrat Abu Bakr (RA)', 'Hazrat Umar (RA)', 'Hazrat Usman (RA)', 'Hazrat Ali (RA)'], a: 0, fact: 'Khulafa-e-Rashideen: 1. Abu Bakr (RA), 2. Umar (RA), 3. Usman (RA), 4. Ali (RA).' }
          ]
        }
      ]
    },

    {
      id: 'geography', name: 'Geography', icon: '🌍', actor: '✈️', color: '#ff3cac',
      modeTag: '🌍 WORLD EXPLORER',
      desc: 'NBF Units 1–6 • Earth, Climate, Forests & Disasters',
      levels: [
        {
          id: 'geo1', title: 'Level 1: Earth, Rocks & Mountains', sub: 'NBF Units 1 & 2',
          questions: [
            { v: 'earth-layers', q: 'Which is the outermost solid layer of the Earth?', ur: 'Zameen ki sab se bahir wali teh (layer) kaunsi hai?', opts: ['Inner Core', 'Outer Core', 'Mantle', 'Crust'], a: 3, fact: 'Earth layers: Crust (outer) → Mantle → Outer Core → Inner Core (center).' },
            { v: 'earth-layers', q: 'Which tool uses satellites to find exact location on Earth?', ur: 'Satellite se exact location batane wala system?', opts: ['Thermometer', 'GPS', 'Barometer', 'Compass only'], a: 1, fact: 'GPS (Global Positioning System) aur GIS maps banane aur location ke kaam aate hain.' },
            { v: 'mountains', q: 'Which famous mountain ranges are in northern Pakistan?', ur: 'Shumali Pakistan ke mashhoor pahari silsilay?', opts: ['Alps & Andes', 'Himalayas, Karakoram & Hindu Kush', 'Rockies only', 'Ural only'], a: 1, fact: 'Pakistan ke north mein Himalayas, Karakoram (K2!) aur Hindu Kush milte hain.' },
            { v: 'mountains', q: 'A high landform with a FLAT top is called a:', ur: 'Oonchi zameen jiska upar ka hissa seedha/flat ho?', opts: ['Peak', 'Plateau', 'Rift Valley', 'Delta'], a: 1, fact: 'Plateau (satah murtafa) upar se flat hoti hai, jaise Pakistan mein Potohar Plateau.' },
            { v: 'mountains', q: 'Which valley shape is carved by a fast river?', ur: 'Tez darya (river) kis shakal ki waadi banata hai?', opts: ['V-shaped valley', 'Square valley', 'Circle valley', 'T-shaped valley'], a: 0, fact: 'Rivers = V-shaped valleys; Glaciers (ice) = U-shaped valleys.' }
          ]
        },
        {
          id: 'geo2', title: 'Level 2: Climate & Forests', sub: 'NBF Units 3 & 4',
          questions: [
            { v: 'climate', q: 'Day-to-day condition of rain, wind and temperature is:', ur: 'Rozana ke mausam ko kya kehte hain?', opts: ['Climate', 'Weather', 'Altitude', 'Latitude'], a: 1, fact: 'Weather roz badalta hai; Climate 30+ saal ka average mausam pattern hota hai.' },
            { v: 'climate', q: 'Which seasonal winds bring heavy summer rain to Pakistan?', ur: 'Garmiyon mein Pakistan mein barish lane wali hawayein?', opts: ['Monsoon winds', 'Polar winds', 'Tornado', 'Fog'], a: 0, fact: 'Monsoon winds sea se nami (moisture) la kar summer mein barish barsati hain.' },
            { v: 'forests', q: 'What is the tallest top layer of a tropical rainforest?', ur: 'Rainforest ki sab se oonchi layer ka naam?', opts: ['Forest Floor', 'Understory', 'Canopy', 'Emergent Layer'], a: 3, fact: 'Rainforest layers: Emergent (tallest) → Canopy (thick roof) → Understory/Floor.' },
            { v: 'forests', q: 'Changa Manga in Pakistan is famous as a:', ur: 'Changa Manga kis cheez ke liye mashhoor hai?', opts: ['Desert', 'Planted (man-made) forest', 'Volcano', 'Glacier'], a: 1, fact: 'Changa Manga duniya ke baray man-made planted forests mein se ek hai (wood & ecosystem).' },
            { v: 'forests', q: 'Cutting down too many trees is called:', ur: 'Zyada darakht kaatne ko kya kehte hain?', opts: ['Afforestation', 'Deforestation', 'Erosion', 'Condensation'], a: 1, fact: 'Deforestation se floods, global warming aur wildlife loss hota hai.' }
          ]
        },
        {
          id: 'geo3', title: 'Level 3: Disasters & Changing Earth', sub: 'NBF Units 5 & 6',
          questions: [
            { v: 'disasters', q: 'What are the 3 Rs to protect our planet?', ur: 'Mahol bachane ke 3 Rs kaunse hain?', opts: ['Run, Rest, Read', 'Reduce, Reuse, Recycle', 'Rain, Rock, River', 'Rise, Roll, Reach'], a: 1, fact: 'Reduce (kam use), Reuse (dobara use), Recycle (naya banana) = clean Earth!' },
            { v: 'disasters', q: 'Which natural disaster is MOST common in Pakistan?', ur: 'Pakistan mein aksar aane wali qudrati aafat?', opts: ['Floods', 'Tsunami every month', 'Volcano eruptions', 'Blizzards in Sindh'], a: 0, fact: 'Heavy monsoon rains aur glaciers pighalne se Pakistan mein Floods aksar aate hain.' },
            { v: 'disasters', q: 'Global warming causes more extreme weather because:', ur: 'Global warming se Earth kyun garam ho rahi hai?', opts: ['Too many trees', 'Rising greenhouse gases/temperatures', 'Less sunlight', 'No oceans'], a: 1, fact: 'Pollution aur deforestation se Earth ka average temperature barh raha hai.' },
            { v: 'erosion', q: 'Breaking down of rocks in one place is called:', ur: 'Chattanon (rocks) ka apni jagah tootna?', opts: ['Weathering', 'Deposition', 'Flooding', 'Planting'], a: 0, fact: 'Weathering = tootna; Erosion = hawa/paani se beh jana; Deposition = jama hona.' },
            { v: 'erosion', q: 'When wind or water carries soil/rock away, it is:', ur: 'Hawa ya paani ke zariye mitti ka beh jana?', opts: ['Erosion', 'Freezing', 'Recycling', 'Mapping'], a: 0, fact: 'Wind, rivers aur sea waves Erosion ke zariye naye landforms banate hain.' }
          ]
        }
      ]
    },

    {
      id: 'computer', name: 'Computer', icon: '💻', actor: '🤖', color: '#9b5cff',
      modeTag: '💻 CYBER QUEST',
      desc: 'Hardware, CPU, Memory, Internet & Safety',
      levels: [
        {
          id: 'com1', title: 'Level 1: Hardware & Memory', sub: 'Input, CPU, Output & Storage',
          questions: [
            { v: 'computer-parts', q: 'Which part is called the "Brain of the Computer"?', ur: 'Computer ka dimagh (brain) kise kehte hain?', opts: ['Keyboard', 'CPU', 'Monitor', 'Mouse'], a: 1, fact: 'CPU (Central Processing Unit) tamam calculations aur decisions karta hai.' },
            { v: 'computer-parts', q: 'Which one is an INPUT device?', ur: 'Data computer ke andar bhejne wali device?', opts: ['Printer', 'Speaker', 'Keyboard', 'Monitor'], a: 2, fact: 'Input = Keyboard, Mouse, Mic; Output = Monitor, Printer, Speaker.' },
            { v: 'computer-memory', q: '1 Byte is equal to how many Bits?', ur: '1 Byte mein kitne Bits (0 ya 1) hote hain?', opts: ['2 Bits', '4 Bits', '8 Bits', '16 Bits'], a: 2, fact: 'Computer Binary (0 aur 1) samajhta hai. 8 Bits = 1 Byte.' },
            { v: 'computer-memory', q: 'Which memory is TEMPORARY (clears when power turns OFF)?', ur: 'Light jane par kaunsi memory khali ho jati hai?', opts: ['RAM', 'Hard Disk', 'SSD', 'USB Flash'], a: 0, fact: 'RAM temporary fast memory hai; Hard Disk/SSD permanent storage hain.' },
            { v: 'computer-parts', q: 'Microsoft Word and Scratch are examples of:', ur: 'Programs aur apps ko kya kehte hain?', opts: ['Hardware', 'Software', 'Cables', 'Wires'], a: 1, fact: 'Jo cheez hum chhoo sakein = Hardware; Programs/Apps = Software.' }
          ]
        },
        {
          id: 'com2', title: 'Level 2: Internet & Cyber Safety', sub: 'Smart Digital Citizen',
          questions: [
            { v: 'computer-net', q: 'What is the BEST strong password?', ur: 'Sab se mazboot aur safe password kaunsa hai?', opts: ['123456', 'password', 'M#9k!L2pQ', 'abcdef'], a: 2, fact: 'Strong password mein capital letters, small letters, numbers aur symbols (@#!) hote hain.' },
            { v: 'computer-net', q: 'What should you NEVER share online with strangers?', ur: 'Anjaan logon ko internet par kya kabhi nahi batana chahiye?', opts: ['Favourite colour', 'Home address & passwords', 'That you like cricket', 'A book title'], a: 1, fact: 'Apna address, phone number, school name aur password hamesha private rakhein!' },
            { v: 'computer-net', q: 'A step-by-step set of instructions to solve a problem is:', ur: 'Problem solve karne ke step-by-step tareeqe ko kya kehte hain?', opts: ['Algorithm', 'Monitor', 'Speaker', 'Mouse'], a: 0, fact: 'Algorithm aur Flowchart har game aur computer program ki bunyad hote hain.' },
            { v: 'computer-net', q: 'Which program lets you open websites (like Chrome)?', ur: 'Websites kholne wali app kya kehlati hai?', opts: ['Web Browser', 'Calculator', 'Speaker', 'Printer'], a: 0, fact: 'Chrome, Firefox aur Edge sab Web Browsers hain.' },
            { v: 'computer-net', q: 'Which key starts a new line while typing?', ur: 'Typing mein nayi line par jane wali key?', opts: ['Enter', 'Spacebar', 'Esc', 'Shift'], a: 0, fact: 'Enter key new line/command ke liye aur Backspace ghalat lafz mitane ke liye hoti hai.' }
          ]
        }
      ]
    }
  ]
};
