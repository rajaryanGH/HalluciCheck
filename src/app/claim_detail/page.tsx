import React from 'react';
import AppLayout from '@/components/AppLayout';
import ClaimDetailHeader from '@/app/claim-detail/components/ClaimDetailHeader';
import ClaimVerdictPanel from '@/app/claim-detail/components/ClaimVerdictPanel';
import ClaimExplanationPanel from '@/app/claim-detail/components/ClaimExplanationPanel';
import EvidencePanel from '@/app/claim-detail/components/EvidencePanel';
import RelatedClaims from '@/app/claim-detail/components/RelatedClaims';
import SuggestedCorrection from '@/app/claim-detail/components/SuggestedCorrection';

export default function ClaimDetailPage() {
  return (
    <AppLayout>
      <ClaimDetailHeader />
      <div className="mt-6 flex flex-col gap-6">
        <ClaimVerdictPanel />
        <div className="grid grid-cols-1 lg:grid-cols-5 gap-6">
          <div className="lg:col-span-2 flex flex-col gap-6">
            <ClaimExplanationPanel />
            <SuggestedCorrection />
          </div>
          <div className="lg:col-span-3">
            <EvidencePanel />
          </div>
        </div>
        <RelatedClaims />
      </div>
    </AppLayout>
  );
}