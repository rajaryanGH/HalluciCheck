import React from 'react';
import AppLayout from '@/components/AppLayout';
import SubmissionForm from '@/app/components/SubmissionForm';
import RecentSubmissionsSidebar from '@/app/components/RecentSubmissionsSidebar';
import SubmissionTips from '@/app/components/SubmissionTips';

export default function ContentSubmissionPage() {
  return (
    <AppLayout>
      <div className="mb-6">
        <h1 className="text-2xl font-semibold text-foreground">Verify AI-Generated Content</h1>
        <p className="text-sm text-muted-foreground mt-1">
          Paste any AI response below. HalluciCheck will extract claims, cross-reference them against authoritative sources, and flag potential hallucinations.
        </p>
      </div>
      <div className="grid grid-cols-1 lg:grid-cols-3 xl:grid-cols-4 gap-6">
        <div className="lg:col-span-2 xl:col-span-3 flex flex-col gap-5">
          <SubmissionForm />
          <SubmissionTips />
        </div>
        <div className="lg:col-span-1 xl:col-span-1">
          <RecentSubmissionsSidebar />
        </div>
      </div>
    </AppLayout>
  );
}