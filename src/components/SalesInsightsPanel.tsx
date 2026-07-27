import React from 'react';
import { HelpCircle, ShieldAlert, Sparkles, ShoppingBag, Lightbulb } from 'lucide-react';
import { AnalysisSummary } from '../types';

interface SalesInsightsPanelProps {
  summary: AnalysisSummary;
}

export const SalesInsightsPanel: React.FC<SalesInsightsPanelProps> = ({ summary }) => {
  return (
    <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
      {/* Box 1: Top Asked Questions */}
      <div className="rounded-2xl border border-neutral-200 bg-white p-4 shadow-sm">
        <h4 className="text-xs font-bold text-neutral-900 flex items-center mb-2">
          <HelpCircle className="mr-1.5 h-4 w-4 text-sky-600" /> Top Customer Questions
        </h4>
        {summary.topQuestions && summary.topQuestions.length > 0 ? (
          <ul className="space-y-1.5 text-xs text-neutral-700 font-medium">
            {summary.topQuestions.slice(0, 4).map((q, i) => (
              <li key={i} className="flex items-start space-x-1.5">
                <span className="text-sky-600 font-bold">•</span>
                <span>{q}</span>
              </li>
            ))}
          </ul>
        ) : (
          <p className="text-xs text-neutral-400">No recurring questions detected.</p>
        )}
      </div>

      {/* Box 2: Top Objections */}
      <div className="rounded-2xl border border-neutral-200 bg-white p-4 shadow-sm">
        <h4 className="text-xs font-bold text-neutral-900 flex items-center mb-2">
          <ShieldAlert className="mr-1.5 h-4 w-4 text-amber-600" /> Key Buyer Objections
        </h4>
        {summary.topObjections && summary.topObjections.length > 0 ? (
          <ul className="space-y-1.5 text-xs text-neutral-700 font-medium">
            {summary.topObjections.slice(0, 4).map((obj, i) => (
              <li key={i} className="flex items-start space-x-1.5">
                <span className="text-amber-600 font-bold">•</span>
                <span>{obj}</span>
              </li>
            ))}
          </ul>
        ) : (
          <p className="text-xs text-neutral-400">No major price or product objections.</p>
        )}
      </div>

      {/* Box 3: Popular Products / Sizes Mentioned */}
      <div className="rounded-2xl border border-neutral-200 bg-white p-4 shadow-sm">
        <h4 className="text-xs font-bold text-neutral-900 flex items-center mb-2">
          <ShoppingBag className="mr-1.5 h-4 w-4 text-rose-600" /> Product Interests
        </h4>
        {summary.popularProductsMentioned && summary.popularProductsMentioned.length > 0 ? (
          <ul className="space-y-1.5 text-xs text-neutral-700 font-medium">
            {summary.popularProductsMentioned.slice(0, 4).map((p, i) => (
              <li key={i} className="flex items-center justify-between">
                <span className="truncate pr-2">{p.name}</span>
                <span className="rounded-md bg-rose-50 border border-rose-200 px-2 py-0.5 text-[10px] font-bold text-rose-600">
                  {p.count} mentions
                </span>
              </li>
            ))}
          </ul>
        ) : (
          <p className="text-xs text-neutral-400">General interest across offer.</p>
        )}
      </div>

      {/* Box 4: AI Recommendations */}
      <div className="rounded-2xl border border-purple-200 bg-purple-50/50 p-4 shadow-sm">
        <h4 className="text-xs font-bold text-purple-900 flex items-center mb-2">
          <Lightbulb className="mr-1.5 h-4 w-4 text-purple-600" /> AI Conversion Tips
        </h4>
        {summary.actionableRecommendations && summary.actionableRecommendations.length > 0 ? (
          <ul className="space-y-1.5 text-xs text-purple-900 font-medium">
            {summary.actionableRecommendations.slice(0, 3).map((rec, i) => (
              <li key={i} className="flex items-start space-x-1.5">
                <span className="text-purple-600 font-bold">✓</span>
                <span>{rec}</span>
              </li>
            ))}
          </ul>
        ) : (
          <p className="text-xs text-neutral-400">Reply promptly to high-intent leads via DM.</p>
        )}
      </div>
    </div>
  );
};
