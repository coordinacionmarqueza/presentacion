import { useCallback } from 'react'

/* ---------- Iconos (trazos finos, 1.5px, estilo lineal) ---------- */
const paths = {
  calendar: (
    <>
      <rect x="3" y="5" width="18" height="16" rx="2.5" />
      <path d="M3 10h18M8 3v4M16 3v4" />
    </>
  ),
  rest: <path d="M12 3a7 7 0 1 0 9 9 9 9 0 1 1-9-9Z" />,
  alert: (
    <>
      <path d="M12 3 2.5 20h19L12 3Z" />
      <path d="M12 10v4.5M12 17.5v.1" />
    </>
  ),
  star: (
    <path d="m12 3 2.7 5.7 6.3.8-4.6 4.3 1.2 6.2L12 17l-5.6 3 1.2-6.2L3 9.5l6.3-.8L12 3Z" />
  ),
  key: (
    <>
      <circle cx="8" cy="8" r="4.5" />
      <path d="m11.5 11.5 8 8M17 17l2.5-2.5M14.5 14.5 17 12" />
    </>
  ),
  clock: (
    <>
      <circle cx="12" cy="12" r="8.5" />
      <path d="M12 7v5l3.5 2" />
    </>
  ),
  team: (
    <>
      <circle cx="8.5" cy="9" r="3" />
      <circle cx="16.5" cy="10" r="2.4" />
      <path d="M3.5 19c.6-3 2.6-4.5 5-4.5s4.4 1.5 5 4.5M14.5 19c.4-2 1.6-3.2 3.3-3.4 1.3-.1 2.5.6 3.2 1.9" />
    </>
  ),
  sparkle: (
    <path d="M12 3c.6 4.2 2.8 6.4 7 7-4.2.6-6.4 2.8-7 7-.6-4.2-2.8-6.4-7-7 4.2-.6 6.4-2.8 7-7ZM19 15l.6 2.4L22 18l-2.4.6L19 21l-.6-2.4L16 18l2.4-.6L19 15Z" />
  ),
  health: (
    <path d="M12 20.5S3.5 15 3.5 9.2C3.5 6.3 5.7 4 8.5 4c1.5 0 2.8.7 3.5 1.8C12.7 4.7 14 4 15.5 4c2.8 0 5 2.3 5 5.2 0 5.8-8.5 11.3-8.5 11.3Z" />
  ),
  room: (
    <>
      <path d="M4 20V6.5L12 3l8 3.5V20" />
      <path d="M2.5 20h19M9.5 20v-5.5h5V20" />
    </>
  ),
  check: (
    <>
      <circle cx="12" cy="12" r="8.5" />
      <path d="m8 12.5 2.7 2.7L16.5 9" />
    </>
  ),
  coin: (
    <>
      <circle cx="12" cy="12" r="8.5" />
      <path d="M12 7.5v9M9.5 9.8c0-1 1.1-1.7 2.5-1.7s2.5.7 2.5 1.7-1 1.5-2.5 1.9-2.5.9-2.5 1.9 1.1 1.7 2.5 1.7 2.5-.7 2.5-1.7" />
    </>
  ),
  percent: (
    <>
      <path d="m6 18 12-12" />
      <circle cx="7.5" cy="7.5" r="2.3" />
      <circle cx="16.5" cy="16.5" r="2.3" />
    </>
  ),
  shield: (
    <>
      <path d="M12 3 5 6v5.5c0 4.4 3 7.6 7 9.5 4-1.9 7-5.1 7-9.5V6l-7-3Z" />
      <path d="m9 12 2.2 2.2L15.5 9.7" />
    </>
  ),
  gov: (
    <>
      <path d="M3.5 9.5 12 4l8.5 5.5M5 10v8M9.7 10v8M14.3 10v8M19 10v8M3 20.5h18" />
    </>
  ),
  doc: (
    <>
      <path d="M6 3h8l4 4v14H6V3Z" />
      <path d="M14 3v4h4M9 12h6M9 16h6" />
    </>
  ),
  handshake: (
    <path d="M2.5 8.5 7 6l5 2 5-2 4.5 2.5V15l-4 4-3.5-3.5M7 6l-4.5 2.5V15l4 4 5-5M12 8l-3.5 3.5a1.6 1.6 0 0 0 2.3 2.3L13 11.5" />
  ),
}

export function Icon({ name, className = '' }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      {paths[name] || paths.star}
    </svg>
  )
}

/* ---------- Eyebrow: etiqueta pequeña con hairline ---------- */
export function Eyebrow({ children, chapter }) {
  return (
    <div className="flex items-center gap-4" data-reveal>
      {chapter && (
        <span className="font-util text-xs tracking-micro text-gold/80">{chapter}</span>
      )}
      <span className="hairline w-10 sm:w-16" />
      <span className="font-util text-[0.68rem] sm:text-xs uppercase tracking-micro text-muted">
        {children}
      </span>
    </div>
  )
}

/* ---------- GlassCard con sheen que sigue el cursor ---------- */
export function GlassCard({ children, className = '', hover = true }) {
  const onMove = useCallback((e) => {
    const r = e.currentTarget.getBoundingClientRect()
    e.currentTarget.style.setProperty('--mx', `${e.clientX - r.left}px`)
    e.currentTarget.style.setProperty('--my', `${e.clientY - r.top}px`)
  }, [])

  return (
    <div
      onMouseMove={onMove}
      className={`glass rounded-2xl ${hover ? 'glass-hover' : ''} ${className}`}
    >
      {children}
    </div>
  )
}

/* ---------- RichText: convierte **negrita** en acento dorado ---------- */
export function RichText({ text }) {
  const parts = text.split(/\*\*(.+?)\*\*/g)
  return (
    <>
      {parts.map((p, i) =>
        i % 2 === 1 ? (
          <strong key={i} className="font-medium text-gold-bright">
            {p}
          </strong>
        ) : (
          <span key={i}>{p}</span>
        )
      )}
    </>
  )
}
