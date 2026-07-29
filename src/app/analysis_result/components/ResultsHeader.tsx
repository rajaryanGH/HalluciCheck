'use client';

import React from 'react';
import Link from 'next/link';
import { ArrowLeft, Download, Share2, RefreshCw } from 'lucide-react';
import { toast } from 'sonner';

export default function ResultsHeader() {
  return (
    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
      <div className="flex items-center gap-3">
        <Link
          href="/"
          className="p-2 rounded-lg border border-border hover:bg-secondary text-muted-foreground hover:text-foreground transition-all duration-150"
        >
          <ArrowLeft size={16} />
        </Link>
        <div>
          <div className="flex items-center gap-2">
            <h1 className="text-2xl font-semibold text-foreground">Analysis Results</h1>
            <span className="text-xs font-medium text-muted-foreground bg-secondary border border-border px-2 py-0.5 rounded-full">
              #TL-2851
            </span>
          </div>
          <p className="text-sm text-muted-foreground mt-0.5">
            GPT-4 response on quantum computing · Analyzed Jul 29, 2026 at 09:01
          </p>
        </div>
      </div>
      <div className="flex items-center gap-2 flex-wrap">
        <button
          onClick={() => toast?.info('Re-running analysis with latest sources...')}
          className="flex items-center gap-1.5 px-3 py-2 text-sm font-medium text-muted-foreground border border-border rounded-lg hover:bg-secondary transition-all duration-150 active:scale-95"
        >
          <RefreshCw size={14} />
          Re-analyze
        </button>
        <button
          onClick={() => toast?.success('Link copied to clipboard')}
          className="flex items-center gap-1.5 px-3 py-2 text-sm font-medium text-muted-foreground border border-border rounded-lg hover:bg-secondary transition-all duration-150 active:scale-95"
        >
          <Share2 size={14} />
          Share
        </button>
        <button
          onClick={() => toast?.success('PDF report exported successfully')}
          className="flex items-center gap-1.5 px-3 py-2 text-sm font-medium text-white gradient-primary-bg rounded-lg hover:opacity-90 transition-all duration-150 active:scale-95"
        >
          <Download size={14} />
          Export PDF
        </button>
      </div>
    </div>
  );
}