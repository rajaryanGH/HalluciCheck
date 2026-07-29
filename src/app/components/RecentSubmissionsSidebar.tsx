import React from 'react';
import Link from 'next/link';
import { Clock, ArrowUpRight, AlertTriangle, CheckCircle, HelpCircle, XCircle } from 'lucide-react';

const recentSubmissions = [
  {
    id: 'sub-2851',
    title: 'GPT-4 response on quantum computing',
    source: 'ChatGPT',
    sourceIcon: '🤖',
    submittedAt: '3 min ago',
    claimCount: 11,
    flaggedCount: 4,
    riskLevel: 'High' as const,
    hallucRate: 36,
  },
  {
    id: 'sub-2849',
    title: 'Gemini summary of CRISPR research',
    source: 'Gemini',
    sourceIcon: '♊',
    submittedAt: '1h ago',
    claimCount: 8,
    flaggedCount: 1,
    riskLevel: 'Low' as const,
    hallucRate: 12,
  },
  {
    id: 'sub-2847',
    title: 'Claude analysis of Renaissance art history',
    source: 'Claude',
    sourceIcon: '🔮',
    submittedAt: '2h ago',
    claimCount: 14,
    flaggedCount: 6,
    riskLevel: 'Critical' as const,
    hallucRate: 43,
  },
  {
    id: 'sub-2841',
    title: 'Perplexity report on mRNA vaccine efficacy',
    source: 'Perplexity',
    sourceIcon: '🔍',
    submittedAt: '5h ago',
    claimCount: 9,
    flaggedCount: 0,
    riskLevel: 'Low' as const,
    hallucRate: 0,
  },
];

const riskConfig = {
  Low: { color: 'risk-low', icon: CheckCircle, bg: 'bg-[var(--verified-bg)] border-[#a7f3d0]' },
  Medium: { color: 'risk-medium', icon: HelpCircle, bg: 'bg-[var(--uncertain-bg)] border-[#fde68a]' },
  High: { color: 'risk-high', icon: AlertTriangle, bg: 'bg-[var(--hallucinated-bg)] border-[#fecaca]' },
  Critical: { color: 'risk-critical', icon: XCircle, bg: 'bg-[var(--hallucinated-bg)] border-[#fecaca]' },
};

export default function RecentSubmissionsSidebar() {
  return (
    <div className="card-elevated p-4 flex flex-col gap-4 sticky top-24">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <Clock size={15} className="text-muted-foreground" />
          <h3 className="text-sm font-semibold text-foreground">Recent Submissions</h3>
        </div>
        <Link href="/analysis-results" className="text-xs text-primary hover:underline">
          View all
        </Link>
      </div>

      <div className="flex flex-col gap-3">
        {recentSubmissions.map((sub) => {
          const risk = riskConfig[sub.riskLevel];
          const RiskIcon = risk.icon;
          return (
            <Link
              key={sub.id}
              href="/analysis-results"
              className="group flex flex-col gap-2 p-3 rounded-xl border border-border hover:border-primary/30 hover:bg-secondary/40 transition-all duration-150"
            >
              <div className="flex items-start justify-between gap-2">
                <div className="flex items-center gap-1.5 min-w-0">
                  <span className="text-base shrink-0">{sub.sourceIcon}</span>
                  <p className="text-xs font-medium text-foreground leading-snug line-clamp-2 min-w-0">
                    {sub.title}
                  </p>
                </div>
                <ArrowUpRight size={12} className="text-muted-foreground group-hover:text-primary transition-colors shrink-0 mt-0.5" />
              </div>

              <div className="flex items-center justify-between">
                <div className={`flex items-center gap-1 text-xs font-medium px-2 py-0.5 rounded-full border ${risk.bg} ${risk.color}`}>
                  <RiskIcon size={10} />
                  {sub.riskLevel} Risk
                </div>
                <span className="text-xs text-muted-foreground">{sub.submittedAt}</span>
              </div>

              <div className="flex items-center justify-between text-xs text-muted-foreground">
                <span>{sub.claimCount} claims</span>
                {sub.flaggedCount > 0 ? (
                  <span className="text-accent font-medium">{sub.flaggedCount} flagged</span>
                ) : (
                  <span className="text-verified font-medium">All clear</span>
                )}
              </div>

              {/* Hallucination rate mini bar */}
              <div className="confidence-bar-track h-1">
                <div
                  className={`h-full rounded-full transition-all ${sub.hallucRate > 30 ? 'bg-hallucinated' : sub.hallucRate > 10 ? 'bg-uncertain' : 'bg-verified'}`}
                  style={{ width: `${sub.hallucRate}%` }}
                />
              </div>
            </Link>
          );
        })}
      </div>

      <div className="pt-2 border-t border-border">
        <p className="text-xs text-muted-foreground text-center">
          Showing last 4 of <span className="font-semibold text-foreground">47</span> submissions
        </p>
      </div>
    </div>
  );
}