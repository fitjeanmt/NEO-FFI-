import React from 'react';
import { motion } from 'motion/react';
import { Dimension, DimensionScores } from '../types';

interface RadarChartProps {
  scores: DimensionScores;
}

export const RadarChart: React.FC<RadarChartProps> = ({ scores }) => {
  const width = 440;
  const height = 400;
  const centerX = width / 2;
  const centerY = height / 2;
  const maxRadius = 120; // Radius for score 5.0
  const ticks = [1, 2, 3, 4, 5];

  // Dimension details with angles (clockwise starting from vertical top)
  const axes: { key: Dimension; name: string; angle: number }[] = [
    { key: 'E', name: '外向性 (E)', angle: -Math.PI / 2 },
    { key: 'A', name: '宜人性 (A)', angle: -Math.PI / 2 + (2 * Math.PI) / 5 },
    { key: 'C', name: '尽责性 (C)', angle: -Math.PI / 2 + (4 * Math.PI) / 5 },
    { key: 'N', name: '情绪不稳定性 (N)', angle: -Math.PI / 2 + (6 * Math.PI) / 5 },
    { key: 'O', name: '开放性 (O)', angle: -Math.PI / 2 + (8 * Math.PI) / 5 },
  ];

  // Map score [0, 5] to radius [0, maxRadius]
  const valToRadius = (val: number) => {
    return (val / 5) * maxRadius;
  };

  // Generate coordinates for a specific radius across 5 axes
  const getCoordinates = (radius: number) => {
    return axes.map((axis) => {
      const x = centerX + radius * Math.cos(axis.angle);
      const y = centerY + radius * Math.sin(axis.angle);
      return { x, y };
    });
  };

  // Generate SVG polygon points string from coordinate array
  const pointsToString = (coords: { x: number; y: number }[]) => {
    return coords.map((c) => `${c.x.toFixed(1)},${c.y.toFixed(1)}`).join(' ');
  };

  // User actual points coordinates
  const userCoords = axes.map((axis) => {
    const score = scores[axis.key];
    const radius = valToRadius(score);
    const x = centerX + radius * Math.cos(axis.angle);
    const y = centerY + radius * Math.sin(axis.angle);
    return { x, y, score };
  });

  // Center starting points coordinates for animation
  const centerCoords = axes.map((axis) => {
    const x = centerX;
    const y = centerY;
    return { x, y };
  });

  return (
    <div className="flex flex-col items-center justify-center p-4 bg-white/70 backdrop-blur-md rounded-2xl border border-gray-100 shadow-sm w-full max-w-lg mx-auto">
      <div className="relative w-full overflow-visible flex justify-center">
        <svg
          viewBox={`0 0 ${width} ${height}`}
          className="w-full max-w-[360px] md:max-w-[420px] h-auto overflow-visible select-none"
        >
          {/* Defs for background grids and glow colors */}
          <defs>
            <linearGradient id="userGrad" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#4f46e5" stopOpacity={0.4} /> {/* Indigo */}
              <stop offset="100%" stopColor="#06b6d4" stopOpacity={0.15} /> {/* Cyan */}
            </linearGradient>
            <filter id="glow" x="-20%" y="-20%" width="140%" height="140%">
              <feDropShadow dx="0" dy="4" stdDeviation="6" floodColor="#6366f1" floodOpacity="0.3" />
            </filter>
          </defs>

          {/* Web grid lines (Pentagons for scores 1-5) */}
          {ticks.map((tick) => {
            const rad = valToRadius(tick);
            const gridCoords = getCoordinates(rad);
            return (
              <g key={`grid-ring-${tick}`}>
                <polygon
                  points={pointsToString(gridCoords)}
                  fill="none"
                  stroke="#e2e8f0"
                  strokeWidth={tick === 5 ? '1.5' : '1'}
                  strokeDasharray={tick % 2 === 1 ? 'none' : '4, 4'}
                />
                {/* Score tick labels on the vertical E axe (going upwards) */}
                <text
                  x={centerX + 6}
                  y={centerY - rad + 4}
                  fill="#94a3b8"
                  className="font-mono text-[10px] pointer-events-none"
                >
                  {tick}
                </text>
              </g>
            );
          })}

          {/* Axis dividers from center to outer ring */}
          {axes.map((axis, idx) => {
            const outerCoord = centerX + maxRadius * Math.cos(axis.angle);
            const outerCoordY = centerY + maxRadius * Math.sin(axis.angle);
            return (
              <line
                key={`axis-line-${idx}`}
                x1={centerX}
                y1={centerY}
                x2={outerCoord}
                y2={outerCoordY}
                stroke="#e2e8f0"
                strokeWidth="1.2"
              />
            );
          })}

          {/* Glowing Animated User Scores Polygon */}
          <motion.polygon
            initial={{ points: pointsToString(centerCoords) }}
            animate={{ points: pointsToString(userCoords) }}
            transition={{ duration: 0.9, ease: 'easeOut' }}
            fill="url(#userGrad)"
            stroke="#4f46e5"
            strokeWidth="2.5"
            strokeLinejoin="round"
            filter="url(#glow)"
          />

          {/* Data Points / Vertices */}
          {userCoords.map((coord, idx) => (
            <g key={`vertex-${idx}`}>
              {/* Animated node dot */}
              <motion.circle
                initial={{ cx: centerX, cy: centerY }}
                animate={{ cx: coord.x, cy: coord.y }}
                transition={{ duration: 0.9, ease: 'easeOut' }}
                r="5.5"
                fill="#ffffff"
                stroke="#4f46e5"
                strokeWidth="2.5"
                className="cursor-help"
              />
              <motion.circle
                initial={{ cx: centerX, cy: centerY, r: 0 }}
                animate={{ cx: coord.x, cy: coord.y, r: 10 }}
                transition={{ duration: 0.9, ease: 'easeOut' }}
                fill="#818cf8"
                fillOpacity="0.2"
                className="pointer-events-none"
              />
            </g>
          ))}

          {/* Axis Labels outside the radar limit */}
          {axes.map((axis, idx) => {
            const offsetDist = maxRadius + 22; // Distance of labels from center
            let labelX = centerX + offsetDist * Math.cos(axis.angle);
            let labelY = centerY + offsetDist * Math.sin(axis.angle);

            // Fine tune alignment of labels based on quadrant
            let textAnchor = 'middle';
            if (Math.cos(axis.angle) > 0.15) {
              textAnchor = 'start';
              labelX += 2;
            } else if (Math.cos(axis.angle) < -0.15) {
              textAnchor = 'end';
              labelX -= 2;
            }

            // Adjust vertical height for top/bottom labels
            if (Math.abs(axis.angle + Math.PI / 2) < 0.1) {
              labelY -= 6; // Shift top key up
            } else if (axis.angle > 0) {
              labelY += 8; // Shift bottoms down
            }

            const val = scores[axis.key].toFixed(2);

            return (
              <g key={`label-group-${idx}`}>
                <text
                  x={labelX}
                  y={labelY - 5}
                  textAnchor={textAnchor}
                  fill="#1e293b"
                  className="font-sans font-medium text-xs md:text-[13px]"
                >
                  {axis.name}
                </text>
                <text
                  x={labelX}
                  y={labelY + 11}
                  textAnchor={textAnchor}
                  fill="#4f46e5"
                  className="font-mono font-bold text-xs"
                >
                  {val} <tspan fill="#94a3b8" className="font-normal font-sans text-[10px]">/5.0</tspan>
                </text>
              </g>
            );
          })}
        </svg>
      </div>

      <div className="flex gap-4 items-center justify-center mt-3 text-xs text-gray-500 font-sans">
        <div className="flex items-center gap-1.5">
          <span className="w-2.5 h-2.5 bg-indigo-600 rounded-full border border-white filter blur-[0.5px]"></span>
          <span>我的分数</span>
        </div>
        <div className="flex items-center gap-1.5">
          <span className="w-2.5 h-2.5 border border-dashed border-gray-300 rounded-[1px]"></span>
          <span>得分参考 (1-5分)</span>
        </div>
      </div>
    </div>
  );
};
