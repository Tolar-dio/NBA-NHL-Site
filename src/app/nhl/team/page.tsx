'use client';

import React from 'react';
import Link from 'next/link';
import { nhlTeams } from '@/data/nhl-teams';
import { cn } from '@/lib/utils';

export default function NHLTeamsPage() {
  const conferences = ['Eastern', 'Western'];

  const divisionOrder: Record<string, string[]> = {
    Eastern: ['Atlantic', 'Metropolitan'],
    Western: ['Central', 'Pacific'],
  };

  return (
    <div className="min-h-screen theme-nhl nhl-rink-bg bg-gradient-to-b from-nhl-dark to-surface-950">
      <div className="mx-auto max-w-7xl px-4 py-8">
        <h1 className="text-3xl font-black">
          NHL <span className="text-nhl-accent">Teams</span>
        </h1>
        <p className="mt-1 text-sm text-white/50">All 32 NHL teams</p>

        {conferences.map(conf => (
          <div key={conf} className="mt-8">
            <h2 className="mb-4 text-xl font-bold text-white/80">{conf} Conference</h2>
            <div className="grid gap-6 md:grid-cols-2">
              {divisionOrder[conf].map(div => {
                const teams = nhlTeams.filter(t => t.conference === conf && t.division === div)
                  .sort((a, b) => (b.points || 0) - (a.points || 0));
                return (
                  <div key={div} className="rounded-xl border border-white/10 bg-white/[0.02] p-4">
                    <h3 className="mb-3 text-sm font-semibold uppercase tracking-wider text-nhl-accent">{div}</h3>
                    <div className="space-y-2">
                      {teams.map(team => (
                        <Link key={team.id} href={`/nhl/team/${team.id}`} className="group flex items-center gap-3 rounded-lg p-2 transition-colors hover:bg-white/5">
                          <div
                            className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg text-xs font-black transition-transform group-hover:scale-110"
                            style={{ backgroundColor: team.primaryColor + '25', color: team.primaryColor }}
                          >
                            {team.abbreviation}
                          </div>
                          <div className="flex-1">
                            <p className="text-sm font-semibold">{team.city} {team.name}</p>
                            <p className="text-xs text-white/40">{team.wins}-{team.losses}-{team.otLosses}</p>
                          </div>
                          <div className="text-right">
                            <p className="text-sm font-bold text-nhl-accent">{team.points} pts</p>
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
