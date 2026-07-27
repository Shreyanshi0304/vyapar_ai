export type BuyingIntentLevel =
  | 'HIGH_INTENT'
  | 'MEDIUM_INTENT'
  | 'LOW_INTENT'
  | 'OBJECTION'
  | 'SUPPORT'
  | 'SPAM';

export type LeadStatus = 'NEW' | 'CONTACTED' | 'CONVERTED' | 'IGNORED';

export interface CommentInputItem {
  id: string;
  username: string;
  userAvatar?: string;
  text: string;
  timestamp?: string;
  likeCount?: number;
}

export interface AnalyzedComment extends CommentInputItem {
  intentLevel: BuyingIntentLevel;
  intentScore: number; // 0 to 100
  urgency: 'HIGH' | 'MEDIUM' | 'LOW';
  extractedProduct?: string;
  buyingSignal: string;
  keyQuestions: string[];
  objections?: string[];
  suggestedPublicReply: string;
  suggestedPrivateDM: string;
  status: LeadStatus;
}

export interface AnalysisSummary {
  totalComments: number;
  highIntentCount: number;
  mediumIntentCount: number;
  lowIntentCount: number;
  objectionCount: number;
  supportCount: number;
  spamCount: number;
  highIntentPercentage: number;
  estimatedRevenuePotential: string;
  topQuestions: string[];
  topObjections: string[];
  popularProductsMentioned: { name: string; count: number }[];
  actionableRecommendations: string[];
  overallSentiment: 'VERY_POSITIVE' | 'POSITIVE' | 'NEUTRAL' | 'MIXED' | 'NEGATIVE';
}

export interface PostContext {
  postUrl: string;
  postCaption: string;
  productName: string;
  productPrice: string;
  checkoutLink: string;
  dmTriggerKeyword: string;
  additionalNotes: string;
}

export interface InstagramApiConfig {
  accessToken: string;
  instagramBusinessId: string;
  isConnected: boolean;
}

export interface PresetDemoPost {
  id: string;
  title: string;
  category: string;
  postCaption: string;
  productName: string;
  productPrice: string;
  checkoutLink: string;
  dmTriggerKeyword: string;
  comments: CommentInputItem[];
}
