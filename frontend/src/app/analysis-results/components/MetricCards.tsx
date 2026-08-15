import React from 'react';
import {
  XCircle,
  CheckCircle,
  HelpCircle,
} from 'lucide-react';

interface Props {
  totalClaims: number;
  falseClaims: number;
}

export default function MetricCards({
  totalClaims,
  falseClaims,
}: Props) {

  const verifiedClaims = totalClaims - falseClaims;

  const metrics = [
    {
      id: "false",
      label: "False Claims",
      value: falseClaims,
      sub: `out of ${totalClaims} extracted`,
      icon: XCircle,
      color: "text-red-500",
    },
    {
      id: "verified",
      label: "Verified Claims",
      value: verifiedClaims,
      sub: "supported by evidence",
      icon: CheckCircle,
      color: "text-green-500",
    },
    {
      id: "total",
      label: "Total Claims",
      value: totalClaims,
      sub: "claims analyzed",
      icon: HelpCircle,
      color: "text-blue-500",
    },
  ];

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-5">
      {metrics.map((metric) => {
        const Icon = metric.icon;

        return (
          <div
            key={metric.id}
            className="card-elevated rounded-xl p-6 transition-all duration-300 hover:-translate-y-1 hover:shadow-xl border border-border"
          >
            <div className="flex items-center justify-between">
          <div
          className={`flex h-12 w-12 items-center justify-center rounded-full bg-secondary ${metric.color}`}
          >
          <Icon size={24} />
          </div>    

          <span className="text-3xl font-bold text-foreground">
          {metric.value}
          </span>
          </div>

            <h3 className="mt-5 text-lg font-semibold text-foreground">
              {metric.label}
            </h3>

            <p className="mt-1 text-sm leading-relaxed text-muted-foreground">
              {metric.sub}
            </p>
          </div>
        );
      })}
    </div>
  );
}