"use client";

import React, { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { Trash2, FileSearch } from "lucide-react";

import AppLayout from "@/components/AppLayout";
import {
  AnalysisHistoryItem,
  getAnalysisHistory,
  deleteAnalysisFromHistory,
} from "@/services/history";

export default function HistoryPage() {
  const router = useRouter();

  const [history, setHistory] = useState<AnalysisHistoryItem[]>([]);

  useEffect(() => {
    setHistory(getAnalysisHistory());
  }, []);

  const handleOpen = (item: AnalysisHistoryItem) => {
    localStorage.setItem(
      "analysisResult",
      JSON.stringify(item.analysisData)
    );

    router.push("/analysis-results");
  };

  const handleDelete = (id: string) => {
    deleteAnalysisFromHistory(id);

    setHistory((current) =>
      current.filter((item) => item.id !== id)
    );
  };

  return (
    <AppLayout>
      <div className="space-y-6">
        {/* Header */}
        <div>
          <h1 className="text-2xl font-bold text-foreground">
            Analysis History
          </h1>

          <p className="mt-1 text-sm text-muted-foreground">
            View and manage your previous TruthLens analyses.
          </p>
        </div>

        {/* Empty state */}
        {history.length === 0 ? (
          <div className="card-elevated p-10 text-center">
            <div className="mx-auto w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center">
              <FileSearch
                size={22}
                className="text-primary"
              />
            </div>

            <h2 className="mt-4 text-base font-semibold text-foreground">
              No analyses yet
            </h2>

            <p className="mt-2 text-sm text-muted-foreground">
              Your previous analyses will appear here after
              you run an analysis.
            </p>
          </div>
        ) : (
          /* History table */
          <div className="card-elevated overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="border-b border-border bg-secondary/30">
                    <th className="px-5 py-4 text-left text-xs font-semibold text-muted-foreground">
                      Date
                    </th>

                    <th className="px-5 py-4 text-left text-xs font-semibold text-muted-foreground">
                      Claims
                    </th>

                    <th className="px-5 py-4 text-left text-xs font-semibold text-muted-foreground">
                      Risk
                    </th>

                    <th className="px-5 py-4 text-left text-xs font-semibold text-muted-foreground">
                      Hallucinations
                    </th>

                    <th className="px-5 py-4 text-right text-xs font-semibold text-muted-foreground">
                      Actions
                    </th>
                  </tr>
                </thead>

                <tbody>
                  {history.map((item) => (
                    <tr
                      key={item.id}
                      className="border-b border-border last:border-0 hover:bg-secondary/20 transition-colors"
                    >
                      {/* Date */}
                      <td className="px-5 py-4 text-sm text-foreground">
                        {new Date(item.createdAt).toLocaleDateString(
                          "en-US",
                          {
                            month: "short",
                            day: "numeric",
                            year: "numeric",
                          }
                        )}
                      </td>

                      {/* Claims */}
                      <td className="px-5 py-4 text-sm text-foreground">
                        {item.totalClaims}
                      </td>

                      {/* Risk */}
                      <td className="px-5 py-4">
                        <span
                          className={`inline-flex items-center px-2.5 py-1 rounded-full text-xs font-medium ${
                            item.riskLevel === "Low"
                              ? "bg-verified/10 text-verified"
                              : item.riskLevel === "Medium"
                              ? "bg-uncertain/10 text-uncertain"
                              : "bg-accent/10 text-accent"
                          }`}
                        >
                          {item.riskLevel}
                        </span>
                      </td>

                      {/* Hallucinations */}
                      <td className="px-5 py-4 text-sm text-foreground">
                        {item.falseClaims}
                      </td>

                      {/* Actions */}
                      <td className="px-5 py-4">
                        <div className="flex items-center justify-end gap-2">
                          <button
                            type="button"
                            onClick={() => handleOpen(item)}
                            className="px-3 py-1.5 text-xs font-medium text-primary border border-primary/30 rounded-lg hover:bg-primary/5 transition-colors"
                          >
                            Open
                          </button>

                          <button
                            type="button"
                            onClick={() =>
                              handleDelete(item.id)
                            }
                            className="p-1.5 text-muted-foreground hover:text-accent transition-colors"
                            aria-label="Delete analysis"
                            title="Delete analysis"
                          >
                            <Trash2 size={15} />
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}
      </div>
    </AppLayout>
  );
}