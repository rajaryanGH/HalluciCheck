'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import { Loader2, FileSearch } from 'lucide-react';

import AppLayout from '@/components/AppLayout';
import ResultsHeader from '@/app/analysis-results/components/ResultsHeader';
import RiskScoreHero from '@/app/analysis-results/components/RiskScoreHero';
import MetricCards from '@/app/analysis-results/components/MetricCards';
import ClaimsTable from '@/app/analysis-results/components/ClaimsTable';
import VerificationSummaryTable from '@/app/analysis-results/components/VerificationSummaryTable';

export default function AnalysisResultsPage() {
  const [data, setData] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const stored = localStorage.getItem('analysisResult');

    console.log('Stored:', stored);

    if (stored) {
      setData(JSON.parse(stored));
    }

    setLoading(false);
  }, []);

  console.log('Data:', data);

  // Loading State
  if (loading) {
    return (
      <AppLayout>
        <div className="flex min-h-[60vh] items-center justify-center">
          <div className="flex flex-col items-center gap-4">
            <Loader2 className="h-10 w-10 animate-spin text-primary" />
            <p className="text-sm text-muted-foreground">
              Loading analysis...
            </p>
          </div>
        </div>
      </AppLayout>
    );
  }

  // Empty State
  if (!data) {
    return (
      <AppLayout>
        <div className="flex min-h-[60vh] items-center justify-center px-6">
          <div className="max-w-md rounded-2xl border border-border bg-card p-8 text-center shadow-sm">
            <FileSearch className="mx-auto mb-4 h-12 w-12 text-primary" />

            <h2 className="text-xl font-semibold text-foreground">
              No Analysis Found
            </h2>

            <p className="mt-2 text-sm text-muted-foreground">
              Run an analysis first to view your results.
            </p>

            <Link
              href="/"
              className="mt-6 inline-flex items-center rounded-lg bg-primary px-4 py-2 text-white hover:opacity-90 transition"
            >
              Go Back
            </Link>
          </div>
        </div>
      </AppLayout>
    );
  }

  // Results
  return (
    <AppLayout>
      <div className="space-y-6">
        <ResultsHeader />

        <RiskScoreHero risk={data.risk} />

        <MetricCards
          totalClaims={data.total_claims}
          falseClaims={data.false_claims}
        />

        <VerificationSummaryTable claims={data.claims} />

        <ClaimsTable claims={data.claims} />
      </div>
    </AppLayout>
  );
}