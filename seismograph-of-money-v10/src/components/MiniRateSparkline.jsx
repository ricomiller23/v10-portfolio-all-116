import React from 'react';

export function MiniRateSparkline({ data = [], color = '#10b981', width = 90, height = 28 }) {
  if (!data || data.length < 2) return null;

  const yields = data.map(d => (typeof d === 'number' ? d : d.yield));
  const min = Math.min(...yields);
  const max = Math.max(...yields);
  const range = max - min || 1;

  const padding = 3;
  const usableWidth = width - padding * 2;
  const usableHeight = height - padding * 2;

  const points = yields.map((y, i) => {
    const x = padding + (i / (yields.length - 1)) * usableWidth;
    const yCoord = height - padding - ((y - min) / range) * usableHeight;
    return `${x.toFixed(1)},${yCoord.toFixed(1)}`;
  });

  const pathD = `M ${points.join(' L ')}`;

  return (
    <svg width={width} height={height} className="overflow-visible shrink-0">
      <path
        d={pathD}
        fill="none"
        stroke={color}
        strokeWidth="1.75"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      {/* End dot */}
      {points.length > 0 && (
        <circle
          cx={points[points.length - 1].split(',')[0]}
          cy={points[points.length - 1].split(',')[1]}
          r="2.5"
          fill={color}
        />
      )}
    </svg>
  );
}
