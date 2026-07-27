import express from 'express';
import path from 'path';
import { createServer as createViteServer } from 'vite';
import OpenAI from 'openai';
import { GoogleGenAI } from '@google/genai';
import dotenv from 'dotenv';

dotenv.config();

const app = express();
const PORT = 3000;

app.use(express.json({ limit: '10mb' }));

// Helper to initialize OpenAI client
function getOpenAIClient(): OpenAI {
  const apiKey = process.env.OPENAI_API_KEY;
  if (!apiKey) {
    throw new Error('OPENAI_API_KEY environment variable is not configured.');
  }
  return new OpenAI({ apiKey });
}

// Helper to initialize Gemini client as optional fallback
function getGeminiClient(): GoogleGenAI {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) {
    throw new Error('GEMINI_API_KEY environment variable is not configured.');
  }
  return new GoogleGenAI({
    apiKey,
    httpOptions: {
      headers: {
        'User-Agent': 'aistudio-build',
      },
    },
  });
}

// Helper to extract Instagram Media ID or shortcode from URL or string
function extractMediaId(input: string): string {
  const trimmed = input.trim();
  if (/^\d+$/.test(trimmed)) {
    return trimmed;
  }
  const match = trimmed.match(/instagram\.com\/(?:p|reel)\/([A-Za-z0-9_-]+)/);
  if (match && match[1]) {
    return match[1];
  }
  return trimmed;
}

