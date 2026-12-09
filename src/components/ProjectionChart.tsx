import { useState } from 'react';
import { PROJECTION_SERIES } from '../data/proposalData';

export function ProjectionChart() {
  const [activeMonth, setActiveMonth] = useState<number>(12);

  const width = 820;
  const height = 360;
  const padL = 56;
  const padR = 112;
  const padT = 34;
  const padB = 46;
  const plotW = width - padL - padR;
  const plotH = height - padT - padB;

  const xFor = (m: number) => padL + (m / 12) * plotW;
  const yFor = (val: number) => padT + plotH - (val / 700) * plotH;

  const buildPath = (key: 'ambitious' | 'base' | 'conservative' | 'stoppedAfterM6') =>
    PROJECTION_SERIES.map(
      (pt, i) => `${i === 0 ? 'M' : 'L'}${xFor(pt.month).toFixed(1)},${yFor(pt[key]).toFixed(1)}`
    ).join(' ');

  const currentPt = PROJECTION_SERIES[activeMonth] ?? PROJECTION_SERIES[12];
  const gridYs = [0, 100, 200, 300, 400, 500, 600, 700];

  return (
    <div className="rounded-xl border border-zinc-200 bg-white p-5 sm:p-6">
      <div className="flex flex-col gap-4 border-b border-zinc-200 pb-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h3 className="text-lg font-bold tracking-tight text-zinc-950">
            Non-Brand Organic Clicks Trajectory (Months 0–12)
          </h3>
          <p className="mt-1 text-sm text-zinc-600">
            Index baseline = 100 today. Hover or select any month to inspect scenario multiples.
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-4 text-xs font-medium text-zinc-700">
          <span className="inline-flex items-center gap-1.5">
            <span className="h-0.5 w-4 bg-[#059669]" aria-hidden="true" />
            Ambitious (×6.5)
          </span>
          <span className="inline-flex items-center gap-1.5">
            <span className="h-0.5 w-4 bg-[#DC082C]" aria-hidden="true" />
            Base case (×4.0)
          </span>
          <span className="inline-flex items-center gap-1.5">
            <span className="h-0.5 w-4 bg-[#D97706]" aria-hidden="true" />
            Conservative (×2.2)
          </span>
          <span className="inline-flex items-center gap-1.5">
            <span className="h-0.5 w-4 border-t-2 border-dashed border-zinc-600" aria-hidden="true" />
            Stops after M6 (×2.1)
          </span>
        </div>
      </div>

      {/* Live readout bar */}
      <div className="mt-4 grid grid-cols-2 gap-3 rounded-lg bg-zinc-50 p-3.5 sm:grid-cols-5">
        <div>
          <div className="text-xs text-zinc-500">Selected Month</div>
          <div className="font-mono text-base font-semibold text-zinc-950 tabular-nums">
            Month {currentPt.month}
          </div>
        </div>
        <div>
          <div className="text-xs text-zinc-500">Ambitious</div>
          <div className="font-mono text-base font-semibold text-[#059669] tabular-nums">
            ×{(currentPt.ambitious / 100).toFixed(1)}
          </div>
        </div>
        <div>
          <div className="text-xs text-zinc-500">Base Case</div>
          <div className="font-mono text-base font-semibold text-[#DC082C] tabular-nums">
            ×{(currentPt.base / 100).toFixed(1)}
          </div>
        </div>
        <div>
          <div className="text-xs text-zinc-500">Conservative</div>
          <div className="font-mono text-base font-semibold text-[#D97706] tabular-nums">
            ×{(currentPt.conservative / 100).toFixed(1)}
          </div>
        </div>
        <div>
          <div className="text-xs text-zinc-500">If Stopped M6</div>
          <div className="font-mono text-base font-semibold text-zinc-700 tabular-nums">
            ×{(currentPt.stoppedAfterM6 / 100).toFixed(1)}
          </div>
        </div>
      </div>

      <div className="mt-4 w-full overflow-x-auto">
        <svg
          viewBox={`0 0 ${width} ${height}`}
          className="h-auto w-full min-w-[600px] select-none"
          role="img"
          aria-label="12-month SEO projection chart showing Ambitious, Base Case, Conservative, and Stopped After Month 6 curves"
        >
          {/* Months 1-6 shaded region */}
          <rect
            x={padL}
            y={padT}
            width={xFor(6) - padL}
            height={plotH}
            fill="#F4F4F6"
          />
          <text
            x={padL + (xFor(6) - padL) / 2}
            y={padT + 18}
            textAnchor="middle"
            fontSize="11"
            fontWeight="600"
            fill="#52525B"
          >
            Months 1–6: SEO Programme Running
          </text>
          <text
            x={xFor(6) + (xFor(12) - xFor(6)) / 2}
            y={padT + 18}
            textAnchor="middle"
            fontSize="11"
            fontWeight="600"
            fill="#52525B"
          >
            Months 7–12: Results Compound
          </text>

          {/* Horizontal gridlines */}
          {gridYs.map((y) => (
            <g key={y}>
              <line
                x1={padL}
                y1={yFor(y)}
                x2={xFor(12)}
                y2={yFor(y)}
                stroke={y === 100 ? '#D4D4D8' : '#E4E4E7'}
                strokeWidth={1}
              />
              <text
                x={padL - 10}
                y={yFor(y) + 4}
                textAnchor="end"
                fontSize="11"
                fill="#71717A"
                fontFamily="JetBrains Mono, monospace"
              >
                {y}
              </text>
            </g>
          ))}

          {/* Divider at Month 6 */}
          <line
            x1={xFor(6)}
            y1={padT}
            x2={xFor(6)}
            y2={padT + plotH}
            stroke="#A1A1AA"
            strokeDasharray="4 4"
            strokeWidth={1}
          />

          {/* Active Month Vertical Indicator */}
          <line
            x1={xFor(activeMonth)}
            y1={padT}
            x2={xFor(activeMonth)}
            y2={padT + plotH}
            stroke="#DC082C"
            strokeOpacity={0.25}
            strokeWidth={2}
          />

          {/* Curves */}
          <path
            d={buildPath('stoppedAfterM6')}
            fill="none"
            stroke="#52525B"
            strokeWidth={2}
            strokeDasharray="6 4"
          />
          <path
            d={buildPath('conservative')}
            fill="none"
            stroke="#D97706"
            strokeWidth={2.5}
          />
          <path
            d={buildPath('base')}
            fill="none"
            stroke="#DC082C"
            strokeWidth={3.25}
          />
          <path
            d={buildPath('ambitious')}
            fill="none"
            stroke="#059669"
            strokeWidth={2.75}
          />

          {/* Month 6 markers */}
          <circle cx={xFor(6)} cy={yFor(280)} r={4} fill="#059669" />
          <text
            x={xFor(6)}
            y={yFor(280) - 10}
            textAnchor="middle"
            fontSize="11"
            fontWeight="700"
            fill="#059669"
            fontFamily="JetBrains Mono, monospace"
          >
            ×2.8
          </text>
          <circle cx={xFor(6)} cy={yFor(200)} r={4} fill="#DC082C" />
          <text
            x={xFor(6)}
            y={yFor(200) - 10}
            textAnchor="middle"
            fontSize="11"
            fontWeight="700"
            fill="#DC082C"
            fontFamily="JetBrains Mono, monospace"
          >
            ×2.0
          </text>
          <circle cx={xFor(6)} cy={yFor(140)} r={4} fill="#D97706" />
          <text
            x={xFor(6)}
            y={yFor(140) - 10}
            textAnchor="middle"
            fontSize="11"
            fontWeight="700"
            fill="#D97706"
            fontFamily="JetBrains Mono, monospace"
          >
            ×1.4
          </text>

          {/* Month 12 endpoint labels */}
          <circle cx={xFor(12)} cy={yFor(650)} r={4.5} fill="#059669" />
          <text
            x={xFor(12) + 10}
            y={yFor(650) + 4}
            fontSize="11.5"
            fontWeight="700"
            fill="#059669"
            fontFamily="JetBrains Mono, monospace"
          >
            ×6.5 Ambitious
          </text>

          <circle cx={xFor(12)} cy={yFor(400)} r={4.5} fill="#DC082C" />
          <text
            x={xFor(12) + 10}
            y={yFor(400) + 4}
            fontSize="11.5"
            fontWeight="700"
            fill="#DC082C"
            fontFamily="JetBrains Mono, monospace"
          >
            ×4.0 Base Case
          </text>

          <circle cx={xFor(12)} cy={yFor(220)} r={4} fill="#D97706" />
          <text
            x={xFor(12) + 10}
            y={yFor(220) - 4}
            fontSize="11"
            fontWeight="700"
            fill="#D97706"
            fontFamily="JetBrains Mono, monospace"
          >
            ×2.2 Conservative
          </text>

          <circle cx={xFor(12)} cy={yFor(210)} r={3.5} fill="#52525B" />
          <text
            x={xFor(12) + 10}
            y={yFor(210) + 12}
            fontSize="10.5"
            fontWeight="600"
            fill="#52525B"
            fontFamily="JetBrains Mono, monospace"
          >
            ×2.1 Stops M6
          </text>

          {/* Active dots */}
          <circle cx={xFor(activeMonth)} cy={yFor(currentPt.ambitious)} r={5.5} fill="#059669" stroke="#FFFFFF" strokeWidth={2} />
          <circle cx={xFor(activeMonth)} cy={yFor(currentPt.base)} r={5.5} fill="#DC082C" stroke="#FFFFFF" strokeWidth={2} />
          <circle cx={xFor(activeMonth)} cy={yFor(currentPt.conservative)} r={5} fill="#D97706" stroke="#FFFFFF" strokeWidth={2} />
          <circle cx={xFor(activeMonth)} cy={yFor(currentPt.stoppedAfterM6)} r={4.5} fill="#52525B" stroke="#FFFFFF" strokeWidth={2} />

          {/* X-axis month labels & invisible interactive hit columns */}
          {PROJECTION_SERIES.map((pt) => (
            <g key={pt.month}>
              <text
                x={xFor(pt.month)}
                y={padT + plotH + 22}
                textAnchor="middle"
                fontSize="11"
                fontWeight={activeMonth === pt.month ? '700' : '400'}
                fill={activeMonth === pt.month ? '#DC082C' : '#71717A'}
                fontFamily="JetBrains Mono, monospace"
              >
                M{pt.month}
              </text>
              <rect
                x={xFor(pt.month) - plotW / 26}
                y={padT}
                width={plotW / 13}
                height={plotH + 28}
                fill="transparent"
                className="cursor-pointer"
                onMouseEnter={() => setActiveMonth(pt.month)}
                onClick={() => setActiveMonth(pt.month)}
              />
            </g>
          ))}
        </svg>
      </div>
    </div>
  );
}
