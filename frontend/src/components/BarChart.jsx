import { useState } from 'react'

/**
 * Grouped bar chart (one shared y-axis) with legend, hover tooltip and an
 * accessible table fallback. Palette validated with the dataviz validator
 * (#13834f / #0284c7 on white: all checks pass).
 */
export default function GroupedBarChart({ data, series, height = 240, title }) {
  const [hover, setHover] = useState(null)
  const max = Math.max(1, ...data.flatMap((d) => series.map((s) => d[s.key] || 0)))
  const niceMax = Math.max(4, Math.ceil(max / 4) * 4)
  const ticks = [0, 0.25, 0.5, 0.75, 1].map((t) => Math.round(niceMax * t))

  const W = 600, H = height, padL = 32, padB = 28, padT = 8
  const plotW = W - padL, plotH = H - padB - padT
  const groupW = plotW / data.length
  const barW = Math.min(22, (groupW - 16) / series.length - 2)
  const y = (v) => padT + plotH - (v / niceMax) * plotH

  // Bar path with 4px rounded top, flat at the baseline.
  const bar = (x, v) => {
    const top = y(v), bottom = padT + plotH, h = bottom - top
    if (h <= 0) return ''
    const r = Math.min(4, h, barW / 2)
    return `M${x},${bottom}V${top + r}Q${x},${top} ${x + r},${top}H${x + barW - r}Q${x + barW},${top} ${x + barW},${top + r}V${bottom}Z`
  }

  return (
    <figure>
      <div className="mb-3 flex flex-wrap items-center gap-4 text-xs text-slate-600" aria-hidden="true">
        {series.map((s) => (
          <span key={s.key} className="flex items-center gap-1.5"><span className="size-2.5 rounded-sm" style={{ background: s.color }} />{s.label}</span>
        ))}
      </div>
      <div className="relative">
        <svg viewBox={`0 0 ${W} ${H}`} className="w-full" role="img" aria-label={title}>
          {ticks.map((t) => (
            <g key={t}>
              <line x1={padL} x2={W} y1={y(t)} y2={y(t)} stroke="#e2e8f0" strokeWidth="1" />
              <text x={padL - 8} y={y(t)} dy="0.32em" textAnchor="end" className="fill-slate-400 text-[11px]">{t}</text>
            </g>
          ))}
          {data.map((d, i) => {
            const gx = padL + i * groupW
            const start = gx + (groupW - series.length * (barW + 2) + 2) / 2
            return (
              <g key={d.month} onMouseEnter={() => setHover(i)} onMouseLeave={() => setHover(null)}>
                <rect x={gx} y={padT} width={groupW} height={plotH} fill={hover === i ? '#f1f5f9' : 'transparent'} />
                {series.map((s, j) => (
                  <path key={s.key} d={bar(start + j * (barW + 2), d[s.key] || 0)} fill={s.color} />
                ))}
                <text x={gx + groupW / 2} y={H - 8} textAnchor="middle" className="fill-slate-500 text-[11px]">{d.month.split(' ')[0]}</text>
              </g>
            )
          })}
        </svg>
        {hover !== null && (
          <div className="pointer-events-none absolute top-2 z-10 -translate-x-1/2 rounded-lg border border-slate-200 bg-white px-3 py-2 text-xs shadow-lg"
            style={{ left: `${((padL + (hover + 0.5) * groupW) / W) * 100}%` }}>
            <p className="mb-1 font-semibold text-slate-900">{data[hover].month}</p>
            {series.map((s) => (
              <p key={s.key} className="flex items-center gap-2 text-slate-600">
                <span className="size-2 rounded-sm" style={{ background: s.color }} />{s.label}
                <span className="ml-auto pl-3 font-semibold text-slate-900">{data[hover][s.key]}</span>
              </p>
            ))}
          </div>
        )}
      </div>
      <table className="sr-only">
        <caption>{title}</caption>
        <thead><tr><th>Month</th>{series.map((s) => <th key={s.key}>{s.label}</th>)}</tr></thead>
        <tbody>{data.map((d) => <tr key={d.month}><td>{d.month}</td>{series.map((s) => <td key={s.key}>{d[s.key]}</td>)}</tr>)}</tbody>
      </table>
    </figure>
  )
}
