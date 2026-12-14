"use strict";
/* Parrot BD — offline bilingual field guide to the parakeets of Bangladesh.
   Facts are source-labelled in the UI; sizes are approximate field lengths. */

const SPECIES = [
  { id:"alexandrine", en:"Alexandrine Parakeet", bn:"চন্দনা / বড় টিয়া", sci:"Psittacula eupatria",
    size:58, head:"green", breast:"green", status:"cr",
    whereEn:"Scarce; old-growth forest and large trees, now very rarely seen in the wild in Bangladesh.",
    whereBn:"দুর্লভ; বড় গাছ ও পুরনো বনে, বাংলাদেশে বন্য অবস্থায় এখন খুব কম দেখা যায়।",
    noteEn:"Largest parakeet here, with a maroon shoulder patch and a massive red bill. Banglapedia records it as critically endangered in Bangladesh.",
    noteBn:"এখানকার সবচেয়ে বড় টিয়া, কাঁধে মেরুন ছোপ আর বড় লাল ঠোঁট। বাংলাপিডিয়ায় বাংলাদেশে মহাবিপন্ন হিসেবে লিপিবদ্ধ।" },
  { id:"rose-ringed", en:"Rose-ringed Parakeet", bn:"টিয়া", sci:"Psittacula krameri",
    size:40, head:"green", breast:"green", status:"ok",
    whereEn:"The familiar city and village parakeet — parks, gardens, farmland and roadside trees.",
    whereBn:"পরিচিত শহর-গ্রামের টিয়া — পার্ক, বাগান, ক্ষেত আর রাস্তার ধারের গাছে।",
    noteEn:"Male has a thin black-and-rose neck ring. The parakeet most often trapped for the cage trade.",
    noteBn:"পুরুষের গলায় সরু কালো-গোলাপি বলয়। খাঁচার ব্যবসায় সবচেয়ে বেশি ধরা পড়া টিয়া।" },
  { id:"red-breasted", en:"Red-breasted Parakeet", bn:"তুতা", sci:"Psittacula alexandri",
    size:38, head:"grey", breast:"pink", status:"nt",
    whereEn:"Evergreen forest in the north-east and south-east hills; Satchari is a known site.",
    whereBn:"উত্তর-পূর্ব ও দক্ষিণ-পূর্ব পাহাড়ের চিরসবুজ বনে; সাতছড়ি পরিচিত জায়গা।",
    noteEn:"Grey head, salmon-pink breast, black chin stripe. Listed Near Threatened.",
    noteBn:"ধূসর মাথা, গোলাপি বুক, চিবুকে কালো দাগ। প্রায়-বিপন্ন তালিকাভুক্ত।" },
  { id:"grey-headed", en:"Grey-headed Parakeet", bn:"কালোমাথা টিয়া", sci:"Psittacula finschii",
    size:33, head:"grey", breast:"green", status:"nt",
    whereEn:"Hill forest in the north-east and Chittagong Hill Tracts.",
    whereBn:"উত্তর-পূর্ব ও চট্টগ্রাম পার্বত্য অঞ্চলের পাহাড়ি বনে।",
    noteEn:"Slate-grey head with a black chin stripe and a green breast. Listed Near Threatened.",
    noteBn:"স্লেট-ধূসর মাথা, চিবুকে কালো দাগ, সবুজ বুক। প্রায়-বিপন্ন তালিকাভুক্ত।" },
  { id:"plum-headed", en:"Plum-headed Parakeet", bn:"প্লাম-মাথা টিয়া", sci:"Psittacula cyanocephala",
    size:33, head:"plum", breast:"green", status:"ok",
    whereEn:"Open forest and woodland; on the Bangladesh checklist though Banglapedia lists six species without it.",
    whereBn:"খোলা বন ও বনভূমিতে; বাংলাদেশের তালিকায় আছে, যদিও বাংলাপিডিয়ার ছয় প্রজাতির তালিকায় নেই।",
    noteEn:"Male's head is plum-purple with a black neck ring; female's is grey-blue.",
    noteBn:"পুরুষের মাথা প্লাম-বেগুনি, গলায় কালো বলয়; স্ত্রীর মাথা ধূসর-নীল।" },
  { id:"blossom-headed", en:"Blossom-headed Parakeet", bn:"লালমাথা টিয়া / হীরামন", sci:"Psittacula roseata",
    size:30, head:"pink", breast:"green", status:"nt",
    whereEn:"Forest edge and clearings in the north-east and south-east; recorded at Satchari.",
    whereBn:"উত্তর-পূর্ব ও দক্ষিণ-পূর্বের বনপ্রান্ত ও খোলা জায়গায়; সাতছড়িতে লিপিবদ্ধ।",
    noteEn:"Pink head fading to blue on the nape, yellow-tipped tail. Listed Near Threatened.",
    noteBn:"গোলাপি মাথা ঘাড়ে নীল হয়ে মেশে, লেজের ডগা হলুদ। প্রায়-বিপন্ন তালিকাভুক্ত।" },
  { id:"vernal", en:"Vernal Hanging Parrot", bn:"লটকন / লেজকাটা টিয়া", sci:"Loriculus vernalis",
    size:14, head:"green", breast:"green", status:"ok",
    whereEn:"Forest canopy and flowering trees; common at Satchari in season.",
    whereBn:"বনের ছাউনি ও ফুলগাছে; মৌসুমে সাতছড়িতে সাধারণ।",
    noteEn:"Tiny — sparrow-sized, almost no tail. Hangs upside-down to feed, and sleeps that way too.",
    noteBn:"খুব ছোট — চড়ুই আকারের, প্রায় লেজ নেই। উল্টো ঝুলে খায়, ঘুমায়ও সেভাবেই।" },
];

