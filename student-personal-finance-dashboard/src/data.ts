import { StatementAnalysis } from "./types";

export interface SampleStatement {
  id: string;
  name: string;
  description: string;
  rawText: string;
}

export const SAMPLE_STATEMENTS: SampleStatement[] = [
  {
    id: "upi-canteen",
    name: "Standard UPI & Canteen Ledger (SBI)",
    description: "Typical UPI heavy ledger of an Indian college student with high-frequency low-value tea, foods, shared autos, and a small pocket money credit.",
    rawText: `SBI Account statement for May 2026:
12-05-2026 INB/Pocket Money Dad /CREDIT 10000.00
12-05-2026 UPI/Chai Stall corner/DEBIT 20.00
13-05-2026 UPI/Anna Dosa College Gate/DEBIT 80.00
13-05-2026 UPI/Star Rickshaw Auto/DEBIT 40.00
14-05-2026 UPI/Nescafe Campus Booth/DEBIT 65.00
14-05-2026 UPI/Myntra Shopping/DEBIT 1290.00
15-05-2026 UPI/Spotify Audio/DEBIT 119.00
16-05-2026 UPI/Uber Auto Ride/DEBIT 110.00
17-05-2026 UPI/Tapri Chai/DEBIT 20.00
18-05-2026 UPI/Zomato Midnight Pizza/DEBIT 420.00
19-05-2026 UPI/Xerox Cente Copying/DEBIT 75.00
20-05-2026 ACH/Nippon India SIP/DEBIT 1500.00
21-05-2026 UPI/Campus Canteen lunch/DEBIT 150.00
22-05-2026 UPI/Friend split GPay/CREDIT 350.00
22-05-2026 UPI/Amazon Books/DEBIT 540.00
23-05-2026 UPI/Tapri Chai/DEBIT 20.00
24-05-2026 UPI/Netflix Monthly/DEBIT 199.00
25-05-2026 UPI/Airtel Recharge/DEBIT 299.00
26-05-2026 UPI/Local Juice Corner/DEBIT 50.00
27-05-2026 UPI/Star Rickshaw Auto/DEBIT 40.00
28-05-2026 UPI/Canteen Chat/DEBIT 60.00
29-05-2026 UPI/H&M Apparel/DEBIT 1800.00
30-05-2026 UPI/Chai Tapri/DEBIT 20.00
31-05-2026 UPI/Paratha Junction/DEBIT 120.00`
  },
  {
    id: "pocket-money-gig",
    name: "Pocket Money & Part-Time Content Writing Gig",
    description: "A combination of monthly pocket money, stipend from writing SEO copy, mutual fund SIPs, and typical subscriptions (YouTube Premium, Amazon Prime).",
    rawText: `HDFC Bank statement - Month of May 2026:
01-05-2026 CREDIT - Parental Allowance Dad HDFC - INR 8,000.00
03-05-2026 DEBIT - Auto Swift Ride UPI - INR 150.00
04-05-2026 DEBIT - Swiggy Bowl - INR 280.00
05-05-2026 DEBIT - Groww SIP Mutual Fund - INR 2,000.00
07-05-2026 DEBIT - College Stationery & Xerox - INR 320.00
10-05-2026 CREDIT - Freelance Content Writing Stripe - INR 6,500.00
12-05-2026 DEBIT - Youtube Premium Monthly - INR 129.00
13-05-2026 DEBIT - Burger King Combo - INR 249.00
15-05-2026 DEBIT - Decathlon Sports Gear - INR 1,800.00
16-05-2026 DEBIT - GPay Tea Stall - INR 30.00
18-05-2026 DEBIT - Prime Video Sub - INR 179.00
20-05-2026 DEBIT - Chai & Samosa - INR 45.00
22-05-2026 DEBIT - GPay Local Auto - INR 60.00
24-05-2026 DEBIT - Zara Sale Online - INR 2,200.00
25-05-2026 DEBIT - Starbucks Coffee UPI - INR 380.00
27-05-2026 DEBIT - Groceries Instamart - INR 450.00
28-05-2026 DEBIT - College Canteen Meal - INR 110.00
30-05-2026 DEBIT - GPay Cafe Hangout - INR 550.00`
  },
  {
    id: "saving-extreme",
    name: "Frugal Tech Student Core Ledger",
    description: "Features high savings rate, smart local food spots, low subscriptions, and aggressive automatic micro-sip investments.",
    rawText: `Statement of ICICI Bank Ledger:
Date: 01-05-2026 To 31-05-2026
01-05-2026 POCKET_MONEY_MOM_CREDIT - 6000.00
02-05-2026 DEBIT_Local_Mess_Food_UPI - 2500.00
05-05-2026 SIP_Parag_Parikh_Flexi_Cap - 1500.00
06-05-2026 DEBIT_Local_Bus_Pass - 300.00
10-05-2026 CREDIT_Peer_Group_Project_Reward - 2000.00
12-05-2026 DEBIT_GitHub_Copilot_Student_Sub - 400.00
15-05-2026 SIP_HDFC_Index_Nifty_50 - 1000.00
18-05-2026 DEBIT_E_Book_Amazon_Kindle - 399.00
20-05-2026 DEBIT_Stationery_Shop - 80.00
25-05-2026 DEBIT_Campus_Juice_Center - 45.00
26-05-2026 DEBIT_GPay_Tapri_Tea - 15.00
28-05-2026 DEBIT_Bus_Fare_Return - 50.00
30-05-2026 DEBIT_Samosa_Treat_Friend - 120.00`
  }
];