// Rule-based heuristic engine fallback
function fallbackAnalyzeComments(comments: any[], postContext: any) {
  const analyzedComments = comments.map((c: any) => {
    const textOriginal = c.text || '';
    const textLower = textOriginal.toLowerCase();
    const keyword = (postContext?.dmTriggerKeyword || '').toLowerCase();

    let intentLevel = 'LOW_INTENT';
    let intentScore = 25;
    let urgency = 'LOW';
    let buyingSignal = 'General engagement or reaction';
    const keyQuestions: string[] = [];
    const objections: string[] = [];
    const extractedProduct = postContext?.productName || 'Product';

    // 1. Check for Negative Intent / Negative Sentiment / Warnings / Complaints FIRST
    const hasNegativePhrasing =
      textLower.includes("don't buy") ||
      textLower.includes("dont buy") ||
      textLower.includes("do not buy") ||
      textLower.includes("never buy") ||
      textLower.includes("not good") ||
      textLower.includes("bad quality") ||
      textLower.includes("waste of money") ||
      textLower.includes("waste of time") ||
      textLower.includes("don't get") ||
      textLower.includes("scam") ||
      textLower.includes("garbage") ||
      textLower.includes("trash") ||
      textLower.includes("avoid") ||
      textLower.includes("fake") ||
      textLower.includes("terrible") ||
      textLower.includes("horrible") ||
      textLower.includes("rubbish") ||
      textOriginal.includes('🗑️') ||
      textOriginal.includes('👎') ||
      textOriginal.includes('🤮') ||
      textOriginal.includes('💩') ||
      textOriginal.includes('❌') ||
      textOriginal.includes('🚩');

    if (hasNegativePhrasing) {
      intentLevel = 'OBJECTION';
      intentScore = 15;
      urgency = 'LOW';
      buyingSignal = 'Negative review or warning against buying';
      objections.push('Negative sentiment or warning against purchase');
    } else if (keyword && textLower.includes(keyword)) {
      intentLevel = 'HIGH_INTENT';
      intentScore = 98;
      urgency = 'HIGH';
      buyingSignal = `Triggered keyword "${postContext.dmTriggerKeyword}"`;
    } else if (
      textLower.includes('price') ||
      textLower.includes('cost') ||
      textLower.includes('how much') ||
      textLower.includes('$') ||
      textLower.includes('link') ||
      textLower.includes('buy') ||
      textLower.includes('order') ||
      textLower.includes('available') ||
      textLower.includes('in stock') ||
      textLower.includes('size') ||
      textLower.includes('dm me') ||
      textLower.includes('where to get')
    ) {
      intentLevel = 'HIGH_INTENT';
      urgency = 'HIGH';

      // Differentiate scores based on emoji enthusiasm (e.g. "I want to buy🌻" vs "I want to buy")
      const hasExpressiveEmoji =
        textOriginal.includes('🌻') ||
        textOriginal.includes('🔥') ||
        textOriginal.includes('😍') ||
        textOriginal.includes('🚀') ||
        textOriginal.includes('💯') ||
        textOriginal.includes('✨') ||
        textOriginal.includes('🛍️') ||
        textOriginal.includes('❤️') ||
        textOriginal.includes('🙌') ||
        textOriginal.includes('💸') ||
        textOriginal.includes('🎉');

      if (hasExpressiveEmoji) {
        intentScore = 96;
        buyingSignal = 'Strong emotional buying enthusiasm with emoji trigger';
      } else {
        intentScore = 82;
        buyingSignal = 'Inquiring about price, size, or checkout link';
      }
      keyQuestions.push('Asking for pricing or stock availability');
    } else if (
      textLower.includes('expensive') ||
      textLower.includes('high price') ||
      textLower.includes('shipping') ||
      textLower.includes('pricey')
    ) {
      intentLevel = 'OBJECTION';
      intentScore = 38;
      urgency = 'MEDIUM';
      buyingSignal = 'Price or shipping fee objection';
      objections.push('Price or value skepticism');
    } else if (
      textLower.includes('love') ||
      textLower.includes('fire') ||
      textLower.includes('amazing') ||
      textLower.includes('gorgeous') ||
      textLower.includes('obsessed') ||
      textOriginal.includes('😍') ||
      textOriginal.includes('🔥') ||
      textOriginal.includes('❤️') ||
      textOriginal.includes('🌻')
    ) {
      intentLevel = 'SUPPORT';
      intentScore = 65;
      urgency = 'LOW';
      buyingSignal = 'High brand praise & social enthusiasm';
    } else if (
      textLower.includes('material') ||
      textLower.includes('color') ||
      textLower.includes('ship to') ||
      textLower.includes('deliver') ||
      textLower.includes('when')
    ) {
      intentLevel = 'MEDIUM_INTENT';
      intentScore = 70;
      urgency = 'MEDIUM';
      buyingSignal = 'Asking product specs or delivery info';
      keyQuestions.push('Inquiring about product features or delivery');
    } else if (
      textLower.includes('http') ||
      textLower.includes('crypto') ||
      textLower.includes('profit') ||
      textLower.includes('check my page')
    ) {
      intentLevel = 'SPAM';
      intentScore = 5;
      urgency = 'LOW';
      buyingSignal = 'Promotional spam comment';
    }

    const priceText = postContext?.productPrice ? ` (${postContext.productPrice})` : '';
    const linkText = postContext?.checkoutLink || 'our bio link';

    const suggestedPublicReply =
      hasNegativePhrasing
        ? `Hi @${c.username}! We are sorry to hear that. Please feel free to DM us if you faced any issues so we can help! 🙏`
        : intentLevel === 'HIGH_INTENT'
        ? `Hey @${c.username}! Sent you a private DM with direct checkout details! 📩✨`
        : intentLevel === 'OBJECTION'
        ? `Hi @${c.username}! Check your DMs for an exclusive launch promo code to help you grab yours! 🛍️`
        : `Thanks for the love @${c.username}! Check our bio for full collection details. ❤️`;

    const suggestedPrivateDM = hasNegativePhrasing
      ? `Hi @${c.username}, we noticed your feedback on our post. Customer satisfaction is our priority—please let us know if there is anything we can do to assist you!`
      : `Hey @${c.username}! Thanks for reaching out about ${
          postContext?.productName || 'our product'
        }${priceText}! You can secure yours directly here: ${linkText}. Let us know if you have any questions! 🚀`;

    return {
      id: c.id || `comment-${Math.random().toString(36).substring(2, 9)}`,
      username: c.username || 'user',
      text: textOriginal,
      timestamp: c.timestamp || 'Just now',
      likeCount: c.likeCount || 0,
      intentLevel,
      intentScore,
      urgency,
      extractedProduct,
      buyingSignal,
      keyQuestions,
      objections,
      suggestedPublicReply,
      suggestedPrivateDM,
      status: 'NEW',
    };
  });

  const highIntentCount = analyzedComments.filter((c: any) => c.intentLevel === 'HIGH_INTENT').length;
  const mediumIntentCount = analyzedComments.filter((c: any) => c.intentLevel === 'MEDIUM_INTENT').length;
  const lowIntentCount = analyzedComments.filter((c: any) => c.intentLevel === 'LOW_INTENT').length;
  const objectionCount = analyzedComments.filter((c: any) => c.intentLevel === 'OBJECTION').length;
  const supportCount = analyzedComments.filter((c: any) => c.intentLevel === 'SUPPORT').length;
  const spamCount = analyzedComments.filter((c: any) => c.intentLevel === 'SPAM').length;
  const totalComments = analyzedComments.length || 1;

  const highIntentPercentage = Math.round((highIntentCount / totalComments) * 100);

  return {
    analyzedComments,
    summary: {
      totalComments,
      highIntentCount,
      mediumIntentCount,
      lowIntentCount,
      objectionCount,
      supportCount,
      spamCount,
      highIntentPercentage,
      estimatedRevenuePotential: `$${(highIntentCount * 75 + mediumIntentCount * 30).toLocaleString()}`,
      topQuestions: [
        'How much is shipping and estimated delivery time?',
        'What sizes and colors are currently in stock?',
        'Is there a direct checkout link or discount code?',
      ],
      topObjections: [
        'Shipping cost or price point skepticism',
        'Sizing and fit uncertainty',
      ],
      popularProductsMentioned: [
        { name: postContext?.productName || 'Featured Product', count: highIntentCount + mediumIntentCount || 1 },
      ],
      actionableRecommendations: [
        'Send automated DMs to all high-intent leads within 5 minutes of commenting.',
        'Address shipping/price objections with a limited-time free shipping promo code.',
        'Pin high-converting buyer praise comments to top of post for social proof.',
      ],
      overallSentiment: highIntentPercentage > 30 ? 'VERY_POSITIVE' : 'POSITIVE',
    },
  };
}

