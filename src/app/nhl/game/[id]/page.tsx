'use client';

import React, { useState } from 'react';
import { useParams } from 'next/navigation';
import Link from 'next/link';
import { nhlGames, nhlBoxScores, nhlPlayByPlay } from '@/data/mock-games';
import { generateNHLGameInsights } from '@/lib/insights';
import { InsightCard } from '@/components/shared/InsightCard';
import { cn } from '@/lib/utils';
import { NHLSkaterGameStats, NHLGoalieGameStats, NHLTeamGameStats } from '@/types';

type Tab = 'boxscore' | 'playbyplay' | 'insights' | 'teamstats';

export default function NHLGamePage() {
  const { id } = useParams<{ id: string }>();
  const [activeTab, setActiveTab] = useState<Tab>('boxscore');
  const game = nhlGames.find(g => g.id === id);
  const boxScore = nhlBoxScores[id as string];
  const plays = nhlPlayByPlay[id as string] || [];

  if (!game) {
    return (
      <div className="flex min-h-screen items-center justify-center theme-nhl">
        <div className="text-center">
          <p className="text-2xl font-bold">Game not found</p>
          <Link href="/" className="mt-4 text-nhl-accent hover:underline">Back to scores</Link>
        </div>
      </div>
    );
  }

  const insights = boxScore ? generateNHLGameInsights(boxScore) : [];
  const isLive = game.status === 'live';
  const isFinal = game.status === 'final';

  const tabs: { key: Tab; label: string }[] = [
    { key: 'boxscore', label: 'Box Score' },
    { key: 'playbyplay', label: 'Play-by-Play' },
    { key: 'insights', label: `Insights${insights.length > 0 ? ` (${insights.length})` : ''}` },
    { key: 'teamstats', label: 'Team Stats' },
  ];

  return (
    <div className="min-h-screen theme-nhl nhl-rink-bg">
      {/* Game Header */}
      <div className="relative overflow-hidden border-b border-white/10 bg-gradient-to-br from-nhl-dark via-surface-950 to-nhl-accent/10">
        {/* Rink decoration */}
        <div className="pointer-events-none absolute inset-0">
          <div className="absolute left-1/2 top-1/2 h-[250px] w-[250px] -translate-x-1/2 -translate-y-1/2 rounded-full border-2 border-nhl-accent/8" />
          <div className="absolute left-1/4 top-1/2 h-[120px] w-[120px] -translate-x-1/2 -translate-y-1/2 rounded-full border border-red-500/8" />
          <div className="absolute right-1/4 top-1/2 h-[120px] w-[120px] translate-x-1/2 -translate-y-1/2 rounded-full border border-red-500/8" />
          <div className="absolute left-1/2 top-0 bottom-0 w-0.5 bg-red-500/5" />
        </div>

        <div className="relative mx-auto max-w-5xl px-4 py-8">
          <div className="flex items-center justify-between">
            {/* Away Team */}
            <div className="flex flex-1 flex-col items-center">
              <Link href={`/nhl/team/${game.awayTeam.id}`} className="group text-center">
                <div
                  className="mx-auto mb-3 flex h-20 w-20 items-center justify-center rounded-2xl text-2xl font-black transition-transform group-hover:scale-110"
                  style={{ backgroundColor: game.awayTeam.primaryColor + '30', color: game.awayTeam.primaryColor }}
                >
                  {game.awayTeam.abbreviation}
                </div>
                <p className="text-lg font-bold">{game.awayTeam.city}</p>
                <p className="text-sm text-white/50">{game.awayTeam.name}</p>
                <p className="mt-1 text-xs text-white/30">
                  {game.awayTeam.wins}-{game.awayTeam.losses}-{game.awayTeam.otLosses}
                </p>
              </Link>
            </div>

            {/* Score */}
            <div className="flex flex-col items-center px-8">
              {game.status === 'scheduled' ? (
                <div className="text-center">
                  <p className="text-3xl font-bold text-white/50">vs</p>
                  <p className="mt-2 text-sm text-white/40">{game.statusDetail}</p>
                </div>
              ) : (
                <>
                  <div className="flex items-baseline gap-6">
                    <span className={cn(
                      'text-5xl font-black tabular-nums',
                      isFinal && game.score.away < game.score.home && 'opacity-40'
                    )}>
                      {game.score.away}
                    </span>
                    <span className="text-xl text-white/20">-</span>
                    <span className={cn(
                      'text-5xl font-black tabular-nums',
                      isFinal && game.score.home < game.score.away && 'opacity-40'
                    )}>
                      {game.score.home}
                    </span>
                  </div>

                  {isLive && (
                    <div className="mt-3 flex items-center gap-2">
                      <span className="live-badge">
                        <span className="live-dot" />
                        LIVE
                      </span>
                      <span className="text-sm font-mono text-white/60">
                        {game.periodLabel} - {game.clock}
                      </span>
                    </div>
                  )}

                  {isFinal && (
                    <p className="mt-3 text-sm font-semibold text-white/50">{game.statusDetail}</p>
                  )}

                  {/* Period scores */}
                  {boxScore && (
                    <div className="mt-4 flex gap-4 text-xs text-white/40">
                      {boxScore.awayScoreByPeriod.map((s, i) => (
                        <div key={i} className="text-center">
                          <p className="font-medium text-white/20">{i < 3 ? `P${i + 1}` : 'OT'}</p>
                          <p className="mt-1">{boxScore.awayScoreByPeriod[i]} - {boxScore.homeScoreByPeriod[i]}</p>
                        </div>
                      ))}
                    </div>
                  )}
                </>
              )}
            </div>

            {/* Home Team */}
            <div className="flex flex-1 flex-col items-center">
              <Link href={`/nhl/team/${game.homeTeam.id}`} className="group text-center">
                <div
                  className="mx-auto mb-3 flex h-20 w-20 items-center justify-center rounded-2xl text-2xl font-black transition-transform group-hover:scale-110"
                  style={{ backgroundColor: game.homeTeam.primaryColor + '30', color: game.homeTeam.primaryColor }}
                >
                  {game.homeTeam.abbreviation}
                </div>
                <p className="text-lg font-bold">{game.homeTeam.city}</p>
                <p className="text-sm text-white/50">{game.homeTeam.name}</p>
                <p className="mt-1 text-xs text-white/30">
                  {game.homeTeam.wins}-{game.homeTeam.losses}-{game.homeTeam.otLosses}
                </p>
              </Link>
            </div>
          </div>

          <p className="mt-4 text-center text-xs text-white/30">{game.venue} | {game.broadcast}</p>
        </div>
      </div>

      {/* Tabs */}
      <div className="border-b border-white/10 bg-surface-950/50 backdrop-blur-sm">
        <div className="mx-auto flex max-w-5xl gap-0 px-4">
          {tabs.map(tab => (
            <button
              key={tab.key}
              onClick={() => setActiveTab(tab.key)}
              className={cn(
                'relative px-5 py-3.5 text-sm font-medium transition-colors',
                activeTab === tab.key
                  ? 'text-nhl-accent tab-active'
                  : 'text-white/50 hover:text-white/80'
              )}
              style={activeTab === tab.key ? { '--sport-accent': '#009CDC' } as React.CSSProperties : {}}
            >
              {tab.label}
            </button>
          ))}
        </div>
      </div>

      {/* Tab Content */}
      <div className="mx-auto max-w-5xl px-4 py-6">
        {activeTab === 'boxscore' && boxScore && (
          <div className="space-y-8 animate-fade-in">
            <SkaterTable
              title={game.awayTeam.fullName}
              skaters={boxScore.awaySkaterStats}
              goalies={boxScore.awayGoalieStats}
              teamColor={game.awayTeam.primaryColor}
            />
            <SkaterTable
              title={game.homeTeam.fullName}
              skaters={boxScore.homeSkaterStats}
              goalies={boxScore.homeGoalieStats}
              teamColor={game.homeTeam.primaryColor}
            />
          </div>
        )}

        {activeTab === 'playbyplay' && (
          <div className="space-y-2 animate-fade-in">
            {plays.length === 0 ? (
              <p className="py-8 text-center text-white/40">No play-by-play data available</p>
            ) : (
              plays.map(play => (
                <div
                  key={play.id}
                  className={cn(
                    'flex items-start gap-4 rounded-lg p-3 transition-colors',
                    play.isScoring ? 'bg-nhl-accent/10 border border-nhl-accent/20' : '',
                    play.isPenalty ? 'bg-yellow-500/10 border border-yellow-500/20' : '',
                    !play.isScoring && !play.isPenalty ? 'hover:bg-white/5' : ''
                  )}
                >
                  <div className="w-16 shrink-0 text-right">
                    <span className="text-xs font-mono text-white/40">P{play.period}</span>
                    <span className="ml-1 text-xs font-mono text-white/60">{play.time}</span>
                  </div>
                  {play.isScoring && play.scoreAway !== undefined && (
                    <div className="w-16 shrink-0 rounded-md bg-white/10 px-2 py-0.5 text-center text-xs font-bold tabular-nums">
                      {play.scoreAway} - {play.scoreHome}
                    </div>
                  )}
                  {play.isPenalty && (
                    <div className="w-16 shrink-0 rounded-md bg-yellow-500/20 px-2 py-0.5 text-center text-xs font-bold text-yellow-400">
                      PEN
                    </div>
                  )}
                  <div className="flex-1">
                    {play.teamAbbr && (
                      <span
                        className="text-xs font-bold"
                        style={{ color: game.homeTeam.abbreviation === play.teamAbbr ? game.homeTeam.primaryColor : game.awayTeam.primaryColor }}
                      >
                        {play.teamAbbr}
                      </span>
                    )}
                    <p className="text-sm text-white/80">{play.description}</p>
                  </div>
                  {play.isScoring && (
                    <div className="shrink-0">
                      <span className="text-lg">🚨</span>
                    </div>
                  )}
                </div>
              ))
            )}
          </div>
        )}

        {activeTab === 'insights' && (
          <div className="space-y-4 animate-fade-in">
            {insights.length === 0 ? (
              <p className="py-8 text-center text-white/40">No insights available for this game</p>
            ) : (
              <>
                <p className="text-sm text-white/50">
                  Statistical analysis comparing performance to league averages and historical benchmarks.
                </p>
                {insights.map(insight => (
                  <InsightCard key={insight.id} insight={insight} />
                ))}
              </>
            )}
          </div>
        )}

        {activeTab === 'teamstats' && boxScore && (
          <div className="animate-fade-in">
            <NHLTeamStatsComparison
              homeTeam={game.homeTeam.abbreviation}
              awayTeam={game.awayTeam.abbreviation}
              homeStats={boxScore.homeTeamStats}
              awayStats={boxScore.awayTeamStats}
              homeColor={game.homeTeam.primaryColor}
              awayColor={game.awayTeam.primaryColor}
            />
          </div>
        )}

        {!boxScore && activeTab !== 'playbyplay' && (
          <div className="py-12 text-center">
            <p className="text-lg text-white/40">
              {game.status === 'scheduled'
                ? 'Game has not started yet. Stats will be available once the game begins.'
                : 'Box score data is being loaded...'}
            </p>
          </div>
        )}
      </div>
    </div>
  );
}

