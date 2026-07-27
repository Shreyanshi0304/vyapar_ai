import React from 'react';
import { Target, HelpCircle, Heart, AlertCircle, Headphones, Ban, TrendingUp } from 'lucide-react';
import { AnalysisSummary } from '../types';

interface IntentChartsProps {
  summary: AnalysisSummary;
}

export const IntentCharts: React.FC<IntentChartsProps> = ({ summary }) => {
  const total = summary.totalComments || 1;

  const categories = [
    {
      label: 'High Intent (Buyers)',
      count: summary.highIntentCount,
      percentage: Math.round((summary.highIntentCount / total) * 100),
      color: 'bg-emerald-500',
      textColor: 'text-emerald-400',
      icon: Target,
    },
    {
      label: 'Inquiries & Interested',
      count: summary.mediumIntentCount,
      percentage: Math.round((summary.mediumIntentCount / total) * 100),
      color: 'bg-sky-500',
      textColor: 'text-sky-400',
      icon: HelpCircle,
    },
    {
      label: 'Casual Engagement',
      count: summary.lowIntentCount,
      percentage: Math.round((summary.lowIntentCount / total) * 100),
      color: 'bg-slate-500',
      textColor: 'text-slate-400',
      icon: Heart,
    },
    {
      label: 'Objections & Price',
      count: summary.objectionCount,
      percentage: Math.round((summary.objectionCount / total) * 100),
      color: 'bg-amber-500',
      textColor: 'text-amber-400',
      icon: AlertCircle,
    },
    {
      label: 'Customer Support',
      count: summary.supportCount,
      percentage: Math.round((summary.supportCount / total) * 100),
      color: 'bg-indigo-500',
      textColor: 'text-indigo-400',
      icon: Headphones,
    },
    {
      label: 'Spam / Bots',
      count: summary.spamCount,
      percentage: Math.round((summary.spamCount / total) * 100),
      color: 'bg-rose-500',
      textColor: 'text-rose-400',
      icon: Ban,
    },
  ];

  return (
    <div className="rounded-2xl border border-neutral-200 bg-white p-5 shadow-sm">
      <div className="flex items-center justify-between border-b border-neutral-200 pb-3">
        <div>
          <h3 className="text-sm font-bold text-neutral-900 flex items-center">
            <TrendingUp className="mr-2 h-4 w-4 text-rose-600" /> Intent & Category Breakdown
          </h3>
          <p className="text-xs text-neutral-500 font-medium">Distribution across all {summary.totalComments} comments</p>
        </div>
        <div className="rounded-full bg-neutral-100 px-3 py-1 text-xs font-bold text-neutral-700 border border-neutral-200">
          Sentiment: <span className="text-emerald-600 font-bold">{summary.overallSentiment}</span>
        </div>
      </div>

      {/* Multi-segmented Progress Bar */}
      <div className="mt-4">
        <div className="flex h-3.5 w-full overflow-hidden rounded-full bg-neutral-100 p-0.5 border border-neutral-200">
          {categories.map((cat, idx) => (
            <div
              key={idx}
              className={`h-full ${cat.color} transition-all duration-500`}
              style={{ width: `${cat.percentage}%` }}
              title={`${cat.label}: ${cat.count} (${cat.percentage}%)`}
            />
          ))}
        </div>
      </div>

      {/* Category List Cards */}
      <div className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {categories.map((cat, idx) => {
          const Icon = cat.icon;
          return (
            <div
              key={idx}
              className="flex items-center justify-between rounded-xl border border-neutral-200 bg-neutral-50 p-3 text-xs"
            >
              <div className="flex items-center space-x-2.5">
                <div className={`flex h-7 w-7 items-center justify-center rounded-lg bg-white border border-neutral-200 ${cat.textColor}`}>
                  <Icon className="h-3.5 w-3.5" />
                </div>
                <div>
                  <span className="font-bold text-neutral-800 block">{cat.label}</span>
                  <span className="text-[10px] text-neutral-500 font-medium">{cat.count} comments</span>
                </div>
              </div>
              <span className={`font-black text-sm ${cat.textColor}`}>{cat.percentage}%</span>
            </div>
          );
        })}
      </div>
    </div>
  );
};
