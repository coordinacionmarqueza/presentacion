import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import Section from '../components/Section'
import { Eyebrow, GlassCard, Icon, RichText } from '../components/Primitives'
import { prefersReducedMotion } from '../hooks/useSmoothScroll'

gsap.registerPlugin(ScrollTrigger)

/* ============================================================
   POLICY — título editorial + tarjetas glass con iconos
============================================================ */
export function Policy({ data }) {
  return (
    <Section id={data.id} numeral={data.chapter}>
      <Eyebrow chapter={data.chapter}>{data.eyebrow}</Eyebrow>

      <h2 className="mt-6 font-display font-light leading-[1.02]">
        {data.titleTop && (
          <span data-reveal className="block text-xl text-muted sm:text-3xl">
            {data.titleTop}
          </span>
        )}
        <span
          data-reveal
          className="text-gilded block text-4xl sm:text-6xl lg:text-7xl"
        >
          {data.titleMain}
        </span>
      </h2>

      {data.highlight && (
        <GlassCard className="mt-10 flex flex-col items-start gap-2 p-6 sm:flex-row sm:items-baseline sm:gap-6 sm:p-8" >
          <div data-reveal className="font-display text-5xl font-light text-gold-bright sm:text-6xl">
            {data.highlight.value}
          </div>
          <p data-reveal className="max-w-sm text-sm font-light leading-relaxed text-muted">
            {data.highlight.label}
          </p>
        </GlassCard>
      )}

      <div className="mt-10 grid gap-4 sm:grid-cols-2">
        {data.items.map((item, i) => (
          <div key={i} data-reveal>
            <GlassCard className="flex h-full items-start gap-4 p-5 sm:p-6">
              <span className="mt-0.5 flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-gold/25 bg-gold/5 text-gold">
                <Icon name={item.icon} className="h-5 w-5" />
              </span>
              <p className="text-[0.94rem] font-light leading-relaxed text-cream/90">
                <RichText text={item.text} />
              </p>
            </GlassCard>
          </div>
        ))}
      </div>

      {data.tags && (
        <div data-reveal className="mt-8 flex flex-wrap gap-3">
          {data.tags.map((t) => (
            <span
              key={t}
              className="rounded-full border border-gold/25 bg-noir/40 px-4 py-1.5 font-util text-[0.68rem] uppercase tracking-micro text-gold-bright/90 backdrop-blur-sm"
            >
              {t}
            </span>
          ))}
        </div>
      )}

      {data.footnote && (
        <p data-reveal className="mt-8 max-w-2xl border-l border-gold/40 pl-4 text-sm font-light italic leading-relaxed text-muted">
          {data.footnote}
        </p>
      )}
    </Section>
  )
}

/* ============================================================
   CHAPTER — divisor de capítulo a pantalla completa
============================================================ */
export function Chapter({ data }) {
  return (
    <Section id={data.id} numeral={data.chapter} className="text-center">
      <div className="flex flex-col items-center">
        <Eyebrow>{data.eyebrow}</Eyebrow>
        <h2
          data-reveal
          className="text-gilded mt-8 font-display text-5xl font-light leading-[1.05] sm:text-7xl lg:text-8xl"
        >
          {data.title}
        </h2>
        <div data-reveal className="mt-10 h-px w-32 bg-gradient-to-r from-transparent via-gold to-transparent sm:w-56" />
      </div>
    </Section>
  )
}

