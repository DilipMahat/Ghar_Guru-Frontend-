/*
  PRACTICE QUESTION BANK (temporary, used only until the AI backend is connected).
  Each subject has 10 questions (3 easy, 4 medium, 3 hard).
  Each item: [difficulty 0-2, question, [4 options], index of correct option, short explanation]
    difficulty 0 = easy, 1 = medium, 2 = hard
  The subject names must match the list in src/data/subjects.js
*/
export const BANK = {
  Mathematics: [
    [0, "What is 7 × 8?", ["54", "56", "58", "64"], 1, "7 × 8 = 56."],
    [0, "What is 3/4 as a decimal?", ["0.25", "0.5", "0.75", "0.34"], 2, "3 ÷ 4 = 0.75."],
    [1, "Solve: 2x + 5 = 17. What is x?", ["5", "6", "7", "11"], 1, "2x = 12, so x = 6."],
    [1, "Area of a circle with radius 7 (take π = 22/7)?", ["44", "154", "22", "49"], 1, "π r² = 22/7 × 49 = 154."],
    [2, "The roots of x² − 5x + 6 = 0 are:", ["2 and 3", "−2 and −3", "1 and 6", "−1 and 6"], 0, "(x − 2)(x − 3) = 0."],
    [2, "Sum of the first 20 terms of the AP 2, 5, 8, ... is:", ["590", "610", "630", "1220"], 1, "a₂₀ = 59, so S = 20/2 × (2 + 59) = 610."],
  ],
  Science: [
    [0, "Which gas do plants take in for photosynthesis?", ["Oxygen", "Carbon dioxide", "Nitrogen", "Hydrogen"], 1, "Plants use CO₂ and sunlight to make food."],
    [0, "At sea level, water boils at:", ["90°C", "100°C", "110°C", "120°C"], 1, "The boiling point of water is 100°C."],
    [1, "The chemical formula of common salt is:", ["NaCl", "KCl", "NaOH", "CaCl₂"], 0, "Common salt is sodium chloride, NaCl."],
    [1, "A car travels 150 km in 3 hours. Its average speed is:", ["40 km/h", "45 km/h", "50 km/h", "60 km/h"], 2, "150 ÷ 3 = 50 km/h."],
    [2, "Which law says force = mass × acceleration?", ["Newton's first law", "Newton's second law", "Newton's third law", "Ohm's law"], 1, "That is Newton's second law of motion."],
    [2, "A 2 kg object moves at 3 m/s. Its kinetic energy is:", ["3 J", "6 J", "9 J", "18 J"], 2, "KE = ½ m v² = ½ × 2 × 9 = 9 J."],
  ],
  English: [
    [0, "Choose the correct word: She ___ to school every day.", ["go", "goes", "going", "gone"], 1, "With 'she' the verb takes -es: goes."],
    [0, "The plural of 'child' is:", ["childs", "childes", "children", "childrens"], 2, "Child has an irregular plural: children."],
    [1, "Choose the correct sentence.", ["He don't like tea.", "He doesn't like tea.", "He not like tea.", "He doesn't likes tea."], 1, "After 'doesn't' the verb stays in its base form."],
    [1, "The opposite of 'ancient' is:", ["old", "modern", "historic", "antique"], 1, "Modern is the opposite of ancient."],
    [2, "Figure of speech: 'The wind whispered through the trees.'", ["Simile", "Metaphor", "Personification", "Hyperbole"], 2, "The wind is given a human action (whispering)."],
    [2, "Choose the correct form: If I ___ you, I would apologise.", ["am", "was", "were", "be"], 2, "Unreal conditions use 'were'."],
  ],
  Nepali: [
    [0, "नेपालको राजधानी कुन हो?", ["पोखरा", "काठमाडौं", "ललितपुर", "विराटनगर"], 1, "नेपालको राजधानी काठमाडौं हो।"],
    [0, "'पानी' शब्दको अंग्रेजी अर्थ के हो?", ["Fire", "Water", "Wind", "Earth"], 1, "'पानी' को अंग्रेजी Water हो।"],
    [1, "'सूर्य' शब्दको पर्यायवाची शब्द कुन हो?", ["रवि", "चन्द्र", "तारा", "बादल"], 0, "'रवि' सूर्यको पर्यायवाची हो।"],
    [1, "'उज्यालो' शब्दको विपरीतार्थी शब्द कुन हो?", ["प्रकाश", "अँध्यारो", "घाम", "दिन"], 1, "'उज्यालो' को विपरीत 'अँध्यारो' हो।"],
    [2, "'घरको भित्ता सुन्दर छ।' वाक्यमा 'सुन्दर' कुन शब्दवर्ग हो?", ["नाम", "सर्वनाम", "विशेषण", "क्रिया"], 2, "'सुन्दर' ले भित्ताको विशेषता बताउँछ, त्यसैले विशेषण हो।"],
    [2, "'ऊ विद्यालय गयो।' वाक्यको काल कुन हो?", ["वर्तमान", "भूत", "भविष्यत्", "आज्ञार्थ"], 1, "'गयो' ले बितेको कामलाई जनाउँछ, त्यसैले भूतकाल हो।"],
  ],
  "Social Studies": [
    [0, "The highest mountain in the world is:", ["K2", "Kanchenjunga", "Mount Everest", "Lhotse"], 2, "Mount Everest is the highest."],
    [0, "Nepal's national animal is:", ["Tiger", "Cow", "Rhino", "Elephant"], 1, "The cow is Nepal's national animal."],
    [1, "The longest river in Nepal is:", ["Koshi", "Gandaki", "Karnali", "Bagmati"], 2, "The Karnali is the longest river in Nepal."],
    [1, "Nepal's current constitution was promulgated in:", ["2047 BS", "2062 BS", "2072 BS", "2075 BS"], 2, "It was promulgated on 3 Ashwin 2072 BS (2015 AD)."],
    [2, "The headquarters (capital) of Koshi Province is:", ["Dharan", "Biratnagar", "Itahari", "Damak"], 1, "Biratnagar is the capital of Koshi Province."],
    [2, "The Treaty of Sugauli (1816) was signed between Nepal and:", ["Tibet", "the British East India Company", "China", "France"], 1, "It ended the Anglo-Nepalese War."],
  ],
  Physics: [
    [0, "The SI unit of force is:", ["Joule", "Newton", "Watt", "Pascal"], 1, "Force is measured in newtons (N)."],
    [0, "Light travels fastest in:", ["water", "glass", "vacuum", "air"], 2, "Light is fastest in a vacuum."],
    [1, "A 5 kg body is pushed by a 20 N force. Its acceleration is:", ["2 m/s²", "4 m/s²", "5 m/s²", "100 m/s²"], 1, "a = F / m = 20 / 5 = 4 m/s²."],
    [1, "The SI unit of electric current is:", ["Volt", "Ampere", "Ohm", "Coulomb"], 1, "Current is measured in amperes (A)."],
    [2, "A stone is dropped from rest. After 3 s (g = 10 m/s²) its speed is:", ["10 m/s", "20 m/s", "30 m/s", "45 m/s"], 2, "v = g t = 10 × 3 = 30 m/s."],
    [2, "Work done by a 10 N force moving an object 5 m along the force:", ["2 J", "15 J", "50 J", "500 J"], 2, "W = F × d = 10 × 5 = 50 J."],
  ],
  Chemistry: [
    [0, "The chemical symbol for gold is:", ["Go", "Gd", "Au", "Ag"], 2, "Gold's symbol is Au."],
    [0, "Water is made of hydrogen and:", ["carbon", "oxygen", "nitrogen", "helium"], 1, "Water is H₂O: hydrogen and oxygen."],
    [1, "The atomic number of carbon is:", ["4", "6", "8", "12"], 1, "Carbon has 6 protons."],
    [1, "Which of these is an acid?", ["NaOH", "HCl", "NaCl", "KOH"], 1, "HCl is hydrochloric acid."],
    [2, "How many moles are in 36 g of water? (H = 1, O = 16)", ["1", "2", "3", "4"], 1, "Molar mass is 18 g/mol, so 36 ÷ 18 = 2."],
    [2, "In 2H₂ + O₂ → 2H₂O, how many water molecules form from 4 hydrogen molecules?", ["2", "3", "4", "8"], 2, "2 H₂ gives 2 H₂O, so 4 H₂ gives 4 H₂O."],
  ],
  Biology: [
    [0, "Which part of a plant makes food?", ["Root", "Stem", "Leaf", "Flower"], 2, "Leaves carry out photosynthesis."],
    [0, "How many chambers does the human heart have?", ["2", "3", "4", "5"], 2, "Two atria and two ventricles."],
    [1, "The basic unit of life is the:", ["tissue", "organ", "cell", "atom"], 2, "The cell is the basic unit of life."],
    [1, "Which blood cells help fight infection?", ["Red blood cells", "White blood cells", "Platelets", "Plasma"], 1, "White blood cells defend the body."],
    [2, "DNA is found mainly in the:", ["cell wall", "nucleus", "ribosome", "vacuole"], 1, "DNA is stored in the nucleus."],
    [2, "Which process releases energy from glucose in cells?", ["Photosynthesis", "Respiration", "Digestion", "Excretion"], 1, "Cellular respiration releases the energy."],
  ],
  Computer: [
    [0, "Which device is used to type text?", ["Mouse", "Keyboard", "Monitor", "Speaker"], 1, "The keyboard is the typing device."],
    [0, "CPU stands for:", ["Central Processing Unit", "Computer Personal Unit", "Central Program Unit", "Control Processing Unit"], 0, "CPU = Central Processing Unit."],
    [1, "Which of these is an operating system?", ["Chrome", "Windows", "Excel", "Python"], 1, "Windows is an operating system."],
    [1, "One byte equals how many bits?", ["4", "8", "16", "32"], 1, "1 byte = 8 bits."],
    [2, "The binary form of decimal 5 is:", ["100", "101", "110", "111"], 1, "5 = 4 + 1 = 101 in binary."],
    [2, "Which HTML tag makes the largest heading?", ["<h6>", "<h1>", "<head>", "<title>"], 1, "<h1> is the largest heading."],
  ],
  Accountancy: [
    [0, "The accounting equation is:", ["Assets = Liabilities + Capital", "Assets = Capital − Liabilities", "Capital = Assets + Liabilities", "Liabilities = Assets + Capital"], 0, "Assets = Liabilities + Capital."],
    [0, "Which of these is an asset?", ["Loan from bank", "Cash", "Salary payable", "Capital"], 1, "Cash is an asset."],
    [1, "In double-entry bookkeeping every transaction affects:", ["one account", "at least two accounts", "no account", "only cash"], 1, "Each transaction has a debit and a credit."],
    [1, "Goods bought for cash are debited to:", ["Cash A/c", "Purchases A/c", "Sales A/c", "Capital A/c"], 1, "Debit Purchases, credit Cash."],
    [2, "Opening capital Rs 50,000, profit Rs 10,000, drawings Rs 4,000. Closing capital is:", ["Rs 56,000", "Rs 64,000", "Rs 60,000", "Rs 44,000"], 0, "50,000 + 10,000 − 4,000 = 56,000."],
    [2, "Which of these is a real account?", ["Rent A/c", "Machinery A/c", "Ram's A/c", "Salary A/c"], 1, "Machinery is a real (asset) account."],
  ],
  Economics: [
    [0, "Money used to buy goods and services is called:", ["Barter", "Currency", "Tax", "Loan"], 1, "Currency is the money in use."],
    [0, "In economics, demand means:", ["only a wish to buy", "a wish to buy backed by the ability to pay", "supply", "production"], 1, "Demand needs both willingness and ability to pay."],
    [1, "If price rises and quantity demanded falls, this follows the:", ["Law of supply", "Law of demand", "Law of returns", "Law of cost"], 1, "That is the law of demand."],
    [1, "GDP stands for:", ["Gross Domestic Product", "General Domestic Price", "Gross Distribution Product", "Grand Domestic Production"], 0, "GDP = Gross Domestic Product."],
    [2, "If demand rises and supply stays the same, the equilibrium price will:", ["fall", "rise", "stay the same", "become zero"], 1, "More demand with the same supply pushes the price up."],
    [2, "Opportunity cost is:", ["the money price of a good", "the value of the next best alternative given up", "total cost of production", "profit"], 1, "It is what you give up when you choose."],
  ],
};

