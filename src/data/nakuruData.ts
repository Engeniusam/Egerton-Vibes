export type DestinationCategory =
  | 'Wildlife & Parks'
  | 'Nature & Outdoor'
  | 'Museums & Heritage'
  | 'Food & Nightlife'
  | 'Hotels & Stays';

export interface VisitorReview {
  id: string;
  author: string;
  origin: string;
  rating: number;
  comment: string;
  date: string;
}

export interface Destination {
  id: string;
  name: string;
  shortLabel: string;
  category: DestinationCategory;
  rating: number;
  reviewCount: number;
  hours: string;
  distance: string;
  distanceKm: number;
  coords: string;
  lat: number;
  lng: number;
  entryFee: string;
  bestTime: string;
  gettingThere: string;
  image?: string;
  artworkVariant?: 'kariandusi' | 'sarova' | 'merica' | 'koffee';
  description: string;
  fullStory: string;
  tip: string;
  highlights: string[];
  mapPosition: { left: number; top: number };
  trendingRank?: number;
  reviews: VisitorReview[];
}

export interface Itinerary {
  id: string;
  tag: string;
  title: string;
  summary: string;
  estimatedCost: string;
  duration: string;
  stopIds: string[];
}

export interface NakuruEvent {
  id: string;
  title: string;
  season: string;
  location: string;
  category: string;
  summary: string;
  entryNote: string;
}

export interface TravelGuide {
  id: string;
  title: string;
  subtitle: string;
  readTime: string;
  points: string[];
}

export const CATEGORIES: Array<{ id: 'all' | DestinationCategory; label: string }> = [
  { id: 'all', label: 'All Places' },
  { id: 'Wildlife & Parks', label: 'Wildlife & Parks' },
  { id: 'Nature & Outdoor', label: 'Nature & Outdoor' },
  { id: 'Museums & Heritage', label: 'Museums & Heritage' },
  { id: 'Food & Nightlife', label: 'Food & Nightlife' },
  { id: 'Hotels & Stays', label: 'Hotels & Stays' },
];

