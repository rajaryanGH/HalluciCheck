'use client';

import React, { useState } from 'react';
import { ExternalLink, BookOpen } from 'lucide-react';

interface EvidenceSource {
  title: string;
  url: string;
  content?: string;
}
interface EvidencePanelProps {
  claim: {
    sources: EvidenceSource[];
  };
}

export default function EvidencePanel({
  claim,
}: EvidencePanelProps) {
  const [expandedIndex, setExpandedIndex] = useState<number | null>(0);

  const sources = claim.sources ?? [];

  return (
    <div className="card-elevated p-5 flex flex-col gap-4">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <div className="w-7 h-7 rounded-lg bg-secondary flex items-center justify-center border border-border">
            <BookOpen size={14} className="text-muted-foreground" />
          </div>

          <div>
            <h3 className="text-sm font-semibold text-foreground">
              Evidence & Sources
            </h3>

            <p className="text-xs text-muted-foreground">
              {sources.length} source{sources.length !== 1 ? 's' : ''} consulted
            </p>
          </div>
        </div>
      </div>

      {/* No sources */}
      {sources.length === 0 && (
        <div className="p-4 rounded-xl border border-border bg-secondary/30">
          <p className="text-sm text-muted-foreground">
            No useful sources were found for this claim.
          </p>
        </div>
      )}

      {/* Sources */}
      <div className="flex flex-col gap-3">
        {sources.map((source, index) => {
          const isExpanded = expandedIndex === index;

          return (
            <div
              key={`${source.url}-${index}`}
              className="rounded-xl border border-border bg-secondary/20 overflow-hidden"
            >
              <button
                type="button"
                className="w-full p-4 text-left flex items-start gap-3 hover:bg-secondary/40 transition-colors"
                onClick={() =>
                  setExpandedIndex(isExpanded ? null : index)
                }
              >
                <div className="shrink-0 w-7 h-7 rounded-lg bg-white border border-border flex items-center justify-center">
                  <BookOpen
                    size={13}
                    className="text-muted-foreground"
                  />
                </div>

                <div className="flex-1 min-w-0">
                  <p className="text-sm font-semibold text-foreground leading-snug">
                    {source.title}
                  </p>

                  <p className="text-xs text-muted-foreground mt-1 break-all">
                    {source.url}
                  </p>
                </div>
              </button>

              {isExpanded && (
                <div className="px-4 pb-4">
                  <div className="bg-background rounded-lg p-3 border border-border">
                    <p className="text-sm text-foreground leading-relaxed">
                      {source.content || 'No evidence excerpt was returned for this source.'}
                    </p>
                  </div>

                  <div className="mt-3 flex justify-end">
                    <a
                      href={source.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-1.5 text-xs text-primary font-medium hover:underline"
                    >
                      Open source
                      <ExternalLink size={11} />
                    </a>
                  </div>
                </div>
              )}
            </div>
          );
        })}
      </div>

      <div className="pt-3 border-t border-border text-xs text-muted-foreground">
        Sources retrieved during TruthLens claim verification.
      </div>
    </div>
  );
}