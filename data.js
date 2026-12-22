/**
 * Explore Puttur — Verified Local Discovery Dataset (Puttur, Dakshina Kannada, Karnataka)
 * Coverage: places verified within approximately 10 km of Puttur KSRTC Bus Stand
 *
 * Data Integrity Rules:
 * - Only verified Puttur, Dakshina Kannada entries are included.
 * - Unverified fields (hours, phone, price, rating, reviewCount) are omitted rather than guessed.
 * - Real Wikimedia Commons photographs carry CC BY-SA 4.0 attribution.
 * - Replace any card's visual simply by placing a JPG at its listed `image` path.
 */

const PUTTUR_PLACES = [
  // =========================================================================
  // TEMPLES & SPIRITUAL
  // =========================================================================
  {
    id: "mahalingeshwara-temple",
    name: "Mahatobhara Sri Mahalingeshwara Temple",
    category: "temples",
    categoryLabel: "Temple",
    subcategories: ["Temples", "Heritage", "Places"],
    locality: "Nellikatte",
    address: "Nellikatte, Puttur, Dakshina Kannada, Karnataka 574201",
    hours: "5:00 AM – 1:00 PM, 4:00 PM – 8:00 PM (Daily Poojas ~5:30 AM, 12:00 PM, 8:00 PM)",
    rating: 4.8,
    reviewCount: "5,700+ reviews",
    reviewSource: "Public directory listing",
    reviews: [
      "Ancient 12th-century Shiva temple in the heart of Puttur with serene woodwork architecture and vibrant Puttur Jatre traditions.",
      "Well-maintained temple complex with ample parking and a clean, organized atmosphere for families and devotees."
    ],
    summary: "Puttur's iconic 12th-century Shiva temple, famed for traditional coastal woodwork, Puttur Jatre, and Puttur Bedi celebrations.",
    description: "Situated in Nellikatte at the spiritual heart of Puttur, Mahatobhara Sri Mahalingeshwara Temple is the town's defining landmark. Devotees gather daily for morning, noon, and evening rituals, while its annual Brahma Rathotsava (Puttur Jatre) and traditional Puttur Bedi fireworks draw visitors from across Dakshina Kannada.",
    visitorTips: [
      "Morning darshan (5:30 AM – 8:30 AM) offers the quietest atmosphere.",
      "Traditional modest attire is recommended inside the sanctum courtyard.",
      "Located ~400 m from Puttur KSRTC Bus Stand with dedicated parking nearby."
    ],
    history: "Dating back to the 12th century, the shrine blends classic Tulunadu timber-and-stone craftsmanship with local Daiva traditions such as Panjurli and close cultural ties to Balnadu.",
    image: "images/mahalingeshwara-temple.jpg",
    photoType: "real",
    photoCredit: "Wikimedia Commons (CC BY-SA 4.0)",
    gallery: [
      { src: "images/mahalingeshwara-temple.jpg", caption: "Main sanctum roof and Nandi Mantapa" },
      { src: "images/mahalingeshwara-temple-entrance.jpg", caption: "Traditional gopura entrance gateway" },
      { src: "images/mahalingeshwara-temple-chariot.jpg", caption: "Festival Brahma Ratha during Puttur Jatre" },
      { src: "images/mahalingeshwara-temple-bedi.jpg", caption: "Puttur Bedi traditional festival fireworks" }
    ],
    mapsQuery: "Mahatobhara Sri Mahalingeshwara Temple, Puttur, Karnataka",
    featured: true,
    keywords: ["temple", "shiva", "mahalingeshwara", "jatre", "bedi", "nellikatte", "spiritual"]
  },
  {
    id: "kemminje-temple",
    name: "Kemminje Sri Shanmukha Subrahmanya & Sri Maha Vishnu Temple",
    category: "temples",
    categoryLabel: "Temple",
    subcategories: ["Temples", "Places"],
    locality: "Kemminje",
    address: "Kemminje, Puttur Taluk, Dakshina Kannada, Karnataka 574202",
    hours: "6:00 AM – 9:30 PM (afternoon break varies seasonally)",
    rating: 4.8,
    reviewSource: "Public directory listing",
    reviews: [
      "Peaceful and divine composite shrine where Lord Shanmukha Subrahmanya and Lord Maha Vishnu are worshipped together.",
      "Clean, serene grounds especially vibrant during monthly Shashti and annual Subramanya Shashti."
    ],
    summary: "Revered composite temple in Kemminje dedicated jointly to Lord Shanmukha Subrahmanya and Lord Maha Vishnu.",
    description: "One of Puttur Taluk's deeply respected spiritual complexes, Kemminje Temple is visited year-round for serpent-related rituals, Shashti sevas, and calm morning prayers away from town traffic.",
    visitorTips: [
      "Special poojas draw larger crowds on Shashti days.",
      "Situated in Kemminje near the Darbe–Subramanya corridor."
    ],
    history: "Known locally for uniting Shaiva (Subrahmanya) and Vaishnava (Maha Vishnu) worship within one historic Kemminje kshetra.",
    image: "images/kemminje-temple.jpg",
    photoType: "illustrated",
    mapsQuery: "Kemminje Sri Shanmukha Subrahmanya Temple, Puttur, Karnataka",
    keywords: ["kemminje", "shanmukha", "subrahmanya", "vishnu", "shashti", "temple"]
  },
  {
    id: "mahamaya-temple",
    name: "Shree Mahamaya Temple",
    category: "temples",
    categoryLabel: "Temple",
    subcategories: ["Temples", "Places"],
    locality: "Town Centre",
    address: "Mahamaya Temple Road, Puttur, Dakshina Kannada, Karnataka 574201",
    hours: "6:00 AM – 12:30 PM, 5:00 PM – 8:30 PM",
    rating: 4.6,
    reviewSource: "Public directory listing",
    reviews: [
      "Centrally located Devi shrine with peaceful coastal architecture and attentive daily ritual upkeep."
    ],
    summary: "Historic central Devi shrine on Mahamaya Temple Road offering quiet darshan right in Puttur town.",
    description: "Dedicated to Goddess Mahamaya, a form of Shakti/Durga, this accessible town-centre temple anchors Mahamaya Temple Road and welcomes daily worshippers and festival devotees alike.",
    visitorTips: [
      "Easy walking access from Bolwar, Main Road, and nearby lodges."
    ],
    history: "Long-standing Shakti shrine woven into Puttur town's historic temple circuit.",
    image: "images/mahamaya-temple.jpg",
    photoType: "illustrated",
    mapsQuery: "Shree Mahamaya Temple, Mahamaya Temple Road, Puttur, Karnataka",
    keywords: ["mahamaya", "devi", "temple", "shakti", "town"]
  },
  {
    id: "balnadu-ullalthi",
    name: "Balnadu Sri Dandanayaka & Ullalthi Daivasthana",
    category: "temples",
    categoryLabel: "Daivasthana",
    subcategories: ["Temples", "Heritage", "Places"],
    locality: "Balnadu",
    address: "Balnadu, Nehru Nagar, Puttur, Dakshina Kannada, Karnataka 574203",
    hours: "6:00 AM – 8:00 PM (varies during annual Kola & Seva days)",
    reviews: [
      "Deeply revered Tulunadu Daivasthana preserving authentic ancestral customs and historic ties to Puttur Jatre."
    ],
    summary: "Ancient Tulunadu Daiva sanctuary in Balnadu celebrated for traditional kola rituals and ties to Puttur Jatre.",
    description: "Rather than a conventional stone temple, Balnadu Sri Dandanayaka Ullalthi Kshetra is a sacred Daivasthana at the heart of Tulunadu spirit worship. Its annual ceremonies connect directly with Mahalingeshwara Temple during the Puttur Jatre season.",
    visitorTips: [
      "Respect traditional dress and local custom guidelines observed inside the sanctuary."
    ],
    history: "An enduring pillar of Tulunadu Bhoota Kola heritage, maintaining centuries-old ceremonial bonds with Puttur's civic and temple festivals.",
    image: "images/balnadu-ullalthi.jpg",
    photoType: "illustrated",
    mapsQuery: "Balnadu Sri Dandanayaka Ullalthi Daivasthana, Puttur, Karnataka",
    keywords: ["balnadu", "ullalthi", "daivasthana", "dandanayaka", "temple", "jatre"]
  },
  {
    id: "raghavendra-mutt",
    name: "Sri Guru Raghavendra Swamy Mutt",
    category: "temples",
    categoryLabel: "Spiritual Mutt",
    subcategories: ["Temples", "Places"],
    locality: "Kallare",
    address: "Kallare, Puttur, Dakshina Kannada, Karnataka 574201",
    rating: 4.6,
    reviewCount: "~200 ratings",
    reviewSource: "Public directory listing",
    reviews: [
      "Quiet devotional matha in Kallare popular for Thursday prayers and calm morning darshan."
    ],
    summary: "Peaceful Rayara Mutt branch in Kallare known for Thursday bhajans and serene prayer spaces.",
    description: "Located in Kallare near Puttur town, Sri Guru Raghavendra Swamy Seva Samithi offers a tranquil spiritual retreat for devotees seeking daily pooja, Thursday evening rituals, and quiet contemplation.",
    image: "images/raghavendra-mutt.jpg",
    photoType: "illustrated",
    mapsQuery: "Sri Guru Raghavendra Swamy Mutt, Kallare, Puttur, Karnataka",
    keywords: ["raghavendra", "mutt", "rayara", "kallare", "temple"]
  },
  {
    id: "mai-de-deus-church",
    name: "Mai De Deus Church",
    category: "temples",
    categoryLabel: "Historic Church",
    subcategories: ["Temples", "Heritage", "Places"],
    locality: "Sona Bazar",
    address: "Sona Bazar, Puttur, Dakshina Kannada, Karnataka 574201",
    rating: 4.6,
    reviewSource: "Public directory listing",
    reviews: [
      "Historic Catholic parish church in central Puttur praised for its peaceful campus and community heritage."
    ],
    summary: "Historic Catholic parish in Sona Bazar central to Puttur's Christian heritage and educational legacy.",
    description: "Mai De Deus Church has anchored Puttur's Catholic community for generations, closely linked with landmark parish educational initiatives including the St. Philomena institutions.",
    history: "Established decades ago as Puttur's mother parish, its former parish priests helped shape regional education across Dakshina Kannada.",
    image: "images/mai-de-deus-church.jpg",
    photoType: "illustrated",
    mapsQuery: "Mai De Deus Church, Puttur, Karnataka",
    keywords: ["church", "mai de deus", "christian", "sona bazar", "heritage"]
  },
  {
    id: "beeramale-hill",
    name: "Beeramale Hill (Birumale Gudde)",
    category: "nature",
    categoryLabel: "Hill & Viewpoint",
    subcategories: ["Nature", "Places"],
    locality: "Beeramale",
    address: "Beeramale Hill Road (~3–4 km from Puttur Town), Dakshina Kannada, Karnataka 574201",
    hours: "Approx. 6:00 AM – 7:00 PM (daylight hours recommended)",
    rating: 4.4,
    reviewSource: "Public travel listings",
    reviews: [
      "Sweeping 360° bird's-eye view of Puttur town, Darbe, and distant Western Ghats mist from ~1,000 ft elevation.",
      "Vehicle-accessible hilltop featuring green walkways, an open-air auditorium, public library, and Sri Vishwakarma Temple."
    ],
    summary: "Puttur's signature ~1,000-ft viewpoint hill offering sunrise/sunset panoramas, tree-lined walks, and an open-air amphitheatre.",
    description: "Rising roughly 1,000 feet above sea level just minutes from town, Beeramale Hill (also spelled Birumale Gudde) is Puttur's favorite scenic escape. Vehicles can drive right to the summit, where families enjoy sunset views, kite flying, a tree park zone, library, and the hilltop Sri Vishwakarma Temple.",
    visitorTips: [
      "Sunrise (6:15 AM) and golden-hour sunset (5:30 PM – 6:30 PM) offer the clearest views.",
      "Weekends are lively with families; weekdays are quieter."
    ],
    history: "Historically home to a Doordarshan relay station and later developed into a community hilltop recreation and cultural park.",
    image: "images/beeramale-hill.jpg",
    photoType: "illustrated",
    featured: true,
    mapsQuery: "Beeramale Hill Birumale Gudde, Puttur, Karnataka",
    keywords: ["beeramale", "birumale", "gudde", "hill", "viewpoint", "sunrise", "sunset", "nature"]
  },
  {
    id: "saalu-marada-timmakka-park",
    name: "Saalu Marada Timmakka Tree Park",
    category: "nature",
    categoryLabel: "Eco Park",
    subcategories: ["Nature", "Places"],
    locality: "Bolwar",
    address: "Near BCM Boys Hostel, Beeramale Road, Bolwar, Puttur, Karnataka 574201",
    reviews: [
      "Well-maintained shaded green park honoring environmentalist Saalumarada Timmakka, great for morning walks and children."
    ],
    summary: "Shaded eco-park on Beeramale Road honoring Padma Shri Saalumarada Timmakka with native trees and walking trails.",
    description: "Created as an urban green lung along the slopes leading toward Beeramale Hill, this tree park offers cool canopy shade, native Western Ghats saplings, and peaceful seating for families and fitness walkers.",
    image: "images/saalu-marada-timmakka-park.jpg",
    photoType: "illustrated",
    mapsQuery: "Saalu Marada Timmakka Park, Bolwar, Puttur, Karnataka",
    keywords: ["park", "saalu marada", "timmakka", "tree park", "bolwar", "nature"]
  },
  {
    id: "nellikatte-park",
    name: "Nellikatte Park",
    category: "nature",
    categoryLabel: "Town Park",
    subcategories: ["Nature", "Places"],
    locality: "Nellikatte",
    address: "Nellikatte, Puttur, Dakshina Kannada, Karnataka 574201",
    reviews: [
      "Central neighborhood green pocket in Nellikatte handy for an evening sit-out after temple or market visits."
    ],
    summary: "Accessible town-centre green space in Nellikatte for relaxed evening breaks and neighborhood strolls.",
    description: "Set within the busy Nellikatte locality near the heart of town, Nellikatte Park provides benches, trees, and an easy breathing space amidst central Puttur.",
    image: "images/nellikatte-park.jpg",
    photoType: "illustrated",
    mapsQuery: "Nellikatte Park, Puttur, Karnataka",
    keywords: ["nellikatte", "park", "garden", "town"]
  },
  {
    id: "puttur-kambala",
    name: "Puttur Koti–Chennaya Kambala Track",
    category: "heritage",
    categoryLabel: "Folk Heritage",
    subcategories: ["Heritage", "Places", "Nature"],
    locality: "Puttur",
    address: "Koti–Chennaya Kambala Track, Puttur, Dakshina Kannada, Karnataka",
    reviews: [
      "Electrifying seasonal slush-track buffalo race celebrating authentic Tulunadu rural sport and folk culture."
    ],
    summary: "Famous coastal Karnataka slush-track buffalo race venue hosting Puttur's iconic Koti–Chennaya Kambala.",
    description: "Each winter-to-spring Kambala season, Puttur's Koti–Chennaya Kambala draws thousands of spectators for day-and-night traditional buffalo sprints—one of Tulunadu's most thrilling cultural spectacles.",
    visitorTips: [
      "Check annual Dakshina Kannada Kambala committee dates (typically November – March)."
    ],
    history: "Named after the legendary Tulunadu twin heroes Koti and Chennaya, Kambala celebrates agrarian gratitude and coastal sporting pride.",
    image: "images/puttur-kambala.jpg",
    photoType: "real",
    photoCredit: "Wikimedia Commons (CC BY-SA 4.0)",
    gallery: [
      { src: "images/puttur-kambala.jpg", caption: "Koti–Chennaya Kambala buffalo sprint in Puttur" },
      { src: "images/puttur-kambala-2.jpg", caption: "Traditional coastal Kambala slush track action" }
    ],
    mapsQuery: "Puttur Kambala Grounds, Puttur, Karnataka",
    keywords: ["kambala", "kambula", "koti chennaya", "buffalo race", "culture", "heritage"]
  },

  // =========================================================================
  // HERITAGE & CULTURE
  // =========================================================================
  {
    id: "shivarama-karanth-balavana",
    name: "Dr. Shivarama Karantha Balavana",
    category: "heritage",
    categoryLabel: "Museum & Cultural Park",
    subcategories: ["Heritage", "Places", "Nature"],
    locality: "Parladka",
    address: "Balavana Road, Parladka, Puttur, Dakshina Kannada, Karnataka 574201",
    hours: "Tue – Sun: 10:00 AM – 6:30 PM (Closed Mondays)",
    rating: 4.1,
    reviewSource: "Public directory & travel listings",
    reviews: [
      "Serene green campus around the preserved house of Jnanpith Awardee Dr. Kota Shivarama Karanth, featuring manuscripts, art gallery, and library.",
      "Nominal entry (~₹10); peaceful literary landmark 700 m from town center, though some recreational wings vary in upkeep."
    ],
    summary: "Preserved residence, museum, art gallery, amphitheatre, and garden of Kannada polymath Dr. Kota Shivarama Karanth.",
    description: "Just 700 meters from central Puttur, Balavana preserves the former home where Jnanpith Awardee Dr. Kota Shivarama Karanth wrote classics and nurtured Yakshagana and children's arts. The wooded campus houses his personal belongings, an art gallery, library, open-air theatre, and children's play garden.",
    visitorTips: [
      "Closed on Mondays; nominal entry ticket (~₹10).",
      "Allow 45–60 minutes to explore the house museum and gallery."
    ],
    history: "Home to Dr. Shivarama Karanth ('Karanthajja') for decades; today administered as a state-supported cultural memorial celebrating literature, ecology, and coastal theatre.",
    image: "images/shivarama-karanth-balavana.jpg",
    photoType: "illustrated",
    featured: true,
    mapsQuery: "Dr Shivarama Karantha Balavana, Parladka, Puttur, Karnataka",
    keywords: ["balavana", "shivarama karanth", "museum", "heritage", "park", "parladka"]
  },
  {
    id: "st-philomena-college",
    name: "St. Philomena College & Heritage Campus",
    category: "heritage",
    categoryLabel: "Historic Campus",
    subcategories: ["Heritage", "Places"],
    locality: "Darbe",
    address: "Darbe, Puttur, Dakshina Kannada, Karnataka 574202",
    reviews: [
      "Historic 1958 campus with manicured lawns, Silver Jubilee Memorial Hall, and classic coastal institutional architecture."
    ],
    summary: "Landmark 1958 educational campus in Darbe founded by Msgr. Antony Patrao, shaping Puttur's academic identity.",
    description: "Managed by the Diocese of Mangalore, St. Philomena Institutions anchor Darbe with leafy grounds, heritage blocks, and the Silver Jubilee Memorial Hall.",
    history: "Founded in 1958 by visionary educator Monsignor Antony Patrao, St. Philomena College became one of Dakshina Kannada's earliest higher-education pillars.",
    image: "images/st-philomena-college.jpg",
    photoType: "real",
    photoCredit: "Wikimedia Commons (CC BY-SA 4.0)",
    gallery: [
      { src: "images/st-philomena-college.jpg", caption: "St. Philomena College campus facade, Darbe" },
      { src: "images/st-philomena-entrance.jpg", caption: "Main entrance gate at Darbe" }
    ],
    mapsQuery: "St Philomena College, Darbe, Puttur, Karnataka",
    keywords: ["st philomena", "college", "darbe", "heritage", "campus"]
  },
  {
    id: "vivekananda-college",
    name: "Vivekananda College Campus & Nehru Nagar Hub",
    category: "heritage",
    categoryLabel: "Educational Landmark",
    subcategories: ["Heritage", "Places"],
    locality: "Nehru Nagar",
    address: "Nehru Nagar, Puttur, Dakshina Kannada, Karnataka 574203",
    reviews: [
      "Sprawling academic and cultural campus anchoring the lively Nehru Nagar neighborhood."
    ],
    summary: "Major academic and cultural hub in Nehru Nagar hosting regional festivals, seminars, and student life.",
    description: "Surrounding the Vivekananda campus in Nehru Nagar is one of Puttur's most vibrant student and residential districts, lined with eateries, bakeries, and transit links.",
    image: "images/vivekananda-college.jpg",
    photoType: "real",
    photoCredit: "Wikimedia Commons (CC BY-SA 4.0)",
    mapsQuery: "Vivekananda College, Nehru Nagar, Puttur, Karnataka",
    keywords: ["vivekananda", "college", "nehru nagar", "campus"]
  },
  {
    id: "new-hari-prasad",
    name: "New Hari Prasad (Hotel Sri Hari Prasad)",
    category: "food",
    categoryLabel: "Pure Veg Tiffin",
    subcategories: ["Food", "Restaurants"],
    foodTags: ["Vegetarian", "South Indian", "Local Hotel"],
    locality: "Bolwar",
    address: "Main Road, Bolwar, Puttur, Dakshina Kannada, Karnataka 574201",
    reviews: [
      "One of Puttur's most beloved long-standing pure vegetarian stops for steaming idlis, crisp dosas, and classic South Indian meals."
    ],
    summary: "Iconic Bolwar pure-vegetarian breakfast and tiffin landmark known for idlis, dosas, and traditional meals.",
    description: "A household name in Puttur for generations, New Hari Prasad anchors Bolwar's morning rush with classic coastal South Indian breakfast, filter coffee, and wholesome midday meals.",
    image: "images/new-hari-prasad.jpg",
    photoType: "illustrated",
    featured: true,
    mapsQuery: "New Hari Prasad Hotel, Bolwar, Puttur, Karnataka",
    keywords: ["hari prasad", "new hari prasad", "veg", "dosa", "idli", "breakfast", "bolwar", "food"]
  },
  {
    id: "palaara-puttur",
    name: "Palaara (Padivals' Palara)",
    category: "food",
    categoryLabel: "Fine Veg Dining",
    subcategories: ["Food", "Restaurants"],
    foodTags: ["Vegetarian", "South Indian", "Family Restaurant"],
    locality: "Bolwar",
    address: "Basement, Mahaveer Mall, Main Road (below Reliance Trends), Bolwar, Puttur 574201",
    rating: 4.4,
    reviewCount: "1,000+ ratings",
    reviewSource: "Public directory listings",
    reviews: [
      "Upscale, spotless pure-vegetarian family restaurant with thoughtful touches like welcome kashayam and standout paneer starters.",
      "Popular for Mangalorean, North Indian, and Chinese platters; evening rush hours can get busy."
    ],
    summary: "Upscale pure-vegetarian family restaurant beneath Mahaveer Mall serving Mangalorean, North Indian, and Chinese specialties.",
    description: "Operated alongside The Padival Grand inside Mahaveer Mall, Palaara is one of Puttur's highest-volume family dining venues, celebrated for warm hospitality, welcome herbal kashayam, and an expansive veg menu.",
    image: "images/palaara-puttur.jpg",
    photoType: "illustrated",
    featured: true,
    mapsQuery: "Palaara Restaurant, Mahaveer Mall, Bolwar, Puttur, Karnataka",
    keywords: ["palaara", "palara", "padival", "veg", "family restaurant", "thali", "bolwar", "food"]
  },
  {
    id: "dominos-puttur",
    name: "Domino's Pizza Puttur",
    category: "food",
    categoryLabel: "Pizza & Fast Food",
    subcategories: ["Food", "Restaurants"],
    foodTags: ["Both", "Pizza", "Fast Food"],
    locality: "Bolwar",
    address: "Shop No. 1, Ground Floor, Near Sona Center, Bolwar, Puttur, Karnataka 574201",
    hours: "10:59 AM – 11:59 PM",
    rating: 4.4,
    reviewSource: "Public directory listing",
    reviews: [
      "Reliable pizza, stuffed garlic bread, and quick late-evening delivery around Bolwar and town center.",
      "Friendly counter staff and neat takeaway packaging."
    ],
    summary: "Official Bolwar Domino's outlet near Sona Center serving freshly baked pizzas, garlic bread, and late-night delivery.",
    description: "Located near Sona Center in Bolwar, Domino's Pizza Puttur stays open late until midnight for dine-in, takeaway, and online delivery across town.",
    menuUrl: "https://www.dominos.co.in/",
    image: "images/dominos-puttur.jpg",
    photoType: "illustrated",
    featured: true,
    mapsQuery: "Domino's Pizza, Bolwar, Puttur, Karnataka",
    keywords: ["domino", "dominos", "pizza", "fast food", "bolwar", "delivery", "food"]
  },
  {
    id: "three-60-puttur",
    name: "Three 60 Resto Lounge",
    category: "food",
    categoryLabel: "Resto Lounge",
    subcategories: ["Food", "Restaurants"],
    foodTags: ["Both", "Family Restaurant", "Biryani", "Fast Food"],
    locality: "Sona Bazar",
    address: "Sona Bazar, Puttur, Dakshina Kannada, Karnataka 574201",
    rating: 4.5,
    reviewCount: "650+ reviews",
    reviewSource: "Public directory listing",
    reviews: [
      "Energetic Sona Bazar lounge praised for tandoori platters, Gobi Manchurian, paneer dishes, and late-evening dining.",
      "Great spot for group dinners and casual celebrations."
    ],
    summary: "Vibrant Sona Bazar multi-cuisine lounge serving tandoori grills, biryanis, Indo-Chinese, and continental starters.",
    description: "A favorite evening dining destination in Sona Bazar, Three 60 pairs contemporary lounge seating with an extensive veg and non-veg menu covering kebabs, North Indian curries, and biryanis.",
    image: "images/three-60-puttur.jpg",
    photoType: "illustrated",
    mapsQuery: "Three 60 Resto Lounge, Sona Bazar, Puttur, Karnataka",
    keywords: ["three 60", "lounge", "tandoori", "biryani", "sona bazar", "restaurant", "food"]
  },
  {
    id: "machli-darbar",
    name: "Machli Darbar (Hotel Machili Darbar)",
    category: "food",
    categoryLabel: "Coastal Seafood",
    subcategories: ["Food", "Restaurants"],
    foodTags: ["Non-Vegetarian", "Both", "Biryani", "Family Restaurant"],
    locality: "Sona Bazar",
    address: "BAP Bense Building, APMC Road, Sona Bazar / Ujirpade, Puttur, Karnataka 574201",
    rating: 4.8,
    reviewSource: "Public directory & food listings",
    reviews: [
      "Top-rated coastal seafood destination in Puttur—praised for fresh fish fry, seafood meals, and flavorful biryanis."
    ],
    summary: "Highly rated coastal seafood and non-veg kitchen on APMC Road specializing in fresh fish fry and biryanis.",
    description: "For authentic coastal Dakshina Kannada seafood, Machli Darbar stands out in Sona Bazar with crispy masala fish fry, coastal curries, and hearty chicken and fish biryanis.",
    image: "images/machli-darbar.jpg",
    photoType: "illustrated",
    featured: true,
    mapsQuery: "Machli Darbar, APMC Road, Sona Bazar, Puttur, Karnataka",
    keywords: ["machli", "machili", "darbar", "seafood", "fish", "non-veg", "biryani", "food"]
  },
  {
    id: "the-boat-house",
    name: "The Boat House",
    category: "food",
    categoryLabel: "Themed Cafe",
    subcategories: ["Food", "Cafe"],
    foodTags: ["Both", "Cafe", "Fast Food"],
    locality: "Bolwar",
    address: "APMC Road, Bolwar, Puttur, Dakshina Kannada, Karnataka 574201",
    rating: 4.8,
    reviewSource: "Public directory listings",
    reviews: [
      "Cozy nautical-themed coffee shop loved for custom coffees, quick bites, and relaxed hangout ambiance."
    ],
    summary: "Cozy nautical-themed Bolwar cafe serving specialty coffees, shakes, and continental quick bites.",
    description: "Tucked along APMC Road in Bolwar, The Boat House offers a warm boat-inspired cafe setting ideal for unhurried coffee catch-ups and light eats.",
    image: "images/the-boat-house.jpg",
    photoType: "illustrated",
    mapsQuery: "The Boat House Cafe, APMC Road, Bolwar, Puttur, Karnataka",
    keywords: ["boat house", "cafe", "coffee", "bolwar", "hangout", "food"]
  },
  {
    id: "gaia-cafe",
    name: "Gaia Cafe (Gaia – The Back Packer Eatery)",
    category: "food",
    categoryLabel: "Backpacker Cafe",
    subcategories: ["Food", "Cafe"],
    foodTags: ["Both", "Cafe", "Pizza", "Fast Food"],
    locality: "Bolwar / Darbe",
    address: "4-942/1, Prajwal Souza Layout, Darbe / Bolwar, Puttur, Karnataka 574201",
    rating: 4.2,
    reviewSource: "Public directory listings",
    reviews: [
      "Aesthetic cafe vibe introducing continental burgers, pizzas, and garlic bread to Puttur's youth crowd."
    ],
    summary: "Aesthetic backpacker-style cafe serving continental burgers, stone-baked snacks, and cold beverages.",
    description: "Known locally as Gaia – The Back Packer Eatery, Gaia Cafe draws Puttur's college and traveler crowd with laid-back decor and continental comfort plates.",
    image: "images/gaia-cafe.jpg",
    photoType: "illustrated",
    mapsQuery: "Gaia Cafe, Prajwal Souza Layout, Puttur, Karnataka",
    keywords: ["gaia", "cafe", "burger", "pizza", "continental", "backpacker", "food"]
  },
  {
    id: "shree-mahesh-prasad",
    name: "Shree Mahesh Prasad",
    category: "food",
    categoryLabel: "Highway Pure Veg",
    subcategories: ["Food", "Restaurants"],
    foodTags: ["Vegetarian", "South Indian", "Family Restaurant", "Local Hotel"],
    locality: "Nehru Nagar",
    address: "Mangalore–Puttur–Madikeri Highway, Mura, Nehru Nagar, Puttur, Karnataka 574203",
    rating: 4.9,
    reviewSource: "Public food listings",
    reviews: [
      "Top-rated highway vegetarian restaurant in Nehru Nagar loved for fresh South Indian tiffins and clean family seating."
    ],
    summary: "Highly rated highway-side pure vegetarian restaurant in Nehru Nagar for travelers and families.",
    description: "Conveniently situated along the Mangalore–Madikeri highway at Mura, Nehru Nagar, Shree Mahesh Prasad is a reliable stop for hot dosas, meals, and coffee.",
    image: "images/shree-mahesh-prasad.jpg",
    photoType: "illustrated",
    mapsQuery: "Shree Mahesh Prasad, Nehru Nagar, Puttur, Karnataka",
    keywords: ["mahesh prasad", "veg", "highway", "nehru nagar", "south indian", "food"]
  },
  {
    id: "santrupthi-veg",
    name: "Santrupthi Multi-Cuisine Veg Restaurant",
    category: "food",
    categoryLabel: "Multi-Cuisine Veg",
    subcategories: ["Food", "Restaurants"],
    foodTags: ["Vegetarian", "South Indian", "Family Restaurant"],
    locality: "Darbe",
    address: "Main Road, Darbe, Puttur, Dakshina Kannada, Karnataka 574202",
    rating: 4.5,
    reviewSource: "Public food & directory listings",
    reviews: [
      "Well-reviewed Darbe vegetarian restaurant serving South Indian, North Indian, and Indo-Chinese family meals."
    ],
    summary: "Popular Darbe pure-vegetarian family dining spot serving coastal South Indian, North Indian, and Chinese dishes.",
    description: "Right on Darbe Main Road, Santrupthi is a go-to neighborhood dining room for families and St. Philomena visitors looking for clean vegetarian variety.",
    image: "images/santrupthi-veg.jpg",
    photoType: "illustrated",
    mapsQuery: "Santrupthi Veg Restaurant, Darbe, Puttur, Karnataka",
    keywords: ["santrupthi", "veg", "darbe", "family restaurant", "south indian", "food"]
  },
  {
    id: "popular-sweets",
    name: "Popular Sweets",
    category: "food",
    categoryLabel: "Sweets & Bakery",
    subcategories: ["Food"],
    foodTags: ["Vegetarian", "Sweets", "Bakery"],
    locality: "Town Centre & Darbe",
    address: "Main Road (Sona Bazar, Darbe & Nehru Nagar branches), Puttur, Karnataka 574201",
    rating: 4.4,
    reviewCount: "Hundreds of reviews",
    reviewSource: "Public directory & food listings",
    reviews: [
      "Iconic Puttur sweet shop and bakery since 1960, praised for celebration cakes, Mysore pak, and fresh savory snacks."
    ],
    summary: "Heritage Puttur sweet and savory institution (est. 1960) with multiple town branches.",
    description: "A staple of Puttur celebrations for over six decades, Popular Sweets crafts traditional Karnataka mithai, festive gift boxes, savories, and bakery favorites.",
    menuUrl: "https://popular1960.com/",
    image: "images/popular-sweets.jpg",
    photoType: "illustrated",
    mapsQuery: "Popular Sweets, Main Road, Puttur, Karnataka",
    keywords: ["popular", "sweets", "bakery", "mithai", "cakes", "snacks", "food"]
  },
  {
    id: "celebrations-bakery",
    name: "Celebrations Bakery & Pastry",
    category: "food",
    categoryLabel: "Bakery & Cafe",
    subcategories: ["Food", "Cafe"],
    foodTags: ["Vegetarian", "Bakery", "Sweets", "Pizza"],
    locality: "Main Road & GL One Mall",
    address: "Main Road (Near SLV Temple) & 2nd Floor, GL One Mall, Puttur, Karnataka 574201",
    reviews: [
      "Fresh eggless pastries, custom birthday cakes, baked snacks, and pizzas from the Popular group."
    ],
    summary: "Contemporary pastry and cake boutique from the Popular family with branches near SLV Temple and inside GL One Mall.",
    description: "Whether picking up a custom cake near SLV Temple or grabbing a snack before a movie at GL One Mall, Celebrations specializes in fresh eggless pastries and cafe bites.",
    menuUrl: "https://popular1960.com/",
    image: "images/celebrations-bakery.jpg",
    photoType: "illustrated",
    mapsQuery: "Celebrations Bakery, GL One Mall, Puttur, Karnataka",
    keywords: ["celebrations", "bakery", "pastry", "cake", "gl one mall", "sweets", "food"]
  },
  {
    id: "dinesh-bhavan",
    name: "Hotel Dinesh Bhavana",
    category: "food",
    categoryLabel: "Local Veg Hotel",
    subcategories: ["Food", "Restaurants"],
    foodTags: ["Vegetarian", "South Indian", "Local Hotel"],
    locality: "Bolwar / Bus Stand",
    address: "Main Road / Mahamaya Temple Road (near KSRTC Bus Stand & Bolwar), Puttur 574201",
    reviews: [
      "Classic town eatery known for crispy Mangalorean golibaje, dosas, South Indian breakfast tiffins, and meals."
    ],
    summary: "Traditional Puttur eatery near the bus stand serving Mangalorean golibaje, dosas, and everyday veg meals.",
    description: "A busy local favorite for commuters and shoppers around Mahamaya Temple Road and the KSRTC Bus Stand, serving affordable coastal snacks and tiffins.",
    image: "images/dinesh-bhavan.jpg",
    photoType: "illustrated",
    mapsQuery: "Hotel Dinesh Bhavana, Puttur, Karnataka",
    keywords: ["dinesh bhavan", "dinesh bhavana", "golibaje", "dosa", "local hotel", "veg", "food"]
  },
  {
    id: "ganesh-prasad",
    name: "Hotel Shri Ganesh Prasad",
    category: "food",
    categoryLabel: "Local Veg Hotel",
    subcategories: ["Food", "Restaurants"],
    foodTags: ["Vegetarian", "South Indian", "Local Hotel"],
    locality: "Bolwar",
    address: "Main Road, Bolwar, Puttur, Dakshina Kannada, Karnataka 574201",
    rating: 4.1,
    reviewSource: "Public directory listing",
    reviews: [
      "Long-running Bolwar pure vegetarian hotel popular for traditional morning tiffins and homestyle lunch."
    ],
    summary: "Traditional Bolwar pure-vegetarian hotel serving classic South Indian breakfast and lunch.",
    description: "Positioned right on Bolwar Main Road, Hotel Shri Ganesh Prasad serves reliable Udupi–Mangalorean breakfast plates, filter coffee, and banana-leaf style meals.",
    image: "images/ganesh-prasad.jpg",
    photoType: "illustrated",
    mapsQuery: "Hotel Ganesh Prasad, Bolwar, Puttur, Karnataka",
    keywords: ["ganesh prasad", "veg", "bolwar", "south indian", "local hotel", "food"]
  },
  {
    id: "krishna-bhavana",
    name: "Hotel Udupi Shri Krishna Bhavana",
    category: "food",
    categoryLabel: "Udupi Eatery",
    subcategories: ["Food", "Restaurants"],
    foodTags: ["Vegetarian", "South Indian", "Local Hotel"],
    locality: "Town Centre",
    address: "Puttur Town, Dakshina Kannada, Karnataka 574201",
    reviews: [
      "Classic casual Udupi-style eatery serving traditional snacks, tiffin items, and strong filter coffee."
    ],
    summary: "Traditional Udupi-style local eatery known for everyday South Indian snacks, meals, and filter coffee.",
    description: "An unpretentious neighborhood staple for classic tiffin staples, evening snacks, and quick coffee breaks in town.",
    image: "images/krishna-bhavana.jpg",
    photoType: "illustrated",
    mapsQuery: "Krishna Bhavana Hotel, Puttur, Karnataka",
    keywords: ["krishna bhavana", "udupi", "veg", "coffee", "tiffin", "local hotel", "food"]
  },
  {
    id: "shiva-keerthi",
    name: "Shiva Keerthi Fast Food & Hotel",
    category: "food",
    categoryLabel: "Quick Eats",
    subcategories: ["Food", "Restaurants"],
    foodTags: ["Both", "Fast Food", "Local Hotel"],
    locality: "Sona Bazar",
    address: "Main Road, Sona Bazar, Puttur, Dakshina Kannada, Karnataka 574201",
    rating: 4.8,
    reviewSource: "Public food listings",
    reviews: [
      "Busy Sona Bazar spot appreciated for brisk service and satisfying evening fast food and local snacks."
    ],
    summary: "Popular Sona Bazar fast-food and local eatery known for quick bites and evening tiffins.",
    description: "Conveniently placed along Sona Bazar Main Road, Shiva Keerthi caters to shoppers and locals looking for fast, flavorful snacks and meals.",
    image: "images/shiva-keerthi.jpg",
    photoType: "illustrated",
    mapsQuery: "Shiva Keerthi Hotel, Sona Bazar, Puttur, Karnataka",
    keywords: ["shiva keerthi", "fast food", "sona bazar", "local hotel", "food"]
  },
  {
    id: "snow-spoon",
    name: "Snow Spoon Ice Cream & Desserts",
    category: "food",
    categoryLabel: "Ice Cream & Cafe",
    subcategories: ["Food", "Cafe"],
    foodTags: ["Vegetarian", "Cafe", "Sweets"],
    locality: "Bolwar",
    address: "Bolwar, Puttur, Dakshina Kannada, Karnataka 574201",
    rating: 4.8,
    reviewSource: "Public directory & web listings",
    reviews: [
      "Favorite Bolwar dessert parlor for sundaes, thick shakes, and evening ice cream outings."
    ],
    summary: "Beloved Bolwar dessert parlor and ice cream cafe for sundaes, milkshakes, and sweet treats.",
    description: "Drawing families and students every evening in Bolwar, Snow Spoon serves classic coastal sundaes, scoops, and refreshing dessert drinks.",
    image: "images/snow-spoon.jpg",
    photoType: "illustrated",
    mapsQuery: "Snow Spoon, Bolwar, Puttur, Karnataka",
    keywords: ["snow spoon", "ice cream", "desserts", "cafe", "sweets", "bolwar", "food"]
  },
  {
    id: "sujatha-restaurant",
    name: "Sujatha Family Restaurant & Bar",
    category: "food",
    categoryLabel: "Coastal Non-Veg",
    subcategories: ["Food", "Restaurants"],
    foodTags: ["Non-Vegetarian", "Both", "Family Restaurant"],
    locality: "Bolwar",
    address: "Bolwar / Main Town, Puttur, Dakshina Kannada, Karnataka 574201",
    reviews: [
      "Generous portions, rich coastal curries, seafood plates, and traditional chicken and mutton dishes."
    ],
    summary: "Well-known Bolwar dining destination for generous coastal seafood, chicken, and mutton specialties.",
    description: "A long-running choice in Bolwar for hearty coastal Karnataka non-vegetarian curries, roasts, and family dining.",
    image: "images/sujatha-restaurant.jpg",
    photoType: "illustrated",
    mapsQuery: "Sujatha Family Restaurant, Bolwar, Puttur, Karnataka",
    keywords: ["sujatha", "non-veg", "seafood", "family restaurant", "bolwar", "food"]
  },
  {
    id: "hotel-sangam",
    name: "Hotel Sangam Restaurant",
    category: "food",
    categoryLabel: "Biryani & Multi-Cuisine",
    subcategories: ["Food", "Restaurants"],
    foodTags: ["Non-Vegetarian", "Both", "Biryani", "Family Restaurant"],
    locality: "Darbe",
    address: "Darbe, Puttur, Dakshina Kannada, Karnataka 574202",
    reviews: [
      "Landmark Darbe dining spot popular for chicken biryani and Chinese non-veg starters for family dinners."
    ],
    summary: "Landmark Darbe multi-cuisine dining spot famous for chicken biryani and Chinese starters.",
    description: "Located near Darbe Circle, Hotel Sangam has been a familiar dinner stop for Puttur families and travelers craving biryani and Indo-Chinese platters.",
    image: "images/hotel-sangam.jpg",
    photoType: "illustrated",
    mapsQuery: "Hotel Sangam, Darbe, Puttur, Karnataka",
    keywords: ["sangam", "biryani", "non-veg", "darbe", "family restaurant", "food"]
  },
  {
    id: "laziz-pizza",
    name: "Laziz Pizza Puttur",
    category: "food",
    categoryLabel: "Pizza & Momos",
    subcategories: ["Food"],
    foodTags: ["Both", "Pizza", "Fast Food"],
    locality: "Bolwar",
    address: "Main Road (near Neeksha Arcade / Parladka Devasya Rd), Bolwar, Puttur 574201",
    rating: 4.0,
    reviewSource: "Public directory listings",
    reviews: [
      "Pocket-friendly pizzas and Veg Szechuan momos popular as a casual alternative to larger chains."
    ],
    summary: "Budget-friendly Bolwar pizza and momos outlet serving desi-twist fast food.",
    description: "Offering affordable cheese pizzas, garlic breads, and steamed/fried momos near Parladka Devasya Road in Bolwar.",
    image: "images/laziz-pizza.jpg",
    photoType: "illustrated",
    mapsQuery: "Laziz Pizza, Bolwar, Puttur, Karnataka",
    keywords: ["laziz", "pizza", "momos", "fast food", "bolwar", "food"]
  },
  {
    id: "classic-bake-house",
    name: "Classic Bake House",
    category: "food",
    categoryLabel: "Bakery & Shakes",
    subcategories: ["Food", "Cafe"],
    foodTags: ["Vegetarian", "Bakery", "Fast Food", "Cafe"],
    locality: "Town Centre",
    address: "Puttur Town, Dakshina Kannada, Karnataka 574201",
    reviews: [
      "Fresh puffs, celebration cakes, thick shakes, and quick evening snacks."
    ],
    summary: "Neighborhood bakery and snack hub serving fresh bakes, celebration cakes, and thick shakes.",
    description: "A convenient stop in Puttur town for fresh bakery snacks, light fast food, pastries, and cool drinks.",
    image: "images/classic-bake-house.jpg",
    photoType: "illustrated",
    mapsQuery: "Classic Bake House, Puttur, Karnataka",
    keywords: ["classic bake house", "bakery", "shakes", "cakes", "snacks", "food"]
  },
  {
    id: "padival-grand",
    name: "The Padival Grand",
    category: "stays",
    categoryLabel: "Modern Hotel",
    subcategories: ["Hotels", "Stays"],
    locality: "Bolwar",
    address: "Mahaveer Mall, Main Road, near Mahaveer Medical Centre, Bolwar, Puttur 574201",
    rating: 4.3,
    reviewCount: "90+ booking reviews",
    reviewSource: "Major travel booking portals",
    priceRange: "₹1,800 – ₹2,500+ / night",
    facilities: ["AC Rooms", "Free Wi-Fi", "Private Parking", "24h Front Desk", "Attached Veg Restaurant (Palaara)"],
    reviews: [
      "Clean, well-maintained modern rooms with attentive staff, ample parking, and an excellent attached pure-veg restaurant."
    ],
    summary: "Contemporary central hotel inside Mahaveer Mall featuring AC rooms, private parking, and Palaara veg dining.",
    description: "A unit of Mahaveer Ventures, The Padival Grand is one of Puttur's premier modern stays—equipped with AC rooms, Wi-Fi, electric kettles, private parking, and direct lift access to Palaara restaurant.",
    image: "images/padival-grand.jpg",
    photoType: "illustrated",
    featured: true,
    mapsQuery: "The Padival Grand, Mahaveer Mall, Bolwar, Puttur, Karnataka",
    keywords: ["padival grand", "hotel", "stay", "bolwar", "mahaveer mall", "ac rooms"]
  },
  {
    id: "hotel-rama",
    name: "Hotel Rama",
    category: "stays",
    categoryLabel: "Heritage Downtown Hotel",
    subcategories: ["Hotels", "Stays"],
    locality: "Main Road",
    address: "No. 2257, G.L. Complex, Main Road (~300 m from KSRTC Bus Stand), Puttur 574201",
    phone: "+91 08251 231660 / +91 63607 88868",
    rating: 4.1,
    reviewCount: "1,000+ Google reviews",
    reviewSource: "Public Google & booking listings",
    priceRange: "₹1,200 – ₹1,850 / night",
    facilities: ["AC & Non-AC Rooms", "Attached Restaurant (Ganesh Prasad)", "300m to Bus Stand", "Temple Proximity"],
    reviews: [
      "Trusted downtown stay since 1989—walking distance from Mahalingeshwara Temple and KSRTC Bus Stand with helpful staff."
    ],
    summary: "Established 1989 downtown hotel in G.L. Complex within easy walking distance of Mahalingeshwara Temple and KSRTC Bus Stand.",
    description: "Offering AC and non-AC double deluxe and family suites right on Main Road, Hotel Rama pairs central convenience with an attached vegetarian dining option.",
    image: "images/hotel-rama.jpg",
    photoType: "illustrated",
    featured: true,
    mapsQuery: "Hotel Rama, G.L. Complex, Main Road, Puttur, Karnataka",
    keywords: ["hotel rama", "rama", "gl complex", "main road", "stay", "hotel"]
  },
  {
    id: "prashanth-mahal",
    name: "Hotel Prashanth Mahal",
    category: "stays",
    categoryLabel: "Lodging & Banquet",
    subcategories: ["Hotels", "Stays", "Food"],
    locality: "Darbe",
    address: "Darbe, Puttur, Dakshina Kannada, Karnataka 574202",
    rating: 4.0,
    reviewSource: "Public directory listing",
    facilities: ["Boarding & Lodging", "Banquet / Party Hall", "Restaurant & Bar"],
    reviews: [
      "Economical, accessible transit stay in Darbe with straightforward rooms and on-site function hall."
    ],
    summary: "Accessible Darbe boarding, lodging, and banquet hall ideal for short stays and family gatherings.",
    description: "Located at the Darbe transit junction, Hotel Prashanth Mahal provides practical budget rooms alongside an event banquet space and attached dining.",
    image: "images/prashanth-mahal.jpg",
    photoType: "illustrated",
    mapsQuery: "Hotel Prashanth Mahal, Darbe, Puttur, Karnataka",
    keywords: ["prashanth", "prashanth mahal", "darbe", "lodge", "stay", "banquet"]
  },
  {
    id: "ashmi-comforts",
    name: "Ashmi Comforts",
    category: "stays",
    categoryLabel: "Comfort Stay",
    subcategories: ["Hotels", "Stays"],
    locality: "Bolwar Bypass",
    address: "Bypass Road / Parladka–Devasya Road, Bolwar, Puttur 574201",
    facilities: ["Standard & Deluxe AC Rooms", "Room Service", "Event Space"],
    reviews: [
      "Comfortable family lodging with friendly management and calm residential-edge access."
    ],
    summary: "Family-oriented boarding and lodging off Bolwar Bypass offering AC and non-AC deluxe rooms.",
    description: "Popular with visiting families and small event groups, Ashmi Comforts provides neat rooms, prompt room service, and easy access toward Balavana and Bolwar.",
    image: "images/ashmi-comforts.jpg",
    photoType: "illustrated",
    mapsQuery: "Ashmi Comforts, Bolwar, Puttur, Karnataka",
    keywords: ["ashmi", "comforts", "bolwar", "stay", "lodge"]
  },
  {
    id: "hindustan-lodge",
    name: "Hotel Hindustan Lodge (Capital O)",
    category: "stays",
    categoryLabel: "Transit Lodge",
    subcategories: ["Hotels", "Stays"],
    locality: "Bus Stand Area",
    address: "Near KSRTC Bus Stand, Puttur, Dakshina Kannada, Karnataka 574201",
    facilities: ["24/7 Check-in", "Wi-Fi", "Room Service", "Parking"],
    reviews: [
      "Highly convenient budget transit lodge steps away from Puttur KSRTC Bus Stand."
    ],
    summary: "Convenient 24/7 check-in transit lodge right beside Puttur KSRTC Bus Stand.",
    description: "Favored by early-morning and late-night bus travelers heading toward Mangaluru, Kukke Subramanya, or Bengaluru.",
    image: "images/hindustan-lodge.jpg",
    photoType: "illustrated",
    mapsQuery: "Hindustan Lodge, Near KSRTC Bus Stand, Puttur, Karnataka",
    keywords: ["hindustan", "capital o", "lodge", "bus stand", "stay", "hotel"]
  },
  {
    id: "keerthana-inn",
    name: "Hotel Keerthana Inn",
    category: "stays",
    categoryLabel: "Budget Stay",
    subcategories: ["Hotels", "Stays"],
    locality: "Nehru Nagar",
    address: "Opposite Indian Oil Petrol Pump, Nehru Nagara, Puttur, Karnataka 574202",
    facilities: ["AC Rooms", "TV", "Free Wi-Fi"],
    reviews: [
      "Practical budget lodging in Nehru Nagar with AC rooms and Wi-Fi along the highway."
    ],
    summary: "Highway-accessible Nehru Nagar boarding and lodging with AC rooms and free Wi-Fi.",
    description: "Situated opposite the Indian Oil fuel station in Nehru Nagar, Hotel Keerthana Inn offers clean, budget-friendly rooms close to Vivekananda Campus.",
    image: "images/keerthana-inn.jpg",
    photoType: "illustrated",
    mapsQuery: "Hotel Keerthana Inn, Nehru Nagar, Puttur, Karnataka",
    keywords: ["keerthana", "inn", "nehru nagar", "lodge", "stay"]
  },
  {
    id: "sai-international",
    name: "Hotel Sai International",
    category: "stays",
    categoryLabel: "Town Stay",
    subcategories: ["Hotels", "Stays"],
    locality: "Nellikatte / Bolwar",
    address: "Sai International Building (above Canara Bank Regional Office), Nellikatte Rd, Bolwar, Puttur 574201",
    facilities: ["Central Bus Stand Proximity", "Lodging Rooms"],
    reviews: [
      "Central Nellikatte Road lodging near the KSRTC Bus Stand and downtown offices."
    ],
    summary: "Central lodging above Canara Bank Regional Office on Nellikatte Road near the KSRTC Bus Stand.",
    description: "Convenient for business visitors and pilgrims seeking central downtown access between Bolwar and Nellikatte.",
    image: "images/sai-international.jpg",
    photoType: "illustrated",
    mapsQuery: "Hotel Sai International, Nellikatte Road, Puttur, Karnataka",
    keywords: ["sai international", "nellikatte", "bolwar", "stay", "hotel"]
  },
  {
    id: "sri-sai-guru-comforts",
    name: "OYO Sri Sai Guru Comforts",
    category: "stays",
    categoryLabel: "Transit Stay",
    subcategories: ["Hotels", "Stays"],
    locality: "Nellikatte",
    address: "Near KSRTC Bus Stand, APMC Road, Nellikatte, Puttur 574201",
    facilities: ["Near KSRTC Bus Stand", "AC & Standard Rooms"],
    reviews: [
      "Practical APMC Road budget comfort stay right near the KSRTC terminal."
    ],
    summary: "Budget comfort stay along APMC Road steps from Puttur KSRTC Bus Stand.",
    description: "Well-positioned for overnight pilgrims and travelers connecting through Puttur's central transit zone.",
    image: "images/sri-sai-guru-comforts.jpg",
    photoType: "illustrated",
    mapsQuery: "Sri Sai Guru Comforts, APMC Road, Nellikatte, Puttur, Karnataka",
    keywords: ["sai guru", "oyo", "comforts", "apmc", "nellikatte", "stay"]
  },
  {
    id: "hotel-ashwini",
    name: "Hotel Ashwini (Restaurant & Lodging)",
    category: "stays",
    categoryLabel: "Restaurant & Stay",
    subcategories: ["Hotels", "Stays", "Food"],
    locality: "Darbe",
    address: "Main Road, Darbe, Puttur, Dakshina Kannada, Karnataka 574202",
    facilities: ["Lodging Rooms", "Attached Restaurant"],
    reviews: [
      "Convenient Darbe Main Road combo of straightforward rooms and attached restaurant."
    ],
    summary: "Darbe Main Road restaurant and lodging stop handy for highway travelers.",
    description: "Offers practical lodging alongside in-house dining right on Darbe's main thoroughfare.",
    image: "images/hotel-ashwini.jpg",
    photoType: "illustrated",
    mapsQuery: "Hotel Ashwini, Darbe, Puttur, Karnataka",
    keywords: ["ashwini", "darbe", "lodging", "restaurant", "stay"]
  },
  {
    id: "ballikana-homestay",
    name: "Ballikana Home Stay",
    category: "stays",
    categoryLabel: "Rural Homestay",
    subcategories: ["Stays", "Nature"],
    locality: "Ariadka / Nehru Nagar",
    address: "Ariadka Village & Post, Nehru Nagar, Puttur, Dakshina Kannada, Karnataka 574203",
    facilities: ["Quiet Village Setting", "Homestay Hospitality"],
    reviews: [
      "Peaceful rural Dakshina Kannada homestay surrounded by greenery near Ariadka."
    ],
    summary: "Serene countryside homestay in Ariadka village offering a quiet taste of rural Puttur life.",
    description: "Set amidst rural greenery in Ariadka near Nehru Nagar, Ballikana Home Stay offers a calm retreat away from main-road bustle.",
    image: "images/ballikana-homestay.jpg",
    photoType: "illustrated",
    mapsQuery: "Ballikana Home Stay, Ariadka, Puttur, Karnataka",
    keywords: ["ballikana", "homestay", "home stay", "ariadka", "nehru nagar", "stay"]
  },

  // =========================================================================
  // SHOPPING & RETAIL
  // =========================================================================
  {
    id: "gl-one-mall",
    name: "GL One Mall (G L Trade Centre)",
    category: "shopping",
    categoryLabel: "Premier Mall",
    subcategories: ["Shopping", "Entertainment", "Places"],
    locality: "Kallare / Pangalai Rd",
    address: "Main Road / Pangalai Road, near KSRTC Bus Stand, Kallare, Puttur 574201",
    hours: "10:00 AM – 11:00 PM (Daily)",
    rating: 4.3,
    reviewCount: "Hundreds of reviews",
    reviewSource: "Public directory listings",
    reviews: [
      "Puttur's flagship modern shopping and entertainment mall housing Bharath Cinemas, Fun Galaxy, apparel stores, and dining.",
      "Clean interiors, convenient location near the bus stand, and organized parking."
    ],
    summary: "Puttur's premier shopping, dining, and entertainment mall featuring Bharath Cinemas and Fun Galaxy.",
    description: "Anchoring Kallare and Pangalai Road right near Puttur KSRTC Bus Stand, GL One Mall (also referenced with G L Trade Centre) brings fashion retail, cafes, Celebrations bakery, Fun Galaxy gaming zone, and Bharath Cinemas under one modern roof.",
    image: "images/gl-one-mall.jpg",
    photoType: "illustrated",
    featured: true,
    prominent: true,
    mapsQuery: "GL One Mall, Pangalai Road, Puttur, Karnataka",
    keywords: ["gl one mall", "gl mall", "gl trade centre", "mall", "shopping", "pangalai", "kallare"]
  },
  {
    id: "campco-puttur",
    name: "CAMPCO Chocolate Factory & Outlet",
    category: "shopping",
    categoryLabel: "Chocolate Factory & Store",
    subcategories: ["Shopping", "Heritage", "Places"],
    locality: "Kemminje / Darbe",
    address: "Kemminje, Kaniyur Subramanya Road, Darbe, Puttur, Karnataka 574202",
    rating: 4.4,
    reviewSource: "Public travel & directory listings",
    reviews: [
      "Visitors love the on-site factory outlet selling CAMPCO chocolates and cocoa treats at wholesale/discounted prices.",
      "Educational plant visits for families and students; note that phones and cameras must be kept in lockers during tours."
    ],
    summary: "Iconic co-operative chocolate manufacturing hub in Kemminje with a popular factory retail outlet.",
    description: "Operated by The Central Arecanut and Cocoa Marketing and Processing Co-operative Ltd., the Puttur CAMPCO plant is a proud regional landmark. Shoppers visit the factory outlet for fresh cocoa bars, eclairs, and regional confections.",
    visitorTips: [
      "Electronics, phones, and watches are restricted inside active factory tour zones (lockers available).",
      "The retail outlet store is open for buying bulk and gift chocolates."
    ],
    history: "Established as a pioneering farmer-owned cooperative processing Dakshina Kannada's cocoa harvest into one of India's iconic chocolate brands.",
    image: "images/campco-puttur.jpg",
    photoType: "real",
    photoCredit: "Wikimedia Commons (CC BY-SA 4.0)",
    featured: true,
    mapsQuery: "CAMPCO Chocolate Factory, Kemminje, Puttur, Karnataka",
    keywords: ["campco", "chocolate", "factory", "outlet", "shopping", "kemminje", "darbe"]
  },
  {
    id: "reliance-smart-puttur",
    name: "Reliance SMART Bazaar & Reliance Digital",
    category: "shopping",
    categoryLabel: "Hypermarket & Electronics",
    subcategories: ["Shopping"],
    locality: "Darbe Highway",
    address: "Forum Heights, Puttur–Darbe Highway, Darbe, Puttur, Karnataka 574202",
    reviews: [
      "One-stop destination on Darbe Highway for groceries, fresh produce, household staples, apparel, and electronics."
    ],
    summary: "Large-format Darbe hypermarket and electronics showroom at Forum Heights.",
    description: "Serving Puttur town and taluk shoppers with daily groceries, fresh produce, kitchenware, fashion, and consumer electronics.",
    image: "images/reliance-smart-puttur.jpg",
    photoType: "illustrated",
    mapsQuery: "Reliance SMART Bazaar Forum Heights, Darbe, Puttur, Karnataka",
    keywords: ["reliance", "smart bazaar", "reliance digital", "forum heights", "supermarket", "shopping", "darbe"]
  },
  {
    id: "mahaveer-mall",
    name: "Mahaveer Mall & Commercial Hub",
    category: "shopping",
    categoryLabel: "Commercial Arcade",
    subcategories: ["Shopping"],
    locality: "Bolwar",
    address: "Main Road, near Mahaveer Medical Centre, Bolwar, Puttur 574201",
    reviews: [
      "Bustling Bolwar commercial complex hosting Reliance Trends, Palaara restaurant, and The Padival Grand."
    ],
    summary: "Central Bolwar shopping and hospitality building housing apparel retail, Palaara dining, and The Padival Grand.",
    description: "A convenient downtown stop combining fashion shopping, vegetarian fine dining, and central hotel accommodation.",
    image: "images/mahaveer-mall.jpg",
    photoType: "illustrated",
    mapsQuery: "Mahaveer Mall, Bolwar, Puttur, Karnataka",
    keywords: ["mahaveer mall", "bolwar", "reliance trends", "shopping"]
  },
  {
    id: "hegde-arcade",
    name: "Hegde Arcade & Sona Bazar Retail Street",
    category: "shopping",
    categoryLabel: "Commercial Complex",
    subcategories: ["Shopping"],
    locality: "Main Road / Sona Bazar",
    address: "Main Road & Sona Bazar Commercial Pocket, Puttur, Karnataka 574201",
    reviews: [
      "Traditional downtown shopping belt packed with jewellery showrooms, textiles, opticals, and local merchants."
    ],
    summary: "Historic town-centre retail corridor featuring Hegde Arcade, jewellery stores, textiles, and Sona Bazar traders.",
    description: "Exploring Main Road around Hegde Arcade and Sona Bazar gives visitors a lively taste of Puttur's traditional commercial heart.",
    image: "images/hegde-arcade.jpg",
    photoType: "illustrated",
    mapsQuery: "Hegde Arcade, Main Road, Puttur, Karnataka",
    keywords: ["hegde arcade", "sona bazar", "shopping", "main road", "jewellery", "textiles"]
  },
  {
    id: "more-supermarket-puttur",
    name: "More Supermarket (Bolwar & Nellikatte)",
    category: "shopping",
    categoryLabel: "Supermarket",
    subcategories: ["Shopping"],
    locality: "Bolwar & Nellikatte",
    address: "Bolwar & Nellikatte (near KSRTC Bus Stand), Puttur, Karnataka 574201",
    reviews: [
      "Handy neighborhood grocery stops for packaged foods, dairy, fruits, and travel supplies."
    ],
    summary: "Convenient downtown supermarket outlets in Bolwar and Nellikatte for daily groceries and travel snacks.",
    description: "Easy walk-in supermarkets located near residential and transit hubs for quick grocery runs.",
    image: "images/more-supermarket-puttur.jpg",
    photoType: "illustrated",
    mapsQuery: "More Supermarket, Puttur, Karnataka",
    keywords: ["more", "supermarket", "groceries", "bolwar", "nellikatte", "shopping"]
  },

  // =========================================================================
  // MOVIES & ENTERTAINMENT
  // =========================================================================
  {
    id: "bharath-cinemas",
    name: "Bharath Cinemas, Puttur",
    category: "entertainment",
    categoryLabel: "Multiplex Cinema",
    subcategories: ["Entertainment", "Shopping"],
    locality: "GL One Mall",
    address: "2nd Floor, GL One Mall, Pangalai Road, Puttur, Karnataka 574201",
    rating: 4.4,
    reviewSource: "Public directory & ticketing listings",
    reviews: [
      "Neat, modern 2D/3D multiplex saving Puttur residents trips to Mangaluru, with comfortable seating and m-ticket support.",
      "Wheelchair-accessible mall theatre; standard multiplex parking and snack pricing apply."
    ],
    summary: "Modern 2D/3D multi-screen multiplex on the 2nd floor of GL One Mall with online ticket booking.",
    description: "Located on the 2nd Floor of GL One Mall on Pangalai Road, Bharath Cinemas screens Kannada, Tulu, Hindi, Malayalam, and English releases with modern projection and sound.",
    showtimesUrl: "https://in.bookmyshow.com/buytickets/bharath-cinemas-puttur/cinema-putt-BCPU-MT",
    image: "images/bharath-cinemas.jpg",
    photoType: "illustrated",
    featured: true,
    mapsQuery: "Bharath Cinemas, GL One Mall, Puttur, Karnataka",
    keywords: ["bharath cinemas", "cinema", "movies", "multiplex", "gl one mall", "entertainment"]
  },
  {
    id: "fun-galaxy",
    name: "Fun Galaxy, Puttur",
    category: "entertainment",
    categoryLabel: "Indoor Gaming & VR",
    subcategories: ["Entertainment", "Shopping"],
    locality: "GL One Mall",
    address: "GL One Mall, Pangalai Road, Puttur, Karnataka 574201",
    rating: 4.4,
    reviewCount: "Thousands of reviews",
    reviewSource: "Public directory listings",
    reviews: [
      "Vibrant family entertainment zone with VR games, bowling, bumper cars, wall climbing, and a toddler soft play area.",
      "Friendly staff and popular weekend kids' spot; evenings and holidays can be lively."
    ],
    summary: "Indoor arcade, VR gaming, bowling, bumper cars, and kids' play zone inside GL One Mall.",
    description: "Puttur's premier family amusement hub inside GL One Mall, packed with arcade machines, virtual reality experiences, bumper cars, wall climbing, and safe toddler play zones.",
    image: "images/fun-galaxy.jpg",
    photoType: "illustrated",
    featured: true,
    mapsQuery: "Fun Galaxy, GL One Mall, Puttur, Karnataka",
    keywords: ["fun galaxy", "arcade", "vr", "bowling", "kids", "gl one mall", "entertainment"]
  },

  // =========================================================================
  // TRANSPORT
  // =========================================================================
  {
    id: "puttur-ksrtc-bus-stand",
    name: "Puttur KSRTC Bus Stand",
    category: "transport",
    categoryLabel: "KSRTC Terminal",
    subcategories: ["Transport", "Essentials"],
    locality: "Nellikatte / Main Road",
    address: "Main Road, Nellikatte, Puttur, Dakshina Kannada, Karnataka 574201",
    hours: "24 Hours (Published route services day & night)",
    reviews: [
      "Central transit hub connecting Puttur frequently to Mangaluru, Kukke Subramanya, Dharmasthala, and Bengaluru."
    ],
    summary: "Puttur's primary KSRTC & regional bus terminal linking coastal Karnataka, temple towns, and Bengaluru.",
    description: "Operating around the clock, Puttur KSRTC Bus Stand is the gateway to Dakshina Kannada. High-frequency Mangaluru buses run every 5–10 minutes alongside direct services to Kukke Subramanya, Dharmasthala, Sullia, Mysuru, and overnight Bengaluru coaches.",
    officialUrl: "https://ksrtc.in/",
    image: "images/puttur-ksrtc-bus-stand.jpg",
    photoType: "illustrated",
    featured: true,
    mapsQuery: "Puttur KSRTC Bus Stand, Puttur, Karnataka",
    keywords: ["ksrtc", "bus stand", "transport", "mangaluru", "bengaluru", "kukke", "dharmasthala"]
  },
  {
    id: "kabaka-puttur-station",
    name: "Kabaka Puttur Railway Station (KBPR)",
    category: "transport",
    categoryLabel: "Railway Station",
    subcategories: ["Transport", "Essentials"],
    locality: "Kabaka / Padil",
    address: "Padil / Kabaka, Puttur, Dakshina Kannada, Karnataka",
    reviews: [
      "Key South Western Railway halt connecting Mangaluru, Hassan, Bengaluru, and coastal express routes."
    ],
    summary: "Main broad-gauge railway station (Code: KBPR) serving Puttur along the scenic Mangaluru–Hassan–Bengaluru line.",
    description: "Located a short auto ride from Puttur town center in the Padil/Kabaka area, Kabaka Puttur (KBPR) handles express trains linking Mangaluru Central, Subramanya Road, Bengaluru, Mysuru, and Vijayapura.",
    officialUrl: "https://enquiry.indianrail.gov.in/",
    image: "images/kabaka-puttur-station.jpg",
    photoType: "real",
    photoCredit: "Wikimedia Commons (CC BY-SA 4.0)",
    featured: true,
    mapsQuery: "Kabaka Puttur Railway Station, Puttur, Karnataka",
    keywords: ["kabaka puttur", "kbpr", "railway station", "train", "transport"]
  },

  // =========================================================================
  // ESSENTIALS (Hospitals, Pharmacies, Fuel, ATMs)
  // =========================================================================
  {
    id: "adarsha-hospital",
    name: "Adarsha Hospital",
    category: "essentials",
    categoryLabel: "24/7 Multi-Specialty Hospital",
    subcategories: ["Essentials"],
    locality: "Bolwar",
    address: "APMC Road, Bolwar, Puttur, Dakshina Kannada, Karnataka 574201",
    hours: "24 Hours (Emergency & Trauma Care)",
    reviews: [
      "Central Bolwar multi-specialty hospital offering round-the-clock emergency care and nearby pharmacy access."
    ],
    summary: "Established 24/7 multi-specialty hospital on APMC Road, Bolwar.",
    description: "A key private medical facility in central Puttur providing emergency care, outpatient consultations, and inpatient services.",
    image: "images/adarsha-hospital.jpg",
    photoType: "illustrated",
    mapsQuery: "Adarsha Hospital, APMC Road, Bolwar, Puttur, Karnataka",
    keywords: ["adarsha", "hospital", "emergency", "medical", "bolwar", "essentials"]
  },
  {
    id: "dhanvanthari-hospital",
    name: "Dhanvanthari Hospital",
    category: "essentials",
    categoryLabel: "24/7 Multi-Specialty Hospital",
    subcategories: ["Essentials"],
    locality: "Kallare / Darbe Rd",
    address: "Darbe Main Road, Kallare, Puttur, Dakshina Kannada, Karnataka 574201",
    hours: "24 Hours",
    reviews: [
      "Well-known round-the-clock multi-specialty hospital along Darbe Main Road."
    ],
    summary: "24/7 multi-specialty medical center on Darbe Main Road, Kallare.",
    description: "Accessible from both town center and Darbe, Dhanvanthari Hospital provides round-the-clock medical and emergency support.",
    image: "images/dhanvanthari-hospital.jpg",
    photoType: "illustrated",
    mapsQuery: "Dhanvanthari Hospital, Darbe Main Road, Puttur, Karnataka",
    keywords: ["dhanvanthari", "dhanvantari", "hospital", "kallare", "darbe", "essentials"]
  },
  {
    id: "pragathi-hospital",
    name: "Pragathi Speciality Hospital",
    category: "essentials",
    categoryLabel: "Speciality Hospital",
    subcategories: ["Essentials"],
    locality: "Bolwar",
    address: "Main Road, Bolwar, Puttur, Dakshina Kannada, Karnataka 574201",
    reviews: [
      "Prominent Bolwar Main Road specialty healthcare center."
    ],
    summary: "Prominent specialty healthcare facility on Main Road, Bolwar.",
    description: "Part of the Pragathi Health Complex on Main Road, offering specialist consultations and diagnostics.",
    image: "images/pragathi-hospital.jpg",
    photoType: "illustrated",
    mapsQuery: "Pragathi Speciality Hospital, Bolwar, Puttur, Karnataka",
    keywords: ["pragathi", "hospital", "speciality", "bolwar", "essentials"]
  },
  {
    id: "puttur-city-hospital",
    name: "Puttur City Hospital",
    category: "essentials",
    categoryLabel: "24/7 Trauma & Hospital",
    subcategories: ["Essentials"],
    locality: "Bolwar",
    address: "Near Bolwar / APMC Road, Puttur, Dakshina Kannada, Karnataka 574201",
    hours: "24 Hours",
    reviews: [
      "Central multi-specialty hospital providing round-the-clock trauma and emergency medical support."
    ],
    summary: "Centrally located multi-specialty hospital with 24/7 emergency and trauma services.",
    description: "Serving Puttur town and surrounding villages with continuous emergency medical care and specialist departments.",
    image: "images/puttur-city-hospital.jpg",
    photoType: "illustrated",
    mapsQuery: "Puttur City Hospital, Bolwar, Puttur, Karnataka",
    keywords: ["puttur city hospital", "hospital", "trauma", "emergency", "bolwar", "essentials"]
  },
  {
    id: "taluka-hospital-puttur",
    name: "Taluka General Hospital (Government Hospital)",
    category: "essentials",
    categoryLabel: "Government Hospital",
    subcategories: ["Essentials"],
    locality: "Town Centre",
    address: "Near KSRTC Bus Stand, Puttur, Dakshina Kannada, Karnataka 574201",
    hours: "24 Hours Emergency",
    reviews: [
      "Primary public healthcare hospital serving Puttur town and rural taluk residents near the bus stand."
    ],
    summary: "Public government hospital near the KSRTC Bus Stand serving Puttur Taluk.",
    description: "Centrally accessible public medical center providing outpatient, emergency, and community healthcare.",
    image: "images/taluka-hospital-puttur.jpg",
    photoType: "illustrated",
    mapsQuery: "Taluka Government Hospital, Puttur, Karnataka",
    keywords: ["government hospital", "taluka", "general hospital", "emergency", "essentials"]
  },
  {
    id: "sushruta-ayurveda",
    name: "Sushruta Ayurveda Hospital",
    category: "essentials",
    categoryLabel: "NABH Ayurveda Hospital",
    subcategories: ["Essentials"],
    locality: "Puttur",
    address: "Puttur, Dakshina Kannada, Karnataka",
    reviews: [
      "ISO-certified and NABH-accredited center offering authentic Ayurvedic treatments and wellness therapies."
    ],
    summary: "NABH-accredited Ayurveda hospital offering traditional therapies and holistic care.",
    description: "Recognized for classical Panchakarma and Ayurvedic wellness treatments in Dakshina Kannada.",
    image: "images/sushruta-ayurveda.jpg",
    photoType: "illustrated",
    mapsQuery: "Sushruta Ayurveda Hospital, Puttur, Karnataka",
    keywords: ["sushruta", "ayurveda", "hospital", "wellness", "essentials"]
  },
  {
    id: "puttur-pharmacies",
    name: "Puttur Medical Stores & Pharmacies",
    category: "essentials",
    categoryLabel: "Medical Stores",
    subcategories: ["Essentials"],
    locality: "Nellikatte, Bolwar, Sona Bazar & Darbe",
    address: "A N Medicals (Opp. KSRTC Bus Stand) • Apollo Pharmacy (Sona Bazar) • Manjunath Medicals (Bolwar) • Usha Medical (Darbe)",
    reviews: [
      "Key town pharmacies clustered near KSRTC Bus Stand, Adarsha Hospital, Sona Bazar, and Darbe Circle."
    ],
    summary: "Cluster of established town pharmacies including Apollo Pharmacy, A N Medicals, Manjunath Medicals, and Usha Medical.",
    description: "Quick access to prescription medicines and health essentials across Puttur's four main commercial pockets: Nellikatte (opposite KSRTC Bus Stand), APMC Road in Bolwar, Sona Bazar, and Darbe.",
    image: "images/puttur-pharmacies.jpg",
    photoType: "illustrated",
    mapsQuery: "Medical Stores Pharmacies, Puttur, Karnataka",
    keywords: ["pharmacy", "medical store", "apollo", "manjunath", "a n medicals", "usha medical", "medicine", "essentials"]
  },
  {
    id: "puttur-fuel-atms",
    name: "Fuel Stations & Major Bank ATMs",
    category: "essentials",
    categoryLabel: "Fuel & Banking",
    subcategories: ["Essentials", "Transport"],
    locality: "Bolwar, Darbe & KSRTC Hub",
    address: "Darbe Circle (P.C. Pai Pump & ATMs), Nehru Nagar (Indian Oil Pump), Bolwar & KSRTC Bus Stand (SBI, Canara, Union, Axis ATMs)",
    reviews: [
      "Fuel bunks along Darbe, Bolwar, and Nehru Nagar highway stretches; dense ATM clusters at Bolwar, Nellikatte, and Darbe."
    ],
    summary: "Arterial petrol bunks and major bank ATM clusters across Bolwar, Nellikatte, Darbe, and Nehru Nagar.",
    description: "Travelers passing toward Subramanya, Mangaluru, or Madikeri can refuel at Indian Oil and arterial highway pumps in Darbe and Nehru Nagar, while Canara, SBI, Union Bank, and Axis ATMs sit around Bolwar, Nellikatte, and Darbe.",
    image: "images/puttur-fuel-atms.jpg",
    photoType: "illustrated",
    mapsQuery: "Petrol Pump and ATMs, Puttur, Karnataka",
    keywords: ["atm", "petrol", "fuel", "bank", "sbi", "canara", "darbe", "bolwar", "essentials"]
  }
];

