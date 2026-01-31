'use client';

import React, { useState } from 'react';
import { useParams } from 'next/navigation';
import Link from 'next/link';
import { getNHLTeam, nhlTeams } from '@/data/nhl-teams';
import { nhlGames } from '@/data/mock-games';
import { cn } from '@/lib/utils';
import { ScoreCard } from '@/components/shared/ScoreCard';

type Tab = 'overview' | 'roster' | 'schedule' | 'stats';

function getMockNHLRoster(teamId: string) {
  const rosters: Record<string, Array<{ name: string; number: string; position: string; age: number; gp: number; g: number; a: number; p: number; plusMinus: number }>> = {
    wsh: [
      { name: 'Alex Ovechkin', number: '8', position: 'LW', age: 39, gp: 48, g: 32, a: 20, p: 52, plusMinus: 14 },
      { name: 'Dylan Strome', number: '17', position: 'C', age: 27, gp: 50, g: 18, a: 28, p: 46, plusMinus: 10 },
      { name: 'Tom Wilson', number: '43', position: 'RW', age: 30, gp: 48, g: 12, a: 14, p: 26, plusMinus: 8 },
      { name: 'John Carlson', number: '74', position: 'D', age: 34, gp: 50, g: 6, a: 22, p: 28, plusMinus: 12 },
      { name: 'Jakob Chychrun', number: '6', position: 'D', age: 26, gp: 50, g: 8, a: 18, p: 26, plusMinus: 6 },
      { name: 'Charlie Lindgren', number: '79', position: 'G', age: 30, gp: 30, g: 0, a: 0, p: 0, plusMinus: 0 },
    ],
    wpg: [
      { name: 'Kyle Connor', number: '81', position: 'LW', age: 27, gp: 50, g: 31, a: 22, p: 53, plusMinus: 16 },
      { name: 'Mark Scheifele', number: '55', position: 'C', age: 31, gp: 50, g: 22, a: 25, p: 47, plusMinus: 12 },
      { name: 'Nikolaj Ehlers', number: '27', position: 'RW', age: 28, gp: 48, g: 18, a: 20, p: 38, plusMinus: 8 },
      { name: 'Josh Morrissey', number: '44', position: 'D', age: 29, gp: 50, g: 8, a: 39, p: 47, plusMinus: 18 },
      { name: 'Connor Hellebuyck', number: '37', position: 'G', age: 31, gp: 38, g: 0, a: 0, p: 0, plusMinus: 0 },
    ],
  };
  return rosters[teamId] || rosters.wsh;
}

function getTeamNHLStats() {
  return {
    goalsFor: 3.4,
    goalsAgainst: 2.5,
    shotsFor: 31.2,
    shotsAgainst: 28.4,
    ppPct: 24.8,
    pkPct: 82.4,
    faceoffPct: 52.1,
    hitsPerGame: 24.6,
    blocksPerGame: 15.2,
    corsiFor: 53.2,
    fenwickFor: 52.8,
    xGoalsFor: 3.2,
  };
}

