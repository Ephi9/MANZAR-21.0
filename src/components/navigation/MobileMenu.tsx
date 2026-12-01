'use client';

import { useEffect, useRef, type FormEvent } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { usePathname, useRouter } from 'next/navigation';
import {
  ArrowRight, ArrowUpRight, CalendarDays, Camera, History, House, Info,
  LogIn, LogOut, Search, ShoppingBag, Sprout, Ticket, UserRound, X,
} from 'lucide-react';
import styles from './mobile-navigation.module.css';

interface MobileMenuProps {
  onClose: () => void;
  user?: { name: string; role: string } | null;
  onLogout: () => void;
}

const navLinks = [
  { name: 'Home', href: '/', icon: House },
  { name: 'Events', href: '/events', icon: Ticket },
  { name: 'Schedule', href: '/schedule', icon: CalendarDays },
  { name: 'Merch', href: '/merch', icon: ShoppingBag },
  { name: 'Gallery', href: '/gallery', icon: Camera },
  { name: 'Archive', href: '/archive', icon: History },
  { name: 'About', href: '/about', icon: Info },
  { name: 'Awaaz', href: '/awaaz', icon: Sprout },
];

export function MobileMenu({ onClose, user, onLogout }: MobileMenuProps) {
  const pathname = usePathname();
  const router = useRouter();
  const dialogRef = useRef<HTMLDialogElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);
  const searchRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    const trigger = document.activeElement;
    const previousOverflow = document.body.style.overflow;
    const desktop = window.matchMedia('(min-width: 80rem)');
    if (desktop.matches) { onClose(); return; }

    if (searchRef.current) {
      searchRef.current.value = window.location.pathname === '/events'
        ? new URLSearchParams(window.location.search).get('search') ?? ''
        : '';
    }
    dialog.showModal();
    closeRef.current?.focus();
    document.body.style.overflow = 'hidden';
    const closeOnDesktop = () => { if (desktop.matches) onClose(); };
    desktop.addEventListener('change', closeOnDesktop);

    return () => {
      dialog.close();
      document.body.style.overflow = previousOverflow;
      desktop.removeEventListener('change', closeOnDesktop);
      if (trigger instanceof HTMLElement && trigger.isConnected) trigger.focus({ preventScroll: true });
    };
  }, [onClose]);

  function searchEvents(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const query = searchRef.current?.value.trim();
    onClose();
    router.push(query ? `/events?search=${encodeURIComponent(query)}` : '/events');
  }

  return (
    <dialog
      id="mobile-navigation"
      ref={dialogRef}
      data-testid="mobile-menu"
      data-lenis-prevent
      className={styles.dialog}
      aria-label="MANZAR menu"
      onCancel={(event) => { event.preventDefault(); onClose(); }}
      onClick={(event) => { if (event.target === event.currentTarget) onClose(); }}
    >
      <div className={styles.sheet}>
        <header className={styles.sheetHeader}>
          <Link href="/" onClick={onClose} className={styles.sheetBrand} aria-label="MANZAR Home">
            <Image src="/manzar-logo.png" alt="" width={36} height={36} />
            <span>MANZAR <strong>21.0</strong></span>
          </Link>
          <button ref={closeRef} type="button" className={styles.close} aria-label="Close menu" onClick={onClose}><X size={20} aria-hidden="true" /></button>
        </header>

        <form className={styles.search} onSubmit={searchEvents} role="search">
          <Search size={18} aria-hidden="true" />
          <input ref={searchRef} type="search" aria-label="Search events, categories, or venues" placeholder="Search events" />
          <button type="submit" aria-label="Submit event search"><ArrowRight size={18} aria-hidden="true" /></button>
        </form>

        <nav aria-label="Mobile Navigation" className={styles.destinations}>
          {navLinks.map(({ name, href, icon: Icon }) => {
            const active = pathname === href || (href !== '/' && pathname.startsWith(href + '/'));
            return <Link key={href} href={href} aria-current={active ? 'page' : undefined} onClick={onClose}><Icon size={19} aria-hidden="true" /> {name}</Link>;
          })}
        </nav>

        <div className={styles.menuActions}>
          <Link href="/cart" onClick={onClose} className={styles.register} aria-current={pathname === '/cart' ? 'page' : undefined}>
            <Ticket size={18} aria-hidden="true" /><span>Register</span><ArrowUpRight size={16} aria-hidden="true" />
          </Link>
          {user ? (
            <>
              <Link href={user.role === 'ADMIN' ? '/admin' : '/dashboard'} onClick={onClose} className={styles.account}>
                <UserRound size={17} aria-hidden="true" />{user.role === 'ADMIN' ? 'Admin Panel' : 'My passes'}
              </Link>
              <button type="button" className={styles.account} onClick={() => { onClose(); onLogout(); }}><LogOut size={17} aria-hidden="true" /> Log out</button>
            </>
          ) : (
            <>
              <Link href="/login" className={styles.account} onClick={onClose}><LogIn size={17} aria-hidden="true" /> Sign in</Link>
              <Link href="/register" className={styles.account} onClick={onClose}>Create account</Link>
            </>
          )}
        </div>
        <footer className={styles.social}>
          <a href="https://www.instagram.com/manzarict/" target="_blank" rel="noopener noreferrer">Instagram <ArrowUpRight size={13} aria-hidden="true" /></a>
          <a href="https://www.linkedin.com/company/manzarict/" target="_blank" rel="noopener noreferrer">LinkedIn <ArrowUpRight size={13} aria-hidden="true" /></a>
        </footer>
      </div>
    </dialog>
  );
}
