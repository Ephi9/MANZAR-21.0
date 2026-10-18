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
    description: "🪩 MANZAR 21.0 PRESENTS, ✨ JOY OF GIVING ✨\n\nHey everyone! 👋🏻 The Joy of Giving drive is here! Let's come together and spread kindness by donating things that can be useful to someone in need. 🤝🏻\n\n📅 Date: 28th September – 2nd October 2026\n⏰ Time: 10:30 AM – 5:30 PM Daily\n📍 Venue: Godrej Canteen\n\nSo, before coming to college, bring something you'd like to donate and be a part of this meaningful initiative. 💛\n✨ A small contribution can make a big difference! ✨",
    status: EventStatus.COMPLETED,
    venue: 'Godrej Canteen, ICT Mumbai',
    startDate: new Date('2026-09-28T10:30:00+05:30'),
    endDate: new Date('2026-10-02T17:30:00+05:30'),
    registrationDeadline: new Date('2026-10-02T17:30:00+05:30'),
    capacity: 1000,
    registrationFee: 0.00 as any,
    soldCount: 0,
    isTeamEvent: false,
    minTeamSize: 1,
    maxTeamSize: 1,
    coverImage: '/images/joy-of-giving.jpg',
    category: { name: 'Social Initiatives', slug: 'social', color: '#10b981' },
    isCurrentTenure: false,
    edition: 'Archive',
    tenureBadge: 'CONCLUDED DRIVE',
    rules: "You can donate:\n• Clothes\n• Shoes\n• Blankets\n• Books\n• Stationery\n\nGuidelines:\n1. Collection desk is open daily at Godrej Canteen.\n2. All clothes, shoes, and blankets should be clean and gently used or new.\n3. Books and stationery must be in usable condition.\n4. Every small act of giving can light up someone's world! 💛",
    eligibility: 'Open to everyone — students, faculty, staff, and visitors.',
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
    title: 'MANZAR 21.0 Main Cultural Festival & Star Nights',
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
    title: 'Camp',
    slug: 'camp-21',
    description: "🎨 IMMERSIVE CREATIVE WORKSHOPS & LIVE CANVAS RETREAT 🎨\n\nUnleash your creativity at Camp! Features live mural painting, digital illustration masterclasses, clay sculpting, photography walkabouts, and open art installations led by renowned industry mentors.\n\n📅 Date: To Be Announced (Dates TBA)\n⏰ Time: Schedule Coming Soon\n📍 Venue: ICT Central Courtyard & Fine Arts Arena\n\n✨ All art supplies, canvases, and mentor guidance provided! ✨",
    status: EventStatus.PUBLISHED,
    venue: 'ICT Central Courtyard & Fine Arts Arena',
    startDate: new Date('2026-11-01T11:00:00+05:30'),
    endDate: new Date('2026-11-02T17:00:00+05:30'),
    registrationDeadline: new Date('2026-10-31T20:00:00+05:30'),
    capacity: 200,
    registrationFee: 0.00 as any,
    soldCount: 0,
    isTeamEvent: false,
    minTeamSize: 1,
    maxTeamSize: 1,
    coverImage: '/images/camp-night.jpg',
    category: { name: 'Workshops & Manzar Camp', slug: 'camp', color: '#f59e0b' },
    isCurrentTenure: true,
    edition: '21.0',
    tenureBadge: 'MANZAR 21.0',
    rules: "Workshop Rules:\n1. Open to beginners and advanced artists alike.\n2. Standard art supplies provided at the venue.\n3. Take home your own artwork and receive a Masterclass Certificate.",
    eligibility: 'Open to all registered college students.',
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
    description: "🌊 AWAAZ × MANZAR 21.0 PRESENTS: COASTAL BEACH CLEANUP DRIVE 🌊\n\nProtecting our shores and safeguarding marine life from plastic hazards. Unite with hundreds of ICT students for an inspiring morning of environmental action along the Mumbai coastline, carrying forward AWAAZ's landmark legacy of collecting 2+ tons of debris from Elephanta Island.\n\n📅 Date: To Be Announced (Dates TBA)\n⏰ Time: Schedule Coming Soon\n📍 Venue: Dadar Chowpatty Coast (Assembly at ICT Main Gate)\n\n✨ Collection sacks, gloves, sanitisers, breakfast & Certificate of Appreciation provided! ✨",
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
    id: 'evt-blood-donation-21',
    title: 'Blood & Stem Cell Donation Drive (AWAAZ Initiative)',
    slug: 'blood-donation-camp',
    description: "🩸 AWAAZ × MANZAR 21.0 PRESENTS: ANNUAL BLOOD & STEM CELL DONATION DRIVE 🩸\n\nEvery drop counts, every donation saves a life. Join hands with AWAAZ, the CSR initiative of MANZAR 21.0, and authorized medical blood banks to support critical healthcare emergencies across Mumbai.\n\n📅 Date: To Be Announced (Dates TBA)\n⏰ Time: Schedule Coming Soon\n📍 Venue: Health Center & Old Quad, ICT Mumbai\n\n✨ Certified medical practitioners & doctors on site. Donor certificate, refreshments & blood donor card provided to all generous contributors! ✨",
    status: EventStatus.PUBLISHED,
    venue: 'Health Center & Old Quad, ICT Mumbai',
    startDate: new Date('2026-11-15T09:30:00+05:30'),
    endDate: new Date('2026-11-15T16:30:00+05:30'),
    registrationDeadline: new Date('2026-11-15T16:00:00+05:30'),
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
    tenureBadge: 'AWAAZ INITIATIVE',
    rules: "Donor Guidelines:\n1. Age must be between 18 and 60 years.\n2. Weight should be at least 45 kg.\n3. Hemoglobin levels checked on-spot (min 12.5 g/dl).\n4. Donors should have eaten a light meal and stayed well hydrated.\n5. Government blood bank donor card and certificate issued on the spot.",
    eligibility: 'Healthy individuals aged 18+ (Students, Faculty, Staff & Visitors).',
    coordinator: DEFAULT_EVENT_COORDINATOR,
    coordinators: MANZAR_SECRETARIES,
  },

  // ==========================================
  // OFFICIAL BROCHURE ARCHIVE & STAR CONCERTS (Concluded Editions)
  // Data directly from MANZAR Official Brochure Reference
  // Concluded past editions: status = COMPLETED, fee = 0, soldCount = 0
  // ==========================================
  {
    id: 'evt-arijit-singh',
    title: 'Arijit Singh Live in Concert',
    slug: 'arijit-singh-live',
    description: 'On 13th February 2014, Arijit Singh took the stage at Manzar. With his soulful voice and emotional performances, he enthralled the audience, leaving a lasting impression that resonated long after the night ended.',
    status: EventStatus.COMPLETED,
    venue: 'ICT Main Football Ground, Mumbai',
    startDate: new Date('2014-02-13T19:00:00Z'),
    endDate: new Date('2014-02-13T22:30:00Z'),
    registrationDeadline: new Date('2014-02-12T23:59:59Z'),
    capacity: 5000,
    registrationFee: 0.00 as any,
    soldCount: 0,
    isTeamEvent: false,
    minTeamSize: 1,
    maxTeamSize: 1,
    coverImage: 'https://images.unsplash.com/photo-1516450360452-9312f5e86fc7?auto=format&fit=crop&w=1200&q=80',
    category: { name: 'Pronite & Concerts', slug: 'pronite', color: '#ec4899' },
    isCurrentTenure: false,
    edition: 'Archive',
    tenureBadge: 'PREVIOUS YEARS ARCHIVE',
    rules: 'Official Pronite headliner performance from the MANZAR archive.',
    eligibility: 'Archived landmark concert from MANZAR history.',
    coordinator: DEFAULT_EVENT_COORDINATOR,
    coordinators: MANZAR_SECRETARIES,
  },
  {
    id: 'evt-armaan-malik',
    title: 'Armaan Malik Live in Concert',
    slug: 'armaan-malik-live',
    description: 'Renowned Indian playback singer and songwriter Armaan Malik took the stage at Manzar, delivering an unforgettable performance. His mesmerizing voice and chart-topping hits enthralled the crowd, leaving the audience spellbound in a musical spectacle.',
    status: EventStatus.COMPLETED,
    venue: 'ICT Main Ground Arena',
    startDate: new Date('2018-02-15T19:30:00Z'),
    endDate: new Date('2018-02-15T22:30:00Z'),
    registrationDeadline: new Date('2018-02-14T23:59:59Z'),
    capacity: 4500,
    registrationFee: 0.00 as any,
    soldCount: 0,
    isTeamEvent: false,
    minTeamSize: 1,
    maxTeamSize: 1,
    coverImage: 'https://images.unsplash.com/photo-1501386761578-eac5c94b800a?auto=format&fit=crop&w=1200&q=80',
    category: { name: 'Pronite & Concerts', slug: 'pronite', color: '#ec4899' },
    isCurrentTenure: false,
    edition: 'Archive',
    tenureBadge: 'PREVIOUS YEARS ARCHIVE',
    rules: 'Official Pronite headliner performance from the MANZAR archive.',
    eligibility: 'Archived landmark concert from MANZAR history.',
    coordinator: DEFAULT_EVENT_COORDINATOR,
    coordinators: MANZAR_SECRETARIES,
  },
  {
    id: 'evt-kailash-kher',
    title: 'Kailash Kher Live (Sufi Night)',
    slug: 'kailash-kher-live',
    description: 'Renowned Indian playback singer and music composer, Kailash Kher is known for his powerful voice and soulful music, particularly in the Sufi and Indian folk genres. His hit song "Teri Deewani" has become a timeless anthem, celebrated for its raw emotional intensity and spiritual depth.',
    status: EventStatus.COMPLETED,
    venue: 'ICT Main Arena Stage',
    startDate: new Date('2016-02-14T19:00:00Z'),
    endDate: new Date('2016-02-14T22:00:00Z'),
    registrationDeadline: new Date('2016-02-13T23:59:59Z'),
    capacity: 4000,
    registrationFee: 0.00 as any,
    soldCount: 0,
    isTeamEvent: false,
    minTeamSize: 1,
    maxTeamSize: 1,
    coverImage: 'https://images.unsplash.com/photo-1470225620780-dba8ba36b745?auto=format&fit=crop&w=1200&q=80',
    category: { name: 'Pronite & Concerts', slug: 'pronite', color: '#ec4899' },
    isCurrentTenure: false,
    edition: 'Archive',
    tenureBadge: 'PREVIOUS YEARS ARCHIVE',
    rules: 'Sufi night musical spectacle from the MANZAR archive.',
    eligibility: 'Archived landmark concert from MANZAR history.',
    coordinator: DEFAULT_EVENT_COORDINATOR,
    coordinators: MANZAR_SECRETARIES,
  },
  {
    id: 'evt-lost-stories',
    title: 'Lost Stories Live (EDM Arena)',
    slug: 'lost-stories-live',
    description: 'Indian DJ/producer duo Prayag Mehta and Rishab Joshi are celebrated as one of India\'s biggest Dance Music exports with performances at Tomorrowland, Global Citizen Festival, Mysteryland, Sunburn, and VH1 Supersonic. Known for their energetic and emotive performances, with hit tracks including "Bombay Dreams", "Mahi", "Vaseegara", and the official remix of Alan Walker\'s "Faded".',
    status: EventStatus.COMPLETED,
    venue: 'ICT Main Stadium Arena',
    startDate: new Date('2020-02-16T20:00:00Z'),
    endDate: new Date('2020-02-16T23:00:00Z'),
    registrationDeadline: new Date('2020-02-15T23:59:59Z'),
    capacity: 4500,
    registrationFee: 0.00 as any,
    soldCount: 0,
    isTeamEvent: false,
    minTeamSize: 1,
    maxTeamSize: 1,
    coverImage: 'https://images.unsplash.com/photo-1514525253161-7a46d19cd819?auto=format&fit=crop&w=1200&q=80',
    category: { name: 'Pronite & Concerts', slug: 'pronite', color: '#ec4899' },
    isCurrentTenure: false,
    edition: 'Archive',
    tenureBadge: 'PREVIOUS YEARS ARCHIVE',
    rules: 'EDM headline arena performance from the MANZAR archive.',
    eligibility: 'Archived landmark concert from MANZAR history.',
    coordinator: DEFAULT_EVENT_COORDINATOR,
    coordinators: MANZAR_SECRETARIES,
  },
  {
    id: 'evt-gully-gang',
    title: 'Gully Boy Concert: Gully Gang & Divine',
    slug: 'gully-gang-concert',
    description: 'Held at Phoenix Marketcity, Kurla on 2nd February 2019. Divine and 7 Bantaiz performed right before the release of the blockbuster movie "Gully Boy" starring Ranveer Singh and Alia Bhatt. Packed audience of 3,000–4,000 energetic hip-hop fans.',
    status: EventStatus.COMPLETED,
    venue: 'Phoenix Marketcity, Kurla, Mumbai',
    startDate: new Date('2019-02-02T18:00:00Z'),
    endDate: new Date('2019-02-02T22:00:00Z'),
    registrationDeadline: new Date('2019-02-01T23:59:59Z'),
    capacity: 4000,
    registrationFee: 0.00 as any,
    soldCount: 0,
    isTeamEvent: false,
    minTeamSize: 1,
    maxTeamSize: 1,
    coverImage: 'https://images.unsplash.com/photo-1492684223066-81342ee5ff30?auto=format&fit=crop&w=1200&q=80',
    category: { name: 'Pronite & Concerts', slug: 'pronite', color: '#ec4899' },
    isCurrentTenure: false,
    edition: 'Archive',
    tenureBadge: 'PREVIOUS YEARS ARCHIVE',
    rules: 'Pre-release Gully Boy movie promotional concert with Divine & Gully Gang.',
    eligibility: 'Archived landmark concert from MANZAR history.',
    coordinator: DEFAULT_EVENT_COORDINATOR,
    coordinators: MANZAR_SECRETARIES,
  },
  {
    id: 'evt-asees-kaur',
    title: 'Bollywood Night: Asees Kaur Live',
    slug: 'asees-kaur-live',
    description: 'Held at Phoenix Marketcity, Kurla on March 8, 2026. A captivating musical evening with Bollywood\'s celebrated voice Asees Kaur delivering spellbinding hits including "Raataan Lambiyan", "Makhna", and "Ve Maahi".',
    status: EventStatus.COMPLETED,
    venue: 'Phoenix Marketcity, Kurla, Mumbai',
    startDate: new Date('2026-03-08T19:00:00Z'),
    endDate: new Date('2026-03-08T22:30:00Z'),
    registrationDeadline: new Date('2026-03-07T23:59:59Z'),
    capacity: 3500,
    registrationFee: 0.00 as any,
    soldCount: 0,
    isTeamEvent: false,
    minTeamSize: 1,
    maxTeamSize: 1,
    coverImage: 'https://images.unsplash.com/photo-1465847899084-d164df4dedc6?auto=format&fit=crop&w=1200&q=80',
    category: { name: 'Pronite & Concerts', slug: 'pronite', color: '#ec4899' },
    isCurrentTenure: false,
    edition: 'Archive',
    tenureBadge: 'PREVIOUS YEARS ARCHIVE',
    rules: 'Bollywood star showcase from the MANZAR archive.',
    eligibility: 'Archived landmark concert from MANZAR history.',
    coordinator: DEFAULT_EVENT_COORDINATOR,
    coordinators: MANZAR_SECRETARIES,
  },
  {
    id: 'evt-comedy-night',
    title: 'Comedy Night: Star Stand-up Arena',
    slug: 'comedy-night',
    description: '"Life is better when you are laughing" — with over 2,000+ attendees every year, Comedy Night is one of Manzar\'s most anticipated arenas. Featuring headline performances across editions by comedy icons including All India Bakchod (AIB - Manzar 10), Kenny Sebastian & Rahul Subramanian (Manzar 11), Biswa Kalyan Rath (Manzar 12), Anubhav Singh Bassi & Akash Mehta (Manzar 14), Abhishek Upmanyu (Manzar 15), Karunesh Talwar (Manzar 16), Jaspreet Singh (Manzar 17), Rohan Gujral (Manzar 18), and Gurleen Pannu (Manzar 19).',
    status: EventStatus.COMPLETED,
    venue: 'ICT Main Auditorium, Mumbai',
    startDate: new Date('2025-02-16T18:00:00Z'),
    endDate: new Date('2025-02-16T21:30:00Z'),
    registrationDeadline: new Date('2025-02-15T23:59:59Z'),
    capacity: 2200,
    registrationFee: 0.00 as any,
    soldCount: 0,
    isTeamEvent: false,
    minTeamSize: 1,
    maxTeamSize: 1,
    coverImage: 'https://images.unsplash.com/photo-1585699324551-f6c309eedeca?auto=format&fit=crop&w=1200&q=80',
    category: { name: 'Performing Arts & Comedy', slug: 'comedy', color: '#a855f7' },
    isCurrentTenure: false,
    edition: 'Archive',
    tenureBadge: 'PREVIOUS YEARS ARCHIVE',
    rules: 'Annual stand-up comedy showcase with over 2,000 live attendees.',
    eligibility: 'Archived past edition highlight.',
    coordinator: DEFAULT_EVENT_COORDINATOR,
    coordinators: MANZAR_SECRETARIES,
  },
  {
    id: 'evt-belladonna',
    title: 'Belladonna: Inter-College Beauty Pageant',
    slug: 'belladonna-pageant',
    description: 'One of Manzar\'s most glamorous flagship competitions, hosted in official collaboration with the Miss India Organization. The prestigious pageant celebrates charisma, elegance, intelligence, and poise, having been judged in 2020 by Shefali Sood (Miss Supranational India 2019).',
    status: EventStatus.COMPLETED,
    venue: 'ICT Main Convention Center',
    startDate: new Date('2020-02-15T18:30:00Z'),
    endDate: new Date('2020-02-15T22:00:00Z'),
    registrationDeadline: new Date('2020-02-14T23:59:59Z'),
    capacity: 1500,
    registrationFee: 0.00 as any,
    soldCount: 0,
    isTeamEvent: false,
    minTeamSize: 1,
    maxTeamSize: 1,
    coverImage: 'https://images.unsplash.com/photo-1509631179647-0177331693ae?auto=format&fit=crop&w=1200&q=80',
    category: { name: 'Fashion & Vogue', slug: 'fashion', color: '#d946ef' },
    isCurrentTenure: false,
    edition: 'Archive',
    tenureBadge: 'PREVIOUS YEARS ARCHIVE',
    rules: 'Ramp walk, personality questionnaire, and talent round in association with Miss India Org.',
    eligibility: 'Archived past edition highlight.',
    coordinator: DEFAULT_EVENT_COORDINATOR,
    coordinators: MANZAR_SECRETARIES,
  },
  {
    id: 'evt-camp-archive',
    title: 'Camp',
    slug: 'camp-archive',
    description: 'An iconic annual tradition of MANZAR featuring creative arts workshops, midnight stage craft, digital illustration, and collaborative retreats under the stars.',
    status: EventStatus.COMPLETED,
    venue: 'ICT Central Courtyard & Fine Arts Arena',
    startDate: new Date('2024-02-15T11:00:00Z'),
    endDate: new Date('2024-02-16T17:00:00Z'),
    registrationDeadline: new Date('2024-02-14T23:59:59Z'),
    capacity: 300,
    registrationFee: 0.00 as any,
    soldCount: 0,
    isTeamEvent: false,
    minTeamSize: 1,
    maxTeamSize: 1,
    coverImage: '/images/camp-night.jpg',
    category: { name: 'Workshops & Camp', slug: 'camp', color: '#f59e0b' },
    isCurrentTenure: false,
    edition: 'Archive',
    tenureBadge: 'PREVIOUS YEARS ARCHIVE',
    rules: 'Workshop and open studio rules from the MANZAR archive.',
    eligibility: 'Archived past edition highlight.',
    coordinator: DEFAULT_EVENT_COORDINATOR,
    coordinators: MANZAR_SECRETARIES,
  },
  {
    id: 'evt-prajakta-koli',
    title: 'Celebrity Spotlight: Prajakta Koli (MostlySane)',
    slug: 'prajakta-koli-spotlight',
    description: 'On March 27, 2021, digital superstar and youth icon Prajakta Koli (MostlySane, 7M+ subscribers, star of Netflix "Mismatched" and "JugJugg Jeeyo") performed live and engaged in an exclusive interactive dialogue session with students.',
    status: EventStatus.COMPLETED,
    venue: 'Virtual Arena / K.V. Auditorium',
    startDate: new Date('2021-03-27T17:00:00Z'),
    endDate: new Date('2021-03-27T19:30:00Z'),
    registrationDeadline: new Date('2021-03-26T23:59:59Z'),
    capacity: 3000,
    registrationFee: 0.00 as any,
    soldCount: 0,
    isTeamEvent: false,
    minTeamSize: 1,
    maxTeamSize: 1,
    coverImage: 'https://images.unsplash.com/photo-1511578314322-379afb476865?auto=format&fit=crop&w=1200&q=80',
    category: { name: 'Ceremonials & Highlights', slug: 'ceremony', color: '#eab308' },
    isCurrentTenure: false,
    edition: 'Archive',
    tenureBadge: 'PREVIOUS YEARS ARCHIVE',
    rules: 'Interactive talk session and celebrity performance from the MANZAR archive.',
    eligibility: 'Archived past edition highlight.',
    coordinator: DEFAULT_EVENT_COORDINATOR,
    coordinators: MANZAR_SECRETARIES,
  },
  {
    id: 'evt-relay-art',
    title: 'Relay Art: Collaborative Canvas Challenge',
    slug: 'relay-art',
    description: 'Dynamic team-based creative arts tournament featuring collaborative painting, speed sketching, mandala drawing, and live mural creation where team members pass the brush to co-create a unified masterpiece under ticking clocks.',
    status: EventStatus.COMPLETED,
    venue: 'ICT Courtyard & Art Arena',
    startDate: new Date('2025-02-16T11:00:00Z'),
    endDate: new Date('2025-02-16T15:00:00Z'),
    registrationDeadline: new Date('2025-02-15T23:59:59Z'),
    capacity: 100,
    registrationFee: 0.00 as any,
    soldCount: 0,
    isTeamEvent: true,
    minTeamSize: 3,
    maxTeamSize: 5,
    coverImage: 'https://images.unsplash.com/photo-1579783900882-c0d3dad7b119?auto=format&fit=crop&w=1200&q=80',
    category: { name: 'Workshops & Manzar Camp', slug: 'camp', color: '#f59e0b' },
    isCurrentTenure: false,
    edition: 'Archive',
    tenureBadge: 'PREVIOUS YEARS ARCHIVE',
    rules: 'Teams switch painters every 10 minutes on a shared canvas. Supplies provided.',
    eligibility: 'Archived past edition highlight.',
    coordinator: DEFAULT_EVENT_COORDINATOR,
    coordinators: MANZAR_SECRETARIES,
  },
  {
    id: 'evt-bandwars',
    title: 'Band Wars: Battle of the Rock Bands',
    slug: 'bandwars',
    description: 'The premier collegiate rock band championship. A fierce sonic showdown across rock, metal, indie, and fusion genres, where top bands compete with original compositions and high-octane covers judged on technical prowess, originality, and stage presence.',
    status: EventStatus.COMPLETED,
    venue: 'ICT Open Amphitheatre',
    startDate: new Date('2025-02-17T17:00:00Z'),
    endDate: new Date('2025-02-17T21:30:00Z'),
    registrationDeadline: new Date('2025-02-16T23:59:59Z'),
    capacity: 30,
    registrationFee: 0.00 as any,
    soldCount: 0,
    isTeamEvent: true,
    minTeamSize: 3,
    maxTeamSize: 8,
    coverImage: 'https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?auto=format&fit=crop&w=1200&q=80',
    category: { name: 'Music & Bandwars', slug: 'music', color: '#6366f1' },
    isCurrentTenure: false,
    edition: 'Archive',
    tenureBadge: 'PREVIOUS YEARS ARCHIVE',
    rules: 'Original compositions and rock/fusion covers judged on technical skill, originality, and stage presence.',
    eligibility: 'Archived past edition highlight.',
    coordinator: DEFAULT_EVENT_COORDINATOR,
    coordinators: MANZAR_SECRETARIES,
  },
  {
    id: 'evt-open-mic',
    title: 'Open Mic: The Stage Is Yours',
    slug: 'open-mic',
    description: '"The stage is yours, set it on fire!" An unfiltered spotlight for emerging poets, spoken word storytellers, stand-up comedians, and acoustic singer-songwriters to mesmerize the crowd with their original voice and narrative passion.',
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
    edition: 'Archive',
    tenureBadge: 'PREVIOUS YEARS ARCHIVE',
    rules: 'Original poetry, acoustic jam, and clean humor sets.',
    eligibility: 'Archived past edition highlight.',
    coordinator: DEFAULT_EVENT_COORDINATOR,
    coordinators: MANZAR_SECRETARIES,
  },
  {
    id: 'evt-just-a-minute',
    title: 'Just-A-Minute (JAM): The Speaking Battle',
    slug: 'just-a-minute',
    description: 'The iconic linguistic clash of quick wit and sharp reflexes. Competitors battle for 60 seconds of uninterrupted speaking without hesitation, repetition, grammatical slip, or wandering off-topic, under relentless challenges from their peers.',
    status: EventStatus.COMPLETED,
    venue: 'ICT Seminar Hall 1',
    startDate: new Date('2025-02-16T14:00:00Z'),
    endDate: new Date('2025-02-16T17:00:00Z'),
    registrationDeadline: new Date('2025-02-15T23:59:59Z'),
    capacity: 50,
    registrationFee: 0.00 as any,
    soldCount: 0,
    isTeamEvent: false,
    minTeamSize: 1,
    maxTeamSize: 1,
    coverImage: 'https://images.unsplash.com/photo-1524178232363-1fb2b075b655?auto=format&fit=crop&w=1200&q=80',
    category: { name: 'Literary & Open Mic', slug: 'open-mic', color: '#06b6d4' },
    isCurrentTenure: false,
    edition: 'Archive',
    tenureBadge: 'PREVIOUS YEARS ARCHIVE',
    rules: 'JAM rules: No hesitation, repetition, or grammatical deviation within 60 seconds.',
    eligibility: 'Archived past edition highlight.',
    coordinator: DEFAULT_EVENT_COORDINATOR,
    coordinators: MANZAR_SECRETARIES,
  },
];

