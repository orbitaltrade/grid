import { usePortlStore } from '@/store/usePortlStore';
import { ChartCell } from './ChartCell';
import { useEffect, useState } from 'react';

export function GridCanvas() {
  const { gridMode, charts } = usePortlStore();
  const [isAnimating, setIsAnimating] = useState(false);

  useEffect(() => {
    setIsAnimating(true);
    const timer = setTimeout(() => setIsAnimating(false), 1000);
    return () => clearTimeout(timer);
  }, [gridMode]);

  const gridClass = gridMode === '4x4' 
    ? 'grid-cols-4 grid-rows-4' 
    : 'grid-cols-2 grid-rows-2';

  return (
    <div 
      className={`flex-1 p-1 grid ${gridClass} gap-1 overflow-hidden`}
      style={{ 
        height: 'calc(100vh - 56px - 28px)',
        minHeight: 0,
      }}
    >
      {charts.map((chart, index) => (
        <div
          key={chart.id}
          className={`min-h-0 ${isAnimating ? 'fade-in-up' : ''}`}
          style={{
            animationDelay: `${index * 50}ms`,
          }}
        >
          <ChartCell config={chart} index={index} />
        </div>
      ))}
    </div>
  );
}
