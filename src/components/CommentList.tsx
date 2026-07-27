import React, { useState } from 'react';
import {
  Search,
  Filter,
  Copy,
  Check,
  Send,
  MessageCircle,
  Sparkles,
  User,
  ArrowUpDown,
  ExternalLink,
  Zap,
} from 'lucide-react';
import { AnalyzedComment, BuyingIntentLevel, LeadStatus } from '../types';
import { getIntentBadge, getStatusBadge, getUrgencyBadge } from '../utils/formatters';

interface CommentListProps {
  comments: AnalyzedComment[];
  onSelectComment: (comment: AnalyzedComment) => void;
  onUpdateStatus: (commentId: string, status: LeadStatus) => void;
  onGenerateCustomReply: (comment: AnalyzedComment, type: 'dm' | 'public') => void;
}

export const CommentList: React.FC<CommentListProps> = ({
  comments,
  onSelectComment,
  onUpdateStatus,
}) => {
  const [selectedIntentFilter, setSelectedIntentFilter] = useState<string>('ALL');
  const [selectedStatusFilter, setSelectedStatusFilter] = useState<string>('ALL');
  const [searchQuery, setSearchQuery] = useState('');
  const [sortBy, setSortBy] = useState<'SCORE_DESC' | 'URGENCY' | 'NAME'>('SCORE_DESC');
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const handleCopyText = (text: string, id: string) => {
    navigator.clipboard.writeText(text);
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 2000);
  };

  // Filtering Logic
  const filteredComments = comments.filter((c) => {
    // Intent filter
    if (selectedIntentFilter !== 'ALL' && c.intentLevel !== selectedIntentFilter) {
      if (selectedIntentFilter === 'URGENT' && c.urgency !== 'HIGH') return false;
      if (selectedIntentFilter !== 'URGENT') return false;
    }

    // Status filter
    if (selectedStatusFilter !== 'ALL' && c.status !== selectedStatusFilter) {
      return false;
    }

    // Search query
    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase();
      const matchName = c.username.toLowerCase().includes(q);
      const matchText = c.text.toLowerCase().includes(q);
      const matchSignal = c.buyingSignal.toLowerCase().includes(q);
      return matchName || matchText || matchSignal;
    }

    return true;
  });

  // Sorting Logic
  const sortedComments = [...filteredComments].sort((a, b) => {
    if (sortBy === 'SCORE_DESC') {
      return b.intentScore - a.intentScore;
    }
    if (sortBy === 'URGENCY') {
      const urgencyRank = { HIGH: 3, MEDIUM: 2, LOW: 1 };
      return urgencyRank[b.urgency] - urgencyRank[a.urgency];
    }
    if (sortBy === 'NAME') {
      return a.username.localeCompare(b.username);
    }
    return 0;
  });

  // Counts for tabs
  const countHigh = comments.filter((c) => c.intentLevel === 'HIGH_INTENT').length;
  const countMedium = comments.filter((c) => c.intentLevel === 'MEDIUM_INTENT').length;
  const countObjection = comments.filter((c) => c.intentLevel === 'OBJECTION').length;
  const countSupport = comments.filter((c) => c.intentLevel === 'SUPPORT').length;
  const countSpam = comments.filter((c) => c.intentLevel === 'SPAM').length;

  return (
    <div className="rounded-2xl border border-neutral-200 bg-white shadow-sm overflow-hidden">
      {/* Table Header Controls */}
      <div className="border-b border-neutral-200 p-4 sm:p-5">
        <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
          <div>
            <h3 className="text-sm font-bold text-neutral-900 flex items-center">
              <Sparkles className="mr-2 h-4 w-4 text-rose-600" /> Analyzed Comments ({sortedComments.length} Shown)
            </h3>
            <p className="text-xs text-neutral-500 font-medium">
              Filtered & prioritized by AI buying intent score
            </p>
          </div>

          {/* Search & Sort Input */}
          <div className="flex flex-wrap items-center gap-2">
            <div className="relative flex-1 sm:w-64">
              <Search className="absolute left-3 top-2.5 h-3.5 w-3.5 text-neutral-400" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search username or keyword..."
                className="w-full rounded-xl border border-neutral-300 bg-neutral-50 pl-9 pr-3 py-1.5 text-xs text-neutral-900 placeholder-neutral-400 focus:border-[#0095f6] focus:bg-white focus:outline-none font-medium"
              />
            </div>

            <div className="flex items-center space-x-1 rounded-xl border border-neutral-300 bg-neutral-50 px-2.5 py-1.5 text-xs text-neutral-700">
              <ArrowUpDown className="mr-1 h-3.5 w-3.5 text-neutral-500" />
              <select
                value={sortBy}
                onChange={(e: any) => setSortBy(e.target.value)}
                className="bg-transparent text-neutral-800 focus:outline-none cursor-pointer text-xs font-semibold"
              >
                <option value="SCORE_DESC" className="bg-white">Highest Intent Score</option>
                <option value="URGENCY" className="bg-white">Urgency First</option>
                <option value="NAME" className="bg-white">Username A-Z</option>
              </select>
            </div>
          </div>
        </div>

        {/* Filter Pills */}
        <div className="mt-4 flex flex-wrap items-center gap-1.5 border-t border-neutral-200 pt-3">
          <button
            onClick={() => setSelectedIntentFilter('ALL')}
            className={`rounded-lg px-3 py-1 text-xs font-semibold transition ${
              selectedIntentFilter === 'ALL'
                ? 'bg-neutral-900 text-white font-bold'
                : 'bg-neutral-100 text-neutral-700 hover:text-neutral-900 border border-neutral-200'
            }`}
          >
            All ({comments.length})
          </button>

          <button
            onClick={() => setSelectedIntentFilter('HIGH_INTENT')}
            className={`rounded-lg px-3 py-1 text-xs font-semibold transition ${
              selectedIntentFilter === 'HIGH_INTENT'
                ? 'bg-emerald-100 text-emerald-800 border border-emerald-300 font-bold'
                : 'bg-neutral-100 text-neutral-700 hover:text-neutral-900 border border-neutral-200'
            }`}
          >
            🎯 High Intent ({countHigh})
          </button>

          <button
            onClick={() => setSelectedIntentFilter('MEDIUM_INTENT')}
            className={`rounded-lg px-3 py-1 text-xs font-semibold transition ${
              selectedIntentFilter === 'MEDIUM_INTENT'
                ? 'bg-sky-100 text-sky-800 border border-sky-300 font-bold'
                : 'bg-neutral-100 text-neutral-700 hover:text-neutral-900 border border-neutral-200'
            }`}
          >
            💡 Inquiries ({countMedium})
          </button>

          <button
            onClick={() => setSelectedIntentFilter('OBJECTION')}
            className={`rounded-lg px-3 py-1 text-xs font-semibold transition ${
              selectedIntentFilter === 'OBJECTION'
                ? 'bg-amber-100 text-amber-800 border border-amber-300 font-bold'
                : 'bg-neutral-100 text-neutral-700 hover:text-neutral-900 border border-neutral-200'
            }`}
          >
            ⚠️ Objections ({countObjection})
          </button>

          <button
            onClick={() => setSelectedIntentFilter('SUPPORT')}
            className={`rounded-lg px-3 py-1 text-xs font-semibold transition ${
              selectedIntentFilter === 'SUPPORT'
                ? 'bg-indigo-100 text-indigo-800 border border-indigo-300 font-bold'
                : 'bg-neutral-100 text-neutral-700 hover:text-neutral-900 border border-neutral-200'
            }`}
          >
            🎧 Support ({countSupport})
          </button>

          <button
            onClick={() => setSelectedIntentFilter('SPAM')}
            className={`rounded-lg px-3 py-1 text-xs font-semibold transition ${
              selectedIntentFilter === 'SPAM'
                ? 'bg-rose-100 text-rose-800 border border-rose-300 font-bold'
                : 'bg-neutral-100 text-neutral-700 hover:text-neutral-900 border border-neutral-200'
            }`}
          >
            🚫 Spam ({countSpam})
          </button>
        </div>
      </div>

      {/* Comment List Items */}
      <div className="divide-y divide-neutral-200">
        {sortedComments.length === 0 ? (
          <div className="p-8 text-center text-xs text-neutral-500 font-medium">
            No comments match the selected filter criteria.
          </div>
        ) : (
          sortedComments.map((comment) => {
            const badge = getIntentBadge(comment.intentLevel);
            const statusBadge = getStatusBadge(comment.status);
            const urgencyBadge = getUrgencyBadge(comment.urgency);

            return (
              <div
                key={comment.id}
                className="group p-4 transition hover:bg-neutral-50/80 sm:p-5"
              >
                <div className="flex flex-col gap-3 lg:flex-row lg:items-start lg:justify-between">
                  {/* Left Column: Instagram User & Comment */}
                  <div className="flex-1 space-y-2">
                    <div className="flex flex-wrap items-center gap-2">
                      {/* Instagram Story Gradient Ring Avatar */}
                      <div className="flex h-8 w-8 items-center justify-center rounded-full bg-gradient-to-tr from-[#f09433] via-[#dc2743] to-[#bc1888] p-0.5 shrink-0">
                        <div className="flex h-full w-full items-center justify-center rounded-full bg-white">
                          <User className="h-3.5 w-3.5 text-neutral-800" />
                        </div>
                      </div>

                      <span className="font-bold text-xs text-neutral-900">@{comment.username}</span>

                      {/* Intent Badge */}
                      <span className={`inline-flex items-center rounded-full border px-2.5 py-0.5 text-[10px] font-bold ${badge.bg}`}>
                        <span className={`mr-1.5 h-1.5 w-1.5 rounded-full ${badge.dot}`} />
                        {badge.shortLabel}
                      </span>

                      {/* Intent Score */}
                      <span className="rounded-md bg-neutral-100 border border-neutral-200 px-2 py-0.5 text-[10px] font-mono font-bold text-neutral-700">
                        Score: {comment.intentScore}/100
                      </span>

                      {/* Urgency */}
                      <span className={`rounded-full border px-2 py-0.5 text-[10px] font-semibold ${urgencyBadge.bg}`}>
                        {urgencyBadge.label}
                      </span>

                      {/* Status Badge */}
                      <span className={`rounded-full border px-2 py-0.5 text-[10px] font-semibold ${statusBadge.bg}`}>
                        {statusBadge.label}
                      </span>
                    </div>

                    {/* Comment Text */}
                    <p className="text-xs text-neutral-800 leading-relaxed font-medium bg-neutral-50 p-3 rounded-xl border border-neutral-200">
                      "{comment.text}"
                    </p>

                    {/* AI Extracted Buying Signal */}
                    {comment.buyingSignal && (
                      <div className="flex items-start space-x-1.5 text-[11px] text-emerald-700 font-medium">
                        <Zap className="h-3.5 w-3.5 shrink-0 mt-0.5 text-emerald-600" />
                        <span><strong>Buying Signal:</strong> {comment.buyingSignal}</span>
                      </div>
                    )}
                  </div>

                  {/* Right Column: AI Instagram Direct DM Response */}
                  <div className="lg:w-80 shrink-0 space-y-2.5 pt-2 lg:pt-0 border-t lg:border-t-0 border-neutral-200">
                    <div className="rounded-xl border border-neutral-200 bg-neutral-50 p-3 space-y-2">
                      <div className="flex items-center justify-between text-[11px]">
                        <span className="font-bold text-[#0095f6] flex items-center">
                          <Send className="mr-1 h-3 w-3" /> Instagram DM Draft
                        </span>
                        <button
                          onClick={() => handleCopyText(comment.suggestedPrivateDM, `dm-${comment.id}`)}
                          className="flex items-center space-x-1 text-neutral-500 hover:text-neutral-900 transition"
                        >
                          {copiedId === `dm-${comment.id}` ? (
                            <span className="text-emerald-600 flex items-center font-bold">
                              <Check className="mr-0.5 h-3 w-3" /> Copied!
                            </span>
                          ) : (
                            <span className="flex items-center font-semibold">
                              <Copy className="mr-0.5 h-3 w-3" /> Copy DM
                            </span>
                          )}
                        </button>
                      </div>

                      <p className="text-[11px] text-neutral-700 line-clamp-2 italic font-sans font-medium">
                        "{comment.suggestedPrivateDM}"
                      </p>
                    </div>

                    {/* Quick Action Controls */}
                    <div className="flex items-center justify-between gap-1.5">
                      <div className="flex items-center space-x-1">
                        <button
                          onClick={() => onUpdateStatus(comment.id, 'CONTACTED')}
                          className={`rounded-lg px-2.5 py-1 text-[10px] font-semibold transition ${
                            comment.status === 'CONTACTED'
                              ? 'bg-amber-100 text-amber-800 border border-amber-300 font-bold'
                              : 'bg-neutral-100 text-neutral-600 hover:text-neutral-900 border border-neutral-200'
                          }`}
                        >
                          Mark Contacted
                        </button>
                        <button
                          onClick={() => onUpdateStatus(comment.id, 'CONVERTED')}
                          className={`rounded-lg px-2.5 py-1 text-[10px] font-semibold transition ${
                            comment.status === 'CONVERTED'
                              ? 'bg-emerald-100 text-emerald-800 border border-emerald-300 font-bold'
                              : 'bg-neutral-100 text-neutral-600 hover:text-neutral-900 border border-neutral-200'
                          }`}
                        >
                          Converted 🎉
                        </button>
                      </div>

                      <button
                        onClick={() => onSelectComment(comment)}
                        className="flex items-center space-x-1 rounded-lg bg-[#0095f6] px-3 py-1 text-[11px] font-bold text-white shadow-sm hover:bg-[#1877f2] transition"
                      >
                        <MessageCircle className="h-3 w-3" />
                        <span>Manage Lead</span>
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            );
          })
        )}
      </div>
    </div>
  );
};