const FACTS = [
  { big:"6–7", en:"parrot species are listed for Bangladesh — Banglapedia names six, while the national bird checklist adds the plum-headed parakeet for seven.",
    bn:"প্রজাতির টিয়া বাংলাদেশের তালিকায় — বাংলাপিডিয়ায় ছয়টি, জাতীয় পাখির তালিকায় প্লাম-মাথা টিয়াসহ সাতটি।",
    src:"Banglapedia, “Parrot”; Bangladesh bird checklist (BRGB)" },
  { big:"CR", en:"The Alexandrine parakeet (chandona) is recorded as critically endangered in Bangladesh — the country's largest parakeet is its rarest.",
    bn:"চন্দনা টিয়া বাংলাদেশে মহাবিপন্ন হিসেবে লিপিবদ্ধ — দেশের সবচেয়ে বড় টিয়াই সবচেয়ে দুর্লভ।",
    src:"Banglapedia, “Parrot”" },
  { big:"1,445", en:"parakeets were rescued in a single 2017 operation at Riazuddin bird market in Chattogram, a wildlife inspector recounted.",
    bn:"টি টিয়া উদ্ধার হয়েছিল ২০১৭ সালে চট্টগ্রামের রিয়াজউদ্দিন পাখির বাজারে এক অভিযানে, এক বন্যপ্রাণী পরিদর্শকের বর্ণনায়।",
    src:"The Business Standard, via Agro News Today (2026)" },
  { big:"Tk 300→1,500", en:"Trappers reportedly get Tk 300–400 per parakeet in the November–December paddy-field season; warehouse owners resell at Tk 1,200–1,500 when birds grow scarce in April–May.",
    bn:"নভেম্বর–ডিসেম্বরে ধানক্ষেতের মৌসুমে শিকারিরা টিয়া প্রতি ৩০০–৪০০ টাকা পায় বলে জানা যায়; এপ্রিল–মে মাসে পাখি কমলে গুদাম মালিকরা ১,২০০–১,৫০০ টাকায় বিক্রি করে।",
    src:"The Business Standard, via Agro News Today (2026)" },
  { big:"2,624", en:"drives against illegal wildlife traders were carried out by the Wildlife Crime Control Unit from the 2012 Wildlife Act to December 2024 — with a unit of just six people.",
    bn:"টি অভিযান চালিয়েছে বন্যপ্রাণী অপরাধ দমন ইউনিট ২০১২ সালের বন্যপ্রাণী আইন থেকে ২০২৪ সালের ডিসেম্বর পর্যন্ত — মাত্র ছয়জনের ইউনিট নিয়ে।",
    src:"New Age, “Illegal bird trade thrives online”" },
  { big:"2023", en:"CITES suspended Bangladesh in November 2023 over failure to contain the illegal wildlife trade, parakeets among the protected birds sold online.",
    bn:"সালের নভেম্বরে CITES বাংলাদেশকে স্থগিত করে অবৈধ বন্যপ্রাণী ব্যবসা ঠেকাতে ব্যর্থতায়; অনলাইনে বিক্রি হওয়া সংরক্ষিত পাখির মধ্যে টিয়াও ছিল।",
    src:"New Age, “Illegal bird trade thrives online”" },
];

