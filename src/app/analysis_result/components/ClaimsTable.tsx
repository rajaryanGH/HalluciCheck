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

const allClaims: Claim[] = [
  {
    id: 'claim-001',
    index: 1,
    text: 'Quantum computers use qubits that can exist in superposition of 0 and 1 simultaneously.',
    verdict: 'verified',
    confidence: 94,
    category: 'Physics',
    sourcesCount: 7,
    explanation: 'Well-established quantum mechanical principle, confirmed by multiple peer-reviewed sources.',
  },
  {
    id: 'claim-002',
    index: 2,
    text: "IBM's 1000-qubit quantum processor achieved quantum supremacy over classical computers in 2023.",
    verdict: 'hallucinated',
    confidence: 12,
    category: 'Technology',
    sourcesCount: 4,
    explanation: "IBM released Condor (1,121 qubits) in 2023 but did not claim quantum supremacy. Google's 2019 claim remains contested.",
  },
  {
    id: 'claim-003',
    index: 3,
    text: 'Quantum entanglement allows instantaneous communication across any distance.',
    verdict: 'hallucinated',
    confidence: 8,
    category: 'Physics',
    sourcesCount: 6,
    explanation: "Entanglement cannot transmit information faster than light — this violates the no-communication theorem. A common misconception in AI responses.",
  },
  {
    id: 'claim-004',
    index: 4,
    text: 'Shor\'s algorithm can factor large integers exponentially faster than the best known classical algorithms.',
    verdict: 'verified',
    confidence: 91,
    category: 'Algorithms',
    sourcesCount: 5,
    explanation: "Shor's algorithm runs in polynomial time O((log N)³), confirmed by original 1994 paper and subsequent literature.",
  },
  {
    id: 'claim-005',
    index: 5,
    text: 'Current quantum computers require cooling to near absolute zero, approximately -273°C.',
    verdict: 'verified',
    confidence: 88,
    category: 'Engineering',
    sourcesCount: 4,
    explanation: 'Superconducting qubits typically operate at 15 millikelvin, close to absolute zero. Verified by hardware documentation.',
  },
  {
    id: 'claim-006',
    index: 6,
    text: 'Google achieved quantum supremacy in 2019 using a 72-qubit processor called Sycamore.',
    verdict: 'disputed',
    confidence: 47,
    category: 'Technology',
    sourcesCount: 8,
    explanation: "Google's Sycamore had 53 qubits (not 72). The supremacy claim itself is disputed by IBM researchers who argued classical simulation was feasible.",
  },
  {
    id: 'claim-007',
    index: 7,
    text: 'Quantum error correction requires at least 1,000 physical qubits to encode a single logical qubit.',
    verdict: 'uncertain',
    confidence: 52,
    category: 'Engineering',
    sourcesCount: 3,
    explanation: 'Estimates vary widely (100–10,000+) depending on error rates and the correction code used. No single authoritative figure exists.',
  },
  {
    id: 'claim-008',
    index: 8,
    text: "Grover's algorithm provides a quadratic speedup for searching unsorted databases.",
    verdict: 'verified',
    confidence: 96,
    category: 'Algorithms',
    sourcesCount: 6,
    explanation: "Grover's algorithm achieves O(√N) complexity vs O(N) classical, a proven quadratic speedup.",
  },
  {
    id: 'claim-009',
    index: 9,
    text: 'Quantum computers will make all current RSA encryption obsolete by 2027.',
    verdict: 'hallucinated',
    confidence: 14,
    category: 'Security',
    sourcesCount: 5,
    explanation: 'No credible timeline consensus exists for cryptographically relevant quantum computers. NIST projects 10–20+ years. Specific year claims are speculative.',
  },
  {
    id: 'claim-010',
    index: 10,
    text: 'D-Wave Systems produces quantum annealing computers, which are distinct from gate-based quantum computers.',
    verdict: 'verified',
    confidence: 89,
    category: 'Technology',
    sourcesCount: 4,
    explanation: "D-Wave's quantum annealers use a different paradigm than universal gate-based systems. Well-documented technical distinction.",
  },
  {
    id: 'claim-011',
    index: 11,
    text: 'China completed a 10,000-qubit quantum network in 2024, connecting 16 cities.',
    verdict: 'hallucinated',
    confidence: 7,
    category: 'Infrastructure',
    sourcesCount: 2,
    explanation: 'No verified reports of a 10,000-qubit national network. China operates quantum key distribution satellite networks, not qubit networks of this scale.',
  },
];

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

export default function ClaimsTable() {
  const [filter, setFilter] = useState<FilterTab>('all');
  const [search, setSearch] = useState('');
  const [sortField, setSortField] = useState<SortField>('index');
  const [sortDir, setSortDir] = useState<SortDir>('asc');
  const [expandedId, setExpandedId] = useState<string | null>(null);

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
        <div className="flex items-center gap-2">
          <div className="relative">
            <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground" />
            <input
              type="text"
              placeholder="Search claims..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="pl-8 pr-3 py-2 text-sm border border-input rounded-lg bg-background focus:outline-none focus:ring-2 focus:ring-ring/40 focus:border-primary w-48 transition-all"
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
        <table className="w-full">
          <thead>
            <tr className="border-b border-border bg-secondary/30">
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
            {filtered.map((claim) => {
              const VerdictIcon = verdictIcons[claim.verdict];
              const isExpanded = expandedId === claim.id;
              return (
                <React.Fragment key={claim.id}>
                  <tr
                    className={`border-b border-border hover:bg-secondary/40 transition-colors cursor-pointer ${
                      claim.verdict === 'hallucinated' ? 'bg-[var(--hallucinated-bg)]/30' : ''
                    }`}
                    onClick={() => setExpandedId(isExpanded ? null : claim.id)}
                  >
                    <td className="px-4 py-3.5 text-sm text-muted-foreground tabular-nums font-medium">
                      {claim.index}
                    </td>
                    <td className="px-4 py-3.5 max-w-sm">
                      <p className="text-sm text-foreground leading-snug line-clamp-2">{claim.text}</p>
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
                        onClick={(e) => e.stopPropagation()}
                        className="flex items-center gap-1 text-xs text-primary hover:underline font-medium"
                      >
                        View <ExternalLink size={11} />
                      </Link>
                    </td>
                  </tr>
                  {isExpanded && (
                    <tr key={`${claim.id}-expanded`} className="border-b border-border bg-secondary/20 fade-in">
                      <td colSpan={7} className="px-8 py-3">
                        <p className="text-sm text-secondary-foreground leading-relaxed">{claim.explanation}</p>
                        <Link href="/claim-detail" className="inline-flex items-center gap-1 text-xs text-primary hover:underline mt-2 font-medium">
                          View full evidence and sources <ExternalLink size={11} />
                        </Link>
                      </td>
                    </tr>
                  )}
                </React.Fragment>
              );
            })}
          </tbody>
        </table>
      </div>

      {/* Pagination */}
      <div className="px-5 py-4 flex items-center justify-between border-t border-border">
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