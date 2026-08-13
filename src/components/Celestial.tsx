import { useMemo } from 'react'

/** Deterministic pseudo-random so star fields don't reshuffle on every render. */
function seeded(seed: number) {
  let s = seed
  return () => {
    s = (s * 1664525 + 1013904223) % 4294967296
    return s / 4294967296
  }
}

type StarFieldProps = {
  count?: number
  seed?: number
  tone?: 'light' | 'dark'
  /** Vertical band, in %, to keep clear of text/portraits. */
  avoid?: [number, number]
  className?: string
}

export function StarField({
  count = 34,
  seed = 7,
  tone = 'dark',
  avoid,
  className = '',
}: StarFieldProps) {
  const stars = useMemo(() => {
    const rnd = seeded(seed)
    const out: { x: number; y: number; s: number; o: number; d: number; flare: boolean }[] = []
    let guard = 0
    while (out.length < count && guard < count * 12) {
      guard++
      const x = rnd() * 100
      const y = rnd() * 100
      if (avoid && x > 28 && x < 82 && y > avoid[0] && y < avoid[1]) continue
      out.push({
        x,
        y,
        s: 1 + rnd() * 2,
        o: 0.2 + rnd() * 0.45,
        d: 3 + rnd() * 5,
        flare: rnd() > 0.88,
      })
    }
    return out
  }, [count, seed, avoid])

  const color = tone === 'dark' ? '#FFFFFF' : '#DFF5FF'

  return (
    <div aria-hidden className={`pointer-events-none absolute inset-0 overflow-hidden ${className}`}>
      {stars.map((st, i) =>
        st.flare ? (
          <svg
            key={i}
            className="star absolute"
            style={{
              left: `${st.x}%`,
              top: `${st.y}%`,
              width: st.s * 9,
              height: st.s * 9,
              opacity: st.o + 0.2,
              // @ts-expect-error custom property
              '--star-op': st.o + 0.2,
              animation: `twinkle ${st.d * 1.6}s ease-in-out infinite`,
              transform: 'translate(-50%, -50%)',
            }}
            viewBox="0 0 24 24"
            fill="none"
          >
            <path
              d="M12 0c.6 7 4.4 11 12 12-7.6 1-11.4 5-12 12-.6-7-4.4-11-12-12 7.6-1 11.4-5 12-12Z"
              fill={color}
            />
          </svg>
        ) : (
          <span
            key={i}
            className="star absolute rounded-full"
            style={{
              left: `${st.x}%`,
              top: `${st.y}%`,
              width: st.s,
              height: st.s,
              background: color,
              opacity: st.o,
              // @ts-expect-error custom property
              '--star-op': st.o,
              animation: `twinkle ${st.d}s ease-in-out infinite`,
              filter: st.s > 2.4 ? 'blur(0.6px)' : undefined,
            }}
          />
        ),
      )}
    </div>
  )
}

type OrbitProps = {
  className?: string
  stroke?: string
  opacity?: number
  nodes?: boolean
  spin?: boolean
}

export function Orbit({
  className = '',
  stroke = '#FFFFFF',
  opacity = 0.3,
  nodes = true,
  spin = false,
}: OrbitProps) {
  return (
    <svg
      aria-hidden
      viewBox="0 0 600 600"
      className={`pointer-events-none absolute ${spin ? 'animate-orbit' : ''} ${className}`}
      style={{ opacity }}
      fill="none"
    >
      <ellipse
        cx="300"
        cy="300"
        rx="290"
        ry="150"
        stroke={stroke}
        strokeWidth="1.25"
        transform="rotate(-24 300 300)"
      />
      {nodes && (
        <>
          <circle cx="55" cy="405" r="3.5" fill={stroke} />
          <circle cx="545" cy="195" r="2.5" fill={stroke} />
        </>
      )}
    </svg>
  )
}

/** The single planetary curve — homepage hero only. */
export function PlanetCurve({ className = '' }: { className?: string }) {
  return (
    <div aria-hidden className={`pointer-events-none absolute ${className}`}>
      <div
        className="rounded-full"
        style={{
          width: '100%',
          height: '100%',
          background:
            'radial-gradient(circle at 32% 26%, #087EEA 0%, #031B55 42%, #03102D 78%)',
          boxShadow:
            '0 0 90px 12px rgba(31,168,224,.38), inset 6px 8px 60px rgba(189,235,255,.28)',
          border: '1px solid rgba(189,235,255,.35)',
        }}
      />
    </div>
  )
}

export function Glow({
  color = 'rgba(31,168,224,.38)',
  blur = 90,
  size = 420,
  className = '',
}: {
  color?: string
  blur?: number
  size?: number
  className?: string
}) {
  return (
    <div
      aria-hidden
      className={`pointer-events-none absolute rounded-full ${className}`}
      style={{ width: size, height: size, background: color, filter: `blur(${blur}px)` }}
    />
  )
}
