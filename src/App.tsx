import React, { useState, useEffect } from 'react';
import { Navbar } from './components/Navbar';
import { Sidebar } from './components/Sidebar';
import { InputTabSelector } from './components/InputTabSelector';
import { KpiSummaryCards } from './components/KpiSummaryCards';
import { IntentCharts } from './components/IntentCharts';
import { CommentList } from './components/CommentList';
import { CommentDetailModal } from './components/CommentDetailModal';
import { SalesInsightsPanel } from './components/SalesInsightsPanel';
import { InstagramApiModal } from './components/InstagramApiModal';
import { ExportModal } from './components/ExportModal';
import { HelpGuideModal } from './components/HelpGuideModal';
import { InstagramStoryFilters } from './components/InstagramStoryFilters';
import {
  AnalyzedComment,
  AnalysisSummary,
  CommentInputItem,
  InstagramApiConfig,
  LeadStatus,
  PostContext,
} from './types';

export default function App() {
  // Navigation Section State
  const [activeSection, setActiveSection] = useState('feed');
  const [selectedStoryIntent, setSelectedStoryIntent] = useState('ALL');

  // API Config State
  const [apiConfig, setApiConfig] = useState<InstagramApiConfig>(() => {
    try {
      const saved = localStorage.getItem('vyapar_api_config');
      return saved
        ? JSON.parse(saved)
        : { accessToken: '', instagramBusinessId: '', isConnected: false };
    } catch {
      return { accessToken: '', instagramBusinessId: '', isConnected: false };
    }
  });

  // Post Context
  const [postContext, setPostContext] = useState<PostContext>({
    postUrl: '',
    postCaption: '',
    productName: '',
    productPrice: '',
    checkoutLink: '',
    dmTriggerKeyword: '',
    additionalNotes: 'Respond warmly and convert high-intent comments to leads.',
  });

  // Analysis State
  const [analyzedComments, setAnalyzedComments] = useState<AnalyzedComment[]>([]);
  const [summary, setSummary] = useState<AnalysisSummary | null>(null);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [analysisError, setAnalysisError] = useState<string | null>(null);

  // Modals State
  const [selectedCommentDetail, setSelectedCommentDetail] = useState<AnalyzedComment | null>(null);
  const [isApiModalOpen, setIsApiModalOpen] = useState(false);
  const [isExportModalOpen, setIsExportModalOpen] = useState(false);
  const [isHelpModalOpen, setIsHelpModalOpen] = useState(false);

  // Run AI Analysis via Server Endpoint
  const runAnalysis = async (commentsToAnalyze: CommentInputItem[]) => {
    setIsAnalyzing(true);
    setAnalysisError(null);

    try {
      const response = await fetch('/api/analyze-comments', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          comments: commentsToAnalyze,
          postContext,
        }),
      });

      const data = await response.json();

      if (!response.ok || !data.success) {
        throw new Error(data.error || 'Failed to analyze comments.');
      }

      setAnalyzedComments(data.analyzedComments);
      setSummary(data.summary);
    } catch (err: any) {
      console.error('Error running AI analysis:', err);
      setAnalysisError(err.message || 'Error reaching AI analysis server.');
    } finally {
      setIsAnalyzing(false);
    }
  };

  // Update Lead Status
  const handleUpdateLeadStatus = (commentId: string, newStatus: LeadStatus) => {
    setAnalyzedComments((prev) =>
      prev.map((c) => (c.id === commentId ? { ...c, status: newStatus } : c))
    );
    if (selectedCommentDetail && selectedCommentDetail.id === commentId) {
      setSelectedCommentDetail((prev) => (prev ? { ...prev, status: newStatus } : null));
    }
  };

  // Save API Config
  const handleSaveApiConfig = (newConfig: InstagramApiConfig) => {
    setApiConfig(newConfig);
    try {
      localStorage.setItem('vyapar_api_config', JSON.stringify(newConfig));
    } catch (e) {
      console.error('Failed to save to localStorage:', e);
    }
  };

  const storyCounts = {
    total: analyzedComments.length,
    high: analyzedComments.filter((c) => c.intentLevel === 'HIGH_INTENT').length,
    medium: analyzedComments.filter((c) => c.intentLevel === 'MEDIUM_INTENT').length,
    objection: analyzedComments.filter((c) => c.intentLevel === 'OBJECTION').length,
    support: analyzedComments.filter((c) => c.intentLevel === 'SUPPORT').length,
    spam: analyzedComments.filter((c) => c.intentLevel === 'SPAM').length,
  };

  return (
    <div className="flex min-h-screen bg-[#fafafa] text-neutral-900 font-sans antialiased selection:bg-rose-500 selection:text-white">
      {/* Instagram Left Desktop Sidebar */}
      <Sidebar
        activeSection={activeSection}
        setActiveSection={setActiveSection}
        apiConfig={apiConfig}
        onOpenApiModal={() => setIsApiModalOpen(true)}
        onOpenExportModal={() => setIsExportModalOpen(true)}
        onOpenHelpModal={() => setIsHelpModalOpen(true)}
        hasAnalyzedData={analyzedComments.length > 0}
      />

      {/* Main App Feed Content */}
      <div className="flex-1 flex flex-col min-w-0">
        {/* Responsive Mobile Header */}
        <Navbar
          apiConfig={apiConfig}
          onOpenApiModal={() => setIsApiModalOpen(true)}
          onOpenExportModal={() => setIsExportModalOpen(true)}
          onOpenHelpModal={() => setIsHelpModalOpen(true)}
          isAnalyzing={isAnalyzing}
          hasAnalyzedData={analyzedComments.length > 0}
        />

        {/* Feed Container */}
        <main className="mx-auto w-full max-w-5xl px-4 py-6 space-y-6">
          {/* Section 1: Input Box (Fetch IG or Paste Custom Comments) */}
          {(activeSection === 'feed' || activeSection === 'api' || activeSection === 'custom') && (
            <InputTabSelector
              onAnalyze={(comments) => runAnalysis(comments)}
              isAnalyzing={isAnalyzing}
              apiConfig={apiConfig}
              onOpenApiModal={() => setIsApiModalOpen(true)}
            />
          )}

          {/* Error Feedback Banner */}
          {analysisError && (
            <div className="rounded-2xl border border-rose-500/30 bg-rose-500/10 p-4 text-xs text-rose-300">
              <strong>Analysis Warning:</strong> {analysisError}
            </div>
          )}

          {/* Analysis Loading Indicator */}
          {isAnalyzing && (
            <div className="flex flex-col items-center justify-center rounded-2xl border border-neutral-200 bg-white p-12 text-center shadow-md">
              <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-tr from-[#f09433] via-[#dc2743] to-[#bc1888] p-0.5 animate-pulse shadow-md">
                <div className="flex h-full w-full items-center justify-center rounded-[14px] bg-white">
                  <span className="text-xl">✨</span>
                </div>
              </div>
              <h3 className="mt-4 text-base font-bold text-neutral-900">
                Vyapar AI Analyzing Instagram Comments...
              </h3>
              <p className="mt-1 text-xs text-neutral-500 max-w-md">
                Evaluating buying intent, questions, sentiment, and drafting Instagram DMs...
              </p>
            </div>
          )}

          {/* Empty State when no comments analyzed yet */}
          {!isAnalyzing && analyzedComments.length === 0 && (
            <div className="rounded-2xl border border-dashed border-neutral-300 bg-white p-8 text-center shadow-sm">
              <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-tr from-[#f09433] via-[#dc2743] to-[#bc1888] p-0.5 shadow-md">
                <div className="flex h-full w-full items-center justify-center rounded-[14px] bg-white">
                  <span className="text-xl">💬</span>
                </div>
              </div>
              <h3 className="mt-4 text-base font-bold text-neutral-900">No Comments Analyzed Yet</h3>
              <p className="mt-1 text-xs text-neutral-500 max-w-md mx-auto font-medium">
                Fetch live comments directly from your Instagram post or paste custom comments above to analyze buying intent, extract leads, and generate automated DM replies.
              </p>
            </div>
          )}

          {/* Dashboard Results View */}
          {!isAnalyzing && summary && analyzedComments.length > 0 && (
            <>
              {/* Instagram Story Circles Filter Bar */}
              <InstagramStoryFilters
                selectedIntent={selectedStoryIntent}
                onSelectIntent={setSelectedStoryIntent}
                counts={storyCounts}
              />

              {/* KPI Summary Cards */}
              <KpiSummaryCards summary={summary} />

              {/* Sales Insights & Intent Analytics */}
              {(activeSection === 'feed' || activeSection === 'insights') && (
                <>
                  <SalesInsightsPanel summary={summary} />
                  <IntentCharts summary={summary} />
                </>
              )}

              {/* Instagram Feed Comment List */}
              <CommentList
                comments={
                  selectedStoryIntent === 'ALL'
                    ? analyzedComments
                    : analyzedComments.filter((c) => c.intentLevel === selectedStoryIntent)
                }
                onSelectComment={(c) => setSelectedCommentDetail(c)}
                onUpdateStatus={handleUpdateLeadStatus}
              />
            </>
          )}
        </main>
      </div>

      {/* Modals & Drawers */}
      <CommentDetailModal
        comment={selectedCommentDetail}
        onClose={() => setSelectedCommentDetail(null)}
        postContext={postContext}
        onUpdateStatus={handleUpdateLeadStatus}
      />

      <InstagramApiModal
        isOpen={isApiModalOpen}
        onClose={() => setIsApiModalOpen(false)}
        apiConfig={apiConfig}
        onSaveConfig={handleSaveApiConfig}
      />

      <ExportModal
        isOpen={isExportModalOpen}
        onClose={() => setIsExportModalOpen(false)}
        comments={analyzedComments}
      />

      <HelpGuideModal
        isOpen={isHelpModalOpen}
        onClose={() => setIsHelpModalOpen(false)}
      />
    </div>
  );
}

