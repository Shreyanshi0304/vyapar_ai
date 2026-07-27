import React, { useState } from 'react';
import {
  X,
  Send,
  MessageSquare,
  Copy,
  Check,
  Sparkles,
  Zap,
  Target,
  RefreshCw,
  User,
  ShoppingBag,
} from 'lucide-react';
import { AnalyzedComment, LeadStatus, PostContext } from '../types';
import { getIntentBadge, getStatusBadge, getUrgencyBadge } from '../utils/formatters';

interface CommentDetailModalProps {
  comment: AnalyzedComment | null;
  onClose: () => void;
  postContext: PostContext;
  onUpdateStatus: (commentId: string, status: LeadStatus) => void;
}

export const CommentDetailModal: React.FC<CommentDetailModalProps> = ({
  comment,
  onClose,
  postContext,
  onUpdateStatus,
}) => {
  if (!comment) return null;

  const [activeTab, setActiveTab] = useState<'dm' | 'public'>('dm');
  const [selectedTone, setSelectedTone] = useState<string>('Friendly & Professional');
  const [generatedText, setGeneratedText] = useState<string>(
    activeTab === 'dm' ? comment.suggestedPrivateDM : comment.suggestedPublicReply
  );
  const [isGenerating, setIsGenerating] = useState(false);
  const [copied, setCopied] = useState(false);

  const badge = getIntentBadge(comment.intentLevel);
  const statusBadge = getStatusBadge(comment.status);
  const urgencyBadge = getUrgencyBadge(comment.urgency);

  const handleCopy = () => {
    navigator.clipboard.writeText(generatedText);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleGenerateCustom = async () => {
    setIsGenerating(true);
    try {
      const response = await fetch('/api/generate-reply', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          commentText: comment.text,
          username: comment.username,
          intentLevel: comment.intentLevel,
          replyTone: selectedTone,
          replyType: activeTab,
          postContext,
        }),
      });

      const data = await response.json();
      if (data.reply) {
        setGeneratedText(data.reply);
      }
    } catch (err) {
      console.error('Error generating reply:', err);
    } finally {
      setIsGenerating(false);
    }
  };

  const handleSwitchTab = (tab: 'dm' | 'public') => {
    setActiveTab(tab);
    setGeneratedText(tab === 'dm' ? comment.suggestedPrivateDM : comment.suggestedPublicReply);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-sm animate-fade-in">
      <div className="w-full max-w-2xl rounded-2xl border border-[#262626] bg-[#121212] p-6 shadow-2xl overflow-y-auto max-h-[90vh]">
        {/* Header */}
        <div className="flex items-center justify-between border-b border-[#262626] pb-4">
          <div className="flex items-center space-x-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-full bg-gradient-to-tr from-[#f09433] via-[#dc2743] to-[#bc1888] p-0.5">
              <div className="flex h-full w-full items-center justify-center rounded-full bg-black">
                <User className="h-5 w-5 text-white" />
              </div>
            </div>
            <div>
              <div className="flex items-center space-x-2">
                <h3 className="text-base font-bold text-white">@{comment.username}</h3>
                <span className={`rounded-full border px-2.5 py-0.5 text-[10px] font-bold ${badge.bg}`}>
                  {badge.label}
                </span>
              </div>
              <p className="text-xs text-neutral-400">Instagram Comment Lead Details</p>
            </div>
          </div>

          <button
            onClick={onClose}
            className="rounded-lg p-1.5 text-neutral-400 hover:bg-[#262626] hover:text-white transition"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Comment Info Grid */}
        <div className="mt-4 space-y-4">
          <div className="rounded-xl border border-[#262626] bg-black p-4">
            <span className="text-[10px] font-bold uppercase tracking-wider text-neutral-500">
              Original Instagram Comment
            </span>
            <p className="mt-1 text-sm font-medium text-neutral-200 leading-relaxed">
              "{comment.text}"
            </p>
          </div>

          {/* AI Signals & Questions */}
          <div className="grid gap-3 sm:grid-cols-2">
            <div className="rounded-xl border border-emerald-500/20 bg-emerald-500/5 p-3">
              <span className="text-[10px] font-bold uppercase tracking-wider text-emerald-400 flex items-center">
                <Zap className="mr-1 h-3 w-3" /> Buying Signal
              </span>
              <p className="mt-1 text-xs text-emerald-300 font-medium">{comment.buyingSignal || 'Inquired about product'}</p>
            </div>

            <div className="rounded-xl border border-sky-500/20 bg-sky-500/5 p-3">
              <span className="text-[10px] font-bold uppercase tracking-wider text-sky-400 flex items-center">
                <Target className="mr-1 h-3 w-3" /> Intent Score
              </span>
              <p className="mt-1 text-xs text-sky-300 font-bold">
                {comment.intentScore} / 100 ({comment.urgency} Urgency)
              </p>
            </div>
          </div>

          {/* AI Reply Generator Box */}
          <div className="rounded-xl border border-[#262626] bg-black p-4 space-y-3">
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#262626] pb-3">
              <div className="flex items-center space-x-2">
                <button
                  onClick={() => handleSwitchTab('dm')}
                  className={`flex items-center space-x-1.5 rounded-lg px-3 py-1.5 text-xs font-bold transition ${
                    activeTab === 'dm'
                      ? 'bg-[#0095f6] text-white shadow'
                      : 'bg-[#1e1e1e] text-neutral-400 hover:text-white'
                  }`}
                >
                  <Send className="h-3.5 w-3.5" />
                  <span>Direct Message (DM)</span>
                </button>

                <button
                  onClick={() => handleSwitchTab('public')}
                  className={`flex items-center space-x-1.5 rounded-lg px-3 py-1.5 text-xs font-bold transition ${
                    activeTab === 'public'
                      ? 'bg-[#0095f6] text-white shadow'
                      : 'bg-[#1e1e1e] text-neutral-400 hover:text-white'
                  }`}
                >
                  <MessageSquare className="h-3.5 w-3.5" />
                  <span>Public Comment Reply</span>
                </button>
              </div>

              {/* Tone Dropdown */}
              <select
                value={selectedTone}
                onChange={(e) => setSelectedTone(e.target.value)}
                className="rounded-lg border border-[#262626] bg-[#121212] px-2.5 py-1 text-xs text-neutral-200 focus:outline-none"
              >
                <option value="Friendly & Professional">Friendly & Professional</option>
                <option value="Direct Sales Lead Closing">Direct Sales Closing</option>
                <option value="Urgent Limited Stock">Urgent Limited Stock</option>
                <option value="Casual Instagram Creator">Casual Creator Tone</option>
              </select>
            </div>

            {/* Generated Reply Text */}
            <div className="relative">
              <textarea
                rows={4}
                value={generatedText}
                onChange={(e) => setGeneratedText(e.target.value)}
                className="w-full rounded-xl border border-[#262626] bg-[#121212] p-3 text-xs text-white focus:border-[#0095f6] focus:outline-none"
              />
            </div>

            {/* Actions: Copy & Regenerate */}
            <div className="flex items-center justify-between pt-1">
              <button
                onClick={handleGenerateCustom}
                disabled={isGenerating}
                className="flex items-center space-x-1.5 rounded-lg border border-[#262626] bg-[#121212] px-3 py-1.5 text-xs font-semibold text-neutral-300 hover:bg-[#1a1a1a] disabled:opacity-50 transition"
              >
                <RefreshCw className={`h-3.5 w-3.5 ${isGenerating ? 'animate-spin' : ''}`} />
                <span>Regenerate with Tone</span>
              </button>

              <button
                onClick={handleCopy}
                className="flex items-center space-x-1.5 rounded-lg bg-[#0095f6] px-4 py-1.5 text-xs font-bold text-white hover:bg-[#1877f2] transition"
              >
                {copied ? <Check className="h-3.5 w-3.5" /> : <Copy className="h-3.5 w-3.5" />}
                <span>{copied ? 'Copied to Clipboard!' : 'Copy for Instagram'}</span>
              </button>
            </div>
          </div>

          {/* Lead Status Manager */}
          <div className="flex items-center justify-between rounded-xl border border-[#262626] bg-black p-3.5">
            <span className="text-xs font-bold text-neutral-300">Update Lead Status:</span>
            <div className="flex items-center space-x-2">
              {(['NEW', 'CONTACTED', 'CONVERTED', 'IGNORED'] as LeadStatus[]).map((st) => (
                <button
                  key={st}
                  onClick={() => onUpdateStatus(comment.id, st)}
                  className={`rounded-lg px-2.5 py-1 text-xs font-semibold transition ${
                    comment.status === st
                      ? 'bg-white text-black font-bold shadow'
                      : 'bg-[#121212] text-neutral-400 hover:text-white border border-[#262626]'
                  }`}
                >
                  {st}
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
