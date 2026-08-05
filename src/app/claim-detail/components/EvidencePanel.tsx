'use client';

import React, { useState } from 'react';
import { ExternalLink, ThumbsUp, ThumbsDown, BookOpen, Globe, FileText, Award } from 'lucide-react';
import { toast } from 'sonner';

type EvidenceType = 'supports' | 'contradicts' | 'contextual';
type AuthorityLevel = 'high' | 'medium' | 'low';

interface EvidenceSource {
  id: string;
  type: EvidenceType;
  title: string;
  authors: string;
  publication: string;
  year: string;
  url: string;
  excerpt: string;
  authority: AuthorityLevel;
  authorityLabel: string;
  sourceType: 'journal' | 'news' | 'government' | 'institutional';
  citationCount?: number;
}

const evidenceSources: EvidenceSource[] = [
  {
    id: 'ev-001',
    type: 'contradicts',
    title: 'Quantum supremacy using a programmable superconducting processor',
    authors: 'Arute, F., Arya, K., Babbush, R., et al.',
    publication: 'Nature, Vol. 574',
    year: '2019',
    url: 'https://nature.com',
    excerpt: "We used a programmable superconducting processor with 53 qubits to create quantum states on 53 qubits... The processor is named Sycamore and contains 54 qubits, one of which had a defect, yielding 53 functional qubits.",
    authority: 'high',
    authorityLabel: 'Peer-Reviewed Journal',
    sourceType: 'journal',
    citationCount: 4821,
  },
  {
    id: 'ev-002',
    type: 'contradicts',
    title: "Leveraging Secondary Storage to Simulate Deep 54-qubit Sycamore Circuits",
    authors: 'Pednault, E., Gunnels, J., Maslov, D., Gambetta, J.',
    publication: 'IBM Research Blog',
    year: '2019',
    url: 'https://research.ibm.com',
    excerpt: "We argue that an ideal simulation of the same task can be performed in 2.5 days and with far greater fidelity using classical computing methods, challenging the supremacy claim.",
    authority: 'high',
    authorityLabel: 'Institutional Research',
    sourceType: 'institutional',
    citationCount: 312,
  },
  {
    id: 'ev-003',
    type: 'contextual',
    title: "Google's 'quantum supremacy' claim contested by IBM",
    authors: 'Conover, E.',
    publication: 'Science News',
    year: '2019',
    url: 'https://sciencenews.org',
    excerpt: "IBM scientists questioned Google's assertion, saying the same computation could be performed by a classical supercomputer in 2.5 days rather than the 10,000 years Google claimed.",
    authority: 'medium',
    authorityLabel: 'Science Journalism',
    sourceType: 'news',
    citationCount: undefined,
  },
];

const typeConfig: Record<EvidenceType, { label: string; bg: string; text: string; icon: React.ElementType }> = {
  contradicts: {
    label: 'Contradicts Claim',
    bg: 'bg-[var(--hallucinated-bg)] border-[#fecaca]',
    text: 'text-hallucinated',
    icon: ThumbsDown,
  },
  supports: {
    label: 'Supports Claim',
    bg: 'bg-[var(--verified-bg)] border-[#a7f3d0]',
    text: 'text-verified',
    icon: ThumbsUp,
  },
  contextual: {
    label: 'Provides Context',
    bg: 'bg-[var(--analyzing-bg)] border-[#bfdbfe]',
    text: 'text-primary',
    icon: BookOpen,
  },
};

const sourceTypeIcons: Record<EvidenceSource['sourceType'], React.ElementType> = {
  journal: Award,
  news: Globe,
  government: FileText,
  institutional: BookOpen,
};

const authorityStyles: Record<AuthorityLevel, string> = {
  high: 'source-authority-high',
  medium: 'source-authority-medium',
  low: 'source-authority-low',
};

