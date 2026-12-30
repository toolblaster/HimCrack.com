/* ==========================================================================
   HimCrack English Grammar Tap/Hover Glossary (grammar-glossary.js)
   Shared across all subject-quiz/english/*.html pages.
   Adds clean dotted underlines to difficult & medium grammar terms (once per
   rule/card so reading stays uncluttered) with instant Hindi + example tooltips.
   ========================================================================== */
(function () {
    "use strict";

    // Dictionary: [regex pattern (case-insensitive, word-bounded), title, Hindi meaning, short example]
    var GLOSSARY = [
        // --- High-Priority Jargon (Difficult) ---
        // --- Verb Form Codes (V1–V5) ---
        ["v1", "V1 (Base Form)", "क्रिया का पहला/मूल रूप — Simple Present (I/you/we/they), modals व to+V1 के साथ प्रयुक्त।", "go, play, write, eat"],
        ["v2", "V2 (Past Form)", "क्रिया का दूसरा रूप — केवल Simple Past सकारात्मक वाक्यों में प्रयुक्त।", "went, played, wrote, ate"],
        ["v3", "V3 (Past Participle)", "क्रिया का तीसरा रूप — Perfect tenses (has/have/had) और हर Passive Voice वाक्य में अनिवार्य।", "gone, played, written, eaten"],
        ["v4", "V4 (-ing Form)", "क्रिया का -ing रूप (Present Participle) — Continuous tenses व Gerund में प्रयुक्त।", "going, playing, writing, eating"],
        ["v5", "V5 (V1 + s/es)", "क्रिया का एकवचन वर्तमान रूप — Simple Present में he/she/it व एकवचन कर्ता के साथ प्रयुक्त।", "goes, plays, writes, eats"],
        ["hyphenated compound(?: modifier| noun)?s?", "Hyphenated Compound", "हाइफ़न (-) से जुड़कर एक शब्द/विशेषण की तरह काम करने वाले शब्द।", "a ten-rupee note · a five-year plan"],
        ["mandative subjunctive", "Mandative Subjunctive", "सलाह/आदेश वाले 'that' उपवाक्य में हर कर्ता के साथ मूल V1 का प्रयोग।", "The doctor advised that he take rest."],
        ["subjunctive(?: mood)?", "Subjunctive", "काल्पनिक इच्छा, शर्त या सुझाव दिखाने वाला क्रिया रूप (जैसे सबके साथ 'were')।", "If I were a bird · I wish he were here"],
        ["bare infinitive", "Bare Infinitive", "बिना 'to' के प्रयोग होने वाली क्रिया का पहला रूप (V1)।", "Let him go · You had better leave"],
        ["split infinitive", "Split Infinitive", "'to' और क्रिया (V1) के बीच adverb घुसा देना।", "to quickly run → to run quickly"],
        ["infinitives?", "Infinitive", "'to + V1' रूप, जो वाक्य में संज्ञा, विशेषण या उद्देश्य बताए।", "To err is human · I want to learn"],
        ["gerunds?", "Gerund", "V-ing रूप जो वाक्य में संज्ञा (Noun) की तरह काम करे।", "Swimming is good · I like reading"],
        ["past participles?", "Past Participle (V3)", "क्रिया का तीसरा रूप (V3), perfect tenses व passive में प्रयुक्त।", "written, gone, broken, eaten"],
        ["present participles?", "Present Participle", "क्रिया का V-ing रूप जो विशेषण या continuous tense बनाए।", "a running bus · She is singing"],
        ["participles?", "Participle", "क्रिया का वह रूप (V-ing / V3) जो विशेषण या tense का काम करे।", "broken chair · boiling water"],
        ["non-finite(?: verbs?)?", "Non-Finite Verb", "ऐसी क्रिया जो कर्ता या काल के अनुसार नहीं बदलती (to+V1, V-ing, V3)।", "He likes to swim · They like to swim"],
        ["finite(?: verbs?)?", "Finite Verb", "ऐसी क्रिया जो कर्ता (subject) और काल (tense) के अनुसार बदलती है।", "He plays · They played"],
        ["stative verbs?", "Stative Verb", "ऐसी क्रिया जो काम नहीं बल्कि अवस्था/भावना/स्वामित्व बताए (सामान्यतः -ing नहीं)।", "know, believe, love, own, belong"],
        ["dynamic verbs?", "Dynamic Verb", "ऐसी क्रिया जो वास्तविक काम/हलचल बताए (-ing रूप बन सकता है)।", "run, eat, write, jump"],
        ["transitive verbs?", "Transitive Verb", "सकर्मक क्रिया — जिसे अपना अर्थ पूरा करने के लिए object (कर्म) चाहिए।", "She bought a book."],
        ["intransitive verbs?", "Intransitive Verb", "अकर्मक क्रिया — जिसे किसी object की जरूरत नहीं होती।", "The baby slept peacefully."],
        ["linking verbs?", "Linking Verb", "वह क्रिया जो कर्ता को उसके गुण/अवस्था से जोड़े (is, seem, appear, become)।", "She seems happy."],
        ["auxiliary(?: verbs?)?", "Auxiliary Verb", "सहायक क्रिया — जो मुख्य क्रिया के साथ tense/voice/question बनाए।", "is, am, are, do, have, will"],
        ["semi-modals?", "Semi-Modal", "ऐसे शब्द जो modal और सामान्य क्रिया दोनों जैसा व्यवहार करें।", "need, dare, used to"],
        ["modals?", "Modal Verb", "संभावना, अनुमति, क्षमता या सलाह बताने वाली सहायक क्रिया।", "can, could, may, might, must, should"],
        ["antecedents?", "Antecedent", "वह संज्ञा/सर्वनाम जिसके ठीक बाद relative pronoun (who/which/that) आता है।", "The boy [who] won (boy = antecedent)"],
        ["inversions?", "Inversion", "कर्ता (subject) से पहले सहायक क्रिया रख देना (ज़ोर या प्रश्न के लिए)।", "Never have I seen this · No sooner did he…"],
        ["appositive(?:s| phrases?)?", "Appositive", "किसी संज्ञा के ठीक बाद उसकी अतिरिक्त पहचान बताने वाला शब्द/वाक्यांश।", "Shimla, the capital of HP, is cool."],
        ["parenthetical(?: phrases?)?", "Parenthetical Phrase", "मुख्य वाक्य के बीच कोष्ठक/अल्पविराम में जोड़ी गई अतिरिक्त जानकारी।", "Ram, along with his friends, is here."],
        ["cleft sentences?", "Cleft Sentence", "किसी एक शब्द पर ज़ोर देने के लिए 'It is/was… who/that' से बना वाक्य।", "It is I who helped you."],
        ["ellipsis", "Ellipsis", "पहले समझ में आ चुके शब्दों को दोबारा न लिखकर छोड़ देना।", "He is taller than I (am)."],
        ["double genitive", "Double Genitive", "'of' और possessive दोनों का एक साथ प्रयोग ('अनेक में से एक' अर्थ)।", "a friend of mine · a book of Ravi's"],
        ["superfluous(?: errors?)?", "Superfluous (Redundant)", "एक ही अर्थ वाले अतिरिक्त शब्द का अनावश्यक दोहराव।", "return back ❌ · cousin brother ❌"],
        ["redundant(?: noun phrases?)?", "Redundant", "जरूरत से ज़्यादा दोहराया गया शब्द, जिसे हटाना चाहिए।", "blunder mistake ❌ → blunder ✅"],
        ["parallelism|parallel structures?", "Parallel Structure", "एक ही वाक्य में जुड़े सभी शब्दों/क्रियाओं का समान व्याकरणिक रूप रखना।", "likes reading and swimming ✅"],
        ["proximity rule", "Proximity Rule", "क्रिया अपने सबसे नजदीकी कर्ता (nearest subject) के अनुसार लगती है।", "Neither he nor his friends are here."],
        ["dangling(?: tense shift)?", "Dangling / Mismatched", "बिना कारण वाक्य में गलत जुड़ाव या काल (tense) बदल जाना।", "She entered and sits down ❌"],
        ["personifi(?:ed|cation)", "Personification", "निर्जीव वस्तु या प्रकृति को इंसान की तरह प्रस्तुत करना।", "The ship lost her crew."],
        ["hissing sound", "Hissing Sound", "'स / श / ज़' की सीटी जैसी ध्वनि पर समाप्त होने वाला शब्द।", "Keats' poems · for goodness' sake"],
        ["homophones?", "Homophone", "समान उच्चारण वाले पर अलग अर्थ और अलग spelling वाले शब्द।", "peace / piece · week / weak"],
        ["non-defining relative clauses?", "Non-Defining Clause", "अल्पविराम (comma) के बीच अतिरिक्त जानकारी देने वाला उपवाक्य ('that' नहीं आता)।", "My dad, who is a doctor, lives here."],
        ["subordinate clauses?", "Subordinate Clause", "आश्रित उपवाक्य — जो अपने अर्थ के लिए मुख्य वाक्य पर निर्भर हो।", "If it rains, [we will stay]."],
        ["principal clauses?", "Principal (Main) Clause", "मुख्य उपवाक्य — जो अकेले पूरा अर्थ दे सकता है।", "[She passed] because she worked hard."],
        ["relative clauses?", "Relative Clause", "who / which / that से शुरू होकर किसी संज्ञा की विशेषता बताने वाला उपवाक्य।", "The book that I bought is good."],
        ["noun clauses?", "Noun Clause", "ऐसा उपवाक्य जो पूरे वाक्य में संज्ञा (subject/object) की जगह काम करे।", "I don't know [when he will come]."],
        ["adverbial(?: time)? clauses?", "Adverbial Clause", "समय, शर्त, कारण या तरीका बताने वाला आश्रित उपवाक्य।", "Wait [until he returns]."],
        ["conditional(?:s| sentences?| clauses?)?", "Conditional", "शर्त वाला वाक्य ('If / Unless' से शुरू होकर परिणाम बताता है)।", "If you study, you will pass."],
        ["correlative(?:s| conjunctions?)?", "Correlative", "हमेशा जोड़े में आने वाले संयोजक शब्द।", "either…or · neither…nor · not only…but also"],
        ["determiners?", "Determiner", "संज्ञा से पहले आकर उसकी मात्रा, संख्या या निश्चितता बताने वाला शब्द।", "a, an, the, this, some, many, my"],
        ["quantifiers?", "Quantifier", "मात्रा या संख्या बताने वाले शब्द।", "few, little, much, many, several, some"],
        ["dummy subject", "Dummy Subject", "ऐसे शब्द ('It', 'There') जिनका खुद का कोई ठोस अर्थ नहीं, बस वाक्य शुरू करते हैं।", "It is raining · There are two books."],
        ["optative(?: prayers?| sentences?)?", "Optative Sentence", "इच्छा, दुआ या आशीर्वाद प्रकट करने वाला वाक्य।", "May you succeed! · Long live the king!"],
        ["mandat(?:ory|es)", "Mandatory", "अनिवार्य — जिसे हर हाल में लगाना ज़रूरी है।", "No sooner demands 'than'."],
        ["unanimous", "Unanimous", "एकमत — जब समूह के सभी सदस्य एक ही राय पर हों।", "The jury was unanimous."],
        ["archa(?:ic)", "Archaic", "पुराना/अप्रचलित प्रयोग जो आधुनिक परीक्षा अंग्रेजी में कम प्रयुक्त होता है।", "thee, thou, thrice"],
        ["nominal|nominative", "Nominative (Subject Case)", "कर्ता कारक — जो वाक्य में काम करने वाले को दिखाए (I, he, she)।", "I wrote the letter."],
        ["zero article", "Zero Article (Ø)", "जहाँ 'a', 'an' या 'the' में से कोई भी article नहीं लगाया जाता।", "I speak English. (no 'the')"],
        ["indefinite articles?", "Indefinite Article", "अनिश्चित आर्टिकल ('a' और 'an') — किसी एक सामान्य वस्तु के लिए।", "a book · an orange"],
        ["definite articles?", "Definite Article", "निश्चित आर्टिकल ('the') — किसी खास या पहले से ज्ञात वस्तु के लिए।", "the Taj Mahal · the sun"],
        ["omission of articles?", "Omission of Articles", "लोप — नियमानुसार किसी शब्द को वाक्य से हटा देना।", "go to school (no 'the')"],

        // --- Medium Grammar Terms ---
        ["uncountable nouns?", "Uncountable Noun", "अगणनीय संज्ञा — जिसे 1, 2, 3 में गिना नहीं जा सकता (बहुवचन नहीं बनता)।", "advice, water, furniture, news"],
        ["countable nouns?", "Countable Noun", "गणनीय संज्ञा — जिसे गिना जा सकता है और जिसका बहुवचन बनता है।", "book/books, apple/apples"],
        ["collective nouns?", "Collective Noun", "समूहवाचक संज्ञा — व्यक्तियों/वस्तुओं के समूह का एक नाम।", "jury, team, fleet, herd, flock"],
        ["abstract nouns?", "Abstract Noun", "भाववाचक संज्ञा — गुण, अवस्था या भावना (जिसे छुआ नहीं जा सकता)।", "honesty, wisdom, bravery, youth"],
        ["material nouns?", "Material Noun", "द्रव्यवाचक संज्ञा — किसी धातु या पदार्थ का नाम।", "gold, silver, wood, cotton, milk"],
        ["proper nouns?", "Proper Noun", "व्यक्तिवाचक संज्ञा — किसी विशेष व्यक्ति, स्थान या वस्तु का नाम।", "Shimla, India, Ravi, Ganga"],
        ["common nouns?", "Common Noun", "जातिवाचक संज्ञा — पूरे वर्ग के लिए सामान्य नाम।", "city, boy, river, teacher"],
        ["compound nouns?", "Compound Noun", "दो या अधिक शब्दों से मिलकर बनी एक संज्ञा।", "son-in-law, classroom, passer-by"],
        ["reflexive pronouns?", "Reflexive Pronoun", "निजवाचक सर्वनाम — जब कर्ता का काम उसी पर लौटे (-self/-selves)।", "myself, himself, themselves"],
        ["emphatic pronouns?", "Emphatic Pronoun", "ज़ोर देने के लिए कर्ता के ठीक बाद आने वाला '-self' सर्वनाम।", "I myself checked it."],
        ["reciprocal(?: pronouns?)?", "Reciprocal Pronoun", "परस्पर संबंध दिखाने वाले सर्वनाम।", "each other (2) · one another (3+)"],
        ["relative pronouns?", "Relative Pronoun", "संबंधवाचक सर्वनाम — जो संज्ञा को आगे के उपवाक्य से जोड़े।", "who, whom, whose, which, that"],
        ["distributive(?: pronouns?)?", "Distributive Pronoun", "प्रत्येक व्यक्ति/वस्तु को अलग-अलग दिखाने वाले शब्द (हमेशा एकवचन)।", "each, either, neither, every"],
        ["demonstrative(?:s| pronouns?)?", "Demonstrative", "संकेतवाचक शब्द — किसी वस्तु की ओर इशारा करने वाले।", "this, that, these, those"],
        ["indefinite pronouns?", "Indefinite Pronoun", "अनिश्चित सर्वनाम — किसी अनिश्चित व्यक्ति या वस्तु के लिए।", "everyone, someone, nobody, all"],
        ["possessive pronouns?", "Possessive Pronoun", "स्वामित्व दिखाने वाले सर्वनाम — बिना संज्ञा के अकेले आते हैं।", "mine, yours, hers, ours, theirs"],
        ["possessive(?: case| adjectives?)?", "Possessive", "अधिकार/स्वामित्व बताने वाला रूप।", "my book · Ram's pen · its tail"],
        ["subjective case", "Subjective Case", "कर्ता के स्थान पर प्रयुक्त सर्वनाम रूप।", "I, we, you, he, she, it, they"],
        ["objective case", "Objective Case", "कर्म या preposition के बाद प्रयुक्त सर्वनाम रूप।", "me, us, you, him, her, it, them"],
        ["superlative(?:s| adjectives?)?", "Superlative Degree", "विशेषण की सर्वोच्च अवस्था (सबसे अच्छा/ऊँचा)।", "the best · the tallest · most useful"],
        ["comparative(?:s| adjectives?)?", "Comparative Degree", "दो वस्तुओं/व्यक्तियों की तुलना करने वाला विशेषण रूप।", "taller, better, more careful"],
        ["exclamatory(?: sentences?)?", "Exclamatory Sentence", "अचानक आश्चर्य, खुशी या दुख प्रकट करने वाला वाक्य ('!' चिह्न)।", "What a great shot!"],
        ["interrogative(?: sentences?| pronouns?)?", "Interrogative", "प्रश्नवाचक वाक्य या शब्द ('?' चिह्न)।", "Who? What? Does he play?"],
        ["imperative(?: sentences?)?", "Imperative Sentence", "आदेश, सलाह या अनुरोध बताने वाला वाक्य (कर्ता 'you' छुपा रहता है)।", "Open the door · Work hard"],
        ["tag questions?|question tags?", "Question Tag", "वाक्य के अंत में पुष्टि के लिए जोड़ा गया छोटा प्रश्न।", "You are ready, aren't you?"],
        ["direct questions?", "Direct Question", "सीधे पूछा गया प्रश्न (सहायक क्रिया कर्ता से पहले आती है)।", "Where are you going?"],
        ["indirect questions?", "Indirect Question", "किसी वाक्य के अंदर छुपा प्रश्न (Subject + Verb क्रम रहता है)।", "He asked where I was going."],
        ["prepositional phrases?", "Prepositional Phrase", "preposition से शुरू होकर संज्ञा/सर्वनाम तक जाने वाला शब्द समूह।", "of these apples · in the room"],
        ["prepositions?", "Preposition", "संबंधसूचक शब्द जो संज्ञा/सर्वनाम की स्थिति, समय या दिशा बताए।", "in, on, at, between, with, to"],
        ["conjunctions?", "Conjunction", "समुच्चयबोधक — दो शब्दों या उपवाक्यों को जोड़ने वाला शब्द।", "and, but, because, unless, although"],
        ["acronyms?", "Acronym / Abbreviation", "किसी लंबे नाम के पहले अक्षरों से बना संक्षिप्त रूप।", "MLA, FIR, NGO, UNESCO"],
        ["abbreviations?", "Abbreviation", "शब्द या पद का छोटा रूप (बोलते समय पहली ध्वनि देखें)।", "M.A., B.Sc., Dr., S.P."],
        ["consonant sounds?", "Consonant Sound", "व्यंजन ध्वनि (क से ह तक की आवाज़) — 'a' लेती है।", "university ('य'), one ('व')"],
        ["vowel sounds?", "Vowel Sound", "स्वर ध्वनि (अ से औ तक की आवाज़) — 'an' लेती है।", "hour ('आ'), MLA ('ए'), umbrella ('अ')"],
        ["irregular verbs?", "Irregular Verb", "ऐसी क्रिया जिसके V2 और V3 '-ed' जोड़कर नहीं बनते।", "go–went–gone · drink–drank–drunk"],
        ["passive(?: voice| form)?", "Passive Voice", "कर्मवाच्य — जहाँ कर्ता से ज़्यादा कार्य/कर्म पर ज़ोर हो (be + V3)।", "The work was done by Ravi."],
        ["active voice", "Active Voice", "कर्तृवाच्य — जहाँ कर्ता स्वयं कार्य कर रहा हो।", "Ravi did the work."],
        ["reported speech", "Reported (Indirect) Speech", "किसी की कही हुई बात को अपने शब्दों में बताना।", "He said that he was busy."],
        ["idioms?", "Idiom", "मुहावरा — जिसका वास्तविक अर्थ शब्दों के सीधे अर्थ से अलग होता है।", "piece of cake = very easy"],
        ["proverbs?", "Proverb", "कहावत/लोकोक्ति — अनुभव से निकला लोकप्रिय सत्य वाक्य।", "Slow and steady wins the race."],
        ["contractions?", "Contraction", "दो शब्दों को जोड़कर apostrophe से छोटा बनाया गया रूप।", "it's = it is · don't = do not"],
        ["apostrophes?", "Apostrophe (')", "स्वामित्व या अक्षर लोप दिखाने वाला विराम-चिह्न।", "boy's · boys' · don't"],
        ["singular", "Singular", "एकवचन — केवल एक व्यक्ति, वस्तु या इकाई।", "boy, book, is, has, runs"],
        ["plural", "Plural", "बहुवचन — एक से अधिक व्यक्ति, वस्तु या इकाइयाँ।", "boys, books, are, have, run"],
        ["modifiers?", "Modifier", "वह शब्द/वाक्यांश जो किसी अन्य शब्द का अर्थ स्पष्ट या सीमित करे।", "a [five-year] plan"],
        ["colloquial", "Colloquial", "बोलचाल की अनौपचारिक भाषा (औपचारिक परीक्षाओं में बचें)।", "It's me (formal: It is I)"],
        ["emphasis|emphatic", "Emphasis", "किसी शब्द या बात पर विशेष ज़ोर देना।", "She does know the truth."],
        ["predicate", "Predicate", "विधेय — कर्ता (subject) के बाद वाक्य का बचा हुआ भाग (क्रिया सहित)।", "Ram [reads a book daily]."],
        ["complement", "Complement", "वह शब्द जो linking verb के बाद कर्ता/कर्म का अर्थ पूरा करे।", "She became [a doctor]."],
        ["prefix(?:es)?", "Prefix", "उपसर्ग — शब्द के शुरू में जुड़कर अर्थ बदलने वाला शब्दांश।", "un-happy · dis-honest"],
        ["suffix(?:es)?", "Suffix", "प्रत्यय — शब्द के अंत में जुड़कर नया रूप/वर्ग बनाने वाला शब्दांश।", "kind-ness · educa-tion"],
        ["triggers?", "Exam Trigger", "ऐसा संकेत शब्द जिसे देखते ही सही नियम/काल तुरंत पहचान में आ जाए।", "'ago' → V2 · 'since/for' → Perfect"],
        // --- High-Yield Academic, Exam & Reading Comprehension Terms ---
        ["pronunciation", "Pronunciation", "उच्चारण — किसी शब्द को बोलने का सही तरीका (a/an हमेशा spelling से नहीं, इसी ध्वनि से तय होते हैं)।", "university → 'यु' (a) · honest → 'ऑ' (an)"],
        ["secondary", "Secondary", "द्वितीयक / दूसरा / सहायक — जो मुख्य (primary) नहीं बल्कि दूसरे स्थान या उपयोग वाला हो।", "school (study = primary, visit = secondary)"],
        ["unreal", "Unreal", "अवास्तविक / काल्पनिक — जो सच नहीं है, केवल कल्पना या इच्छा के रूप में कहा जाए।", "If I were a king (unreal wish)"],
        ["hypothetical", "Hypothetical", "काल्पनिक / मान लिया गया — किसी संभव या असंभव शर्त पर आधारित स्थिति।", "If he won the lottery, he would travel."],
        ["imaginary", "Imaginary", "काल्पनिक — जो केवल मन की सोच में हो, वास्तव में मौजूद न हो।", "an imaginary friend · imaginary line"],
        ["primary", "Primary", "मुख्य / प्राथमिक — किसी वस्तु, स्थान या नियम का सबसे पहला और मूल उद्देश्य।", "hospital (treatment = primary use → no 'the')"],
        ["phonetic", "Phonetic", "ध्वनि-आधारित — शब्दों की लिखी हुई spelling के बजाय उनके बोलने की आवाज़ से जुड़ा।", "M.A. ('Em') = phonetic vowel sound → an M.A."],
        ["syllables?", "Syllable", "अक्षर-खंड — शब्द का वह एक हिस्सा जिसे एक ही स्वर ध्वनि के साथ बोला जाए।", "cat (1) · hap-py (2) · beau-ti-ful (3)"],
        ["habitual", "Habitual", "आदतन / रोज़मर्रा का — जो काम बार-बार या नियमित आदत के रूप में हो।", "She walks daily (Simple Present)."],
        ["simultaneous", "Simultaneous", "एक साथ होने वाला — दो घटनाएँ जो ठीक उसी एक समय पर घटित हों।", "While I was reading, she was cooking."],
        ["sequential", "Sequential", "क्रमबद्ध — एक घटना के तुरंत बाद दूसरी घटना का क्रम से होना।", "first → then → finally"],
        ["chronological", "Chronological", "कालानुक्रमिक — समय या तारीख़ के सही क्रम में (पहले से बाद तक)।", "1947 → 1950 → 1971"],
        ["generic", "Generic", "सामान्य / पूरे वर्ग का — किसी एक खास वस्तु के बजाय पूरी जाति या वर्ग को दर्शाना।", "The tiger is a wild animal (all tigers)."],
        ["specific", "Specific", "विशिष्ट / खास — पहले से बताई गई या किसी एक निश्चित व्यक्ति/वस्तु की बात।", "Pass me the pen (that specific pen)."],
        ["ambiguous|ambiguity", "Ambiguous", "अस्पष्ट / दोअर्थी — जिस वाक्य या शब्द के एक से अधिक अर्थ निकल सकें।", "He saw the man with a telescope."],
        ["omissions?", "Omission", "लोप / हटा देना — जहाँ व्याकरण नियम के कारण कोई शब्द (जैसे article/preposition) नहीं लगाया जाता।", "Go home (omission of 'to')."],
        ["literal", "Literal", "शाब्दिक — शब्द का सीधा-साधा dictionary वाला अर्थ (मुहावरेदार नहीं)।", "break a leg (literal = हड्डी टूटना)"],
        ["figurative", "Figurative", "लाक्षणिक / मुहावरेदार — शब्दों के सीधे अर्थ से अलग गहरा या प्रतीकात्मक भाव।", "break a leg (figurative = शुभकामनाएँ)"],
        ["idiomatic", "Idiomatic", "मुहावरेदार — भाषा का वह स्वाभाविक प्रयोग जिसका अर्थ अलग-अलग शब्दों से नहीं निकलता।", "once in a blue moon = कभी-कभार"],
        ["collocations?", "Collocation", "शब्द-जोड़ी — ऐसे शब्द जो अंग्रेज़ी में हमेशा एक साथ स्वाभाविक रूप से प्रयुक्त होते हैं।", "make a mistake (✓) · do a mistake (✗)"],
        ["backshift(?:ed|ing)?", "Backshift", "काल पीछे खिसकाना — Direct से Indirect speech बनाते समय verb tense को एक कदम Past में ले जाना।", "is → was · will → would · go → went"],
        ["qualifiers?", "Qualifier", "सीमा-सूचक शब्द — जो किसी कथन की ताकत को कम या ज़्यादा करे (some, many, often, always)।", "'some may' ≠ 'all must'"],
        ["polarity", "Polarity", "भाव-दिशा (+ / − / =) — वाक्य या लेखक के लहजे का सकारात्मक, नकारात्मक या तटस्थ झुकाव।", "optimistic (+) · critical (−) · objective (=)"],
        ["context", "Context", "संदर्भ — शब्द के आस-पास का पूरा वाक्य, जिससे उसका असली अर्थ तय होता है।", "'grave error' = serious (not burial place)"],
        ["inferences?", "Inference", "तार्किक निष्कर्ष — जो सीधे लिखा न हो, पर दिए गए संकेतों से निश्चित रूप से सही निकले।", "outside GK nahi, text clues se answer"],
        ["explicit", "Explicit", "स्पष्ट रूप से लिखा हुआ — जो तथ्य गद्यांश में सीधे शब्दों में दिया गया हो।", "Direct fact questions = explicit info"],
        ["implicit", "Implicit", "अंतर्निहित / छुपा हुआ — जो सीधे न लिखा हो पर भाव और संदर्भ से समझ आए।", "Inference & tone = implicit meaning"],
        ["didactic", "Didactic", "उपदेशात्मक — नैतिक शिक्षा, नियम या सबक देने वाला लहजा।", "Moral stories & fables = didactic tone"],
        ["sceptical|skeptical", "Sceptical", "संशयशील — पक्के सबूत मिलने तक किसी दावे पर संदेह करने वाला।", "neutral doubt (cynical jaisa kadwa nahi)"],
        ["cynical", "Cynical", "दोषदर्शी / कड़वा शक़ी — हर किसी के पीछे स्वार्थ देखने वाला नकारात्मक लहजा।", "bitter distrust (− negative)"],
        ["pragmatic", "Pragmatic", "व्यावहारिक — कल्पना नहीं, बल्कि असल ज़िंदगी के ठोस व लागू हो सकने वाले समाधान।", "practical, workable approach"],
        ["sarcastic|ironical", "Sarcastic", "व्यंग्यात्मक — ऊपर से नकली तारीफ़ करके असल में तंज या आलोचना करना।", "'Great job — you broke it!'"],
        ["condescending", "Condescending", "तिरस्कारपूर्ण / घमंडी — दूसरों को छोटा, मूर्ख या कमतर दिखाने वाला लहजा।", "looking down on others (−)"],
        ["laudatory", "Laudatory", "प्रशंसात्मक — किसी व्यक्ति, प्रयास या काम की खुलकर तारीफ़ करना।", "remarkable, praiseworthy (+)"],
        ["nostalgic", "Nostalgic", "पुरानी मीठी यादों से भरा — बीते हुए सुनहरे समय को भावुक होकर याद करना।", "golden childhood days (+)"],
        ["optimistic", "Optimistic", "आशावादी — भविष्य के प्रति सकारात्मक और बेहतर उम्मीद रखने वाला।", "bright future, promising (+)"],
        ["pessimistic", "Pessimistic", "निराशावादी — हर बात का बुरा या अंधकारमय पक्ष देखने वाला।", "bleak, hopeless (−)"],
        ["analytical", "Analytical", "विश्लेषणात्मक — कारण-प्रभाव, तर्क और आँकड़ों की गहराई से जाँच करने वाला।", "examines why & how (= neutral)"],
        // ===== REASONING TERMS (shared across subject-quiz/reasoning/*.html) =====
        ["EJOTY", "EJOTY", "अक्षरों के स्थान-मान याद रखने की 5-5 के अंतर वाली ट्रिक: E=5, J=10, O=15, T=20, Y=25।", "M = O−2 = 13, W = Y−2 = 23"],
        ["place values?", "Place Value", "अंग्रेज़ी वर्णमाला में अक्षर की स्थिति (A=1 से Z=26 तक)।", "A=1, H=8, K=11, Z=26"],
        ["reverse pairs?|opposite letters?", "Reverse Pair", "ऐसे दो अक्षर जिनका योग 27 हो (आगे से nवाँ और पीछे से nवाँ)।", "A↔Z, B↔Y, C↔X, G↔T, M↔N"],
        ["cyclic shift|circular shift", "Cyclic Shift", "Z के बाद दोबारा A से गिनती घूमना (wrap-around)।", "Y + 3 → B, B − 3 → Y"],
        ["forward shift", "Forward Shift", "अक्षर को आगे की दिशा (+n) में खिसकाना।", "CAT (+2) → ECV"],
        ["backward shift", "Backward Shift", "अक्षर को पीछे की दिशा (−n) में खिसकाना।", "DOG (−1) → CNF"],
        ["cross coding|diagonal coding", "Cross Coding", "शब्द के पहले और आख़िरी अक्षरों को तिरछे (cross) या उल्टे क्रम में जोड़कर कोड बनाना।", "CAT → TAC या pair swap"],
        ["direct substitution", "Direct Substitution", "बिना गणितीय शिफ्ट के हर अक्षर या शब्द को एक निश्चित शब्द/अंक से बदलना।", "Red = Blue → Blood = Blue"],
        ["deciphering|chinese coding", "Chinese Coding", "दो या तीन वाक्यों में common शब्द और common कोड मिलाकर अर्थ निकालना।", "compare common tokens first"],
        ["vowel-consonant rule", "Vowel-Consonant Rule", "स्वर (A,E,I,O,U) और व्यंजन पर अलग-अलग शिफ्ट या नियम लागू होना।", "Vowel +1, Consonant −1"],
        ["alphanumeric", "Alphanumeric", "अक्षरों (A–Z) और अंकों (0–9) दोनों का मिलाजुला क्रम।", "A1, C4, E9, G16"],
        ["alternate series", "Alternate Series", "दो अलग-अलग पैटर्न एक छोड़कर एक चलना (1st–3rd–5th और 2nd–4th–6th)।", "2, 10, 4, 20, 6, 30"],
        ["difference of difference|double difference", "Double Difference", "जब पहली बार अंतर से पैटर्न न मिले, तो अंतरों का दोबारा अंतर निकालना।", "+3, +5, +7 → diff = +2"],
        ["prime numbers?|prime difference", "Prime Difference", "केवल अभाज्य संख्याओं (2, 3, 5, 7, 11, 13...) से अंतर या श्रेणी बढ़ना।", "2, 5, 10, 17, 28 (+3,+5,+7,+11)"],
        ["perfect squares?", "Perfect Square", "किसी पूर्णांक का वर्ग (1, 4, 9, 16, 25, 36, 49, 64...)।", "n² pattern (e.g. 6² = 36)"],
        ["perfect cubes?", "Perfect Cube", "किसी पूर्णांक का घन (1, 8, 27, 64, 125, 216...)।", "n³ pattern (e.g. 4³ = 64)"],
        ["analogy", "Analogy", "दो वस्तुओं/अक्षरों के बीच के संबंध को समझकर वही संबंध अगली जोड़ी पर लगाना।", "A : B :: C : D"],
        ["odd one out|odd man out", "Odd One Out", "4 में से उस 1 विकल्प को पहचानना जो बाक़ी 3 के नियम से अलग हो।", "3 follow +2, 1 follows +3"],
        ["letter-cluster|letter cluster", "Letter Cluster", "2 से 4 अक्षरों का एक समूह जिसका अंतर या पैटर्न जाँचा जाता है।", "BDF, HJL, NPR"],
        ["dictionary order", "Dictionary Order", "अंग्रेज़ी शब्दकोश के अनुसार A→Z अक्षर-दर-अक्षर सही क्रम लगाना।", "Apple < Apply < Apricot"],
        ["BODMAS", "BODMAS", "गणितीय क्रियाओं का सही क्रम: Bracket, Order (पावर), Division, Multiplication, Addition, Subtraction।", "8 + 4 ÷ 2 = 8 + 2 = 10"],
        ["sign interchange|symbol substitution", "Sign Interchange", "प्रश्न के निर्देश के अनुसार +, −, ×, ÷ चिह्नों को आपस में बदलकर हल करना।", "swap first, then BODMAS"],
        ["maternal", "Maternal", "माता (माँ) की तरफ़ के रिश्ते (मामा, मौसी, नाना, नानी)।", "Maternal uncle = मामा"],
        ["paternal", "Paternal", "पिता (पापा) की तरफ़ के रिश्ते (चाचा, ताऊ, बुआ, दादा, दादी)।", "Paternal aunt = बुआ"],
        ["generation gap", "Generation Gap", "परिवार वृक्ष (family tree) में ऊपर-नीचे पीढ़ियों का स्तर (+1 माता-पिता, 0 भाई/बहन, −1 बच्चे)।", "draw top-to-bottom levels"],
        ["sibling", "Sibling", "एक ही माता-पिता की संतान — सगा भाई या सगी बहन।", "never assume gender"],
        ["in-laws?", "In-Laws", "शादी से बने रिश्ते (सास, ससुर, दामाद, बहू, साला, जीजा, देवर, ननद)।", "son's wife = daughter-in-law"],
        ["only son|only daughter", "Only Son / Daughter", "सिर्फ़ एक ही बेटा (बेटी हो सकती है) या सिर्फ़ एक ही बेटी (बेटा हो सकता है)।", "'only son of my father' = मैं"],
        ["ranking formula", "Ranking Formula", "एक पंक्ति में कुल व्यक्ति = बाएँ से स्थान + दाएँ से स्थान − 1।", "Total = L + R − 1"],
        ["overlapping case", "Overlapping Case", "जब दो लोगों के स्थान गिनते समय एक-दूसरे को पार कर जाएँ — न्यूनतम कुल निकालते हैं।", "Min = L + R − Middle − 2"],
        ["facing north", "Facing North", "उत्तर की ओर मुख: बायाँ = पश्चिम (Left), दायाँ = पूर्व (Right)।", "paper ke left/right jaisa"],
        ["facing south", "Facing South", "दक्षिण की ओर मुख: बायाँ = पूर्व, दायाँ = पश्चिम (बिल्कुल उल्टा!)।", "reverse left & right"],
        ["facing inward|facing the center", "Facing Inward", "वृत्त के केंद्र की ओर मुख: दायाँ = घड़ी की उल्टी दिशा (anti-clockwise)।", "Right = Anti-clockwise"],
        ["facing outward", "Facing Outward", "वृत्त के बाहर की ओर मुख: दायाँ = घड़ी की दिशा (clockwise)।", "Right = Clockwise"],
        ["immediate left|immediate right", "Immediate Left / Right", "बिल्कुल सटा हुआ पड़ोसी (बीच में कोई और नहीं बैठता)।", "no gap between two"],
        ["diagonally opposite", "Diagonally Opposite", "आयताकार/वर्गाकार या वृत्ताकार मेज़ पर बिल्कुल सामने कोने/दिशा में बैठना।", "8-person circle: gap of 3"],
        ["floor puzzle", "Floor Puzzle", "मंज़िलों (नीचे 1 से ऊपर n) पर लोगों को तय शर्तों के अनुसार बैठाना।", "ground floor = Floor 1"],
        ["definite clue", "Definite Clue", "सीधी व पक्की जानकारी (जैसे 'A Floor 3 पर है') जिससे पज़ल शुरू करते हैं।", "anchor definite clues first"],
        ["syllogism", "Syllogism", "कथनों (statements) को 100% सत्य मानकर वेन आरेख से निष्कर्ष जाँचना।", "never use real-world bias"],
        ["venn diagram", "Venn Diagram", "समुच्चयों/वर्गों (All, Some, No) के संबंध दिखाने वाले गोलाकार चित्र।", "overlap = Some"],
        ["complementary pair", "Complementary Pair", "'Either I or II follows' की स्थिति: 1 positive + 1 negative, same subject/predicate, दोनों अकेले अनिश्चित।", "Some + No / Some + Some not"],
        ["reflex angle", "Reflex Angle", "180° से बड़ा और 360° से छोटा कोण (घड़ी की सुइयों में बाहरी कोण = 360° − छोटा कोण)।", "if angle > 180°, subtract from 360°"],
        ["odd days?", "Odd Days", "कुल दिनों को 7 से भाग देने पर बचा शेषफल (0 से 6 तक)।", "15 days ÷ 7 → 1 odd day"],
        ["leap year", "Leap Year", "366 दिन वाला वर्ष (4 से विभाज्य; शताब्दी वर्ष 400 से विभाज्य हो तो ही)।", "2000 = leap, 1900 = NOT leap"],
        ["mirror image", "Mirror Image", "दर्पण प्रतिबिंब: बायाँ ↔ दायाँ पलट जाता है, ऊपर-नीचे वही रहता है।", "Left ↔ Right flip"],
        ["water image", "Water Image", "जल प्रतिबिंब: ऊपर ↔ नीचे पलट जाता है, बायाँ-दायाँ वही रहता है।", "Top ↔ Bottom flip"],
    ];

    var EN_DEFS = {
        "EJOTY": "5-step anchor positions in English alphabet: E=5, J=10, O=15, T=20, Y=25.",
        "Place Value": "Numerical position of a letter in the alphabet (A=1 to Z=26).",
        "Reverse Pair": "Opposite letter pairs whose place values sum to 27 (e.g. A↔Z, M↔N).",
        "Cyclic Shift": "Wrapping around from Z back to A (or A back to Z) while shifting.",
        "Forward Shift": "Moving a letter forward (+n steps) in the alphabet.",
        "Backward Shift": "Moving a letter backward (−n steps) in the alphabet.",
        "Cross Coding": "Rearranging letters diagonally or in pairs before/after shifting.",
        "Direct Substitution": "Replacing words or symbols with fixed mapped tokens without math.",
        "Chinese Coding": "Finding common words and common codes across 2–3 coded statements.",
        "Vowel-Consonant Rule": "Applying different shift/code rules to vowels vs consonants.",
        "Alphanumeric": "A sequence combining both letters (A–Z) and digits (0–9).",
        "Alternate Series": "Two interleaved patterns running at odd and even positions.",
        "Double Difference": "Taking differences of the first-level differences to find a pattern.",
        "Prime Difference": "Series changing by prime numbers (2, 3, 5, 7, 11, 13...).",
        "Perfect Square": "Integers squared (1, 4, 9, 16, 25, 36, 49...).",
        "Perfect Cube": "Integers cubed (1, 8, 27, 64, 125, 216...).",
        "Analogy": "Matching the same logical relationship between two pairs (A:B :: C:D).",
        "Odd One Out": "Identifying the single item that breaks the rule followed by the other three.",
        "Letter Cluster": "A short group of 2–4 letters analyzed by internal gap/position rules.",
        "Dictionary Order": "Arranging words strictly in alphabetical A→Z letter-by-letter order.",
        "BODMAS": "Operation order: Brackets, Orders, Division, Multiplication, Addition, Subtraction.",
        "Sign Interchange": "Replacing mathematical operators per rule BEFORE solving via BODMAS.",
        "Maternal": "Relatives from the mother's side of the family.",
        "Paternal": "Relatives from the father's side of the family.",
        "Generation Gap": "Vertical hierarchy levels in a family tree (+1 parents, 0 siblings, −1 children).",
        "Sibling": "A brother or sister sharing the same parents.",
        "In-Laws": "Relatives connected by marriage (father-in-law, daughter-in-law, etc.).",
        "Only Son / Daughter": "Fixes one gender strictly; other-gender siblings may still exist.",
        "Ranking Formula": "Total people in a single row = Left rank + Right rank − 1.",
        "Overlapping Case": "When two ranks cross past each other (gives minimum total count).",
        "Facing North": "Left is West and Right is East (matches standard paper orientation).",
        "Facing South": "Left is East and Right is West (opposite of paper orientation).",
        "Facing Inward": "Facing center of circle: Right = anti-clockwise, Left = clockwise.",
        "Facing Outward": "Facing away from center: Right = clockwise, Left = anti-clockwise.",
        "Immediate Left / Right": "Directly adjacent seat with zero people in between.",
        "Diagonally Opposite": "Directly across the center at opposite corners or diameter.",
        "Floor Puzzle": "Vertical arrangement numbered 1 (ground floor) up to N (top floor).",
        "Definite Clue": "A fixed, unconditional fact used to anchor a puzzle first.",
        "Syllogism": "Deductive logic testing conclusions strictly from given statements.",
        "Venn Diagram": "Overlapping circles showing All, Some, or No relationships.",
        "Complementary Pair": "Either/Or pair: one positive + one negative with matching terms, both uncertain alone.",
        "Reflex Angle": "Angle between 180° and 360° (360° minus the smaller clock angle).",
        "Odd Days": "Remainder when total days are divided by 7 (values 0–6).",
        "Leap Year": "366-day year divisible by 4 (centuries must be divisible by 400).",
        "Mirror Image": "Lateral inversion: Left ↔ Right flip, Top/Bottom unchanged.",
        "Water Image": "Vertical inversion: Top ↔ Bottom flip, Left/Right unchanged.",
        "Hyphenated Compound": "Words joined by a hyphen (-) acting as one single modifier.",
        "Mandative Subjunctive": "Uses base verb V1 for all subjects after suggest/advise/insist + that.",
        "Subjunctive": "Verb mood for unreal wishes, hypotheticals, or suggestions (e.g. 'were').",
        "Bare Infinitive": "Base verb (V1) used directly without 'to'.",
        "Split Infinitive": "Placing an adverb between 'to' and the base verb (V1).",
        "Infinitive": "The 'to + V1' verb form acting as a noun, adjective, or purpose.",
        "Gerund": "A V-ing verb form acting as a noun (subject or object).",
        "Past Participle (V3)": "Third form of a verb used in perfect tenses and passive voice.",
        "Present Participle": "V-ing verb form used for continuous tenses or adjectives.",
        "Participle": "Verb form (V-ing / V3) working as an adjective or tense part.",
        "Non-Finite Verb": "Verb form that does not change with subject or tense (to+V1, V-ing, V3).",
        "Finite Verb": "Verb that changes with the subject (singular/plural) and tense.",
        "Stative Verb": "Describes a state, feeling, or ownership — usually no '-ing'.",
        "Dynamic Verb": "Describes a physical or ongoing action — can take '-ing'.",
        "Transitive Verb": "Action verb that requires a direct object to complete meaning.",
        "Intransitive Verb": "Verb that makes full sense without a direct object.",
        "Linking Verb": "Connects the subject to a noun/adjective describing it.",
        "Auxiliary Verb": "Helping verb paired with a main verb to form tense, voice, or questions.",
        "Semi-Modal": "Acts partly like a modal and partly like a regular verb.",
        "Modal Verb": "Helping verb showing ability, permission, possibility, or advice.",
        "Antecedent": "The noun or pronoun directly referred to by who/which/that.",
        "Inversion": "Placing the helping verb before the subject for emphasis or questions.",
        "Appositive": "A noun phrase placed beside another noun to identify or explain it.",
        "Parenthetical Phrase": "Extra info added between commas that does not change the main subject.",
        "Cleft Sentence": "'It is/was… who/that' structure used to highlight one element.",
        "Ellipsis": "Leaving out understood words to avoid repetition.",
        "Double Genitive": "Combining 'of' with a possessive form meaning 'one among several'.",
        "Superfluous (Redundant)": "Unnecessary extra word that repeats the same meaning.",
        "Redundant": "Repeated or unneeded word that should be removed.",
        "Parallel Structure": "Keeping linked words or verbs in the same grammatical form.",
        "Proximity Rule": "The verb agrees with the subject closest to it.",
        "Dangling / Mismatched": "A poorly linked clause or sudden unjustified tense shift.",
        "Personification": "Giving human traits or pronouns to nature or lifeless objects.",
        "Hissing Sound": "Ending with a sharp 's/sh/z' sound (takes only an apostrophe).",
        "Homophone": "Words that sound alike but have different spellings and meanings.",
        "Non-Defining Clause": "Extra info clause between commas — never use 'that' here.",
        "Subordinate Clause": "Dependent clause that needs a main clause to complete meaning.",
        "Principal (Main) Clause": "Independent clause that expresses a complete thought on its own.",
        "Relative Clause": "Clause starting with who/which/that that describes a noun.",
        "Noun Clause": "Dependent clause functioning as a subject or object noun.",
        "Adverbial Clause": "Dependent clause showing time, condition, reason, or manner.",
        "Conditional": "'If / Unless' sentence linking a condition to its result.",
        "Correlative": "Conjunctions that always work in fixed pairs.",
        "Determiner": "Word before a noun showing specificity, quantity, or ownership.",
        "Quantifier": "Word showing how much or how many of a noun.",
        "Dummy Subject": "Filler word ('It', 'There') used only to open a sentence.",
        "Optative Sentence": "Sentence expressing a wish, blessing, or prayer.",
        "Mandatory": "Strictly required by standard grammar rules.",
        "Unanimous": "In complete agreement — everyone acting as one.",
        "Archaic": "Old-fashioned usage rarely tested in modern prose.",
        "Nominative (Subject Case)": "Pronoun form used when it performs the action (I, he, she).",
        "Zero Article (Ø)": "Situations where no article (a, an, or the) is used.",
        "Indefinite Article": "'a' or 'an' — used for one non-specific countable noun.",
        "Definite Article": "'the' — used for specific, unique, or previously mentioned nouns.",
        "Omission": "Leaving out a word where standard grammar forbids it.",
        "Uncountable Noun": "Noun that cannot be counted individually or pluralized.",
        "Countable Noun": "Noun that can be counted and has a plural form.",
        "Collective Noun": "Single name for a group of people, animals, or things.",
        "Abstract Noun": "Name of a quality, feeling, idea, or state you cannot touch.",
        "Material Noun": "Name of a substance or raw material (gold, water, wood).",
        "Proper Noun": "Specific name of a person, place, or organization.",
        "Common Noun": "General name shared by every item in a class or group.",
        "Compound Noun": "Two or more words combined to act as a single noun.",
        "Reflexive Pronoun": "'-self/-selves' pronoun reflecting the action back to the subject.",
        "Emphatic Pronoun": "'-self/-selves' pronoun added right after a subject for stress.",
        "Reciprocal Pronoun": "Shows mutual action: 'each other' (2) or 'one another' (3+).",
        "Relative Pronoun": "Connects a noun to a describing clause (who, whom, which, that).",
        "Distributive Pronoun": "Refers to members individually, always taking a singular verb.",
        "Demonstrative": "Points to specific items by distance or number (this/that/these/those).",
        "Indefinite Pronoun": "Refers to non-specific people or things (everyone, nobody, all).",
        "Possessive Pronoun": "Shows ownership and stands alone without a noun (mine, yours, hers).",
        "Possessive": "Shows ownership or belonging (my, your, Ram's, its).",
        "Subjective Case": "Pronoun form used as the subject of a verb (I, we, he, she, they).",
        "Objective Case": "Pronoun form used after verbs or prepositions (me, us, him, her, them).",
        "Superlative Degree": "Highest degree of comparison among three or more (best, tallest).",
        "Comparative Degree": "Compares two things or people (better, taller, more careful).",
        "Exclamatory Sentence": "Expresses sudden strong feeling or surprise ending with '!'.",
        "Interrogative": "Sentence or pronoun used to ask a question.",
        "Imperative Sentence": "Gives a command, advice, or request (implied subject 'you').",
        "Question Tag": "Short confirming question added at the end of a statement.",
        "Direct Question": "Standalone question with auxiliary placed before the subject.",
        "Indirect Question": "Question embedded inside a sentence (keeps Subject + Verb order).",
        "Prepositional Phrase": "Group of words starting with a preposition and ending at a noun.",
        "Preposition": "Shows position, time, direction, or relationship before a noun.",
        "Conjunction": "Word joining two words, phrases, or clauses.",
        "Acronym / Abbreviation": "Shortened form built from initial letters — check spoken sound.",
        "Abbreviation": "Short form of a word or title — match 'a/an' to first sound.",
        "Consonant Sound": "Starts with a consonant pronunciation (takes 'a').",
        "Vowel Sound": "Starts with a vowel pronunciation (takes 'an').",
        "Irregular Verb": "Verb whose past forms do not end in '-ed'.",
        "Passive Voice": "Focuses on the receiver/action rather than the doer (be + V3).",
        "Active Voice": "The subject directly performs the action.",
        "Reported (Indirect) Speech": "Conveys someone's words without exact quotation marks.",
        "Idiom": "Fixed phrase whose meaning differs from the literal words.",
        "Proverb": "Short traditional saying expressing a common truth or advice.",
        "Contraction": "Shortened combination of words using an apostrophe (it's, don't).",
        "Apostrophe (')": "Punctuation mark for possession or omitted letters.",
        "Singular": "Refers to exactly one person, thing, or unit.",
        "Plural": "Refers to more than one person, thing, or unit.",
        "Modifier": "Word or phrase that describes, clarifies, or limits another word.",
        "Colloquial": "Informal everyday speech — avoid in formal exam keys.",
        "Emphasis": "Extra stress given to highlight a word or idea.",
        "Predicate": "Everything in a clause after the subject (includes the verb).",
        "Complement": "Word completing the meaning of a subject or object after linking verbs.",
        "Prefix": "Letters added to the start of a word to change its meaning.",
        "Suffix": "Letters added to the end of a word to change its form or part of speech.",
        "Exam Trigger": "Signal word that quickly points you to the exact rule or tense."
};

    var SKIP_TAGS = { A: 1, BUTTON: 1, SCRIPT: 1, STYLE: 1, CODE: 1, H1: 1, H2: 1, H3: 1, TEXTAREA: 1, INPUT: 1, SELECT: 1 };

    // Build combined regex sorted longest-first so "bare infinitive" beats "infinitive"
    var indexed = GLOSSARY.map(function (entry, i) {
        return { re: new RegExp("\\b(?:" + entry[0] + ")\\b", "gi"), idx: i, len: entry[0].length };
    });
    indexed.sort(function (a, b) { return b.len - a.len; });
    var masterRe = new RegExp(
        GLOSSARY.slice().sort(function (a, b) { return b[0].length - a[0].length; })
            .map(function (e) { return "\\b(?:" + e[0] + ")\\b"; }).join("|"),
        "gi"
    );

    function findEntry(matchedText) {
        var low = matchedText.toLowerCase();
        for (var i = 0; i < indexed.length; i++) {
            indexed[i].re.lastIndex = 0;
            if (indexed[i].re.test(low)) return GLOSSARY[indexed[i].idx];
        }
        return null;
    }

    function annotateContainer(el) {
        if (!el) return;
        var seen = {}; // Cap: highlight each term at most ONCE per row/card for clean reading
        var walker = document.createTreeWalker(el, NodeFilter.SHOW_TEXT, null);
        var nodes = [];
        var n;
        while ((n = walker.nextNode())) {
            var p = n.parentNode;
            if (!p || SKIP_TAGS[p.nodeName]) continue;
            if (p.classList && (p.classList.contains("gg-term") || p.classList.contains("ol-tag") || p.classList.contains("fact-ex-lbl"))) continue;
            if (!n.nodeValue || n.nodeValue.trim().length < 3) continue;
            nodes.push(n);
        }

        nodes.forEach(function (textNode) {
            var text = textNode.nodeValue;
            masterRe.lastIndex = 0;
            if (!masterRe.test(text)) return;
            masterRe.lastIndex = 0;

            var frag = document.createDocumentFragment();
            var last = 0;
            var changed = false;
            var m;
            while ((m = masterRe.exec(text)) !== null) {
                var entry = findEntry(m[0]);
                if (!entry) continue;
                var key = entry[1];
                if (seen[key]) continue; // already highlighted in this card
                seen[key] = true;
                changed = true;

                if (m.index > last) frag.appendChild(document.createTextNode(text.slice(last, m.index)));
                var span = document.createElement("span");
                span.className = "gg-term";
                span.setAttribute("tabindex", "0");
                span.setAttribute("role", "button");
                span.setAttribute("aria-label", entry[1] + " — tap for meaning");
                span.setAttribute("data-gg-title", entry[1]);
                span.setAttribute("data-gg-en", EN_DEFS[entry[1]] || "");
                span.setAttribute("data-gg-hi", entry[2]);
                span.setAttribute("data-gg-ex", entry[3] || "");
                span.textContent = m[0];
                frag.appendChild(span);
                last = m.index + m[0].length;
            }
            if (changed) {
                if (last < text.length) frag.appendChild(document.createTextNode(text.slice(last)));
                textNode.parentNode.replaceChild(frag, textNode);
            }
        });
    }

    // Floating Tooltip Singleton
    var tip = null;
    var activeTerm = null;
    var hideTimer = null;

    function ensureTip() {
        if (tip) return tip;
        tip = document.createElement("div");
        tip.className = "gg-tip";
        tip.setAttribute("role", "tooltip");
        tip.innerHTML =
            '<div class="gg-tip-head"><strong class="gg-tip-title"></strong><button type="button" class="gg-tip-close" aria-label="Close">&times;</button></div>' +
            '<div class="gg-tip-en"></div>' +
            '<div class="gg-tip-hi"></div>' +
            '<div class="gg-tip-ex"></div>';
        document.body.appendChild(tip);
        tip.querySelector(".gg-tip-close").addEventListener("click", function (e) {
            e.stopPropagation();
            hideTip();
        });
        tip.addEventListener("mouseenter", function () {
            if (hideTimer) clearTimeout(hideTimer);
        });
        tip.addEventListener("mouseleave", function () {
            scheduleHide();
        });
        return tip;
    }

    function showTip(el) {
        if (hideTimer) clearTimeout(hideTimer);
        var t = ensureTip();
        activeTerm = el;
        t.querySelector(".gg-tip-title").textContent = el.getAttribute("data-gg-title") || "";
        var enTxt = el.getAttribute("data-gg-en") || "";
        var enEl = t.querySelector(".gg-tip-en");
        if (enTxt) { enEl.textContent = enTxt; enEl.style.display = "block"; } else { enEl.style.display = "none"; }
        t.querySelector(".gg-tip-hi").textContent = el.getAttribute("data-gg-hi") || "";
        var ex = el.getAttribute("data-gg-ex") || "";
        var exEl = t.querySelector(".gg-tip-ex");
        if (ex) {
            exEl.textContent = "Ex: " + ex;
            exEl.style.display = "block";
        } else {
            exEl.style.display = "none";
        }
        t.classList.add("is-open");

        // Position safely inside viewport
        var rect = el.getBoundingClientRect();
        var tw = t.offsetWidth || 260;
        var th = t.offsetHeight || 96;
        var left = rect.left + (rect.width / 2) - (tw / 2);
        var pad = 10;
        if (left < pad) left = pad;
        if (left + tw > window.innerWidth - pad) left = window.innerWidth - tw - pad;
        var top = rect.bottom + 8;
        if (top + th > window.innerHeight - pad && rect.top - th - 8 > pad) {
            top = rect.top - th - 8;
        }
        t.style.left = Math.round(left) + "px";
        t.style.top = Math.round(top) + "px";
    }

    function hideTip() {
        if (tip) tip.classList.remove("is-open");
        activeTerm = null;
    }

    function scheduleHide() {
        if (hideTimer) clearTimeout(hideTimer);
        hideTimer = setTimeout(hideTip, 180);
    }

    function init() {
        var targets = document.querySelectorAll(".fact-en, .trap-desc, .mini-box li");
        for (var i = 0; i < targets.length; i++) {
            annotateContainer(targets[i]);
        }

        // Delegated hover (desktop) & tap/click (mobile + desktop)
        var isHoverCapable = window.matchMedia && window.matchMedia("(hover: hover) and (pointer: fine)").matches;

        document.addEventListener("click", function (e) {
            var term = e.target && e.target.closest ? e.target.closest(".gg-term") : null;
            if (term) {
                e.preventDefault();
                e.stopPropagation();
                if (activeTerm === term && tip && tip.classList.contains("is-open")) {
                    hideTip();
                } else {
                    showTip(term);
                }
                return;
            }
            if (tip && !tip.contains(e.target)) hideTip();
        });

        document.addEventListener("keydown", function (e) {
            if (e.key === "Escape") {
                hideTip();
                return;
            }
            if ((e.key === "Enter" || e.key === " ") && e.target && e.target.classList && e.target.classList.contains("gg-term")) {
                e.preventDefault();
                showTip(e.target);
            }
        });

        if (isHoverCapable) {
            document.addEventListener("mouseover", function (e) {
                var term = e.target && e.target.closest ? e.target.closest(".gg-term") : null;
                if (term) showTip(term);
            });
            document.addEventListener("mouseout", function (e) {
                var term = e.target && e.target.closest ? e.target.closest(".gg-term") : null;
                if (term) scheduleHide();
            });
        }

        window.addEventListener("scroll", hideTip, { passive: true });
        window.addEventListener("resize", hideTip, { passive: true });
    }

    if (document.readyState === "loading") {
        document.addEventListener("DOMContentLoaded", init);
    } else {
        init();
    }
})();
