import React, { useState } from 'react';
import { X, Key, CheckCircle, AlertCircle, ExternalLink, RefreshCw, ShieldCheck, Facebook } from 'lucide-react';
import { InstagramApiConfig } from '../types';

interface InstagramApiModalProps {
  isOpen: boolean;
  onClose: () => void;
  apiConfig: InstagramApiConfig;
  onSaveConfig: (config: InstagramApiConfig) => void;
}

export const InstagramApiModal: React.FC<InstagramApiModalProps> = ({
  isOpen,
  onClose,
  apiConfig,
  onSaveConfig,
}) => {
  const [token, setToken] = useState(apiConfig.accessToken || '');
  const [businessId, setBusinessId] = useState(apiConfig.instagramBusinessId || '');
  const [authType, setAuthType] = useState<'facebook_login' | 'direct_token'>('facebook_login');
  const [isTesting, setIsTesting] = useState(false);
  const [testResult, setTestResult] = useState<{ success: boolean; message: string } | null>(null);

  if (!isOpen) return null;

  const handleTestConnection = async () => {
    if (!token.trim()) {
      setTestResult({ success: false, message: 'Please enter an Access Token.' });
      return;
    }

    setIsTesting(true);
    setTestResult(null);

    try {
      // Test graph API connection
      const response = await fetch(
        `https://graph.facebook.com/v21.0/me?access_token=${encodeURIComponent(token.trim())}`
      );
      const data = await response.json();

      if (data.error) {
        let msg = data.error.message || 'Invalid Access Token.';
        if (
          data.error.message?.includes('Cannot parse access token') ||
          data.error.message?.includes('Invalid OAuth access token')
        ) {
          msg =
            'Invalid OAuth Token Format: Meta could not parse your access token. Please ensure you copied the entire User/Page token from Meta Graph API Explorer or Facebook Login (starts with EAA...).';
        }
        setTestResult({
          success: false,
          message: msg,
        });
      } else {
        setTestResult({
          success: true,
          message: `Connected successfully to Instagram / Facebook API for account: ${data.name || data.id || 'Verified Owner'}`,
        });
      }
    } catch (err: any) {
      setTestResult({
        success: false,
        message: err.message || 'Network error while testing Instagram API token.',
      });
    } finally {
      setIsTesting(false);
    }
  };

  const handleSave = () => {
    onSaveConfig({
      accessToken: token.trim(),
      instagramBusinessId: businessId.trim(),
      isConnected: !!token.trim(),
    });
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-neutral-900/40 p-4 backdrop-blur-sm animate-fade-in">
      <div className="w-full max-w-lg rounded-2xl border border-neutral-200 bg-white p-6 shadow-2xl">
        {/* Header */}
        <div className="flex items-center justify-between border-b border-neutral-200 pb-4">
          <div className="flex items-center space-x-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-tr from-rose-500 to-purple-600 p-0.5 shadow-md">
              <div className="flex h-full w-full items-center justify-center rounded-[10px] bg-white text-rose-600">
                <Key className="h-5 w-5" />
              </div>
            </div>
            <div>
              <h3 className="text-lg font-bold text-neutral-900">Instagram API Setup</h3>
              <p className="text-xs text-neutral-500 font-medium">Facebook Login & Meta Graph API Integration</p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="rounded-lg p-1.5 text-neutral-400 hover:bg-neutral-100 hover:text-neutral-800"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Content Body */}
        <div className="mt-4 space-y-4">
          {/* Setup Type Selector */}
          <div className="grid grid-cols-2 gap-2 rounded-xl bg-neutral-100 p-1 border border-neutral-200">
            <button
              onClick={() => setAuthType('facebook_login')}
              className={`flex items-center justify-center space-x-1.5 rounded-lg py-2 text-xs font-bold transition ${
                authType === 'facebook_login'
                  ? 'bg-blue-600 text-white shadow-sm'
                  : 'text-neutral-600 hover:text-neutral-900'
              }`}
            >
              <Facebook className="h-3.5 w-3.5" />
              <span>Facebook Login Setup</span>
            </button>
            <button
              onClick={() => setAuthType('direct_token')}
              className={`flex items-center justify-center space-x-1.5 rounded-lg py-2 text-xs font-bold transition ${
                authType === 'direct_token'
                  ? 'bg-rose-600 text-white shadow-sm'
                  : 'text-neutral-600 hover:text-neutral-900'
              }`}
            >
              <Key className="h-3.5 w-3.5" />
              <span>User / Page Token</span>
            </button>
          </div>

          <div className="rounded-xl border border-neutral-200 bg-neutral-50 p-3.5 text-xs text-neutral-700">
            <div className="flex items-start space-x-2">
              <ShieldCheck className="h-4 w-4 shrink-0 text-emerald-600 mt-0.5" />
              <span>
                {authType === 'facebook_login' ? (
                  <>
                    <strong>Instagram API with Facebook Login:</strong> Enables comment moderation, media management, post insights, and hashtag tracking for Instagram Business & Creator accounts.
                  </>
                ) : (
                  <>
                    Enter your <strong>Instagram / Meta Graph Access Token</strong> to pull live comments directly into the AI intent engine. Stored securely in local browser storage.
                  </>
                )}
              </span>
            </div>
          </div>

          <div>
            <label className="block text-xs font-bold text-neutral-800 mb-1">
              Instagram Access Token (User / Page Token)
            </label>
            <textarea
              rows={3}
              value={token}
              onChange={(e) => setToken(e.target.value)}
              placeholder="EAA..."
              className="w-full rounded-xl border border-neutral-300 bg-neutral-50 p-3 font-mono text-xs text-neutral-900 placeholder-neutral-400 focus:border-rose-500 focus:bg-white focus:outline-none"
            />
          </div>

          <div>
            <label className="block text-xs font-bold text-neutral-800 mb-1">
              Instagram Business / Creator Account ID (Optional)
            </label>
            <input
              type="text"
              value={businessId}
              onChange={(e) => setBusinessId(e.target.value)}
              placeholder="17841400000000000"
              className="w-full rounded-xl border border-neutral-300 bg-neutral-50 px-3 py-2 text-xs text-neutral-900 placeholder-neutral-400 focus:border-rose-500 focus:bg-white focus:outline-none"
            />
          </div>

          {/* Test Status Feedback */}
          {testResult && (
            <div
              className={`rounded-xl border p-3 text-xs flex items-start space-x-2 ${
                testResult.success
                  ? 'border-emerald-200 bg-emerald-50 text-emerald-900'
                  : 'border-rose-200 bg-rose-50 text-rose-900'
              }`}
            >
              {testResult.success ? (
                <CheckCircle className="h-4 w-4 shrink-0 text-emerald-600" />
              ) : (
                <AlertCircle className="h-4 w-4 shrink-0 text-rose-600" />
              )}
              <span>{testResult.message}</span>
            </div>
          )}

          {/* Useful Quick Links & How to get Media ID */}
          <div className="rounded-xl border border-neutral-200 bg-neutral-50 p-3.5 text-xs text-neutral-600 space-y-2">
            <p className="font-bold text-neutral-900">How to Get Your Numeric Instagram Media ID:</p>
            <ol className="list-decimal list-inside space-y-1 text-[11px] text-neutral-700">
              <li>
                <strong>Via Meta Graph API Explorer (Easiest):</strong> Go to{' '}
                <a
                  href="https://developers.facebook.com/tools/explorer/"
                  target="_blank"
                  rel="noreferrer"
                  className="text-rose-600 hover:underline font-mono font-bold"
                >
                  Meta Explorer
                </a>
                , set token permissions (<code className="text-rose-700">instagram_basic</code>), and query:
                <div className="mt-1 rounded bg-white p-1.5 font-mono text-[10px] text-purple-700 border border-neutral-200">
                  me/accounts?fields=instagram_business_account&#123;media&#123;id,caption,shortcode&#125;&#125;
                </div>
              </li>
              <li>
                <strong>Via Instagram Web Page Source:</strong> Open your post URL in a browser, view page source (<code className="text-neutral-800 font-bold">Ctrl + U</code>), press <code className="text-neutral-800 font-bold">Ctrl + F</code>, and search for <code className="text-rose-600">&quot;media_id&quot;</code> or <code className="text-rose-600">&quot;pk&quot;</code>.
              </li>
              <li>
                <strong>Direct Test ID:</strong> Use sample ID <code className="text-rose-700 font-mono font-bold bg-white px-1 py-0.5 rounded border border-rose-300">122094267591416931</code> in the live API tab.
              </li>
            </ol>

            <div className="pt-2 border-t border-neutral-200">
              <p className="font-bold text-neutral-900 mb-1">Required Meta Graph Permissions:</p>
              <ul className="list-disc list-inside space-y-0.5 text-[11px] font-medium">
                <li><code className="text-rose-600 font-bold">instagram_basic</code> & <code className="text-rose-600 font-bold">instagram_manage_comments</code></li>
                <li><code className="text-rose-600 font-bold">instagram_manage_messages</code> (for automated DMs)</li>
                <li><code className="text-rose-600 font-bold">pages_read_engagement</code> (via Facebook Login)</li>
              </ul>
            </div>

            <div className="flex flex-col space-y-1.5 pt-1 text-[11px]">
              <a
                href="https://developers.facebook.com/apps/1353381422925532/use_cases/customize/?use_case_enum=INSTAGRAM_BUSINESS&selected_tab=API-Setup&product_route=instagram-business"
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center text-blue-600 hover:underline font-bold"
              >
                Open Meta App Dashboard: Instagram Business API Setup <ExternalLink className="ml-1 h-3 w-3" />
              </a>
              <a
                href="https://developers.facebook.com/tools/explorer/"
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center text-rose-600 hover:underline font-bold"
              >
                Open Meta Graph API Explorer / Token Generator <ExternalLink className="ml-1 h-3 w-3" />
              </a>
            </div>
          </div>
        </div>

        {/* Modal Actions */}
        <div className="mt-6 flex items-center justify-between border-t border-neutral-200 pt-4">
          <button
            type="button"
            onClick={handleTestConnection}
            disabled={isTesting || !token}
            className="flex items-center space-x-1.5 rounded-xl border border-neutral-300 bg-neutral-100 px-3.5 py-2 text-xs font-bold text-neutral-800 hover:bg-neutral-200 disabled:opacity-50 transition"
          >
            <RefreshCw className={`h-3.5 w-3.5 ${isTesting ? 'animate-spin' : ''}`} />
            <span>{isTesting ? 'Testing...' : 'Test Connection'}</span>
          </button>

          <div className="flex items-center space-x-2">
            <button
              onClick={onClose}
              className="rounded-xl border border-neutral-200 px-3.5 py-2 text-xs font-bold text-neutral-600 hover:bg-neutral-100 hover:text-neutral-900 transition"
            >
              Cancel
            </button>
            <button
              onClick={handleSave}
              className="rounded-xl bg-gradient-to-r from-rose-500 to-purple-600 px-4 py-2 text-xs font-bold text-white shadow-md hover:from-rose-600 hover:to-purple-700 transition"
            >
              Save Credentials
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
