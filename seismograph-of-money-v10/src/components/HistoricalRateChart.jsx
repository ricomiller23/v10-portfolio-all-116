import React, { useState, useMemo } from 'react';
import { TrendingUp, BarChart3, Calendar, Layers, ShieldAlert, ArrowUpRight, ArrowDownRight, Compass } from 'lucide-react';

export function HistoricalRateChart({ station, benchmark }) {
  const [timeframe, setTimeframe] = useState('1Y'); // '3M' | '6M' | '1Y' | 'ALL'
  const [viewMode, setViewMode] = useState('dual'); // 'dual' | 'spread'
  const [hoveredIndex, setHoveredIndex] = useState(null);

  // Filter series based on timeframe
  const filteredData = useMemo(() => {
    if (!station || !station.rateHistory) return [];
    const full = station.rateHistory.map((item, idx) => {
      // Dynamic synchronization: ensure latest period's us10y matches active benchmark yield
      const isLatest = idx === station.rateHistory.length - 1;
      const us10yYield = isLatest && benchmark?.yieldPercent ? benchmark.yieldPercent : item.us10y;
      const spread = Math.round((item.yield - us10yYield) * 100);
      return {
        ...item,
        us10y: us10yYield,
        spread
      };
    });

    if (timeframe === '3M') return full.slice(-3);
    if (timeframe === '6M') return full.slice(-6);
    if (timeframe === '1Y') return full.slice(-12);
    return full;
  }, [station, benchmark, timeframe]);

  // Compute stats
  const stats = useMemo(() => {
    if (!filteredData.length) return null;
    const yields = filteredData.map(d => d.yield);
    const spreads = filteredData.map(d => d.spread);
    const minYield = Math.min(...yields);
    const maxYield = Math.max(...yields);
    const firstYield = yields[0];
    const lastYield = yields[yields.length - 1];
    const yieldChange = lastYield - firstYield;

    const minSpread = Math.min(...spreads);
    const maxSpread = Math.max(...spreads);
    const firstSpread = spreads[0];
    const lastSpread = spreads[spreads.length - 1];
    const spreadChange = lastSpread - firstSpread;

    return {
      minYield,
      maxYield,
      yieldChange,
      minSpread,
      maxSpread,
      spreadChange,
      currentYield: lastYield,
      currentSpread: lastSpread,
      currentUs10y: filteredData[filteredData.length - 1].us10y
    };
  }, [filteredData]);

  // SVG Dimension Metrics
  const svgWidth = 860;
  const svgHeight = 310;
  const padLeft = 65;
  const padRight = 35;
  const padTop = 30;
  const padBottom = 45;
  const plotWidth = svgWidth - padLeft - padRight;
  const plotHeight = svgHeight - padTop - padBottom;

  // Compute Scales
  const { yMin, yMax, yTicks, pointsSovereign, pointsBenchmark, pointsSpread } = useMemo(() => {
    if (!filteredData.length) return { yMin: 0, yMax: 10, yTicks: [], pointsSovereign: [], pointsBenchmark: [], pointsSpread: [] };

    let minVal, maxVal;

    if (viewMode === 'dual') {
      const allVals = filteredData.flatMap(d => [d.yield, d.us10y]);
      minVal = Math.min(...allVals);
      maxVal = Math.max(...allVals);
      const span = maxVal - minVal || 1;
      minVal = Math.max(0, Math.floor(minVal - span * 0.1));
      maxVal = Math.ceil(maxVal + span * 0.15);
    } else {
      const allSpreads = filteredData.map(d => d.spread);
      minVal = Math.min(...allSpreads);
      maxVal = Math.max(...allSpreads);
      const span = maxVal - minVal || 100;
      minVal = Math.floor((minVal - span * 0.15) / 50) * 50;
      maxVal = Math.ceil((maxVal + span * 0.15) / 50) * 50;
    }

    const numTicks = 5;
    const tickStep = (maxVal - minVal) / numTicks;
    const ticks = Array.from({ length: numTicks + 1 }, (_, i) => Number((minVal + i * tickStep).toFixed(1)));

    const getYCoord = (val) => {
      const pct = (val - minVal) / (maxVal - minVal || 1);
      return padTop + plotHeight - pct * plotHeight;
    };

    const getXCoord = (idx) => {
      if (filteredData.length <= 1) return padLeft + plotWidth / 2;
      return padLeft + (idx / (filteredData.length - 1)) * plotWidth;
    };

    const pSov = filteredData.map((d, i) => ({
      x: getXCoord(i),
      y: getYCoord(d.yield),
      val: d.yield,
      label: d.label,
      date: d.date,
      us10y: d.us10y,
      spread: d.spread
    }));

    const pBench = filteredData.map((d, i) => ({
      x: getXCoord(i),
      y: getYCoord(d.us10y),
      val: d.us10y
    }));

    const pSpread = filteredData.map((d, i) => ({
      x: getXCoord(i),
      y: getYCoord(d.spread),
      val: d.spread
    }));

    return {
      yMin: minVal,
      yMax: maxVal,
      yTicks: ticks,
      pointsSovereign: pSov,
      pointsBenchmark: pBench,
      pointsSpread: pSpread
    };
  }, [filteredData, viewMode, plotWidth, plotHeight, padLeft, padTop]);

  // Construct SVG paths
  const sovereignLinePath = useMemo(() => {
    if (!pointsSovereign.length) return '';
    return 'M ' + pointsSovereign.map(p => `${p.x.toFixed(1)},${p.y.toFixed(1)}`).join(' L ');
  }, [pointsSovereign]);

  const sovereignAreaPath = useMemo(() => {
    if (!pointsSovereign.length) return '';
    const baseline = padTop + plotHeight;
    const firstX = pointsSovereign[0].x.toFixed(1);
    const lastX = pointsSovereign[pointsSovereign.length - 1].x.toFixed(1);
    return `${sovereignLinePath} L ${lastX},${baseline} L ${firstX},${baseline} Z`;
  }, [sovereignLinePath, pointsSovereign, padTop, plotHeight]);

  const benchmarkLinePath = useMemo(() => {
    if (!pointsBenchmark.length) return '';
    return 'M ' + pointsBenchmark.map(p => `${p.x.toFixed(1)},${p.y.toFixed(1)}`).join(' L ');
  }, [pointsBenchmark]);

  const spreadLinePath = useMemo(() => {
    if (!pointsSpread.length) return '';
    return 'M ' + pointsSpread.map(p => `${p.x.toFixed(1)},${p.y.toFixed(1)}`).join(' L ');
  }, [pointsSpread]);

  const spreadAreaPath = useMemo(() => {
    if (!pointsSpread.length) return '';
    const baseline = padTop + plotHeight;
    const firstX = pointsSpread[0].x.toFixed(1);
    const lastX = pointsSpread[pointsSpread.length - 1].x.toFixed(1);
    return `${spreadLinePath} L ${lastX},${baseline} L ${firstX},${baseline} Z`;
  }, [spreadLinePath, pointsSpread, padTop, plotHeight]);

  // Handle Mouse Hover / Crosshair
  const handleMouseMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const mouseX = ((e.clientX - rect.left) / rect.width) * svgWidth;
    
    // Find closest data point
    let closestIdx = 0;
    let minDistance = Infinity;

    pointsSovereign.forEach((p, idx) => {
      const dist = Math.abs(p.x - mouseX);
      if (dist < minDistance) {
        minDistance = dist;
        closestIdx = idx;
      }
    });

    setHoveredIndex(closestIdx);
  };

  const handleMouseLeave = () => {
    setHoveredIndex(null);
  };

  const activePoint = hoveredIndex !== null ? pointsSovereign[hoveredIndex] : pointsSovereign[pointsSovereign.length - 1];

  return (
    <div className="bg-[#0d1117] border border-slate-800 rounded-lg p-4 md:p-5 flex flex-col shadow-xl space-y-4">
      
      {/* Chart Control Toolbar */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-slate-800 pb-3">
        <div>
          <div className="flex items-center gap-2">
            <h2 className="text-base font-bold uppercase tracking-wider text-slate-100 flex items-center gap-2">
              <span>{station.country} 10Y Sovereign Yield History</span>
              <span className="text-[11px] font-mono text-slate-500">[{station.code}]</span>
            </h2>
          </div>
          <p className="text-slate-400 text-xs mt-0.5">
            Historical Sovereign Rate Trajectory vs US 10-Year Treasury Benchmark (FRED / Tradeweb / CNBC)
          </p>
        </div>

        {/* View Mode & Timeframe Controls */}
        <div className="flex items-center gap-2 flex-wrap">
          {/* View Mode Selector */}
          <div className="flex rounded-md bg-[#161b22] p-0.5 border border-slate-800 text-[11px]">
            <button
              onClick={() => setViewMode('dual')}
              className={`px-2.5 py-1 rounded font-semibold transition-all ${
                viewMode === 'dual'
                  ? 'bg-emerald-600 text-white shadow-sm'
                  : 'text-slate-400 hover:text-slate-200'
              }`}
            >
              Dual Yields (%)
            </button>
            <button
              onClick={() => setViewMode('spread')}
              className={`px-2.5 py-1 rounded font-semibold transition-all ${
                viewMode === 'spread'
                  ? 'bg-amber-600 text-white shadow-sm'
                  : 'text-slate-400 hover:text-slate-200'
              }`}
            >
              Spread Only (bps)
            </button>
          </div>

          {/* Timeframe Selector */}
          <div className="flex rounded-md bg-[#161b22] p-0.5 border border-slate-800 text-[11px]">
            {['3M', '6M', '1Y', 'ALL'].map(tf => (
              <button
                key={tf}
                onClick={() => setTimeframe(tf)}
                className={`px-2 py-1 rounded font-mono font-semibold transition-all ${
                  timeframe === tf
                    ? 'bg-slate-700 text-emerald-300'
                    : 'text-slate-400 hover:text-slate-200'
                }`}
              >
                {tf}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Dynamic Hover Metrics Header */}
      <div className="flex flex-wrap items-center justify-between gap-2 px-1 text-xs">
        <div className="flex items-center gap-4 flex-wrap">
          {viewMode === 'dual' ? (
            <>
              <div className="flex items-center gap-2">
                <span className="w-3 h-3 rounded-full bg-emerald-400 shrink-0"></span>
                <span className="text-slate-400">{station.country} 10Y:</span>
                <span className="font-mono font-bold text-white text-sm">
                  {activePoint ? activePoint.val.toFixed(2) : station.yieldPercent.toFixed(2)}%
                </span>
              </div>
              <div className="flex items-center gap-2">
                <span className="w-3 h-0.5 border-t-2 border-dashed border-rose-400 shrink-0"></span>
                <span className="text-slate-400">US 10Y Benchmark:</span>
                <span className="font-mono font-bold text-rose-300 text-sm">
                  {activePoint ? activePoint.us10y.toFixed(3) : benchmark.yieldPercent.toFixed(3)}%
                </span>
              </div>
            </>
          ) : (
            <div className="flex items-center gap-2">
              <span className="w-3 h-3 rounded-full bg-amber-400 shrink-0"></span>
              <span className="text-slate-400">Net Sovereign Spread:</span>
              <span className="font-mono font-bold text-amber-300 text-sm">
                {activePoint?.spread > 0 ? `+${activePoint.spread}` : activePoint?.spread} bps
              </span>
            </div>
          )}

          {activePoint && (
            <div className="text-slate-500 font-mono text-[11px] hidden md:block">
              Period: <span className="text-slate-300 font-semibold">{activePoint.label}</span>
            </div>
          )}
        </div>

        <div className="text-right font-mono text-xs text-slate-400">
          Spread vs US:{' '}
          <strong className="text-amber-300">
            {activePoint?.spread > 0 ? `+${activePoint.spread}` : activePoint?.spread} bps
          </strong>
        </div>
      </div>

      {/* SVG Historical Chart */}
      <div className="rounded border border-slate-800 bg-[#07090e] p-2 relative overflow-hidden">
        <svg
          viewBox={`0 0 ${svgWidth} ${svgHeight}`}
          className="w-full h-auto cursor-crosshair select-none block"
          onMouseMove={handleMouseMove}
          onMouseLeave={handleMouseLeave}
        >
          <defs>
            {/* Sovereign Area Gradient */}
            <linearGradient id="sovereignGrad" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#10b981" stopOpacity="0.32" />
              <stop offset="85%" stopColor="#10b981" stopOpacity="0.02" />
              <stop offset="100%" stopColor="#10b981" stopOpacity="0" />
            </linearGradient>

            {/* Spread Area Gradient */}
            <linearGradient id="spreadGrad" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#f59e0b" stopOpacity="0.35" />
              <stop offset="85%" stopColor="#f59e0b" stopOpacity="0.03" />
              <stop offset="100%" stopColor="#f59e0b" stopOpacity="0" />
            </linearGradient>
          </defs>

          {/* Horizontal Gridlines & Y-Axis Labels */}
          {yTicks.map((tick, i) => {
            const yCoord = padTop + plotHeight - ((tick - yMin) / (yMax - yMin || 1)) * plotHeight;
            return (
              <g key={i}>
                <line
                  x1={padLeft}
                  y1={yCoord}
                  x2={svgWidth - padRight}
                  y2={yCoord}
                  stroke="#1b222c"
                  strokeWidth="1"
                  strokeDasharray="3 3"
                />
                <text
                  x={padLeft - 10}
                  y={yCoord + 3.5}
                  fill="#64748b"
                  fontSize="10"
                  fontFamily="monospace"
                  textAnchor="end"
                >
                  {tick}{viewMode === 'dual' ? '%' : ' bp'}
                </text>
              </g>
            );
          })}

          {/* Vertical X-Axis Labels */}
          {pointsSovereign.map((p, i) => (
            <text
              key={i}
              x={p.x}
              y={svgHeight - 15}
              fill={hoveredIndex === i ? '#38bdf8' : '#64748b'}
              fontSize="10"
              fontFamily="monospace"
              fontWeight={hoveredIndex === i ? 'bold' : 'normal'}
              textAnchor="middle"
            >
              {p.label}
            </text>
          ))}

          {/* DUAL VIEW MODE */}
          {viewMode === 'dual' && (
            <>
              {/* Sovereign Yield Area Fill */}
              <path d={sovereignAreaPath} fill="url(#sovereignGrad)" />

              {/* US 10Y Benchmark Line (Dashed Rose) */}
              <path
                d={benchmarkLinePath}
                fill="none"
                stroke="#f43f5e"
                strokeWidth="2"
                strokeDasharray="5 4"
              />

              {/* Sovereign Yield Line (Solid Emerald) */}
              <path
                d={sovereignLinePath}
                fill="none"
                stroke="#10b981"
                strokeWidth="2.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              />

              {/* Sovereign Yield Point Dots */}
              {pointsSovereign.map((p, i) => (
                <circle
                  key={`sov-${i}`}
                  cx={p.x}
                  cy={p.y}
                  r={hoveredIndex === i ? 5 : 3}
                  fill="#10b981"
                  stroke="#07090e"
                  strokeWidth="2"
                />
              ))}

              {/* Benchmark Point Dots */}
              {pointsBenchmark.map((p, i) => (
                <circle
                  key={`bench-${i}`}
                  cx={p.x}
                  cy={p.y}
                  r={hoveredIndex === i ? 4 : 2.5}
                  fill="#f43f5e"
                  stroke="#07090e"
                  strokeWidth="1.5"
                />
              ))}
            </>
          )}

          {/* SPREAD ONLY VIEW MODE */}
          {viewMode === 'spread' && (
            <>
              <path d={spreadAreaPath} fill="url(#spreadGrad)" />
              <path
                d={spreadLinePath}
                fill="none"
                stroke="#f59e0b"
                strokeWidth="2.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              {pointsSpread.map((p, i) => (
                <circle
                  key={`spread-${i}`}
                  cx={p.x}
                  cy={p.y}
                  r={hoveredIndex === i ? 5 : 3}
                  fill="#f59e0b"
                  stroke="#07090e"
                  strokeWidth="2"
                />
              ))}
            </>
          )}

          {/* Hover Crosshair Line */}
          {activePoint && hoveredIndex !== null && (
            <line
              x1={activePoint.x}
              y1={padTop}
              x2={activePoint.x}
              y2={padTop + plotHeight}
              stroke="#38bdf8"
              strokeWidth="1.5"
              strokeDasharray="4 3"
            />
          )}
        </svg>

        {/* Legend Overlay at Bottom Left */}
        <div className="absolute bottom-3 left-4 flex items-center gap-3 text-[10px] bg-[#0d1117]/90 px-2 py-1 rounded border border-slate-800 font-mono">
          {viewMode === 'dual' ? (
            <>
              <span className="flex items-center gap-1.5 text-emerald-400">
                <span className="w-2.5 h-0.5 bg-emerald-400 inline-block"></span>
                <span>{station.code} 10Y Sovereign Yield</span>
              </span>
              <span className="flex items-center gap-1.5 text-rose-400">
                <span className="w-2.5 h-0.5 border-t border-dashed border-rose-400 inline-block"></span>
                <span>US 10Y Benchmark ({benchmark.yieldPercent.toFixed(3)}%)</span>
              </span>
            </>
          ) : (
            <span className="flex items-center gap-1.5 text-amber-400">
              <span className="w-2.5 h-0.5 bg-amber-400 inline-block"></span>
              <span>Spread vs US10Y (bps)</span>
            </span>
          )}
        </div>
      </div>

      {/* Historical Statistics Metrics Strip */}
      {stats && (
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 pt-1 text-xs">
          <div className="bg-[#161b22] border border-slate-800 p-2.5 rounded">
            <span className="text-[10px] text-slate-500 uppercase block">Period High</span>
            <div className="font-mono font-bold text-slate-200 mt-0.5">
              {stats.maxYield.toFixed(2)}%
            </div>
            <span className="text-[9px] text-slate-500 font-mono">
              Spread peak: +{stats.maxSpread} bps
            </span>
          </div>

          <div className="bg-[#161b22] border border-slate-800 p-2.5 rounded">
            <span className="text-[10px] text-slate-500 uppercase block">Period Low</span>
            <div className="font-mono font-bold text-slate-200 mt-0.5">
              {stats.minYield.toFixed(2)}%
            </div>
            <span className="text-[9px] text-slate-500 font-mono">
              Spread trough: +{stats.minSpread} bps
            </span>
          </div>

          <div className="bg-[#161b22] border border-slate-800 p-2.5 rounded">
            <span className="text-[10px] text-slate-500 uppercase block">Yield Trajectory</span>
            <div className={`font-mono font-bold mt-0.5 flex items-center gap-1 ${stats.yieldChange >= 0 ? 'text-amber-400' : 'text-emerald-400'}`}>
              {stats.yieldChange >= 0 ? <ArrowUpRight className="w-3.5 h-3.5" /> : <ArrowDownRight className="w-3.5 h-3.5" />}
              <span>{stats.yieldChange >= 0 ? `+${stats.yieldChange.toFixed(2)}%` : `${stats.yieldChange.toFixed(2)}%`}</span>
            </div>
            <span className="text-[9px] text-slate-500 font-mono">
              {timeframe} net movement
            </span>
          </div>

          <div className="bg-[#161b22] border border-slate-800 p-2.5 rounded">
            <span className="text-[10px] text-slate-500 uppercase block">US10Y Benchmark Anchor</span>
            <div className="font-mono font-bold text-rose-300 mt-0.5">
              {benchmark.yieldPercent.toFixed(3)}%
            </div>
            <span className="text-[9px] text-rose-400/90 font-mono font-semibold">
              ▲ +{benchmark.changeBps || 13.4} bps (CNBC)
            </span>
          </div>
        </div>
      )}
    </div>
  );
}
