'use client';

import React from 'react';
import { PieChart, Pie, Cell, Tooltip, ResponsiveContainer, Legend } from 'recharts';

const data = [
  { name: 'Verified', value: 5, color: 'var(--verified)' },
  { name: 'Hallucinated', value: 4, color: 'var(--hallucinated)' },
  { name: 'Uncertain', value: 2, color: 'var(--uncertain)' },
];

interface TooltipPayload {
  payload: { name: string; value: number };
}

function CustomTooltip({ active, payload }: { active?: boolean; payload?: TooltipPayload[] }) {
  if (!active || !payload?.length) return null;
  const d = payload[0].payload;
  return (
    <div className="card-elevated-md px-3 py-2 text-xs">
      <p className="font-semibold text-foreground">{d.name}</p>
      <p className="text-muted-foreground">{d.value} claims</p>
    </div>
  );
}

export default function VerdictBreakdownChart() {
  return (
    <div className="card-elevated p-5 h-full">
      <div className="mb-4">
        <h3 className="text-sm font-semibold text-foreground">Verdict Breakdown</h3>
        <p className="text-xs text-muted-foreground mt-0.5">Distribution of claim outcomes</p>
      </div>
      <ResponsiveContainer width="100%" height={200}>
        <PieChart>
          <Pie
            data={data}
            cx="50%"
            cy="50%"
            innerRadius={55}
            outerRadius={80}
            paddingAngle={3}
            dataKey="value"
          >
            {data.map((entry, index) => (
              <Cell key={`cell-verdict-${index}`} fill={entry.color} />
            ))}
          </Pie>
          <Tooltip content={<CustomTooltip />} />
          <Legend
            iconType="circle"
            iconSize={8}
            formatter={(value) => (
              <span style={{ fontSize: '11px', color: 'var(--muted-foreground)' }}>{value}</span>
            )}
          />
        </PieChart>
      </ResponsiveContainer>
    </div>
  );
}