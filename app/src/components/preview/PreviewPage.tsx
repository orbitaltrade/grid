import { useState } from 'react';
import { usePortlStore } from '@/store/usePortlStore';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { 
  LayoutGrid, 
  Search, 
  List, 
  ArrowRight, 
  TrendingUp, 
  TrendingDown,
  Zap,
  BarChart3,
  Activity,
  Globe,
  Clock,
  ChevronRight,
  X,
  Plus,
  ArrowLeft
} from 'lucide-react';
import { WATCHLIST_ITEMS } from '@/types';

// Live stock data for preview
const LIVE_STOCKS = [
  { symbol: 'NVDA', name: 'NVIDIA Corp.', price: 875.30, change: 2.16 },
  { symbol: 'AAPL', name: 'Apple Inc.', price: 178.35, change: -1.22 },
  { symbol: 'MSFT', name: 'Microsoft Corp.', price: 412.20, change: 1.43 },
  { symbol: 'GOOGL', name: 'Alphabet Inc.', price: 141.80, change: 1.39 },
  { symbol: 'AMZN', name: 'Amazon.com', price: 178.90, change: 0.85 },
  { symbol: 'TSLA', name: 'Tesla Inc.', price: 175.40, change: -1.79 },
  { symbol: 'META', name: 'Meta Platforms', price: 505.20, change: 1.57 },
  { symbol: 'NFLX', name: 'Netflix Inc.', price: 625.40, change: 1.44 },
  { symbol: 'AMD', name: 'AMD Inc.', price: 198.40, change: 3.21 },
  { symbol: 'AVGO', name: 'Broadcom Inc.', price: 1420.50, change: 2.85 },
  { symbol: 'CRM', name: 'Salesforce Inc.', price: 285.60, change: -0.45 },
  { symbol: 'ADBE', name: 'Adobe Inc.', price: 545.30, change: 0.92 },
  { symbol: 'PYPL', name: 'PayPal Holdings', price: 68.40, change: -2.15 },
  { symbol: 'UBER', name: 'Uber Technologies', price: 78.90, change: 1.25 },
  { symbol: 'COIN', name: 'Coinbase Global', price: 245.60, change: 5.80 },
  { symbol: 'PLTR', name: 'Palantir Tech', price: 22.85, change: 5.32 },
];

// Screener data - trending stocks
const SCREENER_STOCKS = [
  { symbol: 'NVDA', name: 'NVIDIA Corp.', price: 875.30, change: 2.16, volume: '45.2M', marketCap: '2.15T' },
  { symbol: 'SMCI', name: 'Super Micro Computer', price: 985.60, change: 8.45, volume: '28.9M', marketCap: '54.2B' },
  { symbol: 'PLTR', name: 'Palantir Technologies', price: 22.85, change: 5.32, volume: '67.8M', marketCap: '48.5B' },
  { symbol: 'AMD', name: 'Advanced Micro Devices', price: 198.40, change: 3.21, volume: '34.5M', marketCap: '320.5B' },
  { symbol: 'COIN', name: 'Coinbase Global Inc.', price: 245.60, change: 5.80, volume: '12.3M', marketCap: '58.2B' },
  { symbol: 'MSTR', name: 'MicroStrategy Inc.', price: 892.40, change: 7.25, volume: '3.2M', marketCap: '18.5B' },
];

