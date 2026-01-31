'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { nhlTeams } from '@/data/nhl-teams';
import { cn } from '@/lib/utils';

type View = 'conference' | 'division' | 'league' | 'wildcard';

export default function NHLStandingsPage() {
  const [view, setView] = useState<View>('conference');

  const sorted = [...nhlTeams].sort((a, b) => (b.points || 0) - (a.points || 0));
  const eastern = sorted.filter(t => t.conference === 'Eastern');
  const western = sorted.filter(t => t.conference === 'Western');

  const divisions = ['Atlantic', 'Metropolitan', 'Central', 'Pacific'];

  return (
    <div className="min-h-screen theme-nhl nhl-rink-bg bg-gradient-to-b from-nhl-dark to-surface-950">
      <div className="mx-auto max-w-6xl px-4 py-8">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-black">NHL <span className="text-nhl-accent">Standings</span></h1>
            <p className="mt-1 text-sm text-white/50">2024-25 Season</p>
          </div>
          <div className="flex items-center gap-1 rounded-lg bg-white/5 p-1">
            {(['conference', 'division', 'wildcard', 'league'] as View[]).map(v => (
              <button key={v} onClick={() => setView(v)}
                className={cn('rounded-md px-3 py-1.5 text-xs font-semibold capitalize transition-colors', view === v ? 'bg-nhl-accent text-white' : 'text-white/60 hover:text-white')}>
                {v}
              </button>
            ))}
          </div>
        </div>

        {view === 'conference' && (
          <div className="mt-8 grid gap-8 lg:grid-cols-2">
            <NHLStandingsTable title="Eastern Conference" teams={eastern} />
            <NHLStandingsTable title="Western Conference" teams={western} />
          </div>
        )}

        {view === 'division' && (
          <div className="mt-8 grid gap-8 md:grid-cols-2">
            {divisions.map(div => (
              <NHLStandingsTable
                key={div}
                title={div}
                teams={sorted.filter(t => t.division === div)}
                compact
              />
            ))}
          </div>
        )}

        {view === 'wildcard' && (
          <div className="mt-8 grid gap-8 lg:grid-cols-2">
            <WildcardView conference="Eastern" teams={eastern} />
            <WildcardView conference="Western" teams={western} />
          </div>
        )}

        {view === 'league' && (
          <div className="mt-8">
            <NHLStandingsTable title="League Standings" teams={sorted} />
          </div>
        )}
      </div>
    </div>
  );
}