export default function NHLTeamPage() {
  const { id } = useParams<{ id: string }>();
  const [activeTab, setActiveTab] = useState<Tab>('overview');
  const team = getNHLTeam(id as string);

  if (!team) {
    return (
      <div className="flex min-h-screen items-center justify-center theme-nhl">
        <div className="text-center">
          <p className="text-2xl font-bold">Team not found</p>
          <Link href="/nhl/team" className="mt-4 text-nhl-accent hover:underline">Back to teams</Link>
        </div>
      </div>
    );
  }

  const teamGames = nhlGames.filter(g => g.homeTeam.id === id || g.awayTeam.id === id);
  const roster = getMockNHLRoster(id as string);
  const teamStats = getTeamNHLStats();

  const tabs: { key: Tab; label: string }[] = [
    { key: 'overview', label: 'Overview' },
    { key: 'roster', label: 'Roster' },
    { key: 'schedule', label: 'Schedule' },
    { key: 'stats', label: 'Team Stats' },
  ];

  return (
    <div className="min-h-screen theme-nhl nhl-rink-bg">
      {/* Team Header */}
      <div
        className="relative overflow-hidden border-b border-white/10"
        style={{ background: `linear-gradient(135deg, ${team.primaryColor}30 0%, #0f172a 60%, ${team.secondaryColor}20 100%)` }}
      >
        <div className="pointer-events-none absolute inset-0">
          <div className="absolute right-10 top-10 h-[200px] w-[200px] rounded-full border border-white/5" />
          <div className="absolute right-20 top-20 h-[100px] w-[100px] rounded-full border border-red-500/5" />
        </div>

        <div className="relative mx-auto max-w-5xl px-4 py-10">
          <div className="flex items-center gap-6">
            <div
              className="flex h-24 w-24 items-center justify-center rounded-2xl text-3xl font-black"
              style={{ backgroundColor: team.primaryColor + '30', color: team.primaryColor }}
            >
              {team.abbreviation}
            </div>
            <div>
              <p className="text-sm font-medium text-white/50">{team.conference} Conference | {team.division} Division</p>
              <h1 className="mt-1 text-4xl font-black">{team.city} <span style={{ color: team.primaryColor }}>{team.name}</span></h1>
              <div className="mt-3 flex items-center gap-4">
                <span className="text-lg font-bold">{team.wins}-{team.losses}-{team.otLosses}</span>
                <span className="text-lg font-bold text-nhl-accent">{team.points} pts</span>
                <span className={cn(
                  'rounded-full px-2 py-0.5 text-xs font-bold',
                  team.streak?.startsWith('W') ? 'bg-green-500/20 text-green-400' : 'bg-red-500/20 text-red-400'
                )}>
                  {team.streak}
                </span>
                <span className="text-sm text-white/40">Last 10: {team.lastTen}</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Tabs */}
      <div className="border-b border-white/10 bg-surface-950/50 backdrop-blur-sm">
        <div className="mx-auto flex max-w-5xl gap-0 px-4">
          {tabs.map(tab => (
            <button key={tab.key} onClick={() => setActiveTab(tab.key)}
              className={cn('relative px-5 py-3.5 text-sm font-medium transition-colors', activeTab === tab.key ? 'text-nhl-accent tab-active' : 'text-white/50 hover:text-white/80')}
              style={activeTab === tab.key ? { '--sport-accent': '#009CDC' } as React.CSSProperties : {}}>
              {tab.label}
            </button>
          ))}
        </div>
      </div>

      <div className="mx-auto max-w-5xl px-4 py-6">
        {activeTab === 'overview' && (
          <div className="grid gap-6 lg:grid-cols-3 animate-fade-in">
            <div className="lg:col-span-2 space-y-6">
              <div className="rounded-xl border border-white/10 bg-white/[0.02] p-5">
                <h3 className="mb-4 text-sm font-semibold uppercase tracking-wider text-white/40">Season Stats</h3>
                <div className="grid grid-cols-4 gap-4">
                  {[
                    { label: 'GF/G', value: teamStats.goalsFor.toFixed(1) },
                    { label: 'GA/G', value: teamStats.goalsAgainst.toFixed(1) },
                    { label: 'PP%', value: teamStats.ppPct.toFixed(1) + '%' },
                    { label: 'PK%', value: teamStats.pkPct.toFixed(1) + '%' },
                    { label: 'SOG/G', value: teamStats.shotsFor.toFixed(1) },
                    { label: 'SA/G', value: teamStats.shotsAgainst.toFixed(1) },
                    { label: 'FO%', value: teamStats.faceoffPct.toFixed(1) + '%' },
                    { label: 'CF%', value: teamStats.corsiFor.toFixed(1) + '%' },
                  ].map(s => (
                    <div key={s.label} className="text-center">
                      <p className="text-xl font-bold">{s.value}</p>
                      <p className="mt-1 text-xs text-white/40">{s.label}</p>
                    </div>
                  ))}
                </div>
              </div>

              {teamGames.length > 0 && (
                <div>
                  <h3 className="mb-3 text-sm font-semibold uppercase tracking-wider text-white/40">Recent Games</h3>
                  <div className="grid gap-3 sm:grid-cols-2">
                    {teamGames.map(g => <ScoreCard key={g.id} game={g} />)}
                  </div>
                </div>
              )}
            </div>

            <div>
              <div className="rounded-xl border border-white/10 bg-white/[0.02] p-5">
                <h3 className="mb-4 text-sm font-semibold uppercase tracking-wider text-white/40">Key Players</h3>
                <div className="space-y-3">
                  {roster.filter(p => p.position !== 'G').slice(0, 5).map(p => (
                    <div key={p.name} className="flex items-center gap-3 rounded-lg p-2 transition-colors hover:bg-white/5">
                      <div className="flex h-10 w-10 items-center justify-center rounded-full text-sm font-bold" style={{ backgroundColor: team.primaryColor + '25', color: team.primaryColor }}>
                        #{p.number}
                      </div>
                      <div className="flex-1">
                        <p className="text-sm font-medium">{p.name}</p>
                        <p className="text-xs text-white/40">{p.position}</p>
                      </div>
                      <div className="text-right">
                        <p className="text-sm font-bold">{p.p} pts</p>
                        <p className="text-xs text-white/40">{p.g}G {p.a}A</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        )}

        {activeTab === 'roster' && (
          <div className="overflow-hidden rounded-xl border border-white/10 bg-white/[0.02] animate-fade-in">
            <table className="stats-table">
              <thead>
                <tr>
                  <th>#</th>
                  <th>Name</th>
                  <th>POS</th>
                  <th>AGE</th>
                  <th className="text-right">GP</th>
                  <th className="text-right">G</th>
                  <th className="text-right">A</th>
                  <th className="text-right">P</th>
                  <th className="text-right">+/-</th>
                </tr>
              </thead>
              <tbody>
                {roster.map(p => (
                  <tr key={p.name}>
                    <td className="font-mono text-white/40">{p.number}</td>
                    <td className="font-medium">{p.name}</td>
                    <td className="text-white/60">{p.position}</td>
                    <td className="text-white/60">{p.age}</td>
                    <td className="text-right">{p.gp}</td>
                    <td className="text-right font-bold">{p.g}</td>
                    <td className="text-right">{p.a}</td>
                    <td className="text-right font-bold">{p.p}</td>
                    <td className={cn('text-right', p.plusMinus > 0 ? 'text-green-400' : p.plusMinus < 0 ? 'text-red-400' : 'text-white/40')}>
                      {p.plusMinus > 0 ? '+' : ''}{p.plusMinus}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

        {activeTab === 'schedule' && (
          <div className="space-y-3 animate-fade-in">
            {teamGames.length === 0 ? (
              <p className="py-8 text-center text-white/40">No games found</p>
            ) : (
              teamGames.map(g => <ScoreCard key={g.id} game={g} />)
            )}
          </div>
        )}

        {activeTab === 'stats' && (
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 animate-fade-in">
            {[
              { label: 'Goals For / Game', value: teamStats.goalsFor.toFixed(2), rank: '#2' },
              { label: 'Goals Against / Game', value: teamStats.goalsAgainst.toFixed(2), rank: '#4' },
              { label: 'Shots For / Game', value: teamStats.shotsFor.toFixed(1), rank: '#6' },
              { label: 'Shots Against / Game', value: teamStats.shotsAgainst.toFixed(1), rank: '#8' },
              { label: 'Power Play %', value: teamStats.ppPct.toFixed(1) + '%', rank: '#3' },
              { label: 'Penalty Kill %', value: teamStats.pkPct.toFixed(1) + '%', rank: '#5' },
              { label: 'Faceoff %', value: teamStats.faceoffPct.toFixed(1) + '%', rank: '#7' },
              { label: 'Corsi For %', value: teamStats.corsiFor.toFixed(1) + '%', rank: '#4' },
              { label: 'Fenwick For %', value: teamStats.fenwickFor.toFixed(1) + '%', rank: '#5' },
              { label: 'xGF', value: teamStats.xGoalsFor.toFixed(2), rank: '#3' },
              { label: 'Hits / Game', value: teamStats.hitsPerGame.toFixed(1), rank: '#10' },
              { label: 'Blocks / Game', value: teamStats.blocksPerGame.toFixed(1), rank: '#9' },
            ].map(s => (
              <div key={s.label} className="rounded-xl border border-white/10 bg-white/[0.02] p-4">
                <div className="flex items-start justify-between">
                  <p className="text-xs font-medium uppercase tracking-wider text-white/40">{s.label}</p>
                  <span className="rounded-full bg-nhl-accent/10 px-2 py-0.5 text-xs font-bold text-nhl-accent">{s.rank}</span>
                </div>
                <p className="mt-2 text-3xl font-black">{s.value}</p>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