export const DESTINATIONS: Destination[] = [
  {
    id: 'lake-nakuru',
    name: 'Lake Nakuru National Park',
    shortLabel: 'Lake Nakuru',
    category: 'Wildlife & Parks',
    rating: 4.9,
    reviewCount: 418,
    hours: '06:00 – 18:00',
    distance: '4.2 km',
    distanceKm: 4.2,
    coords: '0.3667° S, 36.0833° E',
    lat: -0.3667,
    lng: 36.0833,
    entryFee: 'KES 860 Citizens · USD 60 Non-Residents',
    bestTime: '06:30 – 10:00 and 16:00 – 18:00',
    gettingThere: '10 minutes south of Nakuru CBD via Stadium Road to Main Gate or Lanet Gate off the A104.',
    image: '/src/assets/images/hero_lake_nakuru_1796462877487.jpg',
    description:
      'World-renowned soda lake sanctuary home to black and white rhinos, Rothschild giraffes, lions, and sweeping flamingo shorelines.',
    fullStory:
      'Enclosed by rocky escarpments and golden fever-tree woodlands, Lake Nakuru National Park is Kenya’s premier rhino sanctuary and an internationally recognized Ramsar wetland. Visitors routinely spot white rhinos grazing along the open acacia flats, Rothschild giraffes browsing the eastern ridges, and vibrant ribbons of lesser and greater flamingos lining the alkaline shallows.',
    tip: 'Enter via Main Gate before 06:45 and head up to Baboon Cliff for sunrise panoramas over the lake.',
    highlights: [
      'Black & White Rhino Sanctuary',
      'Rothschild Giraffe Acacia Flats',
      'Baboon Cliff & Out of Africa Viewpoints',
      'Over 450 Recorded Bird Species',
    ],
    mapPosition: { left: 50, top: 68 },
    trendingRank: 1,
    reviews: [
      {
        id: 'r-ln-1',
        author: 'Wanjiku Mwangi',
        origin: 'Nairobi, KE',
        rating: 5,
        comment: 'Saw three white rhinos within twenty minutes of entering Main Gate, plus huge flamingo flocks near the southern shore.',
        date: 'November 2026',
      },
      {
        id: 'r-ln-2',
        author: 'Daniel Kiprop',
        origin: 'Eldoret, KE',
        rating: 5,
        comment: 'Early morning drive up to Baboon Cliff is unbeatable. Pack binoculars for the pelicans and fish eagles.',
        date: 'October 2026',
      },
    ],
  },
  {
    id: 'menengai-crater',
    name: 'Menengai Crater',
    shortLabel: 'Menengai',
    category: 'Nature & Outdoor',
    rating: 4.8,
    reviewCount: 274,
    hours: '06:00 – 18:00',
    distance: '9.8 km',
    distanceKm: 9.8,
    coords: '0.2000° S, 36.0667° E',
    lat: -0.2,
    lng: 36.0667,
    entryFee: 'KES 200 Entry · Guide KES 1,000',
    bestTime: '07:00 – 11:00 before midday sun',
    gettingThere: '20-minute drive north from Nakuru CBD up Menengai Crater Road past Milimani.',
    image: '/images/menengai-crater.jpg',
    description:
      'One of the largest volcanic calderas on Earth, offering dramatic 12 km rim trails, geothermal steam vents, and Rift Valley panoramas.',
    fullStory:
      'Towering above northern Nakuru at 2,272 metres, Menengai Crater spans a massive 90-square-kilometre volcanic caldera formed millennia ago. On clear mornings you can see Lake Nakuru glittering to the south and Lake Bogoria shimmering northward, while trails wind down past geothermal fumaroles and historic caves.',
    tip: 'Hire an accredited local guide at the rim viewpoint for the guided descent to the geothermal vents and Mau Mau caves.',
    highlights: [
      '2,272m Caldera Rim Viewpoint',
      'Geothermal Steam Vents',
      '12 km Rim & Floor Hiking Trails',
      'Panoramic Dual-Lake Views',
    ],
    mapPosition: { left: 46, top: 14 },
    trendingRank: 2,
    reviews: [
      {
        id: 'r-mc-1',
        author: 'Brian Ochieng',
        origin: 'Kisumu, KE',
        rating: 5,
        comment: 'Challenging hike down into the caldera floor and unforgettable views across the whole Rift Valley.',
        date: 'November 2026',
      },
    ],
  },
  {
    id: 'lord-egerton',
    name: 'Lord Egerton Castle',
    shortLabel: 'Egerton Castle',
    category: 'Museums & Heritage',
    rating: 4.7,
    reviewCount: 312,
    hours: '09:00 – 17:00',
    distance: '14.0 km',
    distanceKm: 14.0,
    coords: '0.3408° S, 35.9486° E',
    lat: -0.3408,
    lng: 35.9486,
    entryFee: 'KES 300 Citizens · KES 1,000 Non-Residents',
    bestTime: '10:00 – 16:00 for clear lawn photos',
    gettingThere: '25 minutes west of Nakuru CBD along the Nakuru–Eldoret highway (B1), turning into Ngata.',
    image: '/src/assets/images/lord_egerton_castle_1796462877484.jpg',
    description:
      'A 52-room 1938 stone manor in Ngata built by Baron Maurice Egerton, surrounded by expansive gardens and Rift Valley farmland.',
    fullStory:
      'Commissioned in 1938 by British aristocrat Maurice Egerton and completed in 1954, this grey-stone architectural landmark blends Tudor revival arches, a clock tower, grand reception halls, and imported European woodwork. Today its manicured grounds host heritage tours, picnics, and weekend cultural gatherings.',
    tip: 'Join the guided interior walk to hear the full architectural story and view the original pipe organ in the great hall.',
    highlights: [
      '52-Room 1938 Stone Manor',
      'Original Pipe Organ & Darkroom',
      'Manicured Ngata Botanical Lawns',
      'Guided Architectural Tours',
    ],
    mapPosition: { left: 16, top: 30 },
    trendingRank: 3,
    reviews: [
      {
        id: 'r-le-1',
        author: 'Mercy Chebet',
        origin: 'Nakuru, KE',
        rating: 5,
        comment: 'Peaceful gardens and fascinating history. Our guide brought every room and archway to life.',
        date: 'October 2026',
      },
    ],
  },
  {
    id: 'hyrax-hill',
    name: 'Hyrax Hill Prehistoric Site & Museum',
    shortLabel: 'Hyrax Hill',
    category: 'Museums & Heritage',
    rating: 4.6,
    reviewCount: 186,
    hours: '08:30 – 17:30',
    distance: '3.5 km',
    distanceKm: 3.5,
    coords: '0.2833° S, 36.1000° E',
    lat: -0.2833,
    lng: 36.1,
    entryFee: 'KES 200 Citizens · KES 600 Non-Residents',
    bestTime: '09:00 – 12:00 or 15:30 – 17:00',
    gettingThere: '7 minutes east of Nakuru CBD just off the Nairobi–Nakuru Highway (A104).',
    image: '/src/assets/images/hyrax_hill_museum_1796462877893.jpg',
    description:
      'National monument preserving Neolithic and Iron Age settlements discovered by Mary Leakey, plus a hilltop tortoise pit and trail.',
    fullStory:
      'Excavated by pioneering archaeologist Mary Leakey in 1937, Hyrax Hill is a rocky volcanic ridge containing seasonal Sirikwa cattle enclosures, Neolithic burial mounds, and Iron Age stone dwellings. A short rocky trail leads up to the crest for sweeping views of Nakuru town and Lake Nakuru.',
    tip: 'Climb to the rocky summit behind the museum for a 360-degree view of Nakuru town and the lake.',
    highlights: [
      'Mary Leakey 1937 Excavations',
      'Sirikwa Holes & Stone Enclosures',
      'Hilltop Summit Nature Trail',
      'On-Site Archaeological Museum',
    ],
    mapPosition: { left: 74, top: 30 },
    reviews: [
      {
        id: 'r-hh-1',
        author: 'Samuel Kamau',
        origin: 'Naivasha, KE',
        rating: 5,
        comment: 'Hidden gem just off the highway! The stone ruins and view from the top of the ridge are well worth an hour.',
        date: 'November 2026',
      },
    ],
  },
  {
    id: 'lake-elementaita',
    name: 'Lake Elementaita & Soysambu',
    shortLabel: 'Elementaita',
    category: 'Wildlife & Parks',
    rating: 4.8,
    reviewCount: 239,
    hours: 'Open 24h',
    distance: '34.0 km',
    distanceKm: 34.0,
    coords: '0.4430° S, 36.2450° E',
    lat: -0.443,
    lng: 36.245,
    entryFee: 'Free Shoreline · Conservancy KES 1,500',
    bestTime: '16:30 – 18:30 golden hour reflections',
    gettingThere: '35 minutes southeast of Nakuru CBD along the A104 towards Gilgil.',
    image: '/src/assets/images/lake_elementaita_1796462877764.jpg',
    description:
      'UNESCO-recognized soda lake framed by the Sleeping Warrior hill, famous for great white pelicans, hot springs, and serene shores.',
    fullStory:
      'Part of the Kenya Lake System UNESCO World Heritage Site, Lake Elementaita is an essential breeding ground for great white pelicans and a tranquil refuge bordered by the Soysambu Wildlife Conservancy. The silhouette of Ugali Hills—known locally as the Sleeping Warrior—rises dramatically across the eastern shoreline.',
    tip: 'Walk the Kekopey hot springs shoreline in the late afternoon for mirror reflections and pelican flybys.',
    highlights: [
      'UNESCO Rift Valley Lake System',
      'Kekopey Natural Hot Springs',
      'Sleeping Warrior Hill Views',
      'Soysambu Conservancy Game Drives',
    ],
    mapPosition: { left: 76, top: 82 },
    reviews: [
      {
        id: 'r-le2-1',
        author: 'Amina Hassan',
        origin: 'Mombasa, KE',
        rating: 5,
        comment: 'Sunset behind the Sleeping Warrior with pelicans skimming the water felt like a painting.',
        date: 'November 2026',
      },
    ],
  },
  {
    id: 'culture-lounge',
    name: 'Culture Lounge & Grill (Nak Vegas)',
    shortLabel: 'Nak Vegas CBD',
    category: 'Food & Nightlife',
    rating: 4.6,
    reviewCount: 365,
    hours: '11:00 – 03:00',
    distance: '0.8 km',
    distanceKm: 0.8,
    coords: '0.2830° S, 36.0660° E',
    lat: -0.283,
    lng: 36.066,
    entryFee: 'Avg. KES 1,800 per person',
    bestTime: '19:30 – Late for rooftop grill & DJs',
    gettingThere: 'Located in central Nakuru CBD off Kenyatta Avenue, walkable from major town hotels.',
    image: '/src/assets/images/nak_vegas_nightlife_1796462878654.jpg',
    description:
      'Signature Nakuru rooftop and grill hub serving sizzling nyama choma platters, local craft pours, and weekend Afro-fusion DJ sets.',
    fullStory:
      'Known affectionately as the heartbeat of "Nak Vegas", Culture Lounge & Grill pairs open-air Rift Valley evening breezes with charcoal-grilled goat choma, ugali, kachumbari, and curated Kenyan live bands and DJs every Friday through Sunday.',
    tip: 'Arrive around 19:30 for rooftop sunset seating before the live DJ set kicks off at 22:00.',
    highlights: [
      'Charcoal Nyama Choma Platters',
      'Open-Air Rooftop Terrace',
      'Weekend Live Bands & Afro-Fusion',
      'Central CBD Location',
    ],
    mapPosition: { left: 44, top: 36 },
    reviews: [
      {
        id: 'r-cl-1',
        author: 'Kevin Mutua',
        origin: 'Nairobi, KE',
        rating: 5,
        comment: 'True Nak Vegas energy! Best choma platter in town and great crowd on Saturday night.',
        date: 'November 2026',
      },
    ],
  },
  {
    id: 'makalia-falls',
    name: 'Makalia Falls & Lion Hill',
    shortLabel: 'Makalia Falls',
    category: 'Nature & Outdoor',
    rating: 4.7,
    reviewCount: 154,
    hours: '06:00 – 18:00',
    distance: '18.5 km',
    distanceKm: 18.5,
    coords: '0.4310° S, 36.0720° E',
    lat: -0.431,
    lng: 36.072,
    entryFee: 'Included in Lake Nakuru Park Ticket',
    bestTime: '11:00 – 14:30 shaded waterfall picnic',
    gettingThere: 'Southern loop inside Lake Nakuru National Park, 35 minutes south of Main Gate.',
    image: '/src/assets/images/makalia_falls_1796462878232.jpg',
    description:
      'Dramatic basalt waterfall and picnic glade at the southern end of Lake Nakuru National Park, shaded by yellow-barked fever trees.',
    fullStory:
      'Tucked at the far southern end of Lake Nakuru National Park where the Makalia River drops over ancient volcanic basalt ledges, this cool canyon oasis provides a welcome midday break during full-day game drives, complete with stone picnic tables and rock hyraxes.',
    tip: 'Carry a packed lunch—Makalia picnic site has shaded tables right beside the cascading waterfall.',
    highlights: [
      'Volcanic Basalt Waterfall',
      'Shaded Riverside Picnic Glade',
      'Southern Park Wildlife Loop',
      'Fever-Tree Woodland Trails',
    ],
    mapPosition: { left: 26, top: 84 },
    reviews: [
      {
        id: 'r-mf-1',
        author: 'Grace Njeri',
        origin: 'Nakuru, KE',
        rating: 5,
        comment: 'Such a refreshing contrast to the open lake plains—lush green forest and flowing water after the rains.',
        date: 'October 2026',
      },
    ],
  },
  {
    id: 'kariandusi',
    name: 'Kariandusi Prehistoric Site & Museum',
    shortLabel: 'Kariandusi',
    category: 'Museums & Heritage',
    rating: 4.5,
    reviewCount: 129,
    hours: '08:30 – 17:30',
    distance: '32.0 km',
    distanceKm: 32.0,
    coords: '0.4500° S, 36.2833° E',
    lat: -0.45,
    lng: 36.2833,
    entryFee: 'KES 200 Citizens · KES 600 Non-Residents',
    bestTime: '09:30 – 15:00 daylight gorge walk',
    gettingThere: '30 minutes southeast of Nakuru CBD along the A104 highway near Gilgil.',
    artworkVariant: 'kariandusi',
    description:
      'Lower Paleolithic archaeological gorge along the Gilgil road featuring 1-million-year-old Acheulian obsidian handaxes in situ.',
    fullStory:
      'Discovered by Louis Leakey in 1928, Kariandusi is one of East Africa’s earliest documented Acheulian living sites, preserving obsidian and trachyte handaxes resting in diatomite beds beside a scenic Rift Valley gorge.',
    tip: 'Pair this stop with Lake Elementaita 10 minutes away for a seamless half-day heritage and birding loop.',
    highlights: [
      'In-Situ Acheulian Handaxes',
      'Diatomite Quarry Cliffs',
      'Louis Leakey 1928 Discovery Site',
      'Scenic Rift Gorge Walk',
    ],
    mapPosition: { left: 82, top: 54 },
    reviews: [
      {
        id: 'r-ka-1',
        author: 'Peter Njoroge',
        origin: 'Nyeri, KE',
        rating: 4,
        comment: 'Fascinating to see real stone-age tools exactly where they were excavated in the riverbed layers.',
        date: 'September 2026',
      },
    ],
  },
  {
    id: 'sarova-woodlands',
    name: 'Sarova Woodlands Hotel & Spa',
    shortLabel: 'Sarova',
    category: 'Hotels & Stays',
    rating: 4.7,
    reviewCount: 289,
    hours: 'Open 24h',
    distance: '2.1 km',
    distanceKm: 2.1,
    coords: '0.2895° S, 36.0772° E',
    lat: -0.2895,
    lng: 36.0772,
    entryFee: 'From KES 18,500 / night · Dining KES 2,500',
    bestTime: '15:30 – 21:00 garden terrace dining',
    gettingThere: '6 minutes east of Nakuru CBD in leafy Milimani, adjacent to State House Nakuru.',
    artworkVariant: 'sarova',
    description:
      'Lush timber-and-stone retreat in Milimani next to State House, offering poolside dining, spa treatments, and safari concierge.',
    fullStory:
      'Set amidst tall yellow-barked acacias in quiet Milimani, Sarova Woodlands blends contemporary East African lodge design with poolside relaxation, Cinnamon Restaurant’s outdoor courtyard, and direct safari departure coordination.',
    tip: 'Non-residents can book afternoon tea or wood-fired dinner on the Cinnamon Restaurant garden terrace.',
    highlights: [
      'Milimani Acacia Woodland Setting',
      'Cinnamon Garden Restaurant',
      'Heated Pool & Tulia Spa',
      'Safari Concierge Desk',
    ],
    mapPosition: { left: 22, top: 54 },
    reviews: [
      {
        id: 'r-sw-1',
        author: 'Claire Wambui',
        origin: 'Nairobi, KE',
        rating: 5,
        comment: 'Quiet, leafy base in Milimani—ideal after a full day driving around Lake Nakuru.',
        date: 'November 2026',
      },
    ],
  },
  {
    id: 'merica-hotel',
    name: 'Merica Hotel & Nyama Terrace',
    shortLabel: 'Merica CBD',
    category: 'Hotels & Stays',
    rating: 4.5,
    reviewCount: 214,
    hours: 'Open 24h',
    distance: '0.4 km',
    distanceKm: 0.4,
    coords: '0.2842° S, 36.0685° E',
    lat: -0.2842,
    lng: 36.0685,
    entryFee: 'From KES 11,500 / night · Buffet KES 2,200',
    bestTime: '12:30 – 14:30 or 19:00 – 22:00',
    gettingThere: 'Directly on Kenyatta Avenue in the heart of Nakuru City CBD.',
    artworkVariant: 'merica',
    description:
      'Landmark city-center hotel on Kenyatta Avenue featuring panoramic town views, courtyard dining, and walkable access to Nakuru markets.',
    fullStory:
      'A longtime favorite for business travelers and weekenders alike, Merica Hotel puts you steps from Kenyatta Avenue’s cafes, nightlife, and matatu terminals while offering comfortable suites and an outdoor pool deck.',
    tip: 'Ask for an upper-floor south-facing room for morning views toward Lake Nakuru.',
    highlights: [
      'Kenyatta Avenue Central Location',
      'Courtyard Pool & Fitness Deck',
      'Weekend Grill & Pastry Counter',
      '10-Min Drive to Park Gate',
    ],
    mapPosition: { left: 37, top: 44 },
    reviews: [
      {
        id: 'r-mh-1',
        author: 'Josephat Karanja',
        origin: 'Thika, KE',
        rating: 4,
        comment: 'Super convenient if you want to explore Nakuru nightlife on foot and catch an early morning safari.',
        date: 'October 2026',
      },
    ],
  },
  {
    id: 'kenyatta-ave-food-walk',
    name: 'Kenyatta Avenue Coffee & Choma Strip',
    shortLabel: 'Kenyatta Ave',
    category: 'Food & Nightlife',
    rating: 4.6,
    reviewCount: 198,
    hours: '07:00 – 23:00',
    distance: '0.5 km',
    distanceKm: 0.5,
    coords: '0.2827° S, 36.0672° E',
    lat: -0.2827,
    lng: 36.0672,
    entryFee: 'Avg. KES 900 – 1,500 per stop',
    bestTime: '08:00 morning Kenyan AA brew or 18:30 dinner',
    gettingThere: 'Central Nakuru CBD boulevard between Westside Mall and Clocktower.',
    artworkVariant: 'koffee',
    description:
      'Bustling urban dining corridor packed with Rift Valley specialty coffee houses, samosa cafes, and late-evening nyama choma gardens.',
    fullStory:
      'From crisp single-origin Kenyan AA espresso at sunrise to charcoal-roasted mbuzi choma and mutura stalls at dusk, Kenyatta Avenue captures Nakuru’s energetic street-food and café culture.',
    tip: 'Start with spiced Kenyan masala chai and mahamri in the morning, then sample the evening grill gardens near Section 58.',
    highlights: [
      'Single-Origin Kenyan AA Coffee',
      'Authentic Mbuzi Choma & Ugali',
      'Section 58 Evening Food Gardens',
      'Walkable CBD Boulevard',
    ],
    mapPosition: { left: 55, top: 42 },
    reviews: [
      {
        id: 'r-ka2-1',
        author: 'Faith Muthoni',
        origin: 'Nairobi, KE',
        rating: 5,
        comment: 'Great espresso stop before heading to Hyrax Hill, and lively atmosphere all evening.',
        date: 'November 2026',
      },
    ],
  },
  {
    id: 'baboon-cliff',
    name: 'Baboon Cliff & Out of Africa Ridge',
    shortLabel: 'Baboon Cliff',
    category: 'Wildlife & Parks',
    rating: 4.9,
    reviewCount: 342,
    hours: '06:00 – 18:00',
    distance: '7.6 km',
    distanceKm: 7.6,
    coords: '0.3350° S, 36.0580° E',
    lat: -0.335,
    lng: 36.058,
    entryFee: 'Included in Lake Nakuru Park Ticket',
    bestTime: '06:30 – 08:30 sunrise mist over the soda lake',
    gettingThere: 'Western escarpment road inside Lake Nakuru National Park, 20 minutes from Main Gate.',
    image: '/src/assets/images/hero_lake_nakuru_1796462877487.jpg',
    description:
      'Iconic volcanic escarpment overlook perched high above Lake Nakuru’s western shore, offering uninterrupted flamingo and rhino-plain vistas.',
    fullStory:
      'Baboon Cliff is the quintessential photographic vantage point in Nakuru County. From its stone ledges you can scan the entire turquoise-and-pink shoreline below while olive baboons and rock hyraxes sun themselves along the rim.',
    tip: 'Keep snacks safely stowed inside your vehicle—the resident baboons are curious and quick.',
    highlights: [
      'Panoramic Soda Lake Overlook',
      'Morning Mist Photography Spot',
      'Rock Hyrax & Olive Baboon Colony',
      'Scenic Western Ridge Drive',
    ],
    mapPosition: { left: 35, top: 65 },
    reviews: [
      {
        id: 'r-bc-1',
        author: 'Lilian Akinyi',
        origin: 'Nakuru, KE',
        rating: 5,
        comment: 'The best view in the entire county. Worth waking up early for sunrise.',
        date: 'November 2026',
      },
    ],
  },
];

