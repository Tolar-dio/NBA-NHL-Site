'use client';

import React, { useState } from 'react';
import { useParams } from 'next/navigation';
import Link from 'next/link';
import { nbaGames, nbaBoxScores, nbaPlayByPlay } from '@/data/mock-games';
import { generateNBAGameInsights } from '@/lib/insights';
import { InsightCard } from '@/components/shared/InsightCard';
import { cn, formatPct } from '@/lib/utils';
import { NBAPlayerGameStats, NBATeamGameStats } from '@/types';

type Tab = 'boxscore' | 'playbyplay' | 'insights' | 'teamstats';

export default function NBAGamePage() {
  const { id } = useParams<{ id: string }>();
  const [activeTab, setActiveTab] = useState<Tab>('boxscore');
  const game = nbaGames.find(g => g.id === id);
  const boxScore = nbaBoxScores[id as string];
  const plays = nbaPlayByPlay[id as string] || [];

  if (!game) {
    return (
      <div className="flex min-h-screen items-center justify-center theme-nba">
        <div className="text-center">
          <p className="text-2xl font-bold">Game not found</p>
          <Link href="/" className="mt-4 text-nba-accent hover:underline">Back to scores</Link>
        </div>
      </div>
    );
  }

  const insights = boxScore ? generateNBAGameInsights(boxScore) : [];
  const isLive = game.status === 'live';
  const isFinal = game.status === 'final';

  const tabs: { key: Tab; label: string }[] = [
    { key: 'boxscore', label: 'Box Score' },
    { key: 'playbyplay', label: 'Play-by-Play' },
    { key: 'insights', label: `Insights${insights.length > 0 ? ` (${insights.length})` : ''}` },
    { key: 'teamstats', label: 'Team Stats' },
  ];

  return (
    <div className="min-h-screen theme-nba nba-court-bg">
      {/* Game Header */}
      <div className="relative overflow-hidden border-b border-white/10 bg-gradient-to-br from-nba-primary/30 via-surface-950 to-nba-secondary/20">
        {/* Court decoration */}
        <div className="pointer-events-none absolute inset-0">
          <div className="absolute left-1/2 top-1/2 h-[300px] w-[300px] -translate-x-1/2 -translate-y-1/2 rounded-full border border-nba-accent/8" />
          <div className="absolute left-1/2 top-1/2 h-[150px] w-[150px] -translate-x-1/2 -translate-y-1/2 rounded-full border border-nba-accent/8" />
        </div>

        <div className="relative mx-auto max-w-5xl px-4 py-8">
          <div className="flex items-center justify-between">
            {/* Away Team */}
            <div className="flex flex-1 flex-col items-center">
              <Link href={`/nba/team/${game.awayTeam.id}`} className="group text-center">
                <div
                  className="mx-auto mb-3 flex h-20 w-20 items-center justify-center rounded-2xl text-2xl font-black transition-transform group-hover:scale-110"
                  style={{ backgroundColor: game.awayTeam.primaryColor + '30', color: game.awayTeam.primaryColor }}
                >
                  {game.awayTeam.abbreviation}
                </div>
                <p className="text-lg font-bold">{game.awayTeam.city}</p>
                <p className="text-sm text-white/50">{game.awayTeam.name}</p>
                <p className="mt-1 text-xs text-white/30">{game.awayTeam.wins}-{game.awayTeam.losses}</p>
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
                          <p className="font-medium text-white/20">Q{i + 1}</p>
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
              <Link href={`/nba/team/${game.homeTeam.id}`} className="group text-center">
                <div
                  className="mx-auto mb-3 flex h-20 w-20 items-center justify-center rounded-2xl text-2xl font-black transition-transform group-hover:scale-110"
                  style={{ backgroundColor: game.homeTeam.primaryColor + '30', color: game.homeTeam.primaryColor }}
                >
                  {game.homeTeam.abbreviation}
                </div>
                <p className="text-lg font-bold">{game.homeTeam.city}</p>
                <p className="text-sm text-white/50">{game.homeTeam.name}</p>
                <p className="mt-1 text-xs text-white/30">{game.homeTeam.wins}-{game.homeTeam.losses}</p>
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
                  ? 'text-nba-accent tab-active'
                  : 'text-white/50 hover:text-white/80'
              )}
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
            <BoxScoreTable
              title={game.awayTeam.fullName}
              players={boxScore.awayPlayerStats}
              teamColor={game.awayTeam.primaryColor}
            />
            <BoxScoreTable
              title={game.homeTeam.fullName}
              players={boxScore.homePlayerStats}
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
                    play.isScoring ? 'bg-nba-accent/10 border border-nba-accent/20' : 'hover:bg-white/5'
                  )}
                >
                  <div className="w-16 shrink-0 text-right">
                    <span className="text-xs font-mono text-white/40">Q{play.period}</span>
                    <span className="ml-1 text-xs font-mono text-white/60">{play.time}</span>
                  </div>
                  {play.isScoring && play.scoreAway !== undefined && (
                    <div className="w-16 shrink-0 rounded-md bg-white/10 px-2 py-0.5 text-center text-xs font-bold tabular-nums">
                      {play.scoreAway} - {play.scoreHome}
                    </div>
                  )}
                  <div className="flex-1">
                    <span className={cn(
                      'text-xs font-bold',
                      play.teamAbbr ? '' : 'text-white/40'
                    )} style={play.teamAbbr ? { color: game.homeTeam.abbreviation === play.teamAbbr ? game.homeTeam.primaryColor : game.awayTeam.primaryColor } : {}}>
                      {play.teamAbbr || ''}
                    </span>
                    <p className="text-sm text-white/80">{play.description}</p>
                  </div>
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
            <TeamStatsComparison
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

