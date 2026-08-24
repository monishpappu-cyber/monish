export interface IndexData {
  symbol: string;
  name: string;
  value: number;
  change: number;
  changePercent: number;
  history: number[];
}

export interface HeatmapItem {
  symbol: string;
  name: string;
  marketCap: number; // In crores
  change: number; // Percent
}

export interface SectorHeatmap {
  name: string;
  items: HeatmapItem[];
}

export interface MarketMover {
  symbol: string;
  company: string;
  price: number;
  change: number;
  changePercent: number;
  volume: string;
  aiScore: number;
}

export interface TechnicalIndicator {
  name: string;
  value: number | string;
  status: "Bullish" | "Bearish" | "Neutral" | "Overbought" | "Oversold";
  description: string;
}

export interface FundamentalMetric {
  name: string;
  value: string;
  score: number;
  description: string;
}

export interface NewsArticle {
  id: string;
  headline: string;
  source: string;
  timestamp: string;
  sentiment: "Positive" | "Neutral" | "Negative";
  sentimentScore: number;
}

export interface SHAPFactor {
  name: string;
  value: number; // Relative impact (-100 to 100)
  isPositive: boolean;
  description: string;
}

export interface StockDetail {
  symbol: string;
  name: string;
  price: number;
  change: number;
  changePercent: number;
  volume: string;
  marketCap: string;
  peRatio: number;
  outlook: "Positive" | "Neutral" | "Negative";
  aiScore: number;
  history1D: { time: string; value: number }[];
  history1W: { time: string; value: number }[];
  history1M: { time: string; value: number }[];
  history6M: { time: string; value: number }[];
  technicals: {
    rsi: number;
    rsiStatus: string;
    macdLine: number;
    signalLine: number;
    macdStatus: string;
    indicators: TechnicalIndicator[];
  };
  fundamentals: {
    score: number;
    metrics: FundamentalMetric[];
  };
  sentiment: {
    compositeScore: number;
    trend: number[];
    articles: NewsArticle[];
  };
  risk: {
    beta: number;
    stdDev: string;
    varValue: string;
    rating: "Low" | "Medium" | "High";
    factors: string[];
  };
}

export const MOCK_INDICES: IndexData[] = [
  { symbol: "NIFTY 50", name: "NSE Nifty 50 Index", value: 24385.60, change: 182.35, changePercent: 0.75, history: [24200, 24220, 24190, 24250, 24300, 24280, 24385] },
  { symbol: "SENSEX", name: "BSE Sensex Index", value: 80115.20, change: 540.80, changePercent: 0.68, history: [79500, 79620, 79490, 79700, 79850, 79780, 80115] },
  { symbol: "BANK NIFTY", name: "Nifty Bank Index", value: 50820.40, change: 412.10, changePercent: 0.82, history: [50200, 50350, 50180, 50400, 50580, 50450, 50820] },
  { symbol: "NIFTY IT", name: "Nifty IT Index", value: 39640.10, change: 485.60, changePercent: 1.24, history: [39000, 39150, 39110, 39250, 39380, 39280, 39640] }
];

