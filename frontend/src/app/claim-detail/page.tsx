'use client';

import React, { useEffect, useState } from 'react';
import AppLayout from '@/components/AppLayout';
import ClaimDetailHeader from '@/app/claim-detail/components/ClaimDetailHeader';
import ClaimVerdictPanel from '@/app/claim-detail/components/ClaimVerdictPanel';
import ClaimExplanationPanel from '@/app/claim-detail/components/ClaimExplanationPanel';
import EvidencePanel from '@/app/claim-detail/components/EvidencePanel';
import RelatedClaims from '@/app/claim-detail/components/RelatedClaims';
import SuggestedCorrection from '@/app/claim-detail/components/SuggestedCorrection';

export default function ClaimDetailPage() {
  const [claim, setClaim] = useState<any>(null);

  useEffect(() => {
    const storedResult = localStorage.getItem('analysisResult');
    const storedIndex = localStorage.getItem('selectedClaimIndex');

    if (!storedResult || storedIndex === null) {
      return;
    }

    try {
      const result = JSON.parse(storedResult);
      const index = Number(storedIndex);

      if (result.claims && result.claims[index]) {
        setClaim(result.claims[index]);
      }
    } catch (error) {
      console.error('Failed to load claim detail:', error);
    }
  }, []);

  if (!claim) {
    return (
      <AppLayout>
        <div className="flex items-center justify-center py-20">
          <p className="text-sm text-muted-foreground">
            Loading claim...
          </p>
        </div>
      </AppLayout>
    );
  }

  return (
    <AppLayout>
      <ClaimDetailHeader claim={claim} />

      <div className="mt-6 flex flex-col gap-6">
        <ClaimVerdictPanel claim={claim} />

        <div className="grid grid-cols-1 lg:grid-cols-5 gap-6">
          <div className="lg:col-span-2 flex flex-col gap-6">
            <ClaimExplanationPanel claim={claim} />
            <SuggestedCorrection claim={claim} />
          </div>

          <div className="lg:col-span-3">
            <EvidencePanel claim={claim} />
          </div>
        </div>

        <RelatedClaims currentClaim={claim} />
      </div>
    </AppLayout>
  );
}