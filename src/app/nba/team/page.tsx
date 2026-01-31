'use client';

import React from 'react';
import Link from 'next/link';
import { nbaTeams } from '@/data/nba-teams';
import { cn } from '@/lib/utils';

export default function NBATeamsPage() {
  const conferences = ['Eastern', 'Western'];

  const divisionOrder: Record<string, string[]> = {
    Eastern: ['Atlantic', 'Central', 'Southeast'],
    Western: ['Northwest', 'Pacific', 'Southwest'],
  };

  return (
    <div className="min-h-screen theme-nba nba-court-bg bg-gradient-to-b from-nba-dark to-surface-950">
      <div className="mx-auto max-w-7xl px-4 py-8">
        <h1 className="text-3xl font-black">
          NBA <span className="text-nba-accent">Teams</span>
        </h1>
        <p className="mt-1 text-sm text-white/50">All 30 NBA teams</p>

        {conferences.map(conf => (
          <div key={conf} className="mt-8">
            <h2 className="mb-4 text-xl font-bold text-white/80">{conf} Conference</h2>
            <div className="grid gap-6 md:grid-cols-3">
              {divisionOrder[conf].map(div => {
                const teams = nbaTeams.filter(t => t.conference === conf && t.division === div)
                  .sort((a, b) => (b.winPct || 0) - (a.winPct || 0));
                return (
                  <div key={div} className="rounded-xl border border-white/10 bg-white/[0.02] p-4">
                    <h3 className="mb-3 text-sm font-semibold uppercase tracking-wider text-nba-accent">{div}</h3>
                    <div className="space-y-2">
                      {teams.map(team => (
                        <Link key={team.id} href={`/nba/team/${team.id}`} className="group flex items-center gap-3 rounded-lg p-2 transition-colors hover:bg-white/5">
                          <div
                            className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg text-xs font-black transition-transform group-hover:scale-110"
                            style={{ backgroundColor: team.primaryColor + '25', color: team.primaryColor }}
                          >
                            {team.abbreviation}
                          </div>
                          <div className="flex-1">
                            <p className="text-sm font-semibold">{team.city} {team.name}</p>
                            <p className="text-xs text-white/40">{team.wins}-{team.losses}</p>
                          </div>
                          <div className="text-right">
                            <p className="text-xs text-white/60">{((team.winPct || 0) * 100).toFixed(1)}%</p>
                            <p className={cn(
                              'text-xs',
                              team.streak?.startsWith('W') ? 'text-green-400' : 'text-red-400'
                            )}>
                              {team.streak}
                            </p>
                          </div>
                        </Link>
                      ))}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
