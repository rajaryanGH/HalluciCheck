import React from 'react';

interface ConfidenceBarProps {
  score: number; // 0–100
  showLabel?: boolean;
  height?: 'sm' | 'md';
}

function getBarColor(score: number): string {
  if (score >= 75) return 'bg-verified';
  if (score >= 50) return 'bg-uncertain';
  if (score >= 25) return 'bg-disputed';
  return 'bg-hallucinated';
}

function getTextColor(score: number): string {
  if (score >= 75) return 'text-verified';
  if (score >= 50) return 'text-uncertain';
  if (score >= 25) return 'text-disputed';
  return 'text-hallucinated';
}

export default function ConfidenceBar({ score, showLabel = true, height = 'sm' }: ConfidenceBarProps) {
  const heightClass = height === 'sm' ? 'h-1.5' : 'h-2';
  return (
    <div className="flex items-center gap-2 w-full">
      <div className={`flex-1 confidence-bar-track ${heightClass}`}>
        <div
          className={`h-full rounded-full transition-all duration-500 ${getBarColor(score)}`}
          style={{ width: `${score}%` }}
        />
      </div>
      {showLabel && (
        <span className={`text-xs font-semibold tabular-nums w-8 text-right ${getTextColor(score)}`}>
          {score}%
        </span>
      )}
    </div>
  );
}