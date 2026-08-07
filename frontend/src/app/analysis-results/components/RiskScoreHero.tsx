import React from 'react';
import { ShieldAlert } from 'lucide-react';

interface RiskProps {
  risk: {
    score: number;
    level: string;
  };
}

export default function RiskScoreHero({ risk }: RiskProps) {
  const score = risk.score;
  const riskLevel = risk.level;

  return (
    <div className="card-elevated-lg p-6">
      <div className="flex items-center gap-3 mb-4">
        <ShieldAlert className="text-primary" size={28} />
        <div>
          <h2 className="text-xl font-bold">Overall Risk</h2>
          <p className="text-muted-foreground">{riskLevel}</p>
        </div>
      </div>

      <h1 className="text-5xl font-bold mb-4">
        {score}% hallucination rate
      </h1>

      <div className="w-full h-4 bg-muted rounded-full overflow-hidden">
        <div
          className="h-full rounded-full bg-white"
          style={{ width: `${score}%` }}
        />
      </div>
    </div>
  );
}