import React from 'react';
import { X, Download, FileText, Copy, Check, Target } from 'lucide-react';
import { AnalyzedComment } from '../types';
import { exportLeadsToCSV } from '../utils/formatters';

interface ExportModalProps {
  isOpen: boolean;
  onClose: () => void;
  comments: AnalyzedComment[];
}

export const ExportModal: React.FC<ExportModalProps> = ({
  isOpen,
  onClose,
  comments,
}) => {
  const [copied, setCopied] = React.useState(false);

  if (!isOpen) return null;

  const highIntentLeads = comments.filter((c) => c.intentLevel === 'HIGH_INTENT');

  const handleExportCSV = (onlyHighIntent: boolean) => {
    const list = onlyHighIntent ? highIntentLeads : comments;
    exportLeadsToCSV(list);
  };

  const handleCopyJSON = () => {
    navigator.clipboard.writeText(JSON.stringify(comments, null, 2));
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-neutral-900/40 p-4 backdrop-blur-sm animate-fade-in">
      <div className="w-full max-w-md rounded-2xl border border-neutral-200 bg-white p-6 shadow-2xl">
        <div className="flex items-center justify-between border-b border-neutral-200 pb-4">
          <div className="flex items-center space-x-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-600">
              <Download className="h-5 w-5" />
            </div>
            <div>
              <h3 className="text-base font-bold text-neutral-900">Export Lead Data</h3>
              <p className="text-xs text-neutral-500 font-medium">Download CSV or JSON for CRM / Shopify</p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="rounded-lg p-1.5 text-neutral-400 hover:bg-neutral-100 hover:text-neutral-800"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="mt-4 space-y-3">
          {/* Option 1: High Intent Leads CSV */}
          <button
            onClick={() => handleExportCSV(true)}
            className="w-full flex items-center justify-between rounded-xl border border-emerald-200 bg-emerald-50/60 p-4 text-left hover:bg-emerald-50 transition group"
          >
            <div className="flex items-center space-x-3">
              <Target className="h-5 w-5 text-emerald-600" />
              <div>
                <h4 className="text-xs font-bold text-emerald-900">
                  Export High-Intent Leads Only ({highIntentLeads.length})
                </h4>
                <p className="text-[11px] text-emerald-700 font-medium">
                  CSV file with handle, buying signal, urgency, and suggested DM
                </p>
              </div>
            </div>
            <Download className="h-4 w-4 text-emerald-600 group-hover:translate-y-0.5 transition" />
          </button>

          {/* Option 2: All Analyzed Comments CSV */}
          <button
            onClick={() => handleExportCSV(false)}
            className="w-full flex items-center justify-between rounded-xl border border-neutral-200 bg-neutral-50 p-4 text-left hover:bg-neutral-100 transition group"
          >
            <div className="flex items-center space-x-3">
              <FileText className="h-5 w-5 text-neutral-500" />
              <div>
                <h4 className="text-xs font-bold text-neutral-900">
                  Export All Analyzed Comments ({comments.length})
                </h4>
                <p className="text-[11px] text-neutral-500 font-medium">Full CSV dataset including support & objections</p>
              </div>
            </div>
            <Download className="h-4 w-4 text-neutral-500 group-hover:translate-y-0.5 transition" />
          </button>

          {/* Option 3: Copy Raw JSON */}
          <button
            onClick={handleCopyJSON}
            className="w-full flex items-center justify-between rounded-xl border border-neutral-200 bg-neutral-50 p-4 text-left hover:bg-neutral-100 transition"
          >
            <div className="flex items-center space-x-3">
              <Copy className="h-5 w-5 text-purple-600" />
              <div>
                <h4 className="text-xs font-bold text-neutral-900">Copy Full JSON to Clipboard</h4>
                <p className="text-[11px] text-neutral-500 font-medium">Structured JSON payload for API pipelines</p>
              </div>
            </div>
            {copied ? (
              <span className="text-xs font-bold text-emerald-600 flex items-center">
                <Check className="mr-1 h-3.5 w-3.5" /> Copied
              </span>
            ) : (
              <Copy className="h-4 w-4 text-neutral-400" />
            )}
          </button>
        </div>
      </div>
    </div>
  );
};
