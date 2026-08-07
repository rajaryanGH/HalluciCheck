'use client';

import React, { useState } from 'react';
import { Wand2, Copy, CheckCircle, ChevronDown, ChevronUp } from 'lucide-react';
import { toast } from 'sonner';

export default function SuggestedCorrection() {
  const [copied, setCopied] = useState(false);
  const [showDiff, setShowDiff] = useState(false);

  const corrected = "In 2019, Google demonstrated quantum computational advantage using their Sycamore processor, which has 54 qubits (53 functional). The experiment completed a specific task in 200 seconds that Google estimated would take classical supercomputers approximately 10,000 years — though IBM researchers contested this, arguing a classical simulation could be done in 2.5 days.";

  const handleCopy = () => {
    navigator.clipboard?.writeText(corrected)?.then(() => {
      setCopied(true);
      toast?.success('Corrected text copied');
      setTimeout(() => setCopied(false), 2000);
    });
  };

  return (
    <div className="card-elevated p-5 flex flex-col gap-4">
      <div className="flex items-center gap-2">
        <div className="w-7 h-7 rounded-lg gradient-primary-bg flex items-center justify-center">
          <Wand2 size={14} className="text-white" />
        </div>
        <div>
          <h3 className="text-sm font-semibold text-foreground">Suggested Correction</h3>
          <p className="text-xs text-muted-foreground">AI-generated rewrite with verified facts</p>
        </div>
      </div>

      <div className="bg-[var(--verified-bg)] border border-[#a7f3d0] rounded-xl p-4">
        <p className="text-sm text-foreground leading-relaxed">{corrected}</p>
      </div>

      <div className="flex items-center justify-between gap-2">
        <button
          onClick={() => setShowDiff(!showDiff)}
          className="flex items-center gap-1.5 text-xs text-muted-foreground hover:text-foreground transition-colors"
        >
          {showDiff ? <ChevronUp size={13} /> : <ChevronDown size={13} />}
          {showDiff ? 'Hide' : 'Show'} changes
        </button>
        <button
          onClick={handleCopy}
          className="flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium border border-border rounded-lg hover:bg-secondary transition-all active:scale-95"
        >
          {copied ? (
            <><CheckCircle size={12} className="text-verified" /> Copied!</>
          ) : (
            <><Copy size={12} /> Copy correction</>
          )}
        </button>
      </div>

      {showDiff && (
        <div className="fade-in rounded-xl border border-border overflow-hidden text-xs">
          <div className="bg-[var(--hallucinated-bg)] px-3 py-2 border-b border-[#fecaca]">
            <p className="font-medium text-hallucinated mb-1">Original (incorrect)</p>
            <p className="text-foreground leading-relaxed">
              Google achieved quantum supremacy in 2019 using a{' '}
              <span className="bg-hallucinated/20 line-through px-0.5 rounded text-hallucinated font-semibold">72-qubit</span>{' '}
              processor called Sycamore.
            </p>
          </div>
          <div className="bg-[var(--verified-bg)] px-3 py-2">
            <p className="font-medium text-verified mb-1">Corrected</p>
            <p className="text-foreground leading-relaxed">
              ...using their Sycamore processor, which has{' '}
              <span className="bg-verified/20 px-0.5 rounded text-verified font-semibold">54 qubits (53 functional)</span>.
              The supremacy claim is{' '}
              <span className="bg-verified/20 px-0.5 rounded text-verified font-semibold">disputed by IBM researchers</span>.
            </p>
          </div>
        </div>
      )}

      <p className="text-xs text-muted-foreground">
        ⚠️ This correction is AI-generated. Always verify with primary sources before publishing.
      </p>
    </div>
  );
}