export const MOCK_HEATMAP: SectorHeatmap[] = [
  {
    name: "Technology",
    items: [
      { symbol: "TCS", name: "Tata Consultancy Services", marketCap: 1512400, change: 1.25 },
      { symbol: "INFY", name: "Infosys Limited", marketCap: 785600, change: 2.40 },
      { symbol: "WIPRO", name: "Wipro Limited", marketCap: 284300, change: 0.45 },
      { symbol: "HCLTECH", name: "HCL Technologies", marketCap: 395400, change: -0.65 }
    ]
  },
  {
    name: "Banking / Finance",
    items: [
      { symbol: "HDFCBANK", name: "HDFC Bank Limited", marketCap: 1224500, change: -0.15 },
      { symbol: "ICICIBANK", name: "ICICI Bank Limited", marketCap: 792400, change: 0.95 },
      { symbol: "SBIN", name: "State Bank of India", marketCap: 642000, change: 1.55 },
      { symbol: "AXISBANK", name: "Axis Bank Limited", marketCap: 341000, change: -0.80 }
    ]
  },
  {
    name: "Energy / Infra",
    items: [
      { symbol: "RELIANCE", name: "Reliance Industries", marketCap: 1658400, change: -0.85 },
      { symbol: "NTPC", name: "NTPC Limited", marketCap: 382400, change: 0.60 },
      { symbol: "POWERGRID", name: "Power Grid Corp", marketCap: 312000, change: 0.15 }
    ]
  },
  {
    name: "Automobile",
    items: [
      { symbol: "TATAMOTORS", name: "Tata Motors Limited", marketCap: 325400, change: 3.80 },
      { symbol: "M&M", name: "Mahindra & Mahindra", marketCap: 345000, change: -1.20 },
      { symbol: "MARUTI", name: "Maruti Suzuki India", marketCap: 384000, change: 0.70 }
    ]
  },
  {
    name: "Pharma / Health",
    items: [
      { symbol: "SUNPHARMA", name: "Sun Pharmaceutical", marketCap: 378000, change: -1.10 },
      { symbol: "CIPLA", name: "Cipla Limited", marketCap: 114000, change: 0.50 }
    ]
  }
];

export const MOCK_MOVERS: Record<string, MarketMover[]> = {
  gainers: [
    { symbol: "TATAMOTORS", company: "Tata Motors Limited", price: 954.20, change: 35.10, changePercent: 3.80, volume: "1.2M", aiScore: 84 },
    { symbol: "INFY", company: "Infosys Limited", price: 1890.10, change: 44.30, changePercent: 2.40, volume: "2.1M", aiScore: 78 },
    { symbol: "SBIN", company: "State Bank of India", price: 824.50, change: 12.60, changePercent: 1.55, volume: "3.4M", aiScore: 72 },
    { symbol: "TCS", company: "Tata Consultancy Services", price: 4120.50, change: 50.80, changePercent: 1.25, volume: "1.0M", aiScore: 82 }
  ],
  losers: [
    { symbol: "M&M", company: "Mahindra & Mahindra", price: 2715.40, change: -32.90, changePercent: -1.20, volume: "850K", aiScore: 48 },
    { symbol: "SUNPHARMA", company: "Sun Pharmaceutical", price: 1580.15, change: -17.50, changePercent: -1.10, volume: "1.1M", aiScore: 54 },
    { symbol: "RELIANCE", company: "Reliance Industries", price: 2450.25, change: -21.00, changePercent: -0.85, volume: "2.8M", aiScore: 59 },
    { symbol: "AXISBANK", company: "Axis Bank Limited", price: 1140.30, change: -9.20, changePercent: -0.80, volume: "1.5M", aiScore: 51 }
  ],
  active: [
    { symbol: "SBIN", company: "State Bank of India", price: 824.50, change: 12.60, changePercent: 1.55, volume: "3.4M", aiScore: 72 },
    { symbol: "RELIANCE", company: "Reliance Industries", price: 2450.25, change: -21.00, changePercent: -0.85, volume: "2.8M", aiScore: 59 },
    { symbol: "INFY", company: "Infosys Limited", price: 1890.10, change: 44.30, changePercent: 2.40, volume: "2.1M", aiScore: 78 },
    { symbol: "TCS", company: "Tata Consultancy Services", price: 4120.50, change: 50.80, changePercent: 1.25, volume: "1.0M", aiScore: 82 }
  ]
};

// Complete stock detail data supplier
const generateHistory = (base: number, length: number, variance: number) => {
  const result = [];
  let current = base;
  for (let i = length; i > 0; i--) {
    const time = new Date(Date.now() - i * 24 * 60 * 60 * 1000).toISOString().split("T")[0];
    current = current + (Math.random() - 0.48) * variance;
    result.push({ time, value: parseFloat(current.toFixed(2)) });
  }
  return result;
};

