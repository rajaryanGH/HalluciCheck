'use client';

import React, { useEffect, useState } from 'react';
import AppLayout from '@/components/AppLayout';
import ResultsHeader from '@/app/analysis-results/components/ResultsHeader';
import RiskScoreHero from '@/app/analysis-results/components/RiskScoreHero';
import MetricCards from '@/app/analysis-results/components/MetricCards';
import ClaimsTable from '@/app/analysis-results/components/ClaimsTable';
import VerificationSummaryTable from '@/app/analysis-results/components/VerificationSummaryTable';

export default function AnalysisResultsPage() {
  const [data, setData] = useState<any>(null);
  useEffect(() => {
  const stored = localStorage.getItem("analysisResult");

  console.log("Stored:", stored);

  if (stored) {
    setData(JSON.parse(stored));
    }
  }, []);

console.log("Data:", data);

  if (!data) {
    return <div>Loading...</div>;
  }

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