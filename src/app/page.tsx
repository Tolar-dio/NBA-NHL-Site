'use client';

import React from 'react';
import { useSport } from '@/lib/sport-context';
import { nbaGames, nhlGames } from '@/data/mock-games';
import { ScoreCard } from '@/components/shared/ScoreCard';
import { cn } from '@/lib/utils';
import { Game } from '@/types';

export default function HomePage() {
  const { sport } = useSport();
  const games = sport === 'nba' ? nbaGames : nhlGames;
  const isNBA = sport === 'nba';

  const liveGames = games.filter(g => g.status === 'live');
  const finalGames = games.filter(g => g.status === 'final');
  const scheduledGames = games.filter(g => g.status === 'scheduled');

  return (
    <div className={cn(
      'min-h-screen',
      isNBA ? 'theme-nba nba-court-bg' : 'theme-nhl nhl-rink-bg'
    )}>
      {/* Hero Section */}
      <section className="relative overflow-hidden">
        <div className={cn(
          'absolute inset-0',
          isNBA
            ? 'bg-gradient-to-br from-nba-primary/40 via-surface-950 to-nba-secondary/20'
            : 'bg-gradient-to-br from-nhl-dark via-surface-950 to-nhl-accent/20'
        )} />

        {/* Sport-specific decorative elements */}
        {isNBA ? (
          <div className="pointer-events-none absolute inset-0 overflow-hidden">
            {/* Basketball court lines */}
            <div className="absolute left-1/2 top-1/2 h-[400px] w-[400px] -translate-x-1/2 -translate-y-1/2 rounded-full border border-nba-accent/10" />
            <div className="absolute left-1/2 top-1/2 h-[200px] w-[200px] -translate-x-1/2 -translate-y-1/2 rounded-full border border-nba-accent/10" />
            <div className="absolute left-0 right-0 top-1/2 h-px bg-nba-accent/5" />
          </div>
        ) : (
          <div className="pointer-events-none absolute inset-0 overflow-hidden">
            {/* Ice rink elements */}
            <div className="absolute left-1/2 top-1/2 h-[300px] w-[300px] -translate-x-1/2 -translate-y-1/2 rounded-full border-2 border-nhl-accent/10" />
            <div className="absolute left-1/4 top-1/2 h-[150px] w-[150px] -translate-x-1/2 -translate-y-1/2 rounded-full border border-red-500/10" />
            <div className="absolute right-1/4 top-1/2 h-[150px] w-[150px] translate-x-1/2 -translate-y-1/2 rounded-full border border-red-500/10" />
            <div className="absolute left-1/3 top-0 bottom-0 w-px bg-blue-400/5" />
            <div className="absolute right-1/3 top-0 bottom-0 w-px bg-blue-400/5" />
            <div className="absolute left-1/2 top-0 bottom-0 w-0.5 bg-red-500/8" />
          </div>
        )}

        <div className="relative mx-auto max-w-7xl px-4 pb-12 pt-12">
          <div className="text-center">
            <div className="mb-4 inline-flex items-center gap-2 rounded-full bg-white/5 px-4 py-1.5 text-sm">
              {isNBA ? (
                <>
                  <BasketballIcon className="h-4 w-4 text-nba-accent" />
                  <span className="font-medium text-nba-accent">NBA</span>
                </>
              ) : (
                <>
                  <HockeyPuckIcon className="h-4 w-4 text-nhl-accent" />
                  <span className="font-medium text-nhl-accent">NHL</span>
                </>
              )}
              <span className="text-white/40">|</span>
              <span className="text-white/60">Today&apos;s Games</span>
            </div>
            <h1 className="text-4xl font-black tracking-tight sm:text-5xl">
              {isNBA ? (
                <>Live <span className="text-nba-accent">Basketball</span> Scores</>
              ) : (
                <>Live <span className="text-nhl-accent">Hockey</span> Scores</>
              )}
            </h1>
            <p className="mx-auto mt-3 max-w-xl text-lg text-white/50">
              Real-time scores, box scores, play-by-play, and AI-powered statistical insights
            </p>
          </div>
        </div>
      </section>

      <div className="mx-auto max-w-7xl px-4 pb-20">
        {/* Live Games */}
        {liveGames.length > 0 && (
          <GameSection
            title="Live Now"
            games={liveGames}
            badge={
              <span className="live-badge">
                <span className="live-dot" />
                {liveGames.length} Live
              </span>
            }
          />
        )}

        {/* Final Games */}
        {finalGames.length > 0 && (
          <GameSection title="Final" games={finalGames} />
        )}

        {/* Upcoming Games */}
        {scheduledGames.length > 0 && (
          <GameSection title="Upcoming" games={scheduledGames} />
        )}

        {/* Quick Standings Preview */}
        <section className="mt-12">
          <h2 className="mb-6 text-xl font-bold">Quick Glance</h2>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            <QuickStat
              label="Highest Score"
              value={getHighScorer(games)}
              sport={sport}
            />
            <QuickStat
              label="Closest Game"
              value={getClosestGame(games)}
              sport={sport}
            />
            <QuickStat
              label="Games Today"
              value={`${games.length} games`}
              sport={sport}
            />
            <QuickStat
              label="Live Games"
              value={`${liveGames.length} in progress`}
              sport={sport}
            />
          </div>
        </section>
      </div>
    </div>
  );
}

