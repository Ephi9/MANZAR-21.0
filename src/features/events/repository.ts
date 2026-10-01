import { prisma } from '@/lib/db';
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

export const OFFICIAL_MANZAR_EVENTS = [
  // ==========================================
  // MANZAR 21.0 ACTIVE INITIATIVES (Current Edition)
  // ==========================================
  {
    id: 'evt-joy-of-giving-21',
    title: 'Joy of Giving (MANZAR 21.0 × RCKCM)',
    slug: 'joy-of-giving',
    description: "🪩 MANZAR 21.0 PRESENTS, ✨ JOY OF GIVING ✨\n\nHey everyone! 👋🏻 The Joy of Giving drive is here! Let's come together and spread kindness by donating things that can be useful to someone in need. 🤝🏻\n\n📅 Date: 28th September – 1st October\n⏰ Time: 10:30 AM – 5:30 PM\n📍 Venue: Godrej Canteen\n\nSo, before coming to college, bring something you'd like to donate and be a part of this meaningful initiative. 💛\n✨ A small contribution can make a big difference! ✨",
    status: EventStatus.PUBLISHED,
    venue: 'Godrej Canteen, ICT Mumbai',
    startDate: new Date('2026-09-28T10:30:00+05:30'),
    endDate: new Date('2026-10-01T17:30:00+05:30'),
    registrationDeadline: new Date('2026-10-01T17:30:00+05:30'),
    capacity: 1000,
    registrationFee: 0.00 as any,
    soldCount: 0,
    isTeamEvent: false,
    minTeamSize: 1,
    maxTeamSize: 1,
    coverImage: '/images/joy-of-giving.jpg',
    category: { name: 'Social Initiatives', slug: 'social', color: '#10b981' },
    isCurrentTenure: true,
    edition: '21.0',
    tenureBadge: 'MANZAR 21.0',
    rules: "You can donate:\n• Clothes\n• Shoes\n• Blankets\n• Books\n• Stationery\n\nGuidelines:\n1. Collection desk is open daily from 10:30 AM to 5:30 PM at Godrej Canteen.\n2. All clothes, shoes, and blankets should be clean and gently used or new.\n3. Books and stationery must be in usable condition.\n4. Every small act of giving can light up someone's world! 💛",
    eligibility: 'Open to everyone — students, faculty, staff, and visitors.',
    coordinator: DEFAULT_EVENT_COORDINATOR,
    coordinators: MANZAR_SECRETARIES,
  },
  {
    id: 'evt-blood-donation-21',
    title: 'Blood & Stem Cell Donation Drive (AWAAZ Initiative)',
    slug: 'blood-donation-camp',
    description: "🩸 AWAAZ × MANZAR 21.0 PRESENTS: ANNUAL BLOOD & STEM CELL DONATION DRIVE 🩸\n\nEvery drop counts, every donation saves a life. Join hands with AWAAZ, the CSR initiative of MANZAR 21.0, and authorized medical blood banks to support critical healthcare emergencies across Mumbai.\n\n📅 Date: To Be Announced (Dates TBA)\n⏰ Time: Schedule Coming Soon\n📍 Venue: Health Center & Old Quad, ICT Mumbai\n\n✨ Certified medical practitioners & doctors on site. Donor certificate, refreshments & blood donor card provided to all generous contributors! ✨",
    status: EventStatus.PUBLISHED,
    venue: 'Health Center & Old Quad, ICT Mumbai',
    startDate: new Date('2026-10-15T09:30:00+05:30'),
    endDate: new Date('2026-10-15T16:30:00+05:30'),
    registrationDeadline: new Date('2026-10-15T16:00:00+05:30'),
    capacity: 500,
    registrationFee: 0.00 as any,
    soldCount: 0,
    isTeamEvent: false,
    minTeamSize: 1,
    maxTeamSize: 1,
    coverImage: 'https://images.unsplash.com/photo-1615461066841-6116e61058f4?auto=format&fit=crop&w=1200&q=80',
    category: { name: 'Social Initiatives', slug: 'social', color: '#10b981' },
    isCurrentTenure: false,
    edition: '21.0',
    tenureBadge: 'FUTURE INITIATIVE (DATES TBA)',
    rules: "Donor Guidelines:\n1. Age must be between 18 and 60 years.\n2. Weight should be at least 45 kg.\n3. Hemoglobin levels checked on-spot (min 12.5 g/dl).\n4. Donors should have eaten a light meal and stayed well hydrated.\n5. Government blood bank donor card and certificate issued on the spot.",
    eligibility: 'Healthy individuals aged 18+ (Students, Faculty, Staff & Visitors).',
    coordinator: DEFAULT_EVENT_COORDINATOR,
    coordinators: MANZAR_SECRETARIES,
  },
  {
    id: 'evt-mangrove-cleanup-21',
    title: 'Mangrove Ecosystem Cleanup Drive (AWAAZ Initiative)',
    slug: 'mangrove-cleanup',
    description: "🌱 AWAAZ × MANZAR 21.0 PRESENTS: MANGROVE ECOSYSTEM RESTORATION DRIVE 🌱\n\nPreserving Mumbai's vital coastal mangrove wetlands. Join fellow student volunteers, environmental experts, and local conservation groups to clear non-biodegradable debris and protect biodiversity.\n\n📅 Date: To Be Announced (Dates TBA)\n⏰ Time: Schedule Coming Soon\n📍 Venue: Sewri & Mahim Mangrove Wetlands (Assembly at ICT Gate 1)\n\n✨ Gloves, safety gear, trash segregators, refreshments & Official Certificate of Environmental Action provided to all participants! ✨",
    status: EventStatus.PUBLISHED,
    venue: 'Sewri & Mahim Mangrove Wetlands (Assembly at ICT Gate 1)',
    startDate: new Date('2026-10-25T07:00:00+05:30'),
    endDate: new Date('2026-10-25T11:00:00+05:30'),
    registrationDeadline: new Date('2026-10-24T20:00:00+05:30'),
    capacity: 350,
    registrationFee: 0.00 as any,
    soldCount: 0,
    isTeamEvent: false,
    minTeamSize: 1,
    maxTeamSize: 1,
    coverImage: 'https://images.unsplash.com/photo-1544551763-46a013bb70d5?auto=format&fit=crop&w=1200&q=80',
    category: { name: 'Social Initiatives', slug: 'social', color: '#10b981' },
    isCurrentTenure: true,
    edition: '21.0',
    tenureBadge: 'MANZAR 21.0',
    rules: "Drive Guidelines:\n1. Wear comfortable full-length clothing and sports shoes.\n2. Protective gloves and cleanup kits provided on-spot.\n3. Guided safety briefing before wetland entry.\n4. Certificate of Environmental Action awarded upon completion.",
    eligibility: 'Open to all students, faculty, and nature enthusiasts.',
    coordinator: DEFAULT_EVENT_COORDINATOR,
    coordinators: MANZAR_SECRETARIES,
  },
  {
    id: 'evt-beach-cleanup-21',
    title: 'Coastal Beach Cleanup Drive (AWAAZ Initiative)',
    slug: 'beach-cleanup-21',
    description: "🌊 AWAAZ × MANZAR 21.0 PRESENTS: COASTAL BEACH CLEANUP DRIVE 🌊\n\nProtecting our shores and safeguarding marine life from plastic hazards. Unite with hundreds of ICT students for an inspiring morning of environmental action along the Mumbai coastline.\n\n📅 Date: To Be Announced (Dates TBA)\n⏰ Time: Schedule Coming Soon\n📍 Venue: Dadar Chowpatty Shoreline (Assembly at ICT Main Gate)\n\n✨ Collection sacks, gloves, sanitisers, breakfast & Certificate of Appreciation provided! ✨",
    status: EventStatus.PUBLISHED,
    venue: 'Dadar Chowpatty Coast (Assembly at ICT Main Gate)',
    startDate: new Date('2026-11-08T06:30:00+05:30'),
    endDate: new Date('2026-11-08T10:00:00+05:30'),
    registrationDeadline: new Date('2026-11-07T22:00:00+05:30'),
    capacity: 400,
    registrationFee: 0.00 as any,
    soldCount: 0,
    isTeamEvent: false,
    minTeamSize: 1,
    maxTeamSize: 1,
    coverImage: 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=1200&q=80',
    category: { name: 'Social Initiatives', slug: 'social', color: '#10b981' },
    isCurrentTenure: true,
    edition: '21.0',
    tenureBadge: 'MANZAR 21.0',
    rules: "Guidelines:\n1. Report to ICT Main Gate at 6:15 AM for transport/walk.\n2. Segregation into dry recyclables vs micro-plastics.\n3. Breakfast and energy drinks served post-cleanup.\n4. Certificate of Community Service awarded.",
    eligibility: 'Open to all students, faculty, and volunteers.',
    coordinator: DEFAULT_EVENT_COORDINATOR,
    coordinators: MANZAR_SECRETARIES,
  },
  {
    id: 'evt-orientation-21',
    title: 'Orientation: MANZAR 21.0 Inauguration Ceremony',
    slug: 'orientation-21',
    description: "✨ THE OFFICIAL LAUNCHPAD OF MANZAR 21.0 ✨\n\nStep into the grandeur of ICT Mumbai's biggest cultural extravaganza! The Orientation brings together the grand theme reveal, committee induction, thrilling flashmobs, exclusive festival trailer screenings, and interactive student engagement sessions.\n\n📅 Date: To Be Announced (Dates TBA)\n⏰ Time: Schedule Coming Soon\n📍 Venue: K.V. Auditorium, ICT Mumbai\n\n✨ Celebrate the beginning of an unforgettable 21.0 edition! ✨",
    status: EventStatus.PUBLISHED,
    venue: 'K.V. Auditorium, ICT Mumbai',
    startDate: new Date('2027-01-10T16:30:00+05:30'),
    endDate: new Date('2027-01-10T19:30:00+05:30'),
    registrationDeadline: new Date('2027-01-09T23:59:00+05:30'),
    capacity: 800,
    registrationFee: 0.00 as any,
    soldCount: 0,
    isTeamEvent: false,
    minTeamSize: 1,
    maxTeamSize: 1,
    coverImage: 'https://images.unsplash.com/photo-1511578314322-379afb476865?auto=format&fit=crop&w=1200&q=80',
    category: { name: 'Ceremonials & Highlights', slug: 'ceremony', color: '#eab308' },
    isCurrentTenure: true,
    edition: '21.0',
    tenureBadge: 'MANZAR 21.0',
    rules: "Entry Guidelines:\n1. Open to all students with valid college ID card.\n2. Seating is on a first-come, first-served basis.\n3. Theme reveal and committee announcements begin sharply at 5:00 PM.",
    eligibility: 'Open to all students of ICT Mumbai and affiliate colleges.',
    coordinator: DEFAULT_EVENT_COORDINATOR,
    coordinators: MANZAR_SECRETARIES,
  },
  {
    id: 'evt-main-event-21',
    title: 'MANZAR 21.0 Main Event & Star Nights',
    slug: 'manzar-main-event',
    description: "🎪 THE ULTIMATE THREE-DAY CULTURAL ARENA SPECTACLE 🎪\n\nThree days of non-stop adrenaline, celebrity concerts, inter-college dance and rock band wars, high fashion showcases, and street carnivals across the iconic ICT Mumbai campus.\n\n📅 Date: To Be Announced (Dates TBA)\n⏰ Time: Schedule Coming Soon\n📍 Venue: ICT Main Football Arena & Amphitheatre, Mumbai\n\n✨ Star-studded performances, national-level competitions & massive prizes! ✨",
    status: EventStatus.PUBLISHED,
    venue: 'ICT Main Football Arena, Mumbai',
    startDate: new Date('2027-02-14T10:00:00+05:30'),
    endDate: new Date('2027-02-16T22:30:00+05:30'),
    registrationDeadline: new Date('2027-02-13T23:59:00+05:30'),
    capacity: 3500,
    registrationFee: 0.00 as any,
    soldCount: 0,
    isTeamEvent: false,
    minTeamSize: 1,
    maxTeamSize: 1,
    coverImage: '/images/ict-mumbai-concert.jpg',
    category: { name: 'Pronite & Concerts', slug: 'pronite', color: '#ec4899' },
    isCurrentTenure: true,
    edition: '21.0',
    tenureBadge: 'MANZAR 21.0',
    rules: "Festival Passes & Rules:\n1. Festival delegate pass required for arena entry.\n2. Security and wristband verification at all entrance gates.\n3. Enjoy responsibly across all performance stages.",
    eligibility: 'All collegiate delegates and festival pass holders.',
    coordinator: DEFAULT_EVENT_COORDINATOR,
    coordinators: MANZAR_SECRETARIES,
  },
  {
    id: 'evt-camp-21',
    title: 'CAMP: Creative Arts & Masterclass Pavilion (MANZAR 21.0)',
    slug: 'camp-21',
    description: "🎨 IMMERSIVE CREATIVE WORKSHOPS & LIVE CANVAS RETREAT 🎨\n\nUnleash your creativity at CAMP! Features live mural painting, digital illustration masterclasses, clay sculpting, photography walkabouts, and open art installations led by renowned industry mentors.\n\n📅 Date: To Be Announced (Dates TBA)\n⏰ Time: Schedule Coming Soon\n📍 Venue: ICT Central Courtyard & Fine Arts Arena\n\n✨ All art supplies, canvases, and mentor guidance provided! ✨",
    status: EventStatus.PUBLISHED,
    venue: 'ICT Central Courtyard & Fine Arts Arena',
    startDate: new Date('2027-02-15T11:00:00+05:30'),
    endDate: new Date('2027-02-16T17:00:00+05:30'),
    registrationDeadline: new Date('2027-02-14T20:00:00+05:30'),
    capacity: 200,
    registrationFee: 0.00 as any,
    soldCount: 0,
    isTeamEvent: false,
    minTeamSize: 1,
    maxTeamSize: 1,
    coverImage: 'https://images.unsplash.com/photo-1460661419201-fd4cecdf8a8b?auto=format&fit=crop&w=1200&q=80',
    category: { name: 'Workshops & CAMP', slug: 'camp', color: '#f59e0b' },
    isCurrentTenure: true,
    edition: '21.0',
    tenureBadge: 'MANZAR 21.0',
    rules: "Workshop Rules:\n1. Open to beginners and advanced artists alike.\n2. Standard art supplies provided at the venue.\n3. Take home your own artwork and receive a Masterclass Certificate.",
    eligibility: 'Open to all registered college students.',
    coordinator: DEFAULT_EVENT_COORDINATOR,
    coordinators: MANZAR_SECRETARIES,
  },

  // ==========================================
  // PREVIOUS YEARS ARCHIVE (Concluded Historical Highlights)
  // Concluded past editions: status = COMPLETED, fee = 0, soldCount = 0
  // ==========================================
  {
    id: 'evt-pronite-legacy',
    title: 'Pronite: The Star Night Concert',
    slug: 'pronite',
    description: 'The crowning musical spectacle of MANZAR. High-voltage celebrity concert, pulsating EDM drops, world-class laser choreography, and an unforgettable collegiate arena experience.',
    status: EventStatus.COMPLETED,
    venue: 'ICT Main Football Arena, Mumbai',
    startDate: new Date('2025-02-18T18:30:00Z'),
    endDate: new Date('2025-02-18T22:30:00Z'),
    registrationDeadline: new Date('2025-02-17T23:59:59Z'),
    capacity: 2500,
    registrationFee: 0.00 as any,
    soldCount: 0,
    isTeamEvent: false,
    minTeamSize: 1,
    maxTeamSize: 1,
    coverImage: 'https://images.unsplash.com/photo-1470225620780-dba8ba36b745?auto=format&fit=crop&w=1200&q=80',
    category: { name: 'Pronite & Concerts', slug: 'pronite', color: '#ec4899' },
    isCurrentTenure: false,
    edition: '20.0',
    tenureBadge: 'PREVIOUS YEARS ARCHIVE',
    rules: 'Entry was permitted with valid student ID card and festival delegate wristband.',
    eligibility: 'Archived event from previous MANZAR edition.',
    coordinator: DEFAULT_EVENT_COORDINATOR,
    coordinators: MANZAR_SECRETARIES,
  },
  {
    id: 'evt-bandwars-legacy',
    title: 'Bandwars: Battle of the Rock Bands',
    slug: 'bandwars',
    description: 'Electrifying riffs, pounding double-bass beats, and raw vocal power under stadium lights. Inter-collegiate rock bands clashing for the coveted Manzar trophy.',
    status: EventStatus.COMPLETED,
    venue: 'ICT Open Amphitheatre',
    startDate: new Date('2025-02-16T17:00:00Z'),
    endDate: new Date('2025-02-16T21:30:00Z'),
    registrationDeadline: new Date('2025-02-15T23:59:59Z'),
    capacity: 30,
    registrationFee: 0.00 as any,
    soldCount: 0,
    isTeamEvent: true,
    minTeamSize: 3,
    maxTeamSize: 8,
    coverImage: 'https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?auto=format&fit=crop&w=1200&q=80',
    category: { name: 'Music & Bandwars', slug: 'music', color: '#6366f1' },
    isCurrentTenure: false,
    edition: '20.0',
    tenureBadge: 'PREVIOUS YEARS ARCHIVE',
    rules: 'Original compositions and rock/fusion covers performed live on stage.',
    eligibility: 'Archived event from previous MANZAR edition.',
    coordinator: DEFAULT_EVENT_COORDINATOR,
    coordinators: MANZAR_SECRETARIES,
  },
  {
    id: 'evt-dance-legacy',
    title: 'Nritya: Inter-College Group & Solo Dance',
    slug: 'dance-21',
    description: 'Synchronized acrobatics, cinematic hip-hop, classical Indian fusion, and high-octane street choreography showcasing youth dance squads across Maharashtra.',
    status: EventStatus.COMPLETED,
    venue: 'Auditorium Arena (Hall A)',
    startDate: new Date('2025-02-17T15:00:00Z'),
    endDate: new Date('2025-02-17T19:30:00Z'),
    registrationDeadline: new Date('2025-02-16T23:59:59Z'),
    capacity: 40,
    registrationFee: 0.00 as any,
    soldCount: 0,
    isTeamEvent: true,
    minTeamSize: 4,
    maxTeamSize: 18,
    coverImage: 'https://images.unsplash.com/photo-1547153760-18fc86324498?auto=format&fit=crop&w=1200&q=80',
    category: { name: 'Dance Showcase', slug: 'dance', color: '#f43f5e' },
    isCurrentTenure: false,
    edition: '20.0',
    tenureBadge: 'PREVIOUS YEARS ARCHIVE',
    rules: 'Time limit: 6 to 10 minutes per crew with theatrical lighting.',
    eligibility: 'Archived event from previous MANZAR edition.',
    coordinator: DEFAULT_EVENT_COORDINATOR,
    coordinators: MANZAR_SECRETARIES,
  },
  {
    id: 'evt-fashion-legacy',
    title: 'Vogue: The Grand Fashion Runway',
    slug: 'fashion-show',
    description: 'Haute couture, avant-garde thematic aesthetics, and confident runway presence. Custom designer ensembles and cinematic background scores.',
    status: EventStatus.COMPLETED,
    venue: 'ICT Main Convention Center',
    startDate: new Date('2025-02-17T19:30:00Z'),
    endDate: new Date('2025-02-17T22:30:00Z'),
    registrationDeadline: new Date('2025-02-16T23:59:59Z'),
    capacity: 20,
    registrationFee: 0.00 as any,
    soldCount: 0,
    isTeamEvent: true,
    minTeamSize: 8,
    maxTeamSize: 20,
    coverImage: 'https://images.unsplash.com/photo-1509631179647-0177331693ae?auto=format&fit=crop&w=1200&q=80',
    category: { name: 'Fashion & Vogue', slug: 'fashion', color: '#d946ef' },
    isCurrentTenure: false,
    edition: '20.0',
    tenureBadge: 'PREVIOUS YEARS ARCHIVE',
    rules: 'Theme adherence, styling, runway choreography, and poise.',
    eligibility: 'Archived event from previous MANZAR edition.',
    coordinator: DEFAULT_EVENT_COORDINATOR,
    coordinators: MANZAR_SECRETARIES,
  },
  {
    id: 'evt-openmic-legacy',
    title: 'Open Mic: Poetry, Stand-up & Acoustic Jam',
    slug: 'open-mic',
    description: 'A cozy amphitheatre stage for soulful shayaris, stand-up comedy punches, spoken word stories, and unplugged acoustic tracks.',
    status: EventStatus.COMPLETED,
    venue: 'Amphitheatre Courtyard',
    startDate: new Date('2025-02-16T13:00:00Z'),
    endDate: new Date('2025-02-16T16:30:00Z'),
    registrationDeadline: new Date('2025-02-15T12:00:00Z'),
    capacity: 60,
    registrationFee: 0.00 as any,
    soldCount: 0,
    isTeamEvent: false,
    minTeamSize: 1,
    maxTeamSize: 1,
    coverImage: 'https://images.unsplash.com/photo-1455390582262-044cdead277a?auto=format&fit=crop&w=1200&q=80',
    category: { name: 'Literary & Open Mic', slug: 'open-mic', color: '#06b6d4' },
    isCurrentTenure: false,
    edition: '20.0',
    tenureBadge: 'PREVIOUS YEARS ARCHIVE',
    rules: 'Original poetry, acoustic jam, and clean humor sets.',
    eligibility: 'Archived event from previous MANZAR edition.',
    coordinator: DEFAULT_EVENT_COORDINATOR,
    coordinators: MANZAR_SECRETARIES,
  },
  {
    id: 'evt-camp-legacy',
    title: 'CAMP: Creative Arts & Masterclass Pavilion',
    slug: 'camp',
    description: 'Creative arts workshops, interactive live mural installations, graffiti walls, photography walkthroughs, and portfolio reviews with creative artists.',
    status: EventStatus.COMPLETED,
    venue: 'ICT Innovation Pavilion',
    startDate: new Date('2025-02-16T10:00:00Z'),
    endDate: new Date('2025-02-17T17:00:00Z'),
    registrationDeadline: new Date('2025-02-15T23:59:59Z'),
    capacity: 120,
    registrationFee: 0.00 as any,
    soldCount: 0,
    isTeamEvent: false,
    minTeamSize: 1,
    maxTeamSize: 1,
    coverImage: 'https://images.unsplash.com/photo-1460661419201-fd4cecdf8a8b?auto=format&fit=crop&w=1200&q=80',
    category: { name: 'Workshops & CAMP', slug: 'camp', color: '#f59e0b' },
    isCurrentTenure: false,
    edition: '20.0',
    tenureBadge: 'PREVIOUS YEARS ARCHIVE',
    rules: 'Fine arts masterclasses and open canvas workshops.',
    eligibility: 'Archived event from previous MANZAR edition.',
    coordinator: DEFAULT_EVENT_COORDINATOR,
    coordinators: MANZAR_SECRETARIES,
  },
  {
    id: 'evt-beach-cleanup-legacy',
    title: 'Eco-Drive: Dadar & Mahim Coastline Cleanup',
    slug: 'beach-cleanup',
    description: 'Pre-festival community cleanup. Over 200 student volunteers restored the coastline, segregated marine plastics, and championed sustainability.',
    status: EventStatus.COMPLETED,
    venue: 'Dadar Chowpatty Coast (Assembly at ICT Gate 1)',
    startDate: new Date('2025-02-10T06:30:00Z'),
    endDate: new Date('2025-02-10T10:00:00Z'),
    registrationDeadline: new Date('2025-02-09T18:00:00Z'),
    capacity: 300,
    registrationFee: 0.00 as any,
    soldCount: 0,
    isTeamEvent: false,
    minTeamSize: 1,
    maxTeamSize: 1,
    coverImage: 'https://images.unsplash.com/photo-1618477461853-cf6ed80faba5?auto=format&fit=crop&w=1200&q=80',
    category: { name: 'Social Initiatives', slug: 'social', color: '#10b981' },
    isCurrentTenure: false,
    edition: '20.0',
    tenureBadge: 'PREVIOUS YEARS ARCHIVE',
    rules: 'Community plastic collection and coastal awareness drive.',
    eligibility: 'Archived event from previous MANZAR edition.',
    coordinator: DEFAULT_EVENT_COORDINATOR,
    coordinators: MANZAR_SECRETARIES,
  },
  {
    id: 'evt-letters-legacy',
    title: 'Letters & Literature: The Debate League',
    slug: 'letters',
    description: 'Parliamentary debates, spontaneous creative writing sprints, and intellectual clashes on contemporary culture and policy.',
    status: EventStatus.COMPLETED,
    venue: 'ICT Seminar Hall 1 & 2',
    startDate: new Date('2025-02-16T11:00:00Z'),
    endDate: new Date('2025-02-16T15:30:00Z'),
    registrationDeadline: new Date('2025-02-15T23:59:59Z'),
    capacity: 40,
    registrationFee: 0.00 as any,
    soldCount: 0,
    isTeamEvent: true,
    minTeamSize: 2,
    maxTeamSize: 3,
    coverImage: 'https://images.unsplash.com/photo-1524178232363-1fb2b075b655?auto=format&fit=crop&w=1200&q=80',
    category: { name: 'Literary & Debates', slug: 'letters', color: '#8b5cf6' },
    isCurrentTenure: false,
    edition: '20.0',
    tenureBadge: 'PREVIOUS YEARS ARCHIVE',
    rules: 'Oxford Parliamentary debate format.',
    eligibility: 'Archived event from previous MANZAR edition.',
    coordinator: DEFAULT_EVENT_COORDINATOR,
    coordinators: MANZAR_SECRETARIES,
  },
  {
    id: 'evt-theme-release-legacy',
    title: 'Theme Release & Teaser Showcase',
    slug: 'theme-release',
    description: 'The ceremonial unveiling of MANZAR theme with live teaser screening, dramatic light reveals, and flashmob performances.',
    status: EventStatus.COMPLETED,
    venue: 'ICT Central Courtyard',
    startDate: new Date('2025-02-12T16:00:00Z'),
    endDate: new Date('2025-02-12T18:00:00Z'),
    registrationDeadline: new Date('2025-02-12T12:00:00Z'),
    capacity: 1000,
    registrationFee: 0.00 as any,
    soldCount: 0,
    isTeamEvent: false,
    minTeamSize: 1,
    maxTeamSize: 1,
    coverImage: 'https://images.unsplash.com/photo-1516450360452-9312f5e86fc7?auto=format&fit=crop&w=1200&q=80',
    category: { name: 'Ceremonials', slug: 'ceremony', color: '#eab308' },
    isCurrentTenure: false,
    edition: '20.0',
    tenureBadge: 'PREVIOUS YEARS ARCHIVE',
    rules: 'Inaugural ceremony and theme teaser release.',
    eligibility: 'Archived event from previous MANZAR edition.',
    coordinator: DEFAULT_EVENT_COORDINATOR,
    coordinators: MANZAR_SECRETARIES,
  },
];

