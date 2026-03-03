import { useEffect, useRef, useState } from 'react';
import { usePortlStore } from '@/store/usePortlStore';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { ArrowLeft, Search, Plus, X, ArrowRight } from 'lucide-react';

// Popular stocks for quick selection
const POPULAR_STOCKS = [
  { symbol: 'NVDA', name: 'NVIDIA Corp.' },
  { symbol: 'AAPL', name: 'Apple Inc.' },
  { symbol: 'MSFT', name: 'Microsoft Corp.' },
  { symbol: 'GOOGL', name: 'Alphabet Inc.' },
  { symbol: 'AMZN', name: 'Amazon.com Inc.' },
  { symbol: 'META', name: 'Meta Platforms' },
  { symbol: 'TSLA', name: 'Tesla Inc.' },
  { symbol: 'AVGO', name: 'Broadcom Inc.' },
  { symbol: 'BRK.B', name: 'Berkshire Hathaway' },
  { symbol: 'WMT', name: 'Walmart Inc.' },
  { symbol: 'LLY', name: 'Eli Lilly & Co.' },
  { symbol: 'JPM', name: 'JPMorgan Chase' },
  { symbol: 'V', name: 'Visa Inc.' },
  { symbol: 'UNH', name: 'UnitedHealth Group' },
  { symbol: 'XOM', name: 'Exxon Mobil' },
  { symbol: 'MA', name: 'Mastercard Inc.' },
];