const QUIZ = [
  { qEn:"Which is Bangladesh's largest parakeet?", qBn:"বাংলাদেশের সবচেয়ে বড় টিয়া কোনটি?",
    oEn:["Rose-ringed","Alexandrine","Blossom-headed","Vernal hanging"], oBn:["টিয়া","চন্দনা","লালমাথা টিয়া","লটকন"], a:1 },
  { qEn:"How many parrot species does Banglapedia list for Bangladesh?", qBn:"বাংলাপিডিয়ায় বাংলাদেশের কয়টি টিয়া প্রজাতি আছে?",
    oEn:["Four","Six","Nine","Twelve"], oBn:["চারটি","ছয়টি","নয়টি","বারোটি"], a:1 },
  { qEn:"Which tiny parrot sleeps hanging upside-down?", qBn:"কোন ছোট্ট টিয়া উল্টো ঝুলে ঘুমায়?",
    oEn:["Vernal hanging parrot","Grey-headed","Plum-headed","Red-breasted"], oBn:["লটকন টিয়া","কালোমাথা টিয়া","প্লাম-মাথা টিয়া","তুতা"], a:0 },
  { qEn:"A grey head with a salmon-pink breast points to…", qBn:"ধূসর মাথা আর গোলাপি বুক কোন টিয়ার?",
    oEn:["Rose-ringed","Alexandrine","Red-breasted","Blossom-headed"], oBn:["টিয়া","চন্দনা","তুতা","লালমাথা টিয়া"], a:2 },
  { qEn:"In which months are parakeets reportedly trapped in harvested paddy fields?", qBn:"কোন মাসগুলোতে কাটা ধানক্ষেতে টিয়া ধরা হয় বলে জানা যায়?",
    oEn:["January–February","April–May","November–December","July–August"], oBn:["জানুয়ারি–ফেব্রুয়ারি","এপ্রিল–মে","নভেম্বর–ডিসেম্বর","জুলাই–আগস্ট"], a:2 },
  { qEn:"How many parakeets were rescued at Chattogram's Riazuddin market in 2017?", qBn:"২০১৭ সালে চট্টগ্রামের রিয়াজউদ্দিন বাজারে কয়টি টিয়া উদ্ধার হয়েছিল?",
    oEn:["145","445","1,445","4,145"], oBn:["১৪৫","৪৪৫","১,৪৪৫","৪,১৪৫"], a:2 },
  { qEn:"What does the Wildlife (Conservation and Security) Act 2012 do about native parakeets?", qBn:"বন্যপ্রাণী (সংরক্ষণ ও নিরাপত্তা) আইন ২০১২ দেশি টিয়ার ক্ষেত্রে কী বলে?",
    oEn:["Free to cage","Trade allowed with a shop sign","Collecting, rearing, sale and transport are prohibited","Only export is banned"],
    oBn:["খাঁচায় রাখা যায়","দোকানের সাইনবোর্ড থাকলেই ব্যবসা যায়","সংগ্রহ, পালন, বিক্রি ও পরিবহন নিষিদ্ধ","শুধু রপ্তানি নিষিদ্ধ"], a:2 },
  { qEn:"The male rose-ringed parakeet is recognised by…", qBn:"পুরুষ টিয়া চেনা যায় কীসে?",
    oEn:["A maroon shoulder patch","A thin black-and-rose neck ring","A plum-purple head","No tail"], oBn:["কাঁধে মেরুন ছোপ","গলায় সরু কালো-গোলাপি বলয়","প্লাম-বেগুনি মাথা","লেজ নেই"], a:1 },
  { qEn:"Which three parakeets here are listed Near Threatened?", qBn:"এখানকার কোন তিনটি টিয়া প্রায়-বিপন্ন তালিকাভুক্ত?",
    oEn:["Red-breasted, grey-headed, blossom-headed","Rose-ringed, plum-headed, vernal","Alexandrine, rose-ringed, vernal","Plum-headed, blossom-headed, rose-ringed"],
    oBn:["তুতা, কালোমাথা, লালমাথা","টিয়া, প্লাম-মাথা, লটকন","চন্দনা, টিয়া, লটকন","প্লাম-মাথা, লালমাথা, টিয়া"], a:0 },
  { qEn:"You see a caged native parakeet for sale. The helpful move is…", qBn:"বিক্রির জন্য খাঁচায় দেশি টিয়া দেখলে সাহায্যকারী পদক্ষেপ কোনটি?",
    oEn:["Buy it and release it","Don't buy; report it to the Forest Department / Wildlife Crime Control Unit","Feed it through the bars","Ignore it, it is legal"],
    oBn:["কিনে ছেড়ে দেওয়া","না কেনা; বন বিভাগ / বন্যপ্রাণী অপরাধ দমন ইউনিটে জানানো","খাঁচার ফাঁক দিয়ে খাওয়ানো","উপেক্ষা করা, এটি বৈধ"], a:1 },
];

