'use client';

import React from 'react';
import Link from 'next/link';
import { useSport } from '@/lib/sport-context';
import { cn } from '@/lib/utils';

export function Navigation() {
  const { sport, setSport } = useSport();

  return (
    <nav className={cn(
      'fixed top-0 left-0 right-0 z-50 border-b border-white/10 backdrop-blur-xl',
      sport === 'nba' ? 'bg-nba-dark/90' : 'bg-nhl-dark/90'
    )}>
      <div className="mx-auto max-w-7xl px-4">
        <div className="flex h-16 items-center justify-between">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-3">
            <div className={cn(
              'flex h-9 w-9 items-center justify-center rounded-lg font-black text-sm',
              sport === 'nba' ? 'bg-nba-accent text-nba-dark' : 'bg-nhl-accent text-white'
            )}>
              SL
            </div>
            <span className="text-lg font-bold tracking-tight">
              Stat<span className={sport === 'nba' ? 'text-nba-accent' : 'text-nhl-accent'}>Line</span>
            </span>
          </Link>

          {/* Sport Toggle */}
          <div className="flex items-center gap-1 rounded-full bg-white/5 p-1">
            <button
              onClick={() => setSport('nba')}
              className={cn(
                'flex items-center gap-2 rounded-full px-4 py-1.5 text-sm font-semibold transition-all duration-200',
                sport === 'nba'
                  ? 'bg-nba-accent text-nba-dark shadow-lg'
                  : 'text-white/60 hover:text-white'
              )}
            >
              <BasketballIcon className="h-4 w-4" />
              NBA
            </button>
            <button
              onClick={() => setSport('nhl')}
              className={cn(
                'flex items-center gap-2 rounded-full px-4 py-1.5 text-sm font-semibold transition-all duration-200',
                sport === 'nhl'
                  ? 'bg-nhl-accent text-white shadow-lg'
                  : 'text-white/60 hover:text-white'
              )}
            >
              <HockeyIcon className="h-4 w-4" />
              NHL
            </button>
          </div>

          {/* Navigation Links */}
          <div className="flex items-center gap-6">
            <Link
              href={sport === 'nba' ? '/nba' : '/nhl'}
              className="text-sm font-medium text-white/70 transition-colors hover:text-white"
            >
              Scores
            </Link>
            <Link
              href={`/${sport}/standings`}
              className="text-sm font-medium text-white/70 transition-colors hover:text-white"
            >
              Standings
            </Link>
            <Link
              href={`/${sport}/team`}
              className="text-sm font-medium text-white/70 transition-colors hover:text-white"
            >
              Teams
            </Link>
          </div>
        </div>
      </div>
    </nav>
  );
}

function BasketballIcon({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="12" cy="12" r="10" />
      <path d="M4.93 4.93l14.14 14.14" />
      <path d="M19.07 4.93L4.93 19.07" />
      <path d="M2 12h20" />
      <path d="M12 2v20" />
    </svg>
  );
}

function HockeyIcon({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M17 2l4 8-2 1-4-8 2-1z" />
      <path d="M7 22c-2 0-4-1-4-3 0-1.5 1-2.5 2.5-3L17 11" />
      <circle cx="12" cy="18" r="1" />
    </svg>
  );
}
