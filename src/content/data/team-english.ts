// English for what the teams wrote in Korean, by the last six characters of a team's address (they
// stay when the rest is renamed). `of` is the fingerprint of the Korean it was made from
// (src/lib/teams/english.ts): once a team edits its Korean, that piece shows in Korean again until
// it is translated anew.
export type TeamEnglish = Partial<Record<'name' | 'tagline' | 'intro', { of: string; en: string }>>;

export const teamEnglish: Record<string, TeamEnglish> = {
  // ardors
  a38e23: {
    tagline: {
      of: 'c51e1ab54049',
      en: 'A visual replay tool that helps you understand the code AI wrote',
    },
    intro: {
      of: '4e68acd10888',
      en: "AI coding tools let people build products fast, but many solo builders can't follow how the code works or where it fails, and lose their grip on the project. ardors analyzes AI-made code changes locally and shows them as a visual replay of user flows, state changes and failure paths, so builders understand their own code again and can carry on by themselves.",
    },
  },
  // ASTRA
  '52a277': {
    tagline: {
      of: 'ca602407947b',
      en: 'A platform that takes K-pop-inspired fashion from discovery to purchase abroad',
    },
    intro: {
      of: '8ecf98267792',
      en: 'ASTRA is building MOA, a service that connects every step for overseas shoppers who love K-pop style, from finding Korean fashion to buying it. It is running as an MVP.',
    },
  },
  // DEEP:DIVE
  '730f5d': {
    tagline: { of: 'a99dc5e04f6f', en: 'PocaCatch: AI that automates K-pop photocard group buys' },
    intro: {
      of: '0a8ca55fa23b',
      en: 'In photocard group buys, organizers sort everything by hand and make mistakes, while participants pay large sums up front and wait anxiously for the split. PocaCatch keeps a shared report that updates for everyone as each person fills it in; upload a photo of the receipt or waybill, and AI reads it, checks it and divides up the cards.',
    },
  },
  // EARS
  '15bea1': {
    tagline: { of: 'b2929a5fc214', en: 'Taillor: a shopping platform for dog clothes that fit' },
    intro: {
      of: '93776979bf58',
      en: 'Every dog-wear brand sizes differently, so owners choose clothes without sizes they can trust. Taillor is a curated platform that gathers many brands in one place, where you can filter to find clothes, check the size that fits your dog, and discover looks in a styling magazine.',
    },
  },
  // Harmony Class
  '8f6941': {
    tagline: {
      of: 'e73906127824',
      en: 'Learning materials that help students grasp ideas efficiently',
    },
    intro: {
      of: '2d2fb0d795c2',
      en: "Today's textbooks and lectures are hard to adapt to each student, and lack well-timed review and checks of understanding. To fix that, Harmony Class makes learning materials that explain hard ideas, such as differentiation, through motion.",
    },
  },
  // Kaffol
  ea38ac: {
    tagline: {
      of: '9507d6298ab4',
      en: "Analyzes children's language development and turns it into play-based learning",
    },
    intro: {
      of: '0b008e7f7f03',
      en: "Kaffol is for parents of children aged 5 to 6. It collects a child's voice and behavior, analyzes their language development, and turns the result into real play-based learning. The team is building speech recognition (ASR) made to understand children accurately.",
    },
  },
  // KYOT
  '03a493': {
    name: { of: '67ea14581643', en: 'KYOT' },
    tagline: {
      of: '41d0ee2192ea',
      en: 'Matches seniors who need everyday care with local gig workers',
    },
    intro: {
      of: '369dc8e39f55',
      en: "Senior centers are short of staff to plan and run new programs. KYOT designs intergenerational programs, such as restoring old photos or learning digital skills, and matches trained students and young people to each center's schedule. Centers get new programs without the burden, seniors get emotional care, and the young people who run them get new jobs.",
    },
  },
  // M&Y Studio
  '527048': {
    tagline: {
      of: 'f16859b7844c',
      en: '"Play Today, Power Tomorrow." Comfort, empathy and hope, through games',
    },
    intro: {
      of: 'dc5f3f5a788d',
      en: 'M&Y Studio is an indie game team that brings the energy of a brighter tomorrow through games.\nThe moment you read our name, we become your team too.',
    },
  },
  // Laplas
  '0ab912': {
    tagline: { of: '348f6af1b464', en: "The AI brain that remembers all of your team's context" },
    intro: {
      of: 'c094444b8537',
      en: "Laplas is collaboration infrastructure that gathers a team's scattered work context automatically and records who decided what, and why, as a causal graph. Tools may change and people may leave, but the history of the team's thinking stays.",
    },
  },
  // Movdby
  '2dcbbe': {
    name: { of: '6cbe61dfc534', en: 'Movdby' },
    tagline: {
      of: '1aa6acc6785e',
      en: 'Fighting over the same thing again? Uri Sai, a service for couples',
    },
    intro: {
      of: '53a82ec783ce',
      en: 'Movdby is a team that wants to be moved by its customers, and to move them in turn. It built TimeCally, a tool for finding a time to meet, and won 68 users; building on that, it is now making Uri Sai ("between us"), a service that eases the arguments couples keep having.',
    },
  },
  // One's Movie
  '6c4f02': {
    tagline: { of: 'c00513fccb71', en: 'Scenemap: where your ordinary days become a film' },
    intro: {
      of: '7eb7b48b52cf',
      en: "One's Movie makes Scenemap in the belief that a person's life is a film. People record and share the places and feelings of the neighborhoods and streets they spend their days in, and find the thrill of travel without going far.",
    },
  },
  // Opshift
  a5e4f2: {
    tagline: {
      of: '7092cd09a4a5',
      en: 'An AI agent that runs patent-office administration instead of staff',
    },
    intro: {
      of: 'a5be5acf0193',
      en: "opshift is a team of three building IPIT, a service in which AI does the administrative work of patent law firms.\n\nProduct\nIPIT does the work that administrative staff at patent firms used to do. It gathers cases, clients, notices, deadlines and costs in one place, and AI reads each notice to prepare the deadline, the invoice and a draft email to the client. People only check and approve. It has every main feature of existing patent management software, and in a proof of concept at a real firm it cut the time for automated repetitive work by more than 90% compared with doing it by hand. The team plans to grow it into an Agent Harness for patent firms that connects a firm's data and rules directly to AI agents.\n\nTeam\n- Kim Yunsu (CEO, Mechanical Engineering): worked at a patent firm for about three years, leading its AI transformation. Leads product planning, development and the on-site proof of concept, and has interviewed more than ten patent attorneys and practitioners.\n- Jeong Woochan (Statistics): has built and run real-time data pipelines and automation systems. In charge of AI, the backend and automation logic.\n- Choi Seunghyeon (Business Administration): was selected for the U300 student startup program as PM of a previous team. In charge of schedules and priorities, market validation and the business model.",
    },
  },
  // Popvia
  '38f9e4': {
    tagline: {
      of: '972c6396187c',
      en: 'Seongsu pop-up info in Chinese, with a one-day route made for you',
    },
    intro: {
      of: '5e93f09b25e8',
      en: "Popvia plans pop-up routes in Seongsu for international visitors, above all independent Chinese travelers in their 20s and 30s and Chinese students in Korea.\n\nThe problem\nEven visitors who have heard of Seongsu's pop-ups find it hard to get to them. Information is scattered across Naver, Instagram and brand accounts, mostly in Korean, and they have to plan a route through several pop-ups on a short trip by themselves.\n\nPopvia solves this in three ways.\n1. All the information in one place: Seongsu pop-ups in Chinese, based on official sources and the team's own visits.\n2. AI routes: pick two or three pop-ups and get the order and the route automatically.\n3. Nearby picks: cafes, restaurants and photo spots along the way.\n\nAt an SKKU Chinese student association event in October it gained 160 new users, reaching 202 in four weeks. Of those who left a review, 90% named the automatic routes as the best feature.\nIts Xiaohongshu account has 211 followers and more than 1,000 likes, and it is growing its users starting with the SKKU Chinese student association.\n\nTeam\nPopvia is an SKKU student startup of Koreans and Chinese. Its strength is that it understands its Chinese users, and can test ideas with them, inside the team itself.\n\nBusiness\n- Jeong Gyeonghwa (CEO), Kim Taewan (CSO)\nApp\n- Kim Gyeongmin (CTO), Lee Gyeomhui, Kim Naeun (CDO)\nContent\n- Yu Ilso (CMO), Kim Jueun (CCO)",
    },
  },
  // Q
  '66fb37': {
    tagline: { of: 'cc6f5552c2d1', en: 'RepliQA: an AI platform that automates QA' },
    intro: {
      of: '56b4a6de21fd',
      en: 'Under the motto "Question, Quality, Q", Q is building RepliQA, which automates software quality assurance (QA) with AI. It is now validating its MVP.',
    },
  },
  // R&Do
  '5abc63': {
    name: { of: '3e1e258e9bc6', en: 'R&Do' },
    tagline: {
      of: 'bf16c13ea7da',
      en: "Researchers' time, back to researchers. RnDo Ops, an AI agent for research admin",
    },
    intro: {
      of: '1ed73e12685a',
      en: "RnDo Ops is an AI agent that helps researchers through the whole of their complex administrative work. It was selected for the Ministry of SMEs and Startups' Startup-Centered University program and the U300 student startup program, and is running a proof of concept with university labs.",
    },
  },
  // Re:Melody
  '145e57': {
    tagline: { of: '963d570747c7', en: 'Dodori: a mobile service that turns feelings into music' },
    intro: {
      of: '0c3b7ab1bee8',
      en: 'Re:Melody is building Dodori, a mobile service that connects feelings and music. It has finished its first beta test and user interviews, and is preparing a second, closed beta and its launch.',
    },
  },
  // SlowSweet
  '83b55d': {
    name: { of: '9a46207c64d7', en: 'SlowSweet' },
    tagline: {
      of: '85b2b96b8990',
      en: 'Starch from functional rice that slows glucose absorption',
    },
    intro: {
      of: '8cbcb9199ed9',
      en: "SlowSweet is an agriculture-based food-tech company that turns Korean functional rice into everyday foods and food ingredients. Our products take different forms but start from the same idea: keep eating the meals you know, and make what goes into them better.\n\nHow we started\n- Our CEO, Jeong Uihyeon, grew up in a farming family in Damyang. Living with diabetes for years, she kept asking how much of her daily food she would have to change to be healthy.\n- It began with the functional rice her father grew for her. Rather than only explain what the rice does, we decided to make a product a family could really cook and eat.\n- We are now taking that experience beyond people's tables, to dogs' everyday meals and to food manufacturing.\n\nThe rice we work with\n- Our key ingredient is Dodam rice, a functional, high-amylose rice that the Rural Development Administration spent ten years developing for people with diabetes. Drawing on its resistant starch, we study how to mill it into powder and use it in food.\n- We develop natural functional ingredients by physical processing rather than chemical treatment. We check not only the numbers but taste, texture, how it mixes with other ingredients and whether it can be produced.\n- We have completed technology transfer and prototype manufacturing tests, and are refining ingredient specifications and the manufacturing process so that research results hold in real products.\n\nWhat we are making\n- Hamkke Rice for the whole family | On sale\n  A rice blend made so that a family can eat together from one pot. We sell a regular and a black-rice blend online and as gifts. It is our first business, from growing and sourcing the rice to blending, packing, orders and delivery.\n\n- slow for us | Launching in December\n  A powder to mix into the everyday meals of dogs that cannot change food suddenly. Our own dog is fixated on food, so we always weighed weight control against the joy of eating. With prototypes we are checking whether it is easy for owners to use daily, whether dogs like it, and how to feed it.\n\n- BOWLI | Convenience food for people, in development\n  A rice-based powder to add to yogurt, cereal or drinks. We are testing forms that fit into a meal people already eat rather than one they must prepare anew.\n\n- Functional rice ingredients | Long-term direction\n  Using what we learn from making consumer products and how people respond, we want to standardize rice-based functional ingredients for food and pet-food companies. Formulas for each use, consistent quality, labeling and certification are still to be validated.\n\nHow we work\n- We check ingredients where they are grown and made, and do our own milling, cooking and packing tests.\n- We have explained our products and heard responses at exhibitions and tastings in Korea and in customer interviews in the US. We learned that showing which meal it goes in, and how, matters more than a long explanation of an unfamiliar ingredient.\n- A team with experience in farming, research, sales and marketing looks after everything together, from growing the ingredients to developing and selling the products.",
    },
  },
  // Starlight
  '150242': {
    tagline: {
      of: 'eddbb129a9ab',
      en: 'An AI solution that turns ideas into polished business plans',
    },
    intro: {
      of: 'e453515c80df',
      en: "Ever felt stuck in front of a business plan for a startup grant? Starlight's guided editor gives your plan the structure reviewers look for, and its AI report shows your score, strengths and weaknesses. Once you pass a certain score, it connects you with a vetted expert to polish the last details.",
    },
  },
  // STROPS (formerly LOCALLY)
  '1e180a': {
    name: { of: 'e3ad70865cc7', en: 'STROPS (formerly LOCALLY)' },
    tagline: {
      of: '2e2c19740feb',
      en: 'Sports branding that builds the brands of promising, undiscovered athletes',
    },
    intro: {
      of: '8eedb2f99227',
      en: "In Korean sports, an athlete's value is first set at their professional contract, so from high school until just before the draft no one is promoting them. STROPS finds promising athletes, plans and runs a channel and content for each, connects the recognition they build with sponsors and media, and reports the results.",
    },
  },
  // Local Curator
  '8083be': {
    name: { of: '2602581b6458', en: 'Local Curator' },
    tagline: {
      of: '5c66e9b6662e',
      en: 'Reading neighborhoods like magazines, and introducing the mates to walk them with',
    },
    intro: {
      of: 'ba624eb58005',
      en: "Local Curator is a team that reads a neighborhood like a magazine. We wonder where an old shop's name came from, or why a friend who lives here always takes the long way home. We add our own taste to the stories we find, and introduce neighborhoods worth a walk and the mates who will show you around.",
    },
  },
  // Team Ber
  '81d93d': { name: { of: '5c3974fad259', en: 'Team Ber' } },
  // Kkotsin
  d469df: { name: { of: 'ff3256cb1a43', en: 'Kkotsin' } },
  // twt (Hwasumok)
  '35d241': {
    name: { of: 'c4ccf0c76da0', en: 'twt (Hwasumok)' },
    tagline: { of: '21223fe0d512', en: 'Turns collected waste into eco-friendly composite wood' },
    intro: {
      of: 'bffa3406dbd0',
      en: 'Hwasumok is short for the Chinese characters for change (化), collection (收) and wood (木). We mold aseptic and milk cartons, which are rarely recycled, and coffee grounds without chemical adhesives, upcycling them into eco-friendly interior building materials that give off no harmful substances and can be recycled again. We aim to supply B2B markets such as schools, hospitals and public institutions.',
    },
  },
  // Wheatfield
  c94459: {
    tagline: {
      of: '522a057509d2',
      en: 'Software that helps research teams run more projects with the same people',
    },
    intro: {
      of: '821dbca74f69',
      en: 'I am Yu Seongwoo, CEO of Wheatfield. We improve the repetitive work of sorting and checking data in research, and help research teams use the experience they have built in their next project.\n\nOur own XP pipeline records what was tried and why the method changed, together with the original data. What researchers confirm builds up within the team, and we apply the product so that it is used in real research.\n\nWe have signed an NDA with a Malaysian biotech company and are discussing using it to prepare data before analysis. We will prove it in biotech first, then take the same product to other fields such as batteries and materials.\n\nWe would like to meet principal investigators and CEOs who are thinking about repetitive work and know-how in research, and experts in related industries.',
    },
  },
  // Yureka
  '611408': {
    tagline: {
      of: 'd5542a1c2e9a',
      en: "Your child's studies and career path, with mentors who have walked it",
    },
    intro: {
      of: 'de86c50f20d0',
      en: "Yureka is an edtech team that connects students' search for a career with real experience such as mentoring and campus visits. With mentors from 12 universities in Korea and abroad, it runs one-on-one study and admissions mentoring, campus visits, personalized tutoring, and career programs for schools and organizations.",
    },
  },
};
