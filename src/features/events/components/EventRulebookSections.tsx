'use client';

import {
  AlertTriangle,
  Award,
  CheckCircle2,
  Clock,
  Info,
  Mail,
  MessageSquareQuote,
  Phone,
  ShieldCheck,
  Sparkles,
  Ticket,
  Trophy,
  Users,
} from 'lucide-react';
import type {
  EventCoordinatorContact,
  EventRound,
  EventStructuredRulebook,
} from '@/features/events/types';
import { getEventTheme } from '@/features/events/constants';
import { SectionEntrance } from '@/components/animations/AaaMotionPrimitives';

function TbaBadge({ text = 'TBA', accent = '#A06932' }: { text?: string; accent?: string }) {
  return (
    <span
      className="inline-flex items-center px-2.5 py-0.5 rounded-full text-[11px] font-mono font-semibold uppercase tracking-wider bg-white/5 border border-white/10"
      style={{ color: accent }}
    >
      {text}
    </span>
  );
}

function RoundCard({ round, accent = '#A06932' }: { round: EventRound; accent?: string }) {
  return (
    <article className="rounded-2xl bg-zinc-950/70 border border-zinc-800/80 hover:border-zinc-700/80 p-5 md:p-6 space-y-4 transition-all duration-300">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <h3 className="text-lg font-bold font-heading text-white">{round.title}</h3>
        {round.badge && (
          <span
            className="px-2.5 py-1 rounded-full text-[11px] font-mono font-semibold uppercase tracking-wider bg-white/5 border border-white/10"
            style={{ color: accent }}
          >
            {round.badge}
          </span>
        )}
      </div>

      {round.summary && (
        <p className="text-sm text-zinc-300 leading-relaxed font-body">{round.summary}</p>
      )}

      {(round.duration || round.format || round.language || round.theme || round.dressCode) && (
        <div className="flex flex-wrap gap-2 text-xs font-mono">
          {round.duration && (
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-lg bg-(--bg-canvas) border border-(--border-subtle) text-(--ink-secondary)">
              <Clock className="w-3.5 h-3.5 text-(--accent-brand) shrink-0" aria-hidden="true" />
              <span>{round.duration}</span>
            </span>
          )}
          {round.format && (
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-lg bg-(--bg-canvas) border border-(--border-subtle) text-(--ink-secondary)">
              <span>Format: {round.format}</span>
            </span>
          )}
          {round.language && (
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-lg bg-(--bg-canvas) border border-(--border-subtle) text-(--ink-secondary)">
              <span>Language: {round.language}</span>
            </span>
          )}
          {round.theme && (
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-lg bg-[#A06932]/15 border border-[#A06932]/35 text-(--accent-brand)">
              <span>Theme: {round.theme}</span>
            </span>
          )}
          {round.dressCode && (
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-lg bg-(--bg-elevated) border border-(--border-strong) text-(--ink-primary)">
              <span>Dress code: {round.dressCode}</span>
            </span>
          )}
        </div>
      )}

      {round.timings && round.timings.length > 0 && (
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5 pt-1">
          {round.timings.map((t) => (
            <div
              key={t.label}
              className="rounded-xl bg-(--bg-canvas) border border-(--border-subtle) p-3 space-y-0.5"
            >
              <span className="block text-[10px] font-mono uppercase tracking-wider text-(--ink-muted)">
                {t.label}
              </span>
              <span className="block text-xs font-semibold text-(--ink-primary)">{t.value}</span>
            </div>
          ))}
        </div>
      )}

      {round.guidelines && round.guidelines.length > 0 && (
        <ul className="space-y-2 text-sm text-(--ink-secondary)">
          {round.guidelines.map((item, idx) => (
            <li key={idx} className="flex items-start gap-2.5 leading-relaxed">
              <CheckCircle2
                className="w-4 h-4 text-(--accent-brand) shrink-0 mt-0.5"
                aria-hidden="true"
              />
              <span>{item}</span>
            </li>
          ))}
        </ul>
      )}

      {round.promptQuestion && (
        <blockquote className="rounded-xl bg-[#A06932]/12 border border-[#A06932]/35 p-4 text-sm text-(--ink-primary) leading-relaxed">
          <span className="block text-[11px] font-mono uppercase tracking-wider text-(--accent-brand) mb-1">
            Required Video Question
          </span>
          <span className="italic">&ldquo;{round.promptQuestion}&rdquo;</span>
        </blockquote>
      )}

      {round.subParts && round.subParts.length > 0 && (
        <div className="space-y-4 pt-1">
          {round.subParts.map((part) => (
            <div
              key={part.title}
              className="rounded-xl bg-(--bg-canvas) border border-(--border-subtle) p-4 space-y-2.5"
            >
              <div className="flex flex-wrap items-center justify-between gap-2">
                <h4 className="text-sm font-bold text-(--ink-primary)">{part.title}</h4>
                {part.duration && (
                  <span className="text-[11px] font-mono text-(--accent-brand) bg-[#A06932]/10 border border-[#A06932]/30 px-2.5 py-0.5 rounded-md">
                    {part.duration}
                  </span>
                )}
              </div>
              {part.description && (
                <p className="text-xs sm:text-sm text-(--ink-secondary) leading-relaxed">
                  {part.description}
                </p>
              )}
              {part.guidelines && part.guidelines.length > 0 && (
                <ul className="space-y-1.5 text-xs sm:text-sm text-(--ink-secondary)">
                  {part.guidelines.map((g, idx) => (
                    <li key={idx} className="flex items-start gap-2 leading-relaxed">
                      <span className="w-1.5 h-1.5 rounded-full bg-(--accent-brand) mt-1.5 shrink-0" />
                      <span>{g}</span>
                    </li>
                  ))}
                </ul>
              )}
              {part.sampleQuestions && part.sampleQuestions.length > 0 && (
                <div className="pt-1 space-y-1.5">
                  <span className="block text-[11px] font-mono uppercase tracking-wider text-(--ink-muted)">
                    Sample Questions
                  </span>
                  <ol className="list-decimal list-inside space-y-1 text-xs sm:text-sm text-(--ink-secondary)">
                    {part.sampleQuestions.map((q, idx) => (
                      <li key={idx} className="leading-relaxed">
                        {q}
                      </li>
                    ))}
                  </ol>
                </div>
              )}
            </div>
          ))}
        </div>
      )}

      {round.judgingCriteria && round.judgingCriteria.length > 0 && (
        <div className="pt-2 border-t border-(--border-subtle) space-y-2">
          <span className="block text-[11px] font-mono uppercase tracking-wider text-(--ink-muted)">
            Round Criteria
          </span>
          <div className="flex flex-wrap gap-2">
            {round.judgingCriteria.map((criterion) => (
              <span
                key={criterion}
                className="px-2.5 py-1 rounded-lg text-xs bg-(--bg-canvas) border border-(--border-subtle) text-(--ink-secondary)"
              >
                {criterion}
              </span>
            ))}
          </div>
        </div>
      )}

      {round.contradictionNote && (
        <div
          role="note"
          className="rounded-xl bg-[#A06932]/12 border border-[#A06932]/40 p-4 flex items-start gap-3 text-xs sm:text-sm text-(--ink-primary) leading-relaxed"
        >
          <AlertTriangle
            className="w-4 h-4 text-(--accent-brand) shrink-0 mt-0.5"
            aria-hidden="true"
          />
          <span>{round.contradictionNote}</span>
        </div>
      )}
    </article>
  );
}

interface RulebookSectionsProps {
  slug?: string;
  rulebook: EventStructuredRulebook;
  coordinators?: EventCoordinatorContact[] | null;
  feeLabel?: string;
  prizeLabel?: string;
  isFeeTba?: boolean;
  isPrizeTba?: boolean;
}

export function EventRulebookSections({
  slug,
  rulebook,
  coordinators,
  feeLabel,
  prizeLabel,
  isFeeTba,
  isPrizeTba,
}: RulebookSectionsProps) {
  const eventTheme = getEventTheme(slug);
  const themeGradient = eventTheme.gradient;
  const themeAccent = eventTheme.accent;

  return (
    <div className="space-y-12 sm:space-y-16">
      {/* 1. Event Overview */}
      <SectionEntrance variant="glitch-lock">
        <section className="space-y-5">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <h2 className={`text-2xl sm:text-3xl md:text-4xl font-black tracking-tight font-heading bg-linear-to-r ${themeGradient} bg-clip-text text-transparent inline-block drop-shadow-[0_2px_12px_rgba(0,0,0,0.8)]`}>
            About the Event
          </h2>
        </div>

        {rulebook.tagline && (
          <p
            className="text-base sm:text-lg font-medium font-heading"
            style={{ color: themeAccent }}
          >
            {rulebook.tagline}
          </p>
        )}

        <div className="space-y-3.5 text-zinc-300 font-body leading-relaxed text-sm md:text-base max-w-3xl">
          {rulebook.overviewParagraphs.map((para, idx) => (
            <p key={idx}>{para}</p>
          ))}
        </div>

        {rulebook.isCompleteTba && (
          <div
            className="border-l-2 pl-4 py-1 flex items-start gap-3 text-sm text-zinc-300"
            style={{ borderColor: themeAccent }}
          >
            <Info className="w-4 h-4 shrink-0 mt-0.5" style={{ color: themeAccent }} aria-hidden="true" />
            <div>
              <p className="font-semibold" style={{ color: themeAccent }}>Details available soon (TBA)</p>
              <p className="text-xs sm:text-sm text-zinc-400 mt-1">
                Eligibility, format, rounds, rules, registration fee, prizes, and event contacts will be published here as soon as confirmed by the organisers.
              </p>
            </div>
          </div>
        )}

        {rulebook.highlights && rulebook.highlights.length > 0 && (
          <div className="pt-2 space-y-3">
            <h3 className="text-xs font-mono uppercase tracking-[0.18em] text-zinc-400">
              Why Participate
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              {rulebook.highlights.map((item) => (
                <div
                  key={item.title}
                  className="space-y-1"
                >
                  <p className="text-sm font-semibold text-white">{item.title}</p>
                  <p className="text-xs text-zinc-400 leading-relaxed">{item.description}</p>
                </div>
              ))}
            </div>
          </div>
        )}
        </section>
      </SectionEntrance>

      {/* 2. Performance Categories (Open Mic) */}
      {rulebook.performanceCategories && (
        <SectionEntrance variant="shutter">
          <section className="space-y-4">
          <h2 className="text-2xl sm:text-3xl font-black tracking-tight font-heading flex items-center gap-3">
            <Sparkles className="w-5 h-5 shrink-0" style={{ color: themeAccent }} aria-hidden="true" />
            <span className={`bg-linear-to-r ${themeGradient} bg-clip-text text-transparent drop-shadow-[0_2px_12px_rgba(0,0,0,0.8)]`}>
              Performance Categories
            </span>
          </h2>
          <ul className="grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-2.5 text-sm text-zinc-300">
            {rulebook.performanceCategories.items.map((cat) => (
              <li
                key={cat}
                className="flex items-center gap-2.5 py-1.5"
              >
                <span className="w-1.5 h-1.5 rounded-full shrink-0" style={{ backgroundColor: themeAccent }} />
                <span>{cat}</span>
              </li>
            ))}
          </ul>
          {rulebook.performanceCategories.note && (
            <p
              className="text-xs sm:text-sm text-zinc-300 border-l-2 pl-4 py-1 leading-relaxed"
              style={{ borderColor: themeAccent }}
            >
              {rulebook.performanceCategories.note}
            </p>
          )}
          </section>
        </SectionEntrance>
      )}

      {/* 3. Eligibility & Team Composition */}
      {rulebook.eligibilityAndTeam && rulebook.eligibilityAndTeam.length > 0 && (
        <SectionEntrance variant="terminal-boot">
          <section className="space-y-4">
          <h2 className="text-2xl sm:text-3xl font-black tracking-tight font-heading flex items-center gap-3">
            <Users className="w-5 h-5 shrink-0" style={{ color: themeAccent }} aria-hidden="true" />
            <span className={`bg-linear-to-r ${themeGradient} bg-clip-text text-transparent drop-shadow-[0_2px_12px_rgba(0,0,0,0.8)]`}>
              Eligibility &amp; Participation Guidelines
            </span>
          </h2>
          <ul className="space-y-2.5 text-sm md:text-base text-zinc-300 max-w-3xl font-body">
            {rulebook.eligibilityAndTeam.map((item, idx) => (
              <li key={idx} className="flex items-start gap-2.5 leading-relaxed">
                <CheckCircle2
                  className="w-4 h-4 shrink-0 mt-1"
                  style={{ color: themeAccent }}
                  aria-hidden="true"
                />
                <span>{item}</span>
              </li>
            ))}
          </ul>
          </section>
        </SectionEntrance>
      )}

      {/* 4A. Single-Track Rounds */}
      {rulebook.rounds && rulebook.rounds.length > 0 && (
        <SectionEntrance variant="flip-roster">
          <section className="space-y-5">
          <h2 className={`text-2xl sm:text-3xl font-black tracking-tight font-heading bg-linear-to-r ${themeGradient} bg-clip-text text-transparent inline-block drop-shadow-[0_2px_12px_rgba(0,0,0,0.8)]`}>
            Competition Format &amp; Rounds
          </h2>
          <div className="space-y-4">
            {rulebook.rounds.map((round) => (
              <RoundCard key={round.title} round={round} accent={themeAccent} />
            ))}
          </div>
          </section>
        </SectionEntrance>
      )}

      {/* 4B. Multi-Track Formats (Solo & Group) */}
      {rulebook.tracks && rulebook.tracks.length > 0 && (
        <SectionEntrance variant="flip-roster">
          <section className="space-y-6">
          <h2 className={`text-2xl sm:text-3xl font-black tracking-tight font-heading bg-linear-to-r ${themeGradient} bg-clip-text text-transparent inline-block drop-shadow-[0_2px_12px_rgba(0,0,0,0.8)]`}>
            Competition Format &amp; Categories
          </h2>
          <div className="space-y-8">
            {rulebook.tracks.map((track) => (
              <div
                key={track.name}
                className="rounded-2xl bg-zinc-950/70 border border-zinc-800/80 p-5 md:p-6 space-y-4"
              >
                <div className="flex flex-wrap items-center justify-between gap-2 pb-3">
                  <h3 className="text-lg sm:text-xl font-bold font-heading" style={{ color: themeAccent }}>
                    {track.name}
                  </h3>
                  <div className="flex flex-wrap items-center gap-2 text-xs font-mono">
                    {track.teamSize && (
                      <span className="text-zinc-300">
                        {track.teamSize}
                      </span>
                    )}
                    {track.feeLabel && <TbaBadge text={`Fee: ${track.feeLabel}`} accent={themeAccent} />}
                  </div>
                </div>

                <div className="space-y-4">
                  {track.rounds.map((round) => (
                    <RoundCard key={`${track.name}-${round.title}`} round={round} accent={themeAccent} />
                  ))}
                </div>

                {track.evaluationCriteria && track.evaluationCriteria.length > 0 && (
                  <div className="pt-2 space-y-2">
                    <h4 className="text-xs font-mono uppercase tracking-wider text-zinc-400">
                      {track.name} Evaluation Criteria
                    </h4>
                    <div className="flex flex-wrap gap-2">
                      {track.evaluationCriteria.map((criterion) => (
                        <span
                          key={criterion}
                          className="px-3 py-1 rounded-full text-xs bg-zinc-900 border border-zinc-800 text-zinc-300"
                        >
                          {criterion}
                        </span>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            ))}
          </div>
          </section>
        </SectionEntrance>
      )}

      {/* 5. Compulsory Themes (Cine-Maa) */}
      {rulebook.compulsoryThemes && (
        <SectionEntrance variant="blast-door">
          <section className="space-y-4">
          <h2 className={`text-2xl sm:text-3xl font-black tracking-tight font-heading bg-linear-to-r ${themeGradient} bg-clip-text text-transparent inline-block drop-shadow-[0_2px_12px_rgba(0,0,0,0.8)]`}>
            Compulsory Final-Round Themes
          </h2>
          <p className="text-sm text-zinc-300 leading-relaxed max-w-3xl font-body">
            {rulebook.compulsoryThemes.intro}
          </p>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-2">
            {rulebook.compulsoryThemes.themes.map((theme) => (
              <div
                key={theme.title}
                className="space-y-1.5"
              >
                <h3 className="text-sm sm:text-base font-bold" style={{ color: themeAccent }}>
                  {theme.title}
                </h3>
                <p className="text-xs sm:text-sm text-zinc-300 leading-relaxed font-body">
                  {theme.description}
                </p>
              </div>
            ))}
          </div>
          </section>
        </SectionEntrance>
      )}

      {/* 6. Rules, Guidelines & Restrictions */}
      {rulebook.ruleSections && rulebook.ruleSections.length > 0 && (
        <SectionEntrance variant="terminal-boot">
          <section className="space-y-6">
          <h2 className="text-2xl sm:text-3xl font-black tracking-tight font-heading flex items-center gap-3">
            <ShieldCheck className="w-5 h-5 shrink-0" style={{ color: themeAccent }} aria-hidden="true" />
            <span className={`bg-linear-to-r ${themeGradient} bg-clip-text text-transparent drop-shadow-[0_2px_12px_rgba(0,0,0,0.8)]`}>
              Rules, Guidelines &amp; Restrictions
            </span>
          </h2>
          <div className="space-y-6">
            {rulebook.ruleSections.map((sec) => (
              <div
                key={sec.title}
                className="space-y-3"
              >
                <h3 className="text-base font-semibold text-white">{sec.title}</h3>
                <ul className="space-y-2 text-sm text-zinc-300 max-w-3xl font-body">
                  {sec.items.map((item, idx) => (
                    <li key={idx} className="flex items-start gap-2.5 leading-relaxed">
                      <span className="w-1.5 h-1.5 rounded-full mt-2 shrink-0" style={{ backgroundColor: themeAccent }} />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
                {sec.note && (
                  <p className="text-xs text-zinc-400 italic pt-1">{sec.note}</p>
                )}
              </div>
            ))}
          </div>
          </section>
        </SectionEntrance>
      )}

      {/* 7. Judging Criteria (Semantic Accessible Table or List) */}
      {(rulebook.judgingMarksTable || rulebook.judgingCriteriaList) && (
        <SectionEntrance variant="shutter">
          <section className="space-y-4">
          <h2 className="text-2xl sm:text-3xl font-black font-heading flex items-center gap-3">
            <Award className="w-5 h-5 shrink-0" style={{ color: themeAccent }} aria-hidden="true" />
            <span className={`bg-linear-to-r ${themeGradient} bg-clip-text text-transparent drop-shadow-[0_2px_12px_rgba(0,0,0,0.8)]`}>
              {rulebook.judgingCriteriaList?.title || 'Judging Criteria'}
            </span>
          </h2>

          {rulebook.judgingMarksTable && (
            <div className="space-y-3">
              <div
                tabIndex={0}
                role="region"
                aria-labelledby="judging-marks-caption"
                className="overflow-x-auto rounded-xl border border-zinc-800/80 focus:outline-none focus-visible:ring-2 focus-visible:ring-(--accent-brand)"
              >
                <table className="w-full text-left border-collapse text-sm">
                  <caption id="judging-marks-caption" className="sr-only">
                    {rulebook.judgingMarksTable.caption}
                  </caption>
                  <thead className="bg-zinc-900/80 text-xs font-mono uppercase tracking-wider text-zinc-400">
                    <tr>
                      <th scope="col" className="py-3 px-4 font-semibold">
                        Criterion
                      </th>
                      <th scope="col" className="py-3 px-4 font-semibold text-right">
                        Marks
                      </th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-zinc-800/60">
                    {rulebook.judgingMarksTable.rows.map((row) => (
                      <tr key={row.criterion} className="hover:bg-white/5">
                        <th scope="row" className="py-3 px-4 font-medium text-white">
                          {row.criterion}
                        </th>
                        <td className="py-3 px-4 text-right font-mono font-bold" style={{ color: themeAccent }}>
                          {row.marks}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                  <tfoot className="bg-zinc-900/80">
                    <tr>
                      <th scope="row" className="py-3 px-4 font-bold text-white">
                        Total
                      </th>
                      <td className="py-3 px-4 text-right font-mono font-black" style={{ color: themeAccent }}>
                        {rulebook.judgingMarksTable.totalMarks}
                      </td>
                    </tr>
                  </tfoot>
                </table>
              </div>
              {rulebook.judgingMarksTable.note && (
                <p className="text-xs text-zinc-400">{rulebook.judgingMarksTable.note}</p>
              )}
            </div>
          )}

          {rulebook.judgingCriteriaList && (
            <div className="space-y-3">
              <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 text-sm text-zinc-300">
                {rulebook.judgingCriteriaList.items.map((item, idx) => (
                  <li
                    key={idx}
                    className="flex items-start gap-2.5 rounded-xl bg-zinc-950/70 border border-zinc-800/80 p-3"
                  >
                    <CheckCircle2
                      className="w-4 h-4 shrink-0 mt-0.5"
                      style={{ color: themeAccent }}
                      aria-hidden="true"
                    />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
              {rulebook.judgingCriteriaList.note && (
                <p className="text-xs sm:text-sm text-zinc-400">{rulebook.judgingCriteriaList.note}</p>
              )}
            </div>
          )}
          </section>
        </SectionEntrance>
      )}

      {/* 8. Registration & Prizes */}
      {(rulebook.registrationDetails ||
        rulebook.prizesDetails ||
        rulebook.pendingConfirmationNotes) && (
        <SectionEntrance variant="reactor-surge">
          <section className="space-y-5">
          <h2 className={`text-2xl sm:text-3xl font-black tracking-tight font-heading bg-linear-to-r ${themeGradient} bg-clip-text text-transparent inline-block drop-shadow-[0_2px_12px_rgba(0,0,0,0.8)]`}>
            Registration &amp; Prizes
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {rulebook.registrationDetails && rulebook.registrationDetails.length > 0 && (
              <div className="space-y-3">
                <div className="flex items-center justify-between gap-2">
                  <h3 className="text-sm font-mono font-bold uppercase tracking-wider text-zinc-300 flex items-center gap-2">
                    <Ticket className="w-4 h-4" style={{ color: themeAccent }} aria-hidden="true" />
                    <span>Registration</span>
                  </h3>
                  {feeLabel && (isFeeTba ? <TbaBadge text={feeLabel} accent={themeAccent} /> : (
                    <span
                      className="px-2.5 py-0.5 rounded-full text-xs font-mono font-bold bg-white/5 border border-white/10"
                      style={{ color: themeAccent }}
                    >
                      {feeLabel}
                    </span>
                  ))}
                </div>
                <ul className="space-y-1.5 text-sm text-zinc-300 font-body">
                  {rulebook.registrationDetails.map((detail, idx) => (
                    <li key={idx} className="leading-relaxed">
                      • {detail}
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {rulebook.prizesDetails && rulebook.prizesDetails.length > 0 && (
              <div className="space-y-3">
                <div className="flex items-center justify-between gap-2">
                  <h3 className="text-sm font-mono font-bold uppercase tracking-wider text-zinc-300 flex items-center gap-2">
                    <Trophy className="w-4 h-4" style={{ color: themeAccent }} aria-hidden="true" />
                    <span>Prizes</span>
                  </h3>
                  {prizeLabel && (isPrizeTba ? <TbaBadge text={prizeLabel} accent={themeAccent} /> : (
                    <span className="px-2.5 py-0.5 rounded-full text-xs font-mono font-bold bg-white/10 text-white border border-white/20">
                      {prizeLabel}
                    </span>
                  ))}
                </div>
                <ul className="space-y-1.5 text-sm text-zinc-300 font-body">
                  {rulebook.prizesDetails.map((detail, idx) => (
                    <li key={idx} className="leading-relaxed">
                      • {detail}
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>

          {rulebook.pendingConfirmationNotes && rulebook.pendingConfirmationNotes.length > 0 && (
            <div
              className="rounded-xl p-4 space-y-1.5 bg-white/5 border border-white/10"
            >
              <p className="text-xs font-mono font-bold uppercase tracking-wider flex items-center gap-2" style={{ color: themeAccent }}>
                <Info className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span>Pending Confirmation / TBA</span>
              </p>
              <ul className="space-y-1 text-xs sm:text-sm text-zinc-300">
                {rulebook.pendingConfirmationNotes.map((note, idx) => (
                  <li key={idx}>• {note}</li>
                ))}
              </ul>
            </div>
          )}
          </section>
        </SectionEntrance>
      )}

      {/* Closing Quote */}
      {rulebook.closingQuote && (
        <SectionEntrance variant="glitch-lock">
          <div
            className="rounded-2xl bg-zinc-950/70 border border-zinc-800/80 p-5 flex items-center gap-3 text-sm sm:text-base italic"
            style={{ color: themeAccent }}
          >
            <MessageSquareQuote className="w-5 h-5 shrink-0" style={{ color: themeAccent }} aria-hidden="true" />
            <p>{rulebook.closingQuote}</p>
          </div>
        </SectionEntrance>
      )}

      {/* 9. Event Coordinators & Contacts */}
      <CoordinatorContactsSection
        slug={slug}
        coordinators={coordinators}
        isContactsTba={rulebook.isContactsTba}
        tbaLabel={rulebook.coordinatorsTbaLabel}
      />
    </div>
  );
}

export function CoordinatorContactsSection({
  coordinators,
  isContactsTba,
  tbaLabel,
  slug,
}: {
  coordinators?: EventCoordinatorContact[] | null;
  isContactsTba?: boolean;
  tbaLabel?: string;
  slug?: string;
}) {
  const hasCoordinators = Boolean(coordinators && coordinators.length > 0);
  if (!hasCoordinators && !isContactsTba) return null;

  const eventTheme = getEventTheme(slug);

  return (
    <SectionEntrance variant="terminal-boot">
      <section
        id="event-coordinators"
        className="space-y-4"
      >
      <div className="flex flex-wrap items-center justify-between gap-2">
        <h2 className="text-2xl sm:text-3xl font-black font-heading flex items-center gap-3">
          <Phone className="w-5 h-5 shrink-0" style={{ color: eventTheme.accent }} aria-hidden="true" />
          <span className={`bg-linear-to-r ${eventTheme.gradient} bg-clip-text text-transparent drop-shadow-[0_2px_12px_rgba(0,0,0,0.8)]`}>
            Event Heads &amp; Contact Details
          </span>
        </h2>
        {isContactsTba && <TbaBadge text="Contacts TBA" accent={eventTheme.accent} />}
      </div>

      {hasCoordinators ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 pt-2">
          {coordinators!.map((coord) => {
            const cleanTel = coord.phone ? coord.phone.replace(/\s+/g, '') : null;
            return (
              <div
                key={coord.name}
                className="pt-2 flex flex-col justify-between gap-3"
              >
                <div>
                  <p className="font-bold text-white text-base">{coord.name}</p>
                  {coord.role && (
                    <p className="text-xs font-mono uppercase tracking-wider text-zinc-400 mt-0.5">
                      {coord.role}
                    </p>
                  )}
                </div>

                <div className="flex flex-wrap items-center gap-2">
                  {cleanTel && (
                    <a
                      href={`tel:${cleanTel}`}
                      className="inline-flex items-center gap-2 min-h-11 px-3.5 py-2 rounded-xl bg-white/5 hover:bg-white/10 active:scale-95 border border-white/10 font-mono text-xs font-semibold transition-all duration-200"
                      style={{ color: eventTheme.accent }}
                    >
                      <Phone className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                      <span>{coord.displayPhone || coord.phone}</span>
                    </a>
                  )}
                  {coord.email && (
                    <a
                      href={`mailto:${coord.email}`}
                      className="inline-flex items-center gap-2 min-h-11 px-3.5 py-2 rounded-xl bg-zinc-950/70 hover:bg-zinc-900 active:scale-95 border border-zinc-800 hover:border-zinc-700 text-zinc-300 font-mono text-xs transition-all duration-200"
                    >
                      <Mail className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                      <span className="truncate max-w-50">{coord.email}</span>
                    </a>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      ) : (
        <div className="rounded-xl bg-zinc-950/70 border border-zinc-800/80 p-4 text-sm text-zinc-300">
          {tbaLabel || 'Event-head contact details: To be announced (TBA).'}
        </div>
      )}
      </section>
    </SectionEntrance>
  );
}
