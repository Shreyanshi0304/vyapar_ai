import { BuyingIntentLevel, LeadStatus } from '../types';

export function getIntentBadge(intent: BuyingIntentLevel) {
  switch (intent) {
    case 'HIGH_INTENT':
      return {
        label: 'High Intent (Buyer)',
        shortLabel: 'High Intent',
        bg: 'bg-emerald-500/10 text-emerald-400 border-emerald-500/20',
        dot: 'bg-emerald-400',
        color: 'emerald',
      };
    case 'MEDIUM_INTENT':
      return {
        label: 'Medium Intent (Inquirer)',
        shortLabel: 'Inquirer',
        bg: 'bg-sky-500/10 text-sky-400 border-sky-500/20',
        dot: 'bg-sky-400',
        color: 'sky',
      };
    case 'LOW_INTENT':
      return {
        label: 'Low Intent (Casual)',
        shortLabel: 'Casual',
        bg: 'bg-slate-500/10 text-slate-400 border-slate-500/20',
        dot: 'bg-slate-400',
        color: 'slate',
      };
    case 'OBJECTION':
      return {
        label: 'Objection / Price',
        shortLabel: 'Objection',
        bg: 'bg-amber-500/10 text-amber-400 border-amber-500/20',
        dot: 'bg-amber-400',
        color: 'amber',
      };
    case 'SUPPORT':
      return {
        label: 'Customer Support',
        shortLabel: 'Support',
        bg: 'bg-indigo-500/10 text-indigo-400 border-indigo-500/20',
        dot: 'bg-indigo-400',
        color: 'indigo',
      };
    case 'SPAM':
      return {
        label: 'Spam / Bot',
        shortLabel: 'Spam',
        bg: 'bg-rose-500/10 text-rose-400 border-rose-500/20',
        dot: 'bg-rose-400',
        color: 'rose',
      };
    default:
      return {
        label: 'Unclassified',
        shortLabel: 'Unknown',
        bg: 'bg-slate-500/10 text-slate-400 border-slate-500/20',
        dot: 'bg-slate-400',
        color: 'slate',
      };
  }
}

export function getStatusBadge(status: LeadStatus) {
  switch (status) {
    case 'NEW':
      return { label: 'New Lead', bg: 'bg-blue-500/15 text-blue-300 border-blue-500/30' };
    case 'CONTACTED':
      return { label: 'Contacted DM', bg: 'bg-amber-500/15 text-amber-300 border-amber-500/30' };
    case 'CONVERTED':
      return { label: 'Converted Sale', bg: 'bg-emerald-500/15 text-emerald-300 border-emerald-500/30' };
    case 'IGNORED':
      return { label: 'Ignored', bg: 'bg-slate-500/15 text-slate-400 border-slate-500/30' };
  }
}

export function getUrgencyBadge(urgency: 'HIGH' | 'MEDIUM' | 'LOW') {
  switch (urgency) {
    case 'HIGH':
      return { label: '🔥 Urgent', bg: 'bg-rose-500/15 text-rose-300 border-rose-500/30' };
    case 'MEDIUM':
      return { label: '⚡ Normal', bg: 'bg-amber-500/15 text-amber-300 border-amber-500/30' };
    case 'LOW':
      return { label: '💤 Low', bg: 'bg-slate-500/15 text-slate-400 border-slate-500/30' };
  }
}

export function exportLeadsToCSV(comments: any[]) {
  const headers = ['Username', 'Intent Level', 'Intent Score', 'Urgency', 'Buying Signal', 'Comment Text', 'Suggested DM', 'Status'];
  const rows = comments.map((c) => [
    `"${c.username.replace(/"/g, '""')}"`,
    `"${c.intentLevel}"`,
    c.intentScore,
    `"${c.urgency}"`,
    `"${(c.buyingSignal || '').replace(/"/g, '""')}"`,
    `"${c.text.replace(/"/g, '""')}"`,
    `"${(c.suggestedPrivateDM || '').replace(/"/g, '""')}"`,
    `"${c.status}"`,
  ]);

  const csvContent = [headers.join(','), ...rows.map((r) => r.join(','))].join('\n');
  const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.setAttribute('href', url);
  link.setAttribute('download', `instagram_leads_${new Date().toISOString().slice(0, 10)}.csv`);
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
}
