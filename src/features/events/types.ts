import type { EventStatus } from '@prisma/client';

export interface EventCategoryMeta {
  name: string;
  slug: string;
  color: string;
}

export interface EventCoordinatorContact {
  name: string;
  role?: string | null;
  phone?: string | null;
  displayPhone?: string | null;
  email?: string | null;
}

export interface EventRound {
  title: string;
  badge?: string;
  summary?: string;
  duration?: string;
  format?: string;
  language?: string;
  theme?: string;
  dressCode?: string;
  timings?: Array<{ label: string; value: string }>;
  guidelines?: string[];
  subParts?: Array<{
    title: string;
    description?: string;
    guidelines?: string[];
    sampleQuestions?: string[];
    duration?: string;
  }>;
  judgingCriteria?: string[];
  promptQuestion?: string;
  contradictionNote?: string;
}

export interface EventTrack {
  name: string;
  teamSize?: string;
  feeLabel?: string;
  rounds: EventRound[];
  evaluationCriteria?: string[];
}

export interface EventJudgingCriterion {
  criterion: string;
  marks: number | string;
}

export interface EventThemeOption {
  title: string;
  description: string;
}

export interface EventRuleSection {
  title: string;
  items: string[];
  note?: string;
}

export interface EventStructuredRulebook {
  tagline?: string;
  subtitle?: string;
  eventType?: string;
  overviewParagraphs: string[];
  highlights?: Array<{ title: string; description: string }>;
  performanceCategories?: {
    items: string[];
    note?: string;
  };
  eligibilityAndTeam?: string[];
  tracks?: EventTrack[];
  rounds?: EventRound[];
  compulsoryThemes?: {
    intro: string;
    themes: EventThemeOption[];
  };
  ruleSections?: EventRuleSection[];
  judgingCriteriaList?: {
    title?: string;
    items: string[];
    note?: string;
  };
  judgingMarksTable?: {
    caption: string;
    totalMarks: number;
    rows: EventJudgingCriterion[];
    note?: string;
  };
  prizesDetails?: string[];
  registrationDetails?: string[];
  pendingConfirmationNotes?: string[];
  closingQuote?: string;
  isCompleteTba?: boolean;
  isContactsTba?: boolean;
  coordinatorsTbaLabel?: string;
}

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
  category: EventCategoryMeta | null;
  isCurrentTenure: boolean;
  edition: string;
  tenureBadge: string;
  rules: string;
  eligibility: string;
  registrationFee?: number;
  isTeamEvent?: boolean;
  minTeamSize?: number;
  maxTeamSize?: number;
  dateLabel?: string;
  scheduleDetail?: string;
  feeLabel?: string;
  prizeLabel?: string;
  participationLabel?: string;
  isFeeTba?: boolean;
  isPrizeTba?: boolean;
  isScheduleTba?: boolean;
  coordinators?: EventCoordinatorContact[];
  rulebook?: EventStructuredRulebook;
}
