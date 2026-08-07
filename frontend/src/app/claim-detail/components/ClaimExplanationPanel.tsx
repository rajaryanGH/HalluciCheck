import React from 'react';
import { Info, AlertTriangle, CheckCircle, XCircle } from 'lucide-react';
import Icon from '@/components/ui/AppIcon';


const issues = [
  {
    id: 'issue-1',
    type: 'error' as const,
    icon: XCircle,
    label: 'Factual Error',
    description: "Google's Sycamore processor had 53 qubits, not 72. This is a specific, verifiable number that the AI has incorrectly stated.",
  },
  {
    id: 'issue-2',
    type: 'disputed' as const,
    icon: AlertTriangle,
    label: 'Disputed Scientific Claim',
    description: "The claim of \'quantum supremacy\' itself is contested. IBM researchers published a counterargument showing classical simulation of the task was feasible within days.",
  },
  {
    id: 'issue-3',
    type: 'context' as const,
    icon: Info,
    label: 'Missing Context',
    description: "The year 2019 is correct, but without noting the ongoing scientific debate, the claim presents a disputed finding as settled fact.",
  },
];

const issueStyles = {
  error: { bg: 'bg-[var(--hallucinated-bg)] border-[#fecaca]', icon: 'text-hallucinated', label: 'text-hallucinated' },
  disputed: { bg: 'bg-[var(--disputed-bg)] border-[#ddd6fe]', icon: 'text-disputed', label: 'text-disputed' },
  context: { bg: 'bg-[var(--analyzing-bg)] border-[#bfdbfe]', icon: 'text-primary', label: 'text-primary' },
};

export default function ClaimExplanationPanel() {
  return (
    <div className="card-elevated p-5 flex flex-col gap-4">
      <div className="flex items-center gap-2">
        <div className="w-7 h-7 rounded-lg bg-[var(--disputed-bg)] flex items-center justify-center border border-[#ddd6fe]">
          <Info size={14} className="text-disputed" />
        </div>
        <div>
          <h3 className="text-sm font-semibold text-foreground">Why This Claim Is Flagged</h3>
          <p className="text-xs text-muted-foreground">3 issues detected</p>
        </div>
      </div>

      <div className="flex flex-col gap-3">
        {issues.map((issue) => {
          const Icon = issue.icon;
          const styles = issueStyles[issue.type];
          return (
            <div key={issue.id} className={`p-3.5 rounded-xl border ${styles.bg}`}>
              <div className="flex items-center gap-2 mb-1.5">
                <Icon size={13} className={styles.icon} />
                <span className={`text-xs font-semibold ${styles.label}`}>{issue.label}</span>
              </div>
              <p className="text-xs text-secondary-foreground leading-relaxed">{issue.description}</p>
            </div>
          );
        })}
      </div>

      <div className="pt-3 border-t border-border">
        <div className="flex items-center gap-2 mb-2">
          <CheckCircle size={13} className="text-verified" />
          <span className="text-xs font-semibold text-verified">What is correct</span>
        </div>
        <p className="text-xs text-secondary-foreground leading-relaxed">
          Google did conduct quantum supremacy experiments in 2019, and the processor is named Sycamore. The year and the general event are factual — only the qubit count and the framing of the outcome are inaccurate.
        </p>
      </div>
    </div>
  );
}