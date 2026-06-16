export interface Company {
  id: string;
  name: string;
  ticker: string;
  industry: string;
  description: string;
  hasPreloadedReport: boolean;
}

export interface FinancialMetric {
  label: string;
  value: string;
  trend: 'up' | 'down' | 'neutral';
  change?: string;
  description?: string;
}

export interface SWOT {
  strengths: string[];
  weaknesses: string[];
  opportunities: string[];
  threats: string[];
}

export interface SegmentPerformance {
  name: string;
  revenue: string;
  growth: string;
}

export interface EarningInsight {
  companyId: string;
  companyName: string;
  ticker: string;
  period: string;
  executiveSummary: string;
  financialMetrics: FinancialMetric[];
  segments: SegmentPerformance[];
  keyHighlights: string[];
  keyRisks: string[];
  outlook: string;
  analystTakeaway: string;
  transcriptAnalysis: string; // detailed transcript summary
  sentimentScore?: number;
}

export interface CompanyOverview {
  companyName: string;
  ticker: string;
  businessSummary: string;
  sector: string;
  industry: string;
  marketCap: string;
  keyProductsServices: string[];
  swot: SWOT;
  growthDrivers: string[];
  competitiveAdvantage: string;
  investmentThesis: string;
  rating: string; // Buy, Hold, Sell, Overweight
  targetPrice: string;
}

export interface ChatMessage {
  id: string;
  role: 'user' | 'assistant';
  content: string;
  timestamp: string;
}

export interface NewsHeadline {
  title: string;
  source: string;
  date: string;
  relevanceScore?: string;
  bulletPoints: string[];
  sentiment: 'positive' | 'negative' | 'neutral';
}

export interface TickerNews {
  ticker: string;
  companyName: string;
  summary: string;
  headlines: NewsHeadline[];
  sources: { title: string; url: string }[];
}

