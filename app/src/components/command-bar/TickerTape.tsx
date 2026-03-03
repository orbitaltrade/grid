import { useEffect, useRef } from 'react';

// Define the symbols for the ticker tape
const TICKER_SYMBOLS = [
  { proName: 'FOREXCOM:SPXUSD', title: 'S&P 500' },
  { proName: 'FOREXCOM:NSXUSD', title: 'Nasdaq 100' },
  { proName: 'FOREXCOM:DJI', title: 'Dow Jones' },
  { proName: 'FX:EURUSD', title: 'EUR/USD' },
  { proName: 'BITSTAMP:BTCUSD', title: 'Bitcoin' },
  { proName: 'BITSTAMP:ETHUSD', title: 'Ethereum' },
  { proName: 'TVC:GOLD', title: 'Gold' },
  { proName: 'TVC:USOIL', title: 'Crude Oil' },
];

export function TickerTape() {
  const containerRef = useRef<HTMLDivElement>(null);
  const scriptLoaded = useRef(false);

  useEffect(() => {
    if (!containerRef.current || scriptLoaded.current) return;

    // Load the TradingView Ticker Tape Web Component
    const script = document.createElement('script');
    script.type = 'module';
    script.src = 'https://widgets.tradingview-widget.com/w/en/tv-ticker-tape.js';
    
    script.onload = () => {
      scriptLoaded.current = true;
    };

    document.head.appendChild(script);

    return () => {
      // Don't remove the script on unmount as it might be used by other components
    };
  }, []);

  return (
    <div ref={containerRef} className="h-full w-full overflow-hidden">
      <tv-ticker-tape 
        symbols={JSON.stringify(TICKER_SYMBOLS)}
        color-theme="dark"
        transparent="true"
        style={{
          display: 'block',
          height: '100%',
          width: '100%',
        }}
      />
    </div>
  );
}

// Declare the custom element for TypeScript
declare module 'react' {
  namespace JSX {
    interface IntrinsicElements {
      'tv-ticker-tape': React.DetailedHTMLProps<
        React.HTMLAttributes<HTMLElement> & {
          symbols?: string;
          'color-theme'?: string;
          transparent?: string;
          style?: React.CSSProperties;
        },
        HTMLElement
      >;
    }
  }
}