export const ITINERARIES: Itinerary[] = [
  {
    id: '48-hours',
    tag: 'WEEKEND · 5 STOPS',
    title: '48 Hours in Nak Vegas',
    summary:
      'Dawn game drive at Lake Nakuru, midday Menengai Crater climb, sunset drinks in Milimani, and evening nyama choma & live music in town.',
    estimatedCost: 'EST. KES 8,500',
    duration: '2 Days',
    stopIds: ['lake-nakuru', 'baboon-cliff', 'menengai-crater', 'sarova-woodlands', 'culture-lounge'],
  },
  {
    id: 'prehistoric',
    tag: 'FULL DAY · 4 STOPS',
    title: 'Rift Valley Prehistoric Trail',
    summary:
      'Explore Hyrax Hill’s Neolithic settlement, Kariandusi’s Acheulian handaxe gorge, and afternoon pelican spotting at Lake Elementaita.',
    estimatedCost: 'EST. KES 4,200',
    duration: '8 Hours',
    stopIds: ['hyrax-hill', 'kariandusi', 'lake-elementaita', 'kenyatta-ave-food-walk'],
  },
  {
    id: 'castle-cocktails',
    tag: 'AFTERNOON TO LATE · 3 STOPS',
    title: 'Castle to Cocktails',
    summary:
      'Tour Lord Egerton Castle’s 1938 stone halls, unwind at Sarova Woodlands terrace, then head to Culture Lounge after dark.',
    estimatedCost: 'EST. KES 6,000',
    duration: '6 Hours',
    stopIds: ['lord-egerton', 'sarova-woodlands', 'culture-lounge'],
  },
];

