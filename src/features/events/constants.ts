import { EventStatus } from '@prisma/client';

export const MANZAR_SECRETARIES = [
  {
    name: 'Shreeya Giripunje',
    role: 'MANZAR Secretary',
    phone: '9699270554',
    displayPhone: '+91 96992 70554',
    email: 'manzarsecretary.ta@ictmumbai.edu.in',
  },
  {
    name: 'Arnav Gupta',
    role: 'MANZAR Secretary',
    phone: '6006014704',
    displayPhone: '+91 60060 14704',
    email: 'manzarsecretary.ta@ictmumbai.edu.in',
  },
];

export const DEFAULT_EVENT_COORDINATOR = {
  name: 'Shreeya Giripunje & Arnav Gupta',
  role: 'MANZAR Secretary',
  email: 'manzarsecretary.ta@ictmumbai.edu.in',
  phone: '9699270554 / 6006014704',
};

const CAT_SOCIAL = { name: 'Social Initiatives', slug: 'social', color: '#10b981' };
const CAT_PRONITE = { name: 'Pronite & Concerts', slug: 'pronite', color: '#ec4899' };
const CAT_MUSIC = { name: 'Music & Bandwars', slug: 'music', color: '#6366f1' };
const CAT_COMEDY = { name: 'Performing Arts & Comedy', slug: 'comedy', color: '#a855f7' };
const CAT_FASHION = { name: 'Fashion & Vogue', slug: 'fashion', color: '#d946ef' };
const CAT_OPEN_MIC = { name: 'Literary & Open Mic', slug: 'open-mic', color: '#06b6d4' };
const CAT_CAMP = { name: 'Workshops & Manzar Camp', slug: 'camp', color: '#f59e0b' };
const CAT_CAMP_ARCHIVE = { name: 'Workshops & Camp', slug: 'camp', color: '#f59e0b' };
const CAT_CEREMONY = { name: 'Ceremonials & Highlights', slug: 'ceremony', color: '#eab308' };

export interface OfficialEventParams {
  id: string;
  title: string;
  slug: string;
  description: string;
  status: EventStatus;
  venue: string;
  dates: [string, string, string];
  capacity: number;
  coverImage: string;
  category: { name: string; slug: string; color: string };
  isCurrentTenure: boolean;
  edition: string;
  tenureBadge: string;
  rules: string;
  eligibility: string;
  isTeamEvent?: boolean;
  minTeamSize?: number;
  maxTeamSize?: number;
}

function createEvent(p: OfficialEventParams) {
  return {
    id: p.id,
    title: p.title,
    slug: p.slug,
    description: p.description,
    status: p.status,
    venue: p.venue,
    startDate: new Date(p.dates[0]),
    endDate: new Date(p.dates[1]),
    registrationDeadline: new Date(p.dates[2]),
    capacity: p.capacity,
    registrationFee: 0.00 as any,
    soldCount: 0,
    isTeamEvent: p.isTeamEvent ?? false,
    minTeamSize: p.minTeamSize ?? 1,
    maxTeamSize: p.maxTeamSize ?? 1,
    coverImage: p.coverImage,
    category: p.category,
    isCurrentTenure: p.isCurrentTenure,
    edition: p.edition,
    tenureBadge: p.tenureBadge,
    rules: p.rules,
    eligibility: p.eligibility,
    coordinator: DEFAULT_EVENT_COORDINATOR,
    coordinators: MANZAR_SECRETARIES,
  };
}

type ArchiveTuple = [
  string,
  string,
  string,
  string,
  string,
  [string, string, string],
  number,
  string,
  { name: string; slug: string; color: string },
  string,
  string,
  [number, number]?
];

