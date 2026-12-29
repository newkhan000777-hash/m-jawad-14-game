// M Jawad 14 — Complete IMCB / NBF Grade 6 Syllabus Nichor Bank (All 7 Books + Q&A)
// Note: English 12 Tenses + 300 Pack pehle se english-data.js mein mojood hai!
window.MEGA_SYLLABUS = {
  books: [
    {
      id: "science", name: "General Science", icon: "🔬", color: "#2dff96",
      desc: "Official NBF Units 1–12 (Electricity included!)",
      chapters: [
        { title: "Unit 1: Cellular Organization", points: [
          "Cell is the basic structural & functional unit of all living things. | Cell har jandar ki bunyadi ikai hai.",
          "Levels: Cell → Tissue → Organ → Organ System → Organism.",
          "Plant cell ONLY: Cell wall (support), Chloroplasts (photosynthesis), Large central vacuole.",
          "Animal cell has cell membrane, cytoplasm, nucleus, mitochondria & small vacuoles (NO cell wall).",
          "Special cells: Nerve (messages), Muscle (movement), Red Blood (oxygen), Epithelium (covering)."
        ]},
        { title: "Unit 2: Reproduction in Plants", points: [
          "Sexual reproduction uses flowers & seeds (gametes fuse). | Asexual uses only 1 parent.",
          "Natural asexual: Potato (Tuber), Onion (Bulb), Strawberry/Grass (Runners), Yeast (Budding).",
          "Artificial propagation: Cutting (rose), Grafting (mango), Layering (lemon/jasmine) for better yield."
        ]},
        { title: "Unit 3: Balanced Diet", points: [
          "7 nutrients: Carbohydrates (energy), Proteins (growth/repair), Fats (energy store), Vitamins, Minerals, Fibre & Water.",
          "Vitamin A → Eyes (deficiency: night blindness) | Vitamin C → Gums (scurvy) | Vitamin D → Bones (rickets).",
          "Calcium → Strong bones & teeth | Iron → Blood/haemoglobin (deficiency: anaemia)."
        ]},
        { title: "Unit 4: Human Digestive System", points: [
          "Pathway: Mouth → Oesophagus → Stomach → Small Intestine → Large Intestine → Rectum.",
          "Physical digestion = chewing/churning. Chemical digestion = Enzymes break food down.",
          "Small intestine absorbs nutrients into blood; Large intestine absorbs water; Liver makes bile."
        ]},
        { title: "Unit 5: Matter as Particles", points: [
          "Solid: tightly packed, fixed shape/volume. Liquid: slide past, fixed volume. Gas: free/fast, no fixed shape.",
          "Diffusion: particles move from higher to lower concentration (e.g., perfume smell spreading).",
          "Changes: Melting (S→L), Freezing (L→S), Evaporation (L→G), Condensation (G→L), Sublimation (S→G directly)."
        ]},
        { title: "Unit 6: Elements & Compounds", points: [
          "Atoms make molecules (O₂, H₂O, CO₂). First 10 elements: H, He, Li, Be, B, C, N, O, F, Ne.",
          "Element = one type of atom (Iron, Carbon). Compound = elements chemically combined (Water H₂O, Salt NaCl).",
          "Metals are shiny & conduct heat/electricity (Aluminium); Non-metals are dull (Carbon, Oxygen)."
        ]},
        { title: "Unit 7: Mixtures", points: [
          "Mixture = 2+ substances mixed physically (no new substance formed). Air: 78% N₂, 21% O₂, 1% others.",
          "Alloys are mixtures of metals (e.g., Brass = Copper + Zinc, Steel = Iron + Carbon).",
          "Separation: Filtration (sand+water), Evaporation (salt+water), Distillation, Chromatography, Magnet."
        ]},
        { title: "Unit 8: Energy", points: [
          "Potential Energy (PE) = stored/position energy. Kinetic Energy (KE) = motion energy.",
          "Law of Conservation: Energy cannot be created or destroyed, only transformed.",
          "Renewable: Solar, Wind, Water, Biomass (clean, never run out). Non-renewable: Coal, Oil, Gas."
        ]},
        { title: "Unit 9: Electricity (IMCB Complete!)", points: [
          "Static electricity comes from rubbing (like charges repel, unlike charges attract).",
          "Electric current is the flow of electric charge through a closed conducting loop (circuit).",
          "Conductors (copper, iron) allow current. Insulators (plastic, rubber, wood) block current.",
          "Closed circuit = bulb lights ON. Open circuit = switch OFF, no current flows.",
          "Series circuit = 1 path (1 bulb breaks, all stop). Parallel circuit = multiple paths (others stay ON!)."
        ]},
        { title: "Unit 10: Magnetism", points: [
          "Every magnet has North & South poles. Unlike poles attract; Like poles repel.",
          "Freely suspended magnet rests in North–South direction due to Earth's magnetic field.",
          "Electromagnet = temporary magnet made by passing electric current through a coil around soft iron."
        ]},
        { title: "Unit 11: Technology in Everyday Life", points: [
          "Yogurt & cheese are made from milk using beneficial microorganisms (useful bacteria).",
          "Solar oven converts sunlight into heat energy using reflective foil & dark box.",
          "Seasonal vegetables can be grown in earthen pots using natural organic fertilizer/compost."
        ]},
        { title: "Unit 12: Solar System", points: [
          "8 planets order: Mercury, Venus, Earth, Mars, Jupiter, Saturn, Uranus, Neptune. (Pluto = dwarf planet).",
          "Largest planet = Jupiter. Rings = Saturn. Red Planet = Mars. Hottest planet = Venus.",
          "Artificial satellites: GPS (navigation), Weather, Communication & Space research. Halley's Comet ~76 yrs."
        ]}
      ],
      quiz: [
        { q: "In which circuit do other bulbs stay ON if one bulb breaks?", ur: 'Parallel mein alag alag paths hote hain!', opts: ["Series circuit", "Parallel circuit", "Open circuit", "Broken circuit"], a: 1, exp: "Parallel circuit has multiple paths, so others stay lit! (Used in homes!)" },
        { q: "Which material is a good electrical INSULATOR?", ur: 'Jo bijli ko guzarne na de:', opts: ["Copper wire", "Iron nail", "Rubber / Plastic", "Aluminium foil"], a: 2, exp: "Rubber and plastic block electric current (insulators)." },
        { q: "Which vitamin prevents Night Blindness (eyes)?", ur: 'Aankhon ke liye zaroori vitamin?', opts: ["Vitamin A", "Vitamin C", "Vitamin D", "Calcium"], a: 0, exp: "Vitamin A keeps eyes healthy (carrots, milk, liver)." },
        { q: "Deficiency of Iron causes which disorder?", ur: 'Khoon ki kami (Iron deficiency)?', opts: ["Rickets", "Scurvy", "Anaemia", "Cold"], a: 2, exp: "Iron makes haemoglobin in blood; deficiency causes anaemia." },
        { q: "Which state change turns Gas directly into Liquid (e.g., dew drops)?", ur: 'Bhaap ka thanda ho kar paani ban jana:', opts: ["Evaporation", "Condensation", "Sublimation", "Melting"], a: 1, exp: "Condensation: Gas → Liquid when cooled." },
        { q: "Particles moving from high to low concentration (like perfume smell) is:", ur: 'Khushboo ka hawa mein phailna?', opts: ["Filtration", "Diffusion", "Freezing", "Melting"], a: 1, exp: "Diffusion happens fastest in gases!" },
        { q: "Which method separates dissolved SALT from seawater?", ur: 'Paani bhaap ban jaye aur namak reh jaye:', opts: ["Filtration", "Evaporation", "Magnet", "Sieving"], a: 1, exp: "Evaporation turns water into vapour, leaving salt behind." },
        { q: "What is Brass an alloy of?", ur: 'Peetal (Brass) kin do metals ka mixture hai?', opts: ["Iron + Gold", "Copper + Zinc", "Silver + Tin", "Lead + Sand"], a: 1, exp: "Alloys are metal mixtures; Brass = Copper + Zinc." },
        { q: "Which device uses electric current inside a coil to make a temporary magnet?", ur: 'Bijli se banne wala temporary magnet?', opts: ["Bar magnet", "Electromagnet", "Solar oven", "Thermometer"], a: 1, exp: "Electromagnets are used in electric bells, speakers & cranes!" },
        { q: "What is the hottest planet in our Solar System?", ur: 'Venus thick clouds ki wajah se sab se garam hai!', opts: ["Mercury", "Venus", "Mars", "Jupiter"], a: 1, exp: "Venus is hotter than Mercury due to its thick CO₂ greenhouse atmosphere." },
        { q: "Which is the largest planet in our Solar System?", ur: 'Sab se bara planet?', opts: ["Saturn", "Earth", "Jupiter", "Neptune"], a: 2, exp: "Jupiter is the biggest planet (Gas Giant)." },
        { q: "Halley's Comet appears roughly every:", ur: 'Halley’s Comet kitne saal baad nazar aata hai?', opts: ["10 years", "25 years", "76 years", "200 years"], a: 2, exp: "Halley's Comet returns roughly every 75–76 years." }
      ]
    },

    {
      id: "math", name: "Mathematics (NBF)", icon: "🧮", color: "#ffd43b",
      desc: "Official NBF All 10 Chapters + Formulas + Unlimited Generator!",
      chapters: [
        { title: "Ch 1: Factors, Multiples, HCF & LCM", points: [
          "Divisible by 2 (even), 3 (digit sum ÷3), 4 (last 2 digits ÷4), 5 (ends 0/5), 9 (digit sum ÷9), 10 (ends 0).",
          "2 is the ONLY even prime. 1 is neither prime nor composite.",
          "Golden Formula: HCF × LCM = First Number × Second Number."
        ]},
        { title: "Ch 2: Integers & BODMAS", points: [
          "Integers Z = {..., -2, -1, 0, +1, +2, ...}. |-a| = +a (always positive).",
          "Signs: (+)×(+)=(+), (−)×(−)=(+), (+)×(−)=(−).",
          "BODMAS order: Brackets → Orders/Powers → Divide/Multiply → Add/Subtract."
        ]},
        { title: "Ch 3: Ratio, Rate & Percentage", points: [
          "Ratio compares same units (a : b). Speed = Distance ÷ Time.",
          "Fraction → %: multiply by 100. % → Fraction: divide by 100.",
          "% Increase = (Increase ÷ Original) × 100. Remember: 1/4=25%, 1/2=50%, 3/4=75%, 1/5=20%."
        ]},
        { title: "Ch 4: Sets", points: [
          "Well-defined collection of distinct objects. Empty set = ∅ or { }.",
          "A ∪ B = all elements (no repeat). A ∩ B = common elements only.",
          "Disjoint sets: A ∩ B = ∅. Subset: A ⊆ B."
        ]},
        { title: "Ch 5 & 6: Algebra & Linear Equations", points: [
          "In 5x + 3: Coefficient = 5, Variable = x, Constant = 3. Only LIKE terms add/subtract.",
          "Solving equation: move + to −, − to +, × to ÷, ÷ to × (keep LHS = RHS!)."
        ]},
        { title: "Ch 7 & 8: Geometry & Practical Geometry", points: [
          "Acute < 90°, Right = 90°, Obtuse (90°–180°), Straight = 180°, Reflex (180°–360°).",
          "Complementary sum = 90° | Supplementary sum = 180° | Triangle interior sum = 180°.",
          "Bisection cuts an angle or line segment into 2 EXACT equal halves."
        ]},
        { title: "Ch 9: Mensuration (Area, Perimeter & Volume)", points: [
          "Rectangle: Perimeter = 2(L+W) | Area = L×W. Square: P = 4s | Area = s².",
          "Cube: Volume = s³ | Surface Area = 6s². Cuboid: Volume = L×W×H."
        ]},
        { title: "Ch 10: Data Handling & Probability", points: [
          "Mean = Sum ÷ Count | Median = Middle ordered value | Mode = Most frequent value.",
          "Pie chart total angle = 360°. Probability P(E) = Favourable outcomes ÷ Total outcomes."
        ]}
      ],
      quiz: [
        { q: "Using HCF × LCM = a × b: If HCF=5, LCM=60, a=15, find b:", ur: '(5 × 60) ÷ 15 =', opts: ["15", "20", "25", "30"], a: 1, exp: "300 ÷ 15 = 20." },
        { q: "Which number is divisible by BOTH 3 and 5?", ur: 'Digits sum ÷3 ho aur end 0 ya 5 ho!', opts: ["125", "135", "140", "152"], a: 1, exp: "135 ends in 5 and 1+3+5=9 (÷3)!" },
        { q: "Simplify: 20 − 2 × (3 + 4) =", ur: 'Pehle Bracket, phir ×, phir −!', opts: ["6", "126", "10", "14"], a: 0, exp: "3+4=7, 2×7=14, 20−14 = 6." },
        { q: "If a : b = 2 : 3 and total is Rs 250, larger share is:", ur: 'Total parts = 5. 1 part = Rs 50.', opts: ["Rs 100", "Rs 125", "Rs 150", "Rs 175"], a: 2, exp: "3 × 50 = Rs 150." },
        { q: "A shirt costs Rs 500 with 10% discount. Sale price?", ur: '10% of 500 = Rs 50 minus karein!', opts: ["Rs 490", "Rs 450", "Rs 400", "Rs 460"], a: 1, exp: "500 − 50 = Rs 450." },
        { q: "If A = {1, 3, 5} and B = {2, 4, 6}, then A ∩ B =", ur: 'Koi element common nahi hai!', opts: ["{1,2,3,4,5,6}", "∅", "{0}", "{3}"], a: 1, exp: "Disjoint sets have intersection ∅ (empty)." },
        { q: "Solve: 3x − 7 = 14", ur: '3x = 14 + 7 = 21!', opts: ["5", "6", "7", "8"], a: 2, exp: "x = 21 ÷ 3 = 7." },
        { q: "Two supplementary angles are x and 125°. Find x:", ur: 'Supplementary sum = 180°!', opts: ["45°", "55°", "65°", "75°"], a: 1, exp: "180° − 125° = 55°." },
        { q: "Volume of a cube with side 3 cm is:", ur: 'Volume = s × s × s!', opts: ["9 cm³", "18 cm³", "27 cm³", "36 cm³"], a: 2, exp: "3 × 3 × 3 = 27 cm³." },
        { q: "Find the Mode of: 4, 7, 2, 7, 9, 7, 4", ur: 'Jo number sab se zyada dafa aaye!', opts: ["4", "7", "2", "9"], a: 1, exp: "7 appears 3 times — highest frequency!" }
      ]
    },

    {
      id: "computer", name: "Computer Science", icon: "💻", color: "#9b5cff",
      desc: "Official NBF All 6 Chapters (ICT, Paint 3D, Scratch & Cyber Safety!)",
      chapters: [
        { title: "Ch 1: ICT Fundamentals", points: [
          "ICT = Information & Communication Technology. Data → Process (CPU) → Information.",
          "Computer Generations: 1st Vacuum Tubes, 2nd Transistors, 3rd ICs, 4th Microprocessors, 5th AI.",
          "CPU = Brain (ALU + CU). RAM = volatile/temporary; ROM/SSD/HDD = permanent storage. 8 Bits = 1 Byte."
        ]},
        { title: "Ch 2: Digital Skills (Windows & Paint 3D)", points: [
          "OS manages hardware & apps (e.g., Windows 10). Shortcuts: Ctrl+C Copy, Ctrl+V Paste, Ctrl+S Save, Ctrl+Z Undo.",
          "Paint 3D lets you draw 2D & 3D shapes. Search engines (Google) find info using keywords."
        ]},
        { title: "Ch 3: Algorithmic Thinking", points: [
          "Algorithm = finite, clear, step-by-step instructions to solve a problem.",
          "Logical thinking breaks a big problem into smaller simple steps (Decomposition)."
        ]},
        { title: "Ch 4: Programming (Scratch)", points: [
          "Scratch uses colorful drag-and-drop code blocks to make games & animations.",
          "Events (When green flag clicked), Motion, Looks, Sound, Control (Loops: repeat/forever, If-then), Variables.",
          "Debugging = finding and fixing errors (bugs) in a program."
        ]},
        { title: "Ch 5: Digital Citizenship", points: [
          "Digital piracy = copying/sharing paid software/movies illegally.",
          "Plagiarism = copying someone else's work without credit. Always cite sources!",
          "Strong passwords (A–Z, a–z, 0–9, @#!), never share personal address/phone with strangers."
        ]},
        { title: "Ch 6: Entrepreneurship in Digital Age", points: [
          "Digital entrepreneur uses internet & technology to start an online business or solve problems.",
          "Process: Idea → Planning → Building → Marketing → Growing. E-commerce buys/sells online."
        ]}
      ],
      quiz: [
        { q: "What does ICT stand for?", ur: 'ICT ki full form?', opts: ["Internal Computer Tool", "Information & Communication Technology", "Internet Cable Type", "Input Code Test"], a: 1, exp: "ICT = Information and Communication Technology." },
        { q: "1st generation computers used which technology?", ur: 'Pehli generation mein kya use hua?', opts: ["AI chips", "Microprocessors", "Vacuum Tubes", "Transistors"], a: 2, exp: "1st: Vacuum Tubes, 2nd: Transistors, 3rd: ICs, 4th: Microprocessors, 5th: AI." },
        { q: "Which shortcut key UNDOES your last mistake?", ur: 'Ghalti wapas (Undo) karne ki shortcut key?', opts: ["Ctrl + S", "Ctrl + C", "Ctrl + Z", "Ctrl + P"], a: 2, exp: "Ctrl+Z Undo | Ctrl+S Save | Ctrl+C Copy | Ctrl+V Paste." },
        { q: "In Scratch, finding and fixing mistakes in blocks is called:", ur: 'Code ki ghalti dhoondh kar theek karna?', opts: ["Looping", "Debugging", "Drawing", "Typing"], a: 1, exp: "Debugging removes errors (bugs) from programs." },
        { q: "Which Scratch block category has 'repeat' and 'forever' loops?", ur: 'Repeat aur forever kis block category mein hain?', opts: ["Motion", "Sound", "Control", "Costumes"], a: 2, exp: "Control blocks manage loops (repeat, forever) and decisions (if-then)." },
        { q: "Copying someone else's text as your own without credit is:", ur: 'Doosre ka kaam bina credit apna kehna?', opts: ["Coding", "Plagiarism", "Debugging", "Browsing"], a: 1, exp: "Plagiarism is dishonest — always write in your own words or give credit!" },
        { q: "Selling products online through a website or app is called:", ur: 'Internet par khareed-o-farokht?', opts: ["E-commerce", "Plagiarism", "Piracy", "Hardware"], a: 0, exp: "E-commerce (electronic commerce) connects buyers & sellers online." },
        { q: "Which CPU part performs math (+, −, ×, ÷) & comparisons?", ur: 'CPU ka hissa jo hisaab lagata hai?', opts: ["RAM", "ALU", "Mouse", "Monitor"], a: 1, exp: "ALU = Arithmetic Logic Unit; CU = Control Unit." }
      ]
    },

    {
      id: "history", name: "History (NBF)", icon: "🏛️", color: "#ff8a00",
      desc: "All 5 Chapters — Dates, Empires, Timelines & Islamic Era",
      chapters: [
        { title: "Ch 1: Mesopotamia & Egypt", points: [
          "Pre-history = before written records. Primary sources = original objects from that time (coins, seals).",
          "Mesopotamia = between Tigris & Euphrates rivers (Sumerians, Cuneiform writing, Code of Hammurabi).",
          "Egypt = 'Gift of the Nile' (Pharaohs, Pyramids, Hieroglyphics writing)."
        ]},
        { title: "Ch 2: Indus Valley & China", points: [
          "Mehrgarh (Balochistan) = earliest farming settlement in Pakistan.",
          "Indus Valley (Mohenjodaro & Harappa): planned grid cities, Great Bath, covered drains, seals & trade.",
          "Ancient China: Yellow River, Shang & Zhou dynasties, silk, bronze work & early writing."
        ]},
        { title: "Ch 3: Persians, Greeks & Romans", points: [
          "Persia (Achaemenids): founded by Cyrus the Great (famous for tolerance & roads).",
          "Greece: Democracy (Athens), Olympic Games, philosophy. Alexander the Great reached River Indus.",
          "Rome: Roman Republic, Senate, laws, aqueducts, roads & concrete architecture."
        ]},
        { title: "Ch 4: Aryans, Kushans & Guptas", points: [
          "Mauryan Empire: Ashoka spread peace & built pillars after the Kalinga War.",
          "Kushan Empire: greatest king Kanishka (encouraged Gandhara art & trade via Silk Road).",
          "Gupta Empire: founded by Chandra Gupta I (Golden Age of science, zero/math & literature)."
        ]},
        { title: "Ch 5: Rise of Islamic Civilization", points: [
          "Prophet Muhammad (SAW) began Islam in Makkah; Hijrah to Madinah marks the Islamic calendar (1 AH).",
          "Charter of Madina (Meesaq-e-Madina) ensured peace, justice & religious freedom.",
          "Farewell Sermon (Khutba Hijjat-ul-Wida) = universal charter of Human Rights & equality.",
          "4 Pious Caliphs: Hazrat Abu Bakr (RA), Umar (RA), Usman (RA), Ali (RA)."
        ]}
      ],
      quiz: [
        { q: "Which writing system did the Sumerians of Mesopotamia invent?", ur: 'Mesopotamia ki clay tablet wali writing?', opts: ["Cuneiform", "English", "Braille", "Urdu"], a: 0, exp: "Cuneiform = wedge-shaped writing on clay tablets (Egypt used Hieroglyphics)." },
        { q: "Egyptian civilization depended directly on which river?", ur: 'Misr ko kis darya ka tohfa kehte hain?', opts: ["Indus", "Nile", "Tigris", "Ganges"], a: 1, exp: "River Nile provided fertile soil and transport for Egypt." },
        { q: "Which civilization built the Great Bath and covered drains?", ur: 'Mohenjodaro ki tehzeeb?', opts: ["Greek", "Roman", "Indus Valley", "Persian"], a: 2, exp: "Indus Valley cities had advanced urban planning & drainage!" },
        { q: "Where is the ancient farming village of Mehrgarh located?", ur: 'Pakistan ke kis soobay mein Mehrgarh hai?', opts: ["Sindh", "Balochistan", "Punjab", "Gilgit"], a: 1, exp: "Mehrgarh is in Balochistan, Pakistan (older than Indus cities)." },
        { q: "Which empire is famous for giving the world Democracy & Olympics?", ur: 'Democracy aur Olympics kahan se shuru hue?', opts: ["Persians", "Greeks", "Kushans", "Guptas"], a: 1, exp: "Ancient Greece (Athens) pioneered democracy and the Olympics." },
        { q: "Which king of the Kushan Empire supported Gandhara art?", ur: 'Kushan empire ka sab se mashhoor badshah?', opts: ["Cyrus", "Kanishka", "Hammurabi", "Nero"], a: 1, exp: "King Kanishka made Gandhara a flourishing center of art & trade." },
        { q: "Which document is known as the first universal Human Rights speech?", ur: 'Insani huqooq ka azeem khutba?', opts: ["Code of Hammurabi", "Farewell Sermon", "Senate Law", "Greek Scroll"], a: 1, exp: "Khutba Hijjat-ul-Wida taught equality of all humanity." },
        { q: "Which city did Prophet Muhammad (SAW) migrate to in 1 AH?", ur: 'Hijrat kis shehar ki taraf hui?', opts: ["Taif", "Madinah Munawwara", "Baghdad", "Cairo"], a: 1, exp: "Hijrah from Makkah to Madinah marks the start of the Hijri calendar." }
      ]
    },

    {
      id: "geography", name: "Geography (NBF)", icon: "🌍", color: "#ff3cac",
      desc: "All 6 Units — Earth, Pakistan Mountains, Climate, Forests & 3 Rs",
      chapters: [
        { title: "Unit 1: Structure of Earth & Rocks", points: [
          "4 layers: Crust (outer solid), Mantle (hot rock), Outer Core (molten liquid), Inner Core (solid metal).",
          "3 Rock types: Igneous (cooled magma), Sedimentary (layers/fossils), Metamorphic (heat+pressure, e.g., Marble).",
          "Tectonic plates move slowly causing earthquakes. Modern tools: GPS, GIS & Google Maps."
        ]},
        { title: "Unit 2: Mountains, Plateaus & Valleys", points: [
          "Northern Pakistan ranges: Himalayas, Karakoram (K2 — 8,611 m!) & Hindu Kush.",
          "Plateau = flat-topped high land (e.g., Potohar & Balochistan Plateaus).",
          "Rivers carve V-shaped valleys; Glaciers carve U-shaped valleys. Faults form Rift valleys."
        ]},
        { title: "Unit 3: Climatic Regions of the World", points: [
          "Weather = daily condition. Climate = 30+ years average pattern.",
          "Zones: Tropical (hot near Equator), Temperate (moderate), Polar (freezing).",
          "Monsoon winds bring heavy summer rains to Pakistan (can also cause floods)."
        ]},
        { title: "Unit 4: Forests of the World", points: [
          "Rainforest layers: Emergent (tallest), Canopy (thick roof), Understory & Forest floor. Amazon = largest.",
          "Pakistan's Changa Manga is a famous planted (man-made) forest; urban forests reduce city heat.",
          "Deforestation causes floods, soil erosion & global warming."
        ]},
        { title: "Unit 5: Natural Disasters", points: [
          "Floods are the MOST common natural disaster in Pakistan (monsoon + glacier melt).",
          "Pakistan sits on tectonic plate boundaries → frequent earthquakes.",
          "3 Rs to save nature: Reduce (kam use), Reuse (dobara use), Recycle (naya banana)."
        ]},
        { title: "Unit 6: Changing Earth & Human Activities", points: [
          "Weathering = breaking rock in place. Erosion = carrying it away (wind/water). Deposition = settling.",
          "Excessive deforestation & unplanned urbanization harm sustainable land use in Pakistan."
        ]}
      ],
      quiz: [
        { q: "Which layer of Earth is MOLTEN (liquid metal)?", ur: 'Pighli hui dhat (molten) wali layer?', opts: ["Crust", "Mantle", "Outer Core", "Inner Core"], a: 2, exp: "Outer Core is molten iron/nickel; Inner Core is solid due to huge pressure!" },
        { q: "Marble (found in Pakistan) is which type of rock?", ur: 'Heat aur pressure se banne wala rock?', opts: ["Igneous", "Sedimentary", "Metamorphic", "Plastic"], a: 2, exp: "Marble forms when limestone undergoes heat & pressure (Metamorphic)." },
        { q: "Glaciers carve which shape of valley?", ur: 'Ice glacier kis shakal ki valley banata hai?', opts: ["V-shaped", "U-shaped", "Z-shaped", "Flat only"], a: 1, exp: "Glaciers = U-shaped valleys; Rivers = V-shaped valleys." },
        { q: "Which mountain range contains K2 (second highest peak in world)?", ur: 'K2 Pakistan ke kis pahari silsilay mein hai?', opts: ["Alps", "Karakoram", "Andes", "Ural"], a: 1, exp: "K2 (8,611 m) stands in the Karakoram Range, Pakistan!" },
        { q: "Which layer of a rainforest forms a thick roof blocking sunlight?", ur: 'Rainforest ki chat (roof) layer?', opts: ["Forest floor", "Canopy", "Roots", "Desert"], a: 1, exp: "Emergent is tallest; Canopy forms the thick green roof!" },
        { q: "What is the biggest rainforest in the world?", ur: 'Duniya ka sab se bara rainforest?', opts: ["Changa Manga", "Amazon Rainforest", "Sahara", "Thar"], a: 1, exp: "The Amazon Rainforest in South America is the largest on Earth." },
        { q: "What does 'Reduce' mean in the 3 Rs?", ur: '3 Rs mein Reduce ka matlab?', opts: ["Throw more trash", "Use less & avoid waste", "Burn plastic", "Cut trees"], a: 1, exp: "Reduce = use less; Reuse = use again; Recycle = turn into new items." },
        { q: "When wind/water deposits soil in a new place, it is called:", ur: 'Mitti ka nayi jagah jama ho jana?', opts: ["Weathering", "Erosion", "Deposition", "Sublimation"], a: 2, exp: "Weathering (break) → Erosion (carry) → Deposition (drop/settle)." }
      ]
    },

    {
      id: "islamiat", name: "Islamiat (NBF)", icon: "🌙", color: "#00f0ff",
      desc: "Imaniyat, Arkan, Quran, Seerat (SAW), Akhlaq & Sahaba (RA)",
      chapters: [
        { title: "1. Imaniyat & Arkan-e-Islam", points: [
          "5 Pillars of Islam: 1. Shahadah (Tauheed & Risalat), 2. Salah (Namaz), 3. Zakat, 4. Sawm (Roza), 5. Hajj.",
          "Tauheed = belief in One Allah (SWT). Risalat = belief in Prophets (SAW is Khatam-un-Nabiyyin).",
          "Fundamental Beliefs include Allah, Angels (Farishte), Holy Books, Prophets, Day of Judgment & Taqdeer."
        ]},
        { title: "2. Holy Quran & Basic Facts", points: [
          "The Holy Quran has 114 Surahs and 30 Paras (Juz), revealed over ~23 years to Prophet Muhammad (SAW).",
          "First revelation (Wahi) = first 5 verses of Surah Al-Alaq (Iqra!) in Cave Hira.",
          "4 famous Holy Books: Taurat (Musa AS), Zaboor (Dawood AS), Injeel (Isa AS), Quran (Muhammad SAW)."
        ]},
        { title: "3. Seerat-un-Nabi (SAW) & Akhlaq", points: [
          "Prophet Muhammad (SAW) was called Al-Sadiq (Truthful) & Al-Ameen (Trustworthy) even before Nabuwwat.",
          "Key lessons: Truthfulness, Honesty, Sabr (patience), Forgiveness, Respect for parents & Kindness to neighbours.",
          "Huqooq-ul-Ibad = rights of fellow human beings (parents, elders, orphans, poor, neighbours)."
        ]},
        { title: "4. Sahaba Karam (RA) & Heroes", points: [
          "4 Khulafa-e-Rashideen: Hazrat Abu Bakr (RA), Hazrat Umar (RA), Hazrat Usman (RA), Hazrat Ali (RA).",
          "Key lesson from Sahaba (RA): sacrifice, unity, justice, simplicity & love for Allah and His Messenger (SAW)."
        ]}
      ],
      quiz: [
        { q: "How many Surahs are in the Holy Quran?", ur: 'Quran Majeed mein total kitni Suratein hain?', opts: ["30", "99", "114", "124"], a: 2, exp: "Quran Majeed has 114 Surahs and 30 Paras (Juz)." },
        { q: "Which angel brought Wahi (revelation) to Prophet Muhammad (SAW)?", ur: 'Wahi lane wale farishte ka naam?', opts: ["Hazrat Mikael (AS)", "Hazrat Jibreel (AS)", "Hazrat Israfeel (AS)", "Hazrat Izraeel (AS)"], a: 1, exp: "Hazrat Jibreel (AS) brought Allah's revelation to the Prophets." },
        { q: "The very first Wahi began with the word 'Iqra' in which Surah?", ur: 'Pehli Wahi kis Surah mein nazil hui?', opts: ["Surah Fatiha", "Surah Al-Alaq", "Surah Ikhlas", "Surah Yaseen"], a: 1, exp: "First 5 ayat of Surah Al-Alaq were revealed in Ghar-e-Hira." },
        { q: "Which title means 'The Trustworthy' given to Rasoolullah (SAW)?", ur: 'Amanatdar ka laqab?', opts: ["Al-Ameen", "Asadullah", "Farooq", "Zun-Noorain"], a: 0, exp: "Al-Sadiq = Truthful, Al-Ameen = Trustworthy." },
        { q: "How many pillars (Arkan) are in Islam?", ur: 'Islam ke bunyadi arkan kitne hain?', opts: ["3", "4", "5", "6"], a: 2, exp: "Shahadah, Salah, Zakat, Sawm & Hajj = 5 Pillars of Islam." },
        { q: "What does 'Huqooq-ul-Ibad' mean?", ur: 'Huqooq-ul-Ibad ka matlab?', opts: ["Rights of buildings", "Rights of fellow human beings", "Rules of sports", "Names of months"], a: 1, exp: "Islam strongly stresses fulfilling rights of parents, neighbours & poor." },
        { q: "Which Holy Book was revealed to Hazrat Dawood (AS)?", ur: 'Hazrat Dawood (AS) par kaunsi kitab nazil hui?', opts: ["Taurat", "Zaboor", "Injeel", "Quran"], a: 1, exp: "Taurat (Musa AS), Zaboor (Dawood AS), Injeel (Isa AS), Quran (SAW)." },
        { q: "Who was the SECOND Caliph (Khulafa-e-Rashideen)?", ur: 'Doosre Khalifa-e-Rashid kaun thay?', opts: ["Hazrat Abu Bakr (RA)", "Hazrat Umar Farooq (RA)", "Hazrat Usman (RA)", "Hazrat Ali (RA)"], a: 1, exp: "Order: Abu Bakr (RA) → Umar (RA) → Usman (RA) → Ali (RA)." }
      ]
    },

    {
      id: "urdu", name: "Urdu Adab & Qawaid", icon: "🇵🇰", color: "#ff99d6",
      desc: "Hamd, Naat, Ism/Fel/Harf, Wahid-Jama, Mutazad & Muhaware",
      chapters: [
        { title: "1. Asnaf-e-Nazm (Hamd & Naat)", points: [
          "Hamd: Woh nazm jis mein Allah Ta'ala ki tareef bayan ki jaye.",
          "Naat: Woh nazm jis mein Hazrat Muhammad (SAW) ki tareef bayan ki jaye.",
          "Nazm: Kisi ek khas unwan (topic) par likhi gayi shairi."
        ]},
        { title: "2. Kalma ki Aqsam (Ism, Fel, Harf)", points: [
          "Ism (Noun): Kisi shakhs, jagah ya cheez ka naam (e.g., Jawad, Islamabad, kitab).",
          "Fel (Verb): Jis lafz se kisi kaam ka karna ya hona zahir ho (e.g., parhna, khelna, likhna).",
          "Harf: Jo lafz akela maani na de balke do lafzon ko milaye (e.g., mein, par, se, ko, aur)."
        ]},
        { title: "3. Wahid / Jama & Muzakkar / Muannas", points: [
          "Wahid → Jama: Kitab → Kutub, Ilm → Uloom, Waqt → Auqaat, Haq → Huqooq, Amal → Aamaal.",
          "Muzakkar (Male) ↔ Muannas (Female): Ustad ↔ Ustani, Sher ↔ Sherni, Beta ↔ Beti, Baadshah ↔ Malka."
        ]},
        { title: "4. Alfaaz / Mutazad & Mutaradif", points: [
          "Mutazad (Opposites): Din ↔ Raat, Sach ↔ Jhoot, Roshni ↔ Andhera, Dost ↔ Dushman, Azaadi ↔ Ghulami.",
          "Mutaradif (Same meaning): Khushi = Musarrat, Aasman = Falak, Chaand = Mahtab, Suraj = Aftab."
        ]},
        { title: "5. Ahem Muhaware (Idioms)", points: [
          "Aankhon ka tara = Bohat pyara hona.",
          "Eent se eent bajana = Mukammal tabah kar dena.",
          "Baag baag hona = Bohat khush hona.",
          "Haath batana = Kisi ke kaam mein madad karna."
        ]}
      ],
      quiz: [
        { q: "Jis nazm mein Allah Ta'ala ki tareef ho usay kya kehte hain?", ur: 'Allah ki tareef wali nazm?', opts: ["Naat", "Hamd", "Marsia", "Qasida"], a: 1, exp: "Hamd = Allah ki tareef; Naat = Rasoolullah (SAW) ki tareef." },
        { q: "Jis nazm mein Rasoolullah (SAW) ki tareef ho usay kehte hain:", ur: 'Nabi (SAW) ki tareef wali nazm?', opts: ["Hamd", "Naat", "Ghazal", "Kahani"], a: 1, exp: "Naat mein Hazrat Muhammad (SAW) ki shaan bayan hoti hai." },
        { q: "Jumle 'Ali kitab parhta hai' mein lafz 'parhta' kya hai?", ur: 'Kaam (action) ko Urdu Qawaid mein kya kehte hain?', opts: ["Ism", "Fel", "Harf", "Jama"], a: 1, exp: "Parhna ek kaam hai, isliye ye Fel (Verb) hai." },
        { q: "'Kitab' ki sahi jama (plural) kya hai?", ur: 'Urdu adabi jama?', opts: ["Kitabein / Kutub", "Kitabiat", "Katib", "Maktab"], a: 0, exp: "Kitab ki jama Kutub (aur rozmarra mein Kitabein) hoti hai." },
        { q: "'Roshni' ka sahi mutazad (opposite) kya hai?", ur: 'Roshni ka ulta lafz?', opts: ["Ujala", "Andhera", "Subah", "Chamakta"], a: 1, exp: "Roshni ↔ Andhera (Mutazad)." },
        { q: "'Haq' ki sahi jama (plural) kya hai?", ur: 'Jaise Huqooq-ul-Ibad mein use hota hai!', opts: ["Haqeeqat", "Huqooq", "Haqdar", "Haqani"], a: 1, exp: "Haq ki jama Huqooq hoti hai." },
        { q: "Muhawara 'Aankhon ka tara' ka matlab kya hai?", ur: 'Rozana bolne wala pyara muhawara!', opts: ["Gussa hona", "Bohat pyara hona", "Door jana", "Khamosh rehna"], a: 1, exp: "Aankhon ka tara = bohat azeez / pyara hona." },
        { q: "'Muzakkar' lafz 'Sher' ka sahi 'Muannas' kya hai?", ur: 'Sher ka female lafz?', opts: ["Shair", "Sherni", "Shikari", "Billi"], a: 1, exp: "Sher (Muzakkar) ↔ Sherni (Muannas)." }
      ]
    }
  ]
};
