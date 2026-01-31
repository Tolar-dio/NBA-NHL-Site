'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { nbaTeams } from '@/data/nba-teams';
import { cn } from '@/lib/utils';

type View = 'conference' | 'division' | 'league';

export default function NBAStandingsPage() {
  const [view, setView] = useState<View>('conference');

  const sorted = [...nbaTeams].sort((a, b) => (b.winPct || 0) - (a.winPct || 0));
  const eastern = sorted.filter(t => t.conference === 'Eastern');
  const western = sorted.filter(t => t.conference === 'Western');

  const divisions = ['Atlantic', 'Central', 'Southeast', 'Northwest', 'Pacific', 'Southwest'];

  return (
    <div className="min-h-screen theme-nba nba-court-bg bg-gradient-to-b from-nba-dark to-surface-950">
      <div className="mx-auto max-w-6xl px-4 py-8">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-black">NBA <span className="text-nba-accent">Standings</span></h1>
            <p className="mt-1 text-sm text-white/50">2024-25 Season</p>
          </div>
          <div className="flex items-center gap-1 rounded-lg bg-white/5 p-1">
            {(['conference', 'division', 'league'] as View[]).map(v => (
              <button key={v} onClick={() => setView(v)}
                className={cn('rounded-md px-3 py-1.5 text-xs font-semibold capitalize transition-colors', view === v ? 'bg-nba-accent text-nba-dark' : 'text-white/60 hover:text-white')}>
                {v}
              </button>
            ))}
          </div>
        </div>

        {view === 'conference' && (
          <div className="mt-8 grid gap-8 lg:grid-cols-2">
            <StandingsTable title="Eastern Conference" teams={eastern} sport="nba" />
            <StandingsTable title="Western Conference" teams={western} sport="nba" />
          </div>
        )}

        {view === 'division' && (
          <div className="mt-8 grid gap-8 md:grid-cols-2 lg:grid-cols-3">
            {divisions.map(div => (
              <StandingsTable
                key={div}
                title={div}
                teams={sorted.filter(t => t.division === div)}
                sport="nba"
                compact
              />
            ))}
          </div>
        )}

        {view === 'league' && (
          <div className="mt-8">
            <StandingsTable title="League Standings" teams={sorted} sport="nba" />
          </div>
        )}
      </div>
    </div>
  );
}

function StandingsTable({ title, teams, sport, compact }: {
  title: string; teams: typeof nbaTeams; sport: string; compact?: boolean;
}) {
  return (
    <div className="overflow-hidden rounded-xl border border-white/10 bg-white/[0.02]">
      <div className="border-b border-white/10 px-4 py-3">
        <h3 className="text-sm font-bold text-nba-accent">{title}</h3>
      </div>
      <div className="overflow-x-auto custom-scrollbar">
        <table className="stats-table">
          <thead>
            <tr>
              <th className="w-8 text-center">#</th>
              <th>Team</th>
              <th className="text-right">W</th>
              <th className="text-right">L</th>
              <th className="text-right">PCT</th>
              {!compact && <th className="text-right">GB</th>}
              {!compact && <th className="text-right">STRK</th>}
              {!compact && <th className="text-right">L10</th>}
            </tr>
          </thead>
          <tbody>
            {teams.map((team, idx) => {
              const leader = teams[0];
              const gb = ((leader.winPct || 0) - (team.winPct || 0)) * (team.wins + team.losses) / 2;
              const isPlayoff = idx < 10;
              const isPlayIn = idx >= 6 && idx < 10;

              return (
                <tr key={team.id} className={cn(idx === 5 && 'border-b-2 border-nba-accent/30', idx === 9 && 'border-b-2 border-white/20')}>
                  <td className="text-center text-xs text-white/40">{idx + 1}</td>
                  <td>
                    <Link href={`/nba/team/${team.id}`} className="flex items-center gap-2 hover:text-nba-accent">
                      <div className="flex h-7 w-7 items-center justify-center rounded text-[10px] font-black"
                        style={{ backgroundColor: team.primaryColor + '25', color: team.primaryColor }}>
                        {team.abbreviation}
                      </div>
                      <span className="text-sm font-medium">{compact ? team.abbreviation : team.fullName}</span>
                      {isPlayIn && <span className="text-[10px] text-yellow-400">PI</span>}
                    </Link>
                  </td>
                  <td className="text-right font-bold">{team.wins}</td>
                  <td className="text-right text-white/60">{team.losses}</td>
                  <td className="text-right font-mono text-xs">{((team.winPct || 0) * 1000).toFixed(0).padStart(3, '0')}</td>
                  {!compact && <td className="text-right text-xs text-white/40">{idx === 0 ? '-' : gb.toFixed(1)}</td>}
                  {!compact && <td className={cn('text-right text-xs', team.streak?.startsWith('W') ? 'text-green-400' : 'text-red-400')}>{team.streak}</td>}
                  {!compact && <td className="text-right text-xs text-white/60">{team.lastTen}</td>}
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
}