const ACTIVE_EVENTS = [
  createEvent({
    id: "evt-joy-of-giving-21",
    title: "Joy of Giving (MANZAR 21.0 \u00d7 RCKCM)",
    slug: "joy-of-giving",
    description: "\ud83e\udea9 MANZAR 21.0 PRESENTS, \u2728 JOY OF GIVING \u2728\n\nHey everyone! \ud83d\udc4b\ud83c\udffb The Joy of Giving drive is here! Let's come together and spread kindness by donating things that can be useful to someone in need. \ud83e\udd1d\ud83c\udffb\n\n\ud83d\udcc5 Date: 28th September \u2013 2nd October 2026\n\u23f0 Time: 10:30 AM \u2013 5:30 PM Daily\n\ud83d\udccd Venue: Godrej Canteen\n\nSo, before coming to college, bring something you'd like to donate and be a part of this meaningful initiative. \ud83d\udc9b\n\u2728 A small contribution can make a big difference! \u2728",
    status: EventStatus.COMPLETED,
    venue: "Godrej Canteen, ICT Mumbai",
    dates: ["2026-09-28T05:00:00.000Z", "2026-10-02T12:00:00.000Z", "2026-10-02T12:00:00.000Z"],
    capacity: 1000,
    coverImage: "/images/joy-of-giving.jpg",
    category: CAT_SOCIAL,
    isCurrentTenure: false,
    edition: "Archive",
    tenureBadge: "CONCLUDED DRIVE",
    rules: "You can donate:\n\u2022 Clothes\n\u2022 Shoes\n\u2022 Blankets\n\u2022 Books\n\u2022 Stationery\n\nGuidelines:\n1. Collection desk is open daily at Godrej Canteen.\n2. All clothes, shoes, and blankets should be clean and gently used or new.\n3. Books and stationery must be in usable condition.\n4. Every small act of giving can light up someone's world! \ud83d\udc9b",
    eligibility: "Open to everyone \u2014 students, faculty, staff, and visitors.",
  }),
  createEvent({
    id: "evt-orientation-21",
    title: "Orientation: MANZAR 21.0 Inauguration Ceremony",
    slug: "orientation-21",
    description: "\u2728 THE OFFICIAL LAUNCHPAD OF MANZAR 21.0 \u2728\n\nStep into the grandeur of ICT Mumbai's biggest cultural extravaganza! The Orientation brings together the grand theme reveal, committee induction, thrilling flashmobs, exclusive festival trailer screenings, and interactive student engagement sessions.\n\n\ud83d\udcc5 Date: To Be Announced (Dates TBA)\n\u23f0 Time: Schedule Coming Soon\n\ud83d\udccd Venue: K.V. Auditorium, ICT Mumbai\n\n\u2728 Celebrate the beginning of an unforgettable 21.0 edition! \u2728",
    status: EventStatus.PUBLISHED,
    venue: "K.V. Auditorium, ICT Mumbai",
    dates: ["2027-01-10T11:00:00.000Z", "2027-01-10T14:00:00.000Z", "2027-01-09T18:29:00.000Z"],
    capacity: 800,
    coverImage: "https://images.unsplash.com/photo-1511578314322-379afb476865?auto=format&fit=crop&w=1200&q=80",
    category: CAT_CEREMONY,
    isCurrentTenure: true,
    edition: "21.0",
    tenureBadge: "MANZAR 21.0",
    rules: "Entry Guidelines:\n1. Open to all students with valid college ID card.\n2. Seating is on a first-come, first-served basis.\n3. Theme reveal and committee announcements begin sharply at 5:00 PM.",
    eligibility: "Open to all students of ICT Mumbai and affiliate colleges.",
  }),
  createEvent({
    id: "evt-main-event-21",
    title: "MANZAR 21.0 Main Cultural Festival & Star Nights",
    slug: "manzar-main-event",
    description: "\ud83c\udfaa THE ULTIMATE THREE-DAY CULTURAL ARENA SPECTACLE \ud83c\udfaa\n\nThree days of non-stop adrenaline, celebrity concerts, inter-college dance and rock band wars, high fashion showcases, and street carnivals across the iconic ICT Mumbai campus.\n\n\ud83d\udcc5 Date: To Be Announced (Dates TBA)\n\u23f0 Time: Schedule Coming Soon\n\ud83d\udccd Venue: ICT Main Football Arena & Amphitheatre, Mumbai\n\n\u2728 Star-studded performances, national-level competitions & massive prizes! \u2728",
    status: EventStatus.PUBLISHED,
    venue: "ICT Main Football Arena, Mumbai",
    dates: ["2027-02-14T04:30:00.000Z", "2027-02-16T17:00:00.000Z", "2027-02-13T18:29:00.000Z"],
    capacity: 3500,
    coverImage: "/images/ict-mumbai-concert.jpg",
    category: CAT_PRONITE,
    isCurrentTenure: true,
    edition: "21.0",
    tenureBadge: "MANZAR 21.0",
    rules: "Festival Passes & Rules:\n1. Festival delegate pass required for arena entry.\n2. Security and wristband verification at all entrance gates.\n3. Enjoy responsibly across all performance stages.",
    eligibility: "All collegiate delegates and festival pass holders.",
  }),
  createEvent({
    id: "evt-camp-21",
    title: "Camp",
    slug: "camp-21",
    description: "\ud83c\udfa8 IMMERSIVE CREATIVE WORKSHOPS & LIVE CANVAS RETREAT \ud83c\udfa8\n\nUnleash your creativity at Camp! Features live mural painting, digital illustration masterclasses, clay sculpting, photography walkabouts, and open art installations led by renowned industry mentors.\n\n\ud83d\udcc5 Date: To Be Announced (Dates TBA)\n\u23f0 Time: Schedule Coming Soon\n\ud83d\udccd Venue: ICT Central Courtyard & Fine Arts Arena\n\n\u2728 All art supplies, canvases, and mentor guidance provided! \u2728",
    status: EventStatus.PUBLISHED,
    venue: "ICT Central Courtyard & Fine Arts Arena",
    dates: ["2026-11-01T05:30:00.000Z", "2026-11-02T11:30:00.000Z", "2026-10-31T14:30:00.000Z"],
    capacity: 200,
    coverImage: "/images/camp-night.jpg",
    category: CAT_CAMP,
    isCurrentTenure: true,
    edition: "21.0",
    tenureBadge: "MANZAR 21.0",
    rules: "Workshop Rules:\n1. Open to beginners and advanced artists alike.\n2. Standard art supplies provided at the venue.\n3. Take home your own artwork and receive a Masterclass Certificate.",
    eligibility: "Open to all registered college students.",
  }),
  createEvent({
    id: "evt-mangrove-cleanup-21",
    title: "Mangrove Ecosystem Cleanup Drive (AWAAZ Initiative)",
    slug: "mangrove-cleanup",
    description: "\ud83c\udf31 AWAAZ \u00d7 MANZAR 21.0 PRESENTS: MANGROVE ECOSYSTEM RESTORATION DRIVE \ud83c\udf31\n\nPreserving Mumbai's vital coastal mangrove wetlands. Join fellow student volunteers, environmental experts, and local conservation groups to clear non-biodegradable debris and protect biodiversity.\n\n\ud83d\udcc5 Date: To Be Announced (Dates TBA)\n\u23f0 Time: Schedule Coming Soon\n\ud83d\udccd Venue: Sewri & Mahim Mangrove Wetlands (Assembly at ICT Gate 1)\n\n\u2728 Gloves, safety gear, trash segregators, refreshments & Official Certificate of Environmental Action provided to all participants! \u2728",
    status: EventStatus.PUBLISHED,
    venue: "Sewri & Mahim Mangrove Wetlands (Assembly at ICT Gate 1)",
    dates: ["2026-10-25T01:30:00.000Z", "2026-10-25T05:30:00.000Z", "2026-10-24T14:30:00.000Z"],
    capacity: 350,
    coverImage: "https://images.unsplash.com/photo-1544551763-46a013bb70d5?auto=format&fit=crop&w=1200&q=80",
    category: CAT_SOCIAL,
    isCurrentTenure: true,
    edition: "21.0",
    tenureBadge: "MANZAR 21.0",
    rules: "Drive Guidelines:\n1. Wear comfortable full-length clothing and sports shoes.\n2. Protective gloves and cleanup kits provided on-spot.\n3. Guided safety briefing before wetland entry.\n4. Certificate of Environmental Action awarded upon completion.",
    eligibility: "Open to all students, faculty, and nature enthusiasts.",
  }),
  createEvent({
    id: "evt-beach-cleanup-21",
    title: "Coastal Beach Cleanup Drive (AWAAZ Initiative)",
    slug: "beach-cleanup-21",
    description: "\ud83c\udf0a AWAAZ \u00d7 MANZAR 21.0 PRESENTS: COASTAL BEACH CLEANUP DRIVE \ud83c\udf0a\n\nProtecting our shores and safeguarding marine life from plastic hazards. Unite with hundreds of ICT students for an inspiring morning of environmental action along the Mumbai coastline, carrying forward AWAAZ's landmark legacy of collecting 2+ tons of debris from Elephanta Island.\n\n\ud83d\udcc5 Date: To Be Announced (Dates TBA)\n\u23f0 Time: Schedule Coming Soon\n\ud83d\udccd Venue: Dadar Chowpatty Coast (Assembly at ICT Main Gate)\n\n\u2728 Collection sacks, gloves, sanitisers, breakfast & Certificate of Appreciation provided! \u2728",
    status: EventStatus.PUBLISHED,
    venue: "Dadar Chowpatty Coast (Assembly at ICT Main Gate)",
    dates: ["2026-11-08T01:00:00.000Z", "2026-11-08T04:30:00.000Z", "2026-11-07T16:30:00.000Z"],
    capacity: 400,
    coverImage: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=1200&q=80",
    category: CAT_SOCIAL,
    isCurrentTenure: true,
    edition: "21.0",
    tenureBadge: "MANZAR 21.0",
    rules: "Guidelines:\n1. Report to ICT Main Gate at 6:15 AM for transport/walk.\n2. Segregation into dry recyclables vs micro-plastics.\n3. Breakfast and energy drinks served post-cleanup.\n4. Certificate of Community Service awarded.",
    eligibility: "Open to all students, faculty, and volunteers.",
  }),
  createEvent({
    id: "evt-blood-donation-21",
    title: "Blood & Stem Cell Donation Drive (AWAAZ Initiative)",
    slug: "blood-donation-camp",
    description: "\ud83e\ude78 AWAAZ \u00d7 MANZAR 21.0 PRESENTS: ANNUAL BLOOD & STEM CELL DONATION DRIVE \ud83e\ude78\n\nEvery drop counts, every donation saves a life. Join hands with AWAAZ, the CSR initiative of MANZAR 21.0, and authorized medical blood banks to support critical healthcare emergencies across Mumbai.\n\n\ud83d\udcc5 Date: To Be Announced (Dates TBA)\n\u23f0 Time: Schedule Coming Soon\n\ud83d\udccd Venue: Health Center & Old Quad, ICT Mumbai\n\n\u2728 Certified medical practitioners & doctors on site. Donor certificate, refreshments & blood donor card provided to all generous contributors! \u2728",
    status: EventStatus.PUBLISHED,
    venue: "Health Center & Old Quad, ICT Mumbai",
    dates: ["2026-11-15T04:00:00.000Z", "2026-11-15T11:00:00.000Z", "2026-11-15T10:30:00.000Z"],
    capacity: 500,
    coverImage: "https://images.unsplash.com/photo-1615461066841-6116e61058f4?auto=format&fit=crop&w=1200&q=80",
    category: CAT_SOCIAL,
    isCurrentTenure: false,
    edition: "21.0",
    tenureBadge: "AWAAZ INITIATIVE",
    rules: "Donor Guidelines:\n1. Age must be between 18 and 60 years.\n2. Weight should be at least 45 kg.\n3. Hemoglobin levels checked on-spot (min 12.5 g/dl).\n4. Donors should have eaten a light meal and stayed well hydrated.\n5. Government blood bank donor card and certificate issued on the spot.",
    eligibility: "Healthy individuals aged 18+ (Students, Faculty, Staff & Visitors).",
  }),
];