export async function getPublishedEvents(options?: {
  categorySlug?: string;
  categoryId?: string;
  search?: string;
  limit?: number;
}) {
  try {
    const where: any = {
      status: { in: [EventStatus.PUBLISHED, EventStatus.COMPLETED] },
    };
    if (options?.categorySlug) {
      where.category = { slug: options.categorySlug };
    } else if (options?.categoryId) {
      where.categoryId = options.categoryId;
    }
    if (options?.search) {
      where.OR = [
        { title: { contains: options.search, mode: 'insensitive' } },
        { description: { contains: options.search, mode: 'insensitive' } },
      ];
    }

    const events = await prisma.event.findMany({
      where,
      include: {
        category: true,
        theme: true,
        coordinator: { select: { name: true, email: true, phone: true } },
      },
      take: options?.limit,
      orderBy: [{ isCurrentTenure: 'desc' }, { startDate: 'asc' }],
    });

    if (!events || events.length === 0) {
      let filtered = OFFICIAL_MANZAR_EVENTS;
      if (options?.categorySlug) {
        filtered = filtered.filter((e) => e.category.slug === options.categorySlug);
      }
      if (options?.search) {
        const q = options.search.toLowerCase();
        filtered = filtered.filter(
          (e) => e.title.toLowerCase().includes(q) || e.description.toLowerCase().includes(q)
        );
      }
      return filtered.slice(0, options?.limit || filtered.length) as any;
    }

    return events;
  } catch {
    let filtered = OFFICIAL_MANZAR_EVENTS;
    if (options?.categorySlug) {
      filtered = filtered.filter((e) => e.category.slug === options.categorySlug);
    }
    if (options?.search) {
      const q = options.search.toLowerCase();
      filtered = filtered.filter(
        (e) => e.title.toLowerCase().includes(q) || e.description.toLowerCase().includes(q)
      );
    }
    return filtered.slice(0, options?.limit || filtered.length) as any;
  }
}

