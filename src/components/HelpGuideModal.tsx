import React from 'react';
import { X, Sparkles, Target, Key, MessageCircle, HelpCircle, CheckCircle } from 'lucide-react';

interface HelpGuideModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const HelpGuideModal: React.FC<HelpGuideModalProps> = ({ isOpen, onClose }) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-neutral-900/40 p-4 backdrop-blur-sm animate-fade-in">
      <div className="w-full max-w-xl rounded-2xl border border-neutral-200 bg-white p-6 shadow-2xl overflow-y-auto max-h-[85vh]">
        <div className="flex items-center justify-between border-b border-neutral-200 pb-4">
          <div className="flex items-center space-x-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-rose-50 border border-rose-200 text-rose-600">
              <HelpCircle className="h-5 w-5" />
            </div>
            <div>
              <h3 className="text-base font-bold text-neutral-900">How Vyapar AI Works</h3>
              <p className="text-xs text-neutral-500 font-medium">Instagram Comment Intent Classification & Lead Intelligence</p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="rounded-lg p-1.5 text-neutral-400 hover:bg-neutral-100 hover:text-neutral-800"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="mt-4 space-y-4 text-xs text-neutral-700">
          <div className="rounded-xl border border-neutral-200 bg-neutral-50 p-4 space-y-2">
            <h4 className="font-bold text-rose-600 flex items-center">
              <Target className="mr-1.5 h-4 w-4" /> 1. What is Buying Intent Analysis?
            </h4>
            <p className="leading-relaxed text-neutral-600 font-medium">
              When you launch products on Instagram, hundreds of comments come in. Gemini AI categorizes each comment based on psychological purchase probability:
            </p>
            <ul className="list-disc list-inside space-y-1 text-neutral-800 pt-1 font-medium">
              <li><strong className="text-emerald-700 font-bold">High Intent (80-100/100):</strong> Asking for checkout links, price checks, stock/size availability, or typing trigger keywords (e.g. "LINK", "AURA").</li>
              <li><strong className="text-sky-700 font-bold">Medium Intent (50-79/100):</strong> Feature, material, or usage questions. Warm leads needing clarification.</li>
              <li><strong className="text-amber-700 font-bold">Objections (30-49/100):</strong> Price skepticism or shipping complaints. AI generates custom value-reinforcing DMs to convert them.</li>
              <li><strong className="text-rose-700 font-bold">Spam & Bots:</strong> Automatically filtered out.</li>
            </ul>
          </div>

          <div className="rounded-xl border border-neutral-200 bg-neutral-50 p-4 space-y-2">
            <h4 className="font-bold text-rose-600 flex items-center">
              <Key className="mr-1.5 h-4 w-4" /> 2. Where & How to Share Instagram Access Token
            </h4>
            <p className="leading-relaxed text-neutral-600 font-medium">
              To fetch live Instagram comments, share your <strong>Instagram Access Token</strong> (Meta Graph User/Page Token) directly inside the app:
            </p>
            <ol className="list-decimal list-inside space-y-1 text-neutral-800 font-medium pt-1">
              <li>Click <strong>Connect Account / API Key</strong> or the <strong>Key icon</strong> in the top navigation bar.</li>
              <li>Paste your token (generated from <a href="https://developers.facebook.com/tools/explorer/" target="_blank" rel="noreferrer" className="text-rose-600 font-bold hover:underline">Meta Graph API Explorer</a> with <code className="text-rose-700 font-bold">instagram_basic</code> & <code className="text-rose-700 font-bold">instagram_manage_comments</code> permissions) into the <strong>Instagram Access Token</strong> field.</li>
              <li>Click <strong>Test Connection</strong> and press <strong>Save Credentials</strong>.</li>
            </ol>
            <p className="text-[11px] text-neutral-500 font-medium pt-1">
              🔒 Tokens are stored locally in browser state and sent only to official Meta endpoints (<code className="font-mono">graph.facebook.com</code>).
            </p>
          </div>

          <div className="rounded-xl border border-neutral-200 bg-neutral-50 p-4 space-y-2">
            <h4 className="font-bold text-rose-600 flex items-center">
              <MessageCircle className="mr-1.5 h-4 w-4" /> 3. One-Click AI DM Closing
            </h4>
            <p className="leading-relaxed text-neutral-600 font-medium">
              Click <strong>"Copy DM"</strong> on any high-intent lead card to get an AI-crafted direct message complete with your product link, discount code, and answer to their specific question.
            </p>
          </div>
        </div>

        <div className="mt-6 flex justify-end border-t border-neutral-200 pt-4">
          <button
            onClick={onClose}
            className="rounded-xl bg-gradient-to-r from-rose-500 to-purple-600 px-5 py-2 text-xs font-bold text-white shadow-sm hover:from-rose-600 hover:to-purple-700 transition"
          >
            Got it, thanks!
          </button>
        </div>
      </div>
    </div>
  );
};