const ARCHIVE_TUPLES: ArchiveTuple[] = [
  [
    "evt-arijit-singh",
    "Arijit Singh Live in Concert",
    "arijit-singh-live",
    "On 13th February 2014, Arijit Singh took the stage at Manzar. With his soulful voice and emotional performances, he enthralled the audience, leaving a lasting impression that resonated long after the night ended.",
    "ICT Main Football Ground, Mumbai",
    ["2014-02-13T19:00:00.000Z", "2014-02-13T22:30:00.000Z", "2014-02-12T23:59:59.000Z"],
    5000,
    "https://images.unsplash.com/photo-1516450360452-9312f5e86fc7?auto=format&fit=crop&w=1200&q=80",
    CAT_PRONITE,
    "Official Pronite headliner performance from the MANZAR archive.",
    "Archived landmark concert from MANZAR history."
  ],
  [
    "evt-armaan-malik",
    "Armaan Malik Live in Concert",
    "armaan-malik-live",
    "Renowned Indian playback singer and songwriter Armaan Malik took the stage at Manzar, delivering an unforgettable performance. His mesmerizing voice and chart-topping hits enthralled the crowd, leaving the audience spellbound in a musical spectacle.",
    "ICT Main Ground Arena",
    ["2018-02-15T19:30:00.000Z", "2018-02-15T22:30:00.000Z", "2018-02-14T23:59:59.000Z"],
    4500,
    "https://images.unsplash.com/photo-1501386761578-eac5c94b800a?auto=format&fit=crop&w=1200&q=80",
    CAT_PRONITE,
    "Official Pronite headliner performance from the MANZAR archive.",
    "Archived landmark concert from MANZAR history."
  ],
  [
    "evt-kailash-kher",
    "Kailash Kher Live (Sufi Night)",
    "kailash-kher-live",
    "Renowned Indian playback singer and music composer, Kailash Kher is known for his powerful voice and soulful music, particularly in the Sufi and Indian folk genres. His hit song \"Teri Deewani\" has become a timeless anthem, celebrated for its raw emotional intensity and spiritual depth.",
    "ICT Main Arena Stage",
    ["2016-02-14T19:00:00.000Z", "2016-02-14T22:00:00.000Z", "2016-02-13T23:59:59.000Z"],
    4000,
    "https://images.unsplash.com/photo-1470225620780-dba8ba36b745?auto=format&fit=crop&w=1200&q=80",
    CAT_PRONITE,
    "Sufi night musical spectacle from the MANZAR archive.",
    "Archived landmark concert from MANZAR history."
  ],
  [
    "evt-lost-stories",
    "Lost Stories Live (EDM Arena)",
    "lost-stories-live",
    "Indian DJ/producer duo Prayag Mehta and Rishab Joshi are celebrated as one of India's biggest Dance Music exports with performances at Tomorrowland, Global Citizen Festival, Mysteryland, Sunburn, and VH1 Supersonic. Known for their energetic and emotive performances, with hit tracks including \"Bombay Dreams\", \"Mahi\", \"Vaseegara\", and the official remix of Alan Walker's \"Faded\".",
    "ICT Main Stadium Arena",
    ["2020-02-16T20:00:00.000Z", "2020-02-16T23:00:00.000Z", "2020-02-15T23:59:59.000Z"],
    4500,
    "https://images.unsplash.com/photo-1514525253161-7a46d19cd819?auto=format&fit=crop&w=1200&q=80",
    CAT_PRONITE,
    "EDM headline arena performance from the MANZAR archive.",
    "Archived landmark concert from MANZAR history."
  ],
  [
    "evt-gully-gang",
    "Gully Boy Concert: Gully Gang & Divine",
    "gully-gang-concert",
    "Held at Phoenix Marketcity, Kurla on 2nd February 2019. Divine and 7 Bantaiz performed right before the release of the blockbuster movie \"Gully Boy\" starring Ranveer Singh and Alia Bhatt. Packed audience of 3,000\u20134,000 energetic hip-hop fans.",
    "Phoenix Marketcity, Kurla, Mumbai",
    ["2019-02-02T18:00:00.000Z", "2019-02-02T22:00:00.000Z", "2019-02-01T23:59:59.000Z"],
    4000,
    "https://images.unsplash.com/photo-1492684223066-81342ee5ff30?auto=format&fit=crop&w=1200&q=80",
    CAT_PRONITE,
    "Pre-release Gully Boy movie promotional concert with Divine & Gully Gang.",
    "Archived landmark concert from MANZAR history."
  ],
  [
    "evt-asees-kaur",
    "Bollywood Night: Asees Kaur Live",
    "asees-kaur-live",
    "Held at Phoenix Marketcity, Kurla on March 8, 2026. A captivating musical evening with Bollywood's celebrated voice Asees Kaur delivering spellbinding hits including \"Raataan Lambiyan\", \"Makhna\", and \"Ve Maahi\".",
    "Phoenix Marketcity, Kurla, Mumbai",
    ["2026-03-08T19:00:00.000Z", "2026-03-08T22:30:00.000Z", "2026-03-07T23:59:59.000Z"],
    3500,
    "https://images.unsplash.com/photo-1465847899084-d164df4dedc6?auto=format&fit=crop&w=1200&q=80",
    CAT_PRONITE,
    "Bollywood star showcase from the MANZAR archive.",
    "Archived landmark concert from MANZAR history."
  ],
  [
    "evt-comedy-night",
    "Comedy Night: Star Stand-up Arena",
    "comedy-night",
    "\"Life is better when you are laughing\" \u2014 with over 2,000+ attendees every year, Comedy Night is one of Manzar's most anticipated arenas. Featuring headline performances across editions by comedy icons including All India Bakchod (AIB - Manzar 10), Kenny Sebastian & Rahul Subramanian (Manzar 11), Biswa Kalyan Rath (Manzar 12), Anubhav Singh Bassi & Akash Mehta (Manzar 14), Abhishek Upmanyu (Manzar 15), Karunesh Talwar (Manzar 16), Jaspreet Singh (Manzar 17), Rohan Gujral (Manzar 18), and Gurleen Pannu (Manzar 19).",
    "ICT Main Auditorium, Mumbai",
    ["2025-02-16T18:00:00.000Z", "2025-02-16T21:30:00.000Z", "2025-02-15T23:59:59.000Z"],
    2200,
    "https://images.unsplash.com/photo-1585699324551-f6c309eedeca?auto=format&fit=crop&w=1200&q=80",
    CAT_COMEDY,
    "Annual stand-up comedy showcase with over 2,000 live attendees.",
    "Archived past edition highlight."
  ],
  [
    "evt-belladonna",
    "Belladonna: Inter-College Beauty Pageant",
    "belladonna-pageant",
    "One of Manzar's most glamorous flagship competitions, hosted in official collaboration with the Miss India Organization. The prestigious pageant celebrates charisma, elegance, intelligence, and poise, having been judged in 2020 by Shefali Sood (Miss Supranational India 2019).",
    "ICT Main Convention Center",
    ["2020-02-15T18:30:00.000Z", "2020-02-15T22:00:00.000Z", "2020-02-14T23:59:59.000Z"],
    1500,
    "https://images.unsplash.com/photo-1509631179647-0177331693ae?auto=format&fit=crop&w=1200&q=80",
    CAT_FASHION,
    "Ramp walk, personality questionnaire, and talent round in association with Miss India Org.",
    "Archived past edition highlight."
  ],
  [
    "evt-camp-archive",
    "Camp",
    "camp-archive",
    "An iconic annual tradition of MANZAR featuring creative arts workshops, midnight stage craft, digital illustration, and collaborative retreats under the stars.",
    "ICT Central Courtyard & Fine Arts Arena",
    ["2024-02-15T11:00:00.000Z", "2024-02-16T17:00:00.000Z", "2024-02-14T23:59:59.000Z"],
    300,
    "/images/camp-night.jpg",
    CAT_CAMP_ARCHIVE,
    "Workshop and open studio rules from the MANZAR archive.",
    "Archived past edition highlight."
  ],
  [
    "evt-prajakta-koli",
    "Celebrity Spotlight: Prajakta Koli (MostlySane)",
    "prajakta-koli-spotlight",
    "On March 27, 2021, digital superstar and youth icon Prajakta Koli (MostlySane, 7M+ subscribers, star of Netflix \"Mismatched\" and \"JugJugg Jeeyo\") performed live and engaged in an exclusive interactive dialogue session with students.",
    "Virtual Arena / K.V. Auditorium",
    ["2021-03-27T17:00:00.000Z", "2021-03-27T19:30:00.000Z", "2021-03-26T23:59:59.000Z"],
    3000,
    "https://images.unsplash.com/photo-1511578314322-379afb476865?auto=format&fit=crop&w=1200&q=80",
    CAT_CEREMONY,
    "Interactive talk session and celebrity performance from the MANZAR archive.",
    "Archived past edition highlight."
  ],
  [
    "evt-relay-art",
    "Relay Art: Collaborative Canvas Challenge",
    "relay-art",
    "Dynamic team-based creative arts tournament featuring collaborative painting, speed sketching, mandala drawing, and live mural creation where team members pass the brush to co-create a unified masterpiece under ticking clocks.",
    "ICT Courtyard & Art Arena",
    ["2025-02-16T11:00:00.000Z", "2025-02-16T15:00:00.000Z", "2025-02-15T23:59:59.000Z"],
    100,
    "https://images.unsplash.com/photo-1579783900882-c0d3dad7b119?auto=format&fit=crop&w=1200&q=80",
    CAT_CAMP,
    "Teams switch painters every 10 minutes on a shared canvas. Supplies provided.",
    "Archived past edition highlight.", [3, 5]
  ],
  [
    "evt-bandwars",
    "Band Wars: Battle of the Rock Bands",
    "bandwars",
    "The premier collegiate rock band championship. A fierce sonic showdown across rock, metal, indie, and fusion genres, where top bands compete with original compositions and high-octane covers judged on technical prowess, originality, and stage presence.",
    "ICT Open Amphitheatre",
    ["2025-02-17T17:00:00.000Z", "2025-02-17T21:30:00.000Z", "2025-02-16T23:59:59.000Z"],
    30,
    "https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?auto=format&fit=crop&w=1200&q=80",
    CAT_MUSIC,
    "Original compositions and rock/fusion covers judged on technical skill, originality, and stage presence.",
    "Archived past edition highlight.", [3, 8]
  ],
  [
    "evt-open-mic",
    "Open Mic: The Stage Is Yours",
    "open-mic",
    "\"The stage is yours, set it on fire!\" An unfiltered spotlight for emerging poets, spoken word storytellers, stand-up comedians, and acoustic singer-songwriters to mesmerize the crowd with their original voice and narrative passion.",
    "Amphitheatre Courtyard",
    ["2025-02-16T13:00:00.000Z", "2025-02-16T16:30:00.000Z", "2025-02-15T12:00:00.000Z"],
    60,
    "https://images.unsplash.com/photo-1455390582262-044cdead277a?auto=format&fit=crop&w=1200&q=80",
    CAT_OPEN_MIC,
    "Original poetry, acoustic jam, and clean humor sets.",
    "Archived past edition highlight."
  ],
  [
    "evt-just-a-minute",
    "Just-A-Minute (JAM): The Speaking Battle",
    "just-a-minute",
    "The iconic linguistic clash of quick wit and sharp reflexes. Competitors battle for 60 seconds of uninterrupted speaking without hesitation, repetition, grammatical slip, or wandering off-topic, under relentless challenges from their peers.",
    "ICT Seminar Hall 1",
    ["2025-02-16T14:00:00.000Z", "2025-02-16T17:00:00.000Z", "2025-02-15T23:59:59.000Z"],
    50,
    "https://images.unsplash.com/photo-1524178232363-1fb2b075b655?auto=format&fit=crop&w=1200&q=80",
    CAT_OPEN_MIC,
    "JAM rules: No hesitation, repetition, or grammatical deviation within 60 seconds.",
    "Archived past edition highlight."
  ],
];

