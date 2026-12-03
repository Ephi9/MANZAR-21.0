'use client';

import { useRef, useState, type ReactNode } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useGetIdentity, useLogout } from '@refinedev/core';
import {
  ArrowUpRight, CalendarDays, ChevronRight, ClipboardList, Clock, CreditCard, History,
  LayoutDashboard, LogOut, Menu, Palette, PanelsTopLeft, Plus, ScanLine, ShoppingBag, Users, X,
} from 'lucide-react';
import styles from './admin-workspace.module.css';

const navigation = [
  {
    label: 'Workspace',
    items: [
      { name: 'Overview', href: '/admin', icon: LayoutDashboard },
      { name: 'Registrations', href: '/admin/registrations', icon: ClipboardList },
      { name: 'Registration controls', href: '/admin/registration-controls', icon: ClipboardList },
      { name: 'Payments', href: '/admin/payments', icon: CreditCard },
      { name: 'Merchandise', href: '/admin/merch', icon: ShoppingBag },
      { name: 'Gate check-in', href: '/admin/check-in', icon: ScanLine },
      { name: 'Volunteers', href: '/admin/volunteers', icon: Users },
    ],
  },
  {
    label: 'Festival Management',
    items: [
      { name: 'Events', href: '/admin/events', icon: CalendarDays },
      { name: 'Schedule', href: '/admin/schedule', icon: Clock },
      { name: 'Accounts', href: '/admin/users', icon: Users },
      { name: 'Site content', href: '/admin/content', icon: PanelsTopLeft },
      { name: 'Appearance', href: '/admin/theme', icon: Palette },
      { name: 'Audit log', href: '/admin/audit-log', icon: History },
    ],
  },
];

interface IdentityData {
  name?: string;
  email?: string;
}

export function AdminShell({ children }: { children: ReactNode }) {
  const pathname = usePathname();
  const [menuOpen, setMenuOpen] = useState(false);
  const menuButton = useRef<HTMLButtonElement>(null);
  const closeButton = useRef<HTMLButtonElement>(null);
  const { data: identity, isLoading } = useGetIdentity<IdentityData>();
  const { mutate: logout, isPending: isLoggingOut } = useLogout();
  const current = navigation.flatMap(({ items }) => items).find(({ href }) =>
    pathname === href || (href !== '/admin' && pathname.startsWith(href + '/')),
  );

  function closeMenu(restoreFocus = false) {
    setMenuOpen(false);
    if (restoreFocus) menuButton.current?.focus();
  }

  return (
    <div className={styles.workspace} onKeyDown={(event) => {
      if (event.key === 'Escape' && menuOpen) closeMenu(true);
    }}>
      {menuOpen && <button type="button" tabIndex={-1} aria-label="Dismiss navigation" className={styles.backdrop} onClick={() => closeMenu(true)} />}
      <aside className={styles.sidebar} id="admin-sidebar" data-open={menuOpen}>
        <div className={styles.brandRow}>
          <Link className={styles.brand} href="/admin" onClick={() => closeMenu()}>
            <Image src="/manzar-logo.png" alt="" width={34} height={34} />
            <span>MANZAR 21.0<small>ICT Mumbai · Admin</small></span>
          </Link>
          <button type="button" ref={closeButton} className={styles.mobileClose} aria-label="Close menu" onClick={() => closeMenu(true)}><X size={19} aria-hidden="true" /></button>
        </div>
        <nav className={styles.navigation} aria-label="Admin navigation">
          {navigation.map(({ label, items }) => (
            <div key={label}>
              <p>{label}</p>
              <ul>
                {items.map(({ name, href, icon: Icon }) => (
                  <li key={href}>
                    <Link href={href} aria-current={current?.href === href ? (pathname === href ? 'page' : 'location') : undefined} onClick={() => closeMenu(menuOpen)}>
                      <Icon size={17} aria-hidden="true" /> {name}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </nav>
        <div className={styles.account}>
          <div className={styles.avatar} aria-hidden="true">{identity?.name?.charAt(0).toUpperCase() || 'A'}</div>
          <div><strong>{isLoading ? 'Loading account…' : identity?.name || 'Administrator'}</strong>{identity?.email && <span>{identity.email}</span>}</div>
          <button type="button" onClick={() => logout()} disabled={isLoggingOut} aria-label="Logout"><LogOut size={17} aria-hidden="true" /></button>
        </div>
      </aside>

      <div className={styles.workArea}>
        <header className={styles.topbar}>
          <div className={styles.path}>
            <button type="button" ref={menuButton} className={styles.mobileToggle} aria-label="Open mobile menu" aria-expanded={menuOpen} aria-controls="admin-sidebar" onClick={() => {
              setMenuOpen(true);
              requestAnimationFrame(() => closeButton.current?.focus());
            }}>
              <Menu size={19} aria-hidden="true" />
            </button>
            <Link href="/admin">Admin</Link>
            <ChevronRight size={13} aria-hidden="true" />
            <span>{current?.name || 'Workspace'}</span>
          </div>
          <div className={styles.topActions}>
            <Link href="/" target="_blank" rel="noopener noreferrer" aria-label="Public site (opens in a new tab)" className={styles.publicLink}><span>Public site</span><ArrowUpRight size={16} aria-hidden="true" /></Link>
            <Link href="/admin/events/new" className={styles.newEvent}><Plus size={16} aria-hidden="true" /><span>New event</span></Link>
          </div>
        </header>
        <main className={styles.content} tabIndex={0} aria-label="Admin workspace content">
          <div className={styles.inner}>{children}</div>
        </main>
      </div>
    </div>
  );
}

export default AdminShell;