/* Four more questions for every subject, so each subject has 10 */
const MORE = {
  Mathematics: [
    [0, "What is 15 + 27?", ["32", "42", "43", "52"], 1, "15 + 27 = 42."],
    [1, "What is the value of 2³ + 3²?", ["13", "15", "17", "25"], 2, "8 + 9 = 17."],
    [1, "A shirt costs Rs 800. After a 25% discount its price is:", ["Rs 200", "Rs 600", "Rs 700", "Rs 750"], 1, "25% of 800 = 200, so 800 − 200 = 600."],
    [2, "If sin θ = 3/5 and θ is acute, then cos θ = ?", ["3/4", "4/5", "5/4", "4/3"], 1, "cos θ = √(1 − 9/25) = 4/5."],
  ],
  Science: [
    [0, "Which organ pumps blood around the body?", ["Lungs", "Heart", "Liver", "Kidney"], 1, "The heart pumps blood."],
    [1, "Which of these is a good conductor of electricity?", ["Wood", "Copper", "Rubber", "Plastic"], 1, "Metals such as copper conduct electricity well."],
    [1, "Water changing into vapour is called:", ["Condensation", "Evaporation", "Freezing", "Melting"], 1, "Liquid to vapour is evaporation."],
    [2, "Which of these is a chemical change?", ["Melting of ice", "Rusting of iron", "Dissolving sugar in water", "Boiling water"], 1, "Rusting forms a new substance (iron oxide)."],
  ],
  English: [
    [0, "Choose the correct article: ___ apple a day keeps the doctor away.", ["A", "An", "The", "No article"], 1, "'Apple' starts with a vowel sound, so we use 'An'."],
    [1, "The past tense of 'buy' is:", ["buyed", "bought", "boughten", "buys"], 1, "Buy → bought."],
    [1, "Which word is a synonym of 'happy'?", ["Sad", "Joyful", "Angry", "Tired"], 1, "Joyful means happy."],
    [2, "Passive voice of 'The teacher praised the student.':", ["The student praised the teacher.", "The student was praised by the teacher.", "The student is praised by the teacher.", "The teacher was praised by the student."], 1, "Past simple passive: was + past participle."],
  ],
  Nepali: [
    [0, "'फूल' शब्दको अंग्रेजी अर्थ के हो?", ["Flower", "Fruit", "Leaf", "Tree"], 0, "'फूल' को अंग्रेजी Flower हो।"],
    [1, "'विद्यालय' शब्दको अर्थ के हो?", ["अस्पताल", "पढ्ने ठाउँ", "बजार", "मन्दिर"], 1, "विद्यालय भनेको पढ्ने ठाउँ हो।"],
    [1, "'ठूलो' शब्दको विपरीतार्थी शब्द कुन हो?", ["अग्लो", "सानो", "मोटो", "लामो"], 1, "'ठूलो' को विपरीत 'सानो' हो।"],
    [2, "'किताबहरू' शब्दमा 'हरू' प्रत्ययले के जनाउँछ?", ["एकवचन", "बहुवचन", "लिङ्ग", "काल"], 1, "'हरू' ले बहुवचन जनाउँछ।"],
  ],
  "Social Studies": [
    [0, "How many provinces does Nepal have?", ["5", "6", "7", "8"], 2, "Nepal has 7 provinces."],
    [1, "Nepal's national flower is:", ["Lotus", "Rhododendron (Lali Gurans)", "Rose", "Marigold"], 1, "The rhododendron is the national flower."],
    [1, "Which is the largest ocean?", ["Atlantic", "Pacific", "Indian", "Arctic"], 1, "The Pacific Ocean is the largest."],
    [2, "The Mahendra Highway mainly runs through which region of Nepal?", ["Himalayan", "Hilly", "Terai", "Trans-Himalayan"], 2, "It runs east to west through the Terai."],
  ],
  Physics: [
    [0, "Which of these is a source of light?", ["Moon", "Sun", "Mirror", "Wall"], 1, "The Sun gives out its own light."],
    [1, "Which instrument measures temperature?", ["Barometer", "Thermometer", "Ammeter", "Voltmeter"], 1, "A thermometer measures temperature."],
    [1, "Speed = distance ÷ ?", ["mass", "time", "force", "area"], 1, "Speed is distance divided by time."],
    [2, "A 60 W bulb runs for 5 hours. The energy used is:", ["0.12 kWh", "0.3 kWh", "0.6 kWh", "3 kWh"], 1, "0.06 kW × 5 h = 0.3 kWh."],
  ],
  Chemistry: [
    [0, "Which of these is a metal?", ["Oxygen", "Iron", "Sulphur", "Nitrogen"], 1, "Iron is a metal."],
    [1, "The pH of pure water is:", ["0", "7", "10", "14"], 1, "Pure water is neutral, pH 7."],
    [1, "Which gas is given off when an acid reacts with a metal?", ["Oxygen", "Hydrogen", "Nitrogen", "Chlorine"], 1, "Acid + metal gives a salt and hydrogen."],
    [2, "A neutral sodium atom (atomic number 11) has how many electrons?", ["1", "8", "11", "23"], 2, "A neutral atom has as many electrons as protons."],
  ],
  Biology: [
    [0, "Which organ helps us breathe?", ["Stomach", "Lungs", "Liver", "Brain"], 1, "The lungs help us breathe."],
    [1, "Which vitamin do we mainly get from sunlight?", ["Vitamin A", "Vitamin C", "Vitamin D", "Vitamin K"], 2, "Sunlight helps the skin make vitamin D."],
    [1, "The green pigment in leaves is called:", ["Haemoglobin", "Chlorophyll", "Melanin", "Keratin"], 1, "Chlorophyll gives leaves their green colour."],
    [2, "How many pairs of chromosomes do humans have?", ["22", "23", "44", "46"], 1, "Humans have 23 pairs (46 chromosomes)."],
  ],
  Computer: [
    [0, "Which of these is an output device?", ["Keyboard", "Printer", "Mouse", "Scanner"], 1, "A printer outputs information on paper."],
    [1, "Which key deletes the character before the cursor?", ["Enter", "Backspace", "Shift", "Tab"], 1, "Backspace deletes to the left."],
    [1, "Which of these is a web browser?", ["Google Chrome", "Microsoft Word", "Windows", "Linux"], 0, "Google Chrome is a web browser."],
    [2, "URL stands for:", ["Uniform Resource Locator", "Universal Reading Link", "Unified Resource Line", "Uniform Reference Language"], 0, "URL = Uniform Resource Locator."],
  ],
  Accountancy: [
    [0, "Which of these is a liability?", ["Cash", "Creditors", "Building", "Stock"], 1, "Creditors are amounts the business owes."],
    [1, "Transactions are first recorded in the:", ["Ledger", "Journal", "Trial balance", "Balance sheet"], 1, "The journal is the book of original entry."],
    [1, "Sales less cost of goods sold gives:", ["Net profit", "Gross profit", "Capital", "Drawings"], 1, "Sales − cost of goods sold = gross profit."],
    [2, "A trial balance is prepared to check:", ["cash in hand", "the arithmetical accuracy of the ledger", "the profit of the business", "the value of stock"], 1, "Total debits should equal total credits."],
  ],
  Economics: [
    [0, "Which of these is a factor of production?", ["Labour", "Tax", "Interest only", "Loan"], 0, "Land, labour, capital and enterprise are the factors."],
    [1, "A market with only one seller is called:", ["Monopoly", "Oligopoly", "Perfect competition", "Duopoly"], 0, "One seller means monopoly."],
    [1, "Which of these is a direct tax?", ["Income tax", "VAT", "Customs duty", "Excise duty"], 0, "Income tax is paid directly by the earner."],
    [2, "Price rises 10% and quantity demanded falls 20%. Demand is:", ["Inelastic", "Elastic", "Unit elastic", "Perfectly elastic"], 1, "Elasticity = 20 ÷ 10 = 2, greater than 1, so demand is elastic."],
  ],
};
for (const [subject, items] of Object.entries(MORE)) BANK[subject].push(...items);