export const NAKURU_EVENTS: NakuruEvent[] = [
  {
    id: 'ev-safari-rally',
    title: 'Rift Valley Safari Rally Spectator Stages',
    season: 'March · Annual Motorsport Classic',
    location: 'Soysambu & Elementaita Conservancy Loops',
    category: 'Motorsport & Adventure',
    summary:
      'World-famous gravel rally stages tearing across the dust and acacia plains between Lake Elementaita and Sleeping Warrior.',
    entryNote: 'Public spectator zones open from 06:00; bring ear protection and sun hats.',
  },
  {
    id: 'ev-flamingo-peak',
    title: 'Lesser Flamingo Shoreline Peak & Bird Count',
    season: 'July – October · Dry Season',
    location: 'Lake Nakuru National Park & Lake Elementaita',
    category: 'Wildlife & Birding',
    summary:
      'Peak alkaline algae blooms draw dense pink flocks of lesser flamingos, pelicans, and migratory waders along the shores.',
    entryNote: 'Best viewing before 09:00 along the western and southern shoreline tracks.',
  },
  {
    id: 'ev-ask-show',
    title: 'Nakuru National Agricultural & Trade Show',
    season: 'July · 5-Day County Showcase',
    location: 'ASK Showground, Nakuru CBD',
    category: 'Culture & Heritage',
    summary:
      'Rift Valley’s flagship agricultural fair featuring livestock parades, Kalenjin and Kikuyu cultural troupes, crafts, and food stalls.',
    entryNote: 'Gates open 08:00 – 18:00 · KES 300 adult gate pass.',
  },
  {
    id: 'ev-menengai-run',
    title: 'Menengai Caldera Rim Trail Challenge',
    season: 'September · High-Altitude Trail Run',
    location: 'Menengai Crater Viewpoint',
    category: 'Outdoor & Endurance',
    summary:
      '10 km and 21 km scenic trail circuits tracing the volcanic rim above Nakuru City with Rift Valley marathon pacers.',
    entryNote: 'Pre-registration required; altitude sits above 2,200m.',
  },
  {
    id: 'ev-nak-vegas-nights',
    title: 'Nak Vegas Weekend Rooftop & Live Grill Sessions',
    season: 'Every Friday & Saturday · 19:30 – Late',
    location: 'Kenyatta Avenue & Section 58',
    category: 'Food & Nightlife',
    summary:
      'Live Afro-fusion bands, Kenyan DJ sets, and open-fire nyama choma platters across Nakuru’s signature rooftop lounges.',
    entryNote: 'No cover before 21:00 at most CBD lounges.',
  },
];

