import { useRef, useEffect, useState } from 'react';
import { usePortlStore } from '@/store/usePortlStore';
import type { ChartConfig, Timeframe, ChartType } from '@/types';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { ExternalLink, CandlestickChart, LineChart, Activity, BarChart3 } from 'lucide-react';
import { TIMEFRAME_OPTIONS, CHART_TYPE_OPTIONS } from '@/types';

interface ChartCellProps {
  config: ChartConfig;
  index: number;
}

// TradingView chart URL builder
const buildTradingViewChartUrl = (ticker: string, timeframe: Timeframe, chartType: ChartType) => {
  const intervalMap: Record<Timeframe, string> = {
    '1m': '1',
    '5m': '5',
    '15m': '15',
    '1h': '60',
    '4h': '240',
    '1D': 'D',
    '1W': 'W',
    '1M': 'M',
  };

  const styleMap: Record<ChartType, string> = {
    'candles': '1',
    'line': '2',
    'area': '3',
    'bars': '0',
  };

  return `https://www.tradingview.com/chart/?symbol=${ticker}&interval=${intervalMap[timeframe]}&style=${styleMap[chartType]}`;
};

// TradingView symbol homepage URL
const buildTradingViewSymbolUrl = (ticker: string) => {
  return `https://www.tradingview.com/symbols/${ticker}/`;
};

