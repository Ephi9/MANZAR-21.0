'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import type { RegistrationAccessPolicy } from '@/features/registration/policy-definition';
import styles from '@/features/admin/components/admin-workspace.module.css';
import controls from './controls.module.css';

const switches = {
  allowIctStudents: 'ICT students',
  allowOtherCollegeStudents: 'Other college students',
  allowIctAlumni: 'ICT alumni',
  requireCollegeIdForOtherCollege: 'Require college ID for other college students',
  requireAlumniVerificationForIctAlumni: 'Require ICT alumni verification',
} as const;

interface Props {
  policy: RegistrationAccessPolicy;
  competitions: string[];
  accounts: { id: string; name: string; instituteName: string | null; verificationStatus: string; collegeIdProofName: string | null; alumniProofName: string | null }[];
  entries: { id: string; user: { name: string }; event: { title: string } }[];
}

function proofUrl(id: string, kind: 'college' | 'alumni' | 'entry') {
  return '/api/admin/verifications/document?' + new URLSearchParams({ id, kind });
}

export function RegistrationControls({ policy, competitions, accounts, entries }: Props) {
  const [draft, setDraft] = useState(policy);
  const [busy, setBusy] = useState(false);
  const [message, setMessage] = useState('');
  const [filter, setFilter] = useState('All');
  const router = useRouter();
  const visibleAccounts = accounts.filter(account => filter === 'All' || filter === account.verificationStatus);

  async function save(url: string, method: string, payload: object, success: string) {
    setBusy(true);
    setMessage('');
    try {
      const res = await fetch(url, { method, headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(payload) });
      if (!res.ok) {
        const body = await res.json();
        setMessage(body.error || 'The change could not be saved.');
        return;
      }
      setMessage(success);
      router.refresh();
    } catch {
      setMessage('The change could not be saved. Try again.');
    } finally {
      setBusy(false);
    }
  }

  return <>
    <p role="status" className={message ? styles.notice : 'sr-only'}>{message}</p>
    <div className={controls.grid}>
      <form className={styles.activity} onSubmit={(event) => {
        event.preventDefault();
        const { allowIctStudents, allowOtherCollegeStudents, allowIctAlumni, requireCollegeIdForOtherCollege, requireAlumniVerificationForIctAlumni, competitionSlugs, externalRegistrationOverrideOpen } = draft;
        void save('/api/admin/policy', 'PUT', { allowIctStudents, allowOtherCollegeStudents, allowIctAlumni, requireCollegeIdForOtherCollege, requireAlumniVerificationForIctAlumni, competitionSlugs, externalRegistrationOverrideOpen }, 'Registration rules saved.');
      }}>
        <header><h2>Eligibility & checkout</h2></header>
        <div className={controls.body}>
          {Object.entries(switches).map(([key, label]) => {
            const field = key as keyof typeof switches;
            return <label className={controls.switch} key={field}>{label}<input type="checkbox" checked={draft[field]} onChange={(event) => setDraft({ ...draft, [field]: event.target.checked })} /></label>;
          })}
          <label className={controls.switch}>External registration
            <select value={String(draft.externalRegistrationOverrideOpen)} onChange={(event) => setDraft({ ...draft, externalRegistrationOverrideOpen: event.target.value === 'null' ? null : event.target.value === 'true' })}>
              <option value="null">Follow schedule</option><option value="true">Open</option><option value="false">Closed</option>
            </select>
          </label>
          <details><summary>Competition availability</summary>
            {competitions.map(slug => <label className={controls.switch} key={slug}>{slug.replaceAll('-', ' ')}
              <input type="checkbox" checked={draft.competitionSlugs.includes(slug)} onChange={(event) => setDraft({
                ...draft,
                competitionSlugs: event.target.checked ? [...draft.competitionSlugs, slug] : draft.competitionSlugs.filter(value => value !== slug),
              })} />
            </label>)}
          </details>
          <button type="submit" className={styles.newEvent} disabled={busy}>Save registration rules</button>
        </div>
      </form>
      <section className={styles.activity}>
        <header><h2>Account verification</h2><select aria-label="Verification status" value={filter} onChange={(event) => setFilter(event.target.value)}>
          <option value="All">All statuses</option><option value="PENDING_VERIFICATION">Pending</option><option value="VERIFIED">Verified</option><option value="REJECTED">Rejected</option>
        </select></header>
        <ul className={styles.activityList}>{visibleAccounts.map(account => <li key={account.id}>
          <form className={controls.review} onSubmit={(event) => {
            event.preventDefault();
            const data = new FormData(event.currentTarget, (event.nativeEvent as SubmitEvent).submitter);
            void save('/api/admin/verifications', 'PATCH', { userId: account.id, decision: data.get('decision'), notes: data.get('notes') }, 'Verification decision saved.');
          }}>
            <strong>{account.name}</strong><span>{account.instituteName} · {account.verificationStatus.toLowerCase().replaceAll('_', ' ')}</span>
            <div className={controls.actions}>
              {account.collegeIdProofName && <a className={styles.secondary} href={proofUrl(account.id, 'college')} target="_blank" rel="noreferrer">College ID</a>}
              {account.alumniProofName && <a className={styles.secondary} href={proofUrl(account.id, 'alumni')} target="_blank" rel="noreferrer">Alumni proof</a>}
            </div>
            <input aria-label={`Review note for ${account.name}`} placeholder="Review note" name="notes" maxLength={500} />
            <div className={controls.actions}>
              <button className={styles.newEvent} name="decision" value="VERIFIED" disabled={busy}>Verify</button>
              <button className={styles.secondary} name="decision" value="REJECTED" disabled={busy}>Reject</button>
            </div>
          </form>
        </li>)}</ul>
        {!visibleAccounts.length && <p className={styles.empty}>No matching account proofs.</p>}
      </section>
    </div>
    <section className={styles.activity}>
      <header><h2>Event & teammate IDs</h2></header>
      <ul className={styles.activityList}>{entries.map(entry => <li key={entry.id}>
        <div><strong>{entry.user.name}</strong><span>{entry.event.title}</span></div>
        <a href={proofUrl(entry.id, 'entry')} target="_blank" rel="noreferrer" className={styles.secondary}>Open ID proof</a>
      </li>)}</ul>
      {!entries.length && <p className={styles.empty}>No event ID proofs submitted yet.</p>}
    </section>
  </>;
}
