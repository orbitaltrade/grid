import { useEffect, useCallback } from 'react';
import { usePortlStore } from '@/store/usePortlStore';
import { GridCanvas } from './GridCanvas';
import { WatchlistPanel } from '../slide-panels/WatchlistPanel';
import { TradeModal } from '../modals/TradeModal';
import { TickerTape } from '../command-bar/TickerTape';
import { StatusBar } from '../command-bar/StatusBar';
import { Button } from '@/components/ui/button';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { LayoutGrid, Grid3X3, List, ArrowLeft, CandlestickChart, LineChart, Activity, BarChart3 } from 'lucide-react';
import { TIMEFRAME_OPTIONS, CHART_TYPE_OPTIONS, type Timeframe, type ChartType } from '@/types';

export function GridPage() {
  const {
    setPage,
    gridMode,
    setGridMode,
    globalTimeframe,
    globalChartType,
    setGlobalTimeframe,
    setGlobalChartType,
    toggleWatchlist,
    watchlistOpen,
    selectedStocks,
    pushStocksToGrid,
  } = usePortlStore();

  // Push selected stocks to grid on first load if any
  useEffect(() => {
    if (selectedStocks.length > 0) {
      pushStocksToGrid(selectedStocks);
    }
  }, []);

  // Keyboard shortcuts
  const handleKeyDown = useCallback((e: KeyboardEvent) => {
    if (e.target instanceof HTMLInputElement) return;
    
    switch (e.key.toLowerCase()) {
      case 'g':
        // Toggle between 2x2 (default) and 4x4
        setGridMode(gridMode === '2x2' ? '4x4' : '2x2');
        break;
      case 'w':
        toggleWatchlist();
        break;
      case 'escape':
        if (watchlistOpen) {
          toggleWatchlist();
        }
        break;
    }
  }, [gridMode, setGridMode, toggleWatchlist, watchlistOpen]);

  useEffect(() => {
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [handleKeyDown]);

  const getChartTypeIcon = (type: ChartType) => {
    switch (type) {
      case 'candles':
        return <CandlestickChart className="w-4 h-4" />;
      case 'line':
        return <LineChart className="w-4 h-4" />;
      case 'area':
        return <Activity className="w-4 h-4" />;
      case 'bars':
        return <BarChart3 className="w-4 h-4" />;
    }
  };

  return (
    <div className="h-screen w-screen bg-obsidian flex flex-col overflow-hidden">
      {/* Noise Overlay */}
      <div className="noise-overlay" />

      {/* Top Command Bar */}
      <header className="h-14 bg-obsidian-light border-b border-cyan/10 flex items-center justify-between px-3">
        {/* Left: Logo + Global Controls */}
        <div className="flex items-center gap-4">
          {/* Logo */}
          <div className="flex items-center gap-2">
            <div className="w-7 h-7 rounded-lg bg-cyan/10 border border-cyan/30 flex items-center justify-center">
              <div className="w-3 h-3 border-2 border-cyan rounded-sm transform rotate-45" />
            </div>
            <span className="font-semibold text-lg tracking-tight text-text-primary">PORTL</span>
          </div>

          <div className="h-6 w-px bg-cyan/10" />

          <Button
            variant="ghost"
            size="sm"
            onClick={() => setPage('home')}
            className="h-8 px-3 text-text-secondary hover:text-text-primary hover:bg-cyan/10"
          >
            <ArrowLeft className="w-4 h-4 mr-2" />
            Home
          </Button>

          <div className="h-6 w-px bg-cyan/10" />

          {/* Global Controls */}
          <div className="flex items-center gap-2">
            <span className="text-xs text-text-secondary uppercase tracking-wider">Sync</span>
            
            {/* Timeframe Select */}
            <Select
              value={globalTimeframe}
              onValueChange={(value) => setGlobalTimeframe(value as Timeframe)}
            >
              <SelectTrigger className="w-20 h-8 bg-obsidian border-cyan/20 text-text-primary text-xs hover:border-cyan/40 transition-colors">
                <SelectValue />
              </SelectTrigger>
              <SelectContent className="bg-obsidian-light border-cyan/20">
                {TIMEFRAME_OPTIONS.map((tf) => (
                  <SelectItem
                    key={tf.value}
                    value={tf.value}
                    className="text-text-primary text-xs hover:bg-cyan/10 focus:bg-cyan/10"
                  >
                    {tf.label}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>

            {/* Chart Type Select */}
            <Select
              value={globalChartType}
              onValueChange={(value) => setGlobalChartType(value as ChartType)}
            >
              <SelectTrigger className="w-28 h-8 bg-obsidian border-cyan/20 text-text-primary text-xs hover:border-cyan/40 transition-colors">
                <div className="flex items-center gap-2">
                  {getChartTypeIcon(globalChartType)}
                  <span className="capitalize">{globalChartType}</span>
                </div>
              </SelectTrigger>
              <SelectContent className="bg-obsidian-light border-cyan/20">
                {CHART_TYPE_OPTIONS.map((ct) => (
                  <SelectItem
                    key={ct.value}
                    value={ct.value}
                    className="text-text-primary text-xs hover:bg-cyan/10 focus:bg-cyan/10"
                  >
                    <div className="flex items-center gap-2">
                      {getChartTypeIcon(ct.value)}
                      <span className="capitalize">{ct.label}</span>
                    </div>
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
        </div>

        {/* Center: Ticker Tape */}
        <div className="flex-1 mx-6 overflow-hidden">
          <TickerTape />
        </div>

        {/* Right: Grid Toggle + Watchlist */}
        <div className="flex items-center gap-2">
          {/* Grid Mode Toggle - 2x2 first (default) */}
          <div className="flex items-center bg-obsidian rounded-lg p-0.5 border border-cyan/10">
            <Button
              variant="ghost"
              size="sm"
              onClick={() => setGridMode('2x2')}
              className={`h-7 px-2 text-xs ${
                gridMode === '2x2'
                  ? 'bg-cyan/20 text-cyan hover:bg-cyan/30'
                  : 'text-text-secondary hover:text-text-primary hover:bg-cyan/5'
              }`}
            >
              <Grid3X3 className="w-3.5 h-3.5 mr-1" />
              2×2
            </Button>
            <Button
              variant="ghost"
              size="sm"
              onClick={() => setGridMode('4x4')}
              className={`h-7 px-2 text-xs ${
                gridMode === '4x4'
                  ? 'bg-cyan/20 text-cyan hover:bg-cyan/30'
                  : 'text-text-secondary hover:text-text-primary hover:bg-cyan/5'
              }`}
            >
              <LayoutGrid className="w-3.5 h-3.5 mr-1" />
              4×4
            </Button>
          </div>

          <div className="h-6 w-px bg-cyan/10" />

          {/* Watchlist Toggle */}
          <Button
            variant="ghost"
            size="sm"
            onClick={toggleWatchlist}
            className={`h-8 px-3 text-xs border ${
              watchlistOpen
                ? 'bg-cyan/20 text-cyan border-cyan/30 hover:bg-cyan/30'
                : 'text-text-secondary border-cyan/10 hover:text-text-primary hover:bg-cyan/5 hover:border-cyan/20'
            }`}
          >
            <List className="w-3.5 h-3.5 mr-1.5" />
            Watchlist
            <span className="ml-1.5 text-[10px] opacity-50">W</span>
          </Button>
        </div>
      </header>

      {/* Main Grid Canvas */}
      <GridCanvas />

      {/* Bottom Status Bar */}
      <StatusBar />

      {/* Slide-in Watchlist Panel */}
      <WatchlistPanel />

      {/* Trade Modal */}
      <TradeModal />
    </div>
  );
}