export const INITIAL_DASHBOARD_DATA: StatementAnalysis = {
  totalIncome: 10350,
  totalExpenses: 7033,
  netSavings: 3317,
  savingsRate: 32,
  categories: [
    { category: "Food", amount: 1255, percentage: 18, transactionsCount: 11, icon: "Utensils" },
    { category: "Shopping", amount: 3090, percentage: 44, transactionsCount: 2, icon: "ShoppingBag" },
    { category: "Subscriptions", amount: 318, percentage: 4, transactionsCount: 2, icon: "CreditCard" },
    { category: "Investments (SIP)", amount: 1500, percentage: 21, transactionsCount: 1, icon: "TrendingUp" },
    { category: "Travel & Transport", amount: 230, percentage: 3, transactionsCount: 4, icon: "Car" },
    { category: "Other", amount: 640, percentage: 10, transactionsCount: 2, icon: "Coins" }
  ],
  foodBreakdown: [
    { name: "Zomato Pizza", amount: 420, count: 1 },
    { name: "College Canteen Meals", amount: 330, count: 3 },
    { name: "Anna Dosa Corner", amount: 160, count: 2 },
    { name: "Local Tapri Chai", amount: 100, count: 5 }
  ],
  shoppingBreakdown: [
    { name: "Myntra Clothing", amount: 1290, count: 1 },
    { name: "H&M Apparel", amount: 1800, count: 1 }
  ],
  subscriptions: [
    { id: "sub-1", name: "Spotify Premium", amount: 119, billingCycle: "Monthly", status: "Active", nextRenewalDate: "15-Jun-2026", suggestedAction: "Share plan with roommates for Family/Duo tier to save 50%" },
    { id: "sub-2", name: "Netflix Mobile", amount: 199, billingCycle: "Monthly", status: "Active", nextRenewalDate: "24-Jun-2026", suggestedAction: "Switch to Airtel package offer or share with roommates" }
  ],
  sips: [
    { id: "sip-1", fundName: "Nippon India Small Cap Fund", amount: 1500, investmentDate: "20th of month", type: "Mutual Fund", returnsRate: 14.8 }
  ],
  trends: [
    { month: "Jan", income: 8000, expenses: 6200, savings: 1800 },
    { month: "Feb", income: 8500, expenses: 5800, savings: 2700 },
    { month: "Mar", income: 9000, expenses: 7100, savings: 1900 },
    { month: "Apr", income: 8500, expenses: 6400, savings: 2100 },
    { month: "May", income: 10350, expenses: 7033, savings: 3317 }
  ],
  upiPeers: [
    { peer: "Dad Allowance", amount: 10000, type: "received", txCount: 1 },
    { peer: "Star Rickshaw Auto", amount: 190, type: "sent", txCount: 3 },
    { peer: "Tapri Chai Corner", amount: 100, type: "sent", txCount: 5 },
    { peer: "Friend GPay split", amount: 350, type: "received", txCount: 1 }
  ],
  insights: [
    "Your savings rate is 32%, which is excellent for a college student! Automatic SIPs are helping you build wealth consistently.",
    "Food is a major expense frequency (11 times). Small ₹20 tea transactions add up to ₹100. Consider grouping snacks or carrying cash for tight budgets.",
    "Shopping has taken the lion's share of your money (44%) due to Myntra and H&M orders this month. These non-recurring purchases can disrupt monthly goals.",
    "Subscriptions cost ₹318/month. Sharing your Spotify or Netflix account with friends could instantly shave off ₹150 monthly."
  ],
  transactions: [
    { id: "tx-24", date: "31-05-2026", description: "Paratha Junction Joint", category: "Food", amount: 120, type: "debit" },
    { id: "tx-23", date: "30-05-2026", description: "Chai Tapri Corner", category: "Food", amount: 20, type: "debit" },
    { id: "tx-22", date: "29-05-2026", description: "H&M Apparel Order", category: "Shopping", amount: 1800, type: "debit" },
    { id: "tx-21", date: "28-05-2026", description: "Canteen Samosa & Chat", category: "Food", amount: 60, type: "debit" },
    { id: "tx-20", date: "27-05-2026", description: "Star Rickshaw Ride Auto", category: "Travel & Transport", amount: 40, type: "debit" },
    { id: "tx-19", date: "26-05-2026", description: "Local Juice Corner", category: "Food", amount: 50, type: "debit" },
    { id: "tx-18", date: "25-05-2026", description: "Airtel Mobile Recharge", category: "Other", amount: 299, type: "debit" },
    { id: "tx-17", date: "24-05-2026", description: "Netflix subscription", category: "Subscriptions", amount: 199, type: "debit" },
    { id: "tx-16", date: "23-05-2026", description: "Tapri Chai", category: "Food", amount: 20, type: "debit" },
    { id: "tx-15", date: "22-05-2026", description: "Amazon Study Books", category: "Other", amount: 540, type: "debit" },
    { id: "tx-14", date: "22-05-2026", description: "Friend split repayment", category: "Pocket Money", amount: 350, type: "credit" },
    { id: "tx-13", date: "21-05-2026", description: "Campus Canteen lunch meal", category: "Food", amount: 150, type: "debit" },
    { id: "tx-12", date: "20-05-2026", description: "Nippon India SIP debit", category: "Investments (SIP)", amount: 1500, type: "debit" },
    { id: "tx-11", date: "19-05-2026", description: "Xerox Center Exam papers", category: "Other", amount: 75, type: "debit" },
    { id: "tx-10", date: "18-05-2026", description: "Zomato Midnight Pizza Order", category: "Food", amount: 420, type: "debit" },
    { id: "tx-9", date: "17-05-2026", description: "Tapri Chai Setup", category: "Food", amount: 20, type: "debit" },
    { id: "tx-8", date: "16-05-2026", description: "Uber Auto Ride to Library", category: "Travel & Transport", amount: 110, type: "debit" },
    { id: "tx-7", date: "15-05-2026", description: "Spotify Audio Monthly Plan", category: "Subscriptions", amount: 119, type: "debit" },
    { id: "tx-6", date: "14-05-2026", description: "Myntra Summer Wear Jeans", category: "Shopping", amount: 1290, type: "debit" },
    { id: "tx-5", date: "14-05-2026", description: "Nescafe Campus Booth tea", category: "Food", amount: 65, type: "debit" },
    { id: "tx-4", date: "13-05-2026", description: "Star Rickshaw Auto Ride", category: "Travel & Transport", amount: 40, type: "debit" },
    { id: "tx-3", date: "13-05-2026", description: "Anna Dosa College Gate", category: "Food", amount: 80, type: "debit" },
    { id: "tx-2", date: "12-05-2026", description: "Chai Stall Corner Snack", category: "Food", amount: 20, type: "debit" },
    { id: "tx-1", date: "12-05-2026", description: "SBI Pocket Money Mom/Dad Credited", category: "Pocket Money", amount: 10000, type: "credit" }
  ]
};
