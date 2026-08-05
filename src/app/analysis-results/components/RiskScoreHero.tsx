import React from 'react';
import { ShieldAlert } from 'lucide-react';

export default function RiskScoreHero() {
  const riskLevel = 'High';
  const score = 36;

  return (
    <div className="h-full card-elevated gradient-danger-bg p-5 flex flex-col items-center justify-center text-center gap-3 rounded-xl min-h-[160px]">
      <div className="w-10 h-10 rounded-full bg-white/20 flex items-center justify-center">
        <ShieldAlert size={20} className="text-white" />
      </div>
      <div>
        <p className="text-xs font-medium text-white/70 uppercase tracking-widest mb-1">Overall Risk</p>
        <p className="text-hero-metric text-white leading-none">{riskLevel}</p>
        <p className="text-sm text-white/80 mt-1">
          <span className="font-bold text-white">{score}%</span> hallucination rate
        </p>
      </div>
      <div className="w-full bg-white/20 rounded-full h-1.5">
        <div className="h-full rounded-full bg-white" style={{ width: `${score}%` }} />
      </div>
      <p className="text-xs text-white/60">4 of 11 claims flagged</p>
    </div>
  );
}