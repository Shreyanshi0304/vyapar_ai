import React from 'react';
import {
  Instagram,
  Home,
  Send,
  PlusCircle,
  BarChart2,
  Sparkles,
  Key,
  HelpCircle,
  Download,
  CheckCircle2,
  Zap,
  MessageSquareText,
  Bookmark,
  Compass,
} from 'lucide-react';
import { InstagramApiConfig } from '../types';

interface SidebarProps {
  activeSection: string;
  setActiveSection: (section: string) => void;
  apiConfig: InstagramApiConfig;
  onOpenApiModal: () => void;
  onOpenExportModal: () => void;
  onOpenHelpModal: () => void;
  hasAnalyzedData: boolean;
}

export const Sidebar: React.FC<SidebarProps> = ({
  activeSection,
  setActiveSection,
  apiConfig,
  onOpenApiModal,
  onOpenExportModal,
  onOpenHelpModal,
  hasAnalyzedData,
}) => {
  const navItems = [
    { id: 'feed', label: 'Home Feed', icon: Home },
    { id: 'api', label: 'Instagram Fetch', icon: Instagram, badge: 'Live API' },
    { id: 'custom', label: 'Custom Comments', icon: MessageSquareText },
    { id: 'insights', label: 'Intent Analytics', icon: BarChart2 },
  ];

  return (
    <aside className="hidden lg:flex w-64 flex-col justify-between border-r border-neutral-200 bg-white px-4 py-6 text-neutral-900 min-h-screen sticky top-0 h-screen shrink-0 select-none">
      <div className="space-y-6">
        {/* Instagram Brand Header */}
        <div className="px-2 pt-2 pb-4">
          <div className="flex items-center space-x-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-2xl bg-gradient-to-tr from-[#f09433] via-[#dc2743] to-[#bc1888] p-0.5 shadow-md">
              <div className="flex h-full w-full items-center justify-center rounded-[14px] bg-white">
                <Instagram className="h-5 w-5 text-rose-500" />
              </div>
            </div>
            <div>
              <div className="flex items-center space-x-1.5">
                <span className="text-xl font-black tracking-tight text-neutral-900 font-sans">
                  Vyapar<span className="text-transparent bg-clip-text bg-gradient-to-r from-rose-500 to-amber-500">.AI</span>
                </span>
              </div>
              <span className="text-[10px] uppercase tracking-wider font-bold text-neutral-500">
                Instagram Buying Intent
              </span>
            </div>
          </div>
        </div>

        {/* Main Navigation */}
        <nav className="space-y-1">
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = activeSection === item.id;
            return (
              <button
                key={item.id}
                onClick={() => setActiveSection(item.id)}
                className={`flex w-full items-center justify-between rounded-xl px-3.5 py-3 text-sm font-semibold transition ${
                  isActive
                    ? 'bg-neutral-100 text-neutral-900 font-bold'
                    : 'text-neutral-600 hover:bg-neutral-50 hover:text-neutral-900'
                }`}
              >
                <div className="flex items-center space-x-3.5">
                  <Icon className={`h-5 w-5 ${isActive ? 'text-rose-500' : 'text-neutral-500'}`} />
                  <span>{item.label}</span>
                </div>
                {item.badge && (
                  <span className="rounded-full bg-rose-50 px-2 py-0.5 text-[10px] font-bold text-rose-600 border border-rose-200">
                    {item.badge}
                  </span>
                )}
              </button>
            );
          })}

          <button
            onClick={onOpenHelpModal}
            className="flex w-full items-center space-x-3.5 rounded-xl px-3.5 py-3 text-sm font-semibold text-neutral-600 transition hover:bg-neutral-50 hover:text-neutral-900"
          >
            <HelpCircle className="h-5 w-5 text-neutral-500" />
            <span>How it Works</span>
          </button>

          {hasAnalyzedData && (
            <button
              onClick={onOpenExportModal}
              className="flex w-full items-center space-x-3.5 rounded-xl px-3.5 py-3 text-sm font-semibold text-neutral-600 transition hover:bg-neutral-50 hover:text-neutral-900"
            >
              <Download className="h-5 w-5 text-neutral-500" />
              <span>Export CSV / DMs</span>
            </button>
          )}
        </nav>
      </div>

      {/* Footer Profile / API Connection Box */}
      <div className="space-y-3 pt-4 border-t border-neutral-200">
        <div className="rounded-2xl border border-neutral-200 bg-neutral-50 p-3.5">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-2.5">
              <div className="relative flex h-8 w-8 items-center justify-center rounded-full bg-gradient-to-tr from-[#f09433] via-[#dc2743] to-[#bc1888] p-0.5">
                <div className="h-full w-full rounded-full bg-white flex items-center justify-center">
                  <Instagram className="h-4 w-4 text-rose-500" />
                </div>
              </div>
              <div>
                <p className="text-xs font-bold text-neutral-900 leading-tight">
                  {apiConfig.accessToken ? 'IG Connected' : 'IG Business API'}
                </p>
                <p className="text-[10px] text-neutral-500 leading-tight">
                  {apiConfig.accessToken ? 'Meta Graph Syncing' : 'No Access Token'}
                </p>
              </div>
            </div>
            {apiConfig.accessToken ? (
              <CheckCircle2 className="h-4 w-4 text-emerald-600" />
            ) : (
              <span className="h-2 w-2 rounded-full bg-amber-500 animate-pulse" />
            )}
          </div>

          <button
            onClick={onOpenApiModal}
            className="mt-3 flex w-full items-center justify-center space-x-1.5 rounded-lg bg-neutral-200 px-3 py-1.5 text-xs font-bold text-neutral-800 transition hover:bg-neutral-300 hover:text-black"
          >
            <Key className="h-3 w-3 text-neutral-600" />
            <span>{apiConfig.accessToken ? 'Manage Token' : 'Connect IG API'}</span>
          </button>
        </div>

        <div className="px-2 text-[11px] text-neutral-400 text-center font-mono">
          Vyapar AI v2.0 • Instagram UI
        </div>
      </div>
    </aside>
  );
};