export function PreviewPage() {
  const { setPage, gridMode, setGridMode, swapTicker, focusedChartId, charts, pushStocksToGrid } = usePortlStore();
  const [selectedView, setSelectedView] = useState<'all' | 'grid' | 'screener' | 'watchlist'>('all');
  const [watchlistSearch, setWatchlistSearch] = useState('');
  const [screenerSearch, setScreenerSearch] = useState('');
  const [previewSelected, setPreviewSelected] = useState<string[]>([]);

  const maxStocks = gridMode === '2x2' ? 4 : 16;

  const handleAddToPreview = (symbol: string) => {
    if (previewSelected.length >= maxStocks) return;
    if (previewSelected.includes(symbol)) return;
    setPreviewSelected([...previewSelected, symbol]);
  };

  const handleRemoveFromPreview = (symbol: string) => {
    setPreviewSelected(previewSelected.filter(s => s !== symbol));
  };

  const handlePushToGrid = () => {
    if (previewSelected.length > 0) {
      pushStocksToGrid(previewSelected);
      setPreviewSelected([]);
      setPage('grid');
    }
  };

  const handleScreenerToGrid = (symbol: string) => {
    pushStocksToGrid([symbol]);
    setPage('grid');
  };

  const filteredWatchlist = WATCHLIST_ITEMS.filter(item => 
    item.symbol.toLowerCase().includes(watchlistSearch.toLowerCase()) ||
    item.name.toLowerCase().includes(watchlistSearch.toLowerCase())
  );

  const filteredScreener = SCREENER_STOCKS.filter(stock =>
    stock.symbol.toLowerCase().includes(screenerSearch.toLowerCase()) ||
    stock.name.toLowerCase().includes(screenerSearch.toLowerCase())
  );

  const displayedStocks = gridMode === '2x2' ? LIVE_STOCKS.slice(0, 4) : LIVE_STOCKS;

  return (
    <div className="h-screen w-screen bg-obsidian flex flex-col overflow-hidden">
      {/* Noise Overlay */}
      <div className="noise-overlay" />

      {/* Header */}
      <header className="h-14 flex items-center justify-between px-4 border-b border-cyan/10 bg-obsidian-light shrink-0">
        <div className="flex items-center gap-3">
          <Button
            variant="ghost"
            size="sm"
            onClick={() => setPage('home')}
            className="h-8 px-2 text-text-secondary hover:text-text-primary hover:bg-cyan/10"
          >
            <ArrowLeft className="w-4 h-4 mr-1" />
          </Button>
          <div className="w-7 h-7 rounded-lg bg-cyan/10 border border-cyan/30 flex items-center justify-center">
            <div className="w-3 h-3 border-2 border-cyan rounded-sm transform rotate-45" />
          </div>
          <span className="font-bold text-lg tracking-tight text-text-primary">PORTL</span>
          <span className="text-xs text-text-secondary px-2 py-0.5 rounded bg-cyan/5 border border-cyan/10">Preview</span>
        </div>

        <div className="flex items-center gap-1">
          {['all', 'grid', 'screener', 'watchlist'].map((view) => (
            <Button
              key={view}
              variant="ghost"
              size="sm"
              onClick={() => setSelectedView(view as any)}
              className={`h-8 px-3 text-xs capitalize ${selectedView === view ? 'bg-cyan/20 text-cyan' : 'text-text-secondary hover:text-text-primary'}`}
            >
              {view === 'all' && <Activity className="w-3.5 h-3.5 mr-1.5" />}
              {view === 'grid' && <LayoutGrid className="w-3.5 h-3.5 mr-1.5" />}
              {view === 'screener' && <Search className="w-3.5 h-3.5 mr-1.5" />}
              {view === 'watchlist' && <List className="w-3.5 h-3.5 mr-1.5" />}
              {view}
            </Button>
          ))}
        </div>

        <div className="flex items-center gap-2">
          {previewSelected.length > 0 && (
            <Button
              variant="ghost"
              size="sm"
              onClick={handlePushToGrid}
              className="h-8 px-3 bg-cyan/20 text-cyan hover:bg-cyan/30 border border-cyan/30"
            >
              Push {previewSelected.length} to Grid
              <ArrowRight className="w-4 h-4 ml-1.5" />
            </Button>
          )}
          <Button
            variant="ghost"
            size="sm"
            onClick={() => setPage('grid')}
            className="h-8 px-3 text-cyan hover:bg-cyan/10"
          >
            Full Grid
            <ChevronRight className="w-4 h-4 ml-1" />
          </Button>
        </div>
      </header>

      {/* Selected Stocks Bar */}
      {previewSelected.length > 0 && (
        <div className="h-10 flex items-center px-4 gap-2 border-b border-cyan/10 bg-cyan/5 overflow-x-auto shrink-0">
          <span className="text-xs text-text-secondary uppercase tracking-wider shrink-0">Selected:</span>
          {previewSelected.map((symbol) => (
            <div key={symbol} className="flex items-center gap-1.5 px-2 py-1 rounded bg-cyan/10 border border-cyan/20 shrink-0">
              <span className="font-mono text-xs text-cyan font-semibold">{symbol}</span>
              <button onClick={() => handleRemoveFromPreview(symbol)} className="text-text-secondary hover:text-red-400">
                <X className="w-3 h-3" />
              </button>
            </div>
          ))}
        </div>
      )}

      {/* Main Content */}
      <main className="flex-1 p-4 overflow-hidden">
        <div className={`grid gap-4 h-full ${
          selectedView === 'all' ? 'grid-cols-12' :
          selectedView === 'grid' ? 'grid-cols-1' :
          selectedView === 'screener' ? 'grid-cols-1' :
          'grid-cols-12'
        }`}>
          
          {/* Grid Preview */}
          {(selectedView === 'all' || selectedView === 'grid') && (
            <div className={`${selectedView === 'all' ? 'col-span-7 row-span-2' : 'col-span-1 h-full'} bg-obsidian-light rounded-xl border border-cyan/10 overflow-hidden flex flex-col`}>
              <div className="h-10 flex items-center justify-between px-3 border-b border-cyan/10 shrink-0">
                <div className="flex items-center gap-2">
                  <LayoutGrid className="w-4 h-4 text-cyan" />
                  <span className="text-sm font-medium text-text-primary">Live Grid</span>
                  <span className="text-xs text-text-secondary">({gridMode})</span>
                </div>
                <div className="flex items-center gap-1">
                  <button onClick={() => setGridMode('2x2')} className={`px-2 py-1 rounded text-xs ${gridMode === '2x2' ? 'bg-cyan/20 text-cyan' : 'text-text-secondary hover:text-text-primary'}`}>2×2</button>
                  <button onClick={() => setGridMode('4x4')} className={`px-2 py-1 rounded text-xs ${gridMode === '4x4' ? 'bg-cyan/20 text-cyan' : 'text-text-secondary hover:text-text-primary'}`}>4×4</button>
                  <div className="h-4 w-px bg-cyan/10 mx-1" />
                  <Button variant="ghost" size="sm" onClick={() => setPage('grid')} className="h-6 px-2 text-xs text-cyan hover:bg-cyan/10">
                    Expand <ChevronRight className="w-3 h-3 ml-1" />
                  </Button>
                </div>
              </div>
              
              <div className={`flex-1 p-2 grid gap-1.5 overflow-auto ${gridMode === '4x4' ? 'grid-cols-4' : 'grid-cols-2'}`}>
                {displayedStocks.map((stock) => {
                  const isSelected = previewSelected.includes(stock.symbol);
                  const isPositive = stock.change >= 0;
                  return (
                    <div 
                      key={stock.symbol}
                      onClick={() => handleAddToPreview(stock.symbol)}
                      className={`p-2 rounded-lg border cursor-pointer transition-all ${
                        isSelected 
                          ? 'bg-cyan/20 border-cyan/40' 
                          : 'bg-obsidian border-cyan/5 hover:border-cyan/30 hover:bg-cyan/5'
                      }`}
                    >
                      <div className="flex items-center justify-between mb-1">
                        <span className="font-mono text-xs font-semibold text-cyan">{stock.symbol}</span>
                        <span className={`text-[10px] flex items-center gap-0.5 ${isPositive ? 'text-cyan' : 'text-red-400'}`}>
                          {isPositive ? <TrendingUp className="w-3 h-3" /> : <TrendingDown className="w-3 h-3" />}
                          {isPositive ? '+' : ''}{stock.change.toFixed(2)}%
                        </span>
                      </div>
                      <div className="font-mono text-sm text-text-primary">${stock.price.toFixed(2)}</div>
                      <div className="h-4 flex items-end gap-px mt-1">
                        {Array.from({ length: 10 }).map((_, j) => (
                          <div 
                            key={j} 
                            className={`flex-1 rounded-sm ${isPositive ? 'bg-cyan/40' : 'bg-red-400/40'}`}
                            style={{ height: `${15 + Math.random() * 70}%` }}
                          />
                        ))}
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          )}

          {/* Screener Preview */}
          {(selectedView === 'all' || selectedView === 'screener') && (
            <div className={`${selectedView === 'all' ? 'col-span-5' : 'col-span-1 h-full'} bg-obsidian-light rounded-xl border border-cyan/10 overflow-hidden flex flex-col`}>
              <div className="h-10 flex items-center justify-between px-3 border-b border-cyan/10 shrink-0">
                <div className="flex items-center gap-2">
                  <Search className="w-4 h-4 text-cyan" />
                  <span className="text-sm font-medium text-text-primary">Screener</span>
                </div>
                <Button variant="ghost" size="sm" onClick={() => setPage('screener')} className="h-6 px-2 text-xs text-cyan hover:bg-cyan/10">
                  Open <ChevronRight className="w-3 h-3 ml-1" />
                </Button>
              </div>
              
              <div className="p-2 border-b border-cyan/10">
                <div className="relative">
                  <Search className="absolute left-2.5 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-text-secondary" />
                  <Input
                    placeholder="Search stocks..."
                    value={screenerSearch}
                    onChange={(e) => setScreenerSearch(e.target.value)}
                    className="h-8 pl-9 text-xs bg-obsidian border-cyan/20"
                  />
                </div>
              </div>
              
              <div className="flex-1 overflow-auto p-2 space-y-1">
                {filteredScreener.map((stock) => {
                  const isPositive = stock.change >= 0;
                  return (
                    <div key={stock.symbol} className="p-2 rounded-lg bg-obsidian border border-cyan/5 hover:border-cyan/20 transition-all group">
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-2">
                          <div className="w-7 h-7 rounded bg-cyan/10 flex items-center justify-center">
                            <span className="text-[10px] font-mono text-cyan">{stock.symbol.slice(0, 2)}</span>
                          </div>
                          <div>
                            <div className="font-mono text-xs font-semibold text-text-primary">{stock.symbol}</div>
                            <div className="text-[10px] text-text-secondary truncate max-w-[100px]">{stock.name}</div>
                          </div>
                        </div>
                        <div className="flex items-center gap-3">
                          <div className="text-right">
                            <div className="font-mono text-xs text-text-primary">${stock.price.toFixed(2)}</div>
                            <div className={`text-[10px] ${isPositive ? 'text-cyan' : 'text-red-400'}`}>
                              {isPositive ? '+' : ''}{stock.change.toFixed(2)}%
                            </div>
                          </div>
                          <Button
                            variant="ghost"
                            size="sm"
                            onClick={() => handleScreenerToGrid(stock.symbol)}
                            className="h-6 w-6 p-0 opacity-0 group-hover:opacity-100 bg-cyan/10 text-cyan hover:bg-cyan/20"
                          >
                            <Plus className="w-3.5 h-3.5" />
                          </Button>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          )}

          {/* Watchlist Preview */}
          {(selectedView === 'all' || selectedView === 'watchlist') && (
            <div className={`${selectedView === 'all' ? 'col-span-5' : 'col-span-1 h-full'} bg-obsidian-light rounded-xl border border-cyan/10 overflow-hidden flex flex-col`}>
              <div className="h-10 flex items-center justify-between px-3 border-b border-cyan/10 shrink-0">
                <div className="flex items-center gap-2">
                  <List className="w-4 h-4 text-cyan" />
                  <span className="text-sm font-medium text-text-primary">Watchlist</span>
                </div>
                <Button variant="ghost" size="sm" onClick={() => setPage('grid')} className="h-6 px-2 text-xs text-cyan hover:bg-cyan/10">
                  Grid <ChevronRight className="w-3 h-3 ml-1" />
                </Button>
              </div>
              
              <div className="p-2 border-b border-cyan/10">
                <div className="relative">
                  <Search className="absolute left-2.5 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-text-secondary" />
                  <Input
                    placeholder="Search watchlist..."
                    value={watchlistSearch}
                    onChange={(e) => setWatchlistSearch(e.target.value)}
                    className="h-8 pl-9 text-xs bg-obsidian border-cyan/20"
                  />
                </div>
              </div>
              
              <div className="flex-1 overflow-auto p-2 space-y-1">
                {filteredWatchlist.map((item) => {
                  const isPositive = item.change >= 0;
                  return (
                    <div key={item.symbol} className="p-2 rounded-lg bg-obsidian border border-cyan/5 hover:border-cyan/20 transition-all group">
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-2">
                          <div className="w-7 h-7 rounded bg-cyan/10 flex items-center justify-center">
                            <span className="text-[10px] font-mono text-cyan">{item.symbol.slice(0, 2)}</span>
                          </div>
                          <div>
                            <div className="font-mono text-xs font-semibold text-text-primary">{item.symbol}</div>
                            <div className="text-[10px] text-text-secondary">{item.name}</div>
                          </div>
                        </div>
                        <div className="flex items-center gap-3">
                          <div className="text-right">
                            <div className="font-mono text-xs text-text-primary">${item.price.toFixed(2)}</div>
                            <div className={`text-[10px] flex items-center justify-end gap-0.5 ${isPositive ? 'text-cyan' : 'text-red-400'}`}>
                              {isPositive ? <TrendingUp className="w-3 h-3" /> : <TrendingDown className="w-3 h-3" />}
                              {isPositive ? '+' : ''}{item.changePercent.toFixed(2)}%
                            </div>
                          </div>
                          <Button
                            variant="ghost"
                            size="sm"
                            onClick={() => {
                              const targetId = focusedChartId || charts[0]?.id;
                              if (targetId) swapTicker(targetId, item.symbol);
                            }}
                            className="h-6 w-6 p-0 opacity-0 group-hover:opacity-100 bg-cyan/10 text-cyan hover:bg-cyan/20"
                          >
                            <Plus className="w-3.5 h-3.5" />
                          </Button>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          )}

          {/* Stats Panel */}
          {selectedView === 'all' && (
            <div className="col-span-2 bg-obsidian-light rounded-xl border border-cyan/10 overflow-hidden flex flex-col">
              <div className="h-10 flex items-center px-3 border-b border-cyan/10 shrink-0">
                <Zap className="w-4 h-4 text-cyan mr-2" />
                <span className="text-sm font-medium text-text-primary">Stats</span>
              </div>
              
              <div className="flex-1 p-3 space-y-3 overflow-auto">
                <div className="p-3 rounded-lg bg-obsidian border border-cyan/5">
                  <div className="flex items-center gap-2 mb-1">
                    <BarChart3 className="w-4 h-4 text-cyan" />
                    <span className="text-xs text-text-secondary">Charts</span>
                  </div>
                  <div className="text-xl font-bold text-text-primary">{gridMode === '2x2' ? '4' : '16'}</div>
                  <div className="text-[10px] text-text-secondary">{gridMode} layout</div>
                </div>
                
                <div className="p-3 rounded-lg bg-obsidian border border-cyan/5">
                  <div className="flex items-center gap-2 mb-1">
                    <Globe className="w-4 h-4 text-cyan" />
                    <span className="text-xs text-text-secondary">Stocks</span>
                  </div>
                  <div className="text-xl font-bold text-text-primary">8,490+</div>
                  <div className="text-[10px] text-text-secondary">US markets</div>
                </div>
                
                <div className="p-3 rounded-lg bg-obsidian border border-cyan/5">
                  <div className="flex items-center gap-2 mb-1">
                    <Clock className="w-4 h-4 text-cyan" />
                    <span className="text-xs text-text-secondary">Data</span>
                  </div>
                  <div className="text-lg font-bold text-text-primary">Live</div>
                  <div className="text-[10px] text-text-secondary">Real-time</div>
                </div>
                
                <div className="p-3 rounded-lg bg-obsidian border border-cyan/5">
                  <div className="flex items-center gap-2 mb-1">
                    <Activity className="w-4 h-4 text-cyan" />
                    <span className="text-xs text-text-secondary">Latency</span>
                  </div>
                  <div className="text-xl font-bold text-cyan">24ms</div>
                  <div className="text-[10px] text-text-secondary">Connected</div>
                </div>
              </div>
            </div>
          )}
        </div>
      </main>

      {/* Footer */}
      <footer className="h-9 flex items-center justify-between px-4 border-t border-cyan/10 bg-obsidian-light/50 shrink-0">
        <div className="flex items-center gap-4 text-xs text-text-secondary">
          <span className="flex items-center gap-1.5">
            <span className="w-1.5 h-1.5 rounded-full bg-cyan animate-pulse" />
            Connected
          </span>
          <span>24ms</span>
        </div>
        <div className="text-xs text-text-secondary/60">
          Click stocks to select • Push to Grid to trade
        </div>
      </footer>
    </div>
  );
}
