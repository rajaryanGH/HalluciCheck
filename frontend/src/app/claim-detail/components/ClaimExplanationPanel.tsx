import React from 'react';
import { Info, CheckCircle } from 'lucide-react';

interface ClaimExplanationPanelProps {
  claim: {
    reason: string;
    verdict: string;
  };
}

export default function ClaimExplanationPanel({
  claim,
}: ClaimExplanationPanelProps) {
  const verdict = claim.verdict.toLowerCase();

  const isVerified =
    verdict === 'true' || verdict === 'verified';

  return (
    <div className="card-elevated p-5 flex flex-col gap-4">
      <div className="flex items-center gap-2">
        <div className="w-7 h-7 rounded-lg bg-secondary flex items-center justify-center border border-border">
          <Info size={14} className="text-muted-foreground" />
        </div>

        <div>
          <h3 className="text-sm font-semibold text-foreground">
            Why This Claim Was Classified
          </h3>

          <p className="text-xs text-muted-foreground">
            Explanation from the verification system
          </p>
        </div>
      </div>

      {/* Actual backend explanation */}
      <div className="p-4 rounded-xl border border-border bg-secondary/30">
        <p className="text-sm text-foreground leading-relaxed">
          {claim.reason}
        </p>
      </div>

      {/* Verified claims */}
      {isVerified && (
        <div className="pt-3 border-t border-border">
          <div className="flex items-center gap-2 mb-2">
            <CheckCircle size={13} className="text-verified" />
            <span className="text-xs font-semibold text-verified">
              Verification result
            </span>
          </div>

          <p className="text-xs text-secondary-foreground leading-relaxed">
            The available evidence supports this claim according to the
            verification system.
          </p>
        </div>
      )}
    </div>
  );
}