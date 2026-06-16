# 📊 Full-Stack Equity Research Terminal Onboarding & Local Setup Guide

Welcome to the **Equity Research & Corporate Earnings Analysis Terminal**. This full-stack application utilizes **React 19 (Vite)** on the frontend and an **Express.js** API proxy on the backend. It features custom Recharts trend analysis, multi-tab comparisons, an AI analyst chat panel, and interactive SWOT breakdowns styled with a high-contrast corporate layout.

This guide provides clean, portable, step-by-step instructions for getting the codebase up and running on your local machine, configuring alternative endpoints, setting up custom authentications, and utilizing the robust offline fallback modes.

---

## 🚀 1. Local Quick Start

To run this project on your laptop (e.g., within VS Code) without relying on Google AI Studio hosting:

### Prerequisites:
- **Node.js**: Version 18.x or later (designed and tested on Node 20+)
- **NPM**: Standard package manager (pre-bundled with Node)

### Step-by-Step Execution:

1. **Clone & Extract Code**:
   Open a terminal in the folder containing your extracted workspace.

2. **Install Code Dependencies**:
   This installs React 19, Express, Recharts, TailwindCSS v4, motion/react, and other core libraries:
   ```bash
   npm install
   ```

3. **Configure Your Environment Profile**:
   Copy `.env.example` to a new file named `.env`:
   ```bash
   cp .env.example .env
   ```
   Open the `.env` file in VS Code and fill out the fields:
   - **`GEMINI_API_KEY`**: (Recommended) Paste your Gemini API Key here. *If you leave this empty, the terminal still runs fully using our pre-engineered, high-fidelity backup research engines!*
   - **`GEMINI_API_BASE_URL`**: (Optional) Leave empty to use direct Google API endpoints, or specify your company's custom proxy URL.

4. **Launch the Consolidated Server**:
   Start both the backend server and the frontend builder in watch mode:
   ```bash
   npm run dev
   ```
   - This starts the unified backend proxy on **Port 3000** (`http://localhost:3000`).
   - The server serves the React UI and proxies API requests seamlessly.

5. **Production Bundling**:
   To compile and construct a bundle ready for a production Docker container or cloud deployment:
   ```bash
   npm run build
   ```
   This does two things:
   - Compiles React static assets to `/dist`
   - Bundles the Express `server.ts` into a fast, standalone CommonJS file at `/dist/server.cjs` via `esbuild`.
   
   To run the production-built bundle:
   ```bash
   npm run start
   ```

---

## 🔌 2. Custom LLM Endpoints & Proxy Overrides

If you want to direct the AI requests to an internal enterprise gateway, a LiteLLM router, local LLMs (like Ollama), or other model hubs (e.g., Azure OpenAI, Claude), you can write these overrides in `.env` without touching any TypeScript code.

### Custom Base URL
Assign the target gateway path to `GEMINI_API_BASE_URL` in `.env`:
```env
GEMINI_API_BASE_URL="http://your-corporate-gateway.internal/v1"
```
The custom base URL is dynamically injected into the `@google/genai` TypeScript SDK client upon startup inside `/server.ts`.

### Substituting the AI Engine
The backend proxies all client-side requests through these separate Express POST endpoints inside `/server.ts`:
- **`POST /api/analyze-earnings`**: Scans corporate report text streams and extracts structured earnings data.
- **`POST /api/company-overview`**: Creates a cohesive investor overview, SWOT analysis, and target rating.
- **`POST /api/chat-analyst`**: Provides interactive, context-aware Q&A with the custom AI Analyst.
- **`POST /api/ticker-news`**: Fetches regulatory filings and market intelligence summaries.

To swap the Gemini SDK with another model supplier (e.g., Azure SDK, Claude, or custom HTTP clients), simply edit these endpoints' handler blocks inside `/server.ts`. 

---

## 🛡️ 3. Adding Enterprise Authentication

By default, the terminal is unsecured to allow frictionless development. In your local or private sandbox, you can easily implement solid security guards.

To enforce custom user sessions, OAuth2 connections, or corporate single sign-on (SSO), follow this pattern in `/server.ts`:

### Pattern: Custom Middleware Guard
Add a validation middleware inside `/server.ts` and apply it to the API routes:

```typescript
import { Request, Response, NextFunction } from 'express';

// Example: JWT token verification from authorization headers
function requireAuth(req: Request, res: Response, next: NextFunction) {
  const authHeader = req.headers.authorization;
  if (!authHeader || !authHeader.startsWith('Bearer ')) {
    return res.status(401).json({ error: 'Unauthorized: Missing or invalid token' });
  }
  
  const token = authHeader.split(' ')[1];
  try {
    // Perform verification against your active identity provider (e.g. Cognito, Entra ID)
    // const decodedUser = jwt.verify(token, process.env.JWT_SECRET!);
    // req.user = decodedUser;
    next();
  } catch (err) {
    return res.status(403).json({ error: 'Forbidden: Invalid authorization signature' });
  }
}

// Attach the guard to protect sensitive proxy endpoints
app.post('/api/analyze-earnings', requireAuth, async (req, res) => { ... });
app.post('/api/company-overview', requireAuth, async (req, res) => { ... });
```

---

## 📊 4. High-Fidelity Offline Fallback Engine

We have engineered high-fidelity fallback generators inside `/server.ts`. When an API rate limit is reached (`429`), or if you run the app offline on an airplane or behind strict network firewalls with an empty `GEMINI_API_KEY`:

1. The API route catches the failure.
2. It prints a warning to the server console (`Utilizing secure client-side server fallback...`).
3. It seamlessly streams detailed, high-fidelity corporate research objects back to the UI.
4. **Preloaded tickers**: Hand-crafted analytical data arrays are built-in for **AAPL**, **GOOGL**, **MSFT**, **NVDA**, and **TSLA**.
5. **Dynamic catch-all**: For other custom tickers, a smart dynamic hashing model automatically generates realistic, cohesive financials.

This ensures your presentation, mock reviews, and development loops are **100% robust** and never crash due to external quota limits or network outages.

---

## 🛠️ 5. Directory Blueprint for AI Agents & Developers

When using cursor, GitHub Copilot, or another AI agent to modify this codebase, share this structural overview for immediate onboarding:

- **`/server.ts`**: The unified entry point. Sets up the Express proxy router, loads the Gemini SDK, and manages the NLP fallback intelligence engines.
- **`/package.json`**: Package configuration file. Contains standard scripts (`npm run dev`, `npm run build`, `npm run start`).
- **`/.env.example`**: Clear blueprints of all configurable developer variables.
- **`/src/types.ts`**: Holds exact TypeScript definitions of the earnings objects. Keep these synchronized with custom server schemas to prevent parser exceptions on the client.
- **`/src/components/EarningsTab.tsx`**: Renders the complete tab view, including the Recharts composed chart switcher (YoY Growth & EPS vs. Volume & Operating Margin metrics).
- **`/src/index.css`**: Tailwind custom stylesheets, paired with special corporate styling constants (`--color-hsbc-red`, custom off-blacks, and sharp layouts).
