'use client';

import React, { useState } from 'react';
import { useParams } from 'next/navigation';
import Link from 'next/link';
import { getNBATeam, nbaTeams } from '@/data/nba-teams';
import { nbaGames } from '@/data/mock-games';
import { cn } from '@/lib/utils';
import { ScoreCard } from '@/components/shared/ScoreCard';

type Tab = 'overview' | 'roster' | 'schedule' | 'stats';

// Mock roster data
function getMockRoster(teamId: string) {
  const rosters: Record<string, Array<{ name: string; number: string; position: string; age: number; height: string; ppg: number; rpg: number; apg: number }>> = {
    cle: [
      { name: 'Donovan Mitchell', number: '45', position: 'SG', age: 28, height: '6\'1"', ppg: 24.2, rpg: 4.5, apg: 5.1 },
      { name: 'Darius Garland', number: '10', position: 'PG', age: 24, height: '6\'1"', ppg: 21.8, rpg: 2.8, apg: 7.2 },
      { name: 'Evan Mobley', number: '4', position: 'PF', age: 23, height: '7\'0"', ppg: 18.4, rpg: 9.2, apg: 3.4 },
      { name: 'Jarrett Allen', number: '31', position: 'C', age: 26, height: '6\'11"', ppg: 13.8, rpg: 10.5, apg: 1.6 },
      { name: 'Max Strus', number: '1', position: 'SF', age: 28, height: '6\'5"', ppg: 10.2, rpg: 3.4, apg: 1.8 },
      { name: 'Caris LeVert', number: '3', position: 'SG', age: 29, height: '6\'6"', ppg: 12.6, rpg: 3.1, apg: 3.8 },
      { name: 'Georges Niang', number: '20', position: 'PF', age: 30, height: '6\'7"', ppg: 8.4, rpg: 2.6, apg: 1.2 },
    ],
    bos: [
      { name: 'Jayson Tatum', number: '0', position: 'SF', age: 26, height: '6\'8"', ppg: 27.1, rpg: 8.3, apg: 4.9 },
      { name: 'Jaylen Brown', number: '7', position: 'SG', age: 27, height: '6\'6"', ppg: 23.8, rpg: 5.4, apg: 3.6 },
      { name: 'Derrick White', number: '9', position: 'PG', age: 29, height: '6\'4"', ppg: 15.2, rpg: 4.2, apg: 5.1 },
      { name: 'Kristaps Porzingis', number: '8', position: 'C', age: 28, height: '7\'3"', ppg: 20.1, rpg: 7.2, apg: 1.9 },
      { name: 'Al Horford', number: '42', position: 'PF', age: 37, height: '6\'9"', ppg: 8.6, rpg: 5.8, apg: 3.2 },
    ],
  };
  return rosters[teamId] || rosters.cle;
}

// Mock team stats
function getTeamSeasonStats() {
  return {
    ppg: 114.8,
    oppPpg: 108.2,
    rpg: 45.6,
    apg: 27.4,
    spg: 8.2,
    bpg: 5.1,
    topg: 13.4,
    fgPct: 49.2,
    threePct: 38.4,
    ftPct: 79.8,
    pace: 99.6,
    offRtg: 117.2,
    defRtg: 110.4,
    netRtg: 6.8,
  };
}

