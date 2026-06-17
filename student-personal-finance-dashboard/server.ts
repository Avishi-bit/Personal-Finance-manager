import express from "express";
import path from "path";
import { createServer as createViteServer } from "vite";
import { GoogleGenAI } from "@google/genai";
import dotenv from "dotenv";

dotenv.config();

// Ensure workspace root-relative execution
const isProd = process.env.NODE_ENV === "production";
const PORT = 3000;

let aiInstance: GoogleGenAI | null = null;

function getGeminiClient(): GoogleGenAI {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) {
    throw new Error("GEMINI_API_KEY environment variable is not defined. Please add it in the Secrets panel inside AI Studio.");
  }
  if (!aiInstance) {
    aiInstance = new GoogleGenAI({
      apiKey: apiKey,
      httpOptions: {
        headers: {
          "User-Agent": "aistudio-build",
        },
      },
    });
  }
  return aiInstance;
}

async function startServer() {
  const app = express();
  app.use(express.json({ limit: "15mb" }));

  // API Check Status
  app.get("/api/health", (req, res) => {
    res.json({ status: "healthy", time: new Date().toISOString() });
  });

  // API Statement Analyzer
  app.post("/api/analyze-statement", async (req, res) => {
    try {
      const { rawText } = req.body;

      if (!rawText || typeof rawText !== "string" || !rawText.trim()) {
        res.status(400).json({ success: false, error: "Please provide a valid statement text to analyze." });
        return;
      }

      // Check key and fetch Client
      let ai;
      try {
        ai = getGeminiClient();
      } catch (err: any) {
        res.status(500).json({
          success: false,
          error: err.message || "Missing GEMINI_API_KEY setting.",
        });
        return;
      }

      const systemPrompt = `You are an expert personal finance analyst specializing in Indian student finance, UPI transaction ledgers, bank statements, and pocket money budgeting.
The user will provide a raw text block of their bank statement, UPI messages, pocket money entries, or SMS list.
Your job is to parse these transactions and generate a structured JSON report matching the specified schema exactly.

Categories represent the following types:
- "Food": Canteens, Chai stalls, Zomato, Swiggy, Biryani, Dosa, Cafes, Starbucks, Burger King, grocery deliveries like Instamart or Zepto.
- "Shopping": Apparel, Myntra, Amazon purchases (non-books), Zara, Decathlon, H&M, fashion and lifestyle items.
- "Subscriptions": Spotify, Netflix, YouTube Premium, Amazon Prime, GitHub Copilot.
- "Investments (SIP)": Mutual funds, SIP debits, Groww investments, stocks, or automatic saving debits.
- "Pocket Money": Credit transactions from parents, allowance, stipends, freelance project rewards, small wallet transfers.
- "Cash Withdrawal": ATM withdrawals, cash debits.
- "Travel & Transport": Uber rides, Ola, auto rikshaws, bus fares, metro recharges.
- "Academic & Books": College books, printing/Xerox, stationery, course subscriptions.
- "Other": Airtel/Jio recharges, other utility bills, peer money splits sent to friends, uncategorized debits.

Provide realistic analysis:
1. Parse all credit and debit lines. Extract date, detailed short description, amount, category, type ('credit' or 'debit'). Clean up messy lines.
2. Calculate total income (all credits), total expenses (all debits), net savings (totalIncome - totalExpenses), and savingsRate (percentage of income saved, integer between 0 and 100. If total income is 0, savings rate can be 0).
3. Populate categories array: Group expenses by category, calculate group amount, percentage of total expenses (adding up to 100 overall), and transaction count. Choose corresponding representative icon name representing the Lucide React library component (from: Utensils, ShoppingBag, CreditCard, TrendingUp, Car, Coins, BookOpen, Ban).
4. Populate foodBreakdown: Group similar food transactions (e.g., Starbucks coffee, local tea, college canteen, Zomato food) into aggregates showing name, total amount, and count. Keep top 4 items.
5. Populate shoppingBreakdown: Group similar shopping expenses. Keep top 3 items inside.
6. Populate subscriptions: Identify recurring monthly/annual subscriptions. For each, give the name, amount, billingCycle ("Monthly" or "Annual"), status ("Active"), nextRenewalDate if possible, and a suggestedAction on how the student can optimize it (e.g. "Switch to student plan to save 40%" or "Share plan with roommates").
7. Populate sips: Extract any automatic invest/SIP names, SIP amount, investmentDate, and rate of return context.
8. Populate trends: Create at least 4 past simulated months (Jan, Feb, Mar, Apr, May) leading to the current month to show trend analysis, ensuring they have reasonable values leading up to this statement’s total.
9. Populate upiPeers: Identify key people or auto drivers they interact with recurringly, summarize amount and count.
10. Populate insights: Write 4 highly tailored, practical budget optimization insights, written specifically for a student. Reference exact places they spent (e.g., "Your 5 cups of tapri tea cost ₹100, which adds up!"). Keep suggestions friendly, sophisticated, and direct.

Ensure you only return a JSON object (no markdown, no backticks, no comments) that adheres strictly to the following TypeScript interface structure:
{
  "totalIncome": number,
  "totalExpenses": number,
  "netSavings": number,
  "savingsRate": number,
  "categories": [
    { "category": "Food" | "Shopping" | "Subscriptions" | "Investments (SIP)" | "Pocket Money" | "Cash Withdrawal" | "Travel & Transport" | "Academic & Books" | "Other", "amount": number, "percentage": number, "transactionsCount": number, "icon": string }
  ],
  "foodBreakdown": [
    { "name": string, "amount": number, "count": number }
  ],
  "shoppingBreakdown": [
    { "name": string, "amount": number, "count": number }
  ],
  "subscriptions": [
    { "id": string, "name": string, "amount": number, "billingCycle": "Monthly" | "Annual", "status": "Active" | "Paused" | "Unsubscribed", "nextRenewalDate": string, "suggestedAction": string }
  ],
  "sips": [
    { "id": string, "fundName": string, "amount": number, "investmentDate": string, "type": string, "returnsRate": number }
  ],
  "trends": [
    { "month": string, "income": number, "expenses": number, "savings": number }
  ],
  "upiPeers": [
    { "peer": string, "amount": number, "type": "sent" | "received", "txCount": number }
  ],
  "insights": [
    string
  ],
  "transactions": [
    { "id": string, "date": string, "description": string, "category": "Food" | "Shopping" | "Subscriptions" | "Investments (SIP)" | "Pocket Money" | "Cash Withdrawal" | "Travel & Transport" | "Academic & Books" | "Other", "amount": number, "type": "credit" | "debit" }
  ]
}

Start exactly with '{' and end with '}'.`;

      const response = await ai.models.generateContent({
        model: "gemini-3.5-flash",
        contents: [
          { text: systemPrompt },
          { text: `Raw User Bank/UPI text statement to analyze:\n\n${rawText}` },
        ],
        config: {
          temperature: 0.1,
          responseMimeType: "application/json",
        },
      });

      const text = response.text;
      if (!text) {
        throw new Error("No response returned from Gemini.");
      }

      // Safeguard parsing
      let parsedData;
      try {
        parsedData = JSON.parse(text.trim());
      } catch (err) {
        // Fallback cleanup if any markdown tags slipped in
        const cleanText = text.replace(/```json/g, "").replace(/```/g, "").trim();
        parsedData = JSON.parse(cleanText);
      }

      res.json({ success: true, data: parsedData });
    } catch (error: any) {
      console.error("Statement Analysis Error:", error);
      res.status(500).json({
        success: false,
        error: error.message || "An error occurred while parsing and analyzing the statement with Gemini AI.",
      });
    }
  });

  // Vite Integration
  if (!isProd) {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server is running in ${isProd ? "production" : "development"} mode on port ${PORT}`);
  });
}

startServer();
