import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import type {
  ChartConfig,
  Timeframe,
  ChartType,
  GridMode,
} from '@/types';
import {
  DEFAULT_TICKERS,
  DEFAULT_2X2_TICKERS,
} from '@/types';

type Page = 'home' | 'screener' | 'grid' | 'preview';

interface PortlState {
  // Current page
  currentPage: Page;
  
  // Grid configuration
  gridMode: GridMode;
  charts: ChartConfig[];
  focusedChartId: string | null;
  
  // Global sync settings
  globalTimeframe: Timeframe;
  globalChartType: ChartType;
  
  // Watchlist slide panel
  watchlistOpen: boolean;
  
  // Selected stocks from screener
  selectedStocks: string[];
  
  // Modals
  tradeModalOpen: boolean;
  tradeModalTicker: string;
  
  // Actions
  setPage: (page: Page) => void;
  setGridMode: (mode: GridMode) => void;
  updateChart: (id: string, updates: Partial<ChartConfig>) => void;
  updateAllCharts: (updates: Partial<ChartConfig>) => void;
  setFocusedChart: (id: string | null) => void;
  setGlobalTimeframe: (timeframe: Timeframe) => void;
  setGlobalChartType: (chartType: ChartType) => void;
  toggleWatchlist: () => void;
  closeWatchlist: () => void;
  openTradeModal: (ticker: string) => void;
  closeTradeModal: () => void;
  swapTicker: (chartId: string, newTicker: string) => void;
  setSelectedStocks: (stocks: string[]) => void;
  pushStocksToGrid: (stocks: string[]) => void;
}

const createDefaultCharts = (mode: GridMode): ChartConfig[] => {
  const tickers = mode === '4x4' ? DEFAULT_TICKERS : DEFAULT_2X2_TICKERS;
  return tickers.map((ticker, index) => ({
    id: `chart-${index}`,
    ticker,
    timeframe: '1D',
    chartType: 'candles',
    isFocused: false,
  }));
};

export const usePortlStore = create<PortlState>()(
  persist(
    (set, get) => ({
      // Initial state - default to 2x2 grid
      currentPage: 'home',
      gridMode: '2x2',
      charts: createDefaultCharts('2x2'),
      focusedChartId: null,
      globalTimeframe: '1D',
      globalChartType: 'candles',
      watchlistOpen: false,
      selectedStocks: [],
      tradeModalOpen: false,
      tradeModalTicker: '',

      // Actions
      setPage: (page) => {
        set({ currentPage: page });
        // Close watchlist when navigating
        if (page !== 'grid') {
          set({ watchlistOpen: false });
        }
      },

      setGridMode: (mode) => {
        set({
          gridMode: mode,
          charts: createDefaultCharts(mode),
          focusedChartId: null,
        });
      },

      updateChart: (id, updates) => {
        set((state) => ({
          charts: state.charts.map((chart) =>
            chart.id === id ? { ...chart, ...updates } : chart
          ),
        }));
      },

      updateAllCharts: (updates) => {
        set((state) => ({
          charts: state.charts.map((chart) => ({ ...chart, ...updates })),
        }));
      },

      setFocusedChart: (id) => {
        set((state) => ({
          focusedChartId: id,
          charts: state.charts.map((chart) => ({
            ...chart,
            isFocused: chart.id === id,
          })),
        }));
      },

      setGlobalTimeframe: (timeframe) => {
        set({ globalTimeframe: timeframe });
        get().updateAllCharts({ timeframe });
      },

      setGlobalChartType: (chartType) => {
        set({ globalChartType: chartType });
        get().updateAllCharts({ chartType });
      },

      toggleWatchlist: () => {
        set((state) => ({ watchlistOpen: !state.watchlistOpen }));
      },

      closeWatchlist: () => {
        set({ watchlistOpen: false });
      },

      openTradeModal: (ticker) => {
        set({
          tradeModalOpen: true,
          tradeModalTicker: ticker,
        });
      },

      closeTradeModal: () => {
        set({
          tradeModalOpen: false,
          tradeModalTicker: '',
        });
      },

      swapTicker: (chartId, newTicker) => {
        set((state) => ({
          charts: state.charts.map((chart) =>
            chart.id === chartId ? { ...chart, ticker: newTicker } : chart
          ),
        }));
      },

      setSelectedStocks: (stocks) => {
        set({ selectedStocks: stocks });
      },

      pushStocksToGrid: (stocks) => {
        const state = get();
        const currentCharts = state.charts;
        
        // Update charts with new tickers
        const newCharts = currentCharts.map((chart, index) => {
          if (index < stocks.length) {
            return { ...chart, ticker: stocks[index] };
          }
          return chart;
        });

        set({ 
          charts: newCharts,
          selectedStocks: [],
        });
      },
    }),
    {
      name: 'portl-storage',
      partialize: (state) => ({
        globalTimeframe: state.globalTimeframe,
        globalChartType: state.globalChartType,
      }),
    }
  )
);