// API Health Check
app.get('/api/health', (req, res) => {
  res.json({
    status: 'ok',
    timestamp: new Date().toISOString(),
    aiProvider: process.env.OPENAI_API_KEY ? 'OpenAI (gpt-4o-mini)' : process.env.GEMINI_API_KEY ? 'Gemini (gemini-3.6-flash)' : 'Rule Engine Fallback',
  });
});

// Endpoint: Fetch Comments from Instagram Graph API
app.post('/api/instagram/fetch-comments', async (req, res) => {
  try {
    const { accessToken, mediaIdOrUrl } = req.body;

    if (!accessToken || !mediaIdOrUrl) {
      return res.status(400).json({
        error: 'Missing required fields: accessToken and mediaIdOrUrl are required.',
      });
    }

    let targetMediaId = extractMediaId(mediaIdOrUrl);

    // If input is a shortcode (e.g. 'DbLj2n8D8rZ') instead of digits, try to resolve to numeric Media ID via Graph API
    if (!/^\d+$/.test(targetMediaId)) {
      try {
        // Query user account media list
        const meRes = await fetch(`https://graph.facebook.com/v21.0/me?fields=accounts{instagram_business_account{id,media{id,shortcode}}}&access_token=${encodeURIComponent(accessToken)}`);
        const meData = await meRes.json();
        
        let foundId: string | null = null;
        if (meData?.accounts?.data) {
          for (const page of meData.accounts.data) {
            const mediaList = page.instagram_business_account?.media?.data || [];
            const match = mediaList.find((m: any) => m.shortcode === targetMediaId);
            if (match && match.id) {
              foundId = match.id;
              break;
            }
          }
        }
        if (foundId) {
          targetMediaId = foundId;
        }
      } catch (lookupErr) {
        console.warn('Could not resolve shortcode via Graph API:', lookupErr);
      }
    }

    const url = `https://graph.facebook.com/v21.0/${encodeURIComponent(
      targetMediaId
    )}/comments?fields=id,text,username,timestamp,like_count&access_token=${encodeURIComponent(
      accessToken
    )}`;

    const response = await fetch(url);
    const data = await response.json();

    if (data.error) {
      let friendlyMessage = data.error.message || 'Failed to fetch comments.';
      const errMsg = (data.error.message || '').toLowerCase();

      if (
        errMsg.includes('unsupported get request') ||
        errMsg.includes('does not exist') ||
        errMsg.includes('cannot be loaded due to missing permissions') ||
        data.error.code === 100 ||
        data.error.code === 803
      ) {
        friendlyMessage = `Instagram Graph API Object Error: The post ID or shortcode '${targetMediaId}' could not be loaded. Meta Graph API requires the numeric Instagram Media ID (e.g. 1789012345678) associated with your connected Instagram Business / Creator account, and permissions 'instagram_basic' and 'instagram_manage_comments'. You can also test by pasting custom comments directly.`;
      } else if (
        errMsg.includes('cannot parse access token') ||
        errMsg.includes('invalid oauth access token')
      ) {
        friendlyMessage =
          'Invalid OAuth Access Token: Meta Graph API was unable to parse your token. Please copy your full User/Page Access Token from Meta Graph Explorer or Facebook Login setup (starts with EAA...). Alternatively, paste custom comments directly.';
      }

      return res.status(400).json({
        error: friendlyMessage,
        details: data.error,
      });
    }

    const comments = (data.data || []).map((item: any) => ({
      id: item.id || `ig-${Math.random().toString(36).substr(2, 9)}`,
      username: item.username || 'instagram_user',
      text: item.text || '',
      timestamp: item.timestamp ? new Date(item.timestamp).toLocaleTimeString() : 'recently',
      likeCount: item.like_count || 0,
    }));

    return res.json({
      success: true,
      mediaId: targetMediaId,
      comments,
      count: comments.length,
    });
  } catch (error: any) {
    console.error('Error in /api/instagram/fetch-comments:', error);
    return res.status(500).json({
      error: error.message || 'Internal server error fetching Instagram comments.',
    });
  }
});

