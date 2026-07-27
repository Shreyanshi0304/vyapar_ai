import React from 'react';
import { Flame, MessageCircle, AlertTriangle, ShieldCheck, Heart, Sparkles } from 'lucide-react';

interface StoryFilterProps {
  selectedIntent: string;
  onSelectIntent: (intent: string) => void;
  counts: {
    total: number;
    high: number;
    medium: number;
    objection: number;
    support: number;
    spam: number;
  };
}

export const InstagramStoryFilters: React.FC<StoryFilterProps> = ({
  selectedIntent,
  onSelectIntent,
  counts,
}) => {
  const stories = [
    {
      id: 'ALL',
      label: 'All Comments',
      count: counts.total,
      gradient: 'from-[#f09433] via-[#dc2743] to-[#bc1888]',
      icon: Sparkles,
      iconColor: 'text-amber-400',
    },
    {
      id: 'HIGH_INTENT',
      label: 'High Intent',
      count: counts.high,
      gradient: 'from-emerald-500 via-teal-500 to-cyan-500',
      icon: Flame,
      iconColor: 'text-emerald-400',
    },
    {
      id: 'MEDIUM_INTENT',
      label: 'Inquiries',
      count: counts.medium,
      gradient: 'from-sky-500 via-blue-500 to-indigo-500',
      icon: MessageCircle,
      iconColor: 'text-sky-400',
    },
    {
      id: 'OBJECTION',
      label: 'Objections',
      count: counts.objection,
      gradient: 'from-amber-500 via-orange-500 to-rose-500',
      icon: AlertTriangle,
      iconColor: 'text-amber-400',
    },
    {
      id: 'SUPPORT',
      label: 'Support',
      count: counts.support,
      gradient: 'from-purple-500 via-pink-500 to-rose-500',
      icon: Heart,
      iconColor: 'text-pink-400',
    },
    {
      id: 'SPAM',
      label: 'Spam Filtered',
      count: counts.spam,
      gradient: 'from-neutral-600 to-neutral-800',
      icon: ShieldCheck,
      iconColor: 'text-neutral-400',
    },
  ];

  return (
    <div className="rounded-2xl border border-neutral-200 bg-white p-4 shadow-sm">
      <div className="flex items-center justify-between mb-3 px-1">
        <h4 className="text-xs font-bold uppercase tracking-wider text-neutral-500 flex items-center">
          <span className="h-2 w-2 rounded-full bg-rose-500 mr-2 animate-pulse" />
          Filter Intent by Instagram Stories
        </h4>
        <span className="text-[11px] text-neutral-500 font-mono">
          {counts.total} Comments Loaded
        </span>
      </div>

      {/* Stories Horizontal Reel */}
      <div className="flex items-center space-x-4 overflow-x-auto pb-2 pt-1 no-scrollbar scroll-smooth">
        {stories.map((story) => {
          const isSelected = selectedIntent === story.id;
          const Icon = story.icon;

          return (
            <button
              key={story.id}
              onClick={() => onSelectIntent(story.id)}
              className="group flex flex-col items-center space-y-1.5 shrink-0 transition focus:outline-none"
            >
              {/* Instagram Story Gradient Ring */}
              <div
                className={`p-[2.5px] rounded-full transition-transform transform group-hover:scale-105 ${
                  isSelected
                    ? `bg-gradient-to-tr ${story.gradient} ring-2 ring-rose-400/50 shadow-md`
                    : 'bg-neutral-200 group-hover:bg-neutral-300'
                }`}
              >
                <div className="flex h-14 w-14 items-center justify-center rounded-full bg-white border-2 border-white relative shadow-inner">
                  <Icon className={`h-6 w-6 ${story.iconColor}`} />
                  {story.count > 0 && (
                    <span className="absolute -bottom-1 -right-1 flex h-5 min-w-5 items-center justify-center rounded-full bg-rose-600 px-1 text-[10px] font-black text-white border-2 border-white shadow">
                      {story.count}
                    </span>
                  )}
                </div>
              </div>

              {/* Story Label */}
              <span
                className={`text-[11px] font-medium tracking-tight truncate max-w-[70px] ${
                  isSelected ? 'text-neutral-900 font-bold' : 'text-neutral-600 group-hover:text-neutral-900'
                }`}
              >
                {story.label}
              </span>
            </button>
          );
        })}
      </div>
    </div>
  );
};