export const MOCK_STOCK_DETAILS: Record<string, StockDetail> = {
  TCS: {
    symbol: "TCS",
    name: "Tata Consultancy Services Ltd",
    price: 4120.50,
    change: 50.80,
    changePercent: 1.25,
    volume: "1.02M",
    marketCap: "₹15,12,400 Cr",
    peRatio: 32.4,
    outlook: "Positive",
    aiScore: 82,
    history1D: [
      { time: "09:15", value: 4070 },
      { time: "10:30", value: 4085 },
      { time: "11:45", value: 4095 },
      { time: "13:00", value: 4090 },
      { time: "14:15", value: 4110 },
      { time: "15:30", value: 4120.50 }
    ],
    history1W: generateHistory(4120.50, 7, 50),
    history1M: generateHistory(4000.00, 30, 80),
    history6M: generateHistory(3800.00, 180, 250),
    technicals: {
      rsi: 64.3,
      rsiStatus: "Momentum Support",
      macdLine: 12.4,
      signalLine: 8.1,
      macdStatus: "Bullish Crossover",
      indicators: [
        { name: "RSI (14)", value: "64.3", status: "Bullish", description: "RSI is in healthy accumulation territory, suggesting momentum expansion." },
        { name: "MACD (12, 26)", value: "12.4", status: "Bullish", description: "MACD Line remains above the Signal line with rising green histograms." },
        { name: "SMA (50)", value: "₹4,010.20", status: "Bullish", description: "Stock is trading comfortably above its 50-day Simple Moving Average." },
        { name: "EMA (200)", value: "₹3,840.50", status: "Bullish", description: "Long-term trend support is highly defensive and positive." },
        { name: "Bollinger Bands", value: "Upper Band", status: "Overbought", description: "Price is touching the upper Bollinger Band, indicating volatility stretch." }
      ]
    },
    fundamentals: {
      score: 78,
      metrics: [
        { name: "Revenue Growth (YoY)", value: "11.2%", score: 80, description: "Consistent double-digit growth led by cloud integration contracts." },
        { name: "Price-to-Earnings (P/E)", value: "32.4", score: 62, description: "Slight premium compared to the Nifty IT average P/E of 28.5." },
        { name: "Return on Equity (ROE)", value: "48.2%", score: 98, description: "Class-leading asset utilization and shareholder value return." },
        { name: "Debt-to-Equity Ratio", value: "0.04", score: 95, description: "Virtually debt-free balance sheet, ensuring bulletproof leverage." },
        { name: "Net Profit Margin", value: "19.5%", score: 85, description: "Strong pricing power and operating leverage support profitability." }
      ]
    },
    sentiment: {
      compositeScore: 0.63,
      trend: [0.45, 0.48, 0.52, 0.50, 0.58, 0.61, 0.63],
      articles: [
        { id: "tcs-1", headline: "TCS Secures Multi-Million Dollar Digital Transformation Deal with Euro Bank", source: "Bloomberg", timestamp: "4h ago", sentiment: "Positive", sentimentScore: 0.84 },
        { id: "tcs-2", headline: "Analysts Lift TCS Target Price Citing Generative AI Infrastructure Deals", source: "Economic Times", timestamp: "12h ago", sentiment: "Positive", sentimentScore: 0.72 },
        { id: "tcs-3", headline: "Tech Hiring Slows Down Across Top Indian IT Services Companies", source: "Reuters", timestamp: "1d ago", sentiment: "Neutral", sentimentScore: 0.10 }
      ]
    },
    risk: {
      beta: 0.72,
      stdDev: "12.4%",
      varValue: "₹82.50 / day",
      rating: "Low",
      factors: [
        "Geopolitical tech budget constraints in North America",
        "Currency volatility between INR and USD",
        "Talent attrition wage cost pressure margins"
      ]
    }
  },
  RELIANCE: {
    symbol: "RELIANCE",
    name: "Reliance Industries Ltd",
    price: 2450.25,
    change: -21.00,
    changePercent: -0.85,
    volume: "2.81M",
    marketCap: "₹16,58,400 Cr",
    peRatio: 26.8,
    outlook: "Neutral",
    aiScore: 59,
    history1D: [
      { time: "09:15", value: 2480 },
      { time: "10:30", value: 2470 },
      { time: "11:45", value: 2465 },
      { time: "13:00", value: 2462 },
      { time: "14:15", value: 2455 },
      { time: "15:30", value: 2450.25 }
    ],
    history1W: generateHistory(2450.25, 7, 40),
    history1M: generateHistory(2500.00, 30, 70),
    history6M: generateHistory(2400.00, 180, 200),
    technicals: {
      rsi: 48.2,
      rsiStatus: "Neutral Zone",
      macdLine: -2.1,
      signalLine: -1.8,
      macdStatus: "Bearish Convergence",
      indicators: [
        { name: "RSI (14)", value: "48.2", status: "Neutral", description: "Momentum is resting in the mid-range with no clear directional bias." },
        { name: "MACD (12, 26)", value: "-2.1", status: "Bearish", description: "MACD line crossed below signal, though current momentum is weak." },
        { name: "SMA (50)", value: "₹2,490.80", status: "Bearish", description: "Stock is currently trading below its 50-day moving average." },
        { name: "EMA (200)", value: "₹2,380.10", status: "Bullish", description: "Price remains above long-term 200 EMA support, which is positive." },
        { name: "Bollinger Bands", value: "Mid Band", status: "Neutral", description: "Trading near the standard base, signaling consolidation." }
      ]
    },
    fundamentals: {
      score: 72,
      metrics: [
        { name: "Revenue Growth (YoY)", value: "9.5%", score: 72, description: "Strong support from Jio retail services counterbalancing weaker refining margins." },
        { name: "Price-to-Earnings (P/E)", value: "26.8", score: 75, description: "Reasonable valuation aligned with historical averages." },
        { name: "Return on Equity (ROE)", value: "12.8%", score: 68, description: "Low relative ROE due to heavy capital investment cycles in telecom/green energy." },
        { name: "Debt-to-Equity Ratio", value: "0.38", score: 80, description: "Moderately low debt level relative to heavy industrial asset base." },
        { name: "Net Profit Margin", value: "11.2%", score: 70, description: "Stable margins across diversified verticals." }
      ]
    },
    sentiment: {
      compositeScore: -0.15,
      trend: [0.10, 0.05, -0.02, -0.08, -0.12, -0.14, -0.15],
      articles: [
        { id: "rel-1", headline: "Reliance Retail Reports Minor Profit Margins Squeeze Following Stores Expansion", source: "Reuters", timestamp: "5h ago", sentiment: "Negative", sentimentScore: -0.45 },
        { id: "rel-2", headline: "Oil Refining Spreads Fall Lower in Asian Hubs, Impacting Reliance Energy", source: "Mint", timestamp: "1d ago", sentiment: "Negative", sentimentScore: -0.38 },
        { id: "rel-3", headline: "Jio Adds 2.4 Million Users in Latest Telecom Subscriber Tally Report", source: "Economic Times", timestamp: "2d ago", sentiment: "Positive", sentimentScore: 0.58 }
      ]
    },
    risk: {
      beta: 1.05,
      stdDev: "18.2%",
      varValue: "₹120.40 / day",
      rating: "Medium",
      factors: [
        "Global crude oil prices and gross refining margins (GRM)",
        "Regulatory actions on consumer telecom pricing and tariffs",
        "Capex speed and ROI on New Energy Gigafactory construction"
      ]
    }
  }
};

