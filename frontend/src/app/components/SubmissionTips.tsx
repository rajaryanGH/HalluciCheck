import React from 'react';
import { Lightbulb, CheckCircle2 } from 'lucide-react';

const tips = [
  { id: 'tip-1', text: 'Include the full AI response — partial text may miss context that affects claim accuracy.' },
  { id: 'tip-2', text: 'Specify the domain (e.g., "medical research") to improve source matching.' },
  { id: 'tip-3', text: 'Use Deep Research mode for academic or professional-grade verification.' },
  { id: 'tip-4', text: 'Claims with specific numbers, dates, or named citations are most likely to be hallucinated.' },
];

export default function SubmissionTips() {
  return (
    <div className="card-elevated p-5 bg-primary/5 border-primary/20">
      <div className="flex items-center gap-2 mb-3">
        <Lightbulb size={16} className="text-primary" />
        <h3 className="text-sm font-semibold text-primary">Tips for Better Results</h3>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
        {tips?.map((tip) => (
          <div key={tip?.id} className="flex items-start gap-2">
            <CheckCircle2 size={14} className="text-primary mt-0.5 shrink-0" />
            <p className="text-xs text-secondary-foreground leading-relaxed">{tip?.text}</p>
          </div>
        ))}
      </div>
    </div>
  );
}