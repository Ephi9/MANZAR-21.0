'use client';

import * as React from 'react';

export interface CartTeammate {
  id: string;
  name: string;
  email: string;
  phone: string;
  college: string;
  roleNotes?: string;
}

export interface CompetitionCartItem {
  slug: string;
  title: string;
  unitPrice: number;
  isTeamEvent: boolean;
  minTeamSize: number;
  maxTeamSize: number;
  subCategory?: 'SOLO' | 'GROUP';
  teamName?: string;
  teammates: CartTeammate[];
  customFormData?: Record<string, string>;
}

interface RegistrationCartContextValue {
  items: CompetitionCartItem[];
  includeManzarNight: boolean;
  setIncludeManzarNight: (val: boolean) => void;
  addCompetition: (item: Omit<CompetitionCartItem, 'teammates'> & { teammates?: CartTeammate[] }) => void;
  removeCompetition: (slug: string) => void;
  updateCompetition: (slug: string, patch: Partial<CompetitionCartItem>) => void;
  clearCart: () => void;
  isInCart: (slug: string) => boolean;
  totalCompetitions: number;
}

const STORAGE_KEY = 'manzar_registration_cart_v21';

const RegistrationCartContext = React.createContext<RegistrationCartContextValue | null>(null);

export function RegistrationCartProvider({ children }: { children: React.ReactNode }) {
  const [items, setItems] = React.useState<CompetitionCartItem[]>([]);
  const [includeManzarNight, setIncludeManzarNightState] = React.useState<boolean>(true);

  React.useEffect(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed.items)) setItems(parsed.items);
        if (typeof parsed.includeManzarNight === 'boolean') {
          setIncludeManzarNightState(parsed.includeManzarNight);
        }
      }
    } catch {
      // ignore storage read errors
    }
  }, []);

  const persist = React.useCallback(
    (nextItems: CompetitionCartItem[], nextNight: boolean) => {
      try {
        localStorage.setItem(
          STORAGE_KEY,
          JSON.stringify({ items: nextItems, includeManzarNight: nextNight })
        );
      } catch {
        // ignore storage quota errors
      }
    },
    []
  );

  const setIncludeManzarNight = React.useCallback(
    (val: boolean) => {
      setIncludeManzarNightState(val);
      persist(items, val);
    },
    [items, persist]
  );

  const addCompetition = React.useCallback(
    (item: Omit<CompetitionCartItem, 'teammates'> & { teammates?: CartTeammate[] }) => {
      setItems((prev) => {
        if (prev.some((p) => p.slug === item.slug)) return prev;
        const next: CompetitionCartItem[] = [
          ...prev,
          {
            ...item,
            teammates: item.teammates ?? [],
          },
        ];
        persist(next, includeManzarNight);
        return next;
      });
    },
    [includeManzarNight, persist]
  );

  const removeCompetition = React.useCallback(
    (slug: string) => {
      setItems((prev) => {
        const next = prev.filter((p) => p.slug !== slug);
        persist(next, includeManzarNight);
        return next;
      });
    },
    [includeManzarNight, persist]
  );

  const updateCompetition = React.useCallback(
    (slug: string, patch: Partial<CompetitionCartItem>) => {
      setItems((prev) => {
        const next = prev.map((it) => (it.slug === slug ? { ...it, ...patch } : it));
        persist(next, includeManzarNight);
        return next;
      });
    },
    [includeManzarNight, persist]
  );

  const clearCart = React.useCallback(() => {
    setItems([]);
    setIncludeManzarNightState(false);
    try {
      localStorage.removeItem(STORAGE_KEY);
    } catch {
      // ignore
    }
  }, []);

  const isInCart = React.useCallback(
    (slug: string) => items.some((it) => it.slug === slug),
    [items]
  );

  return (
    <RegistrationCartContext.Provider
      value={{
        items,
        includeManzarNight,
        setIncludeManzarNight,
        addCompetition,
        removeCompetition,
        updateCompetition,
        clearCart,
        isInCart,
        totalCompetitions: items.length,
      }}
    >
      {children}
    </RegistrationCartContext.Provider>
  );
}

export function useRegistrationCart() {
  const ctx = React.useContext(RegistrationCartContext);
  if (!ctx) {
    return {
      items: [],
      includeManzarNight: false,
      setIncludeManzarNight: () => {},
      addCompetition: () => {},
      removeCompetition: () => {},
      updateCompetition: () => {},
      clearCart: () => {},
      isInCart: () => false,
      totalCompetitions: 0,
    };
  }
  return ctx;
}