// Endpoint: AI Comment Intent Analysis (OpenAI Primary, Gemini & Rule-engine fallbacks)
app.post('/api/analyze-comments', async (req, res) => {
  try {
    const { comments, postContext } = req.body;

    if (!Array.isArray(comments) || comments.length === 0) {
      return res.status(400).json({ error: 'Comments array cannot be empty.' });
    }

    const promptSystem = `You are an expert E-Commerce Lead Intelligence & Social Selling Specialist.
Analyze the given list of Instagram comments for a product post/reel to determine buying intent, lead score, customer sentiment, and optimal AI sales conversion responses.

CRITICAL INTENT CLASSIFICATION & SCORING RULES:
1. NEGATIVE INTENT / WARNINGS / COMPLAINTS (STRICT):
   - Comments with negative sentiment or explicit warnings against purchasing—such as "Not good, don't buy🗑️", "don't buy", "do not buy", "never buy", "bad quality", "waste of money", "don't get this", "scam", "trash", "garbage", "avoid", or negative emojis (🗑️, 👎, 🤮, 💩, ❌, 🚩)—MUST NEVER BE CLASSIFIED AS HIGH_INTENT OR MEDIUM_INTENT.
   - Classify as OBJECTION or LOW_INTENT with low intentScore (10-25) and urgency LOW.
   - Generate empathetic support or customer service replies instead of promotional sales links.

2. EMOJI & ENTHUSIASM DIFFERENTIATION (STRICT):
   - Expressive emojis (e.g., 🌻, 🔥, 😍, 🚀, 💯, ✨, 🛍️, ❤️, 🙌, 💸) or excited punctuation express higher emotional urgency and higher purchase probability than plain text alone.
   - For example: "I want to buy🌻" MUST receive a HIGHER intentScore (e.g. 95-98) than plain "I want to buy" (e.g. 80-85). Differentiate intentScores granularly based on emoji enthusiasm!

3. CATEGORIES:
   - "HIGH_INTENT": Active checkout/price/link inquiries, purchase statements ("I want to buy🌻", "price?", "dm link"). Scores 80-100.
   - "MEDIUM_INTENT": Product feature/size/shipping questions needing clarification. Scores 50-79.
   - "LOW_INTENT": Casual social chatter without purchase signals. Scores 20-49.
   - "OBJECTION": Price skepticism, negative warnings ("don't buy"), shipping complaints. Scores 10-40.
   - "SUPPORT": Brand appreciation/compliments without purchase requests. Scores 55-75.
   - "SPAM": Self-promotion or bot links. Scores 0-10.

Output MUST be a valid JSON object matching this exact schema:
{
  "analyzedComments": [
    {
      "id": "string",
      "username": "string",
      "text": "string",
      "timestamp": "string",
      "likeCount": 0,
      "intentLevel": "HIGH_INTENT" | "MEDIUM_INTENT" | "LOW_INTENT" | "OBJECTION" | "SUPPORT" | "SPAM",
      "intentScore": 0-100,
      "urgency": "HIGH" | "MEDIUM" | "LOW",
      "extractedProduct": "string",
      "buyingSignal": "string",
      "keyQuestions": ["string"],
      "objections": ["string"],
      "suggestedPublicReply": "string",
      "suggestedPrivateDM": "string"
    }
  ],
  "summary": {
    "totalComments": 0,
    "highIntentCount": 0,
    "mediumIntentCount": 0,
    "lowIntentCount": 0,
    "objectionCount": 0,
    "supportCount": 0,
    "spamCount": 0,
    "highIntentPercentage": 0,
    "estimatedRevenuePotential": "$0",
    "topQuestions": ["string"],
    "topObjections": ["string"],
    "popularProductsMentioned": [{ "name": "string", "count": 0 }],
    "actionableRecommendations": ["string"],
    "overallSentiment": "VERY_POSITIVE" | "POSITIVE" | "NEUTRAL" | "MIXED" | "NEGATIVE"
  }
}`;

    const promptUser = `=== POST CONTEXT ===
Product Name: ${postContext?.productName || 'General Product'}
Product Price: ${postContext?.productPrice || 'Not specified'}
Checkout / Link: ${postContext?.checkoutLink || 'Link in bio'}
DM Trigger Keyword: ${postContext?.dmTriggerKeyword || 'Not specified'}
Caption: ${postContext?.postCaption || 'None'}

=== COMMENTS TO ANALYZE ===
${JSON.stringify(comments, null, 2)}`;

    // 1. Try OpenAI
    if (process.env.OPENAI_API_KEY) {
      try {
        const openai = getOpenAIClient();
        const completion = await openai.chat.completions.create({
          model: 'gpt-4o-mini',
          messages: [
            { role: 'system', content: promptSystem },
            { role: 'user', content: promptUser },
          ],
          response_format: { type: 'json_object' },
        });

        const text = completion.choices[0]?.message?.content;
        if (text) {
          const data = JSON.parse(text);
          const commentsWithStatus = (data.analyzedComments || []).map((c: any) => ({
            ...c,
            status: 'NEW',
          }));

          return res.json({
            success: true,
            analyzedComments: commentsWithStatus,
            summary: data.summary,
            engine: 'openai-gpt-4o-mini',
          });
        }
      } catch (openaiErr: any) {
        console.warn('OpenAI API call failed, attempting fallback:', openaiErr.message);
      }
    }

    // 2. Try Gemini
    if (process.env.GEMINI_API_KEY) {
      try {
        const ai = getGeminiClient();
        const response = await ai.models.generateContent({
          model: 'gemini-3.6-flash',
          contents: `${promptSystem}\n\n${promptUser}`,
          config: {
            responseMimeType: 'application/json',
          },
        });

        const text = response.text;
        if (text) {
          const data = JSON.parse(text);
          const commentsWithStatus = (data.analyzedComments || []).map((c: any) => ({
            ...c,
            status: 'NEW',
          }));

          return res.json({
            success: true,
            analyzedComments: commentsWithStatus,
            summary: data.summary,
            engine: 'gemini-3.6-flash',
          });
        }
      } catch (geminiErr: any) {
        console.warn('Gemini API call failed, attempting heuristic fallback:', geminiErr.message);
      }
    }

    // 3. Fallback to heuristic rule engine
    const fallbackResult = fallbackAnalyzeComments(comments, postContext);
    return res.json({
      success: true,
      analyzedComments: fallbackResult.analyzedComments,
      summary: fallbackResult.summary,
      engine: 'heuristic-rule-engine',
    });
  } catch (error: any) {
    console.error('Error in /api/analyze-comments:', error);
    return res.status(500).json({
      error: error.message || 'Failed to analyze comments.',
    });
  }
});

