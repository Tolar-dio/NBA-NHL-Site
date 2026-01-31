'use client';

import React, { useState } from 'react';
import { useParams } from 'next/navigation';
import Link from 'next/link';
import { cn } from '@/lib/utils';

type Tab = 'overview' | 'gamelog' | 'splits';

// Mock player data with extensive stats
const mockPlayers: Record<string, {
  name: string; team: string; teamAbbr: string; teamColor: string; number: string;
  position: string; height: string; weight: string; age: number; experience: string;
  college: string; draft: string; birthPlace: string;
  seasonStats: { gp: number; gs: number; mpg: number; ppg: number; rpg: number; apg: number; spg: number; bpg: number; topg: number; fgPct: number; threePct: number; ftPct: number; per: number; ts: number; usg: number; ws: number; bpm: number };
  gameLog: Array<{ date: string; opp: string; result: string; min: number; pts: number; reb: number; ast: number; fg: string; threePt: string; ft: string; plusMinus: number }>;
}> = {
  'donovan-mitchell': {
    name: 'Donovan Mitchell', team: 'Cleveland Cavaliers', teamAbbr: 'CLE', teamColor: '#860038',
    number: '45', position: 'Shooting Guard', height: '6\'1"', weight: '215 lbs', age: 28,
    experience: '7th Season', college: 'Louisville', draft: '2017 R1 Pick 13',
    birthPlace: 'Elmsford, NY',
    seasonStats: { gp: 50, gs: 50, mpg: 34.2, ppg: 24.2, rpg: 4.5, apg: 5.1, spg: 1.4, bpg: 0.3, topg: 2.8, fgPct: 47.8, threePct: 37.6, ftPct: 85.2, per: 22.4, ts: 58.6, usg: 28.4, ws: 7.2, bpm: 4.8 },
    gameLog: [
      { date: 'Today', opp: 'vs BOS', result: 'In Progress', min: 28, pts: 28, reb: 4, ast: 6, fg: '10-18', threePt: '4-8', ft: '4-4', plusMinus: 8 },
      { date: 'Jan 28', opp: 'vs MIL', result: 'W 118-105', min: 36, pts: 32, reb: 5, ast: 7, fg: '12-22', threePt: '4-9', ft: '4-5', plusMinus: 14 },
      { date: 'Jan 26', opp: '@ CHI', result: 'W 112-98', min: 34, pts: 22, reb: 3, ast: 5, fg: '8-16', threePt: '3-7', ft: '3-4', plusMinus: 16 },
      { date: 'Jan 24', opp: 'vs NYK', result: 'W 108-102', min: 38, pts: 28, reb: 6, ast: 4, fg: '10-20', threePt: '4-8', ft: '4-4', plusMinus: 8 },
      { date: 'Jan 22', opp: '@ IND', result: 'L 104-110', min: 36, pts: 20, reb: 4, ast: 8, fg: '7-18', threePt: '2-8', ft: '4-6', plusMinus: -6 },
    ],
  },
  'jayson-tatum': {
    name: 'Jayson Tatum', team: 'Boston Celtics', teamAbbr: 'BOS', teamColor: '#007A33',
    number: '0', position: 'Small Forward', height: '6\'8"', weight: '210 lbs', age: 26,
    experience: '7th Season', college: 'Duke', draft: '2017 R1 Pick 3',
    birthPlace: 'St. Louis, MO',
    seasonStats: { gp: 48, gs: 48, mpg: 36.1, ppg: 27.1, rpg: 8.3, apg: 4.9, spg: 1.1, bpg: 0.6, topg: 3.0, fgPct: 46.2, threePct: 35.8, ftPct: 83.4, per: 24.1, ts: 57.8, usg: 30.2, ws: 7.8, bpm: 5.6 },
    gameLog: [
      { date: 'Today', opp: '@ CLE', result: 'In Progress', min: 30, pts: 26, reb: 7, ast: 5, fg: '10-20', threePt: '3-9', ft: '3-4', plusMinus: -4 },
      { date: 'Jan 28', opp: 'vs PHI', result: 'W 122-108', min: 34, pts: 30, reb: 8, ast: 6, fg: '11-20', threePt: '4-8', ft: '4-4', plusMinus: 18 },
    ],
  },
  'jalen-brunson': {
    name: 'Jalen Brunson', team: 'New York Knicks', teamAbbr: 'NYK', teamColor: '#006BB6',
    number: '11', position: 'Point Guard', height: '6\'2"', weight: '190 lbs', age: 28,
    experience: '6th Season', college: 'Villanova', draft: '2018 R2 Pick 33',
    birthPlace: 'New Brunswick, NJ',
    seasonStats: { gp: 50, gs: 50, mpg: 35.8, ppg: 28.4, rpg: 3.8, apg: 7.2, spg: 0.9, bpg: 0.2, topg: 2.4, fgPct: 49.2, threePct: 40.1, ftPct: 84.6, per: 25.8, ts: 60.2, usg: 32.1, ws: 8.4, bpm: 6.2 },
    gameLog: [
      { date: 'Today', opp: 'vs MIL', result: 'W 112-105', min: 38, pts: 34, reb: 4, ast: 9, fg: '13-24', threePt: '4-8', ft: '4-4', plusMinus: 12 },
    ],
  },
};

