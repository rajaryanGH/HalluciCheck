import React from 'react';
import { AlertCircle } from 'lucide-react';
import Badge from '@/components/ui/Badge';

export default function ClaimVerdictPanel() {
  const confidence = 47;

  return (
    <div className="card-elevated p-6 border-l-4 border-disputed">
      <div className="flex flex-col sm:flex-row sm:items-start gap-4">
        {/* Claim text */}
        <div className="flex-1">
          <div className="flex items-center gap-2 mb-3">
            <Badge variant="disputed" size="md">
              <AlertCircle size={11} />
              Disputed
            </Badge>
            <span className="text-xs text-muted-foreground">Claim #6 · Category: Technology</span>
          </div>
          <blockquote className="text-base font-medium text-foreground leading-relaxed border-l-2 border-disputed pl-4 italic">
            &ldquo;Google achieved quantum supremacy in 2019 using a 72-qubit processor called Sycamore.&rdquo;
          </blockquote>
          <p className="text-xs text-muted-foreground mt-3 flex items-center gap-1.5">
            <AlertCircle size={12} className="text-disputed" />
            Contains a factual error in qubit count and disputed scientific claim
          </p>
        </div>

        {/* Confidence gauge */}
        <div className="shrink-0 flex flex-col items-center gap-2 p-4 bg-[var(--disputed-bg)] rounded-xl border border-[#ddd6fe] min-w-[120px]">
          <div className="relative w-16 h-16">
            <svg viewBox="0 0 64 64" className="w-full h-full -rotate-90">
              <circle cx="32" cy="32" r="26" fill="none" stroke="var(--border)" strokeWidth="6" />
              <circle
                cx="32"
                cy="32"
                r="26"
                fill="none"
                stroke="var(--disputed)"
                strokeWidth="6"
                strokeDasharray={`${(confidence / 100) * 163} 163`}
                strokeLinecap="round"
              />
            </svg>
            <div className="absolute inset-0 flex items-center justify-center">
              <span className="text-sm font-bold text-disputed tabular-nums">{confidence}%</span>
            </div>
          </div>
          <p className="text-xs font-medium text-disputed text-center">Confidence</p>
          <p className="text-xs text-muted-foreground text-center">8 sources consulted</p>
        </div>
      </div>
    </div>
  );
}