const T = {
  en:{ sub:"The parakeets (টিয়া) of Bangladesh — who they are, how to tell them apart, and why the cage trade is emptying the sky. Works fully offline.",
    tabs:["Guide","Species","Identify","Keep them free","Sightings","Quiz"],
    guideH:"Why parakeets matter", guideLead:"Seven green voices over the paddy fields and forest canopy — and a trade that catches them by the thousand. Six checked facts first.",
    warnH:"Never buy a wild parakeet", warn:"Buying a caged native parakeet — even to “rescue” it — pays the trapper and orders the next catch. Under the Wildlife (Conservation and Security) Act 2012, collecting, rearing, selling and transporting native wild animals is prohibited. Report sales to the Forest Department's Wildlife Crime Control Unit instead.",
    spH:"The seven parakeets", spLead:"Search in English, বাংলা or scientific name. Sizes are approximate total length including the long tail.",
    searchPh:"Search — e.g. chandona, চন্দনা, Psittacula…", all:"All statuses", cr:"Critically endangered in BD", nt:"Near Threatened", ok:"Not flagged threatened",
    cm:"cm approx.", noSp:"No parakeet matches that search.",
    idH:"Which parakeet did you see?", idLead:"Pick what you noticed. This is a ranking helper, not a certain ID — females and young birds often lack the male's colours.",
    sizeL:"Size", sizeOpts:[["tiny","Tiny, sparrow-sized (~14 cm)"],["small","Small (~30–33 cm)"],["medium","Medium (~38–40 cm)"],["large","Large (~58 cm)"]],
    headL:"Head colour", headOpts:[["green","Green"],["grey","Grey / slate"],["pink","Pink"],["plum","Plum-purple"]],
    breastL:"Breast colour", breastOpts:[["green","Green"],["pink","Salmon-pink"]],
    idBtn:"Rank matches", idBest:"Best match", idScore:"match score",
    tradeH:"Keep them free — the cage trade in numbers", tradeLead:"Parakeets are easy to gather in large numbers, need little space and are simple to smuggle, a Wildlife Crime Control Unit inspector told The Business Standard. Try the reported price chain:",
    buyL:"Trapper receives per bird (Tk)", sellL:"Resale price when scarce (Tk)", calcBtn:"Calculate markup",
    markup:"markup", perBird:"profit per bird", flockL:"Birds in one trapped flock", flockOut:"resale value of the flock",
    badNum:"Enter positive numbers, with the resale price above the trapper price.",
    stepsH:"If you see caged native parakeets for sale",
    steps:["Do not buy — a purchase funds the next trapping round.","Note the place, date and seller details from a safe distance; a photo helps.","Report to the Forest Department / Wildlife Crime Control Unit, or the local forest office.","Share this page instead of the seller's post — online trade is where much of it now happens."],
    sightH:"My sightings", sightLead:"A private log on this device only (localStorage). Nothing leaves your browser.",
    spL:"Species", placeL:"Place", placePh:"e.g. Satchari National Park", dateL:"Date", countL:"How many", addBtn:"Add sighting",
    needPlace:"Please write where you saw it.", badDate:"Date cannot be in the future or invalid.", badCount:"Count must be between 1 and 10,000.",
    added:"Sighting added.", none:"No sightings yet — add your first above.",
    expBtn:"Export JSON", impBtn:"Import JSON", eraseBtn:"Erase all", eraseAsk:"Type DELETE to erase all sightings:",
    erased:"All sightings erased.", imported:"Sightings imported.", badImport:"That file is not a valid Parrot BD export.",
    quizH:"Parakeet quiz", quizLead:"Ten questions from this guide.", quizBtn:"Check answers", score:"You scored", best:"Best score",
    foot:"Parrot BD · Factory run #637 · Offline, no tracking, no network requests. Facts source-labelled; sizes approximate. Sightings stay in your browser." },
  bn:{ sub:"বাংলাদেশের টিয়া — তারা কারা, কীভাবে চিনবেন, আর খাঁচার ব্যবসা কেন আকাশ খালি করছে। পুরোপুরি অফলাইনে চলে।",
    tabs:["গাইড","প্রজাতি","শনাক্তকরণ","মুক্ত রাখুন","দেখা","কুইজ"],
    guideH:"টিয়া কেন গুরুত্বপূর্ণ", guideLead:"ধানক্ষেত আর বনের ছাউনির ওপর সাতটি সবুজ কণ্ঠ — আর হাজারে হাজারে ধরে ফেলা এক ব্যবসা। আগে ছয়টি যাচাই করা তথ্য।",
    warnH:"বন্য টিয়া কখনো কিনবেন না", warn:"খাঁচার দেশি টিয়া কেনা — “উদ্ধার” করতে হলেও — শিকারিকে টাকা দেয় আর পরের ধরার অর্ডার দেয়। বন্যপ্রাণী (সংরক্ষণ ও নিরাপত্তা) আইন ২০১২ অনুযায়ী দেশি বন্যপ্রাণী সংগ্রহ, পালন, বিক্রি ও পরিবহন নিষিদ্ধ। বদলে বন বিভাগের বন্যপ্রাণী অপরাধ দমন ইউনিটে জানান।",
    spH:"সাতটি টিয়া", spLead:"ইংরেজি, বাংলা বা বৈজ্ঞানিক নামে খুঁজুন। আকার লম্বা লেজসহ আনুমানিক মোট দৈর্ঘ্য।",
    searchPh:"খুঁজুন — যেমন chandona, চন্দনা, Psittacula…", all:"সব অবস্থা", cr:"বাংলাদেশে মহাবিপন্ন", nt:"প্রায়-বিপন্ন", ok:"বিপন্ন হিসেবে চিহ্নিত নয়",
    cm:"সেমি আনুমানিক", noSp:"এই খোঁজে কোনো টিয়া মিলল না।",
    idH:"কোন টিয়া দেখলেন?", idLead:"যা লক্ষ্য করেছেন বেছে নিন। এটি মিলের ক্রম সাজায়, নিশ্চিত শনাক্তকরণ নয় — স্ত্রী ও ছোট পাখির গায়ে পুরুষের রং প্রায়ই থাকে না।",
    sizeL:"আকার", sizeOpts:[["tiny","খুব ছোট, চড়ুই আকারের (~১৪ সেমি)"],["small","ছোট (~৩০–৩৩ সেমি)"],["medium","মাঝারি (~৩৮–৪০ সেমি)"],["large","বড় (~৫৮ সেমি)"]],
    headL:"মাথার রং", headOpts:[["green","সবুজ"],["grey","ধূসর"],["pink","গোলাপি"],["plum","প্লাম-বেগুনি"]],
    breastL:"বুকের রং", breastOpts:[["green","সবুজ"],["pink","গোলাপি"]],
    idBtn:"মিল সাজান", idBest:"সেরা মিল", idScore:"মিলের স্কোর",
    tradeH:"মুক্ত রাখুন — সংখ্যায় খাঁচার ব্যবসা", tradeLead:"টিয়া বড় সংখ্যায় জড়ো করা সহজ, জায়গা কম লাগে আর পাচার সহজ — বন্যপ্রাণী অপরাধ দমন ইউনিটের এক পরিদর্শক দ্য বিজনেস স্ট্যান্ডার্ডকে বলেছেন। জানা দামের শৃঙ্খলটি দেখুন:",
    buyL:"শিকারি পাখি প্রতি পায় (টাকা)", sellL:"কম থাকলে পুনর্বিক্রির দাম (টাকা)", calcBtn:"মুনাফার হার হিসাব করুন",
    markup:"দাম বৃদ্ধি", perBird:"পাখি প্রতি লাভ", flockL:"এক ঝাঁকে ধরা পাখি", flockOut:"ঝাঁকটির পুনর্বিক্রির মূল্য",
    badNum:"ধনাত্মক সংখ্যা দিন, পুনর্বিক্রির দাম শিকারির দামের বেশি হতে হবে।",
    stepsH:"বিক্রির জন্য খাঁচায় দেশি টিয়া দেখলে",
    steps:["কিনবেন না — কেনা মানেই পরের ধরার টাকা জোগানো।","নিরাপদ দূরত্ব থেকে জায়গা, তারিখ ও বিক্রেতার তথ্য লিখে রাখুন; ছবি সাহায্য করে।","বন বিভাগ / বন্যপ্রাণী অপরাধ দমন ইউনিট বা স্থানীয় বন অফিসে জানান।","বিক্রেতার পোস্টের বদলে এই পেজটি শেয়ার করুন — এখন ব্যবসার অনেকটাই অনলাইনে।"],
    sightH:"আমার দেখা", sightLead:"শুধু এই ডিভাইসে ব্যক্তিগত লগ (localStorage)। কিছুই ব্রাউজারের বাইরে যায় না।",
    spL:"প্রজাতি", placeL:"জায়গা", placePh:"যেমন সাতছড়ি জাতীয় উদ্যান", dateL:"তারিখ", countL:"কয়টি", addBtn:"দেখা যোগ করুন",
    needPlace:"কোথায় দেখেছেন লিখুন।", badDate:"তারিখ ভবিষ্যতের বা অবৈধ হতে পারবে না।", badCount:"সংখ্যা ১ থেকে ১০,০০০-এর মধ্যে হতে হবে।",
    added:"দেখা যোগ হয়েছে।", none:"এখনো কোনো দেখা নেই — ওপরে প্রথমটি যোগ করুন।",
    expBtn:"JSON রপ্তানি", impBtn:"JSON আমদানি", eraseBtn:"সব মুছুন", eraseAsk:"সব দেখা মুছতে DELETE লিখুন:",
    erased:"সব দেখা মোছা হয়েছে।", imported:"দেখা আমদানি হয়েছে।", badImport:"এই ফাইলটি বৈধ Parrot BD রপ্তানি নয়।",
    quizH:"টিয়া কুইজ", quizLead:"এই গাইড থেকে দশটি প্রশ্ন।", quizBtn:"উত্তর যাচাই করুন", score:"আপনার স্কোর", best:"সেরা স্কোর",
    foot:"Parrot BD · ফ্যাক্টরি রান #৬৩৭ · অফলাইন, কোনো ট্র্যাকিং নেই, কোনো নেটওয়ার্ক অনুরোধ নেই। তথ্যে উৎস দেওয়া; আকার আনুমানিক। দেখা আপনার ব্রাউজারেই থাকে।" },
};