export const TRAVEL_GUIDES: TravelGuide[] = [
  {
    id: 'getting-there',
    title: 'Getting to Nakuru from Nairobi',
    subtitle: '2.5 hours along the scenic Great Rift Valley A104 highway',
    readTime: '3 min read',
    points: [
      'Private car or tour van takes 2.5–3 hours via the Nairobi–Nakuru Highway (A104), pausing at the Rift Valley Viewpoint near Mai Mahiu.',
      'Express shuttles (Mololine, North Rift, 2NK) depart Nairobi CBD every 20 minutes from KES 600–800.',
      'Inside Nakuru City, tuk-tuks and ride-hailing cabs cover most CBD-to-Milimani hops for KES 150–400.',
    ],
  },
  {
    id: 'park-entry',
    title: 'Lake Nakuru KWS Entry & Safari Tips',
    subtitle: 'Digital eCitizen ticketing and best game-drive loops',
    readTime: '4 min read',
    points: [
      'All Kenya Wildlife Service (KWS) park gates use cashless eCitizen / M-Pesa digital payment prior to entry.',
      'Main Gate (west) and Lanet Gate (east off A104) are both paved approaches; a high-clearance vehicle is recommended for Makalia Falls.',
      'Carry warm layers for 06:30 game drives—Nakuru sits at 1,750m elevation and mornings are brisk before 09:00.',
    ],
  },
  {
    id: 'seasons-weather',
    title: 'Best Seasons & Packing Checklist',
    subtitle: 'Year-round Rift Valley climate at 1,750m altitude',
    readTime: '2 min read',
    points: [
      'June–October and January–February offer dry game-drive tracks and crisp mountain visibility.',
      'March–May and November bring afternoon rains that turn Makalia Falls and Menengai Crater lush emerald green.',
      'Pack polarized sunglasses, binoculars (8x42), breathable hiking shoes for Menengai, and a light windbreaker for evenings.',
    ],
  },
];
