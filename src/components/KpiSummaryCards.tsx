import React from 'react';
import { Target, MessageCircle, ShieldAlert } from 'lucide-react';
import { AnalysisSummary } from '../types';

interface KpiSummaryCardsProps {
  summary: AnalysisSummary;
}

export const KpiSummaryCards: React.FC<KpiSummaryCardsProps> = ({ summary }) => {
  return (
    <div className="grid gap-3 sm:grid-cols-3">
      {/* Card 1: High Intent Leads */}
      <div className="relative overflow-hidden rounded-2xl border border-neutral-200 bg-white p-4 shadow-sm">
        <div className="flex items-center justify-between">
          <span className="text-xs font-bold text-neutral-500">High Intent Leads</span>
          <div className="flex h-8 w-8 items-center justify-center rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-600">
            <Target className="h-4 w-4" />
          </div>
        </div>
        <div className="mt-2 flex items-baseline space-x-2">
          <span className="text-2xl font-black tracking-tight text-neutral-900">
            {summary.highIntentCount}
          </span>
          <span className="text-xs font-bold text-emerald-600">
            ({summary.highIntentPercentage}% of total)
          </span>
        </div>
        <p className="mt-1 text-[11px] text-neutral-500 font-medium">Ready to buy / requesting DM links</p>
      </div>

      {/* Card 2: Inquiries & Objections */}
      <div className="relative overflow-hidden rounded-2xl border border-neutral-200 bg-white p-4 shadow-sm">
        <div className="flex items-center justify-between">
          <span className="text-xs font-bold text-neutral-500">Inquiries & Hesitations</span>
          <div className="flex h-8 w-8 items-center justify-center rounded-xl bg-sky-50 border border-sky-200 text-sky-600">
            <MessageCircle className="h-4 w-4" />
          </div>
        </div>
        <div className="mt-2 flex items-baseline space-x-2">
          <span className="text-2xl font-black tracking-tight text-neutral-900">
            {summary.mediumIntentCount + summary.objectionCount}
          </span>
          <span className="text-xs text-neutral-500 font-medium">
            ({summary.mediumIntentCount} Qs, {summary.objectionCount} Objections)
          </span>
        </div>
        <p className="mt-1 text-[11px] text-neutral-500 font-medium">Warm prospects needing custom answers</p>
      </div>

      {/* Card 3: Support & Spam Filtered */}
      <div className="relative overflow-hidden rounded-2xl border border-neutral-200 bg-white p-4 shadow-sm">
        <div className="flex items-center justify-between">
          <span className="text-xs font-bold text-neutral-500">Support & Spam Filtered</span>
          <div className="flex h-8 w-8 items-center justify-center rounded-xl bg-neutral-100 text-neutral-500">
            <ShieldAlert className="h-4 w-4" />
          </div>
        </div>
        <div className="mt-2 flex items-baseline space-x-2">
          <span className="text-2xl font-black tracking-tight text-neutral-900">
            {summary.supportCount + summary.spamCount}
          </span>
          <span className="text-xs text-rose-600 font-bold">
            ({summary.spamCount} bots removed)
          </span>
        </div>
        <p className="mt-1 text-[11px] text-neutral-500 font-medium">Filtered out to keep lead queue clean</p>
      </div>
    </div>
  );
};