function NHLStandingsTable({ title, teams, compact }: {
  title: string; teams: typeof nhlTeams; compact?: boolean;
}) {
  return (
    <div className="overflow-hidden rounded-xl border border-white/10 bg-white/[0.02]">
      <div className="border-b border-white/10 px-4 py-3">
        <h3 className="text-sm font-bold text-nhl-accent">{title}</h3>
      </div>
      <div className="overflow-x-auto custom-scrollbar">
        <table className="stats-table">
          <thead>
            <tr>
              <th className="w-8 text-center">#</th>
              <th>Team</th>
              <th className="text-right">GP</th>
              <th className="text-right">W</th>
              <th className="text-right">L</th>
              <th className="text-right">OTL</th>
              <th className="text-right font-bold">PTS</th>
              {!compact && <th className="text-right">STRK</th>}
              {!compact && <th className="text-right">L10</th>}
            </tr>
          </thead>
          <tbody>
            {teams.map((team, idx) => {
              const gp = team.wins + team.losses + (team.otLosses || 0);
              return (
                <tr key={team.id} className={cn(idx === 2 && 'border-b-2 border-nhl-accent/30')}>
                  <td className="text-center text-xs text-white/40">{idx + 1}</td>
                  <td>
                    <Link href={`/nhl/team/${team.id}`} className="flex items-center gap-2 hover:text-nhl-accent">
                      <div className="flex h-7 w-7 items-center justify-center rounded text-[10px] font-black"
                        style={{ backgroundColor: team.primaryColor + '25', color: team.primaryColor }}>
                        {team.abbreviation}
                      </div>
                      <span className="text-sm font-medium">{compact ? team.abbreviation : team.fullName}</span>
                    </Link>
                  </td>
                  <td className="text-right text-white/60">{gp}</td>
                  <td className="text-right font-bold">{team.wins}</td>
                  <td className="text-right text-white/60">{team.losses}</td>
                  <td className="text-right text-white/60">{team.otLosses}</td>
                  <td className="text-right font-bold text-nhl-accent">{team.points}</td>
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

function WildcardView({ conference, teams }: { conference: string; teams: typeof nhlTeams }) {
  const divs = conference === 'Eastern' ? ['Atlantic', 'Metropolitan'] : ['Central', 'Pacific'];

  // Top 3 from each division auto-qualify
  const div1 = teams.filter(t => t.division === divs[0]).sort((a, b) => (b.points || 0) - (a.points || 0));
  const div2 = teams.filter(t => t.division === divs[1]).sort((a, b) => (b.points || 0) - (a.points || 0));

  const div1Top3 = div1.slice(0, 3);
  const div2Top3 = div2.slice(0, 3);
  const remaining = [...div1.slice(3), ...div2.slice(3)].sort((a, b) => (b.points || 0) - (a.points || 0));
  const wildcards = remaining.slice(0, 2);
  const outside = remaining.slice(2);

  return (
    <div className="space-y-4">
      <h2 className="text-lg font-bold text-white/80">{conference} Conference</h2>

      {/* Division leaders */}
      {[{ name: divs[0], teams: div1Top3 }, { name: divs[1], teams: div2Top3 }].map(div => (
        <div key={div.name} className="overflow-hidden rounded-xl border border-white/10 bg-white/[0.02]">
          <div className="border-b border-white/10 px-4 py-2">
            <h3 className="text-xs font-bold uppercase tracking-wider text-nhl-accent">{div.name}</h3>
          </div>
          <div className="divide-y divide-white/5">
            {div.teams.map((team, idx) => {
              const gp = team.wins + team.losses + (team.otLosses || 0);
              return (
                <Link key={team.id} href={`/nhl/team/${team.id}`} className="flex items-center gap-3 px-4 py-2 hover:bg-white/5">
                  <span className="w-4 text-center text-xs text-white/40">{idx + 1}</span>
                  <div className="flex h-7 w-7 items-center justify-center rounded text-[10px] font-black"
                    style={{ backgroundColor: team.primaryColor + '25', color: team.primaryColor }}>
                    {team.abbreviation}
                  </div>
                  <span className="flex-1 text-sm font-medium">{team.fullName}</span>
                  <span className="text-xs text-white/40">{team.wins}-{team.losses}-{team.otLosses}</span>
                  <span className="w-10 text-right text-sm font-bold text-nhl-accent">{team.points}</span>
                </Link>
              );
            })}
          </div>
        </div>
      ))}

      {/* Wild card spots */}
      <div className="overflow-hidden rounded-xl border border-yellow-500/30 bg-yellow-500/5">
        <div className="border-b border-yellow-500/20 px-4 py-2">
          <h3 className="text-xs font-bold uppercase tracking-wider text-yellow-400">Wild Card</h3>
        </div>
        <div className="divide-y divide-white/5">
          {wildcards.map((team, idx) => (
            <Link key={team.id} href={`/nhl/team/${team.id}`} className="flex items-center gap-3 px-4 py-2 hover:bg-white/5">
              <span className="w-4 text-center text-xs text-yellow-400">WC{idx + 1}</span>
              <div className="flex h-7 w-7 items-center justify-center rounded text-[10px] font-black"
                style={{ backgroundColor: team.primaryColor + '25', color: team.primaryColor }}>
                {team.abbreviation}
              </div>
              <span className="flex-1 text-sm font-medium">{team.fullName}</span>
              <span className="text-xs text-white/40">{team.wins}-{team.losses}-{team.otLosses}</span>
              <span className="w-10 text-right text-sm font-bold text-nhl-accent">{team.points}</span>
            </Link>
          ))}
        </div>
      </div>

      {/* Outside playoff picture */}
      {outside.length > 0 && (
        <div className="overflow-hidden rounded-xl border border-white/5 bg-white/[0.01] opacity-60">
          <div className="border-b border-white/5 px-4 py-2">
            <h3 className="text-xs font-bold uppercase tracking-wider text-white/30">Outside Playoffs</h3>
          </div>
          <div className="divide-y divide-white/5">
            {outside.map((team) => (
              <Link key={team.id} href={`/nhl/team/${team.id}`} className="flex items-center gap-3 px-4 py-2 hover:bg-white/5">
                <span className="w-4" />
                <div className="flex h-7 w-7 items-center justify-center rounded text-[10px] font-black"
                  style={{ backgroundColor: team.primaryColor + '15', color: team.primaryColor }}>
                  {team.abbreviation}
                </div>
                <span className="flex-1 text-sm font-medium text-white/60">{team.fullName}</span>
                <span className="text-xs text-white/30">{team.wins}-{team.losses}-{team.otLosses}</span>
                <span className="w-10 text-right text-sm text-white/40">{team.points}</span>
              </Link>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