function GameSection({ title, games, badge }: { title: string; games: Game[]; badge?: React.ReactNode }) {
  return (
    <section className="mt-8">
      <div className="mb-4 flex items-center gap-3">
        <h2 className="text-lg font-bold text-white">{title}</h2>
        {badge}
      </div>
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {games.map(game => (
          <ScoreCard key={game.id} game={game} />
        ))}
      </div>
    </section>
  );
}

function QuickStat({ label, value, sport }: { label: string; value: string; sport: string }) {
  return (
    <div className={cn(
      'rounded-xl border border-white/10 p-4',
      sport === 'nba' ? 'bg-nba-surface/50' : 'bg-nhl-surface/50'
    )}>
      <p className="text-xs font-medium uppercase tracking-wider text-white/40">{label}</p>
      <p className="mt-1 text-sm font-semibold">{value}</p>
    </div>
  );
}

function getHighScorer(games: Game[]): string {
  const activeGames = games.filter(g => g.status !== 'scheduled');
  if (activeGames.length === 0) return 'No games yet';
  const maxScore = activeGames.reduce((max, g) => {
    const highest = Math.max(g.score.home, g.score.away);
    return highest > max.score ? { team: g.score.home > g.score.away ? g.homeTeam.abbreviation : g.awayTeam.abbreviation, score: highest } : max;
  }, { team: '', score: 0 });
  return `${maxScore.team} (${maxScore.score} pts)`;
}

function getClosestGame(games: Game[]): string {
  const activeGames = games.filter(g => g.status !== 'scheduled');
  if (activeGames.length === 0) return 'No games yet';
  const closest = activeGames.reduce((min, g) => {
    const diff = Math.abs(g.score.home - g.score.away);
    return diff < min.diff ? { game: g, diff } : min;
  }, { game: activeGames[0], diff: Infinity });
  return `${closest.game.awayTeam.abbreviation} vs ${closest.game.homeTeam.abbreviation} (${closest.diff} pt${closest.diff !== 1 ? 's' : ''})`;
}

function BasketballIcon({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="currentColor">
      <circle cx="12" cy="12" r="10" opacity="0.2" />
      <circle cx="12" cy="12" r="10" fill="none" stroke="currentColor" strokeWidth="1.5" />
      <path d="M4.93 4.93l14.14 14.14M19.07 4.93L4.93 19.07M2 12h20M12 2v20" fill="none" stroke="currentColor" strokeWidth="1" opacity="0.5" />
    </svg>
  );
}

function HockeyPuckIcon({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="currentColor">
      <ellipse cx="12" cy="14" rx="9" ry="4" opacity="0.3" />
      <ellipse cx="12" cy="12" rx="9" ry="4" fill="none" stroke="currentColor" strokeWidth="1.5" />
      <path d="M3 12v2c0 2.2 4 4 9 4s9-1.8 9-4v-2" fill="none" stroke="currentColor" strokeWidth="1.5" />
    </svg>
  );
}
