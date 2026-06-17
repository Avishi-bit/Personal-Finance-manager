export interface Transaction {
  id: string;
  date: string;
  description: string;
  category: "Food" | "Shopping" | "Subscriptions" | "Investments (SIP)" | "Pocket Money" | "Cash Withdrawal" | "Travel & Transport" | "Academic & Books" | "Other";
  amount: number;
  type: "credit" | "debit";
}

export interface ExpenseCategory {
  category: string;
  amount: number;
  percentage: number;
  transactionsCount: number;
  icon: string;
}

export interface SubCategoryItem {
  name: string;
  amount: number;
  count: number;
}

export interface SubscriptionItem {
  id: string;
  name: string;
  amount: number;
  billingCycle: "Monthly" | "Annual";
  status: "Active" | "Paused" | "Unsubscribed";
  nextRenewalDate?: string;
  suggestedAction?: string;
}

export interface SIPItem {
  id: string;
  fundName: string;
  amount: number;
  investmentDate: string; // e.g., "5th of every month"
  type: "Mutual Fund" | "Crypto" | "Gold" | "Stocks";
  returnsRate?: number; // mock returns for interactive SIP calculator
}

export interface MonthlyTrend {
  month: string;
  income: number;
  expenses: number;
  savings: number;
}

export interface UpiPeer {
  peer: string;
  amount: number;
  type: "sent" | "received";
  txCount: number;
}

export interface BudgetLimit {
  category: string;
  limit: number;
  spent: number;
}

export interface StatementAnalysis {
  totalIncome: number;
  totalExpenses: number;
  netSavings: number;
  savingsRate: number;
  categories: ExpenseCategory[];
  foodBreakdown: SubCategoryItem[];
  shoppingBreakdown: SubCategoryItem[];
  subscriptions: SubscriptionItem[];
  sips: SIPItem[];
  trends: MonthlyTrend[];
  upiPeers: UpiPeer[];
  insights: string[];
  transactions: Transaction[];
}

export interface AnalyzeResponse {
  success: boolean;
  data: StatementAnalysis;
  error?: string;
}
