import React, { useState } from 'react';
import { ShoppingBag, Tag, Link as LinkIcon, MessageSquareCode, Info, ChevronDown, ChevronUp } from 'lucide-react';
import { PostContext } from '../types';

interface PostContextCardProps {
  postContext: PostContext;
  onChangePostContext: (context: PostContext) => void;
}

export const PostContextCard: React.FC<PostContextCardProps> = ({
  postContext,
  onChangePostContext,
}) => {
  const [isExpanded, setIsExpanded] = useState(true);

  const handleChange = (field: keyof PostContext, value: string) => {
    onChangePostContext({
      ...postContext,
      [field]: value,
    });
  };

  return (
    <div className="rounded-2xl border border-neutral-200 bg-white p-5 shadow-sm transition-all">
      <div className="flex items-center justify-between">
        <div className="flex items-center space-x-2.5">
          <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-rose-50 border border-rose-200 text-rose-600">
            <ShoppingBag className="h-4 w-4" />
          </div>
          <div>
            <h3 className="text-sm font-bold text-neutral-900">Post & Product E-Commerce Context</h3>
            <p className="text-xs text-neutral-500 font-medium">
              Provide offer info so AI can accurately detect buying intent and generate DM links
            </p>
          </div>
        </div>

        <button
          onClick={() => setIsExpanded(!isExpanded)}
          className="flex items-center space-x-1 rounded-lg border border-neutral-200 bg-neutral-100 px-2.5 py-1 text-xs font-bold text-neutral-700 hover:text-neutral-900 transition"
        >
          <span>{isExpanded ? 'Collapse' : 'Configure Context'}</span>
          {isExpanded ? <ChevronUp className="h-3.5 w-3.5" /> : <ChevronDown className="h-3.5 w-3.5" />}
        </button>
      </div>

      {isExpanded && (
        <div className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-4 pt-3 border-t border-neutral-200">
          <div>
            <label className="block text-[11px] font-bold text-neutral-800 mb-1 flex items-center">
              <ShoppingBag className="mr-1 h-3 w-3 text-rose-600" /> Product / Offer Name
            </label>
            <input
              type="text"
              value={postContext.productName}
              onChange={(e) => handleChange('productName', e.target.value)}
              placeholder="e.g. Heavyweight Hoodie"
              className="w-full rounded-xl border border-neutral-300 bg-neutral-50 px-3 py-2 text-xs text-neutral-900 placeholder-neutral-400 focus:border-rose-500 focus:bg-white focus:outline-none"
            />
          </div>

          <div>
            <label className="block text-[11px] font-bold text-neutral-800 mb-1 flex items-center">
              <Tag className="mr-1 h-3 w-3 text-emerald-600" /> Price / Offer
            </label>
            <input
              type="text"
              value={postContext.productPrice}
              onChange={(e) => handleChange('productPrice', e.target.value)}
              placeholder="e.g. $89.00 (or Free Trial)"
              className="w-full rounded-xl border border-neutral-300 bg-neutral-50 px-3 py-2 text-xs text-neutral-900 placeholder-neutral-400 focus:border-rose-500 focus:bg-white focus:outline-none"
            />
          </div>

          <div>
            <label className="block text-[11px] font-bold text-neutral-800 mb-1 flex items-center">
              <LinkIcon className="mr-1 h-3 w-3 text-sky-600" /> Checkout / Store URL
            </label>
            <input
              type="text"
              value={postContext.checkoutLink}
              onChange={(e) => handleChange('checkoutLink', e.target.value)}
              placeholder="e.g. https://brand.com/buy"
              className="w-full rounded-xl border border-neutral-300 bg-neutral-50 px-3 py-2 text-xs text-neutral-900 placeholder-neutral-400 focus:border-rose-500 focus:bg-white focus:outline-none"
            />
          </div>

          <div>
            <label className="block text-[11px] font-bold text-neutral-800 mb-1 flex items-center">
              <MessageSquareCode className="mr-1 h-3 w-3 text-purple-600" /> DM Trigger Keyword
            </label>
            <input
              type="text"
              value={postContext.dmTriggerKeyword}
              onChange={(e) => handleChange('dmTriggerKeyword', e.target.value)}
              placeholder="e.g. AURA or LINK"
              className="w-full rounded-xl border border-neutral-300 bg-neutral-50 px-3 py-2 text-xs text-neutral-900 placeholder-neutral-400 focus:border-rose-500 focus:bg-white focus:outline-none"
            />
          </div>

          <div className="sm:col-span-2 lg:col-span-4">
            <label className="block text-[11px] font-bold text-neutral-800 mb-1">
              Instagram Post Caption / Offer Description
            </label>
            <textarea
              rows={2}
              value={postContext.postCaption}
              onChange={(e) => handleChange('postCaption', e.target.value)}
              placeholder="Paste the Instagram post caption to give AI full offer context..."
              className="w-full rounded-xl border border-neutral-300 bg-neutral-50 p-2.5 text-xs text-neutral-900 placeholder-neutral-400 focus:border-rose-500 focus:bg-white focus:outline-none"
            />
          </div>
        </div>
      )}
    </div>
  );
};