/* ---- pure helpers (unit-tested) ---- */
const BN_DIGITS = "০১২৩৪৫৬৭৮৯";
function toBn(s){ return String(s).replace(/[0-9]/g, d => BN_DIGITS[+d]); }
function num(n, lang){ const s = Number(n).toLocaleString("en-IN"); return lang === "bn" ? toBn(s) : s; }
function filterSpecies(q, status){
  q = (q || "").trim().toLowerCase();
  return SPECIES.filter(s =>
    (!status || status === "all" || s.status === status) &&
    (!q || s.en.toLowerCase().includes(q) || s.bn.includes(q) || s.sci.toLowerCase().includes(q) || s.id.includes(q)));
}
function sizeBand(cm){ return cm <= 20 ? "tiny" : cm <= 34 ? "small" : cm <= 45 ? "medium" : "large"; }
function identify(size, head, breast){
  return SPECIES.map(s => {
    let score = 0;
    if (sizeBand(s.size) === size) score += 3;
    if (s.head === head) score += 3;
    if (s.breast === breast) score += 2;
    return { id: s.id, score };
  }).sort((a, b) => b.score - a.score || a.id.localeCompare(b.id));
}
function markup(buy, sell, flock){
  buy = Number(buy); sell = Number(sell); flock = Number(flock);
  if (!(buy > 0) || !(sell > buy) || !(flock >= 1) || flock > 100000) return null;
  return { pct: Math.round((sell - buy) / buy * 100), perBird: sell - buy, flockValue: sell * flock };
}
function validateSighting(place, dateStr, count, todayStr){
  if (!place || !place.trim()) return "place";
  if (!dateStr || isNaN(Date.parse(dateStr)) || dateStr > todayStr) return "date";
  count = Number(count);
  if (!Number.isInteger(count) || count < 1 || count > 10000) return "count";
  return null;
}
function quizScore(answers){ return QUIZ.reduce((n, q, i) => n + (answers[i] === q.a ? 1 : 0), 0); }
function validImport(data){
  return Array.isArray(data) && data.every(x => x && SPECIES.some(s => s.id === x.species) &&
    typeof x.place === "string" && x.place.trim() && typeof x.date === "string" &&
    Number.isInteger(x.count) && x.count >= 1 && x.count <= 10000);
}
if (typeof module !== "undefined") module.exports = { SPECIES, FACTS, QUIZ, filterSpecies, identify, markup, validateSighting, quizScore, validImport, toBn, sizeBand };

