import { useState, useEffect } from 'react';
import { Wifi, WifiOff, Clock, Wallet, TrendingUp } from 'lucide-react';

export function StatusBar() {
  const [isConnected] = useState(true);
  const [latency, setLatency] = useState(24);
  const [currentTime, setCurrentTime] = useState(new Date());
  const [buyingPower] = useState(124500);
  const [dayPnL] = useState(420);

  useEffect(() => {
    const timeInterval = setInterval(() => {
      setCurrentTime(new Date());
    }, 1000);

    const latencyInterval = setInterval(() => {
      setLatency(Math.floor(Math.random() * 15) + 18);
    }, 5000);

    return () => {
      clearInterval(timeInterval);
      clearInterval(latencyInterval);
    };
  }, []);

  const formatTime = (date: Date) => {
    return date.toLocaleTimeString('en-US', {
      hour12: false,
      hour: '2-digit',
      minute: '2-digit',
      second: '2-digit',
      timeZoneName: 'short',
    });
  };

  const isPositive = dayPnL >= 0;

  return (
    <footer className="h-7 bg-obsidian-light border-t border-cyan/10 flex items-center justify-between px-3 text-[11px]">
      {/* Left: Connection Status */}
      <div className="flex items-center gap-4">
        <div className="flex items-center gap-1.5">
          {isConnected ? (
            <Wifi className="w-3 h-3 text-cyan" />
          ) : (
            <WifiOff className="w-3 h-3 text-red-400" />
          )}
          <span className={isConnected ? 'text-cyan' : 'text-red-400'}>
            {isConnected ? 'Connected' : 'Disconnected'}
          </span>
          <span className="text-text-secondary">• {latency}ms</span>
        </div>
      </div>

      {/* Center: Last Update Time */}
      <div className="flex items-center gap-1.5 text-text-secondary">
        <Clock className="w-3 h-3" />
        <span>Last update: {formatTime(currentTime)}</span>
      </div>

      {/* Right: Account Snapshot */}
      <div className="flex items-center gap-4">
        <div className="flex items-center gap-1.5">
          <Wallet className="w-3 h-3 text-text-secondary" />
          <span className="text-text-secondary">BP:</span>
          <span className="font-mono text-text-primary">
            ${buyingPower.toLocaleString()}
          </span>
        </div>
        <div className="flex items-center gap-1.5">
          <TrendingUp className={`w-3 h-3 ${isPositive ? 'text-cyan' : 'text-red-400'}`} />
          <span className="text-text-secondary">P&L:</span>
          <span className={`font-mono ${isPositive ? 'text-cyan' : 'text-red-400'}`}>
            {isPositive ? '+' : ''}${dayPnL.toLocaleString()}
          </span>
        </div>
      </div>
    </footer>
  );
}
