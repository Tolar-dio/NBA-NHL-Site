'use client';

import React from 'react';
import { StatInsight } from '@/types';
import { cn } from '@/lib/utils';

interface InsightCardProps {
  insight: StatInsight;
  compact?: boolean;
}

export function InsightCard({ insight, compact = false }: InsightCardProps) {
  const severityClass = {
    extraordinary: 'insight-extraordinary',
    significant: 'insight-significant',
    notable: 'insight-notable',
  }[insight.severity];

  const typeLabel = {
    historic: 'HISTORIC',
    above_average: 'ABOVE AVG',
    below_average: 'BELOW AVG',
    milestone: 'MILESTONE',
    streak: 'STREAK',
    record: 'RECORD',
    unusual: 'UNUSUAL',
  }[insight.type];

  const typeColor = {
    historic: 'text-yellow-400',
    above_average: 'text-green-400',
    below_average: 'text-red-400',
    milestone: 'text-purple-400',
    streak: 'text-blue-400',
    record: 'text-yellow-400',
    unusual: 'text-orange-400',
  }[insight.type];

  const severityIcon = {
    extraordinary: '🔥',
    significant: '📊',
    notable: '📝',
  }[insight.severity];

  if (compact) {
    return (
      <div className={cn('rounded-lg p-3', severityClass)}>
        <div className="flex items-start gap-2">
          <span className="text-sm">{severityIcon}</span>
          <div>
            <div className="flex items-center gap-2">
              <span className={cn('text-xs font-bold uppercase tracking-wider', typeColor)}>
                {typeLabel}
              </span>
              {insight.playerName && (
                <span className="text-xs text-white/50">{insight.playerName}</span>
              )}
            </div>
            <p className="mt-1 text-sm text-white/80">{insight.context}</p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className={cn('rounded-xl p-4', severityClass)}>
      <div className="flex items-start gap-3">
        <div className="mt-0.5 text-lg">{severityIcon}</div>
        <div className="flex-1">
          <div className="flex items-center gap-3">
            <span className={cn('text-xs font-bold uppercase tracking-wider', typeColor)}>
              {typeLabel}
            </span>
            <span className="text-xs text-white/40">
              {insight.stat}: {insight.value}
            </span>
          </div>

          {insight.playerName && (
            <p className="mt-1 text-sm font-semibold text-white">
              {insight.playerName}
              {insight.teamName && <span className="font-normal text-white/50"> | {insight.teamName}</span>}
            </p>
          )}

          <p className="mt-2 text-sm leading-relaxed text-white/80">
            {insight.writeup}
          </p>

          <div className="mt-2 flex items-center gap-4">
            <span className="text-xs text-white/40">{insight.comparison}</span>
          </div>
        </div>
      </div>
    </div>
  );
}
