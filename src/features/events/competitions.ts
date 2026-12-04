import { EventStatus } from '@prisma/client';
import type { EventCategoryMeta, OfficialEventParams } from './types';

export const CAT_MUSIC: EventCategoryMeta = {
  name: 'Music & Bandwars',
  slug: 'music',
  color: '#818cf8',
};
export const CAT_OPEN_MIC: EventCategoryMeta = {
  name: 'Literary & Open Mic',
  slug: 'open-mic',
  color: '#38bdf8',
};
export const CAT_FASHION: EventCategoryMeta = {
  name: 'Fashion & Vogue',
  slug: 'fashion',
  color: '#e879f9',
};
export const CAT_DANCE: EventCategoryMeta = {
  name: 'Dance & Street',
  slug: 'dance',
  color: '#38bdf8',
};
export const CAT_INTERACTIVE: EventCategoryMeta = {
  name: 'Interactive Social Game',
  slug: 'interactive',
  color: '#c084fc',
};
export const CAT_FILM: EventCategoryMeta = {
  name: 'Film & Cinema',
  slug: 'film',
  color: '#bae6fd',
};

export const MANZAR_COMPETITION_DEFINITIONS: OfficialEventParams[] = [
  {
    id: 'evt-bandwars-21',
    title: 'Bandwars',
    slug: 'bandwars',
    description:
      'Bandwars is a competitive live-music event where bands showcase their musical abilities across diverse genres. Each band performs live for the judges and audience, demonstrating originality, skill, and stage presence.',
    status: EventStatus.PUBLISHED,
    venue: 'To be announced (TBA)',
    dates: ['2027-01-09T00:00:00+05:30', '2027-01-09T23:59:00+05:30', '2027-01-07T18:29:00.000Z'],
    capacity: 50,
    registrationFee: 699,
    isTeamEvent: true,
    minTeamSize: 3,
    maxTeamSize: 7,
    coverImage:
      'https://images.unsplash.com/photo-1465847899084-d164df4dedc6?auto=format&fit=crop&w=1200&q=80',
    category: CAT_MUSIC,
    isCurrentTenure: true,
    edition: '21.0',
    tenureBadge: 'MANZAR 21.0',
    dateLabel: '9 January 2027',
    scheduleDetail: '9 January 2027 · Performance times TBA',
    feeLabel: '₹699 per team',
    prizeLabel: '₹15,000',
    participationLabel: 'Team (3–7 Members)',
    isFeeTba: false,
    isPrizeTba: false,
    isScheduleTba: true,
    eligibility:
      'Teams of 3–7 members. All registered members must actively contribute to the performance.',
    rules:
      'Round 1 (Online Screening): Original, unedited video up to 7 minutes (max 1 GB); graphics, audio edits, and software/AI enhancements prohibited. Round 2 (Final Showdown): 15-minute strict total slot including setup and stage clearance; original compositions and covers allowed; pre-recorded tracks strictly prohibited.',
    coordinators: [
      {
        name: 'Avanish Shelke',
        role: 'Event Head',
        phone: '+919960854689',
        displayPhone: '+91 99608 54689',
      },
      {
        name: 'Soham Ghule',
        role: 'Event Head',
        phone: '+918451045747',
        displayPhone: '+91 84510 45747',
      },
    ],
    rulebook: {
      overviewParagraphs: [
        'Bandwars is a competitive live-music event where bands showcase their musical abilities across diverse genres. Each band performs live for the judges and audience, demonstrating originality, skill, and stage presence.',
        'The event celebrates music, creativity, and camaraderie while giving participants a platform to perform and connect with a vibrant community.',
      ],
      highlights: [
        {
          title: 'Diverse crowd',
          description: 'Engage with people from varied cultural and musical backgrounds.',
        },
        {
          title: 'Professional platform',
          description: 'Perform in a high-energy environment with stage facilities.',
        },
        {
          title: 'Recognition',
          description: 'Showcase your talent and gain exposure to a large audience.',
        },
        {
          title: 'Networking',
          description: 'Connect with artists, industry professionals, and fellow musicians.',
        },
      ],
      eligibilityAndTeam: [
        'Each team must have 3–7 members.',
        'All registered members must actively contribute to the performance.',
      ],
      rounds: [
        {
          title: 'Round 1 — Online Screening',
          badge: 'Online Screening',
          duration: 'Maximum 7 minutes',
          format: 'Original & unedited video (max 1 GB)',
          guidelines: [
            'Videos must be original and unedited. Graphics, audio edits, and other enhancements are not allowed.',
            'Maximum file size: 1 GB.',
            'Maximum video duration: 7 minutes.',
            'Software or AI-based enhancement is prohibited.',
            'Each team must have 3–7 members, and all registered members must actively contribute to the performance.',
          ],
        },
        {
          title: 'Round 2 — The Final Showdown',
          badge: 'Live Stage Finale',
          duration: '15 minutes strict total slot (including setup and stage clearance)',
          guidelines: [
            'Equipment: Bands will be informed about the equipment provided in advance.',
            'Song selection: Original compositions and covers are allowed.',
            'Pre-recorded tracks are strictly prohibited.',
            'Each band has a strict total slot of 15 minutes, including setup and stage clearance.',
          ],
          judgingCriteria: ['Originality', 'Stage presence', 'Musical skill', 'Crowd engagement'],
        },
      ],
      judgingCriteriaList: {
        title: 'Final Showdown Judging Criteria',
        items: ['Originality', 'Stage presence', 'Musical skill', 'Crowd engagement'],
        note: "The judging panel's decision is final and binding.",
      },
      ruleSections: [
        {
          title: 'General Rules',
          items: [
            'All screening videos must be original and unedited.',
            'Participants are responsible for following all rules and guidelines.',
            'The event management reserves the right to disqualify any team that violates the rules.',
            'Conflicts and disputes will be resolved by the management; its decision will be final.',
          ],
        },
      ],
      registrationDetails: ['Registration fee: ₹699 per team'],
      prizesDetails: ['Prize pool: ₹15,000'],
      pendingConfirmationNotes: ['Performance times will be announced.'],
    },
  },
  {
    id: 'evt-open-mic-21',
    title: 'Open Mic',
    slug: 'open-mic',
    description:
      'Open Mic is a platform for individuals to express themselves through creativity, talent, and storytelling — poetry, music, comedy, spoken word, monologues, rap, beatboxing, or mimicry.',
    status: EventStatus.PUBLISHED,
    venue: 'To be announced (TBA)',
    dates: ['2027-01-11T00:00:00+05:30', '2027-01-11T23:59:00+05:30', '2027-01-07T18:29:00.000Z'],
    capacity: 120,
    registrationFee: 49,
    isTeamEvent: false,
    minTeamSize: 1,
    maxTeamSize: 1,
    coverImage:
      'https://images.unsplash.com/photo-1478737270239-2f02b77fc618?auto=format&fit=crop&w=1200&q=80',
    category: CAT_OPEN_MIC,
    isCurrentTenure: true,
    edition: '21.0',
    tenureBadge: 'MANZAR 21.0',
    dateLabel: '11 January 2027',
    scheduleDetail: '11 January 2027 · Performance times TBA',
    feeLabel: '₹49 / participant',
    prizeLabel: '₹7,000',
    participationLabel: 'Individual (All Categories Unified)',
    isFeeTba: false,
    isPrizeTba: false,
    isScheduleTba: true,
    eligibility:
      'Open to individual participants currently enrolled in colleges or educational institutions across India. Valid institutional ID card mandatory at registration and offline finale.',
    rules:
      'Round 1 (Online Screening): 2–3 min unedited MP4 video without cuts, transitions, effects, or AI enhancements. Round 2 (Offline Finale): Max 5 mins including setup and stage clearance; live performance only (no pre-recorded lead vocals); same act as screening with minor refinements.',
    coordinators: [
      {
        name: 'Shreya Kore',
        role: 'Event Head',
        phone: '+918767238767',
        displayPhone: '+91 87672 38767',
      },
      {
        name: 'Tanmay Laddhad',
        role: 'Event Head',
        phone: '+918605621051',
        displayPhone: '+91 86056 21051',
      },
    ],
    rulebook: {
      overviewParagraphs: [
        'Open Mic is a platform for individuals to express themselves through creativity, talent, and storytelling. Participants may perform poetry, music, comedy, spoken word, monologues, or any other form of live artistic expression.',
        'Students from colleges across India are welcome to showcase their talent, connect with fellow artists, and compete for prizes.',
      ],
      performanceCategories: {
        items: [
          'Poetry and spoken word',
          'Music and singing',
          'Stand-up comedy',
          'Monologues and theatre',
          'Storytelling',
          'Rap and beatboxing',
          'Mimicry and creative expression',
          'Any other form of live artistic expression',
        ],
        note: 'Participants must mention their chosen performance type during registration. Important: All categories compete under one common competition structure. There are no separate category-wise competitions.',
      },
      eligibilityAndTeam: [
        'The event is open to individual participants currently enrolled in colleges or educational institutions.',
        'Participants from all colleges and universities are welcome.',
        'A valid institutional ID card must be provided during registration and presented at the offline finale.',
        'Each registration permits one individual performance entry.',
        'Participants must perform the same act submitted during screening. Minor refinements are permitted.',
      ],
      rounds: [
        {
          title: 'Round 1 — The Open Showcase (Online Screening)',
          badge: 'Online Screening',
          duration: '2–3 minutes',
          format: 'MP4 (Original, unedited)',
          summary: 'Participants must submit a video showcasing their performance.',
          guidelines: [
            'Performance duration: 2–3 minutes.',
            'The video must clearly capture the participant and their performance.',
            'Format: MP4.',
            'Videos must be original, unedited, and free from added visual or audio enhancements.',
            'Cuts, transitions, effects, and AI-generated performance enhancements are prohibited.',
            'Clear audio and visibility are mandatory.',
            'Submissions must remain accessible until the screening process is completed.',
          ],
          judgingCriteria: [
            'Creativity and originality',
            'Performance quality',
            'Expression and communication',
            'Audience engagement',
            'Overall impact',
          ],
        },
        {
          title: 'Round 2 — The Grand Stage (Offline Finale)',
          badge: 'Live Finale',
          duration: 'Maximum 5 minutes (including setup and stage clearance)',
          summary: 'Shortlisted participants from the screening round will perform live at MANZAR.',
          guidelines: [
            'Maximum performance duration: 5 minutes, including setup and stage clearance.',
            'Performances must be delivered live.',
            'Pre-recorded performances and pre-recorded lead vocals are strictly prohibited.',
            'Instrumental backing tracks may be permitted with prior approval.',
            'Participants requiring special equipment must inform the event heads in advance.',
            'Participants must report at the designated time for registration and sound checks.',
          ],
        },
      ],
      ruleSections: [
        {
          title: 'Content & Performance Guidelines',
          items: [
            'Performances must be respectful towards the audience, fellow participants, and the institution.',
            'Plagiarism, hate speech, discriminatory content, harassment, and deliberately offensive material are prohibited.',
            'Covers and adaptations are permitted if appropriate credit is given to the original creator.',
            'Original compositions and performances are encouraged.',
            'Hazardous materials, fire, sharp objects, and unsafe props are prohibited.',
            'Special props and technical requirements require prior approval.',
            'Event management may stop any performance that violates these guidelines.',
          ],
        },
        {
          title: 'Equipment & Technical Guidelines',
          items: [
            'A basic sound system and microphone setup will be provided.',
            'Participants must arrange their own instruments and specialised equipment.',
            'Approved backing tracks must be submitted in the prescribed format before the announced deadline.',
            'Participants are responsible for informing organisers about their technical requirements.',
            'MANZAR is not responsible for personal equipment brought by participants.',
          ],
        },
        {
          title: 'General Rules & Regulations',
          items: [
            'Participants must follow all deadlines and instructions communicated by event management.',
            'Failure to report on time may result in disqualification.',
            'Misconduct, unfair practices, or violation of the guidelines may lead to disqualification.',
            'Event management may modify the schedule or make necessary operational changes.',
            'Disputes will be addressed by event management.',
            'Decisions of the judging panel and event management are final and binding.',
            'By registering, participants consent to event-related photography and videography for MANZAR promotional purposes, subject to applicable institutional policies and consent requirements.',
          ],
          note: 'The Open Mic organising team reserves the right to interpret and enforce these rules to ensure a fair, safe, and enjoyable experience.',
        },
      ],
      judgingMarksTable: {
        caption: 'Open Mic Judging Criteria & Marks Breakdown',
        totalMarks: 100,
        rows: [
          { criterion: 'Creativity and Originality', marks: 25 },
          { criterion: 'Performance Quality and Execution', marks: 25 },
          { criterion: 'Expression and Communication', marks: 20 },
          { criterion: 'Stage Presence and Confidence', marks: 15 },
          { criterion: 'Audience Engagement and Overall Impact', marks: 15 },
        ],
        note: "The judging panel's decision is final and binding.",
      },
      prizesDetails: [
        '1st place: Cash prize',
        '2nd place: Cash prize',
        '3rd place: Certificate of Achievement',
        "People's Choice Award: Gift hamper",
      ],
      registrationDetails: [
        'Registration fee: ₹49 per participant',
        'Registration is individual.',
        'Registration fees are non-refundable.',
        'Registration is complete only after successful payment and submission of the registration form.',
        'Participants must provide accurate contact and institutional details.',
        'Organisers may close registrations once the announced capacity is reached.',
      ],
      closingQuote:
        'Come with your words, your stories, your music, and your madness. The stage is yours.',
    },
  },
  {
    id: 'evt-fashion-show-21',
    title: 'Fashion Show',
    slug: 'fashion-show',
    description:
      'Lights, Camera, Walk! With imaginative themes and confident performances, teams of 7–15 participants take to the ramp at Fashion Show MANZAR 21.0, featuring awards for Best Walk — Male and Best Walk — Female.',
    status: EventStatus.PUBLISHED,
    venue: 'To be announced (TBA)',
    dates: ['2027-01-10T00:00:00+05:30', '2027-01-10T23:59:00+05:30', '2027-01-07T18:29:00.000Z'],
    capacity: 25,
    registrationFee: 999,
    isTeamEvent: true,
    minTeamSize: 7,
    maxTeamSize: 15,
    coverImage:
      'https://images.unsplash.com/photo-1509631179647-0177331693ae?auto=format&fit=crop&w=1200&q=80',
    category: CAT_FASHION,
    isCurrentTenure: true,
    edition: '21.0',
    tenureBadge: 'MANZAR 21.0',
    dateLabel: '10 January 2027',
    scheduleDetail: '10 January 2027 · Performance times TBA',
    feeLabel: '₹999 per group',
    prizeLabel: '₹15,000',
    participationLabel: 'Team (7–15 Members • 1 Team/College)',
    isFeeTba: false,
    isPrizeTba: false,
    isScheduleTba: true,
    eligibility:
      '7–15 members per team (inclusive of models, choreographers, and support staff). Only one team per college is allowed. Institute ID cards required for verification.',
    rules:
      'Teams must declare their theme during registration; attire, music, and presentation must align. Background tracks in MP3 format due at least 36 hours prior. Performance slot: 8–10 minutes including setup. No college name disclosure during performance. Obscenity, vulgarity, sensuality, fire, and sharp objects strictly prohibited.',
    coordinators: [
      {
        name: 'Nimish Tekade',
        role: 'Event Head',
        phone: '+919423353811',
        displayPhone: '+91 94233 53811',
      },
      {
        name: 'Karina Chaudhari',
        role: 'Event Head',
        phone: '+918263880538',
        displayPhone: '+91 82638 80538',
      },
    ],
    rulebook: {
      tagline: 'Lights, Camera, Walk!',
      overviewParagraphs: [
        'Unleash your creativity and showcase your style at Fashion Show MANZAR 21.0. With imaginative themes and confident performances, teams take to the ramp to compete for recognition.',
        'Teams consist of 7–15 participants, and the event includes awards for the best male and female performers.',
      ],
      eligibilityAndTeam: [
        'Each team must consist of 7–15 members, inclusive of models, choreographers, and support staff.',
        'Only one team per college is allowed.',
        'Participants must carry their institute ID cards for verification.',
        'Participants must not mention their college name through any medium during the performance. Violation will lead to disqualification.',
      ],
      ruleSections: [
        {
          title: 'Themes',
          items: [
            'Teams must choose a theme for their walk.',
            'Attire, music, and the overall presentation must align with the chosen theme.',
            'Teams must declare their theme during registration.',
            'Creative and unique themes are encouraged.',
          ],
        },
        {
          title: 'Attire & Props',
          items: [
            'Teams must arrange their own costumes and props.',
            'Costumes and props must adhere to decency standards.',
            'Obscenity, vulgarity, or sensuality in any form will lead to disqualification.',
            'Hazardous items, including fire and sharp objects, are strictly prohibited.',
          ],
        },
        {
          title: 'Music & Performance Time',
          items: [
            'Background tracks must be submitted in MP3 format at least 36 hours before the event.',
            'Each team has 8–10 minutes, including setup and performance time.',
            'Exceeding the time limit may lead to disqualification.',
          ],
        },
        {
          title: 'Terms & Conditions',
          items: [
            "Judges' decisions are final.",
            'MANZAR and its collaborators may access and use participant images or photographs as required.',
            'The organising committee may disqualify any team or participant if a performance, prop, costume, or action poses a safety risk or may cause harm.',
          ],
        },
      ],
      judgingCriteriaList: {
        title: 'Judging Criteria & Special Awards',
        items: [
          'Theme execution: Creativity and alignment with the chosen theme.',
          'Costumes & styling: Originality and coordination.',
          'Walk: Confidence, posture, and synchronisation.',
          'Presentation: Energy, use of props, and overall impact.',
        ],
        note: 'The best male and female performers will be awarded the titles Best Walk — Male and Best Walk — Female, with prizes.',
      },
      registrationDetails: [
        'Registration fee: ₹999 per group',
        'Registration form will be circulated.',
        'Registration fee is non-refundable.',
        'Only one team per college is allowed.',
      ],
      prizesDetails: [
        'Prize pool: ₹15,000',
        'Best Walk — Male & Best Walk — Female awards with prizes.',
      ],
      pendingConfirmationNotes: [
        'Registration fee and prize pool confirmed for MANZAR 21.0.',
      ],
      closingQuote: 'Register now and let the ramp tell your story!',
    },
  },
  {
    id: 'evt-street-dance-battle-21',
    title: 'Street Dance Battle',
    slug: 'street-dance-battle',
    description:
      'Streetdance celebrates street culture through gravity-defying moves, fierce battles, and individual style across Solo and Group progressive elimination battles.',
    status: EventStatus.PUBLISHED,
    venue: 'To be announced (TBA)',
    dates: ['2027-01-12T00:00:00+05:30', '2027-01-12T23:59:00+05:30', '2027-01-07T18:29:00.000Z'],
    capacity: 80,
    registrationFee: 150,
    isTeamEvent: true,
    minTeamSize: 1,
    maxTeamSize: 20,
    coverImage:
      'https://images.unsplash.com/photo-1508700115892-45ecd05ae2ad?auto=format&fit=crop&w=1200&q=80',
    category: CAT_DANCE,
    isCurrentTenure: true,
    edition: '21.0',
    tenureBadge: 'MANZAR 21.0',
    dateLabel: '12 January 2027',
    scheduleDetail: '12 January 2027 · Performance times TBA',
    feeLabel: '₹150',
    prizeLabel: '₹10,000',
    participationLabel: 'Solo & Group (Min 6 Members)',
    isFeeTba: false,
    isPrizeTba: false,
    isScheduleTba: true,
    eligibility:
      'Solo battle: individual performances. Group battle: team performances with a minimum of 6 members. Participants must submit an image of a valid college ID card.',
    rules:
      'Showcase Round followed by Progressive Elimination Battles and Finale Battle. Solo Showcase: up to 5 mins; Solo Battle: 60–90s. Group Showcase: up to 8 mins; Group Battle: 2–3 mins. Music for showcase submitted in advance with USB/phone backup. Costumes and props must be safe.',
    coordinators: [
      {
        name: 'Jassik Bamra',
        role: 'Event Head',
        phone: '+917208701975',
        displayPhone: '72087 01975',
      },
      {
        name: 'Aditi Mishra',
        role: 'Event Head',
        phone: '+919137114288',
        displayPhone: '91371 14288',
      },
    ],
    rulebook: {
      subtitle: 'Categories: Solo and Group',
      overviewParagraphs: [
        'Streetdance celebrates street culture through gravity-defying moves, fierce battles, and individual style.',
        'The competition consists of a showcase round followed by progressive elimination battles.',
      ],
      eligibilityAndTeam: [
        'Solo battle: Individual performances.',
        'Group battle: Team performances with a minimum of 6 members.',
        'Participants must submit an image of a valid college ID card.',
      ],
      tracks: [
        {
          name: 'Solo Dance Battle',
          teamSize: 'Individual',
          rounds: [
            {
              title: 'Showcase Round (Initial Round)',
              badge: 'Initial Round',
              duration: 'Up to 5 minutes per dancer',
              guidelines: [
                'Performance duration: Up to 5 minutes per dancer.',
                'Each participant must showcase their choreography, energy, and style.',
              ],
              judgingCriteria: ['Choreography', 'Musicality', 'Creativity', 'Stage presence'],
            },
            {
              title: 'Elimination Battles (Progressive Elimination)',
              badge: '1v1 Battles',
              duration: '60–90 seconds per dancer',
              format: 'One-on-one dance battles',
              guidelines: [
                'Format: One-on-one dance battles.',
                'Dancers face off, and one dancer is eliminated after each battle.',
                'Duration: 60–90 seconds per dancer.',
              ],
              judgingCriteria: [
                'Execution of moves',
                'Style and groove',
                "Battle strategy and responses to the opponent's moves",
                'Crowd engagement',
              ],
            },
            {
              title: 'Finale Battle',
              badge: 'Championship',
              format: 'Open format head-to-head',
              guidelines: [
                'The final two dancers compete head-to-head for the title.',
                'The finale is open format, encouraging participants to showcase their most innovative moves.',
              ],
            },
          ],
        },
        {
          name: 'Group Dance Battle',
          teamSize: 'Minimum 6 members',
          rounds: [
            {
              title: 'Showcase Round (Initial Round)',
              badge: 'Initial Round',
              duration: 'Up to 8 minutes per group',
              guidelines: [
                'Performance duration: Up to 8 minutes per group.',
                'Groups present a routine highlighting creativity, synchronisation, and energy.',
              ],
              judgingCriteria: [
                'Choreography',
                'Synchronisation',
                'Staging and transitions',
                'Overall impact',
              ],
            },
            {
              title: 'Elimination Battles (Progressive Elimination)',
              badge: 'Crew Battles',
              duration: '2–3 minutes per group',
              guidelines: [
                'Groups battle head-to-head, taking turns to counter and respond to the opposing group.',
                'One group is eliminated after each battle.',
                'Duration: 2–3 minutes per group.',
              ],
              judgingCriteria: [
                'Creativity and innovation',
                'Synchronisation and coordination',
                'Battle responses',
                'Stage presence',
              ],
            },
            {
              title: 'Finale Battle',
              badge: 'Championship',
              guidelines: [
                'The final two groups face off in the ultimate battle.',
                'Groups are encouraged to bring their best choreography, tricks, and innovation.',
              ],
            },
          ],
        },
      ],
      ruleSections: [
        {
          title: 'Music Guidelines',
          items: [
            'Music for the showcase round must be submitted in advance.',
            'Participants should carry backup music on a USB drive or phone.',
          ],
        },
        {
          title: 'Props & Costumes',
          items: [
            'Props are allowed, but participants are entirely responsible for them.',
            'Costumes and props must be safe and must not damage the venue or harm other participants.',
          ],
        },
        {
          title: 'Judging Panel',
          items: [
            'Performances will be judged by a panel of professional dancers and choreographers.',
            "The judges' decisions are final and binding.",
          ],
        },
      ],
      pendingConfirmationNotes: [
        'Confirm any additional eligibility or ID submission instructions if applicable.',
      ],
    },
  },
  {
    id: 'evt-belladonna-21',
    title: 'Belladonna',
    slug: 'belladonna-pageant',
    description:
      'Be Crowned by Confidence — Beauty • Personality • Individuality. Belladonna is a beauty pageant celebrating confidence, individuality, talent, and self-expression.',
    status: EventStatus.PUBLISHED,
    venue: 'To be announced (TBA)',
    dates: ['2027-01-10T00:00:00+05:30', '2027-01-10T23:59:00+05:30', '2027-01-07T18:29:00.000Z'],
    capacity: 60,
    registrationFee: 159,
    isTeamEvent: false,
    minTeamSize: 1,
    maxTeamSize: 1,
    coverImage:
      'https://images.unsplash.com/photo-1566737236500-c8ac43014a67?auto=format&fit=crop&w=1200&q=80',
    category: CAT_FASHION,
    isCurrentTenure: true,
    edition: '21.0',
    tenureBadge: 'MANZAR 21.0',
    dateLabel: '10 January 2027',
    scheduleDetail:
      'Round 1: Video Snapshot • Round 2: Talent & Q&A • Round 3: Grand Finale Ramp Walk',
    feeLabel: '₹159',
    prizeLabel: '₹11,000',
    participationLabel: 'Individual Pageant',
    isFeeTba: false,
    isPrizeTba: false,
    isScheduleTba: true,
    eligibility:
      'Open to individual participants across 3 rounds (Introductory Video, Talent Showcase & Q&A, Grand Finale Ramp Walk).',
    rules:
      'Round 1: 2–3 min introductory video in Hindi or English with front & side profile shots. Round 2: Talent showcase (6–7 mins, BGM submitted 1 week prior) + Personality Q&A (2–3 mins). Round 3: Grand Finale Ramp Walk in Evening Gown (Theme: Crowned by Confidence).',
    coordinators: [
      {
        name: 'Shambhavi Fatode',
        role: 'Event Head',
        phone: '+917387148665',
        displayPhone: '73871 48665',
      },
    ],
    rulebook: {
      tagline: 'Be Crowned by Confidence — Beauty • Personality • Individuality',
      overviewParagraphs: [
        'Belladonna is a beauty pageant celebrating confidence, individuality, talent, and self-expression. Participants are invited to showcase their personalities, talents, and what makes them unique.',
        'Belladonna is about embracing individuality, discovering confidence, and celebrating who you are—not only about winning a crown.',
      ],
      highlights: [
        { title: 'Empowerment', description: 'Build confidence and discover your potential.' },
        { title: 'Community', description: 'Connect with like-minded individuals.' },
        { title: 'Talent', description: 'Showcase your skills and creativity.' },
        { title: 'Recognition', description: 'Share your story and compete for prizes.' },
      ],
      rounds: [
        {
          title: 'Round 1 — Personal Snapshot (Introductory Round)',
          badge: 'Video Screening',
          duration: '2–3 minute introductory video',
          language: 'Hindi or English',
          guidelines: [
            'Introduce yourself, your passions, and your ambitions.',
            'Explain what makes you unique.',
            'Include front and side profile shots.',
            'Ensure the video has good sound quality and adequate lighting.',
          ],
          promptQuestion:
            'Which character (from Bollywood, Hollywood, books, cartoons, any fictional universe, or an influencer) best represents your personality, and why?',
        },
        {
          title: 'Round 2 — Talent Showcase & Q&A',
          badge: 'Stage & Q&A',
          subParts: [
            {
              title: 'Part A — Show Your Talent!',
              duration: '6–7 minutes (including introduction and performance)',
              description:
                'Participants may showcase any talent, including dancing, singing, poetry, shayari, acting, storytelling, or another skill that makes them stand out. Communication skills are also considered a talent; participants whose talents cannot be showcased on stage may be asked additional surprise questions.',
              guidelines: [
                'Time limit: 6–7 minutes, including introduction and performance.',
                'Background music must be submitted at least one week before the event.',
                'No changes to submitted audio tracks will be allowed.',
              ],
            },
            {
              title: 'Part B — Personality Q&A',
              duration: '2–3 minutes per participant',
              description:
                'Participants answer questions designed to reveal their opinions and personalities.',
              sampleQuestions: [
                'Which fashion decade is your favourite and best suits your vibe?',
                'If you could bring back one trend or make one trend last forever, which would it be and why?',
              ],
            },
          ],
        },
        {
          title: 'Round 3 — The Grand Finale (Ramp Walk)',
          badge: 'Grand Finale',
          theme: 'Crowned by Confidence',
          dressCode: 'Evening gown',
          summary: 'Shortlisted finalists will take part in the final showcase.',
          guidelines: [
            'Walk with confidence, grace, and personality.',
            'Express yourself through posture and stage presence.',
            'Own the runway and make every step count.',
          ],
        },
      ],
      judgingCriteriaList: {
        title: 'Judging Criteria',
        items: [
          'Confidence and stage presence',
          'Communication and clarity',
          'Intelligence and spontaneity',
          'Creativity and individuality',
          'Talent and self-expression',
          'Grace and authenticity',
        ],
        note: 'Judges will award marks, and their decision will be final.',
      },
      registrationDetails: ['Registration fee: ₹159'],
      prizesDetails: ['Prize pool worth: ₹11,000'],
      pendingConfirmationNotes: [
        'Prize pool and registration fee confirmed for MANZAR 21.0.',
      ],
      closingQuote: 'Choose to shine. Be crowned by confidence.',
    },
  },
  {
    id: 'evt-dance-competition-21',
    title: 'Dance Competition',
    slug: 'dance-competition',
    description:
      'Official MANZAR 21.0 Dance Competition featuring Solo Dance and Group Dance tracks with online single-take MP4 screening and live offline stage finals.',
    status: EventStatus.PUBLISHED,
    venue: 'To be announced (TBA)',
    dates: ['2027-01-11T00:00:00+05:30', '2027-01-11T23:59:00+05:30', '2027-01-07T18:29:00.000Z'],
    capacity: 100,
    registrationFee: 199,
    isTeamEvent: true,
    minTeamSize: 1,
    maxTeamSize: 20,
    coverImage:
      'https://images.unsplash.com/photo-1547153760-18fc86324498?auto=format&fit=crop&w=1200&q=80',
    category: CAT_DANCE,
    isCurrentTenure: true,
    edition: '21.0',
    tenureBadge: 'MANZAR 21.0',
    dateLabel: '11 January 2027',
    scheduleDetail: '11 January 2027 · Performance times TBA',
    feeLabel: '₹199 Solo / ₹499 Group',
    prizeLabel: '₹25,000 combined · Solo + Group',
    participationLabel: 'Solo (1) & Group (5–20 Members)',
    isFeeTba: false,
    isPrizeTba: false,
    isScheduleTba: true,
    eligibility:
      'Currently enrolled in an educational institution; valid college ID mandatory at registration and final round. Group team size: 5–20 members.',
    rules:
      'Round 1: Single-take MP4 video without cuts, edits, text overlays, or special effects (Solo: 2m 30s limit; Group: 3m limit). Final Round: MP3 audio submitted before final day (Solo: 2m 30s–5m; Group: 3m–7m). No college name mention during performance; props require prior approval; no obscenity/vulgarity/sensuality.',
    coordinators: [
      {
        name: 'Siddhi Agrawal',
        role: 'Event Head',
        phone: '+919422864927',
        displayPhone: '+91 94228 64927',
      },
      {
        name: 'Shubham Pagariya',
        role: 'Event Head',
        phone: '+919955291199',
        displayPhone: '+91 99552 91199',
      },
    ],
    rulebook: {
      subtitle: 'Official Rulebook · Solo Dance & Group Dance',
      overviewParagraphs: [
        'The Dance Competition has three sections: Solo Dance, Group Dance, and Prizes & Registration.',
        'Any dance style is accepted across both online screening and offline finale stages.',
      ],
      tracks: [
        {
          name: 'Solo Dance',
          teamSize: 'Individual',
          feeLabel: 'TBA',
          rounds: [
            {
              title: 'Round 1 — Online Screening',
              badge: 'Online Screening',
              duration: '2 minutes 30 seconds limit',
              format: 'MP4 single-take recording',
              guidelines: [
                'Participants must be currently enrolled in an educational institution.',
                'A valid college ID must be submitted during registration.',
                'Registration fee: TBA.',
                'Any dance style is accepted.',
                'Videos must be submitted in MP4 format.',
                'The submitted video must be a single-take recording.',
                'Cuts, edits, text overlays, and special effects are not allowed.',
                'Costumes will not be considered as a judging criterion in this round.',
                'Participants may incorporate one or more songs.',
                'Performance time limit: 2 minutes 30 seconds.',
              ],
            },
            {
              title: 'Final Round — Offline',
              badge: 'Offline Finale',
              duration: 'Minimum 2 minutes 30 seconds; maximum 5 minutes',
              format: 'MP3 audio submitted before final day',
              guidelines: [
                'Participants must carry valid college IDs during the final round.',
                'Audio files must be submitted in MP3 format before the final day.',
                'Participants may incorporate one or more songs.',
                'Performance duration: Minimum 2 minutes 30 seconds; maximum 5 minutes.',
                'Obscenity, vulgarity, or sensuality in any form will lead to immediate disqualification.',
                'Props require prior approval from event management.',
                'Participants must not mention their college name through any medium during the performance. Violation will lead to immediate disqualification.',
                "In case of conflict, the management's decision will be final.",
              ],
            },
          ],
          evaluationCriteria: [
            'Choreography',
            'Energy',
            'Expressions',
            'Costumes',
            'Creative potential',
            'Overall impact',
          ],
        },
        {
          name: 'Group Dance',
          teamSize: '5–20 members',
          feeLabel: 'TBA per group',
          rounds: [
            {
              title: 'Round 1 — Online Screening',
              badge: 'Online Screening',
              duration: '3 minutes limit',
              format: 'MP4 single-take recording',
              guidelines: [
                'All participants must be currently enrolled in an educational institution.',
                'Valid college IDs must be provided during registration.',
                'Registration fee: TBA per group.',
                'Videos must be submitted in MP4 format.',
                'The submitted video must be a single-take recording.',
                'Cuts, edits, text overlays, and special effects are not allowed.',
                'Participants may incorporate one or more songs.',
                'Team size: 5–20 members.',
                'Performance time limit: 3 minutes.',
              ],
            },
            {
              title: 'Final Round — Offline',
              badge: 'Offline Finale',
              duration: 'Minimum 3 minutes; maximum 7 minutes',
              format: 'MP3 audio submitted before final day',
              guidelines: [
                'All participants must carry valid college IDs throughout the final round.',
                'Audio files must be submitted in MP3 format before the final day.',
                'Teams may incorporate one or more songs.',
                'Performance duration: Minimum 3 minutes; maximum 7 minutes.',
                'Team size must remain between 5 and 20 members.',
                'Obscenity, vulgarity, or sensuality in any form will lead to immediate disqualification.',
                'Props require prior approval from event management.',
                'Teams must not mention their college name through any medium during the performance. Violation will lead to immediate disqualification.',
                "In case of conflict, the management's decision will be final.",
              ],
            },
          ],
          evaluationCriteria: [
            'Choreography',
            'Energy',
            'Expressions',
            'Costumes',
            'Creative potential',
            'Overall impact',
          ],
        },
      ],
      registrationDetails: [
        'Solo Dance registration fee: ₹199',
        'Group Dance registration fee: ₹499 per group',
      ],
      prizesDetails: [
        'Total prize pool (Solo + Group Dance): ₹25,000',
        'Selected participants will be awarded certificates.',
      ],
      pendingConfirmationNotes: [
        'Solo and group fees plus the total prize pool are confirmed for MANZAR 21.0.',
      ],
    },
  },
  {
    id: 'evt-mingle-matrix-21',
    title: 'Mingle Matrix',
    slug: 'mingle-matrix',
    description:
      'Mingle Matrix — Speed Networking & Squad Challenge. An interactive social game where participants complete a compatibility questionnaire, take part in 3-minute icebreaker rotations, and search the crowd for their compatible squad.',
    status: EventStatus.PUBLISHED,
    venue: 'To be announced (TBA)',
    dates: ['2027-01-12T00:00:00+05:30', '2027-01-12T23:59:00+05:30', '2027-01-07T18:29:00.000Z'],
    capacity: 200,
    registrationFee: 39,
    isTeamEvent: false,
    minTeamSize: 1,
    maxTeamSize: 1,
    coverImage:
      'https://images.unsplash.com/photo-1492684223066-81342ee5ff30?auto=format&fit=crop&w=1200&q=80',
    category: CAT_INTERACTIVE,
    isCurrentTenure: true,
    edition: '21.0',
    tenureBadge: 'MANZAR 21.0',
    dateLabel: '12 January 2027',
    scheduleDetail:
      'Round 1: Icebreaker (3-min rotations) • Round 2: Find Your Squad (Groups of 4–6)',
    feeLabel: '₹39 (ICT Mumbai students only)',
    prizeLabel: 'Rewards for Top 3 Squads',
    participationLabel: 'Individual Entry → Squads of 4–6',
    isFeeTba: false,
    isPrizeTba: false,
    isScheduleTba: true,
    eligibility:
      'Open only to ICT Mumbai students. Individual participation. Compatibility questionnaire distributed to FY and SY students a couple of days before the event.',
    rules:
      'Stay respectful, open, and inclusive. Follow 3-minute rotation time limits. Keep your Round 2 group symbol card to yourself until the hunt begins and do not swap cards. First three squads of 4, 5, or 6 to find one another and report to organisers win rewards.',
    coordinators: [
      {
        name: 'Soumya Naidu',
        role: 'Event Contact',
        phone: '+919145275599',
        displayPhone: '91452 75599',
      },
      {
        name: 'Jonna Omkar',
        role: 'Event Contact',
        phone: '+917989696256',
        displayPhone: '79896 96256',
      },
    ],
    rulebook: {
      subtitle: 'Speed Networking & Squad Challenge',
      eventType: 'Interactive social game',
      overviewParagraphs: [
        'Mingle Matrix is a social experience designed to help participants meet new people, make friends, and find compatible groups.',
        'Participants complete a personality questionnaire, take part in short timed conversations, and then search the crowd for their compatible group.',
      ],
      eligibilityAndTeam: [
        'Individual participation: Every participant fills out a questionnaire beforehand and then meets multiple people in short conversation sessions.',
      ],
      rounds: [
        {
          title: 'Pre-Event — The Compatibility Questionnaire',
          badge: 'Pre-Event',
          guidelines: [
            'A fun, rom-com-style questionnaire explores personality, tastes, and quirks.',
            'The questionnaire includes a registration QR code.',
            'It is distributed to FY and SY students a couple of days before the event, as printed copies if the budget allows.',
            'Responses are collected and used to form compatible groups for Round 2.',
          ],
        },
        {
          title: 'Round 1 — Icebreaker Round (Opening Session)',
          badge: 'Round 1',
          duration: '3 minutes per pair',
          guidelines: [
            'Participants sit in two rows facing each other, at tables or in pairs of chairs.',
            'Each seat has an icebreaker question card to start the conversation.',
            'Each pair gets 3 minutes to talk.',
            'After 3 minutes, one row rotates to meet someone new.',
            'The goal is to break the ice, discover shared interests, and meet as many people as possible.',
          ],
          judgingCriteria: [
            'Enthusiasm and communication',
            'Listening and engagement',
            'Creativity in responses',
            'Positive energy',
          ],
        },
        {
          title: 'Round 2 — Find Your Squad (Matrix Round)',
          badge: 'Round 2',
          summary:
            'The goal is to turn strangers into a squad and encourage conversation across the crowd.',
          guidelines: [
            'Based on questionnaire answers, participants are sorted into compatible groups of 4, 5, or 6.',
            'Each participant receives a card with a symbol.',
            'Members of the same group share a theme, such as fruits or Avengers.',
            'Participants search the crowd for their group members by matching cards.',
            'Group sizes are fixed in advance.',
            'The first three groups to find one another and report to the organisers win rewards.',
          ],
          judgingCriteria: [
            'Interpersonal skills',
            'Spontaneity and teamwork',
            'Adaptability to new interactions',
            'Confidence and presence',
          ],
        },
      ],
      ruleSections: [
        {
          title: 'Guidelines',
          items: [
            'Conduct: Stay respectful, open, and inclusive. The focus is on connection, friendship, and fun.',
            'Time management: Follow the time limits during interactions so rotations run smoothly.',
            'Cards: Keep your group card to yourself until the hunt begins. Do not swap cards.',
          ],
        },
      ],
      registrationDetails: ['Registration fee: ₹39 (ICT Mumbai students only).'],
      prizesDetails: [
        'The first three groups to find one another and report to the organisers in Round 2 win rewards.',
      ],
      closingQuote:
        "Step into Mingle Matrix, a fast-paced networking experience where every minute sparks a new connection, a new friend, or a squad you didn't know you had!",
    },
  },
  {
    id: 'evt-instrumentals-21',
    title: 'Instrumentals',
    slug: 'instrumentals',
    description:
      'Solo instrumental music showcase across any genre — featuring a landscape-mode online audition round and a live offline final round with optional single instrumental accompanist.',
    status: EventStatus.PUBLISHED,
    venue: 'To be announced (TBA)',
    dates: ['2027-01-12T00:00:00+05:30', '2027-01-12T23:59:00+05:30', '2027-01-07T18:29:00.000Z'],
    capacity: 60,
    registrationFee: 69,
    isTeamEvent: false,
    minTeamSize: 1,
    maxTeamSize: 1,
    coverImage:
      'https://images.unsplash.com/photo-1511192336575-5a79af67a629?auto=format&fit=crop&w=1200&q=80',
    category: CAT_MUSIC,
    isCurrentTenure: true,
    edition: '21.0',
    tenureBadge: 'MANZAR 21.0',
    dateLabel: '12 January 2027',
    scheduleDetail: '12 January 2027 · Performance times TBA',
    feeLabel: '₹69',
    prizeLabel: '₹8,000',
    participationLabel: 'Solo (+1 Instrumental Accompanist in Finals)',
    isFeeTba: false,
    isPrizeTba: false,
    isScheduleTba: true,
    eligibility:
      'Solo instrumental performance (no genre restriction). One instrumental accompanist is allowed in the final round only; vocal accompaniment is not allowed.',
    rules:
      'Audition: Landscape-mode solo video up to 3 mins, unedited audio/video, no backing tracks/karaoke except tanpura. Final Round: Bring own instruments (contact event heads for drum set/heavy gear), 2 mins setup + 5 mins performance, theme note due 3 days before event, backing tracks allowed in finals, vocal accompaniment prohibited.',
    coordinators: [],
    rulebook: {
      overviewParagraphs: [
        'Instrumentals is a solo instrumental music competition spanning all genres, structured into an online audition round and an offline final round.',
      ],
      eligibilityAndTeam: [
        'The audition performance must be solo (no genre restriction).',
        'In the final round, one instrumental accompanist is allowed; vocal accompaniment is not allowed.',
      ],
      rounds: [
        {
          title: 'Audition Round',
          badge: 'Round 1 · Audition',
          duration: 'Maximum 3 minutes',
          format: 'Landscape mode video (unedited)',
          guidelines: [
            'Submit a video of your performance in landscape mode.',
            'The performance must be solo.',
            'Maximum video duration: 3 minutes.',
            'There is no restriction on genre.',
            'The video must clearly show you playing the instrument, and the audio must be clear.',
            'No backing tracks, karaoke, or accompaniment are allowed, except for tanpura.',
            'The video must not contain any form of video or audio editing.',
            'Selections will be made by the judges.',
          ],
        },
        {
          title: 'Final Round',
          badge: 'Round 2 · Offline Finale',
          duration: '2 minutes setup & sound check + 5 minutes performance',
          guidelines: [
            'Participants selected in the audition round are eligible for the offline final round.',
            'Participants must bring their own instruments.',
            'For heavy or difficult-to-transport instruments, such as a drum set, contact the event heads before submitting the entry.',
            '2 minutes will be provided for setup and sound check, followed by 5 minutes for the performance.',
            'A brief note describing the theme of the song, if any, must be submitted to the event heads 3 days before the event.',
            "The participant's team is responsible for removing its sets, properties, and equipment immediately after the performance.",
            'Backing tracks, karaoke, and accompaniment may be used only in the final round.',
            'One instrumental accompanist is allowed during the final performance.',
            'Vocal accompaniment is not allowed.',
            "MANZAR ICT takes no responsibility for the safety of participants' equipment.",
            'Violation of the rules will lead to disqualification.',
            "In case of conflict, the management's decision will be final.",
          ],
        },
      ],
      isContactsTba: true,
      coordinatorsTbaLabel: 'Event Heads contact details: To be announced (TBA)',
      pendingConfirmationNotes: ['Event-head contact details are to be announced (TBA).'],
    },
  },
  {
    id: 'evt-cine-maa-21',
    title: 'Cine-Maa',
    slug: 'cine-maa',
    description:
      'Cine-Maa — Movie Making Competition (The Cinema Engine). A two-round filmmaking contest for individuals and teams across colleges, culminating in a live industry-judged screening at KV Auditorium for a ₹10,000 prize pool.',
    status: EventStatus.PUBLISHED,
    venue: 'KV Auditorium, ICT Mumbai campus',
    dates: ['2027-01-10T00:00:00+05:30', '2027-01-10T23:59:00+05:30', '2027-01-06T18:29:00.000Z'],
    capacity: 80,
    registrationFee: 100,
    isTeamEvent: true,
    minTeamSize: 1,
    maxTeamSize: 10,
    coverImage:
      'https://images.unsplash.com/photo-1485846234645-a62644f84728?auto=format&fit=crop&w=1200&q=80',
    category: CAT_FILM,
    isCurrentTenure: true,
    edition: '21.0',
    tenureBadge: 'MANZAR 21.0',
    dateLabel: '10 January 2027',
    scheduleDetail: '10 January 2027 · Performance times TBA',
    feeLabel: '₹100',
    prizeLabel: '₹10,000',
    participationLabel: 'Individual or Team (2–3 Present at Finale)',
    isFeeTba: false,
    isPrizeTba: false,
    isScheduleTba: false,
    eligibility:
      'Open to individuals and teams currently enrolled in colleges or educational institutions. Valid institutional ID cards required during online registration and live screening.',
    rules:
      'Round 1 (31 Dec – 6 Jan, 11:59 PM; Results: 8 Jan): 3–5 min MP4 film made within last 6 months; AI-generated films strictly prohibited. Round 2 Finale (10 Jan, 10:00 AM–12:30 PM at KV Auditorium): New 5–7 min film (max 10 min extension) strictly on one of 4 compulsory themes; 2–3 team members in person + theme talk.',
    coordinators: [
      {
        name: 'Samyak Lokhande',
        role: 'Event Head',
        phone: '+918980523776',
        displayPhone: '89805 23776',
      },
      {
        name: 'Subodh Agrawal',
        role: 'Event Head',
        phone: '+918830338006',
        displayPhone: '88303 38006',
      },
    ],
    rulebook: {
      tagline: 'The Cinema Engine',
      subtitle: 'Movie Making Competition',
      overviewParagraphs: [
        'Cine-Maa is a platform for individuals and teams to showcase their filmmaking abilities through creative and expressive storytelling.',
        'Whether participants are interested in acting, theatre, editing, cinematography, or storytelling, the event welcomes anyone with a passion for filmmaking.',
      ],
      eligibilityAndTeam: [
        'The event is open to individuals and teams currently enrolled in colleges or educational institutions.',
        'Participants from all colleges and universities are welcome.',
        'Valid institutional ID cards must be provided during online registration and presented during the live screening event.',
        'Each registration permits one individual entry or one team entry.',
        'For the Round 2 Finale, shortlisted individuals and 2–3 members of each team must be present in person at the ICT Mumbai campus.',
      ],
      rounds: [
        {
          title: 'Round 1 — The Openhouse (Online Submission)',
          badge: 'Round 1 · Online',
          duration: '3–5 minutes',
          format: 'MP4 (made within the last 6 months)',
          summary: 'Individuals and teams must submit a film showcasing their filmmaking skills.',
          timings: [
            {
              label: 'Submissions Open',
              value: '31 December (when MANZAR 21.0 registrations go live)',
            },
            { label: 'Submission Deadline', value: '6 January, 11:59 PM' },
            { label: 'Round 1 Results', value: '8 January (shortlisted entries notified)' },
          ],
          guidelines: [
            'Submission duration: 3–5 minutes.',
            'The film must have been made within the last 6 months.',
            'Format: MP4.',
            'AI-generated films and videos are strictly prohibited.',
            'Submissions must remain accessible until Round 1 is completed.',
          ],
        },
        {
          title: 'Round 2 — The Finale (Live Screening)',
          badge: 'Round 2 · Live Screening',
          duration: '5–7 minutes (extension up to maximum 10 minutes allowed)',
          summary:
            'Participants shortlisted through Round 1 will create and showcase a new film at MANZAR 21.0.',
          timings: [
            { label: 'Finale Date', value: '10 January' },
            { label: 'Time', value: '10:00 AM – 12:30 PM' },
            { label: 'Venue', value: 'KV Auditorium, ICT Mumbai campus' },
          ],
          guidelines: [
            'Shortlisted individuals and teams must be present at the venue on the finale day.',
            'The film must be 5–7 minutes long. An extension up to a maximum of 10 minutes is allowed.',
            'Shortlisted participants must submit a new film made during the specified time period.',
            'Shortlisted individuals and 2–3 members of each team must be present in person at the ICT Mumbai campus.',
            'Participants must deliver a short talk about the theme of their film.',
            'Films will be judged by an industry judge along with the audience.',
          ],
          contradictionNote:
            'Confirmation notice: Source instructions specify 2–3 minutes for the finalist film-theme talk in the round guidelines and 1–2 minutes in the date-and-timing details. Confirm the final talk duration with the event organisers.',
        },
      ],
      compulsoryThemes: {
        intro:
          'Shortlisted participants must make their Round 2 film based on one of the following compulsory themes. The title and story are up to the participants, but adherence to the selected theme is compulsory because judging will be based on these themes.',
        themes: [
          {
            title: 'Theme 1 — "Before It Goes Off"',
            description:
              'Move through shifting spots with unreliable reception or changing noise—from a busy street to a quiet stairwell to a platform. Someone tries to finish a real conversation or honest thought before losing connection or time.',
          },
          {
            title: 'Theme 2 — "A Trip That Got Side-Tracked"',
            description:
              'What begins as a quick errand across two or three stops keeps getting delayed by small inconveniences and unexpected exchanges, exposing how people handle frustration and pride along the way.',
          },
          {
            title: 'Theme 3 — "Walking the Long Way Back"',
            description:
              'Instead of taking the direct route home or back to campus, someone takes a long, winding path through different streets, corners, and stops to clear their head after a difficult conversation or setback.',
          },
          {
            title: 'Theme 4 — "Lost Signal at 11:42 PM"',
            description:
              'A routine walk home or late-night commute takes an unsettling turn when a phone notification, a dropped item, or a recurring detail suggests someone else is tracking the same path.',
          },
        ],
      },
      judgingCriteriaList: {
        title: 'Judging Criteria',
        items: ['Theme', 'Filmmaking quality', 'Editing', 'Storytelling'],
        note: 'Finale films will be judged by an industry judge along with the audience.',
      },
      registrationDetails: ['Registration fee: ₹100'],
      prizesDetails: ['Prize pool: ₹10,000'],
      pendingConfirmationNotes: [
        'Confirm whether the finalist film-theme talk duration is 1–2 minutes or 2–3 minutes with the organisers.',
      ],
      closingQuote:
        'Cine-Maa is a platform for ambitious, energetic, and passionate filmmaking enthusiasts to showcase their storytelling skills.',
    },
  },
  {
    id: 'evt-e-clash-21',
    title: 'E-Clash',
    slug: 'e-clash',
    description: 'E-Clash registration will start soon. Prize pool worth ₹15,000 across 3–4 games; registration fee and game details will be announced.',
    status: EventStatus.PUBLISHED,
    venue: 'To be announced (TBA)',
    dates: ['2027-01-09T00:00:00+05:30', '2027-01-09T23:59:00+05:30', '2027-01-07T18:29:00.000Z'],
    capacity: 100,
    registrationFee: 0,
    isTeamEvent: false,
    minTeamSize: 1,
    maxTeamSize: 1,
    coverImage:
      'https://images.unsplash.com/photo-1542751371-adc38448a05e?auto=format&fit=crop&w=1200&q=80',
    category: null,
    isCurrentTenure: true,
    edition: '21.0',
    tenureBadge: 'MANZAR 21.0',
    dateLabel: '9 January 2027',
    scheduleDetail: '9 January 2027 · Performance times TBA',
    feeLabel: 'Registration starts soon',
    prizeLabel: '₹15,000 (3–4 games)',
    participationLabel: 'TBA',
    isFeeTba: true,
    isPrizeTba: false,
    isScheduleTba: true,
    eligibility: 'To be announced (TBA).',
    rules: 'Details available soon. Rules, format, and rounds are to be announced.',
    coordinators: [],
    rulebook: {
      subtitle: 'Details available soon',
      overviewParagraphs: [
        'Details available soon.',
        'Further information, including the event description, eligibility, format, rounds, rules, registration details, prizes, and event contacts, is to be announced.',
      ],
      registrationDetails: ['E‑Clash registration will start soon. Registration fee: TBA.'],
      prizesDetails: ['Prize pool worth ₹15,000 across 3–4 games.'],
      isCompleteTba: true,
      isContactsTba: true,
      coordinatorsTbaLabel: 'Event contacts: To be announced (TBA)',
      pendingConfirmationNotes: ['E‑Clash registration will start soon; fee and game formats will be announced.'],
    },
  },
];
