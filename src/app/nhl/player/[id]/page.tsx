'use client';

import React, { useState } from 'react';
import { useParams } from 'next/navigation';
import Link from 'next/link';
import { cn } from '@/lib/utils';

type Tab = 'overview' | 'gamelog' | 'advanced';

const mockPlayers: Record<string, {
  name: string; team: string; teamAbbr: string; teamColor: string; number: string;
  position: string; height: string; weight: string; age: number; experience: string;
  birthPlace: string; draft: string; shoots: string;
  seasonStats: { gp: number; g: number; a: number; p: number; plusMinus: number; pim: number; shots: number; shootPct: number; toi: string; ppg: number; ppp: number; shg: number; gwg: number; hits: number; blocks: number; foPct: number };
  gameLog: Array<{ date: string; opp: string; result: string; toi: string; g: number; a: number; p: number; plusMinus: number; sog: number; hits: number; blk: number; pim: number }>;
}> = {
  'alex-ovechkin': {
    name: 'Alex Ovechkin', team: 'Washington Capitals', teamAbbr: 'WSH', teamColor: '#C8102E',
    number: '8', position: 'Left Wing', height: '6\'3"', weight: '236 lbs', age: 39,
    experience: '19th Season', birthPlace: 'Moscow, Russia', draft: '2004 R1 Pick 1', shoots: 'Right',
    seasonStats: { gp: 48, g: 32, a: 20, p: 52, plusMinus: 14, pim: 28, shots: 248, shootPct: 12.9, toi: '18:30', ppg: 12, ppp: 18, shg: 1, gwg: 5, hits: 124, blocks: 18, foPct: 0 },
    gameLog: [
      { date: 'Today', opp: 'vs CAR', result: 'In Progress', toi: '18:45', g: 1, a: 1, p: 2, plusMinus: 2, sog: 5, hits: 3, blk: 0, pim: 0 },
      { date: 'Jan 28', opp: '@ PIT', result: 'W 4-2', toi: '19:00', g: 2, a: 0, p: 2, plusMinus: 2, sog: 6, hits: 4, blk: 0, pim: 2 },
      { date: 'Jan 26', opp: 'vs NJD', result: 'W 3-1', toi: '18:15', g: 1, a: 1, p: 2, plusMinus: 1, sog: 4, hits: 2, blk: 1, pim: 0 },
      { date: 'Jan 24', opp: '@ NYR', result: 'W 5-3', toi: '17:30', g: 1, a: 0, p: 1, plusMinus: 0, sog: 5, hits: 3, blk: 0, pim: 0 },
      { date: 'Jan 22', opp: 'vs FLA', result: 'W 2-1', toi: '19:15', g: 0, a: 1, p: 1, plusMinus: 1, sog: 3, hits: 2, blk: 0, pim: 0 },
    ],
  },
  'kyle-connor': {
    name: 'Kyle Connor', team: 'Winnipeg Jets', teamAbbr: 'WPG', teamColor: '#041E42',
    number: '81', position: 'Left Wing', height: '6\'1"', weight: '182 lbs', age: 27,
    experience: '7th Season', birthPlace: 'Shelby Township, MI', draft: '2015 R1 Pick 17', shoots: 'Left',
    seasonStats: { gp: 50, g: 31, a: 22, p: 53, plusMinus: 16, pim: 12, shots: 195, shootPct: 15.9, toi: '19:45', ppg: 10, ppp: 16, shg: 0, gwg: 4, hits: 42, blocks: 14, foPct: 0 },
    gameLog: [
      { date: 'Today', opp: 'vs COL', result: 'W 4-3', toi: '20:15', g: 2, a: 1, p: 3, plusMinus: 2, sog: 6, hits: 1, blk: 0, pim: 0 },
    ],
  },
  'nathan-mackinnon': {
    name: 'Nathan MacKinnon', team: 'Colorado Avalanche', teamAbbr: 'COL', teamColor: '#6F263D',
    number: '29', position: 'Center', height: '6\'0"', weight: '200 lbs', age: 29,
    experience: '11th Season', birthPlace: 'Cole Harbour, NS', draft: '2013 R1 Pick 1', shoots: 'Right',
    seasonStats: { gp: 50, g: 28, a: 49, p: 77, plusMinus: 18, pim: 22, shots: 215, shootPct: 13.0, toi: '21:30', ppg: 8, ppp: 28, shg: 1, gwg: 6, hits: 38, blocks: 12, foPct: 52.4 },
    gameLog: [
      { date: 'Today', opp: '@ WPG', result: 'L 3-4', toi: '22:00', g: 1, a: 2, p: 3, plusMinus: 0, sog: 5, hits: 1, blk: 0, pim: 0 },
    ],
  },
  'connor-hellebuyck': {
    name: 'Connor Hellebuyck', team: 'Winnipeg Jets', teamAbbr: 'WPG', teamColor: '#041E42',
    number: '37', position: 'Goaltender', height: '6\'4"', weight: '207 lbs', age: 31,
    experience: '9th Season', birthPlace: 'Commerce, MI', draft: '2012 R5 Pick 130', shoots: 'Left',
    seasonStats: { gp: 38, g: 0, a: 0, p: 0, plusMinus: 0, pim: 2, shots: 0, shootPct: 0, toi: '60:00', ppg: 0, ppp: 0, shg: 0, gwg: 0, hits: 0, blocks: 0, foPct: 0 },
    gameLog: [
      { date: 'Today', opp: 'vs COL', result: 'W 4-3', toi: '60:00', g: 0, a: 0, p: 0, plusMinus: 0, sog: 33, hits: 0, blk: 0, pim: 0 },
    ],
  },
};

