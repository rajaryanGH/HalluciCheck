import React from 'react';
import AppLayout from '@/components/AppLayout';
import ResultsHeader from '@/app/analysis-results/components/ResultsHeader';
import RiskScoreHero from '@/app/analysis-results/components/RiskScoreHero';
import MetricCards from '@/app/analysis-results/components/MetricCards';
import ClaimsTable from '@/app/analysis-results/components/ClaimsTable';
import VerificationSummaryTable from '@/app/analysis-results/components/VerificationSummaryTable';

export default function AnalysisResultsPage() {
  return (
    <AppLayout>
      <ResultsHeader />
      <div className="mt-6 flex flex-col gap-6">
        {/* Hero + Metric Cards */}
        <div className="grid grid-cols-1 lg:grid-cols-4 xl:grid-cols-5 gap-5">
          <div className="lg:col-span-1 xl:col-span-1">
            <RiskScoreHero />
          </div>
          <div className="lg:col-span-3 xl:col-span-4">
            <MetricCards />
          </div>
        </div>

        {/* Verification Summary Table (replaces charts) */}
        <VerificationSummaryTable />

        {/* Claims table */}
        <ClaimsTable />
      </div>
    </AppLayout>
  );
}