const PUTTUR_TRANSPORT_INFO = {
  disclaimer: "Published route & timetable snapshot — NOT live GPS tracking. Always confirm live departures with KSRTC / NTES / IRCTC before travel.",
  busStand: {
    title: "Puttur KSRTC Bus Stand",
    subtitle: "Central Hub • Main Road, Nellikatte (574201)",
    routes: [
      {
        destination: "Mangaluru",
        distance: "~50–55 km",
        frequency: "Every 5 – 10 mins (24/7)",
        duration: "~1 hr 15 min – 1 hr 30 min",
        via: "Mani, BC Road, Nanthoor (Express & Ordinary)"
      },
      {
        destination: "Kukke Subramanya",
        distance: "~45 km",
        frequency: "Frequent daily shuttle & express",
        duration: "~1 hr – 1 hr 15 min",
        via: "Kumbra, Panja / Kadaba corridors"
      },
      {
        destination: "Dharmasthala",
        distance: "~54 km",
        frequency: "Regular direct & connecting buses",
        duration: "~1 hr 45 min",
        via: "Uppinangady / Belthangady"
      },
      {
        destination: "Bengaluru",
        distance: "~330 km",
        frequency: "Multiple daily (heavy evening/night departures)",
        duration: "~7 – 8.5 hrs",
        via: "Shiradi Ghat / Charmadi Ghat (Sarige, Rajahamsa, Airavat AC, Sleeper)"
      }
    ],
    officialLink: "https://ksrtc.in/"
  },
  railway: {
    title: "Kabaka Puttur Railway Station (KBPR)",
    subtitle: "South Western Railway • Padil / Kabaka, Puttur",
    trains: [
      {
        number: "17378",
        name: "Mangaluru Central – Vijayapura Express",
        timing: "Arr ~18:00 • Dep ~18:02",
        route: "Mangaluru → Kabaka Puttur → Vijayapura"
      },
      {
        number: "16586",
        name: "Murdeshwar – SMVT Bengaluru Express",
        timing: "Arr ~19:43 • Dep ~19:45",
        route: "Murdeshwar → Kabaka Puttur → Bengaluru"
      },
      {
        number: "16512",
        name: "Kozhikode – KSR Bengaluru Express",
        timing: "Arr ~21:13 • Dep ~21:15",
        route: "Kozhikode / Mangaluru → Kabaka Puttur → Bengaluru"
      },
      {
        number: "12618 / 22638",
        name: "Mangala Lakshadweep / West Coast Regional Connections",
        timing: "Check live NTES schedule",
        route: "Regional coastal & Bengaluru–Mangaluru rail corridor"
      }
    ],
    officialLink: "https://enquiry.indianrail.gov.in/"
  },
  localTransit: [
    "Auto-rickshaws operate from KSRTC Bus Stand, Darbe Circle, Bolwar, and Kabaka Puttur Railway Station.",
    "Cab & taxi services are available near Nellikatte and Bolwar for local travel and nearby trips.",
    "Mangaluru International Airport (IXE) is the nearest airport (~55–60 km via BC Road)."
  ]
};
