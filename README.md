# Vyapar AI - Instagram Comment Intent & Lead Intelligence Engine

Vyapar AI is a full-stack social selling and lead intelligence platform designed for Instagram Creators, E-Commerce Brands, and Sellers. Powered by **Google Gemini AI** and **Instagram Graph API**, Vyapar AI analyzes post comments in real-time to detect buying intent, identify objections, filter out spam, and generate instant high-converting DM sales messages.

---

## 📖 User Guide & How to Use

### 1. Configure E-Commerce & Product Context
Before analyzing comments, configure your offer details so Gemini AI can tailor lead scores and generate personalized checkout links:
1. Click **Configure Context** at the top of the dashboard.
2. Enter your **Product Name** (e.g. `Heavyweight Hoodie`), **Price** (e.g. `$89.00`), **Checkout URL**, and optional **DM Trigger Keyword** (e.g. `AURA` or `LINK`).
3. Optionally paste the **Instagram Post Caption** for complete offer context.

---

### 2. Import Instagram Comments & Access Token Setup

Vyapar AI supports both live Instagram comments and custom comment analysis.

#### Option A: Live Instagram API Connection (Instagram Access Token Setup)
To connect your live Instagram Business/Creator post comments:
1. In the **Input Panel**, select the **Instagram API** tab.
2. Click **Connect Account / API Key** (or the **Key icon** in the top navigation bar).
3. **Where to share/enter your Instagram Access Token**:
   - In the modal popup, paste your **Instagram Access Token** (User or Page Token from [Meta Graph API Explorer](https://developers.facebook.com/tools/explorer/)) into the `Instagram Access Token` textarea.
   - Optionally enter your **Instagram Business Account ID**.
   - Click **Test Connection** to verify your token, then click **Save Credentials**.
4. Enter your numeric **Instagram Media / Post ID** in the input field.
5. Click **Fetch Live Comments & Analyze**.

> 🔒 **Security Note**: Your Instagram Access Token is stored locally and securely in your client browser session (`localStorage`) and used only to query official Instagram Graph API endpoints (`graph.facebook.com`).

#### Option B: Custom / Manual Comments (No Token Required)
1. Select the **Custom Comments** tab.
2. Paste raw Instagram comments using the format: `@username: comment text` (one per line).
3. Click **Load Example Comments** to quickly load sample test data if needed.
4. Click **Analyze Comments with AI**.

---

### 3. Understanding AI Buying Intent Scores

Vyapar AI evaluates psychological purchase signals, sentiment, and emoji enthusiasm on a scale of 0 to 100:

- 🎯 **High Intent (80-100/100)**: Hot leads actively asking for pricing, checkout links, stock availability, or using trigger keywords. Emojis like 🌻, 🔥, 😍 further boost intent scores (e.g. *"I want to buy🌻"* receives a higher score than plain text).
- 💬 **Medium Intent (50-79/100)**: Warm leads asking feature, size, or shipping questions needing clarification.
- ⚠️ **Objections (10-49/100)**: Skepticism regarding price or negative warnings. *Note: Negative reviews (e.g., "Not good, don't buy 🗑️") are automatically flagged as Objections/Customer Care signals with low intent score, preventing false positive lead scoring.*
- ❤️ **Support (55-75/100)**: Brand appreciation and compliments without active intent to buy.
- 🚫 **Spam / Bots (0-10/100)**: Self-promotions, scam bots, and irrelevant links—filtered automatically.

---

### 4. Direct Message Automation & Lead Tracking
1. **Copy AI DM Reply**: Click **Copy DM** on any lead card to instantly copy an AI-generated, personalized direct message containing the user's name, answer to their specific question, and checkout link.
2. **Copy Public Reply**: Click **Copy Reply** to post an instant public response under the Instagram comment.
3. **Update Lead Status**: Track your pipeline by marking leads as **New**, **DM Sent**, **Converted**, or **Ignored**.

---

### 5. Analytics & Lead Export
- **Filter Bar**: Use the Instagram Story Rings at the top to filter comments by intent level (**High Intent**, **Medium Intent**, **Objections**, **Spam**).
- **Sales Insights Panel**: View buyer intent distributions, common objections, and conversion probability charts.
- **Export Data**: Click **Export Data** in the top navigation bar to download:
  - **High-Intent Leads CSV** (for Shopify/CRM outreach)
  - **All Analyzed Comments CSV**
  - **Raw JSON Payload** (for Webhooks/Automation)

---

## 🚀 How to Run Locally (VS Code)

### Prerequisites
- **Node.js** (v18 or higher)
- **npm** (comes with Node.js)

### Step-by-Step Setup

1. **Open Project Folder**:
   Open VS Code and navigate to the project directory: `File > Open Folder`.

2. **Install Dependencies**:
   Open the terminal (`Ctrl + ~`) and run:
   ```bash
   npm install
   ```

3. **Set Environment Variables**:
   Create a `.env` file in the root directory and add your Gemini API key:
   ```env
   GEMINI_API_KEY=your_gemini_api_key_here
   ```

4. **Start Development Server**:
   ```bash
   npm run dev
   ```

5. **Access Application**:
   Open your browser to `http://localhost:3000`.

---

## 🛠️ Tech Stack & Architecture

- **Frontend**: React 19, TypeScript, Tailwind CSS, Lucide Icons, Recharts
- **Backend Server**: Node.js, Express, `tsx`
- **AI Engine**: `@google/genai` (Google Gemini 2.5/1.5 Flash Model)
- **API**: Meta Graph API / Instagram Business API Integration

