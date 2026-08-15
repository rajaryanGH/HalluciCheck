'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import {
  ArrowRight,
  XCircle,
  CheckCircle,
  HelpCircle,
  AlertTriangle,
} from 'lucide-react';
import Badge from '@/components/ui/Badge';
import ConfidenceBar from '@/components/ui/ConfidenceBar';

type Verdict = 'verified' | 'hallucinated' | 'uncertain' | 'disputed';

interface Claim {
  claim: string;
  verdict: string;
  confidence: number;
}

interface RelatedClaimsProps {
  currentClaim?: Claim;
}

const verdictIcons = {
  verified: CheckCircle,
  hallucinated: XCircle,
  uncertain: HelpCircle,
  disputed: AlertTriangle,
};

function normalizeVerdict(verdict: string): Verdict {
  const value = verdict.toLowerCase();

  if (value === 'true' || value === 'verified') {
    return 'verified';
  }

  if (value === 'false' || value === 'hallucinated') {
    return 'hallucinated';
  }

  if (value === 'partially true') {
    return 'disputed';
  }

  return 'uncertain';
}

export default function RelatedClaims({
  currentClaim,
}: RelatedClaimsProps) {
  const [claims, setClaims] = useState<Claim[]>([]);

  useEffect(() => {
    const stored = localStorage.getItem('analysisResult');

    if (!stored) {
      return;
    }

    try {
      const data = JSON.parse(stored);
      setClaims(data.claims ?? []);
    } catch (error) {
      console.error('Failed to load related claims:', error);
    }
  }, []);

  const relatedClaims = claims.filter(
    (claim) => claim.claim !== currentClaim?.claim
  );

  return (
    <div className="card-elevated p-5">
      <div className="flex items-center justify-between mb-4">
        <div>
          <h3 className="text-sm font-semibold text-foreground">
            Related Claims
          </h3>

          <p className="text-xs text-muted-foreground mt-0.5">
            Other claims from the same submission
          </p>
        </div>

        <Link
          href="/analysis-results"
          className="flex items-center gap-1 text-xs text-primary hover:underline font-medium"
        >
          View all {claims.length} claims
          <ArrowRight size={12} />
        </Link>
      </div>

      {relatedClaims.length === 0 ? (
        <p className="text-sm text-muted-foreground">
          No other claims available.
        </p>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
          {relatedClaims.slice(0, 4).map((claim, index) => {
            const verdict = normalizeVerdict(claim.verdict);
            const VerdictIcon = verdictIcons[verdict];

            return (
              <Link
                key={`${claim.claim}-${index}`}
                href="/claim-detail"
                onClick={() => {
                  const originalIndex = claims.findIndex(
                    (item) => item.claim === claim.claim
                  );

                  localStorage.setItem(
                    'selectedClaimIndex',
                    String(originalIndex)
                  );
                }}
                className="group flex flex-col gap-2.5 p-3.5 rounded-xl border border-border hover:border-primary/30 hover:bg-secondary/30 transition-all duration-150"
              >
                <div className="flex items-center justify-between">
                  <span className="text-xs text-muted-foreground font-medium">
                    Claim #{claims.findIndex((item) => item.claim === claim.claim) + 1}
                  </span>

                  <Badge variant={verdict} size="sm">
                    <VerdictIcon size={9} />
                    {verdict.charAt(0).toUpperCase() + verdict.slice(1)}
                  </Badge>
                </div>

                <p className="text-xs text-foreground leading-relaxed line-clamp-3">
                  {claim.claim}
                </p>

                <ConfidenceBar
                  score={claim.confidence}
                  height="sm"
                />

                <div className="flex items-center justify-end">
                  <span className="text-xs text-primary group-hover:underline font-medium flex items-center gap-0.5">
                    View detail
                    <ArrowRight size={10} />
                  </span>
                </div>
              </Link>
            );
          })}
        </div>
      )}
    </div>
  );
}