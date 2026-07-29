import React from 'react';
import { XCircle, CheckCircle, HelpCircle, Target, Layers, Star } from 'lucide-react';
import Icon from '@/components/ui/AppIcon';


const metrics = [
  {
    id: 'metric-hallucinated',
    label: 'Hallucinated Claims',
    value: '4',
    sub: 'out of 11 extracted',
    icon: XCircle,
    iconColor: 'text-hallucinated',
    bg: 'bg-[var(--hallucinated-bg)] border-[#fecaca]',
    trend: 'Requires immediate review',
    trendColor: 'text-hallucinated',
  },
  {
    id: 'metric-verified',
    label: 'Verified Claims',
    value: '5',
    sub: 'corroborated by sources',
    icon: CheckCircle,
    iconColor: 'text-verified',
    bg: 'bg-[var(--verified-bg)] border-[#a7f3d0]',
    trend: 'High source confidence',
    trendColor: 'text-verified',
  },
  {
    id: 'metric-uncertain',
    label: 'Uncertain Claims',
    value: '2',
    sub: 'insufficient evidence',
    icon: HelpCircle,
    iconColor: 'text-uncertain',
    bg: 'bg-[var(--uncertain-bg)] border-[#fde68a]',
    trend: 'Manual review recommended',
    trendColor: 'text-uncertain',
  },
  {
    id: 'metric-confidence',
    label: 'Avg. Confidence',
    value: '61%',
    sub: 'across all claims',
    icon: Target,
    iconColor: 'text-primary',
    bg: 'bg-[var(--analyzing-bg)] border-[#bfdbfe]',
    trend: 'Below 70% threshold',
    trendColor: 'text-primary',
  },
  {
    id: 'metric-sources',
    label: 'Sources Consulted',
    value: '23',
    sub: 'across 8 domains',
    icon: Layers,
    iconColor: 'text-secondary-foreground',
    bg: 'bg-secondary border-border',
    trend: '14 peer-reviewed',
    trendColor: 'text-muted-foreground',
  },
  {
    id: 'metric-quality',
    label: 'Source Quality',
    value: '8.2',
    sub: 'avg. authority score',
    icon: Star,
    iconColor: 'text-uncertain',
    bg: 'bg-[var(--uncertain-bg)] border-[#fde68a]',
    trend: 'Out of 10',
    trendColor: 'text-muted-foreground',
  },
];

export default function MetricCards() {
  return (
    <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-3 xl:grid-cols-6 gap-3 h-full">
      {metrics?.map((m) => {
        const Icon = m?.icon;
        return (
          <div key={m?.id} className={`card-elevated p-4 flex flex-col gap-2 rounded-xl border ${m?.bg}`}>
            <div className="flex items-center justify-between">
              <Icon size={16} className={m?.iconColor} />
            </div>
            <div>
              <p className="text-xs font-medium text-muted-foreground tracking-wide leading-tight">{m?.label}</p>
              <p className="text-2xl font-bold text-foreground tabular-nums mt-0.5">{m?.value}</p>
              <p className="text-xs text-muted-foreground mt-0.5">{m?.sub}</p>
            </div>
            <p className={`text-xs font-medium ${m?.trendColor}`}>{m?.trend}</p>
          </div>
        );
      })}
    </div>
  );
}