export default function NBAPlayerPage() {
  const { id } = useParams<{ id: string }>();
  const [activeTab, setActiveTab] = useState<Tab>('overview');
  const player = mockPlayers[id as string];

  if (!player) {
    return (
      <div className="flex min-h-screen items-center justify-center theme-nba">
        <div className="text-center">
          <p className="text-2xl font-bold">Player not found</p>
          <p className="mt-2 text-white/50">ID: {id}</p>
          <Link href="/" className="mt-4 block text-nba-accent hover:underline">Back to scores</Link>
        </div>
      </div>
    );
  }

  const tabs: { key: Tab; label: string }[] = [
    { key: 'overview', label: 'Overview' },
    { key: 'gamelog', label: 'Game Log' },
    { key: 'splits', label: 'Advanced' },
  ];

  const { seasonStats: s } = player;

  return (
    <div className="min-h-screen theme-nba nba-court-bg">
      {/* Player Header */}
      <div className="relative overflow-hidden border-b border-white/10"
        style={{ background: `linear-gradient(135deg, ${player.teamColor}25 0%, #0f172a 70%)` }}>
        <div className="relative mx-auto max-w-5xl px-4 py-10">
          <div className="flex items-start gap-6">
            <div className="flex h-28 w-28 items-center justify-center rounded-2xl text-4xl font-black" style={{ backgroundColor: player.teamColor + '30', color: player.teamColor }}>
              #{player.number}
            </div>
            <div>
              <div className="flex items-center gap-3">
                <Link href={`/nba/team/${player.teamAbbr.toLowerCase()}`} className="text-sm font-medium text-white/50 hover:text-white">
                  {player.team}
                </Link>
                <span className="text-white/20">|</span>
                <span className="text-sm text-white/50">{player.position}</span>
              </div>
              <h1 className="mt-1 text-4xl font-black">{player.name}</h1>
              <div className="mt-3 flex flex-wrap items-center gap-4 text-sm text-white/50">
                <span>{player.height} | {player.weight}</span>
                <span>Age {player.age}</span>
                <span>{player.experience}</span>
                <span>{player.college}</span>
                <span>{player.draft}</span>
              </div>
              <div className="mt-4 flex items-center gap-6">
                <div><p className="text-2xl font-black">{s.ppg}</p><p className="text-xs text-white/40">PPG</p></div>
                <div><p className="text-2xl font-black">{s.rpg}</p><p className="text-xs text-white/40">RPG</p></div>
                <div><p className="text-2xl font-black">{s.apg}</p><p className="text-xs text-white/40">APG</p></div>
                <div><p className="text-2xl font-black">{s.fgPct}%</p><p className="text-xs text-white/40">FG%</p></div>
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

      <div className="mx-auto max-w-5xl px-4 py-6">
        {activeTab === 'overview' && (
          <div className="grid gap-6 lg:grid-cols-3 animate-fade-in">
            <div className="lg:col-span-2">
              <div className="rounded-xl border border-white/10 bg-white/[0.02] p-5">
                <h3 className="mb-4 text-sm font-semibold uppercase tracking-wider text-white/40">Season Averages</h3>
                <div className="grid grid-cols-5 gap-4">
                  {[
                    { label: 'PPG', value: s.ppg }, { label: 'RPG', value: s.rpg },
                    { label: 'APG', value: s.apg }, { label: 'SPG', value: s.spg },
                    { label: 'BPG', value: s.bpg }, { label: 'MPG', value: s.mpg },
                    { label: 'FG%', value: s.fgPct }, { label: '3P%', value: s.threePct },
                    { label: 'FT%', value: s.ftPct }, { label: 'TO', value: s.topg },
                  ].map(stat => (
                    <div key={stat.label} className="text-center">
                      <p className="text-xl font-bold">{stat.value}</p>
                      <p className="mt-1 text-xs text-white/40">{stat.label}</p>
                    </div>
                  ))}
                </div>
              </div>

              <div className="mt-6 rounded-xl border border-white/10 bg-white/[0.02] p-5">
                <h3 className="mb-4 text-sm font-semibold uppercase tracking-wider text-white/40">Recent Games</h3>
                <div className="overflow-x-auto custom-scrollbar">
                  <table className="stats-table">
                    <thead>
                      <tr>
                        <th>Date</th><th>Opp</th><th>Result</th>
                        <th className="text-right">MIN</th><th className="text-right">PTS</th>
                        <th className="text-right">REB</th><th className="text-right">AST</th>
                        <th className="text-right">FG</th><th className="text-right">+/-</th>
                      </tr>
                    </thead>
                    <tbody>
                      {player.gameLog.map((g, i) => (
                        <tr key={i}>
                          <td className="text-white/60">{g.date}</td>
                          <td>{g.opp}</td>
                          <td className={cn(g.result.startsWith('W') ? 'text-green-400' : g.result.startsWith('L') ? 'text-red-400' : 'text-nba-accent')}>{g.result}</td>
                          <td className="text-right">{g.min}</td>
                          <td className="text-right font-bold">{g.pts}</td>
                          <td className="text-right">{g.reb}</td>
                          <td className="text-right">{g.ast}</td>
                          <td className="text-right text-xs">{g.fg}</td>
                          <td className={cn('text-right font-mono text-xs', g.plusMinus > 0 ? 'text-green-400' : g.plusMinus < 0 ? 'text-red-400' : '')}>
                            {g.plusMinus > 0 ? '+' : ''}{g.plusMinus}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>

            <div>
              <div className="rounded-xl border border-white/10 bg-white/[0.02] p-5">
                <h3 className="mb-4 text-sm font-semibold uppercase tracking-wider text-white/40">Bio</h3>
                <div className="space-y-3 text-sm">
                  {[
                    { label: 'Team', value: player.team },
                    { label: 'Position', value: player.position },
                    { label: 'Height', value: player.height },
                    { label: 'Weight', value: player.weight },
                    { label: 'Age', value: player.age.toString() },
                    { label: 'Born', value: player.birthPlace },
                    { label: 'Experience', value: player.experience },
                    { label: 'College', value: player.college },
                    { label: 'Draft', value: player.draft },
                  ].map(item => (
                    <div key={item.label} className="flex justify-between border-b border-white/5 pb-2">
                      <span className="text-white/40">{item.label}</span>
                      <span className="font-medium">{item.value}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Insight writeup */}
              <div className="mt-4 rounded-xl border-l-4 border-nba-accent bg-nba-accent/5 p-4">
                <p className="text-xs font-bold uppercase tracking-wider text-nba-accent">Season Context</p>
                <p className="mt-2 text-sm leading-relaxed text-white/70">
                  {player.name} is averaging {s.ppg} PPG this season, placing them in the
                  {s.ppg > 25 ? ' top tier of NBA scorers' : s.ppg > 20 ? ' upper echelon of scorers' : ' solid scoring range'}.
                  With a true shooting percentage of {s.ts}%, their scoring efficiency is
                  {s.ts > 60 ? ' elite — among the most efficient in the league' : s.ts > 56 ? ' above average for their volume' : ' respectable'}.
                  Their PER of {s.per} ranks them as a
                  {s.per > 25 ? ' MVP-caliber contributor' : s.per > 20 ? ' high-impact starter' : ' productive rotation player'}
                  {' '}this season.
                </p>
              </div>
            </div>
          </div>
        )}

        {activeTab === 'gamelog' && (
          <div className="overflow-hidden rounded-xl border border-white/10 bg-white/[0.02] animate-fade-in">
            <table className="stats-table">
              <thead>
                <tr>
                  <th>Date</th><th>Opponent</th><th>Result</th>
                  <th className="text-right">MIN</th><th className="text-right">PTS</th>
                  <th className="text-right">REB</th><th className="text-right">AST</th>
                  <th className="text-right">FG</th><th className="text-right">3PT</th>
                  <th className="text-right">FT</th><th className="text-right">+/-</th>
                </tr>
              </thead>
              <tbody>
                {player.gameLog.map((g, i) => (
                  <tr key={i}>
                    <td className="text-white/60">{g.date}</td>
                    <td>{g.opp}</td>
                    <td className={cn(g.result.startsWith('W') ? 'text-green-400' : g.result.startsWith('L') ? 'text-red-400' : 'text-nba-accent')}>{g.result}</td>
                    <td className="text-right">{g.min}</td>
                    <td className="text-right font-bold">{g.pts}</td>
                    <td className="text-right">{g.reb}</td>
                    <td className="text-right">{g.ast}</td>
                    <td className="text-right text-xs">{g.fg}</td>
                    <td className="text-right text-xs">{g.threePt}</td>
                    <td className="text-right text-xs">{g.ft}</td>
                    <td className={cn('text-right font-mono text-xs', g.plusMinus > 0 ? 'text-green-400' : g.plusMinus < 0 ? 'text-red-400' : '')}>
                      {g.plusMinus > 0 ? '+' : ''}{g.plusMinus}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

        {activeTab === 'splits' && (
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 animate-fade-in">
            {[
              { label: 'Player Efficiency Rating', value: s.per.toFixed(1), desc: s.per > 25 ? 'MVP Level' : s.per > 20 ? 'All-Star Level' : 'Starter Level' },
              { label: 'True Shooting %', value: s.ts.toFixed(1) + '%', desc: s.ts > 60 ? 'Elite Efficiency' : s.ts > 56 ? 'Above Average' : 'Average' },
              { label: 'Usage Rate', value: s.usg.toFixed(1) + '%', desc: s.usg > 30 ? 'Primary Option' : s.usg > 25 ? 'Key Contributor' : 'Supporting Role' },
              { label: 'Win Shares', value: s.ws.toFixed(1), desc: s.ws > 8 ? 'Elite Impact' : s.ws > 5 ? 'High Impact' : 'Moderate Impact' },
              { label: 'Box Plus/Minus', value: (s.bpm > 0 ? '+' : '') + s.bpm.toFixed(1), desc: s.bpm > 6 ? 'Superstar Impact' : s.bpm > 3 ? 'All-Star Impact' : 'Positive Impact' },
              { label: 'Games Played', value: s.gp.toString(), desc: `${s.gs} games started` },
            ].map(stat => (
              <div key={stat.label} className="rounded-xl border border-white/10 bg-white/[0.02] p-4">
                <p className="text-xs font-medium uppercase tracking-wider text-white/40">{stat.label}</p>
                <p className="mt-2 text-3xl font-black">{stat.value}</p>
                <p className="mt-1 text-xs text-nba-accent">{stat.desc}</p>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