function SkaterTable({ title, skaters, goalies, teamColor }: {
  title: string;
  skaters: NHLSkaterGameStats[];
  goalies: NHLGoalieGameStats[];
  teamColor: string;
}) {
  return (
    <div className="space-y-4">
      {/* Skaters */}
      <div className="overflow-hidden rounded-xl border border-white/10 bg-white/[0.02]">
        <div className="border-b border-white/10 px-4 py-3" style={{ backgroundColor: teamColor + '15' }}>
          <h3 className="text-sm font-bold" style={{ color: teamColor }}>{title} - Skaters</h3>
        </div>
        <div className="overflow-x-auto custom-scrollbar">
          <table className="stats-table">
            <thead>
              <tr>
                <th className="sticky left-0 bg-surface-950 min-w-[160px]">Player</th>
                <th className="text-right">TOI</th>
                <th className="text-right">G</th>
                <th className="text-right">A</th>
                <th className="text-right">P</th>
                <th className="text-right">+/-</th>
                <th className="text-right">SOG</th>
                <th className="text-right">HIT</th>
                <th className="text-right">BLK</th>
                <th className="text-right">PIM</th>
                <th className="text-right">FO%</th>
                <th className="text-right">SHF</th>
              </tr>
            </thead>
            <tbody>
              {skaters.map((p) => (
                <tr key={p.playerId}>
                  <td className="sticky left-0 bg-surface-950">
                    <Link href={`/nhl/player/${p.playerId}`} className="hover:text-nhl-accent">
                      <span className="font-medium">{p.playerName}</span>
                      <span className="ml-2 text-xs text-white/30">{p.position}</span>
                    </Link>
                  </td>
                  <td className="text-right font-mono text-xs">{p.timeOnIce}</td>
                  <td className={cn('text-right font-bold', p.goals > 0 && 'text-nhl-accent')}>{p.goals}</td>
                  <td className={cn('text-right', p.assists > 0 && 'text-nhl-accent/80')}>{p.assists}</td>
                  <td className="text-right font-bold">{p.points}</td>
                  <td className={cn(
                    'text-right font-mono text-xs',
                    p.plusMinus > 0 ? 'text-green-400' : p.plusMinus < 0 ? 'text-red-400' : 'text-white/40'
                  )}>
                    {p.plusMinus > 0 ? '+' : ''}{p.plusMinus}
                  </td>
                  <td className="text-right">{p.shots}</td>
                  <td className="text-right">{p.hits}</td>
                  <td className="text-right">{p.blockedShots}</td>
                  <td className="text-right text-white/60">{p.penaltyMinutes}</td>
                  <td className="text-right text-xs text-white/60">
                    {p.faceoffWins + p.faceoffLosses > 0 ? `${p.faceoffPct.toFixed(0)}%` : '-'}
                  </td>
                  <td className="text-right text-xs text-white/40">{p.shifts}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Goalies */}
      {goalies.length > 0 && (
        <div className="overflow-hidden rounded-xl border border-white/10 bg-white/[0.02]">
          <div className="border-b border-white/10 px-4 py-3" style={{ backgroundColor: teamColor + '15' }}>
            <h3 className="text-sm font-bold" style={{ color: teamColor }}>{title} - Goaltenders</h3>
          </div>
          <div className="overflow-x-auto custom-scrollbar">
            <table className="stats-table">
              <thead>
                <tr>
                  <th className="min-w-[160px]">Goalie</th>
                  <th className="text-right">TOI</th>
                  <th className="text-right">SA</th>
                  <th className="text-right">SV</th>
                  <th className="text-right">GA</th>
                  <th className="text-right">SV%</th>
                  <th className="text-right">ES SV%</th>
                  <th className="text-right">PP SV%</th>
                </tr>
              </thead>
              <tbody>
                {goalies.map((g) => (
                  <tr key={g.playerId}>
                    <td>
                      <Link href={`/nhl/player/${g.playerId}`} className="font-medium hover:text-nhl-accent">
                        {g.playerName}
                      </Link>
                    </td>
                    <td className="text-right font-mono text-xs">{g.timeOnIce}</td>
                    <td className="text-right">{g.shotsAgainst}</td>
                    <td className="text-right font-bold">{g.saves}</td>
                    <td className="text-right text-red-400">{g.goalsAgainst}</td>
                    <td className={cn(
                      'text-right font-bold',
                      g.savePct >= 0.930 ? 'text-green-400' : g.savePct < 0.880 ? 'text-red-400' : ''
                    )}>
                      {g.savePct.toFixed(3)}
                    </td>
                    <td className="text-right text-xs">{g.evenStrengthSavePct.toFixed(3)}</td>
                    <td className="text-right text-xs">{g.powerPlaySavePct.toFixed(3)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
}

function NHLTeamStatsComparison({ homeTeam, awayTeam, homeStats, awayStats, homeColor, awayColor }: {
  homeTeam: string;
  awayTeam: string;
  homeStats: NHLTeamGameStats;
  awayStats: NHLTeamGameStats;
  homeColor: string;
  awayColor: string;
}) {
  const stats = [
    { label: 'Goals', home: homeStats.goals, away: awayStats.goals, format: (v: number) => v.toString() },
    { label: 'Shots', home: homeStats.shots, away: awayStats.shots, format: (v: number) => v.toString() },
    { label: 'Power Play', home: homeStats.powerPlayPct, away: awayStats.powerPlayPct, format: (v: number) => v.toFixed(1) + '%' },
    { label: 'Hits', home: homeStats.hits, away: awayStats.hits, format: (v: number) => v.toString() },
    { label: 'Blocked Shots', home: homeStats.blockedShots, away: awayStats.blockedShots, format: (v: number) => v.toString() },
    { label: 'Faceoff %', home: homeStats.faceoffPct, away: awayStats.faceoffPct, format: (v: number) => v.toFixed(1) + '%' },
    { label: 'Giveaways', home: homeStats.giveaways, away: awayStats.giveaways, format: (v: number) => v.toString(), lowerBetter: true },
    { label: 'Takeaways', home: homeStats.takeaways, away: awayStats.takeaways, format: (v: number) => v.toString() },
    { label: 'Penalty Minutes', home: homeStats.penaltyMinutes, away: awayStats.penaltyMinutes, format: (v: number) => v.toString(), lowerBetter: true },
  ];

  return (
    <div className="space-y-3">
      <div className="flex items-center justify-between px-2">
        <span className="text-sm font-bold" style={{ color: awayColor }}>{awayTeam}</span>
        <span className="text-xs font-medium uppercase tracking-wider text-white/30">Team Stats</span>
        <span className="text-sm font-bold" style={{ color: homeColor }}>{homeTeam}</span>
      </div>
      {stats.map(stat => {
        const total = stat.home + stat.away;
        const homeWidth = total > 0 ? (stat.home / total) * 100 : 50;
        const awayWidth = 100 - homeWidth;
        const homeBetter = stat.lowerBetter ? stat.home < stat.away : stat.home > stat.away;
        const awayBetter = stat.lowerBetter ? stat.away < stat.home : stat.away > stat.home;

        return (
          <div key={stat.label} className="rounded-lg bg-white/[0.03] p-3">
            <div className="flex items-center justify-between">
              <span className={cn('text-sm font-semibold tabular-nums')} style={awayBetter ? { color: awayColor } : {}}>
                {stat.format(stat.away)}
              </span>
              <span className="text-xs text-white/40">{stat.label}</span>
              <span className={cn('text-sm font-semibold tabular-nums')} style={homeBetter ? { color: homeColor } : {}}>
                {stat.format(stat.home)}
              </span>
            </div>
            <div className="mt-2 flex h-1.5 gap-1 overflow-hidden rounded-full">
              <div className="rounded-full transition-all duration-500" style={{ width: `${awayWidth}%`, backgroundColor: awayColor + (awayBetter ? '' : '40') }} />
              <div className="rounded-full transition-all duration-500" style={{ width: `${homeWidth}%`, backgroundColor: homeColor + (homeBetter ? '' : '40') }} />
            </div>
          </div>
        );
      })}
    </div>
  );
}