export function ScreenerPage() {
  const { setPage, setSelectedStocks, selectedStocks, gridMode } = usePortlStore();
  const containerRef = useRef<HTMLDivElement>(null);
  const [searchInput, setSearchInput] = useState('');
  const scriptRef = useRef<HTMLScriptElement | null>(null);

  const maxStocks = gridMode === '4x4' ? 16 : 4;

  useEffect(() => {
    if (!containerRef.current) return;

    // Clear previous script
    if (scriptRef.current) {
      scriptRef.current.remove();
      scriptRef.current = null;
    }
    containerRef.current.innerHTML = '';

    // Create widget container structure
    const widgetContainer = document.createElement('div');
    widgetContainer.className = 'tradingview-widget-container';
    widgetContainer.style.height = '100%';
    widgetContainer.style.width = '100%';
    
    const widgetDiv = document.createElement('div');
    widgetDiv.className = 'tradingview-widget-container__widget';
    widgetDiv.style.height = 'calc(100% - 32px)';
    widgetDiv.style.width = '100%';
    
    const copyrightDiv = document.createElement('div');
    copyrightDiv.className = 'tradingview-widget-copyright';
    copyrightDiv.innerHTML = '<a href="https://www.tradingview.com/screener/" rel="noopener nofollow" target="_blank"><span class="blue-text">Stock Screener</span></a><span class="trademark"> by TradingView</span>';
    
    widgetContainer.appendChild(widgetDiv);
    widgetContainer.appendChild(copyrightDiv);
    containerRef.current.appendChild(widgetContainer);

    // Create script with proper configuration
    const script = document.createElement('script');
    script.type = 'text/javascript';
    script.src = 'https://s3.tradingview.com/external-embedding/embed-widget-screener.js';
    script.async = true;
    
    script.innerHTML = JSON.stringify({
      width: '100%',
      height: '100%',
      defaultColumn: 'overview',
      defaultScreen: 'most_capitalized',
      market: 'us',
      showToolbar: true,
      colorTheme: 'dark',
      locale: 'en',
      isTransparent: true,
      largeChartUrl: 'https://www.tradingview.com/chart/',
    });

    scriptRef.current = script;
    widgetContainer.appendChild(script);

    return () => {
      if (containerRef.current) {
        containerRef.current.innerHTML = '';
      }
    };
  }, []);

  const handleAddStock = () => {
    const symbol = searchInput.trim().toUpperCase();
    if (!symbol) return;
    if (selectedStocks.length >= maxStocks) return;
    if (selectedStocks.includes(symbol)) {
      setSearchInput('');
      return;
    }
    
    setSelectedStocks([...selectedStocks, symbol]);
    setSearchInput('');
  };

  const handleQuickAdd = (stock: { symbol: string; name: string }) => {
    if (selectedStocks.length >= maxStocks) return;
    if (selectedStocks.includes(stock.symbol)) return;
    
    setSelectedStocks([...selectedStocks, stock.symbol]);
  };

  const handleRemoveStock = (symbol: string) => {
    setSelectedStocks(selectedStocks.filter((s) => s !== symbol));
  };

  const handleClearSelection = () => {
    setSelectedStocks([]);
  };

  const handleGoToGrid = () => {
    if (selectedStocks.length > 0) {
      setPage('grid');
    }
  };

  return (
    <div className="h-screen w-screen bg-obsidian flex flex-col overflow-hidden">
      {/* Noise Overlay */}
      <div className="noise-overlay" />

      {/* Header */}
      <header className="h-14 flex items-center justify-between px-4 border-b border-cyan/10 bg-obsidian-light">
        <div className="flex items-center gap-4">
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
          
          <div className="flex items-center gap-2">
            <div className="w-6 h-6 rounded bg-cyan/10 flex items-center justify-center">
              <Search className="w-3.5 h-3.5 text-cyan" />
            </div>
            <span className="font-semibold text-text-primary">Stock Screener</span>
          </div>
        </div>

        {/* Selection Info */}
        <div className="flex items-center gap-4">
          {selectedStocks.length > 0 && (
            <>
              <div className="flex items-center gap-2">
                <span className="text-xs text-text-secondary">
                  Selected: <span className="text-cyan font-mono">{selectedStocks.length}</span> / {maxStocks}
                </span>
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={handleClearSelection}
                  className="h-6 w-6 p-0 text-text-secondary hover:text-red-400 hover:bg-red-400/10"
                >
                  <X className="w-3.5 h-3.5" />
                </Button>
              </div>
              
              <Button
                variant="ghost"
                size="sm"
                onClick={handleGoToGrid}
                className="h-8 px-3 bg-cyan/20 text-cyan hover:bg-cyan/30 border border-cyan/30"
              >
                Go to Grid
                <ArrowRight className="w-4 h-4 ml-1.5" />
              </Button>
            </>
          )}
        </div>
      </header>

      {/* Stock Selector Bar */}
      <div className="flex items-center gap-4 px-4 py-3 border-b border-cyan/10 bg-obsidian/50">
        {/* Search Input */}
        <div className="flex items-center gap-2">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-text-secondary" />
            <Input
              placeholder="Enter ticker (e.g., AAPL)"
              value={searchInput}
              onChange={(e) => setSearchInput(e.target.value.toUpperCase())}
              onKeyDown={(e) => e.key === 'Enter' && handleAddStock()}
              className="w-48 pl-10 h-9 bg-obsidian border-cyan/20 text-text-primary placeholder:text-text-secondary/50 focus:border-cyan/40 font-mono"
            />
          </div>
          <Button
            variant="ghost"
            size="sm"
            onClick={handleAddStock}
            disabled={!searchInput.trim() || selectedStocks.length >= maxStocks}
            className="h-9 px-3 bg-cyan/10 text-cyan hover:bg-cyan/20 border border-cyan/20 disabled:opacity-50 disabled:cursor-not-allowed"
          >
            <Plus className="w-4 h-4 mr-1" />
            Add
          </Button>
        </div>

        <div className="h-6 w-px bg-cyan/10" />

        {/* Quick Select */}
        <div className="flex items-center gap-2 overflow-x-auto flex-1">
          <span className="text-xs text-text-secondary uppercase tracking-wider shrink-0">Quick:</span>
          {POPULAR_STOCKS.slice(0, 8).map((stock) => {
            const isSelected = selectedStocks.includes(stock.symbol);
            return (
              <button
                key={stock.symbol}
                onClick={() => handleQuickAdd(stock)}
                disabled={selectedStocks.length >= maxStocks || isSelected}
                className={`px-2 py-1 rounded text-xs font-mono border transition-all shrink-0 ${
                  isSelected
                    ? 'bg-cyan/30 text-cyan border-cyan/40 cursor-default'
                    : selectedStocks.length >= maxStocks
                    ? 'bg-obsidian text-text-secondary/50 border-cyan/5 cursor-not-allowed'
                    : 'bg-obsidian text-text-secondary border-cyan/10 hover:text-cyan hover:border-cyan/30'
                }`}
              >
                {stock.symbol}
              </button>
            );
          })}
        </div>
      </div>

      {/* Selected Stocks Bar */}
      {selectedStocks.length > 0 && (
        <div className="h-12 flex items-center px-4 gap-2 border-b border-cyan/10 bg-cyan/5 overflow-x-auto">
          <span className="text-xs text-text-secondary uppercase tracking-wider shrink-0">
            To Push:
          </span>
          {selectedStocks.map((symbol) => {
            const stock = POPULAR_STOCKS.find((s) => s.symbol === symbol);
            return (
              <div
                key={symbol}
                className="flex items-center gap-2 px-2 py-1 rounded bg-cyan/10 border border-cyan/20 shrink-0"
              >
                <span className="font-mono text-xs text-cyan font-semibold">{symbol}</span>
                {stock?.name && (
                  <span className="text-[10px] text-text-secondary hidden sm:inline">{stock.name}</span>
                )}
                <button
                  onClick={() => handleRemoveStock(symbol)}
                  className="text-text-secondary hover:text-red-400"
                >
                  <X className="w-3 h-3" />
                </button>
              </div>
            );
          })}
        </div>
      )}

      {/* Screener Widget */}
      <div className="flex-1 p-4">
        <div 
          ref={containerRef} 
          className="h-full w-full rounded-lg border border-cyan/10 overflow-hidden"
        />
      </div>

      {/* Instructions */}
      <div className="h-10 flex items-center px-4 border-t border-cyan/10 bg-obsidian-light">
        <p className="text-xs text-text-secondary">
          Use the screener to research stocks. Enter tickers above or click Quick Select to add stocks to your selection. 
          Click "Go to Grid" to load them into your {gridMode} view (max {maxStocks} stocks).
        </p>
      </div>
    </div>
  );
}