export default function EvidencePanel() {
  const [expandedId, setExpandedId] = useState<string | null>('ev-001');

  return (
    <div className="card-elevated p-5 flex flex-col gap-4">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <div className="w-7 h-7 rounded-lg bg-secondary flex items-center justify-center border border-border">
            <BookOpen size={14} className="text-muted-foreground" />
          </div>
          <div>
            <h3 className="text-sm font-semibold text-foreground">Evidence & Sources</h3>
            <p className="text-xs text-muted-foreground">{evidenceSources.length} sources consulted</p>
          </div>
        </div>
        <div className="flex items-center gap-3 text-xs text-muted-foreground">
          <span className="flex items-center gap-1"><span className="w-2 h-2 rounded-full bg-hallucinated inline-block" /> Contradicts</span>
          <span className="flex items-center gap-1"><span className="w-2 h-2 rounded-full bg-primary inline-block" /> Contextual</span>
        </div>
      </div>

      <div className="flex flex-col gap-3">
        {evidenceSources.map((ev) => {
          const config = typeConfig[ev.type];
          const TypeIcon = config.icon;
          const SourceIcon = sourceTypeIcons[ev.sourceType];
          const isExpanded = expandedId === ev.id;

          return (
            <div
              key={ev.id}
              className={`rounded-xl border transition-all duration-150 overflow-hidden ${config.bg}`}
            >
              {/* Source header */}
              <button
                className="w-full p-4 text-left flex items-start gap-3 hover:opacity-90 transition-opacity"
                onClick={() => setExpandedId(isExpanded ? null : ev.id)}
              >
                <div className={`mt-0.5 shrink-0 w-6 h-6 rounded-lg bg-white/60 flex items-center justify-center`}>
                  <TypeIcon size={12} className={config.text} />
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-start justify-between gap-2">
                    <p className="text-sm font-semibold text-foreground leading-snug line-clamp-2">
                      {ev.title}
                    </p>
                    <span className={`text-xs font-medium px-2 py-0.5 rounded-full shrink-0 ${authorityStyles[ev.authority]}`}>
                      {ev.authority === 'high' ? '★ High' : ev.authority === 'medium' ? '◆ Med' : '◇ Low'}
                    </span>
                  </div>
                  <div className="flex items-center gap-2 mt-1.5 flex-wrap">
                    <div className="flex items-center gap-1 text-xs text-muted-foreground">
                      <SourceIcon size={11} />
                      <span>{ev.publication}</span>
                    </div>
                    <span className="text-muted-foreground/40 text-xs">·</span>
                    <span className="text-xs text-muted-foreground">{ev.year}</span>
                    {ev.citationCount && (
                      <>
                        <span className="text-muted-foreground/40 text-xs">·</span>
                        <span className="text-xs text-muted-foreground">{ev.citationCount.toLocaleString()} citations</span>
                      </>
                    )}
                  </div>
                  <p className="text-xs text-muted-foreground mt-1">{ev.authors}</p>
                  <div className="mt-1.5">
                    <span className={`text-xs font-medium ${config.text}`}>{config.label}</span>
                  </div>
                </div>
              </button>

              {/* Expanded excerpt */}
              {isExpanded && (
                <div className="px-4 pb-4 fade-in">
                  <div className="bg-white/50 rounded-lg p-3 border border-white/60">
                    <p className="text-xs font-medium text-muted-foreground uppercase tracking-wide mb-1.5">Key excerpt</p>
                    <p className="text-sm text-foreground leading-relaxed italic">&ldquo;{ev.excerpt}&rdquo;</p>
                  </div>
                  <div className="mt-3 flex items-center justify-between">
                    <span className={`text-xs font-medium px-2 py-1 rounded-full ${authorityStyles[ev.authority]}`}>
                      {ev.authorityLabel}
                    </span>
                    <button
                      onClick={() => toast.info('Opening source in new tab')}
                      className="flex items-center gap-1.5 text-xs text-primary font-medium hover:underline"
                    >
                      View source <ExternalLink size={11} />
                    </button>
                  </div>
                </div>
              )}
            </div>
          );
        })}
      </div>

      <div className="pt-3 border-t border-border text-xs text-muted-foreground">
        Sources retrieved via TruthLens research engine · Last updated Jul 29, 2026
      </div>
    </div>
  );
}