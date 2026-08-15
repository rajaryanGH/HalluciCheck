'use client';

import React from 'react';
import Link from 'next/link';
import { ArrowLeft, Copy, Flag, ChevronRight, ChevronLeft } from 'lucide-react';
import { toast } from 'sonner';

interface ClaimDetailHeaderProps {
  claim: {
    claim: string;
    verdict: string;
    confidence: number;
  };
}

export default function ClaimDetailHeader({ claim }: ClaimDetailHeaderProps) {
  const handleCopy = () => {
    navigator.clipboard?.writeText(claim.claim).then(() => {
      toast.success('Claim text copied to clipboard');
    });
  };

  return (
    <div>
      {/* Breadcrumb */}
      <div className="flex items-center gap-1.5 text-xs text-muted-foreground mb-4">
        <Link href="/" className="hover:text-foreground transition-colors">
          Submit
        </Link>

        <ChevronRight size={12} />

        <Link
          href="/analysis-results"
          className="hover:text-foreground transition-colors"
        >
          Analysis Results
        </Link>

        <ChevronRight size={12} />

        <span className="text-foreground font-medium">
          Claim Detail
        </span>
      </div>

      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <Link
            href="/analysis-results"
            className="p-2 rounded-lg border border-border hover:bg-secondary text-muted-foreground hover:text-foreground transition-all duration-150"
          >
            <ArrowLeft size={16} />
          </Link>

          <div>
            <h1 className="text-2xl font-semibold text-foreground">
              Claim Detail
            </h1>

            <p className="text-sm text-muted-foreground mt-0.5">
              Detailed verification result for the selected claim
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <Link
            href="/analysis-results"
            className="flex items-center gap-1.5 px-3 py-2 text-sm text-muted-foreground border border-border rounded-lg hover:bg-secondary transition-all active:scale-95"
          >
            <ChevronLeft size={14} />
            Back
          </Link>

          <button
            onClick={handleCopy}
            className="flex items-center gap-1.5 px-3 py-2 text-sm text-muted-foreground border border-border rounded-lg hover:bg-secondary transition-all active:scale-95"
          >
            <Copy size={14} />
            Copy
          </button>

          <button
            onClick={() => toast.info('Claim flagged for manual review')}
            className="flex items-center gap-1.5 px-3 py-2 text-sm text-white gradient-danger-bg rounded-lg hover:opacity-90 transition-all active:scale-95"
          >
            <Flag size={14} />
            Flag
          </button>
        </div>
      </div>

      {/* Actual claim */}
      <div className="mt-4 p-4 rounded-xl border border-border bg-secondary/30">
        <p className="text-sm text-foreground leading-relaxed">
          {claim.claim}
        </p>
      </div>
    </div>
  );
}