export function ChartCell({ config, index }: ChartCellProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const { updateChart, setFocusedChart, focusedChartId } = usePortlStore();
  const [isLoaded, setIsLoaded] = useState(false);
  
  const isFocused = focusedChartId === config.id;

  // Load TradingView Advanced Chart widget
  useEffect(() => {
    if (!containerRef.current) return;

    // Clear container
    containerRef.current.innerHTML = '';
    setIsLoaded(false);

    // Create widget container structure as per official docs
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
    copyrightDiv.innerHTML = `<a href="https://www.tradingview.com/symbols/${config.ticker}/" rel="noopener nofollow" target="_blank"><span class="blue-text">${config.ticker} chart</span></a><span class="trademark"> by TradingView</span>`;
    
    widgetContainer.appendChild(widgetDiv);
    widgetContainer.appendChild(copyrightDiv);
    containerRef.current.appendChild(widgetContainer);

    // Create script with proper configuration
    const script = document.createElement('script');
    script.type = 'text/javascript';
    script.src = 'https://s3.tradingview.com/external-embedding/embed-widget-advanced-chart.js';
    script.async = true;
    
    const intervalMap: Record<Timeframe, string> = {
      '1m': '1',
      '5m': '5',
      '15m': '15',
      '1h': '60',
      '4h': '240',
      '1D': 'D',
      '1W': 'W',
      '1M': 'M',
    };

    const styleMap: Record<ChartType, string> = {
      'candles': '1',
      'line': '2',
      'area': '3',
      'bars': '0',
    };

    script.innerHTML = JSON.stringify({
      autosize: true,
      symbol: config.ticker,
      interval: intervalMap[config.timeframe],
      timezone: 'exchange',
      theme: 'dark',
      style: styleMap[config.chartType],
      locale: 'en',
      enable_publishing: false,
      backgroundColor: '#0E1116',
      gridColor: '#1a1f2a',
      hide_top_toolbar: true,
      hide_legend: true,
      save_image: false,
      calendar: false,
      hide_volume: true,
      hide_side_toolbar: true,
      allow_symbol_change: false,
      details: false,
      hotlist: false,
      withdateranges: false,
      watchlist: [],
      compareSymbols: [],
      studies: [],
    });

    script.onload = () => {
      setIsLoaded(true);
    };

    widgetContainer.appendChild(script);

    return () => {
      if (containerRef.current) {
        containerRef.current.innerHTML = '';
      }
    };
  }, [config.ticker, config.timeframe, config.chartType, config.id]);

  const getChartTypeIcon = (type: ChartType) => {
    switch (type) {
      case 'candles':
        return <CandlestickChart className="w-3 h-3" />;
      case 'line':
        return <LineChart className="w-3 h-3" />;
      case 'area':
        return <Activity className="w-3 h-3" />;
      case 'bars':
        return <BarChart3 className="w-3 h-3" />;
    }
  };

  const handleOpenTradingView = () => {
    const url = buildTradingViewChartUrl(config.ticker, config.timeframe, config.chartType);
    window.open(url, '_blank');
  };

  return (
    <div
      className={`relative flex flex-col bg-obsidian-light rounded-lg overflow-hidden transition-all duration-200 ${
        isFocused ? 'cell-focus z-10' : 'border border-cyan/10 hover:border-cyan/25'
      }`}
      style={{
        animationDelay: `${index * 50}ms`,
      }}
      onClick={() => setFocusedChart(config.id)}
    >
      {/* Toolbar */}
      <div className="h-7 flex items-center justify-between px-2 bg-obsidian/50 border-b border-cyan/5">
        {/* Left: Ticker (clickable to TradingView) + Timeframe */}
        <div className="flex items-center gap-1.5">
          <a
            href={buildTradingViewSymbolUrl(config.ticker)}
            target="_blank"
            rel="noopener noreferrer"
            onClick={(e) => e.stopPropagation()}
            className="font-mono font-semibold text-xs text-cyan hover:text-cyan-light hover:underline"
            title={`Open ${config.ticker} on TradingView`}
          >
            {config.ticker}
          </a>
          
          <Select
            value={config.timeframe}
            onValueChange={(value) => updateChart(config.id, { timeframe: value as Timeframe })}
          >
            <SelectTrigger className="w-14 h-5 bg-transparent border-0 text-text-secondary text-[10px] hover:text-text-primary p-0 focus:ring-0">
              <SelectValue />
            </SelectTrigger>
            <SelectContent className="bg-obsidian-light border-cyan/20 min-w-[80px]">
              {TIMEFRAME_OPTIONS.map((tf) => (
                <SelectItem
                  key={tf.value}
                  value={tf.value}
                  className="text-text-primary text-[10px] hover:bg-cyan/10 focus:bg-cyan/10"
                >
                  {tf.label}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>

        {/* Right: Chart Type + TradingView Link */}
        <div className="flex items-center gap-1">
          <Select
            value={config.chartType}
            onValueChange={(value) => updateChart(config.id, { chartType: value as ChartType })}
          >
            <SelectTrigger className="w-6 h-5 bg-transparent border-0 text-text-secondary hover:text-text-primary p-0 focus:ring-0">
              {getChartTypeIcon(config.chartType)}
            </SelectTrigger>
            <SelectContent className="bg-obsidian-light border-cyan/20">
              {CHART_TYPE_OPTIONS.map((ct) => (
                <SelectItem
                  key={ct.value}
                  value={ct.value}
                  className="text-text-primary text-[10px] hover:bg-cyan/10 focus:bg-cyan/10"
                >
                  <div className="flex items-center gap-2">
                    {getChartTypeIcon(ct.value)}
                    <span className="capitalize">{ct.label}</span>
                  </div>
                </SelectItem>
              ))}
            </SelectContent>
          </Select>

          <button
            onClick={(e) => {
              e.stopPropagation();
              handleOpenTradingView();
            }}
            className="h-5 w-5 p-0 flex items-center justify-center text-text-secondary hover:text-cyan hover:bg-cyan/10 rounded transition-colors"
            title="Open in TradingView"
          >
            <ExternalLink className="w-3 h-3" />
          </button>
        </div>
      </div>

      {/* Chart Container */}
      <div className="flex-1 relative min-h-0">
        <div ref={containerRef} className="absolute inset-0" />
        
        {!isLoaded && (
          <div className="absolute inset-0 flex items-center justify-center bg-obsidian-light">
            <div className="flex flex-col items-center gap-2">
              <div className="w-6 h-6 border-2 border-cyan/20 border-t-cyan rounded-full animate-spin" />
              <span className="text-[10px] text-text-secondary">Loading {config.ticker}...</span>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
