'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { ChevronUp, ChevronDown, Search, ExternalLink, AlertTriangle, CheckCircle, HelpCircle, XCircle, Filter } from 'lucide-react';
import Badge from '@/components/ui/Badge';
import ConfidenceBar from '@/components/ui/ConfidenceBar';

type Verdict = 'verified' | 'hallucinated' | 'uncertain' | 'disputed';

interface Claim {
  id: string;
  index: number;
  text: string;
  verdict: Verdict;
  confidence: number;
  category: string;
  sourcesCount: number;
  explanation: string;
}

type SortField = 'index' | 'confidence' | 'verdict';
type SortDir = 'asc' | 'desc';
type FilterTab = 'all' | Verdict;

const verdictIcons: Record<Verdict, React.ElementType> = {
  verified: CheckCircle,
  hallucinated: XCircle,
  uncertain: HelpCircle,
  disputed: AlertTriangle,
};

const verdictLabels: Record<Verdict, string> = {
  verified: 'Verified',
  hallucinated: 'Hallucinated',
  uncertain: 'Uncertain',
  disputed: 'Disputed',
};

interface BackendClaim {
  claim: string;
  verdict: string;
  confidence: number;
  reason: string;
  sources: {
    title: string;
    url: string;
  }[];
}


export default function ClaimsTable({
  claims,
}: {
  claims: BackendClaim[];
}) { 
  const [filter, setFilter] = useState<FilterTab>('all');
  const [search, setSearch] = useState('');
  const [sortField, setSortField] = useState<SortField>('index');
  const [sortDir, setSortDir] = useState<SortDir>('asc');
  const [expandedId, setExpandedId] = useState<string | null>(null);

  const allClaims = claims.map((c, index) => ({
    id: String(index),
    index: index + 1,
    text: c.claim,
    verdict:
      c.verdict.toLowerCase() === "true"
        ? ("verified" as Verdict)
        : c.verdict.toLowerCase() === "false"
        ? ("hallucinated" as Verdict)
        : ("uncertain" as Verdict),
    confidence: c.confidence,
    category: "General",
    sourcesCount: c.sources.length,
    explanation: c.reason,
  }));

  const filtered = allClaims
    .filter((c) => filter === 'all' || c.verdict === filter)
    .filter((c) => !search || c.text.toLowerCase().includes(search.toLowerCase()) || c.category.toLowerCase().includes(search.toLowerCase()))
    .sort((a, b) => {
      let val = 0;
      if (sortField === 'index') val = a.index - b.index;
      else if (sortField === 'confidence') val = a.confidence - b.confidence;
      else if (sortField === 'verdict') val = a.verdict.localeCompare(b.verdict);
      return sortDir === 'asc' ? val : -val;
    });

  const filterCounts = {
    all: allClaims.length,
    verified: allClaims.filter((c) => c.verdict === 'verified').length,
    hallucinated: allClaims.filter((c) => c.verdict === 'hallucinated').length,
    uncertain: allClaims.filter((c) => c.verdict === 'uncertain').length,
    disputed: allClaims.filter((c) => c.verdict === 'disputed').length,
  };

  const filterTabs: { key: FilterTab; label: string; color: string }[] = [
    { key: 'all', label: 'All Claims', color: 'text-foreground' },
    { key: 'hallucinated', label: 'Hallucinated', color: 'text-hallucinated' },
    { key: 'uncertain', label: 'Uncertain', color: 'text-uncertain' },
    { key: 'disputed', label: 'Disputed', color: 'text-disputed' },
    { key: 'verified', label: 'Verified', color: 'text-verified' },
  ];

  const handleSort = (field: SortField) => {
    if (sortField === field) setSortDir(sortDir === 'asc' ? 'desc' : 'asc');
    else { setSortField(field); setSortDir('asc'); }
  };

  const SortIcon = ({ field }: { field: SortField }) => {
    if (sortField !== field) return <ChevronUp size={13} className="text-muted-foreground/40" />;
    return sortDir === 'asc'
      ? <ChevronUp size={13} className="text-primary" />
      : <ChevronDown size={13} className="text-primary" />;
  };

  return (
    <div className="card-elevated">
      {/* Table header */}
      <div className="p-5 border-b border-border flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <h3 className="text-base font-semibold text-foreground">Extracted Claims</h3>
          <p className="text-xs text-muted-foreground mt-0.5">{filtered.length} of {allClaims.length} claims shown</p>
        </div>
       <div className="flex w-full sm:w-auto flex-col sm:flex-row gap-2">
          <div className="relative">
            <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground" />
            <input
              type="text"
              placeholder="Search claims..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full sm:w-56 pl-8 pr-3 py-2 text-sm border border-input rounded-lg bg-background focus:outline-none focus:ring-2 focus:ring-ring/40 focus:border-primary transition-all"
            />
          </div>
          <button className="flex items-center gap-1.5 px-3 py-2 text-sm text-muted-foreground border border-border rounded-lg hover:bg-secondary transition-all">
            <Filter size={13} />
            Filter
          </button>
        </div>
      </div>

      {/* Filter tabs */}
      <div className="px-5 border-b border-border flex gap-0 overflow-x-auto">
        {filterTabs.map((tab) => (
          <button
            key={`filter-tab-${tab.key}`}
            onClick={() => setFilter(tab.key)}
            className={`flex items-center gap-1.5 px-4 py-3 text-sm font-medium whitespace-nowrap border-b-2 transition-all ${
              filter === tab.key
                ? `border-primary ${tab.color}`
                : 'border-transparent text-muted-foreground hover:text-foreground'
            }`}
          >
            {tab.label}
            <span className={`text-xs px-1.5 py-0.5 rounded-full font-medium ${
              filter === tab.key ? 'bg-primary/10 text-primary' : 'bg-secondary text-muted-foreground'
            }`}>
              {filterCounts[tab.key]}
            </span>
          </button>
        ))}
      </div>

      {/* Table */}
      <div className="overflow-x-auto">
        <table className="min-w-[900px] w-full">
          <thead>
            <tr className="sticky top-0 border-b border-border bg-secondary/80 backdrop-blur">
              <th className="px-4 py-3 text-left">
                <button
                  onClick={() => handleSort('index')}
                  className="flex items-center gap-1 text-xs font-medium text-muted-foreground uppercase tracking-wide hover:text-foreground transition-colors"
                >
                  # <SortIcon field="index" />
                </button>
              </th>
              <th className="px-4 py-3 text-left text-xs font-medium text-muted-foreground uppercase tracking-wide">Claim</th>
              <th className="px-4 py-3 text-left">
                <button
                  onClick={() => handleSort('verdict')}
                  className="flex items-center gap-1 text-xs font-medium text-muted-foreground uppercase tracking-wide hover:text-foreground transition-colors"
                >
                  Verdict <SortIcon field="verdict" />
                </button>
              </th>
              <th className="px-4 py-3 text-left">
                <button
                  onClick={() => handleSort('confidence')}
                  className="flex items-center gap-1 text-xs font-medium text-muted-foreground uppercase tracking-wide hover:text-foreground transition-colors"
                >
                  Confidence <SortIcon field="confidence" />
                </button>
              </th>
              <th className="px-4 py-3 text-left text-xs font-medium text-muted-foreground uppercase tracking-wide">Category</th>
              <th className="px-4 py-3 text-left text-xs font-medium text-muted-foreground uppercase tracking-wide">Sources</th>
              <th className="px-4 py-3 text-left text-xs font-medium text-muted-foreground uppercase tracking-wide">Detail</th>
            </tr>
          </thead>
          <tbody>
  {filtered.length === 0 ? (
    <tr>
      <td colSpan={7} className="py-10 text-center">
        <div className="flex flex-col items-center gap-3">
          <Search className="text-muted-foreground" size={36} />
          <h3 className="font-semibold text-foreground">
            No matching claims
          </h3>
          <p className="text-sm text-muted-foreground">
            Try changing the search term or filter.
          </p>
        </div>
      </td>
    </tr>
  ) : (
    filtered.map((claim) => {
      const VerdictIcon = verdictIcons[claim.verdict];
      const isExpanded = expandedId === claim.id;

      return (
        <React.Fragment key={claim.id}>
          <tr
            className={`border-b border-border hover:bg-primary/5 transition-colors cursor-pointer ${
              claim.verdict === 'hallucinated'
                ? 'bg-[var(--hallucinated-bg)]/30'
                : ''
            }`}
            onClick={() => setExpandedId(isExpanded ? null : claim.id)}
          >
            <td className="px-4 py-3.5 text-sm text-muted-foreground tabular-nums font-medium">
              {claim.index}
            </td>

            <td className="px-4 py-3.5 max-w-sm">
              <p className="text-sm text-foreground leading-snug line-clamp-2">
                {claim.text}
              </p>
            </td>

            <td className="px-4 py-3.5">
              <Badge variant={claim.verdict}>
                <VerdictIcon size={10} />
                {verdictLabels[claim.verdict]}
              </Badge>
            </td>

            <td className="px-4 py-3.5 min-w-[140px]">
              <ConfidenceBar score={claim.confidence} />
            </td>

            <td className="px-4 py-3.5">
              <span className="text-xs text-muted-foreground bg-secondary px-2 py-1 rounded-md">
                {claim.category}
              </span>
            </td>

            <td className="px-4 py-3.5 text-sm text-muted-foreground tabular-nums">
              {claim.sourcesCount}
            </td>

            <td className="px-4 py-3.5">
              <Link
                href="/claim-detail"

                onClick={(e) => {
                  e.stopPropagation();
                  localStorage.setItem(
                    'selectedClaimIndex',
                    String(claim.index - 1)
                  );
                }}
                className="flex items-center gap-1 text-xs text-primary hover:underline font-medium"

              >
                View <ExternalLink size={11} />
              </Link>
            </td>
          </tr>

          {isExpanded && (
            <tr className="border-b border-border bg-secondary/20 fade-in">
              <td colSpan={7} className="px-8 py-3">
                <p className="text-sm text-secondary-foreground leading-relaxed">
                  {claim.explanation}
                </p>

                <Link
                  href="/claim-detail"
                  className="inline-flex items-center gap-1 text-xs text-primary hover:underline mt-2 font-medium"
                >
                  View full evidence and sources
                  <ExternalLink size={11} />
                </Link>
              </td>
            </tr>
          )}
        </React.Fragment>
      );
    })
  )}
</tbody>
        </table>
      </div>

      {/* Pagination */}
     <div className="px-5 py-4 flex flex-col sm:flex-row gap-3 sm:items-center sm:justify-between border-t border-border">
        <p className="text-xs text-muted-foreground">
          Showing <span className="font-medium text-foreground">{filtered.length}</span> of{' '}
          <span className="font-medium text-foreground">{allClaims.length}</span> claims
        </p>
        <div className="flex items-center gap-1">
          {[1].map((page) => (
            <button
              key={`page-${page}`}
              className="w-8 h-8 rounded-lg text-xs font-medium bg-primary text-white"
            >
              {page}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}