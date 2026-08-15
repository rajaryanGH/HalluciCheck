import React from 'react';
import CountUp from "react-countup";
import { ShieldAlert } from 'lucide-react';

interface RiskProps {
  risk: {
    score: number;
    level: string;
  };
}

export default function RiskScoreHero({ risk }: RiskProps) {
  const { score, level } = risk;
  const barColor =
    score >= 70
      ? "bg-red-500"
      : score >= 40
      ? "bg-yellow-500"
      : "bg-green-500";
  return (
    <div className="card-elevated-lg p-6">
      <div className="flex items-center gap-3 mb-4">
        <ShieldAlert className="text-primary" size={28} />
        <div>
          <h2 className="text-xl font-bold">Overall Risk</h2>
          <p className="text-muted-foreground">{level}</p>
        </div>
      </div>

      <h1 className="text-5xl font-bold mb-4">
  <CountUp
    end={score}
    duration={1.5}
    suffix="%"
  />{" "}
  hallucination rate
</h1>

      <div className="w-full h-4 bg-muted rounded-full overflow-hidden">
        <div
            className={barColor + " h-full rounded-full transition-all duration-1000 ease-out"}
            style={{ width: `${score}%` }}
         />
      </div>
    </div>
  );
}