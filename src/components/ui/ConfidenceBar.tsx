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
