import React from 'react';
import Link from 'next/link';
import { ArrowRight, XCircle, CheckCircle, HelpCircle, AlertTriangle } from 'lucide-react';
import Badge from '@/components/ui/Badge';
import ConfidenceBar from '@/components/ui/ConfidenceBar';

type Verdict = 'verified' | 'hallucinated' | 'uncertain' | 'disputed';

const relatedClaims = [
  {
    id: 'rel-claim-002',
    index: 2,
    text: "IBM\'s 1000-qubit quantum processor achieved quantum supremacy over classical computers in 2023.",
    verdict: 'hallucinated' as Verdict,
    confidence: 12,
    icon: XCircle,
  },
  {
    id: 'rel-claim-003',
    index: 3,
    text: 'Quantum entanglement allows instantaneous communication across any distance.',
    verdict: 'hallucinated' as Verdict,
    confidence: 8,
    icon: XCircle,
  },
  {
    id: 'rel-claim-007',
    index: 7,
    text: 'Quantum error correction requires at least 1,000 physical qubits to encode a single logical qubit.',
    verdict: 'uncertain' as Verdict,
    confidence: 52,
    icon: HelpCircle,
  },
  {
    id: 'rel-claim-001',
    index: 1,
    text: 'Quantum computers use qubits that can exist in superposition of 0 and 1 simultaneously.',
    verdict: 'verified' as Verdict,
    confidence: 94,
    icon: CheckCircle,
  },
];

const verdictIcons = {
  verified: CheckCircle,
  hallucinated: XCircle,
  uncertain: HelpCircle,
  disputed: AlertTriangle,
};

export default function RelatedClaims() {
  return (
    <div className="card-elevated p-5">
      <div className="flex items-center justify-between mb-4">
        <div>
          <h3 className="text-sm font-semibold text-foreground">Related Claims</h3>
          <p className="text-xs text-muted-foreground mt-0.5">Other claims from the same submission</p>
        </div>
        <Link href="/analysis-results" className="flex items-center gap-1 text-xs text-primary hover:underline font-medium">
          View all 11 claims <ArrowRight size={12} />
        </Link>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
        {relatedClaims.map((claim) => {
          const VerdictIcon = verdictIcons[claim.verdict];
          return (
            <Link
              key={claim.id}
              href="/claim-detail"
              className="group flex flex-col gap-2.5 p-3.5 rounded-xl border border-border hover:border-primary/30 hover:bg-secondary/30 transition-all duration-150"
            >
              <div className="flex items-center justify-between">
                <span className="text-xs text-muted-foreground font-medium">Claim #{claim.index}</span>
                <Badge variant={claim.verdict} size="sm">
                  <VerdictIcon size={9} />
                  {claim.verdict.charAt(0).toUpperCase() + claim.verdict.slice(1)}
                </Badge>
              </div>
              <p className="text-xs text-foreground leading-relaxed line-clamp-3">{claim.text}</p>
              <ConfidenceBar score={claim.confidence} height="sm" />
              <div className="flex items-center justify-end">
                <span className="text-xs text-primary group-hover:underline font-medium flex items-center gap-0.5">
                  View detail <ArrowRight size={10} />
                </span>
              </div>
            </Link>
          );
        })}
      </div>
    </div>
  );
}