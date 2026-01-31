'use client';

import React from 'react';
import Link from 'next/link';
import { Game } from '@/types';
import { cn, formatTime } from '@/lib/utils';

interface ScoreCardProps {
  game: Game;
}

export function ScoreCard({ game }: ScoreCardProps) {
  const isLive = game.status === 'live';
  const isFinal = game.status === 'final';
  const isScheduled = game.status === 'scheduled';
  const homeWinning = game.score.home > game.score.away;
  const awayWinning = game.score.away > game.score.home;

  return (
    <Link href={`/${game.sport}/game/${game.id}`}>
      <div className="score-card group cursor-pointer p-4">
        {/* Status Bar */}
        <div className="mb-3 flex items-center justify-between">
          <div className="flex items-center gap-2">
            {isLive && (
              <span className="live-badge">
                <span className="live-dot" />
                LIVE
              </span>
            )}
            {isFinal && (
              <span className="rounded-full bg-white/10 px-2.5 py-0.5 text-xs font-semibold text-white/60">
                {game.statusDetail}
              </span>
            )}
            {isScheduled && (
              <span className="text-xs font-medium text-white/50">
                {formatTime(game.startTime)}
              </span>
            )}
          </div>
          {isLive && (
            <span className="text-xs font-mono font-medium text-white/50">
              {game.periodLabel} {game.clock}
            </span>
          )}
          {game.broadcast && (
            <span className="text-xs text-white/30">{game.broadcast}</span>
          )}
        </div>

        {/* Away Team */}
        <div className={cn(
          'flex items-center justify-between py-2 transition-opacity',
          isFinal && !awayWinning && 'opacity-50'
        )}>
          <div className="flex items-center gap-3">
            <div
              className="flex h-10 w-10 items-center justify-center rounded-lg text-xs font-black"
              style={{ backgroundColor: game.awayTeam.primaryColor + '30', color: game.awayTeam.primaryColor }}
            >
              {game.awayTeam.abbreviation}
            </div>
            <div>
              <p className="text-sm font-semibold">{game.awayTeam.city}</p>
              <p className="text-xs text-white/50">{game.awayTeam.name}</p>
            </div>
          </div>
          <div className="text-right">
            {!isScheduled ? (
              <p className={cn(
                'text-2xl font-bold tabular-nums',
                awayWinning && isLive && 'text-green-400'
              )}>
                {game.score.away}
              </p>
            ) : (
              <p className="text-sm text-white/40">
                {game.awayTeam.wins}-{game.awayTeam.losses}
                {game.awayTeam.otLosses !== undefined ? `-${game.awayTeam.otLosses}` : ''}
              </p>
            )}
          </div>
        </div>

        {/* Home Team */}
        <div className={cn(
          'flex items-center justify-between py-2 transition-opacity',
          isFinal && !homeWinning && 'opacity-50'
        )}>
          <div className="flex items-center gap-3">
            <div
              className="flex h-10 w-10 items-center justify-center rounded-lg text-xs font-black"
              style={{ backgroundColor: game.homeTeam.primaryColor + '30', color: game.homeTeam.primaryColor }}
            >
              {game.homeTeam.abbreviation}
            </div>
            <div>
              <p className="text-sm font-semibold">{game.homeTeam.city}</p>
              <p className="text-xs text-white/50">{game.homeTeam.name}</p>
            </div>
          </div>
          <div className="text-right">
            {!isScheduled ? (
              <p className={cn(
                'text-2xl font-bold tabular-nums',
                homeWinning && isLive && 'text-green-400'
              )}>
                {game.score.home}
              </p>
            ) : (
              <p className="text-sm text-white/40">
                {game.homeTeam.wins}-{game.homeTeam.losses}
                {game.homeTeam.otLosses !== undefined ? `-${game.homeTeam.otLosses}` : ''}
              </p>
            )}
          </div>
        </div>

        {/* Venue */}
        <div className="mt-2 border-t border-white/5 pt-2">
          <p className="text-xs text-white/30">{game.venue}</p>
        </div>
      </div>
    </Link>
  );
}