export const ACTIVE_LINEUP_SLUG_ORDER = [
  'joy-of-giving',
  'orientation-21',
  'manzar-main-event',
  'camp-21',
  'mangrove-cleanup',
  'beach-cleanup-21',
];

export function sanitizeEvents(rawEvents: any[]): any[] {
  const officialMap = new Map(OFFICIAL_MANZAR_EVENTS.map((e) => [e.slug, e]));
  const processed: any[] = [];
  const seenSlugs = new Set<string>();

  for (const item of rawEvents) {
    let slug = item.slug;

    // Filter out unapproved legacy prototype cards (Nritya, Vogue, etc.)
    const titleLower = item.title?.toLowerCase() || '';
    const slugLower = slug?.toLowerCase() || '';
    if (
      slugLower.includes('nritya') ||
      titleLower.includes('nritya') ||
      slugLower.includes('vogue') ||
      titleLower.includes('vogue')
    ) {
      continue;
    }

    // Map old 'camp' slug or legacy title to official 'camp-21'
    if (slug === 'camp' || item.title?.toLowerCase().includes('creative arts & masterclass')) {
      slug = 'camp-21';
    }

    if (seenSlugs.has(slug)) continue;

    const official = officialMap.get(slug);

    if (official) {
      processed.push({
        ...item,
        id: item.id || official.id,
        title: official.title,
        slug: official.slug,
        coverImage: official.coverImage,
        description: official.description,
        isCurrentTenure: official.isCurrentTenure,
        tenureBadge: official.tenureBadge,
        edition: official.edition,
        registrationFee: Number(item.registrationFee ?? official.registrationFee) || 0,
        category: official.category || item.category,
        rules: official.rules || item.rules,
        eligibility: official.eligibility || item.eligibility,
        status: official.status || item.status,
        coordinators: MANZAR_SECRETARIES,
      });
      seenSlugs.add(slug);
    } else {
      const isBloodDonation =
        slug === 'blood-donation-camp' ||
        item.title?.toLowerCase().includes('blood donation');
      processed.push({
        ...item,
        registrationFee: Number(item.registrationFee) || 0,
        isCurrentTenure: isBloodDonation ? false : Boolean(item.isCurrentTenure),
        tenureBadge: isBloodDonation ? 'AWAAZ INITIATIVE' : item.tenureBadge,
        coordinators: MANZAR_SECRETARIES,
      });
      seenSlugs.add(slug);
    }
  }

  // Ensure all core OFFICIAL_MANZAR_EVENTS are present
  for (const official of OFFICIAL_MANZAR_EVENTS) {
    if (!seenSlugs.has(official.slug)) {
      processed.push({
        ...official,
        registrationFee: Number(official.registrationFee) || 0,
        coordinators: MANZAR_SECRETARIES,
      });
      seenSlugs.add(official.slug);
    }
  }

  // Current tenure events sorted by ACTIVE_LINEUP_SLUG_ORDER
  const currentTenure = processed
    .filter((e) => e.isCurrentTenure)
    .sort((a, b) => {
      const idxA = ACTIVE_LINEUP_SLUG_ORDER.indexOf(a.slug);
      const idxB = ACTIVE_LINEUP_SLUG_ORDER.indexOf(b.slug);
      if (idxA !== -1 && idxB !== -1) return idxA - idxB;
      if (idxA !== -1) return -1;
      if (idxB !== -1) return 1;
      return 0;
    });

  // Archive events:
  // Strictly filter out any old 'camp', paintbrush, nritya, or vogue records
  const legacyEvents = processed
    .filter((e) => !e.isCurrentTenure)
    .filter((e) => e.slug !== 'camp')
    .filter((e) => !e.title?.toLowerCase().includes('creative arts & masterclass'))
    .filter((e) => !e.slug?.toLowerCase().includes('nritya') && !e.title?.toLowerCase().includes('nritya'))
    .filter((e) => !e.slug?.toLowerCase().includes('vogue') && !e.title?.toLowerCase().includes('vogue'));

  return [...currentTenure, ...legacyEvents];
}

