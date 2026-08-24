import { 
  MOCK_INDICES, 
  getStockDetail, 
  getShapFactors, 
  IndexData, 
  StockDetail, 
  SHAPFactor 
} from "./mockData";

const BASE_URL = ""; // Rewritten to http://127.0.0.1:8000 via next.config.ts

// Helper to handle fetch with timeout/error fallback
async function fetchWithFallback<T>(url: string, fallbackValue: T): Promise<T> {
  try {
    const controller = new AbortController();
    const timeoutId = setTimeout(() => controller.abort(), 3000); // 3s timeout
    
    const response = await fetch(url, { signal: controller.signal });
    clearTimeout(timeoutId);
    
    if (response.ok) {
      return await response.json() as T;
    }
    return fallbackValue;
  } catch (error) {
    // Silent fail and return mock fallback
    return fallbackValue;
  }
}

export async function getMarketIndices(): Promise<IndexData[]> {
  return fetchWithFallback<IndexData[]>("/api/stocks/indices", MOCK_INDICES);
}

export async function getStockProfile(symbol: string): Promise<any> {
  const defaultDetail = getStockDetail(symbol);
  return fetchWithFallback<any>(`/api/stocks/${symbol}`, {
    symbol: defaultDetail.symbol,
    name: defaultDetail.name,
    price: defaultDetail.price,
    change: defaultDetail.change,
    changePercent: defaultDetail.changePercent,
    volume: defaultDetail.volume,
    marketCap: defaultDetail.marketCap,
    peRatio: defaultDetail.peRatio,
    outlook: defaultDetail.outlook,
    aiScore: defaultDetail.aiScore
  });
}

export async function getStockHistory(symbol: string, timeframe: string): Promise<{ time: string; value: number }[]> {
  const defaultDetail = getStockDetail(symbol);
  let defaultHistory = defaultDetail.history1M;
  if (timeframe === "1D") defaultHistory = defaultDetail.history1D;
  if (timeframe === "1W") defaultHistory = defaultDetail.history1W;
  if (timeframe === "6M") defaultHistory = defaultDetail.history6M;
  
  return fetchWithFallback<{ time: string; value: number }[]>(
    `/api/stocks/${symbol}/history?timeframe=${timeframe}`,
    defaultHistory
  );
}

export async function getStockTechnicals(symbol: string): Promise<any> {
  const defaultDetail = getStockDetail(symbol);
  return fetchWithFallback<any>(
    `/api/stocks/${symbol}/technical`,
    defaultDetail.technicals
  );
}

export async function getStockFundamentals(symbol: string): Promise<any> {
  const defaultDetail = getStockDetail(symbol);
  return fetchWithFallback<any>(
    `/api/stocks/${symbol}/fundamentals`,
    defaultDetail.fundamentals
  );
}

export async function getStockNews(symbol: string): Promise<any[]> {
  const defaultDetail = getStockDetail(symbol);
  return fetchWithFallback<any[]>(
    `/api/stocks/${symbol}/news`,
    defaultDetail.sentiment.articles
  );
}

export async function getStockPrediction(symbol: string): Promise<any> {
  const defaultDetail = getStockDetail(symbol);
  const prob = defaultDetail.outlook === "Positive" ? 72 : 54;
  return fetchWithFallback<any>(`/api/stocks/${symbol}/prediction`, {
    probability_positive: prob,
    probability_neutral: 100 - prob - 10,
    probability_negative: 10,
    outlook: defaultDetail.outlook
  });
}

export async function getStockShap(symbol: string): Promise<SHAPFactor[]> {
  return fetchWithFallback<SHAPFactor[]>(
    `/api/stocks/${symbol}/shap`,
    getShapFactors(symbol)
  );
}

export async function getStockRisk(symbol: string): Promise<any> {
  const defaultDetail = getStockDetail(symbol);
  return fetchWithFallback<any>(
    `/api/stocks/${symbol}/risk`,
    defaultDetail.risk
  );
}

export async function submitBacktest(symbol: string, strategy: string, timeframe: string, capital: number): Promise<any> {
  try {
    const response = await fetch("/api/backtest", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ symbol, strategy, timeframe, capital })
    });
    if (response.ok) {
      return await response.json();
    }
  } catch (error) {
    // Fallback handled in UI
  }
  return null;
}

export async function submitChat(message: string, history: any[], contextSymbol: string | null): Promise<any> {
  try {
    const response = await fetch("/api/ai/chat", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        message,
        history: history.map(h => ({ sender: h.sender, text: h.text })),
        context_symbol: contextSymbol
      })
    });
    if (response.ok) {
      return await response.json();
    }
  } catch (error) {
    // Fallback handled in UI
  }
  return null;
}
