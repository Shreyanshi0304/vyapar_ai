import React from 'react';
import {
  Instagram,
  Sparkles,
  Key,
  Download,
  HelpCircle,
} from 'lucide-react';
import { InstagramApiConfig } from '../types';

interface NavbarProps {
  apiConfig: InstagramApiConfig;
  onOpenApiModal: () => void;
  onOpenExportModal: () => void;
  onOpenHelpModal: () => void;
  isAnalyzing: boolean;
  hasAnalyzedData: boolean;
}

export const Navbar: React.FC<NavbarProps> = ({
  apiConfig,
  onOpenApiModal,
  onOpenExportModal,
  onOpenHelpModal,
  hasAnalyzedData,
}) => {
  return (
    <header className="sticky top-0 z-40 border-b border-neutral-200 bg-white/90 backdrop-blur-md lg:hidden">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3 sm:px-6">
        {/* Brand Identity */}
        <div className="flex items-center space-x-2.5">
          <div className="flex h-9 w-9 items-center justify-center rounded-2xl bg-gradient-to-tr from-[#f09433] via-[#dc2743] to-[#bc1888] p-0.5 shadow-md">
            <div className="flex h-full w-full items-center justify-center rounded-[14px] bg-white">
              <Instagram className="h-4 w-4 text-rose-500" />
            </div>
          </div>
          <div>
            <div className="flex items-center space-x-1.5">
              <span className="text-base font-black tracking-tight text-neutral-900">
                Vyapar<span className="text-transparent bg-clip-text bg-gradient-to-r from-rose-500 to-amber-500">.AI</span>
              </span>
              <span className="inline-flex items-center rounded-full bg-rose-50 px-1.5 py-0.5 text-[10px] font-bold text-rose-600 border border-rose-200">
                <Sparkles className="mr-0.5 h-2.5 w-2.5" /> Intent AI
              </span>
            </div>
          </div>
        </div>

        {/* Action Controls & API Badges */}
        <div className="flex items-center space-x-2">
          {/* Instagram API Access Key Status Button */}
          <button
            onClick={onOpenApiModal}
            className={`flex items-center space-x-1.5 rounded-lg px-2.5 py-1.5 text-xs font-semibold transition ${
              apiConfig.accessToken
                ? 'bg-emerald-50 text-emerald-700 border border-emerald-200'
                : 'bg-neutral-100 text-neutral-700 border border-neutral-200 hover:bg-neutral-200'
            }`}
          >
            <Key className="h-3 w-3" />
            <span>{apiConfig.accessToken ? 'API On' : 'Connect API'}</span>
            {apiConfig.accessToken && (
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-500 animate-pulse" />
            )}
          </button>

          {/* Export Button */}
          {hasAnalyzedData && (
            <button
              onClick={onOpenExportModal}
              className="flex items-center space-x-1 rounded-lg border border-neutral-200 bg-white px-2.5 py-1.5 text-xs font-semibold text-neutral-700 hover:bg-neutral-50"
            >
              <Download className="h-3 w-3 text-neutral-500" />
              <span>Export</span>
            </button>
          )}

          {/* Guide / How it Works Button */}
          <button
            onClick={onOpenHelpModal}
            className="flex h-7 w-7 items-center justify-center rounded-lg border border-neutral-200 bg-white text-neutral-600 hover:bg-neutral-50"
            title="How it Works & Intent Guide"
          >
            <HelpCircle className="h-3.5 w-3.5" />
          </button>
        </div>
      </div>
    </header>
  );
};