/* ---- UI ---- */
if (typeof document !== "undefined") {
  const $ = id => document.getElementById(id);
  const esc = s => String(s).replace(/[&<>"']/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
  let lang = localStorage.getItem("parrotbd-lang") || "en";
  let favs = JSON.parse(localStorage.getItem("parrotbd-favs") || "[]");
  let sightings = JSON.parse(localStorage.getItem("parrotbd-sightings") || "[]");
  const tabIds = ["guide","species","identify","trade","sightings","quiz"];
  let tab = "guide";

  function render(){
    const t = T[lang];
    document.documentElement.lang = lang === "bn" ? "bn" : "en";
    $("subtitle").textContent = t.sub;
    $("langBtn").textContent = lang === "bn" ? "English" : "বাংলা";
    $("foot").textContent = t.foot;
    $("tabs").innerHTML = tabIds.map((id, i) =>
      `<button type="button" role="tab" data-tab="${id}" aria-selected="${tab === id}">${t.tabs[i]}</button>`).join("");
    document.querySelectorAll("#tabs button").forEach(b => b.onclick = () => { tab = b.dataset.tab; render(); });
    tabIds.forEach(id => $("tab-" + id).hidden = tab !== id);
    ({ guide: rGuide, species: rSpecies, identify: rIdentify, trade: rTrade, sightings: rSightings, quiz: rQuiz })[tab]();
  }
  function rGuide(){
    const t = T[lang];
    $("tab-guide").innerHTML = `<h2>${t.guideH}</h2><p class="lead">${t.guideLead}</p>
      <div class="grid">${FACTS.map(f => `<div class="card"><div class="big">${lang === "bn" ? toBn(f.big) : f.big}</div>
        <p>${lang === "bn" ? f.bn : f.en}</p><p class="src">${esc(f.src)}</p></div>`).join("")}</div>
      <div class="warn"><h3>⚠ ${t.warnH}</h3><p>${t.warn}</p></div>`;
  }
  function rSpecies(){
    const t = T[lang];
    $("tab-species").innerHTML = `<h2>${t.spH}</h2><p class="lead">${t.spLead}</p>
      <div class="row"><div><label for="q">${lang === "bn" ? "খুঁজুন" : "Search"}</label>
      <input id="q" type="search" placeholder="${t.searchPh}"></div>
      <div><label for="st">${lang === "bn" ? "অবস্থা" : "Status"}</label>
      <select id="st"><option value="all">${t.all}</option><option value="cr">${t.cr}</option>
      <option value="nt">${t.nt}</option><option value="ok">${t.ok}</option></select></div></div>
      <div id="spList" class="grid"></div>`;
    const draw = () => {
      const list = filterSpecies($("q").value, $("st").value);
      $("spList").innerHTML = list.length ? list.map(s => `<div class="card">
        <button class="fav" data-fav="${s.id}" aria-label="favourite">${favs.includes(s.id) ? "★" : "☆"}</button>
        <h3>${lang === "bn" ? s.bn : s.en}</h3><div class="sci">${s.sci} · ${lang === "bn" ? s.en : s.bn}</div>
        <span class="badge b-${s.status}">${t[s.status]}</span>
        <div class="bar"><i style="width:${Math.round(s.size / 58 * 100)}%"></i></div>
        <div>${num(s.size, lang)} ${t.cm}</div>
        <p>${lang === "bn" ? s.whereBn : s.whereEn}</p><p>${lang === "bn" ? s.noteBn : s.noteEn}</p></div>`).join("")
        : `<div class="empty">${t.noSp}</div>`;
      document.querySelectorAll("[data-fav]").forEach(b => b.onclick = () => {
        const id = b.dataset.fav;
        favs = favs.includes(id) ? favs.filter(x => x !== id) : [...favs, id];
        localStorage.setItem("parrotbd-favs", JSON.stringify(favs)); draw();
      });
    };
    $("q").oninput = draw; $("st").onchange = draw; draw();
  }
  function opts(list){ return list.map(([v, l]) => `<option value="${v}">${l}</option>`).join(""); }
  function rIdentify(){
    const t = T[lang];
    $("tab-identify").innerHTML = `<h2>${t.idH}</h2><p class="lead">${t.idLead}</p>
      <label for="iSize">${t.sizeL}</label><select id="iSize">${opts(t.sizeOpts)}</select>
      <label for="iHead">${t.headL}</label><select id="iHead">${opts(t.headOpts)}</select>
      <label for="iBreast">${t.breastL}</label><select id="iBreast">${opts(t.breastOpts)}</select>
      <button class="btn" id="iBtn" type="button">${t.idBtn}</button><div id="iOut"></div>`;
    $("iBtn").onclick = () => {
      const ranked = identify($("iSize").value, $("iHead").value, $("iBreast").value);
      $("iOut").innerHTML = `<table>${ranked.map((r, i) => {
        const s = SPECIES.find(x => x.id === r.id);
        return `<tr><td>${i === 0 ? "🏆 " + t.idBest + ": " : ""}<strong>${lang === "bn" ? s.bn : s.en}</strong> <span class="sci">${s.sci}</span></td>
          <td>${num(r.score, lang)}/${num(8, lang)} ${t.idScore}</td></tr>`; }).join("")}</table>`;
    };
  }
  function rTrade(){
    const t = T[lang];
    $("tab-trade").innerHTML = `<h2>${t.tradeH}</h2><p class="lead">${t.tradeLead}</p>
      <div class="row"><div><label for="buy">${t.buyL}</label><input id="buy" type="number" value="350" min="1"></div>
      <div><label for="sell">${t.sellL}</label><input id="sell" type="number" value="1350" min="1"></div></div>
      <label for="flock">${t.flockL}</label><input id="flock" type="number" value="100" min="1">
      <button class="btn" id="cBtn" type="button">${t.calcBtn}</button><div id="cOut" class="msg"></div>
      <h3>${t.stepsH}</h3><ol>${t.steps.map(s => `<li>${s}</li>`).join("")}</ol>`;
    $("cBtn").onclick = () => {
      const r = markup($("buy").value, $("sell").value, $("flock").value);
      $("cOut").textContent = r
        ? `${num(r.pct, lang)}% ${t.markup} · Tk ${num(r.perBird, lang)} ${t.perBird} · Tk ${num(r.flockValue, lang)} ${t.flockOut}`
        : t.badNum;
    };
  }
  function rSightings(){
    const t = T[lang];
    const today = new Date().toISOString().slice(0, 10);
    $("tab-sightings").innerHTML = `<h2>${t.sightH}</h2><p class="lead">${t.sightLead}</p>
      <label for="sSp">${t.spL}</label><select id="sSp">${SPECIES.map(s =>
        `<option value="${s.id}">${lang === "bn" ? s.bn : s.en}</option>`).join("")}</select>
      <div class="row"><div><label for="sPlace">${t.placeL}</label><input id="sPlace" placeholder="${t.placePh}"></div>
      <div><label for="sDate">${t.dateL}</label><input id="sDate" type="date" value="${today}" max="${today}"></div></div>
      <label for="sCount">${t.countL}</label><input id="sCount" type="number" value="1" min="1" max="10000">
      <button class="btn" id="sAdd" type="button">${t.addBtn}</button><div id="sMsg" class="msg"></div>
      <div id="sList" style="margin-top:16px"></div>
      <button class="btn alt" id="sExp" type="button">${t.expBtn}</button>
      <button class="btn alt" id="sImp" type="button">${t.impBtn}</button>
      <button class="btn danger" id="sErase" type="button">${t.eraseBtn}</button>
      <input id="sFile" type="file" accept="application/json" hidden>`;
    const draw = () => {
      $("sList").innerHTML = sightings.length
        ? `<table>${sightings.map(x => { const s = SPECIES.find(y => y.id === x.species);
            return `<tr><td><strong>${lang === "bn" ? s.bn : s.en}</strong></td><td>${esc(x.place)}</td>
              <td>${lang === "bn" ? toBn(x.date) : x.date}</td><td>×${num(x.count, lang)}</td></tr>`; }).join("")}</table>`
        : `<div class="empty">${t.none}</div>`;
    };
    const save = () => localStorage.setItem("parrotbd-sightings", JSON.stringify(sightings));
    $("sAdd").onclick = () => {
      const err = validateSighting($("sPlace").value, $("sDate").value, $("sCount").value, today);
      if (err) { $("sMsg").textContent = err === "place" ? t.needPlace : err === "date" ? t.badDate : t.badCount; return; }
      sightings.push({ species: $("sSp").value, place: $("sPlace").value.trim(), date: $("sDate").value, count: Number($("sCount").value) });
      save(); $("sMsg").textContent = t.added; draw();
    };
    $("sExp").onclick = () => {
      const a = document.createElement("a");
      a.href = URL.createObjectURL(new Blob([JSON.stringify(sightings, null, 2)], { type: "application/json" }));
      a.download = "parrot-bd-sightings.json"; a.click(); URL.revokeObjectURL(a.href);
    };
    $("sImp").onclick = () => $("sFile").click();
    $("sFile").onchange = async e => {
      try {
        const data = JSON.parse(await e.target.files[0].text());
        if (!validImport(data)) throw new Error("bad");
        sightings = data; save(); $("sMsg").textContent = t.imported; draw();
      } catch { $("sMsg").textContent = t.badImport; }
    };
    $("sErase").onclick = () => {
      if (prompt(t.eraseAsk) === "DELETE") { sightings = []; save(); $("sMsg").textContent = t.erased; draw(); }
    };
    draw();
  }
  function rQuiz(){
    const t = T[lang];
    const best = Number(localStorage.getItem("parrotbd-best") || 0);
    $("tab-quiz").innerHTML = `<h2>${t.quizH}</h2><p class="lead">${t.quizLead} ${t.best}: ${num(best, lang)}/${num(QUIZ.length, lang)}</p>
      ${QUIZ.map((q, i) => `<div class="q"><p>${num(i + 1, lang)}. ${lang === "bn" ? q.qBn : q.qEn}</p>
        ${(lang === "bn" ? q.oBn : q.oEn).map((o, j) =>
          `<label><input type="radio" name="q${i}" value="${j}"> ${o}</label>`).join("")}</div>`).join("")}
      <button class="btn" id="qBtn" type="button">${t.quizBtn}</button><div id="qOut" class="msg"></div>`;
    $("qBtn").onclick = () => {
      const answers = QUIZ.map((_, i) => {
        const el = document.querySelector(`input[name=q${i}]:checked`);
        return el ? Number(el.value) : -1;
      });
      const score = quizScore(answers);
      if (score > best) localStorage.setItem("parrotbd-best", String(score));
      $("qOut").textContent = `${t.score} ${num(score, lang)}/${num(QUIZ.length, lang)}`;
    };
  }
  $("langBtn").onclick = () => {
    lang = lang === "bn" ? "en" : "bn";
    localStorage.setItem("parrotbd-lang", lang); render();
  };
  render();
}