function BoxScoreTable({ title, players, teamColor }: {
  title: string;
  players: NBAPlayerGameStats[];
  teamColor: string;
}) {
  return (
    <div className="overflow-hidden rounded-xl border border-white/10 bg-white/[0.02]">
      <div className="border-b border-white/10 px-4 py-3" style={{ backgroundColor: teamColor + '15' }}>
        <h3 className="text-sm font-bold" style={{ color: teamColor }}>{title}</h3>
      </div>
      <div className="overflow-x-auto custom-scrollbar">
        <table className="stats-table">
          <thead>
            <tr>
              <th className="sticky left-0 bg-surface-950 min-w-[160px]">Player</th>
              <th className="text-right">MIN</th>
              <th className="text-right">PTS</th>
              <th className="text-right">REB</th>
              <th className="text-right">AST</th>
              <th className="text-right">STL</th>
              <th className="text-right">BLK</th>
              <th className="text-right">TO</th>
              <th className="text-right">FG</th>
              <th className="text-right">3PT</th>
              <th className="text-right">FT</th>
              <th className="text-right">+/-</th>
            </tr>
          </thead>
          <tbody>
            {players.map((p) => (
              <tr key={p.playerId}>
                <td className="sticky left-0 bg-surface-950">
                  <Link href={`/nba/player/${p.playerId}`} className="hover:text-nba-accent">
                    <span className="font-medium">{p.playerName}</span>
                    <span className="ml-2 text-xs text-white/30">{p.position}</span>
                  </Link>
                </td>
                <td className="text-right font-mono text-xs">{p.minutes}</td>
                <td className="text-right font-bold">{p.points}</td>
                <td className="text-right">{p.rebounds}</td>
                <td className="text-right">{p.assists}</td>
                <td className="text-right">{p.steals}</td>
                <td className="text-right">{p.blocks}</td>
                <td className="text-right text-white/60">{p.turnovers}</td>
                <td className="text-right text-xs">
                  {p.fieldGoalsMade}-{p.fieldGoalsAttempted}
                  <span className="ml-1 text-white/40">({formatPct(p.fieldGoalPct)})</span>
                </td>
                <td className="text-right text-xs">
                  {p.threePointersMade}-{p.threePointersAttempted}
                </td>
                <td className="text-right text-xs">
                  {p.freeThrowsMade}-{p.freeThrowsAttempted}
                </td>
                <td className={cn(
                  'text-right font-mono text-xs',
                  p.plusMinus > 0 ? 'text-green-400' : p.plusMinus < 0 ? 'text-red-400' : 'text-white/40'
                )}>
                  {p.plusMinus > 0 ? '+' : ''}{p.plusMinus}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

function TeamStatsComparison({ homeTeam, awayTeam, homeStats, awayStats, homeColor, awayColor }: {
  homeTeam: string;
  awayTeam: string;
  homeStats: NBATeamGameStats;
  awayStats: NBATeamGameStats;
  homeColor: string;
  awayColor: string;
}) {
  const stats = [
    { label: 'Field Goal %', home: homeStats.fieldGoalPct, away: awayStats.fieldGoalPct, format: (v: number) => formatPct(v) },
    { label: '3-Point %', home: homeStats.threePointPct, away: awayStats.threePointPct, format: (v: number) => formatPct(v) },
    { label: 'Free Throw %', home: homeStats.freeThrowPct, away: awayStats.freeThrowPct, format: (v: number) => formatPct(v) },
    { label: 'Rebounds', home: homeStats.rebounds, away: awayStats.rebounds, format: (v: number) => v.toString() },
    { label: 'Assists', home: homeStats.assists, away: awayStats.assists, format: (v: number) => v.toString() },
    { label: 'Steals', home: homeStats.steals, away: awayStats.steals, format: (v: number) => v.toString() },
    { label: 'Blocks', home: homeStats.blocks, away: awayStats.blocks, format: (v: number) => v.toString() },
    { label: 'Turnovers', home: homeStats.turnovers, away: awayStats.turnovers, format: (v: number) => v.toString(), lowerBetter: true },
    { label: 'Points in Paint', home: homeStats.pointsInPaint, away: awayStats.pointsInPaint, format: (v: number) => v.toString() },
    { label: 'Fast Break Pts', home: homeStats.fastBreakPoints, away: awayStats.fastBreakPoints, format: (v: number) => v.toString() },
    { label: 'Bench Points', home: homeStats.benchPoints, away: awayStats.benchPoints, format: (v: number) => v.toString() },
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
              <span className={cn('text-sm font-semibold tabular-nums', awayBetter && 'text-white')} style={awayBetter ? { color: awayColor } : {}}>
                {stat.format(stat.away)}
              </span>
              <span className="text-xs text-white/40">{stat.label}</span>
              <span className={cn('text-sm font-semibold tabular-nums', homeBetter && 'text-white')} style={homeBetter ? { color: homeColor } : {}}>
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
