'use client';

import React from 'react';

interface BackendClaim {
  claim: string;
  verdict: string;
  confidence: number;
  reason: string;
  sources: {
    title: string;
    url: string;
  }[];
}

interface SummaryRow {
  confidenceRange: string;
  verdict: string;
  claimCount: number;
  percentage: string;
  avgConfidence: string;
}

const verdictStyles: Record<string, string> = {
  Verified:
    'bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400',

  'Partially True':
    'bg-yellow-100 text-yellow-700 dark:bg-yellow-900/30 dark:text-yellow-400',

  'Not Enough Evidence':
    'bg-gray-100 text-gray-700 dark:bg-gray-900/30 dark:text-gray-400',

  Hallucinated:
    'bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-400',
};

const confidenceBarColor: Record<string, string> = {
  Verified: 'bg-green-500',
  'Partially True': 'bg-yellow-500',
  'Not Enough Evidence': 'bg-gray-500',
  Hallucinated: 'bg-red-500',
};

export default function VerificationSummaryTable({
  claims,
}: {
  claims: BackendClaim[];
}) {
  const total = claims.length;

  const verdictMap: Record<string, string> = {
    true: 'Verified',
    false: 'Hallucinated',
    'partially true': 'Partially True',
    'not enough evidence': 'Not Enough Evidence',
  };

  const normalizedClaims = claims.map((claim) => ({
    ...claim,
    displayVerdict:
      verdictMap[claim.verdict.toLowerCase()] || claim.verdict,
  }));

  const verdicts = [
    'Verified',
    'Partially True',
    'Not Enough Evidence',
    'Hallucinated',
  ];

  const rows: SummaryRow[] = verdicts
    .map((verdict) => {
      const matchingClaims = normalizedClaims.filter(
        (claim) => claim.displayVerdict === verdict
      );

      const claimCount = matchingClaims.length;

      const avgConfidence =
        claimCount > 0
          ? Math.round(
              matchingClaims.reduce(
                (sum, claim) => sum + claim.confidence,
                0
              ) / claimCount
            )
          : 0;

      return {
        confidenceRange: '-',
        verdict,
        claimCount,
        percentage:
          total > 0
            ? `${((claimCount / total) * 100).toFixed(1)}%`
            : '0%',
        avgConfidence: `${avgConfidence}%`,
      };
    })
    .filter((row) => row.claimCount > 0);

  return (
    <div className="card-elevated rounded-xl overflow-hidden">
      <div className="px-5 py-4 border-b border-border">
        <h2 className="text-lg font-semibold">
          Verification Summary
        </h2>

        <p className="text-sm text-muted-foreground mt-1">
          Claims grouped by verdict and confidence
        </p>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full">
          <thead>
            <tr className="border-b border-border bg-secondary/30">
              <th className="px-5 py-3 text-left text-xs font-medium text-muted-foreground uppercase">
                Verdict
              </th>

              <th className="px-5 py-3 text-left text-xs font-medium text-muted-foreground uppercase">
                Claims
              </th>

              <th className="px-5 py-3 text-left text-xs font-medium text-muted-foreground uppercase">
                Share
              </th>

              <th className="px-5 py-3 text-left text-xs font-medium text-muted-foreground uppercase">
                Avg Confidence
              </th>
            </tr>
          </thead>

          <tbody>
            {rows.map((row) => (
              <tr
                key={row.verdict}
                className="border-b border-border last:border-0"
              >
                <td className="px-5 py-4">
                  <span
                    className={`inline-flex items-center px-2 py-0.5 rounded-full text-xs font-medium ${
                      verdictStyles[row.verdict]
                    }`}
                  >
                    {row.verdict}
                  </span>
                </td>

                <td className="px-5 py-4 text-sm font-medium">
                  {row.claimCount}
                </td>

                <td className="px-5 py-4 text-sm text-muted-foreground">
                  {row.percentage}
                </td>

                <td className="px-5 py-4 min-w-[180px]">
                  <div className="flex items-center gap-3">
                    <div className="flex-1 h-2 bg-muted rounded-full overflow-hidden">
                      <div
                        className={`h-full rounded-full ${
                          confidenceBarColor[row.verdict]
                        }`}
                        style={{
                          width: row.avgConfidence,
                        }}
                      />
                    </div>

                    <span className="text-sm font-medium w-12">
                      {row.avgConfidence}
                    </span>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="px-5 py-4 border-t border-border flex justify-between">
        <span className="text-sm font-medium">
          Total
        </span>

        <span className="text-sm font-bold">
          {total}
        </span>
      </div>
    </div>
  );
}