const ARCHIVE_EVENTS = ARCHIVE_TUPLES.map(([id, title, slug, description, venue, dates, capacity, coverImage, category, rules, eligibility, teamConfig]) =>
  createEvent({
    id,
    title,
    slug,
    description,
    status: EventStatus.COMPLETED,
    venue,
    dates,
    capacity,
    coverImage,
    category,
    isCurrentTenure: false,
    edition: 'Archive',
    tenureBadge: 'PREVIOUS YEARS ARCHIVE',
    rules,
    eligibility,
    isTeamEvent: Boolean(teamConfig),
    minTeamSize: teamConfig ? teamConfig[0] : 1,
    maxTeamSize: teamConfig ? teamConfig[1] : 1,
  })
);

export const OFFICIAL_MANZAR_EVENTS = [...ACTIVE_EVENTS, ...ARCHIVE_EVENTS];

export const MANZAR_EVENT_CATEGORIES = [
  { name: 'Social Initiatives', slug: 'social', color: '#10b981', icon: 'HeartHandshake', description: 'AWAAZ community impact drives and social outreach' },
  { name: 'Pronite & Concerts', slug: 'pronite', color: '#ec4899', icon: 'Sparkles', description: 'Celebrity concerts, EDM drops, and star spectacles' },
  { name: 'Music & Bandwars', slug: 'music', color: '#6366f1', icon: 'Music', description: 'Battle of the bands, instrumental and vocal clashes' },
  { name: 'Performing Arts & Comedy', slug: 'comedy', color: '#a855f7', icon: 'Smile', description: 'Stand-up comedy arenas and dramatic showcases' },
  { name: 'Fashion & Vogue', slug: 'fashion', color: '#d946ef', icon: 'Shirt', description: 'Runway couture, pageants, and themed fashion parades' },
  { name: 'Literary & Open Mic', slug: 'open-mic', color: '#06b6d4', icon: 'Mic', description: 'Poetry, spoken word, and JAM speaking battles' },
  { name: 'Workshops & Manzar Camp', slug: 'camp', color: '#f59e0b', icon: 'Palette', description: 'Creative arts masterclasses, murals, and collaborative art' },
  { name: 'Ceremonials & Highlights', slug: 'ceremony', color: '#eab308', icon: 'Flame', description: 'Inaugural orientations, celebrity spotlights, and highlights' },
];

export const EVENT_CATEGORIES_FALLBACK = [
  { id: 'c-1', name: 'Social Initiatives', slug: 'social', color: '#10b981' },
  { id: 'c-2', name: 'Pronite & Concerts', slug: 'pronite', color: '#ec4899' },
  { id: 'c-3', name: 'Music & Bandwars', slug: 'music', color: '#6366f1' },
  { id: 'c-4', name: 'Performing Arts & Comedy', slug: 'comedy', color: '#a855f7' },
  { id: 'c-5', name: 'Fashion & Vogue', slug: 'fashion', color: '#d946ef' },
  { id: 'c-6', name: 'Literary & Open Mic', slug: 'open-mic', color: '#06b6d4' },
  { id: 'c-7', name: 'Workshops & Manzar Camp', slug: 'camp', color: '#f59e0b' },
  { id: 'c-8', name: 'Ceremonials & Highlights', slug: 'ceremony', color: '#eab308' },
];