export default function NBATeamPage() {
  const { id } = useParams<{ id: string }>();
  const [activeTab, setActiveTab] = useState<Tab>('overview');
  const team = getNBATeam(id as string);

  if (!team) {
    return (
      <div className="flex min-h-screen items-center justify-center theme-nba">
        <div className="text-center">
          <p className="text-2xl font-bold">Team not found</p>
          <Link href="/nba/team" className="mt-4 text-nba-accent hover:underline">Back to teams</Link>
        </div>
      </div>
    );
  }

  const teamGames = nbaGames.filter(g => g.homeTeam.id === id || g.awayTeam.id === id);
  const roster = getMockRoster(id as string);
  const teamStats = getTeamSeasonStats();

  const tabs: { key: Tab; label: string }[] = [
    { key: 'overview', label: 'Overview' },
    { key: 'roster', label: 'Roster' },
    { key: 'schedule', label: 'Schedule' },
    { key: 'stats', label: 'Team Stats' },
  ];

  return (
    <div className="min-h-screen theme-nba nba-court-bg">
      {/* Team Header */}
      <div
        className="relative overflow-hidden border-b border-white/10"
        style={{ background: `linear-gradient(135deg, ${team.primaryColor}30 0%, #0f172a 60%, ${team.secondaryColor}20 100%)` }}
      >
        <div className="pointer-events-none absolute inset-0">
          <div className="absolute right-0 top-0 h-[400px] w-[400px] rounded-full opacity-10" style={{ background: `radial-gradient(circle, ${team.primaryColor}, transparent)` }} />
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
                <span className="text-lg font-bold">{team.wins}-{team.losses}</span>
                <span className="text-sm text-white/40">({((team.winPct || 0) * 100).toFixed(1)}%)</span>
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
              className={cn('relative px-5 py-3.5 text-sm font-medium transition-colors', activeTab === tab.key ? 'text-nba-accent tab-active' : 'text-white/50 hover:text-white/80')}>
              {tab.label}
            </button>
          ))}
        </div>
      </div>

      {/* Content */}
      <div className="mx-auto max-w-5xl px-4 py-6">
        {activeTab === 'overview' && (
          <div className="grid gap-6 lg:grid-cols-3 animate-fade-in">
            <div className="lg:col-span-2 space-y-6">
              <div className="rounded-xl border border-white/10 bg-white/[0.02] p-5">
                <h3 className="mb-4 text-sm font-semibold uppercase tracking-wider text-white/40">Season Averages</h3>
                <div className="grid grid-cols-4 gap-4">
                  {[
                    { label: 'PPG', value: teamStats.ppg.toFixed(1) },
                    { label: 'RPG', value: teamStats.rpg.toFixed(1) },
                    { label: 'APG', value: teamStats.apg.toFixed(1) },
                    { label: 'FG%', value: teamStats.fgPct.toFixed(1) + '%' },
                    { label: 'OFF RTG', value: teamStats.offRtg.toFixed(1) },
                    { label: 'DEF RTG', value: teamStats.defRtg.toFixed(1) },
                    { label: 'NET RTG', value: (teamStats.netRtg > 0 ? '+' : '') + teamStats.netRtg.toFixed(1) },
                    { label: 'PACE', value: teamStats.pace.toFixed(1) },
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
                  {roster.slice(0, 5).map(p => (
                    <div key={p.name} className="flex items-center gap-3 rounded-lg p-2 transition-colors hover:bg-white/5">
                      <div className="flex h-10 w-10 items-center justify-center rounded-full text-sm font-bold" style={{ backgroundColor: team.primaryColor + '25', color: team.primaryColor }}>
                        #{p.number}
                      </div>
                      <div className="flex-1">
                        <p className="text-sm font-medium">{p.name}</p>
                        <p className="text-xs text-white/40">{p.position} | {p.height}</p>
                      </div>
                      <div className="text-right">
                        <p className="text-sm font-bold">{p.ppg}</p>
                        <p className="text-xs text-white/40">PPG</p>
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
                  <th>HT</th>
                  <th className="text-right">PPG</th>
                  <th className="text-right">RPG</th>
                  <th className="text-right">APG</th>
                </tr>
              </thead>
              <tbody>
                {roster.map(p => (
                  <tr key={p.name}>
                    <td className="font-mono text-white/40">{p.number}</td>
                    <td className="font-medium">{p.name}</td>
                    <td className="text-white/60">{p.position}</td>
                    <td className="text-white/60">{p.age}</td>
                    <td className="text-white/60">{p.height}</td>
                    <td className="text-right font-bold">{p.ppg}</td>
                    <td className="text-right">{p.rpg}</td>
                    <td className="text-right">{p.apg}</td>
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
              { label: 'Points Per Game', value: teamStats.ppg.toFixed(1), rank: '#3' },
              { label: 'Opp Points Per Game', value: teamStats.oppPpg.toFixed(1), rank: '#8' },
              { label: 'Rebounds Per Game', value: teamStats.rpg.toFixed(1), rank: '#5' },
              { label: 'Assists Per Game', value: teamStats.apg.toFixed(1), rank: '#2' },
              { label: 'Steals Per Game', value: teamStats.spg.toFixed(1), rank: '#6' },
              { label: 'Blocks Per Game', value: teamStats.bpg.toFixed(1), rank: '#4' },
              { label: 'Field Goal %', value: teamStats.fgPct.toFixed(1) + '%', rank: '#4' },
              { label: 'Three Point %', value: teamStats.threePct.toFixed(1) + '%', rank: '#7' },
              { label: 'Free Throw %', value: teamStats.ftPct.toFixed(1) + '%', rank: '#10' },
              { label: 'Offensive Rating', value: teamStats.offRtg.toFixed(1), rank: '#2' },
              { label: 'Defensive Rating', value: teamStats.defRtg.toFixed(1), rank: '#9' },
              { label: 'Net Rating', value: (teamStats.netRtg > 0 ? '+' : '') + teamStats.netRtg.toFixed(1), rank: '#3' },
            ].map(s => (
              <div key={s.label} className="rounded-xl border border-white/10 bg-white/[0.02] p-4">
                <div className="flex items-start justify-between">
                  <p className="text-xs font-medium uppercase tracking-wider text-white/40">{s.label}</p>
                  <span className="rounded-full bg-nba-accent/10 px-2 py-0.5 text-xs font-bold text-nba-accent">{s.rank}</span>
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
