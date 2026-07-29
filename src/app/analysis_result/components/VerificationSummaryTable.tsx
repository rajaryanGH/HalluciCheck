'use client';

import React from 'react';

interface SummaryRow {
  confidenceRange: string;
  verdict: 'Verified' | 'Uncertain' | 'Hallucinated';
  claimCount: number;
  percentage: string;
  avgConfidence: string;
}

const rows: SummaryRow[] = [
  { confidenceRange: '81–100%', verdict: 'Verified', claimCount: 5, percentage: '45.5%', avgConfidence: '91%' },
  { confidenceRange: '61–80%', verdict: 'Uncertain', claimCount: 2, percentage: '18.2%', avgConfidence: '72%' },
  { confidenceRange: '41–60%', verdict: 'Uncertain', claimCount: 3, percentage: '27.3%', avgConfidence: '51%' },
  { confidenceRange: '21–40%', verdict: 'Hallucinated', claimCount: 2, percentage: '9.1%', avgConfidence: '31%' },
  { confidenceRange: '0–20%', verdict: 'Hallucinated', claimCount: 2, percentage: '9.1%', avgConfidence: '12%' },
];

const verdictStyles: Record<string, string> = {
  Verified: 'bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400',
  Uncertain: 'bg-yellow-100 text-yellow-700 dark:bg-yellow-900/30 dark:text-yellow-400',
  Hallucinated: 'bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-400',
};

const confidenceBarColor: Record<string, string> = {
  Verified: 'bg-green-500',
  Uncertain: 'bg-yellow-500',
  Hallucinated: 'bg-red-500',
};

export default function VerificationSummaryTable() {
  const total = rows.reduce((sum, r) => sum + r.claimCount, 0);

  return (
    <div className="card-elevated p-5">
      <div className="mb-4">
        <h3 className="text-sm font-semibold text-foreground">Verification Summary</h3>
        <p className="text-xs text-muted-foreground mt-0.5">Claims grouped by confidence band and verdict</p>
      </div>
      <div className="overflow-x-auto">
        <table className="w-full text-sm">
          <thead>
            <tr className="border-b border-border">
              <th className="text-left text-xs font-semibold text-muted-foreground pb-3 pr-4">Confidence Range</th>
              <th className="text-left text-xs font-semibold text-muted-foreground pb-3 pr-4">Verdict</th>
              <th className="text-right text-xs font-semibold text-muted-foreground pb-3 pr-4">Claims</th>
              <th className="text-right text-xs font-semibold text-muted-foreground pb-3 pr-4">Share</th>
              <th className="text-left text-xs font-semibold text-muted-foreground pb-3 min-w-[120px]">Avg Confidence</th>
            </tr>
          </thead>
          <tbody>
            {rows.map((row, i) => (
              <tr
                key={i}
                className="border-b border-border/50 last:border-0 hover:bg-muted/30 transition-colors"
              >
                <td className="py-3 pr-4 text-foreground font-medium">{row.confidenceRange}</td>
                <td className="py-3 pr-4">
                  <span className={`inline-flex items-center px-2 py-0.5 rounded-full text-xs font-medium ${verdictStyles[row.verdict]}`}>
                    {row.verdict}
                  </span>
                </td>
                <td className="py-3 pr-4 text-right text-foreground font-semibold">{row.claimCount}</td>
                <td className="py-3 pr-4 text-right text-muted-foreground">{row.percentage}</td>
                <td className="py-3">
                  <div className="flex items-center gap-2">
                    <div className="flex-1 h-1.5 bg-muted rounded-full overflow-hidden">
                      <div
                        className={`h-full rounded-full ${confidenceBarColor[row.verdict]}`}
                        style={{ width: row.avgConfidence }}
                      />
                    </div>
                    <span className="text-xs text-muted-foreground w-8 text-right">{row.avgConfidence}</span>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
          <tfoot>
            <tr className="border-t-2 border-border">
              <td className="pt-3 pr-4 text-xs font-semibold text-muted-foreground">Total</td>
              <td className="pt-3 pr-4" />
              <td className="pt-3 pr-4 text-right text-foreground font-bold">{total}</td>
              <td className="pt-3 pr-4 text-right text-muted-foreground font-semibold">100%</td>
              <td className="pt-3" />
            </tr>
          </tfoot>
        </table>
      </div>
    </div>
  );
}