export default function NHLPlayerPage() {
  const { id } = useParams<{ id: string }>();
  const [activeTab, setActiveTab] = useState<Tab>('overview');
  const player = mockPlayers[id as string];

  if (!player) {
    return (
      <div className="flex min-h-screen items-center justify-center theme-nhl">
        <div className="text-center">
          <p className="text-2xl font-bold">Player not found</p>
          <p className="mt-2 text-white/50">ID: {id}</p>
          <Link href="/" className="mt-4 block text-nhl-accent hover:underline">Back to scores</Link>
        </div>
      </div>
    );
  }

  const tabs: { key: Tab; label: string }[] = [
    { key: 'overview', label: 'Overview' },
    { key: 'gamelog', label: 'Game Log' },
    { key: 'advanced', label: 'Advanced' },
  ];

  const { seasonStats: s } = player;
  const isGoalie = player.position === 'Goaltender';

  return (
    <div className="min-h-screen theme-nhl nhl-rink-bg">
      {/* Player Header */}
      <div className="relative overflow-hidden border-b border-white/10"
        style={{ background: `linear-gradient(135deg, ${player.teamColor}25 0%, #0f172a 70%)` }}>
        <div className="pointer-events-none absolute inset-0">
          <div className="absolute right-20 top-1/2 h-[200px] w-[200px] -translate-y-1/2 rounded-full border border-white/5" />
        </div>
        <div className="relative mx-auto max-w-5xl px-4 py-10">
          <div className="flex items-start gap-6">
            <div className="flex h-28 w-28 items-center justify-center rounded-2xl text-4xl font-black" style={{ backgroundColor: player.teamColor + '30', color: player.teamColor }}>
              #{player.number}
            </div>
            <div>
              <div className="flex items-center gap-3">
                <Link href={`/nhl/team/${player.teamAbbr.toLowerCase()}`} className="text-sm font-medium text-white/50 hover:text-white">
                  {player.team}
                </Link>
                <span className="text-white/20">|</span>
                <span className="text-sm text-white/50">{player.position}</span>
                <span className="text-white/20">|</span>
                <span className="text-sm text-white/50">Shoots {player.shoots}</span>
              </div>
              <h1 className="mt-1 text-4xl font-black">{player.name}</h1>
              <div className="mt-3 flex flex-wrap items-center gap-4 text-sm text-white/50">
                <span>{player.height} | {player.weight}</span>
                <span>Age {player.age}</span>
                <span>{player.experience}</span>
                <span>{player.birthPlace}</span>
              </div>
              <div className="mt-4 flex items-center gap-6">
                {isGoalie ? (
                  <>
                    <div><p className="text-2xl font-black">{s.gp}</p><p className="text-xs text-white/40">GP</p></div>
                    <div><p className="text-2xl font-black">.912</p><p className="text-xs text-white/40">SV%</p></div>
                    <div><p className="text-2xl font-black">2.48</p><p className="text-xs text-white/40">GAA</p></div>
                    <div><p className="text-2xl font-black">4</p><p className="text-xs text-white/40">SO</p></div>
                  </>
                ) : (
                  <>
                    <div><p className="text-2xl font-black">{s.g}</p><p className="text-xs text-white/40">G</p></div>
                    <div><p className="text-2xl font-black">{s.a}</p><p className="text-xs text-white/40">A</p></div>
                    <div><p className="text-2xl font-black">{s.p}</p><p className="text-xs text-white/40">PTS</p></div>
                    <div><p className="text-2xl font-black">{s.plusMinus > 0 ? '+' : ''}{s.plusMinus}</p><p className="text-xs text-white/40">+/-</p></div>
                  </>
                )}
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
            <div className="lg:col-span-2">
              <div className="rounded-xl border border-white/10 bg-white/[0.02] p-5">
                <h3 className="mb-4 text-sm font-semibold uppercase tracking-wider text-white/40">Season Stats</h3>
                <div className="grid grid-cols-5 gap-4">
                  {(isGoalie ? [
                    { label: 'GP', value: s.gp }, { label: 'W', value: '24' },
                    { label: 'L', value: '10' }, { label: 'OTL', value: '4' },
                    { label: 'SV%', value: '.912' }, { label: 'GAA', value: '2.48' },
                    { label: 'SO', value: '4' }, { label: 'SA', value: '1180' },
                    { label: 'SV', value: '1076' }, { label: 'TOI', value: s.toi },
                  ] : [
                    { label: 'GP', value: s.gp }, { label: 'G', value: s.g },
                    { label: 'A', value: s.a }, { label: 'P', value: s.p },
                    { label: '+/-', value: (s.plusMinus > 0 ? '+' : '') + s.plusMinus },
                    { label: 'PIM', value: s.pim }, { label: 'SOG', value: s.shots },
                    { label: 'SH%', value: s.shootPct + '%' }, { label: 'TOI/G', value: s.toi },
                    { label: 'PPG', value: s.ppg },
                  ]).map(stat => (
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
                        <th>Date</th><th>Opp</th><th>Result</th><th className="text-right">TOI</th>
                        <th className="text-right">G</th><th className="text-right">A</th><th className="text-right">P</th>
                        <th className="text-right">+/-</th><th className="text-right">SOG</th><th className="text-right">HIT</th>
                      </tr>
                    </thead>
                    <tbody>
                      {player.gameLog.map((g, i) => (
                        <tr key={i}>
                          <td className="text-white/60">{g.date}</td>
                          <td>{g.opp}</td>
                          <td className={cn(g.result.startsWith('W') ? 'text-green-400' : g.result.startsWith('L') ? 'text-red-400' : 'text-nhl-accent')}>{g.result}</td>
                          <td className="text-right font-mono text-xs">{g.toi}</td>
                          <td className={cn('text-right font-bold', g.g > 0 && 'text-nhl-accent')}>{g.g}</td>
                          <td className="text-right">{g.a}</td>
                          <td className="text-right font-bold">{g.p}</td>
                          <td className={cn('text-right font-mono text-xs', g.plusMinus > 0 ? 'text-green-400' : g.plusMinus < 0 ? 'text-red-400' : '')}>
                            {g.plusMinus > 0 ? '+' : ''}{g.plusMinus}
                          </td>
                          <td className="text-right">{g.sog}</td>
                          <td className="text-right">{g.hits}</td>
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
                    { label: 'Shoots', value: player.shoots },
                    { label: 'Height', value: player.height },
                    { label: 'Weight', value: player.weight },
                    { label: 'Age', value: player.age.toString() },
                    { label: 'Born', value: player.birthPlace },
                    { label: 'Experience', value: player.experience },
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
              <div className="mt-4 rounded-xl border-l-4 border-nhl-accent bg-nhl-accent/5 p-4">
                <p className="text-xs font-bold uppercase tracking-wider text-nhl-accent">Season Context</p>
                <p className="mt-2 text-sm leading-relaxed text-white/70">
                  {isGoalie ? (
                    `${player.name} has been a workhorse in net with ${s.gp} games played. Their .912 save percentage is above the league average of .907, indicating solid goaltending. With 4 shutouts, they've demonstrated the ability to completely lock down opposing offenses on multiple occasions.`
                  ) : (
                    `${player.name} has ${s.p} points in ${s.gp} games (${(s.p / s.gp).toFixed(2)} P/GP), ` +
                    (s.p / s.gp > 1.2 ? 'putting them on an elite pace that ranks among the league leaders. ' : s.p / s.gp > 0.8 ? 'a strong offensive pace. ' : 'a solid contribution. ') +
                    `With ${s.g} goals on ${s.shots} shots (${s.shootPct}% SH%), ` +
                    (s.shootPct > 14 ? `their shooting percentage is well above the league average, indicating either elite finishing or a potentially unsustainable hot streak.` : `their shooting percentage is in line with career norms.`) +
                    (s.gwg > 3 ? ` Notably, ${s.gwg} game-winning goals show clutch performance when it matters most.` : '')
                  )}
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
                  <th>Date</th><th>Opponent</th><th>Result</th><th className="text-right">TOI</th>
                  <th className="text-right">G</th><th className="text-right">A</th><th className="text-right">P</th>
                  <th className="text-right">+/-</th><th className="text-right">SOG</th><th className="text-right">HIT</th>
                  <th className="text-right">BLK</th><th className="text-right">PIM</th>
                </tr>
              </thead>
              <tbody>
                {player.gameLog.map((g, i) => (
                  <tr key={i}>
                    <td className="text-white/60">{g.date}</td>
                    <td>{g.opp}</td>
                    <td className={cn(g.result.startsWith('W') ? 'text-green-400' : g.result.startsWith('L') ? 'text-red-400' : 'text-nhl-accent')}>{g.result}</td>
                    <td className="text-right font-mono text-xs">{g.toi}</td>
                    <td className={cn('text-right font-bold', g.g > 0 && 'text-nhl-accent')}>{g.g}</td>
                    <td className="text-right">{g.a}</td>
                    <td className="text-right font-bold">{g.p}</td>
                    <td className={cn('text-right font-mono text-xs', g.plusMinus > 0 ? 'text-green-400' : g.plusMinus < 0 ? 'text-red-400' : '')}>
                      {g.plusMinus > 0 ? '+' : ''}{g.plusMinus}
                    </td>
                    <td className="text-right">{g.sog}</td>
                    <td className="text-right">{g.hits}</td>
                    <td className="text-right">{g.blk}</td>
                    <td className="text-right text-white/60">{g.pim}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

        {activeTab === 'advanced' && (
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 animate-fade-in">
            {(isGoalie ? [
              { label: 'Games Played', value: s.gp.toString(), desc: 'Starting goaltender' },
              { label: 'Quality Starts', value: '28', desc: '73.7% quality start rate' },
              { label: 'Goals Saved Above Expected', value: '+12.4', desc: 'Elite goaltending' },
              { label: 'High-Danger Save %', value: '.842', desc: 'Above league average' },
              { label: 'Rebound Control', value: '.680', desc: 'Strong rebound management' },
              { label: 'Goals Against Avg', value: '2.48', desc: 'Top 10 in the league' },
            ] : [
              { label: 'Goals', value: s.g.toString(), desc: s.g > 30 ? 'Elite goal scorer' : s.g > 20 ? 'Top-line scorer' : 'Contributing scorer' },
              { label: 'Points', value: s.p.toString(), desc: `${(s.p / s.gp).toFixed(2)} points per game` },
              { label: 'Shooting %', value: s.shootPct + '%', desc: s.shootPct > 14 ? 'Well above average (11.5%)' : 'Near league average' },
              { label: 'Power Play Points', value: s.ppp.toString(), desc: `${s.ppg} PPG, ${s.ppp - s.ppg} PPA` },
              { label: 'Game-Winning Goals', value: s.gwg.toString(), desc: s.gwg > 4 ? 'Clutch performer' : 'Solid in key moments' },
              { label: 'Shots', value: s.shots.toString(), desc: `${(s.shots / s.gp).toFixed(1)} SOG/game` },
            ]).map(stat => (
              <div key={stat.label} className="rounded-xl border border-white/10 bg-white/[0.02] p-4">
                <p className="text-xs font-medium uppercase tracking-wider text-white/40">{stat.label}</p>
                <p className="mt-2 text-3xl font-black">{stat.value}</p>
                <p className="mt-1 text-xs text-nhl-accent">{stat.desc}</p>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