export async function getEventBySlug(slug: string) {
  try {
    const event = await prisma.event.findUnique({
      where: { slug },
      include: {
        category: true,
        theme: true,
        coordinator: { select: { name: true, email: true, phone: true } },
      },
    });
    if (event) {
      return {
        ...event,
        coordinators: MANZAR_SECRETARIES,
      };
    }
    return (OFFICIAL_MANZAR_EVENTS.find((e) => e.slug === slug) as any) || null;
  } catch {
    return (OFFICIAL_MANZAR_EVENTS.find((e) => e.slug === slug) as any) || null;
  }
}

export async function getEventCategories() {
  try {
    const cats = await prisma.eventCategory.findMany({
      orderBy: { sortOrder: 'asc' },
    });
    if (cats && cats.length > 0) return cats;
    return [
      { id: 'c-1', name: 'Social Initiatives', slug: 'social', color: '#10b981' },
      { id: 'c-2', name: 'Pronite & Concerts', slug: 'pronite', color: '#ec4899' },
      { id: 'c-3', name: 'Music & Bandwars', slug: 'music', color: '#6366f1' },
      { id: 'c-4', name: 'Dance Showcase', slug: 'dance', color: '#f43f5e' },
      { id: 'c-5', name: 'Fashion & Vogue', slug: 'fashion', color: '#d946ef' },
      { id: 'c-6', name: 'Literary & Open Mic', slug: 'open-mic', color: '#06b6d4' },
      { id: 'c-7', name: 'Workshops & CAMP', slug: 'camp', color: '#f59e0b' },
      { id: 'c-8', name: 'Ceremonials & Highlights', slug: 'ceremony', color: '#eab308' },
    ] as any;
  } catch {
    return [
      { id: 'c-1', name: 'Social Initiatives', slug: 'social', color: '#10b981' },
      { id: 'c-2', name: 'Pronite & Concerts', slug: 'pronite', color: '#ec4899' },
      { id: 'c-3', name: 'Music & Bandwars', slug: 'music', color: '#6366f1' },
      { id: 'c-4', name: 'Dance Showcase', slug: 'dance', color: '#f43f5e' },
      { id: 'c-5', name: 'Fashion & Vogue', slug: 'fashion', color: '#d946ef' },
      { id: 'c-6', name: 'Literary & Open Mic', slug: 'open-mic', color: '#06b6d4' },
      { id: 'c-7', name: 'Workshops & CAMP', slug: 'camp', color: '#f59e0b' },
      { id: 'c-8', name: 'Ceremonials & Highlights', slug: 'ceremony', color: '#eab308' },
    ] as any;
  }
}

export async function getEventStats() {
  try {
    const [totalEvents, totalRegistrations, totalUsers] = await Promise.all([
      prisma.event.count({ where: { status: EventStatus.PUBLISHED } }),
      prisma.registration.count(),
      prisma.user.count(),
    ]);

    return {
      totalEvents: totalEvents || 2,
      totalRegistrations: totalRegistrations || 0,
      totalParticipants: totalUsers || 0,
    };
  } catch {
    return { totalEvents: 2, totalRegistrations: 0, totalParticipants: 0 };
  }
}
