import { useState } from 'react';
import { usePortlStore } from '@/store/usePortlStore';
import { WATCHLIST_ITEMS } from '@/types';
import { Search, Plus, TrendingUp, TrendingDown, X } from 'lucide-react';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';

export function WatchlistPanel() {
  const { watchlistOpen, toggleWatchlist, swapTicker, focusedChartId, charts } = usePortlStore();
  const [searchQuery, setSearchQuery] = useState('');

  if (!watchlistOpen) return null;

  const filteredItems = WATCHLIST_ITEMS.filter(
    (item) =>
      item.symbol.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.name.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const handlePushToGrid = (symbol: string) => {
    const targetChartId = focusedChartId || charts[0]?.id;
    if (targetChartId) {
      swapTicker(targetChartId, symbol);
    }
  };

  return (
    <>
      {/* Backdrop */}
      <div
        className="fixed inset-0 bg-black/40 z-40 fade-in"
        onClick={toggleWatchlist}
        style={{ backdropFilter: 'blur(2px)' }}
      />

      {/* Panel */}
      <div className="fixed right-0 top-14 bottom-7 w-[420px] bg-obsidian-light border-l border-cyan/20 z-50 slide-in-right shadow-glow-lg flex flex-col">
        {/* Header */}
        <div className="h-12 flex items-center justify-between px-4 border-b border-cyan/10">
          <div className="flex items-center gap-2">
            <h2 className="text-sm font-semibold text-text-primary uppercase tracking-wider">
              Watchlist
            </h2>
            <span className="text-[10px] text-text-secondary bg-obsidian px-1.5 py-0.5 rounded">
              W
            </span>
          </div>
          <Button
            variant="ghost"
            size="sm"
            onClick={toggleWatchlist}
            className="h-7 w-7 p-0 text-text-secondary hover:text-text-primary hover:bg-cyan/10"
          >
            <X className="w-4 h-4" />
          </Button>
        </div>

        {/* Content */}
        <div className="flex-1 overflow-y-auto p-4 space-y-4">
          {/* Search */}
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-text-secondary" />
            <Input
              placeholder="Find ticker..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-10 bg-obsidian border-cyan/20 text-text-primary placeholder:text-text-secondary/50 focus:border-cyan/40"
            />
          </div>

          {/* Quick Pick Section */}
          <div>
            <h3 className="text-xs font-medium text-text-secondary uppercase tracking-wider mb-3">
              Quick Pick
            </h3>
            
            {filteredItems.length === 0 ? (
              <div className="text-center py-8 text-text-secondary text-sm">
                No tickers found
              </div>
            ) : (
              <div className="space-y-1">
                {filteredItems.map((item) => {
                  const isPositive = item.change >= 0;
                  
                  return (
                    <div
                      key={item.symbol}
                      className="flex items-center justify-between p-3 rounded-lg bg-obsidian border border-cyan/5 hover:border-cyan/20 hover:bg-cyan/5 transition-all group"
                    >
                      <div className="flex items-center gap-3">
                        <div className="w-8 h-8 rounded bg-cyan/10 flex items-center justify-center">
                          <span className="font-mono font-semibold text-xs text-cyan">
                            {item.symbol.slice(0, 2)}
                          </span>
                        </div>
                        <div>
                          <div className="font-mono font-semibold text-sm text-text-primary">
                            {item.symbol}
                          </div>
                          <div className="text-xs text-text-secondary">{item.name}</div>
                        </div>
                      </div>

                      <div className="flex items-center gap-4">
                        <div className="text-right">
                          <div className="font-mono text-sm text-text-primary">
                            ${item.price.toFixed(2)}
                          </div>
                          <div className={`flex items-center justify-end gap-1 text-xs ${
                            isPositive ? 'text-cyan' : 'text-red-400'
                          }`}>
                            {isPositive ? (
                              <TrendingUp className="w-3 h-3" />
                            ) : (
                              <TrendingDown className="w-3 h-3" />
                            )}
                            {isPositive ? '+' : ''}{item.changePercent.toFixed(2)}%
                          </div>
                        </div>

                        <Button
                          variant="ghost"
                          size="sm"
                          onClick={() => handlePushToGrid(item.symbol)}
                          className="h-7 w-7 p-0 opacity-0 group-hover:opacity-100 bg-cyan/10 text-cyan hover:bg-cyan/20 transition-opacity"
                          title="Push to grid"
                        >
                          <Plus className="w-4 h-4" />
                        </Button>
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </div>

          {/* Info */}
          <div className="p-3 rounded-lg bg-cyan/5 border border-cyan/10">
            <p className="text-xs text-text-secondary">
              Click the + button to swap the ticker into the focused grid cell. 
              {focusedChartId 
                ? ` Currently focused: ${charts.find(c => c.id === focusedChartId)?.ticker}`
                : ' Click a chart cell to focus it first.'}
            </p>
          </div>
        </div>
      </div>
    </>
  );
}
