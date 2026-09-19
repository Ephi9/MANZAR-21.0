'use client';

import { useState, useEffect } from 'react';

interface SystemPreferences {
  reduceMotion: boolean;
  colorScheme: 'light' | 'dark';
  saveData: boolean;
  cores: number;
}

export function useSystemPreferences(): SystemPreferences {
  const [preferences, setPreferences] = useState<SystemPreferences>({
    reduceMotion: false,
    colorScheme: 'dark',
    saveData: false,
    cores: 4,
  });

  useEffect(() => {
    if (typeof window === 'undefined') return;

    const reduceMotionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    const colorSchemeQuery = window.matchMedia('(prefers-color-scheme: light)');
    
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    const connection = (navigator as any).connection || (navigator as any).mozConnection || (navigator as any).webkitConnection;
    const saveData = connection ? connection.saveData === true : false;
    
    const cores = navigator.hardwareConcurrency || 4;

    const updatePreferences = () => {
      setPreferences({
        reduceMotion: reduceMotionQuery.matches,
        colorScheme: colorSchemeQuery.matches ? 'light' : 'dark',
        saveData,
        cores,
      });
    };

    updatePreferences();

    reduceMotionQuery.addEventListener('change', updatePreferences);
    colorSchemeQuery.addEventListener('change', updatePreferences);

    return () => {
      reduceMotionQuery.removeEventListener('change', updatePreferences);
      colorSchemeQuery.removeEventListener('change', updatePreferences);
    };
  }, []);

  return preferences;
}
