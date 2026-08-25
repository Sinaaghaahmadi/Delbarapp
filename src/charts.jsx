import { faDigits } from './utils'

export function GroupedBarChart({ labels, series, height = 200 }) {
  const w = 340
  const h = height
  const pad = { t: 12, r: 8, b: 24, l: 8 }
  const max = Math.max(...series.flatMap((s) => s.data), 1)
  const n = labels.length
  const gw = (w - pad.l - pad.r) / n
  const barW = Math.min(8, (gw - 8) / series.length)

  return (
    <div className="chart" style={{ height }}>
      <svg viewBox={`0 0 ${w} ${h}`} preserveAspectRatio="none">
        {labels.map((lab, i) => {
          const x0 = pad.l + i * gw + gw / 2
          return (
            <g key={lab}>
              {series.map((s, si) => {
                const val = s.data[i]
                const bh = ((h - pad.t - pad.b) * val) / max
                const x = x0 - (series.length * (barW + 2)) / 2 + si * (barW + 2)
                const y = h - pad.b - bh
                return (
                  <rect
                    key={s.key}
                    x={x}
                    y={y}
                    width={barW}
                    height={bh}
                    rx="2"
                    fill={s.color}
                    style={{ transformOrigin: `${x + barW / 2}px ${h - pad.b}px`, animation: `growY .6s ${i * 50}ms ease both` }}
                  />
                )
              })}
              <text x={x0} y={h - 6} textAnchor="middle" fontSize="9" fill="currentColor" opacity="0.55">
                {lab.slice(0, 3)}
              </text>
            </g>
          )
        })}
      </svg>
      <style>{`@keyframes growY { from { transform: scaleY(0); } to { transform: scaleY(1); } }`}</style>
    </div>
  )
}

export function AreaChart({ data, color = '#2D9CDB', labels }) {
  const w = 340
  const h = 170
  const pad = { t: 16, r: 8, b: 24, l: 8 }
  const max = Math.max(...data, 1)
  const step = (w - pad.l - pad.r) / (data.length - 1)
  const pts = data.map((v, i) => {
    const x = pad.l + i * step
    const y = pad.t + (1 - v / max) * (h - pad.t - pad.b)
    return [x, y]
  })
  const line = pts.map((p, i) => `${i ? 'L' : 'M'}${p[0]},${p[1]}`).join(' ')
  const area = `${line} L${pts[pts.length - 1][0]},${h - pad.b} L${pts[0][0]},${h - pad.b} Z`

  return (
    <div className="chart" style={{ height: 180 }}>
      <svg viewBox={`0 0 ${w} ${h}`}>
        <defs>
          <linearGradient id="ag" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor={color} stopOpacity="0.28" />
            <stop offset="100%" stopColor={color} stopOpacity="0.02" />
          </linearGradient>
        </defs>
        <path d={area} fill="url(#ag)" />
        <path d={line} fill="none" stroke={color} strokeWidth="2.4" strokeLinejoin="round" />
        {pts.map((p, i) => (
          <circle key={i} cx={p[0]} cy={p[1]} r="3.2" fill="#fff" stroke={color} strokeWidth="2" />
        ))}
        {labels?.map((lab, i) => (
          <text key={lab} x={pts[i][0]} y={h - 6} textAnchor="middle" fontSize="9" fill="currentColor" opacity="0.55">
            {lab.slice(0, 3)}
          </text>
        ))}
      </svg>
    </div>
  )
}

export function LineChart({ labels, series }) {
  const w = 340
  const h = 180
  const pad = { t: 14, r: 8, b: 24, l: 8 }
  const max = Math.max(...series.flatMap((s) => s.data), 1)
  const step = (w - pad.l - pad.r) / (labels.length - 1)

  return (
    <div className="chart" style={{ height: 190 }}>
      <svg viewBox={`0 0 ${w} ${h}`}>
        {series.map((s) => {
          const pts = s.data.map((v, i) => {
            const x = pad.l + i * step
            const y = pad.t + (1 - v / max) * (h - pad.t - pad.b)
            return `${x},${y}`
          })
          return (
            <g key={s.key}>
              <polyline
                points={pts.join(' ')}
                fill="none"
                stroke={s.color}
                strokeWidth="2.2"
                strokeLinejoin="round"
                strokeLinecap="round"
              />
              {pts.map((p, i) => {
                const [x, y] = p.split(',')
                return <circle key={i} cx={x} cy={y} r="2.6" fill={s.color} />
              })}
            </g>
          )
        })}
        {labels.map((lab, i) => (
          <text key={lab} x={pad.l + i * step} y={h - 6} textAnchor="middle" fontSize="9" fill="currentColor" opacity="0.55">
            {lab.slice(0, 3)}
          </text>
        ))}
      </svg>
    </div>
  )
}

export function MiniStat({ label, value, sub }) {
  return (
    <div className="stat" style={{ minHeight: 64 }}>
      <div className="stat-label">{label}</div>
      <div className="stat-val" style={{ fontSize: 15 }}>
        {typeof value === 'number' ? faDigits(value) : value}
      </div>
      {sub && <div className="caption">{sub}</div>}
    </div>
  )
}