export const SHAP_FACTORS: SHAPFactor[] = [
  { name: "14-Day RSI Momentum", value: 85, isPositive: true, description: "RSI indicating strong upward momentum support" },
  { name: "EMA-50 / EMA-200 Crossover", value: 72, isPositive: true, description: "Golden Cross formation confirmed on daily timeframe" },
  { name: "News Sentiment Score (FinBERT)", value: 65, isPositive: true, description: "Overwhelmingly positive coverage in mainstream financial press" },
  { name: "Historical Seasonality", value: -38, isPositive: false, description: "Historically weaker performance in the current fiscal quarter" },
  { name: "Implied Volatility (VIX Index)", value: -20, isPositive: false, description: "Slight rise in overall market uncertainty factors" }
];

// SHAP dynamic generator based on actual outlook
export const getShapFactors = (symbol: string): SHAPFactor[] => {
  if (symbol === "TCS") {
    return SHAP_FACTORS;
  }
  if (symbol === "RELIANCE") {
    return [
      { name: "EMA-200 Long-Term Support", value: 45, isPositive: true, description: "Trading above 200 EMA remains a key positive baseline" },
      { name: "Jio Retail Sector Growth", value: 30, isPositive: true, description: "Strong consumer metrics bolster overall enterprise model" },
      { name: "Gross Refining Margin (GRM)", value: -55, isPositive: false, description: "Weaker refining spreads act as a major negative drag" },
      { name: "Short-Term EMA-50 Resistance", value: -40, isPositive: false, description: "Rejections at short-term moving average limit momentum progress" },
      { name: "Capital Capex Volatility", value: -25, isPositive: false, description: "High capital spend reduces immediate return metric projections" }
    ];
  }
  // Generic fallback
  return [
    { name: "Momentum", value: 60, isPositive: true, description: "Short-term trend support" },
    { name: "Valuation Multiples", value: 30, isPositive: true, description: "Company trading near peer average price book" },
    { name: "Sector Drag", value: -45, isPositive: false, description: "Overall sector index is consolidation bound" },
    { name: "Volume Divergence", value: -15, isPositive: false, description: "Trading volumes slightly below 30-day mean average" }
  ];
};

