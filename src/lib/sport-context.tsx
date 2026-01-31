'use client';

import React, { createContext, useContext, useState, useCallback, ReactNode } from 'react';
import { Sport } from '@/types';

interface SportContextType {
  sport: Sport;
  setSport: (sport: Sport) => void;
  toggleSport: () => void;
}

const SportContext = createContext<SportContextType>({
  sport: 'nba',
  setSport: () => {},
  toggleSport: () => {},
});

export function SportProvider({ children }: { children: ReactNode }) {
  const [sport, setSport] = useState<Sport>('nba');

  const toggleSport = useCallback(() => {
    setSport(prev => prev === 'nba' ? 'nhl' : 'nba');
  }, []);

  return (
    <SportContext.Provider value={{ sport, setSport, toggleSport }}>
      {children}
    </SportContext.Provider>
  );
}

export function useSport() {
  return useContext(SportContext);
}
