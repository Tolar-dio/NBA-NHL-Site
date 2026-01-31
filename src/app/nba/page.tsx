'use client';

import React from 'react';
import { nbaGames } from '@/data/mock-games';
import { ScoreCard } from '@/components/shared/ScoreCard';

export default function NBAScoresPage() {
  const liveGames = nbaGames.filter(g => g.status === 'live');
  const finalGames = nbaGames.filter(g => g.status === 'final');
  const scheduledGames = nbaGames.filter(g => g.status === 'scheduled');

  return (
    <div className="min-h-screen theme-nba nba-court-bg bg-gradient-to-b from-nba-dark to-surface-950">
      <div className="mx-auto max-w-7xl px-4 py-8">
        <h1 className="text-3xl font-black">
          NBA <span className="text-nba-accent">Scores</span>
        </h1>
        <p className="mt-1 text-sm text-white/50">Today&apos;s games and results</p>

        {liveGames.length > 0 && (
          <section className="mt-8">
            <div className="mb-4 flex items-center gap-3">
              <h2 className="text-lg font-bold">Live</h2>
              <span className="live-badge"><span className="live-dot" />{liveGames.length} Live</span>
            </div>
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">{liveGames.map(g => <ScoreCard key={g.id} game={g} />)}</div>
          </section>
        )}

        {finalGames.length > 0 && (
          <section className="mt-8">
            <h2 className="mb-4 text-lg font-bold">Final</h2>
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">{finalGames.map(g => <ScoreCard key={g.id} game={g} />)}</div>
          </section>
        )}

        {scheduledGames.length > 0 && (
          <section className="mt-8">
            <h2 className="mb-4 text-lg font-bold">Upcoming</h2>
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">{scheduledGames.map(g => <ScoreCard key={g.id} game={g} />)}</div>
          </section>
        )}
      </div>
    </div>
  );
}