export async function getPublishedEvents(options?: {
  categorySlug?: string;
  categoryId?: string;
  search?: string;
  limit?: number;
}) {
  let allCleanEvents: any[] = [];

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
      orderBy: [{ isCurrentTenure: 'desc' }, { startDate: 'asc' }],
    });

    if (events && events.length > 0) {
      allCleanEvents = sanitizeEvents(events);
    } else {
      allCleanEvents = sanitizeEvents(OFFICIAL_MANZAR_EVENTS);
    }
  } catch {
    allCleanEvents = sanitizeEvents(OFFICIAL_MANZAR_EVENTS);
  }

  let filtered = allCleanEvents;
  if (options?.categorySlug) {
    filtered = filtered.filter((e) => e.category?.slug === options.categorySlug);
  }
  if (options?.search) {
    const q = options.search.toLowerCase();
    filtered = filtered.filter(
      (e) => e.title.toLowerCase().includes(q) || e.description?.toLowerCase().includes(q)
    );
  }

  return filtered.slice(0, options?.limit || filtered.length);
}

export async function getEventBySlug(slug: string) {
  const targetSlug = slug === 'camp' ? 'camp-21' : slug;
  const official = OFFICIAL_MANZAR_EVENTS.find((e) => e.slug === targetSlug);

  try {
    const event = await prisma.event.findFirst({
      where: {
        OR: [
          { slug: targetSlug },
          ...(targetSlug === 'camp-21' ? [{ slug: 'camp' }] : []),
        ],
      },
      include: {
        category: true,
        theme: true,
        coordinator: { select: { name: true, email: true, phone: true } },
      },
    });

    if (event) {
      const merged = {
        ...event,
        ...(official
          ? {
              title: official.title,
              coverImage: official.coverImage,
              isCurrentTenure: official.isCurrentTenure,
              tenureBadge: official.tenureBadge,
              description: official.description,
              rules: official.rules,
              eligibility: official.eligibility,
              category: official.category,
            }
          : {}),
        slug: targetSlug,
        coordinators: MANZAR_SECRETARIES,
      };
      if (merged.slug === 'blood-donation-camp') merged.isCurrentTenure = false;
      return merged as any;
    }

    if (official) {
      return {
        ...official,
        coordinators: MANZAR_SECRETARIES,
      } as any;
    }
    return null;
  } catch {
    if (official) {
      return {
        ...official,
        coordinators: MANZAR_SECRETARIES,
      } as any;
    }
    return null;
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
      { id: 'c-4', name: 'Performing Arts & Comedy', slug: 'comedy', color: '#a855f7' },
      { id: 'c-5', name: 'Fashion & Vogue', slug: 'fashion', color: '#d946ef' },
      { id: 'c-6', name: 'Literary & Open Mic', slug: 'open-mic', color: '#06b6d4' },
      { id: 'c-7', name: 'Workshops & Manzar Camp', slug: 'camp', color: '#f59e0b' },
      { id: 'c-8', name: 'Ceremonials & Highlights', slug: 'ceremony', color: '#eab308' },
    ] as any;
  } catch {
    return [
      { id: 'c-1', name: 'Social Initiatives', slug: 'social', color: '#10b981' },
      { id: 'c-2', name: 'Pronite & Concerts', slug: 'pronite', color: '#ec4899' },
      { id: 'c-3', name: 'Music & Bandwars', slug: 'music', color: '#6366f1' },
      { id: 'c-4', name: 'Performing Arts & Comedy', slug: 'comedy', color: '#a855f7' },
      { id: 'c-5', name: 'Fashion & Vogue', slug: 'fashion', color: '#d946ef' },
      { id: 'c-6', name: 'Literary & Open Mic', slug: 'open-mic', color: '#06b6d4' },
      { id: 'c-7', name: 'Workshops & Manzar Camp', slug: 'camp', color: '#f59e0b' },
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
      totalEvents: totalEvents || OFFICIAL_MANZAR_EVENTS.length,
      totalRegistrations: totalRegistrations || 0,
      totalParticipants: totalUsers || 0,
    };
  } catch {
    return { totalEvents: OFFICIAL_MANZAR_EVENTS.length, totalRegistrations: 0, totalParticipants: 0 };
  }
}
