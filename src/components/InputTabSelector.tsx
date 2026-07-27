import React, { useState } from 'react';
import {
  Sparkles,
  Instagram,
  FileText,
  RefreshCw,
  Trash2,
  AlertCircle,
} from 'lucide-react';
import { CommentInputItem, InstagramApiConfig } from '../types';

interface InputTabSelectorProps {
  onAnalyze: (comments: CommentInputItem[]) => void;
  isAnalyzing: boolean;
  apiConfig: InstagramApiConfig;
  onOpenApiModal: () => void;
}

export const InputTabSelector: React.FC<InputTabSelectorProps> = ({
  onAnalyze,
  isAnalyzing,
  apiConfig,
  onOpenApiModal,
}) => {
  const [activeTab, setActiveTab] = useState<'api' | 'custom'>('api');

  // Instagram API state
  const [mediaUrl, setMediaUrl] = useState('');
  const [isFetchingIg, setIsFetchingIg] = useState(false);
  const [igError, setIgError] = useState<string | null>(null);

  // Custom comments state
  const [rawText, setRawText] = useState('');

  const loadSampleComments = () => {
    setRawText(`@rahul_m: Where can I buy this? Is it in stock?
@priya_k: DM me price and link please!
@crypto_bot: Follow me for $1000 daily profits!!
@anita_fashion: How much is shipping and COD available?
@vikram_s: Looks decent but price seems a bit high`);
  };

  const handleFetchFromInstagram = async () => {
    if (!apiConfig.accessToken) {
      onOpenApiModal();
      return;
    }

    setIsFetchingIg(true);
    setIgError(null);

    try {
      const response = await fetch('/api/instagram/fetch-comments', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          accessToken: apiConfig.accessToken,
          mediaIdOrUrl: mediaUrl,
        }),
      });

      const data = await response.json();

      if (!response.ok || data.error) {
        throw new Error(data.error || 'Failed to fetch comments from Instagram.');
      }

      if (data.comments && data.comments.length > 0) {
        onAnalyze(data.comments);
      } else {
        setIgError('No comments found on this post.');
      }
    } catch (err: any) {
      setIgError(err.message || 'Error communicating with Instagram API.');
    } finally {
      setIsFetchingIg(false);
    }
  };

  const handleParseAndAnalyzeCustom = () => {
    const lines = rawText.split('\n').filter((l) => l.trim().length > 0);
    const parsedComments: CommentInputItem[] = lines.map((line, index) => {
      let username = `user_${index + 1}`;
      let text = line.trim();

      if (line.includes(':')) {
        const parts = line.split(':');
        username = parts[0].replace('@', '').trim();
        text = parts.slice(1).join(':').trim();
      }

      return {
        id: `custom-${index}-${Date.now()}`,
        username: username || 'instagram_user',
        text: text || line,
        timestamp: 'Just now',
        likeCount: Math.floor(Math.random() * 5),
      };
    });

    if (parsedComments.length > 0) {
      onAnalyze(parsedComments);
    }
  };

  return (
    <div className="rounded-2xl border border-neutral-200 bg-white p-5 shadow-sm">
      {/* Navigation Tabs */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-neutral-200 pb-4">
        <div className="flex items-center space-x-2">
          <button
            onClick={() => setActiveTab('api')}
            className={`flex items-center space-x-2 rounded-xl px-4 py-2.5 text-xs font-bold transition ${
              activeTab === 'api'
                ? 'bg-gradient-to-r from-[#f09433] via-[#dc2743] to-[#bc1888] text-white shadow-md'
                : 'bg-neutral-100 text-neutral-600 hover:bg-neutral-200 hover:text-neutral-900'
            }`}
          >
            <Instagram className="h-4 w-4" />
            <span>Instagram Direct Fetch</span>
          </button>

          <button
            onClick={() => setActiveTab('custom')}
            className={`flex items-center space-x-2 rounded-xl px-4 py-2.5 text-xs font-bold transition ${
              activeTab === 'custom'
                ? 'bg-gradient-to-r from-[#f09433] via-[#dc2743] to-[#bc1888] text-white shadow-md'
                : 'bg-neutral-100 text-neutral-600 hover:bg-neutral-200 hover:text-neutral-900'
            }`}
          >
            <FileText className="h-4 w-4" />
            <span>Paste Custom Comments</span>
          </button>
        </div>

        {/* Primary Action Button */}
        <div>
          {activeTab === 'custom' && (
            <button
              onClick={handleParseAndAnalyzeCustom}
              disabled={isAnalyzing || !rawText.trim()}
              className="flex items-center space-x-2 rounded-xl bg-[#0095f6] px-5 py-2.5 text-xs font-bold text-white shadow-md transition hover:bg-[#1877f2] disabled:opacity-50"
            >
              {isAnalyzing ? (
                <>
                  <RefreshCw className="h-4 w-4 animate-spin" />
                  <span>Analyzing...</span>
                </>
              ) : (
                <>
                  <Sparkles className="h-4 w-4" />
                  <span>Analyze Comments</span>
                </>
              )}
            </button>
          )}
        </div>
      </div>

      {/* Tab 1: Instagram Graph API */}
      {activeTab === 'api' && (
        <div className="mt-4 space-y-4">
          {!apiConfig.accessToken ? (
            <div className="rounded-xl border border-amber-200 bg-amber-50 p-4 text-xs text-amber-900 flex items-start justify-between">
              <div className="flex items-start space-x-3">
                <AlertCircle className="h-5 w-5 shrink-0 text-amber-600 mt-0.5" />
                <div>
                  <h4 className="font-bold">Instagram API Token Required</h4>
                  <p className="text-amber-800/90 mt-1">
                    To pull live post comments directly from Instagram, configure your Meta Graph API Token.
                  </p>
                </div>
              </div>
              <button
                onClick={onOpenApiModal}
                className="shrink-0 rounded-lg bg-amber-500 px-3 py-1.5 font-bold text-white text-xs hover:bg-amber-600 transition"
              >
                Set Access Token
              </button>
            </div>
          ) : (
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <label className="block text-xs font-bold text-neutral-800">
                  Instagram Post URL or Media ID
                </label>
                <button
                  type="button"
                  onClick={() => setMediaUrl('3948407183683603161')}
                  className="text-[11px] text-rose-600 hover:text-rose-700 font-bold"
                >
                  Use Sample Media ID: <code className="font-mono bg-neutral-100 px-1.5 py-0.5 rounded text-rose-700 border border-neutral-200">3948407183683603161</code>
                </button>
              </div>
              <div className="flex items-center space-x-2">
                <input
                  type="text"
                  value={mediaUrl}
                  onChange={(e) => setMediaUrl(e.target.value)}
                  placeholder="e.g. 3948407183683603161"
                  className="flex-1 rounded-xl border border-neutral-300 bg-neutral-50 px-3.5 py-2.5 text-xs text-neutral-900 placeholder-neutral-400 focus:border-[#0095f6] focus:bg-white focus:outline-none font-mono"
                />
                <button
                  onClick={handleFetchFromInstagram}
                  disabled={isFetchingIg || isAnalyzing}
                  className="flex items-center space-x-1.5 rounded-xl bg-[#0095f6] px-5 py-2.5 text-xs font-bold text-white shadow-md hover:bg-[#1877f2] disabled:opacity-50 shrink-0 transition"
                >
                  <RefreshCw className={`h-3.5 w-3.5 ${isFetchingIg ? 'animate-spin' : ''}`} />
                  <span>{isFetchingIg ? 'Fetching...' : 'Fetch Live Comments'}</span>
                </button>
              </div>

              <div className="flex items-center justify-between text-[11px] text-neutral-500">
                <p>
                  <span className="text-rose-600 font-bold">Tip:</span> Meta Graph API requires the numeric Instagram Media ID associated with your connected Business Account.
                </p>
                <button
                  onClick={onOpenApiModal}
                  className="text-[#0095f6] hover:underline font-bold shrink-0 ml-2"
                >
                  Configure Token →
                </button>
              </div>

              {igError && (
                <div className="rounded-xl border border-rose-200 bg-rose-50 p-3 text-xs text-rose-800">
                  {igError}
                </div>
              )}
            </div>
          )}
        </div>
      )}

      {/* Tab 2: Paste Custom Comments */}
      {activeTab === 'custom' && (
        <div className="mt-4 space-y-3">
          <div className="flex items-center justify-between">
            <label className="block text-xs font-bold text-neutral-800">
              Paste Instagram Comments (Format: <code className="text-rose-600 font-mono">@username: comment text</code>)
            </label>
            <div className="flex items-center space-x-2">
              <button
                onClick={loadSampleComments}
                className="text-[11px] text-rose-600 hover:text-rose-700 font-bold"
              >
                + Load Example Comments
              </button>
              {rawText && (
                <button
                  onClick={() => setRawText('')}
                  className="text-[11px] text-neutral-500 hover:text-neutral-800 flex items-center space-x-1 transition"
                >
                  <Trash2 className="h-3 w-3" />
                  <span>Clear</span>
                </button>
              )}
            </div>
          </div>
          <textarea
            rows={5}
            value={rawText}
            onChange={(e) => setRawText(e.target.value)}
            placeholder="@user1: Where can I buy this?
@user2: DM me the link please!
@user3: Is COD available?"
            className="w-full rounded-xl border border-neutral-300 bg-neutral-50 p-3.5 font-mono text-xs text-neutral-900 placeholder-neutral-400 focus:border-[#0095f6] focus:bg-white focus:outline-none"
          />
        </div>
      )}
    </div>
  );
};