// Endpoint: AI Custom Reply Generator (OpenAI Primary)
app.post('/api/generate-reply', async (req, res) => {
  try {
    const { commentText, username, intentLevel, replyTone, replyType, postContext } = req.body;

    const prompt = `Generate a high-converting ${
      replyType === 'dm' ? 'Instagram Direct Message (DM)' : 'Public Instagram Comment Reply'
    } for the following lead:

User: @${username}
Comment: "${commentText}"
Intent Level: ${intentLevel}
Desired Tone: ${replyTone || 'Friendly & Professional'}

Post Info:
Product: ${postContext?.productName || 'Product'}
Price: ${postContext?.productPrice || ''}
Checkout Link: ${postContext?.checkoutLink || ''}
DM Trigger Keyword: ${postContext?.dmTriggerKeyword || ''}

Requirements:
- Keep it concise, engaging, and compliant with Instagram community tone.
- If replyType is DM, include a call-to-action with the checkout link or discount code.
- If replyType is Public, encourage them to check their DMs or bio link.
- Do NOT include quotation marks around the response.`;

    // 1. Try OpenAI
    if (process.env.OPENAI_API_KEY) {
      try {
        const openai = getOpenAIClient();
        const completion = await openai.chat.completions.create({
          model: 'gpt-4o-mini',
          messages: [{ role: 'user', content: prompt }],
        });

        const reply = completion.choices[0]?.message?.content?.trim() || '';
        if (reply) {
          return res.json({ success: true, reply, engine: 'openai-gpt-4o-mini' });
        }
      } catch (openaiErr: any) {
        console.warn('OpenAI generate reply failed:', openaiErr.message);
      }
    }

    // 2. Try Gemini
    if (process.env.GEMINI_API_KEY) {
      try {
        const ai = getGeminiClient();
        const response = await ai.models.generateContent({
          model: 'gemini-3.6-flash',
          contents: prompt,
        });

        const reply = response.text?.trim() || '';
        if (reply) {
          return res.json({ success: true, reply, engine: 'gemini-3.6-flash' });
        }
      } catch (geminiErr: any) {
        console.warn('Gemini generate reply failed:', geminiErr.message);
      }
    }

    // 3. Fallback Reply Template
    const defaultReply =
      replyType === 'dm'
        ? `Hey @${username}! Thanks for checking out our ${postContext?.productName || 'collection'}! You can grab yours directly here: ${
            postContext?.checkoutLink || 'our link in bio'
          }. Let us know if you have any questions! 🚀`
        : `Hey @${username}! Sent you a DM with full details! 📩✨`;

    return res.json({ success: true, reply: defaultReply, engine: 'fallback-template' });
  } catch (error: any) {
    console.error('Error in /api/generate-reply:', error);
    return res.status(500).json({ error: error.message || 'Failed to generate reply.' });
  }
});

// Vite Middleware & Static Server Setup
async function startServer() {
  if (process.env.NODE_ENV !== 'production') {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Server running on http://localhost:${PORT}`);
  });
}

startServer();