/* ============================================================
   STEPS — línea de tiempo vertical con trazo que se dibuja
============================================================ */
export function Steps({ data }) {
  const lineRef = useRef(null)
  const rootRef = useRef(null)

  useEffect(() => {
    if (prefersReducedMotion()) return
    const ctx = gsap.context(() => {
      gsap.fromTo(
        lineRef.current,
        { scaleY: 0 },
        {
          scaleY: 1,
          ease: 'none',
          transformOrigin: 'top',
          scrollTrigger: {
            trigger: rootRef.current,
            start: 'top 55%',
            end: 'bottom 65%',
            scrub: 0.5,
          },
        }
      )
    }, rootRef)
    return () => ctx.revert()
  }, [])

  return (
    <Section id={data.id}>
      <div ref={rootRef}>
        <Eyebrow>{data.eyebrow}</Eyebrow>
        <h2 data-reveal className="text-gilded mt-6 font-display text-4xl font-light sm:text-6xl">
          {data.titleMain}
        </h2>

        <div className="relative mt-12 pl-10 sm:pl-14">
          <div className="absolute left-[15px] top-2 bottom-2 w-px bg-gold/15 sm:left-[19px]">
            <div
              ref={lineRef}
              className="h-full w-px scale-y-0 bg-gradient-to-b from-gold-bright via-gold to-gold-deep shadow-[0_0_10px_rgba(220,178,100,0.7)]"
            />
          </div>

          <ol className="space-y-8">
            {data.steps.map((step, i) => (
              <li key={i} data-reveal className="relative">
                <span className="absolute -left-10 top-0 flex h-8 w-8 items-center justify-center rounded-full border border-gold/40 bg-noir font-util text-xs text-gold sm:-left-14 sm:h-10 sm:w-10 sm:text-sm">
                  {i + 1}
                </span>
                <GlassCard className="p-5 sm:p-6">
                  <p className="text-[0.95rem] font-light leading-relaxed text-cream/90">
                    <RichText text={step} />
                  </p>
                </GlassCard>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </Section>
  )
}

/* ============================================================
   EXAMPLE — cifras que cuentan hacia arriba al entrar
============================================================ */
const fmt = (n) => '$' + Math.round(n).toLocaleString('es-CO')

function CountUp({ value, className }) {
  const ref = useRef(null)
  useEffect(() => {
    const el = ref.current
    if (prefersReducedMotion()) {
      el.textContent = fmt(value)
      return
    }
    el.textContent = fmt(0)
    const obj = { v: 0 }
    const tween = gsap.to(obj, {
      v: value,
      duration: 1.6,
      ease: 'power2.out',
      onUpdate: () => (el.textContent = fmt(obj.v)),
      scrollTrigger: { trigger: el, start: 'top 80%' },
    })
    return () => tween.kill()
  }, [value])
  return <span ref={ref} className={className} />
}

export function Example({ data }) {
  const rows = [
    { ...data.bruto, sign: null, tone: 'text-cream' },
    { ...data.retencion, sign: '−', tone: 'text-gold' },
    { ...data.neto, sign: '=', tone: 'text-gold-bright' },
  ]
  return (
    <Section id={data.id}>
      <Eyebrow>{data.eyebrow}</Eyebrow>
      <h2 data-reveal className="text-gilded mt-6 font-display text-4xl font-light sm:text-6xl">
        {data.titleMain}
      </h2>

      <div className="mt-12 flex flex-col items-stretch gap-4 lg:flex-row lg:items-center">
        {rows.map((row, i) => (
          <div key={row.label} data-reveal className="flex flex-1 items-center gap-4 lg:block">
            {row.sign && (
              <span className="font-display text-4xl font-light text-gold/70 lg:mb-2 lg:block lg:text-center">
                {row.sign}
              </span>
            )}
            <GlassCard className="flex-1 p-6 text-center sm:p-8">
              <p className="font-util text-[0.65rem] uppercase tracking-micro text-muted">
                {row.label}
              </p>
              <CountUp
                value={row.value}
                className={`mt-3 block font-display text-3xl font-light sm:text-4xl ${row.tone}`}
              />
              <p className="mt-2 text-xs font-light text-muted">{row.caption}</p>
            </GlassCard>
          </div>
        ))}
      </div>

      <p data-reveal className="mt-10 max-w-2xl border-l border-gold/40 pl-4 text-sm font-light leading-relaxed text-cream/85">
        <RichText text={data.note} />
      </p>
      <p data-reveal className="mt-4 text-xs font-light italic text-muted">
        {data.disclaimer}
      </p>
    </Section>
  )
}

/* ============================================================
   SCHEDULE — cronograma quincenal con fechas protagonistas
============================================================ */
export function Schedule({ data }) {
  return (
    <Section id={data.id}>
      <Eyebrow>{data.eyebrow}</Eyebrow>
      <h2 data-reveal className="text-gilded mt-6 font-display text-4xl font-light sm:text-6xl">
        {data.titleMain}
      </h2>

      <div className="mt-12 grid gap-6 md:grid-cols-2">
        {data.periods.map((p) => (
          <div key={p.name} data-reveal>
            <GlassCard className="p-8 sm:p-10">
              <p className="font-util text-[0.68rem] uppercase tracking-micro text-gold">
                {p.name}
              </p>
              <p className="mt-2 text-sm font-light text-muted">{p.range}</p>
              <div className="hairline my-6" />
              <p className="text-xs font-light uppercase tracking-micro text-muted">Se paga el</p>
              <p className="font-display text-7xl font-light leading-none text-gold-bright sm:text-8xl">
                {p.payDay}
              </p>
              <p className="mt-2 text-sm font-light text-muted">{p.payLabel}</p>
            </GlassCard>
          </div>
        ))}
      </div>

      <p data-reveal className="mt-10 border-l border-gold/40 pl-4 text-sm font-light italic text-muted">
        {data.footnote}
      </p>
    </Section>
  )
}

/* ============================================================
   OUTRO — cierre
============================================================ */
export function Outro({ data }) {
  return (
    <Section id={data.id} className="text-center">
      <div className="flex flex-col items-center">
        <h2
          data-reveal
          className="text-gilded font-display text-6xl font-light italic sm:text-8xl"
        >
          {data.title}
        </h2>
        <p data-reveal className="mt-8 max-w-md text-base font-light leading-relaxed text-muted">
          {data.text}
        </p>
        <div data-reveal className="mt-12 h-px w-32 bg-gradient-to-r from-transparent via-gold to-transparent" />
        <p data-reveal className="mt-6 font-util text-[0.65rem] uppercase tracking-micro text-muted">
          {data.badge}
        </p>
      </div>
    </Section>
  )
}