export const getStockDetail = (symbol: string): StockDetail => {
  if (MOCK_STOCK_DETAILS[symbol]) {
    return MOCK_STOCK_DETAILS[symbol];
  }
  // Generate generic fallback data on-the-fly for any symbol searched
  const price = 500 + Math.random() * 1000;
  const changePercent = (Math.random() - 0.45) * 4;
  const change = price * (changePercent / 100);
  const isPositive = changePercent >= 0;
  
  return {
    symbol,
    name: `${symbol} Enterprises Limited`,
    price: parseFloat(price.toFixed(2)),
    change: parseFloat(change.toFixed(2)),
    changePercent: parseFloat(changePercent.toFixed(2)),
    volume: "1.2M",
    marketCap: "₹85,000 Cr",
    peRatio: 22.5,
    outlook: isPositive ? "Positive" : "Neutral",
    aiScore: Math.floor(50 + Math.random() * 40),
    history1D: generateHistory(price, 6, 20),
    history1W: generateHistory(price, 7, 30),
    history1M: generateHistory(price, 30, 60),
    history6M: generateHistory(price, 180, 150),
    technicals: {
      rsi: parseFloat((40 + Math.random() * 30).toFixed(1)),
      rsiStatus: "Normal Range",
      macdLine: 2.5,
      signalLine: 1.8,
      macdStatus: "Consolidation",
      indicators: [
        { name: "RSI (14)", value: "54.2", status: "Neutral", description: "RSI is in healthy neutral territory." },
        { name: "MACD (12, 26)", value: "2.5", status: "Bullish", description: "MACD lines show minor upward slope." }
      ]
    },
    fundamentals: {
      score: Math.floor(60 + Math.random() * 25),
      metrics: [
        { name: "Revenue Growth (YoY)", value: "8.4%", score: 70, description: "Steady industry-aligned revenue stream." },
        { name: "Return on Equity (ROE)", value: "16.4%", score: 75, description: "Solid financial management." }
      ]
    },
    sentiment: {
      compositeScore: parseFloat((Math.random() * 2 - 1).toFixed(2)),
      trend: [0.1, 0.15, 0.22, 0.18, 0.25],
      articles: [
        { id: "gen-1", headline: `${symbol} Commences Pilot Phase for Smart Logistics Integration`, source: "Reuters", timestamp: "8h ago", sentiment: "Positive", sentimentScore: 0.68 },
        { id: "gen-2", headline: `Technical Support Tested Near Moving Average for ${symbol} Stock`, source: "CNBC", timestamp: "1d ago", sentiment: "Neutral", sentimentScore: 0.15 }
      ]
    },
    risk: {
      beta: 1.12,
      stdDev: "22.4%",
      varValue: "₹45.00 / day",
      rating: "Medium",
      factors: ["Competitor expansion margins", "Cost inflation pressure"]
    }
  };
};
