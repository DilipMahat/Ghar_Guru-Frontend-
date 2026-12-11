/*
  CLASS-BASED QUESTION BANK (temporary, until the AI backend is connected).
  Questions are written for the Nepal school syllabus and are medium to hard.

  CLASS_BANK[band][subject] = [ [difficulty, question, [4 options], index of correct option, explanation], ... ]
    band: junior (Class 6-8) | see (Class 9-10) | plus2 (Class 11-12)
    difficulty: 1 = medium, 2 = hard

  Mathematics and numeric Science / Physics / Chemistry / Accountancy / Economics questions
  are made fresh each time by src/data/generators.js.
*/
export const CLASS_BANK = {
  /* ───────────── Class 6 to 8 ───────────── */
  junior: {
    Science: [
      [2, "A solid has a mass of 240 g and a volume of 80 cm³. Water has a density of 1 g/cm³. What happens when it is placed in water?", ["It floats, because its density is 0.33 g/cm³", "It sinks, because its density is 3 g/cm³", "It floats, because its density is 3 g/cm³", "It sinks, because its density is 0.33 g/cm³"], 1, "Density = 240 ÷ 80 = 3 g/cm³, which is more than 1 g/cm³, so it sinks."],
      [1, "Which of these is a CHEMICAL change?", ["Melting of ice", "Dissolving sugar in water", "Rusting of iron", "Breaking a glass"], 2, "Rusting forms a new substance (iron oxide), so it is a chemical change."],
      [2, "Which part of a flower develops into the fruit after fertilisation?", ["Stamen", "Ovary", "Petal", "Sepal"], 1, "The ovary grows into the fruit and the ovules become seeds."],
      [1, "In the food chain grass → grasshopper → frog → snake, the frog is a:", ["Producer", "Primary consumer", "Secondary consumer", "Decomposer"], 2, "The grasshopper eats grass (primary consumer), so the frog that eats the grasshopper is a secondary consumer."],
      [2, "A metal spoon left in hot tea becomes hot at the other end. Heat travels along the spoon by:", ["Convection", "Radiation", "Conduction", "Evaporation"], 2, "In solids, heat is transferred by conduction."],
      [1, "To separate common salt from its solution in water, the best method is:", ["Filtration", "Evaporation", "Magnetic separation", "Winnowing"], 1, "Evaporation removes the water and leaves the salt behind."],
      [2, "Sound cannot travel through:", ["Water", "Steel", "Air", "A vacuum"], 3, "Sound needs a material medium to travel; it cannot pass through a vacuum."],
      [2, "An acid turns blue litmus paper:", ["Red", "Green", "Yellow", "Colourless"], 0, "Acids turn blue litmus paper red."],
      [1, "Which instrument is connected in series in an electric circuit to measure current?", ["Voltmeter", "Ammeter", "Thermometer", "Barometer"], 1, "An ammeter is connected in series with the part of the circuit being measured."],
    ],
    English: [
      [2, "Choose the sentence that is in the passive voice.", ["The teacher praised the students.", "The students were praised by the teacher.", "The students praise the teacher.", "The teacher will praise the students."], 1, "'were praised by' is a passive construction."],
      [2, "Choose the correct reported speech: He said, \"I am reading a book.\"", ["He said that he is reading a book.", "He said that he was reading a book.", "He said that I was reading a book.", "He said that he had read a book."], 1, "In indirect speech, 'am reading' changes to 'was reading'."],
      [1, "Choose the correct preposition: She is very good ___ mathematics.", ["in", "at", "on", "for"], 1, "We say 'good at' a subject."],
      [2, "Identify the figure of speech: 'He is as brave as a lion.'", ["Metaphor", "Simile", "Personification", "Hyperbole"], 1, "A comparison using 'as ... as' is a simile."],
      [2, "Which word is closest in meaning to 'diligent'?", ["Lazy", "Hard-working", "Careless", "Clever"], 1, "Diligent means hard-working."],
      [2, "Fill in the blank: Neither of the two boys ___ present.", ["were", "are", "was", "have been"], 2, "'Neither' takes a singular verb, so 'was'."],
      [1, "Choose the correct form: If it rains tomorrow, we ___ the picnic.", ["cancel", "will cancel", "would cancel", "cancelled"], 1, "First conditional: if + present simple, will + base verb."],
      [2, "The word 'unbelievable' is made from:", ["a suffix only", "a prefix only", "a prefix and a suffix", "neither"], 2, "un- (prefix) + believe + -able (suffix)."],
      [2, "Choose the correctly punctuated sentence.", ["Its a lovely day, isnt it?", "It's a lovely day, isn't it?", "Its a lovely day, isn't it", "It's a lovely day isn't it?"], 1, "The apostrophes in 'It's' and 'isn't' and the comma before the tag question are needed."],
    ],
    Nepali: [
      [2, "'विद्यालय' शब्दको सन्धि विच्छेद कुन हो?", ["विद्या + आलय", "विद्या + लय", "विद् + यालय", "विद्य + आलय"], 0, "विद्या + आलय = विद्यालय (दीर्घ सन्धि)।"],
      [1, "'उन्नति' शब्दको विपरीतार्थी शब्द कुन हो?", ["प्रगति", "अवनति", "विकास", "सफलता"], 1, "'उन्नति' को विपरीत 'अवनति' हो।"],
      [2, "'आँखामा छारो हाल्नु' भन्ने उखानको अर्थ के हो?", ["धोका दिनु", "आँखा सफा गर्नु", "आँखा दुखाउनु", "खेल खेल्नु"], 0, "'आँखामा छारो हाल्नु' को अर्थ धोका दिनु हो।"],
      [2, "'ऊ किताब पढ्दैछ।' यस वाक्यको काल कुन हो?", ["सामान्य वर्तमान", "अपूर्ण वर्तमान", "भूतकाल", "भविष्यत् काल"], 1, "'पढ्दैछ' ले काम भइरहेको जनाउँछ, त्यसैले अपूर्ण वर्तमान काल हो।"],
      [2, "'गुरुले चेलालाई पढाउनुभयो।' यस वाक्यमा कर्ता कुन हो?", ["चेलालाई", "पढाउनुभयो", "गुरुले", "वाक्य"], 2, "काम गर्ने व्यक्ति 'गुरुले' कर्ता हो।"],
      [2, "तलकामध्ये शुद्ध शब्द कुन हो?", ["विश्वास", "बिश्वास", "विश्बास", "विस्वास"], 0, "शुद्ध रूप 'विश्वास' हो।"],
      [1, "'केटा' शब्दको बहुवचन रूप कुन हो?", ["केटाहरू", "केटीहरू", "केटाले", "केटो"], 0, "'हरू' थपेर बहुवचन बनाइन्छ।"],
    ],
    "Social Studies": [
      [2, "Which is the correct order of Nepal's regions from south to north?", ["Himal, Pahad, Terai", "Terai, Pahad, Himal", "Pahad, Terai, Himal", "Terai, Himal, Pahad"], 1, "From south to north: Terai, Hilly (Pahad) region, Himalayan region."],
      [1, "How many provinces does Nepal have under the present constitution?", ["5", "6", "7", "8"], 2, "Nepal has 7 provinces."],
      [1, "Who started the unification of Nepal in the 18th century?", ["Jung Bahadur Rana", "Prithvi Narayan Shah", "King Tribhuvan", "King Mahendra"], 1, "Prithvi Narayan Shah led the unification of Nepal."],
      [2, "Kechana Kawal, Nepal's lowest point, is in which district?", ["Jhapa", "Morang", "Sunsari", "Kailali"], 0, "Kechana Kawal in Jhapa (about 60 m) is the lowest point of Nepal."],
      [2, "Which of the following is a renewable source of energy?", ["Coal", "Petroleum", "Hydropower", "Natural gas"], 2, "Flowing water is renewable; coal, petroleum and gas are not."],
      [2, "Under Nepal's constitution, who is the head of the State?", ["Prime Minister", "President", "Chief Justice", "Speaker"], 1, "The President is the head of state; the Prime Minister leads the government."],
      [1, "Lumbini, the birthplace of Lord Buddha, lies in which province?", ["Gandaki", "Lumbini", "Koshi", "Sudurpashchim"], 1, "Lumbini is in Rupandehi district, Lumbini Province."],
      [2, "On a map, the scale is 1 cm = 5 km. Two towns are 6 cm apart on the map. What is the real distance?", ["11 km", "30 km", "1.2 km", "56 km"], 1, "6 × 5 = 30 km."],
    ],
  },

  /* ───────────── SEE: Class 9 to 10 ───────────── */
  see: {
    Science: [
      [2, "Which gas is released when dilute hydrochloric acid reacts with zinc?", ["Oxygen", "Carbon dioxide", "Hydrogen", "Chlorine"], 2, "Zn + 2HCl → ZnCl₂ + H₂."],
      [2, "The valency of carbon in methane (CH₄) is:", ["1", "2", "3", "4"], 3, "Carbon shares four electrons with four hydrogen atoms, so its valency is 4."],
      [2, "Which type of mirror is used as a rear-view mirror in vehicles?", ["Plane", "Concave", "Convex", "Cylindrical"], 2, "A convex mirror gives a wide field of view and an erect, smaller image."],
      [2, "Which hormone controls the level of sugar in the blood?", ["Thyroxine", "Insulin", "Adrenaline", "Oestrogen"], 1, "Insulin lowers blood sugar."],
      [2, "The SI unit of power is:", ["Joule", "Watt", "Newton", "Pascal"], 1, "Power = work ÷ time, measured in watts."],
      [2, "An element has atomic number 11. Its electronic configuration is:", ["2, 8, 1", "2, 8, 2", "2, 1, 8", "2, 9"], 0, "11 electrons fill the shells as 2, 8, 1."],
      [2, "Which of the following is a function of the kidney?", ["Digestion of fats", "Filtering blood and removing urea", "Making bile", "Gas exchange"], 1, "The kidneys filter blood and remove wastes such as urea."],
      [2, "The splitting of a heavy nucleus into lighter nuclei with the release of energy is called:", ["Nuclear fusion", "Nuclear fission", "Ionisation", "Radioactivity"], 1, "That process is nuclear fission."],
    ],
    English: [
      [2, "Choose the correct option: Had I known about the meeting, I ___ there.", ["will be", "would have been", "would be", "had been"], 1, "Third conditional: had + past participle, would have + past participle."],
      [2, "Choose the correct passive: 'They are building a new bridge.'", ["A new bridge is built by them.", "A new bridge is being built by them.", "A new bridge was being built by them.", "A new bridge has been built by them."], 1, "Present continuous passive: is/are being + past participle."],
      [2, "Fill in the blank: Each of the girls ___ given a prize.", ["were", "was", "are", "have been"], 1, "'Each' takes a singular verb."],
      [2, "Choose the word closest in meaning to 'ephemeral':", ["Eternal", "Short-lived", "Powerful", "Ancient"], 1, "Ephemeral means lasting for a very short time."],
      [2, "Which of the following is a complex sentence?", ["She sang and he danced.", "Although it rained, we went out.", "I like tea.", "Open the door."], 1, "It has a subordinate clause ('Although it rained') and a main clause."],
      [2, "Choose the correct indirect speech: She said to me, \"Where do you live?\"", ["She asked me where I lived.", "She asked me where do I live.", "She told me where I live.", "She asked me where I live?"], 0, "In reported questions the word order is that of a statement and the tense moves back."],
      [2, "The idiom 'to burn the midnight oil' means:", ["to waste fuel", "to work late into the night", "to start a fire", "to be very angry"], 1, "It means to study or work late at night."],
      [2, "Choose the correct sentence.", ["He suggested me to go.", "He suggested that I go.", "He suggested me going.", "He suggest I to go."], 1, "'suggest that + subject + base verb' is correct."],
    ],
    Nepali: [
      [2, "'नीलकण्ठ' शब्दमा कुन समास छ?", ["तत्पुरुष", "बहुव्रीहि", "द्वन्द्व", "द्विगु"], 1, "'नीलो छ कण्ठ जसको' अर्थात् शिव। अन्य पदलाई जनाउने भएकाले बहुव्रीहि समास हो।"],
      [2, "'सूर्योदय' शब्दको सन्धि विच्छेद कुन हो?", ["सूर्य + उदय", "सूर्या + उदय", "सूरि + उदय", "सूर्यो + दय"], 0, "सूर्य + उदय = सूर्योदय (गुण सन्धि: अ + उ = ओ)।"],
      [2, "'उनको मुख चन्द्रमा हो।' वाक्यमा कुन अलङ्कार छ?", ["उपमा", "रूपक", "अनुप्रास", "यमक"], 1, "उपमेय र उपमानलाई एउटै मानिएकाले रूपक अलङ्कार हो।"],
      [1, "नेपाली साहित्यमा 'आदिकवि' भनेर कसलाई चिनिन्छ?", ["लेखनाथ पौड्याल", "भानुभक्त आचार्य", "लक्ष्मीप्रसाद देवकोटा", "सिद्धिचरण श्रेष्ठ"], 1, "भानुभक्त आचार्यलाई आदिकवि भनिन्छ।"],
      [2, "लक्ष्मीप्रसाद देवकोटाले रचेको महाकाव्य कुन हो?", ["मुनामदन", "शाकुन्तल", "बसाइँ", "सेतो बाघ"], 1, "'शाकुन्तल' देवकोटाको महाकाव्य हो। 'मुनामदन' खण्डकाव्य हो।"],
      [1, "'अ' उपसर्ग लागेर बनेको शब्द कुन हो?", ["अज्ञान", "ज्ञानी", "ज्ञानमा", "ज्ञानले"], 0, "'अ' + ज्ञान = अज्ञान।"],
      [2, "'अपराह्न' शब्दको अर्थ के हो?", ["बिहान", "दिउँसो पछिको समय", "मध्यरात", "सूर्योदय"], 1, "'अपराह्न' भनेको मध्याह्न पछिको समय हो।"],
      [2, "तलको कुन वाक्य शुद्ध छ?", ["मैले उनलाई देखेँ।", "मैले उनीलाई देखे।", "म उनलाई देखे।", "मैलै उनलाई देखेँ।"], 0, "'मैले उनलाई देखेँ।' शुद्ध वाक्य हो।"],
    ],
    "Social Studies": [
      [2, "Nepal's present constitution was promulgated on:", ["3 Ashwin 2072 BS", "3 Ashwin 2062 BS", "15 Magh 2063 BS", "7 Falgun 2007 BS"], 0, "It was promulgated on 3 Ashwin 2072 BS (20 September 2015)."],
      [2, "Which is the longest river within Nepal?", ["Koshi", "Karnali", "Gandaki", "Mahakali"], 1, "The Karnali is the longest river in Nepal."],
      [2, "Which province has Biratnagar as its capital?", ["Madhesh", "Bagmati", "Koshi", "Gandaki"], 2, "Biratnagar is the capital of Koshi Province."],
      [2, "The Treaty of Sugauli (1816) was signed between Nepal and:", ["Tibet", "the British East India Company", "China", "France"], 1, "It ended the Anglo-Nepalese War and fixed new borders."],
      [2, "Which region covers the largest part of Nepal's area?", ["Terai", "Hilly (Pahad) region", "Himalayan region", "Inner Terai"], 1, "The Hilly region covers about 68% of Nepal."],
      [2, "Which of the following is a fundamental right in the Constitution of Nepal?", ["Right to free basic education", "Right to a government job", "Right to a free house", "Right to own a vehicle"], 0, "Basic education is guaranteed as free and compulsory."],
      [2, "The Rana regime in Nepal ended after the revolution of:", ["2007 BS", "2046 BS", "2062 BS", "1990 BS"], 0, "The 2007 BS revolution ended Rana rule."],
      [2, "Which is a main reason for migration from villages to cities in Nepal?", ["Better jobs, schools and health services", "More farmland in cities", "Lower population in cities", "Cheaper land in cities"], 0, "People move for jobs, education and health care."],
    ],
    Computer: [
      [2, "Which of the following is volatile memory?", ["ROM", "RAM", "Hard disk", "CD-ROM"], 1, "RAM loses its content when the power is off."],
      [2, "1 kilobyte (KB) is equal to:", ["1000 bits", "1024 bytes", "1024 bits", "100 bytes"], 1, "1 KB = 1024 bytes."],
      [2, "What is the binary form of the decimal number 13?", ["1011", "1101", "1110", "1001"], 1, "13 = 8 + 4 + 1 = 1101."],
      [2, "Which of the following is an operating system?", ["MS Word", "Linux", "Google Chrome", "Photoshop"], 1, "Linux is an operating system."],
      [2, "In a spreadsheet, the cell reference $A$1 is called:", ["Relative", "Absolute", "Mixed", "Circular"], 1, "A $ before both the column and row makes it an absolute reference."],
      [2, "Which HTML tag makes the largest heading?", ["<h6>", "<head>", "<h1>", "<heading>"], 2, "<h1> is the largest heading tag."],
      [2, "Which of the following is a cyber crime?", ["Using antivirus software", "Hacking someone's account", "Backing up data", "Updating software"], 1, "Unauthorised access to an account is a cyber crime."],
      [2, "In which network topology are all computers connected to a central hub or switch?", ["Bus", "Ring", "Star", "Mesh"], 2, "That is the star topology."],
      [2, "Add in binary: 1011 + 0110 =", ["10001", "10011", "10101", "11001"], 0, "11 + 6 = 17, which is 10001 in binary."],
    ],
  },

  /* ───────────── +2: Class 11 to 12 ───────────── */
  plus2: {
    English: [
      [2, "Choose the correct sentence: By next year, she ___ her degree.", ["will complete", "will have completed", "has completed", "is completing"], 1, "Future perfect: will have + past participle."],
      [2, "Choose the sentence with correct subject-verb agreement.", ["The news are good.", "The news is good.", "The news were good.", "The news be good."], 1, "'News' is uncountable and takes a singular verb."],
      [2, "The word 'benevolent' is closest in meaning to:", ["kind", "hostile", "boastful", "cunning"], 0, "Benevolent means well-meaning and kind."],
      [2, "Which of these is an example of an oxymoron?", ["Deafening silence", "Silver moon", "Quick as lightning", "The sea roared"], 0, "An oxymoron joins contradictory words, as in 'deafening silence'."],
      [2, "Choose the correct form: She prefers tea ___ coffee.", ["than", "to", "from", "over than"], 1, "We say 'prefer ... to ...'."],
      [2, "In the sentence 'Having finished his work, he went home.', the words 'Having finished his work' form a:", ["participle phrase", "gerund phrase", "infinitive phrase", "noun clause"], 0, "It is a perfect participle phrase describing 'he'."],
      [2, "Which word is spelled correctly?", ["Accomodate", "Accommodate", "Acommodate", "Acomodate"], 1, "'Accommodate' has a double c and a double m."],
      [2, "Choose the best connector: He worked hard; ___, he failed the exam.", ["therefore", "however", "moreover", "because"], 1, "'However' shows contrast."],
    ],
    Nepali: [
      [2, "'कवि शिरोमणि' उपाधि कसलाई दिइएको हो?", ["लेखनाथ पौड्याल", "भानुभक्त आचार्य", "लक्ष्मीप्रसाद देवकोटा", "माधव घिमिरे"], 0, "लेखनाथ पौड्यालले 'कवि शिरोमणि' उपाधि पाएका हुन्।"],
      [2, "'मुनामदन' खण्डकाव्यका रचनाकार को हुन्?", ["भानुभक्त आचार्य", "लक्ष्मीप्रसाद देवकोटा", "लेखनाथ पौड्याल", "बालकृष्ण सम"], 1, "'मुनामदन' लक्ष्मीप्रसाद देवकोटाको रचना हो।"],
      [2, "'शिरीषको फूल' उपन्यासकी लेखिका को हुन्?", ["पारिजात", "गोमा", "सरस्वती प्रतीक्षा", "अमर न्यौपाने"], 0, "'शिरीषको फूल' पारिजातको उपन्यास हो।"],
      [2, "'बसाइँ' उपन्यासका लेखक को हुन्?", ["पारिजात", "लिलबहादुर क्षेत्री", "बिपी कोइराला", "धरणीधर कोइराला"], 1, "'बसाइँ' लिलबहादुर क्षेत्रीको उपन्यास हो।"],
      [2, "भानुभक्त आचार्यले कुन ग्रन्थलाई नेपालीमा अनुवाद गरेका हुन्?", ["महाभारत", "रामायण", "गीता", "उपनिषद्"], 1, "उनले वाल्मीकि रामायणलाई नेपाली भाषामा उतारे।"],
      [2, "'मनोरथ' शब्दको सन्धि विच्छेद कुन हो?", ["मन + रथ", "मनस् + रथ", "मनो + रथ", "मना + रथ"], 1, "मनस् + रथ = मनोरथ (विसर्ग सन्धि)।"],
      [2, "'विद्यार्थी' शब्दमा कुन सन्धि छ?", ["दीर्घ सन्धि", "गुण सन्धि", "वृद्धि सन्धि", "यण सन्धि"], 0, "विद्या + अर्थी = विद्यार्थी (आ + अ = आ, दीर्घ सन्धि)।"],
      [2, "'उपसर्ग' भनेको के हो?", ["शब्दको अगाडि लाग्ने अंश", "शब्दको पछाडि लाग्ने अंश", "दुई शब्द जोडिने प्रक्रिया", "वाक्यको अन्त्य चिह्न"], 0, "शब्दको अगाडि जोडिएर नयाँ अर्थ दिने अंश उपसर्ग हो।"],
    ],
    Biology: [
      [2, "Which organelle is known as the 'powerhouse of the cell'?", ["Ribosome", "Mitochondrion", "Golgi body", "Lysosome"], 1, "Mitochondria release energy (ATP) through respiration."],
      [2, "In which phase of mitosis do the chromosomes line up at the equator of the cell?", ["Prophase", "Metaphase", "Anaphase", "Telophase"], 1, "Chromosomes align at the equatorial plate in metaphase."],
      [2, "Which enzyme unwinds the DNA double helix during replication?", ["DNA ligase", "Helicase", "DNA polymerase", "Primase"], 1, "Helicase breaks the hydrogen bonds and unwinds DNA."],
      [2, "How many chromosomes are present in a normal human gamete?", ["46", "23", "44", "22"], 1, "A gamete is haploid, so it has 23 chromosomes."],
      [2, "Which blood group is the universal donor?", ["AB positive", "O negative", "A positive", "B negative"], 1, "O negative red cells have no A, B or Rh antigens."],
      [2, "In a cross between two heterozygous tall plants (Tt × Tt), the phenotypic ratio is:", ["1 : 1", "3 : 1", "1 : 2 : 1", "9 : 3 : 3 : 1"], 1, "Three tall to one dwarf."],
      [2, "The light reactions of photosynthesis take place in the:", ["Stroma", "Thylakoid membrane", "Mitochondrial matrix", "Cytoplasm"], 1, "Light reactions occur on the thylakoid membranes of the chloroplast."],
      [2, "Which hormone increases water reabsorption in the kidney tubules?", ["ADH", "Insulin", "Thyroxine", "Glucagon"], 0, "Antidiuretic hormone (ADH) increases water reabsorption."],
    ],
    Computer: [
      [2, "What is the output of the C statement: printf(\"%d\", 7 / 2);", ["3.5", "3", "4", "3.0"], 1, "Both operands are integers, so integer division gives 3."],
      [2, "Which SQL command removes all rows from a table but keeps the table structure?", ["DROP", "TRUNCATE", "REMOVE", "ALTER"], 1, "TRUNCATE removes all rows and keeps the table."],
      [2, "Which normal form removes partial dependency?", ["1NF", "2NF", "3NF", "BCNF"], 1, "2NF removes partial dependency on part of a composite key."],
      [2, "Which layer of the OSI model is responsible for routing packets?", ["Data link", "Network", "Transport", "Session"], 1, "The network layer handles logical addressing and routing."],
      [2, "How many bits are there in an IPv4 address?", ["16", "32", "64", "128"], 1, "An IPv4 address has 32 bits."],
      [2, "Which loop in C always runs its body at least once?", ["for", "while", "do-while", "none of these"], 2, "A do-while loop tests its condition after the body."],
      [2, "A primary key:", ["can contain NULL values", "uniquely identifies each record", "can have duplicate values", "is always a foreign key"], 1, "A primary key is unique and cannot be NULL."],
      [2, "Which of these is NOT a valid data type in C?", ["int", "float", "real", "char"], 2, "'real' is not a C data type."],
      [2, "The binary equivalent of the hexadecimal number 2F is:", ["101111", "100111", "101011", "110111"], 0, "2F = 47 in decimal, which is 101111."],
    ],
    Economics: [
      [2, "When income rises, the demand for a good falls. The good is called:", ["a normal good", "an inferior good", "a luxury good", "a public good"], 1, "Demand for an inferior good falls as income rises."],
      [2, "Which is a feature of a perfectly competitive market?", ["A single seller", "Homogeneous (identical) products", "Product differentiation", "Barriers to entry"], 1, "All sellers sell identical products."],
      [2, "GDP at market price minus depreciation gives:", ["NNP at market price", "GNP", "NDP at market price", "Personal income"], 2, "GDP − depreciation = NDP at market price."],
      [2, "Which tool does a central bank use to control the money supply?", ["Bank rate", "Land revenue", "Excise duty", "Customs duty"], 0, "Changing the bank rate affects credit and money supply."],
      [2, "The law of diminishing marginal utility says that:", ["marginal utility falls as more units are consumed", "marginal utility rises with consumption", "total utility always falls", "price falls as demand rises"], 0, "Each extra unit gives less additional satisfaction."],
      [1, "Nepal's central bank is:", ["Nepal Rastra Bank", "Rastriya Banijya Bank", "Nepal Bank Limited", "Agricultural Development Bank"], 0, "Nepal Rastra Bank is the central bank."],
    ],
    Chemistry: [
      [2, "Which of the following has the highest electronegativity?", ["Cl", "F", "O", "N"], 1, "Fluorine is the most electronegative element."],
      [2, "The shape of the NH₃ molecule is:", ["Linear", "Trigonal planar", "Trigonal pyramidal", "Tetrahedral"], 2, "Three bond pairs and one lone pair give a trigonal pyramidal shape."],
      [2, "The hybridisation of carbon in methane is:", ["sp", "sp²", "sp³", "sp³d"], 2, "Carbon forms four sigma bonds, so it is sp³ hybridised."],
      [1, "The IUPAC name of CH₃–CH₂–OH is:", ["Methanol", "Ethanol", "Propanol", "Ethanal"], 1, "Two carbons and an –OH group make ethanol."],
      [2, "For N₂ + 3H₂ ⇌ 2NH₃, increasing the pressure shifts the equilibrium:", ["towards the reactants", "towards the products", "nowhere", "towards nitrogen only"], 1, "There are fewer gas moles on the product side, so the equilibrium moves forward."],
      [2, "The oxidation number of Mn in KMnO₄ is:", ["+2", "+4", "+6", "+7"], 3, "+1 + x + 4(−2) = 0, so x = +7."],
    ],
    Physics: [
      [1, "Which of the following is a vector quantity?", ["Speed", "Distance", "Displacement", "Energy"], 2, "Displacement has both magnitude and direction."],
      [2, "The dimensional formula of force is:", ["[MLT⁻¹]", "[MLT⁻²]", "[ML²T⁻²]", "[ML⁻¹T⁻²]"], 1, "Force = mass × acceleration = M × LT⁻²."],
      [2, "In Young's double-slit experiment, bright fringes form where the path difference is:", ["(n + ½)λ", "nλ", "λ/2 only", "zero only"], 1, "Constructive interference needs a path difference of nλ."],
      [2, "The induced emf equals the negative rate of change of magnetic flux. This is:", ["Coulomb's law", "Faraday's law with Lenz's law", "Ohm's law", "Ampere's law"], 1, "That is the Faraday–Lenz law."],
      [2, "The escape velocity from the Earth's surface is about:", ["7.9 km/s", "11.2 km/s", "3 × 10⁸ m/s", "9.8 km/s"], 1, "The escape velocity of Earth is about 11.2 km/s."],
      [2, "A p-n junction diode in forward bias:", ["has a wide depletion region", "conducts current easily", "blocks all current", "acts as an insulator"], 1, "Forward bias narrows the depletion region and current flows."],
    ],
    Accountancy: [
      [1, "The accounting equation is:", ["Assets = Liabilities + Capital", "Assets = Capital − Liabilities", "Liabilities = Assets + Capital", "Capital = Assets + Liabilities"], 0, "Assets = Liabilities + Capital."],
      [2, "Which of the following is a nominal account?", ["Cash account", "Rent paid account", "Building account", "Capital account"], 1, "Expenses and incomes such as rent paid are nominal accounts."],
      [2, "'Debit the receiver, credit the giver' is the rule for:", ["personal accounts", "real accounts", "nominal accounts", "all accounts"], 0, "That is the golden rule for personal accounts."],
      [2, "In the Trading Account, closing stock is shown on the:", ["debit side", "credit side", "neither side", "both sides"], 1, "Closing stock is shown on the credit side (or deducted from cost of goods sold)."],
      [2, "Which of the following is a current liability?", ["Bank loan repayable in 5 years", "Outstanding salary", "Land", "Debentures"], 1, "Outstanding salary is due within the year."],
      [2, "A trial balance agrees when:", ["total assets equal total liabilities", "total debits equal total credits", "profit equals loss", "cash equals bank"], 1, "A trial balance agrees when the debit and credit totals are equal."],
    ],
  },
};
