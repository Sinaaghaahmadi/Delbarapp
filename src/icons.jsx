export function Logo({ size = 28, className }) {
  return (
    <img src="/logo.svg" width={size} height={size * 1.1} alt="پادشارژ" className={className} />
  )
}

export function Skyline({ variant = 'light', className = '' }) {
  const stroke = variant === 'dark' ? '#2F3542' : variant === 'night' ? '#9BB4C8' : '#2D9CDB'
  const fill = variant === 'night' ? '#30475E' : 'none'
  const win = '#F2C94C'
  const buildings = [
    { x: 0, w: 46, h: 70, win: [1, 0, 1, 1, 0, 1] },
    { x: 50, w: 36, h: 98, win: [1, 1, 0, 1, 1, 0, 1, 1] },
    { x: 90, w: 54, h: 80, win: [0, 1, 1, 0, 1, 1] },
    { x: 148, w: 40, h: 110, win: [1, 0, 1, 1, 0, 1, 1, 0] },
    { x: 192, w: 58, h: 74, win: [1, 1, 0, 1, 0, 1] },
    { x: 254, w: 34, h: 92, win: [0, 1, 1, 0, 1, 1] },
    { x: 292, w: 48, h: 84, win: [1, 0, 1, 1, 1, 0] },
    { x: 344, w: 42, h: 104, win: [1, 1, 0, 1, 0, 1, 1] },
  ]
  return (
    <svg className={`skyline-svg ${className}`} viewBox="0 0 390 140" preserveAspectRatio="xMidYMax meet">
      {buildings.map((b, i) => {
        const y = 140 - b.h
        return (
          <g key={i}>
            <rect
              x={b.x}
              y={y}
              width={b.w}
              height={b.h}
              rx="8"
              fill={fill}
              stroke={stroke}
              strokeWidth="1.6"
            />
            {b.win.map((on, wi) => {
              const cols = 2
              const col = wi % cols
              const row = Math.floor(wi / cols)
              return (
                <rect
                  key={wi}
                  x={b.x + 8 + col * 14}
                  y={y + 10 + row * 14}
                  width="7"
                  height="7"
                  rx="1.2"
                  fill={on ? win : variant === 'night' ? '#1b2a38' : 'transparent'}
                  stroke={on ? 'none' : stroke}
                  strokeWidth="0.8"
                  opacity={on ? 0.95 : 0.35}
                />
              )
            })}
          </g>
        )
      })}
    </svg>
  )
}

export function SignalIcon() {
  return (
    <svg width="16" height="12" viewBox="0 0 16 12" fill="currentColor">
      <rect x="0" y="8" width="2.4" height="4" rx="0.5" />
      <rect x="4.2" y="5.5" width="2.4" height="6.5" rx="0.5" />
      <rect x="8.4" y="3" width="2.4" height="9" rx="0.5" />
      <rect x="12.6" y="0" width="2.4" height="12" rx="0.5" opacity="0.35" />
    </svg>
  )
}

export function WifiIcon() {
  return (
    <svg width="15" height="12" viewBox="0 0 15 12" fill="none" stroke="currentColor" strokeWidth="1.5">
      <path d="M1 4.2C3.4 1.9 11.6 1.9 14 4.2" strokeLinecap="round" />
      <path d="M3.2 6.6C4.8 5.2 10.2 5.2 11.8 6.6" strokeLinecap="round" />
      <circle cx="7.5" cy="9.6" r="1.15" fill="currentColor" stroke="none" />
    </svg>
  )
}

export function BatteryIcon() {
  return (
    <svg width="22" height="12" viewBox="0 0 22 12">
      <rect x="0.6" y="1" width="18.5" height="10" rx="2.2" fill="none" stroke="currentColor" strokeWidth="1.2" />
      <rect x="2.2" y="2.6" width="13.2" height="6.8" rx="1" fill="currentColor" />
      <path d="M20.2 4.2v3.6c.9-.4.9-3.2 0-3.6z" fill="currentColor" />
    </svg>
  )
}
