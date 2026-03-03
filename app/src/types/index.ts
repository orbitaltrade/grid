export type Timeframe = '1m' | '5m' | '15m' | '1h' | '4h' | '1D' | '1W' | '1M';
export type ChartType = 'candles' | 'line' | 'area' | 'bars';
export type GridMode = '4x4' | '2x2';

export interface ChartConfig {
  id: string;
  ticker: string;
  timeframe: Timeframe;
  chartType: ChartType;
  isFocused: boolean;
}

export interface TickerData {
  symbol: string;
  price: number;
  change: number;
  changePercent: number;
}

export interface WatchlistItem {
  symbol: string;
  name: string;
  price: number;
  change: number;
  changePercent: number;
}

export interface ScreenerResult {
  symbol: string;
  name: string;
  price: number;
  volume: number;
  changePercent: number;
  criteria: string;
}

export interface EconomicEvent {
  time: string;
  event: string;
  impact: 'high' | 'medium' | 'low';
  forecast?: string;
  previous?: string;
}

export interface SlidePanelState {
  watchlist: boolean;
  screener: boolean;
  calendar: boolean;
}

export const DEFAULT_TICKERS = [
  'AAPL', 'MSFT', 'GOOGL', 'AMZN',
  'TSLA', 'NVDA', 'META', 'NFLX',
  'AMD', 'INTC', 'CRM', 'ADBE',
  'PYPL', 'UBER', 'COIN', 'PLTR'
];

export const DEFAULT_2X2_TICKERS = ['AAPL', 'MSFT', 'GOOGL', 'AMZN'];

export const TIMEFRAME_OPTIONS: { value: Timeframe; label: string }[] = [
  { value: '1m', label: '1m' },
  { value: '5m', label: '5m' },
  { value: '15m', label: '15m' },
  { value: '1h', label: '1H' },
  { value: '4h', label: '4H' },
  { value: '1D', label: '1D' },
  { value: '1W', label: '1W' },
  { value: '1M', label: '1M' },
];

export const CHART_TYPE_OPTIONS: { value: ChartType; label: string }[] = [
  { value: 'candles', label: 'Candles' },
  { value: 'line', label: 'Line' },
  { value: 'area', label: 'Area' },
  { value: 'bars', label: 'Bars' },
];

export const TICKER_TAPE_DATA: TickerData[] = [
  { symbol: 'SPY', price: 412.35, change: 1.72, changePercent: 0.42 },
  { symbol: 'QQQ', price: 338.10, change: 1.28, changePercent: 0.38 },
  { symbol: 'VIX', price: 17.20, change: -0.37, changePercent: -2.10 },
  { symbol: 'DXY', price: 103.50, change: 0.12, changePercent: 0.12 },
  { symbol: 'BTC', price: 67420, change: 800, changePercent: 1.20 },
  { symbol: 'ETH', price: 3540, change: 31.50, changePercent: 0.90 },
  { symbol: 'GLD', price: 178.25, change: 0.85, changePercent: 0.48 },
  { symbol: 'USO', price: 76.40, change: -0.32, changePercent: -0.42 },
];

export const ECONOMIC_EVENTS: EconomicEvent[] = [
  { time: '08:30 ET', event: 'CPI (YoY)', impact: 'high', forecast: '3.2%', previous: '3.4%' },
  { time: '08:30 ET', event: 'Core CPI (MoM)', impact: 'high', forecast: '0.3%', previous: '0.3%' },
  { time: '10:00 ET', event: 'Consumer Sentiment', impact: 'medium', forecast: '79.2', previous: '79.0' },
  { time: '14:00 ET', event: 'FOMC Statement', impact: 'high' },
  { time: '14:30 ET', event: 'Fed Chair Presser', impact: 'high' },
];

export const WATCHLIST_ITEMS: WatchlistItem[] = [
  { symbol: 'AAPL', name: 'Apple Inc.', price: 178.35, change: 2.15, changePercent: 1.22 },
  { symbol: 'MSFT', name: 'Microsoft Corp.', price: 412.20, change: 5.80, changePercent: 1.43 },
  { symbol: 'GOOGL', name: 'Alphabet Inc.', price: 141.80, change: 1.95, changePercent: 1.39 },
  { symbol: 'AMZN', name: 'Amazon.com', price: 178.90, change: 2.45, changePercent: 1.39 },
  { symbol: 'TSLA', name: 'Tesla Inc.', price: 175.40, change: -3.20, changePercent: -1.79 },
  { symbol: 'NVDA', name: 'NVIDIA Corp.', price: 875.30, change: 18.50, changePercent: 2.16 },
  { symbol: 'META', name: 'Meta Platforms', price: 505.20, change: 7.80, changePercent: 1.57 },
  { symbol: 'NFLX', name: 'Netflix Inc.', price: 625.40, change: 8.90, changePercent: 1.44 },
];

export const SCREENER_RESULTS: ScreenerResult[] = [
  { symbol: 'NVDA', name: 'NVIDIA Corp.', price: 875.30, volume: 45200000, changePercent: 2.16, criteria: 'New Highs' },
  { symbol: 'SMCI', name: 'Super Micro Computer', price: 985.60, volume: 28900000, changePercent: 8.45, criteria: 'Unusual Volume' },
  { symbol: 'PLTR', name: 'Palantir Tech', price: 22.85, volume: 67800000, changePercent: 5.32, criteria: 'Gapping Up' },
  { symbol: 'AMD', name: 'AMD Inc.', price: 198.40, volume: 34500000, changePercent: 3.21, criteria: 'New Highs' },
  { symbol: 'TSLA', name: 'Tesla Inc.', price: 175.40, volume: 98200000, changePercent: -1.79, criteria: 'Gapping Down' },
];
