import React from 'react';
import { AlertCircle } from 'lucide-react';
import Badge from '@/components/ui/Badge';

interface ClaimVerdictPanelProps {
  claim: {
    claim: string;
    verdict: string;
    confidence: number;
    reason: string;
    sources: {
      title: string;
      url: string;
    }[];
  };
}

export default function ClaimVerdictPanel({
  claim,
}: ClaimVerdictPanelProps) {
  const confidence = claim.confidence;

  const verdict = claim.verdict.toLowerCase();

  const isFalse = verdict === 'false' || verdict === 'hallucinated';
  const isTrue = verdict === 'true' || verdict === 'verified';

  const badgeVariant = isFalse
    ? 'hallucinated'
    : isTrue
      ? 'verified'
      : 'disputed';

  const verdictLabel = isFalse
    ? 'Hallucinated'
    : isTrue
      ? 'Verified'
      : claim.verdict;

  return (
    <div
      className={`card-elevated p-6 border-l-4 ${
        isFalse
          ? 'border-hallucinated'
          : isTrue
            ? 'border-verified'
            : 'border-disputed'
      }`}
    >
      <div className="flex flex-col sm:flex-row sm:items-start gap-4">
        {/* Claim text */}
        <div className="flex-1">
          <div className="flex items-center gap-2 mb-3">
            <Badge variant={badgeVariant} size="md">
              <AlertCircle size={11} />
              {verdictLabel}
            </Badge>

            <span className="text-xs text-muted-foreground">
              Verification result
            </span>
          </div>

          <blockquote className="text-base font-medium text-foreground leading-relaxed border-l-2 border-current pl-4 italic">
            &ldquo;{claim.claim}&rdquo;
          </blockquote>

          <p className="text-xs text-muted-foreground mt-3 flex items-center gap-1.5">
            <AlertCircle size={12} />
            {claim.reason}
          </p>
        </div>

        {/* Confidence gauge */}
        <div className="shrink-0 flex flex-col items-center gap-2 p-4 bg-secondary rounded-xl border border-border min-w-[120px]">
          <div className="relative w-16 h-16">
            <svg viewBox="0 0 64 64" className="w-full h-full -rotate-90">
              <circle
                cx="32"
                cy="32"
                r="26"
                fill="none"
                stroke="var(--border)"
                strokeWidth="6"
              />

              <circle
                cx="32"
                cy="32"
                r="26"
                fill="none"
                stroke="currentColor"
                className={
                  isFalse
                    ? 'text-hallucinated'
                    : isTrue
                      ? 'text-verified'
                      : 'text-disputed'
                }
                strokeWidth="6"
                strokeDasharray={`${(confidence / 100) * 163} 163`}
                strokeLinecap="round"
              />
            </svg>

            <div className="absolute inset-0 flex items-center justify-center">
              <span className="text-sm font-bold tabular-nums">
                {confidence}%
              </span>
            </div>
          </div>

          <p className="text-xs font-medium text-center">
            Confidence
          </p>

          <p className="text-xs text-muted-foreground text-center">
            {claim.sources?.length ?? 0} sources
          </p>
        </div>
      </div>
    </div>
  );
}