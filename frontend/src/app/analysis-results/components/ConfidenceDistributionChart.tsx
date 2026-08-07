'use client';

import React from 'react';
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Cell,
} from 'recharts';

const data = [
  { range: '0–20%', count: 2, label: 'Hallucinated' },
  { range: '21–40%', count: 2, label: 'Hallucinated' },
  { range: '41–60%', count: 3, label: 'Uncertain' },
  { range: '61–80%', count: 2, label: 'Uncertain' },
  { range: '81–100%', count: 5, label: 'Verified' },
];

function getBarColor(range: string): string {
  if (range.startsWith('0') || range.startsWith('21')) return 'var(--hallucinated)';
  if (range.startsWith('41') || range.startsWith('61')) return 'var(--uncertain)';
  return 'var(--verified)';
}

interface TooltipPayload {
  payload: { range: string; count: number; label: string };
}

function CustomTooltip({ active, payload }: { active?: boolean; payload?: TooltipPayload[] }) {
  if (!active || !payload?.length) return null;
  const d = payload[0].payload;
  return (
    <div className="card-elevated-md px-3 py-2 text-xs">
      <p className="font-semibold text-foreground">{d.range} confidence</p>
      <p className="text-muted-foreground mt-0.5">{d.count} claim{d.count !== 1 ? 's' : ''}</p>
      <p className="text-muted-foreground">{d.label}</p>
    </div>
  );
}

export default function ConfidenceDistributionChart() {
  return (
    <div className="card-elevated p-5 h-full">
      <div className="mb-4">
        <h3 className="text-sm font-semibold text-foreground">Confidence Score Distribution</h3>
        <p className="text-xs text-muted-foreground mt-0.5">Claims grouped by verification confidence band</p>
      </div>
      <ResponsiveContainer width="100%" height={200}>
        <BarChart data={data} barCategoryGap="30%">
          <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" vertical={false} />
          <XAxis
            dataKey="range"
            tick={{ fontSize: 11, fill: 'var(--muted-foreground)' }}
            axisLine={false}
            tickLine={false}
          />
          <YAxis
            tick={{ fontSize: 11, fill: 'var(--muted-foreground)' }}
            axisLine={false}
            tickLine={false}
            width={24}
          />
          <Tooltip content={<CustomTooltip />} cursor={{ fill: 'var(--muted)', opacity: 0.5 }} />
          <Bar dataKey="count" radius={[4, 4, 0, 0]}>
            {data.map((entry) => (
              <Cell key={`cell-dist-${entry.range}`} fill={getBarColor(entry.range)} />
            ))}
          </Bar>
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}