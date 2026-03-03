import { usePortlStore } from '@/store/usePortlStore';
import { Button } from '@/components/ui/button';
import { LayoutGrid, Search, BarChart3, ArrowRight, Zap, Globe, TrendingUp, Activity } from 'lucide-react';

export function HomePage() {
  const { setPage } = usePortlStore();

  return (
    <div className="h-screen w-screen bg-obsidian flex flex-col overflow-hidden">
      {/* Noise Overlay */}
      <div className="noise-overlay" />

      {/* Header */}
      <header className="h-16 flex items-center justify-between px-8 border-b border-cyan/10 bg-obsidian-light/50">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 rounded-lg bg-cyan/10 border border-cyan/30 flex items-center justify-center">
            <div className="w-3.5 h-3.5 border-2 border-cyan rounded-sm transform rotate-45" />
          </div>
          <span className="font-bold text-xl tracking-tight text-text-primary">PORTL</span>
        </div>
        <div className="flex items-center gap-2 text-xs text-text-secondary">
          <span className="w-2 h-2 rounded-full bg-cyan animate-pulse" />
          Live Market Data
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1 flex items-center justify-center p-8">
        <div className="max-w-5xl w-full grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Left: Hero Text */}
          <div className="space-y-8">
            <div className="space-y-4">
              <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-cyan/10 border border-cyan/20">
                <Zap className="w-3.5 h-3.5 text-cyan" />
                <span className="text-xs text-cyan font-medium">The Ultimate Trading Command Center</span>
              </div>
              
              <h1 className="text-5xl lg:text-6xl font-bold text-text-primary leading-tight">
                One Screen.<br />
                <span className="text-cyan">Every Move.</span>
              </h1>
              
              <p className="text-lg text-text-secondary max-w-md">
                Eliminate workspace fatigue with a permanent, perfectly scaled trading environment. 
                Monitor entire sectors or focus on key assets — all from a single screen.
              </p>
            </div>

            {/* CTA Buttons */}
            <div className="flex flex-wrap gap-4">
              <Button
                onClick={() => setPage('screener')}
                className="h-12 px-6 bg-cyan/20 text-cyan hover:bg-cyan/30 border border-cyan/30 text-base"
              >
                <Search className="w-5 h-5 mr-2" />
                Find Stocks
                <ArrowRight className="w-4 h-4 ml-2" />
              </Button>
              
              <Button
                onClick={() => setPage('grid')}
                variant="outline"
                className="h-12 px-6 border-cyan/20 text-text-primary hover:bg-cyan/10 hover:border-cyan/40 text-base"
              >
                <LayoutGrid className="w-5 h-5 mr-2" />
                Open Grid
              </Button>
              
              <Button
                onClick={() => setPage('preview')}
                variant="ghost"
                className="h-12 px-6 text-text-secondary hover:text-cyan hover:bg-cyan/5 text-base"
              >
                <Activity className="w-5 h-5 mr-2" />
                Preview
              </Button>
            </div>

            {/* Stats */}
            <div className="flex items-center gap-8 pt-4">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-lg bg-cyan/5 border border-cyan/10 flex items-center justify-center">
                  <BarChart3 className="w-5 h-5 text-cyan" />
                </div>
                <div>
                  <div className="text-2xl font-bold text-text-primary">4-16</div>
                  <div className="text-xs text-text-secondary">Live Charts</div>
                </div>
              </div>
              
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-lg bg-cyan/5 border border-cyan/10 flex items-center justify-center">
                  <Globe className="w-5 h-5 text-cyan" />
                </div>
                <div>
                  <div className="text-2xl font-bold text-text-primary">8,490+</div>
                  <div className="text-xs text-text-secondary">Stocks</div>
                </div>
              </div>
              
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-lg bg-cyan/5 border border-cyan/10 flex items-center justify-center">
                  <TrendingUp className="w-5 h-5 text-cyan" />
                </div>
                <div>
                  <div className="text-2xl font-bold text-text-primary">Real-time</div>
                  <div className="text-xs text-text-secondary">Data</div>
                </div>
              </div>
            </div>
          </div>

          {/* Right: Preview Cards */}
          <div className="relative">
            {/* Background Glow */}
            <div className="absolute inset-0 bg-cyan/5 blur-3xl rounded-full" />
            
            <div className="relative space-y-4">
              {/* Grid Preview Card */}
              <div 
                onClick={() => setPage('grid')}
                className="group p-6 rounded-xl bg-obsidian-light border border-cyan/10 hover:border-cyan/30 cursor-pointer transition-all hover:shadow-glow"
              >
                <div className="flex items-start justify-between">
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 rounded-lg bg-cyan/10 flex items-center justify-center group-hover:bg-cyan/20 transition-colors">
                      <LayoutGrid className="w-6 h-6 text-cyan" />
                    </div>
                    <div>
                      <h3 className="text-lg font-semibold text-text-primary group-hover:text-cyan transition-colors">
                        Trading Grid
                      </h3>
                      <p className="text-sm text-text-secondary">
                        2×2 or 4×4 live chart grid with universal sync
                      </p>
                    </div>
                  </div>
                  <ArrowRight className="w-5 h-5 text-text-secondary group-hover:text-cyan group-hover:translate-x-1 transition-all" />
                </div>
                
                {/* Mini Grid Preview */}
                <div className="mt-4 grid grid-cols-2 gap-1.5 opacity-50 group-hover:opacity-70 transition-opacity">
                  {Array.from({ length: 4 }).map((_, i) => (
                    <div key={i} className="h-8 rounded bg-cyan/10 border border-cyan/20" />
                  ))}
                </div>
              </div>

              {/* Screener Preview Card */}
              <div 
                onClick={() => setPage('screener')}
                className="group p-6 rounded-xl bg-obsidian-light border border-cyan/10 hover:border-cyan/30 cursor-pointer transition-all hover:shadow-glow"
              >
                <div className="flex items-start justify-between">
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 rounded-lg bg-cyan/10 flex items-center justify-center group-hover:bg-cyan/20 transition-colors">
                      <Search className="w-6 h-6 text-cyan" />
                    </div>
                    <div>
                      <h3 className="text-lg font-semibold text-text-primary group-hover:text-cyan transition-colors">
                        Stock Screener
                      </h3>
                      <p className="text-sm text-text-secondary">
                        Filter and find stocks with powerful screening tools
                      </p>
                    </div>
                  </div>
                  <ArrowRight className="w-5 h-5 text-text-secondary group-hover:text-cyan group-hover:translate-x-1 transition-all" />
                </div>
                
                {/* Mini Screener Preview */}
                <div className="mt-4 space-y-1.5 opacity-50 group-hover:opacity-70 transition-opacity">
                  <div className="h-4 rounded bg-cyan/10 border border-cyan/20 w-full" />
                  <div className="h-4 rounded bg-cyan/10 border border-cyan/20 w-3/4" />
                  <div className="h-4 rounded bg-cyan/10 border border-cyan/20 w-5/6" />
                </div>
              </div>

              {/* Preview Mode Card */}
              <div 
                onClick={() => setPage('preview')}
                className="group p-6 rounded-xl bg-obsidian-light border border-cyan/10 hover:border-cyan/30 cursor-pointer transition-all hover:shadow-glow"
              >
                <div className="flex items-start justify-between">
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 rounded-lg bg-cyan/10 flex items-center justify-center group-hover:bg-cyan/20 transition-colors">
                      <Activity className="w-6 h-6 text-cyan" />
                    </div>
                    <div>
                      <h3 className="text-lg font-semibold text-text-primary group-hover:text-cyan transition-colors">
                        Preview Mode
                      </h3>
                      <p className="text-sm text-text-secondary">
                        See all components in one dashboard view
                      </p>
                    </div>
                  </div>
                  <ArrowRight className="w-5 h-5 text-text-secondary group-hover:text-cyan group-hover:translate-x-1 transition-all" />
                </div>
                
                {/* Mini Preview */}
                <div className="mt-4 grid grid-cols-3 gap-1.5 opacity-50 group-hover:opacity-70 transition-opacity">
                  <div className="h-8 rounded bg-cyan/10 border border-cyan/20" />
                  <div className="h-8 rounded bg-cyan/10 border border-cyan/20" />
                  <div className="h-8 rounded bg-cyan/10 border border-cyan/20" />
                  <div className="h-8 rounded bg-cyan/10 border border-cyan/20 col-span-2" />
                  <div className="h-8 rounded bg-cyan/10 border border-cyan/20" />
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="h-10 flex items-center justify-center border-t border-cyan/10 bg-obsidian-light/30">
        <p className="text-xs text-text-secondary/60">
          Powered by TradingView • Built for traders
        </p>
      </footer>
    </div>
  );
}
