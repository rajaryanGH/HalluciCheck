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
    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
      {metrics.map((metric) => {
        const Icon = metric.icon;

        return (
          <div
            key={metric.id}
            className="card-elevated p-5 rounded-xl"
          >
            <div className="flex items-center justify-between">
              <Icon className={metric.color} size={24} />
              <span className="text-3xl font-bold">
                {metric.value}
              </span>
            </div>

            <h3 className="mt-4 font-semibold">
              {metric.label}
            </h3>

            <p className="text-sm text-muted-foreground">
              {metric.sub}
            </p>
          </div>
        );
      })}
    </div>
  );
}