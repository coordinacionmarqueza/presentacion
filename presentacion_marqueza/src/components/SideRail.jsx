import { useEffect, useRef, useState } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { navItems, sections } from '../content'
import { scrollToSection, prefersReducedMotion } from '../hooks/useSmoothScroll'

gsap.registerPlugin(ScrollTrigger)

/**
 * Elemento firma: el "hilo dorado".
 * Navegación lateral izquierda cuyo trazo vertical se rellena con el
 * progreso de lectura; cada nodo es un capítulo navegable.
 * En móvil se convierte en una barra de progreso superior.
 */
export default function SideRail() {
  const [active, setActive] = useState(navItems[0].id)
  const fillRef = useRef(null)
  const topFillRef = useRef(null)
  const [counter, setCounter] = useState(1)

  useEffect(() => {
    // progreso global → hilo + barra superior
    const st = ScrollTrigger.create({
      trigger: document.body,
      start: 'top top',
      end: 'bottom bottom',
      onUpdate: (self) => {
        const p = self.progress * 100
        if (fillRef.current) fillRef.current.style.height = `${p}%`
        if (topFillRef.current) topFillRef.current.style.width = `${p}%`
      },
    })

    // sección activa (para dots y contador global)
    const triggers = sections.map((s, i) =>
      ScrollTrigger.create({
        trigger: `#${s.id}`,
        start: 'top center',
        end: 'bottom center',
        onToggle: (self) => {
          if (!self.isActive) return
          setCounter(i + 1)
          setActive(s.parent || s.id)
        },
      })
    )
    return () => {
      st.kill()
      triggers.forEach((t) => t.kill())
    }
  }, [])

  useEffect(() => {
    if (prefersReducedMotion()) return
    gsap.fromTo(
      '[data-rail-item]',
      { opacity: 0, x: -14 },
      { opacity: 1, x: 0, stagger: 0.07, duration: 0.7, delay: 1.2, ease: 'power3.out' }
    )
  }, [])

  return (
    <>
      {/* barra superior (móvil) */}
      <div className="fixed top-0 left-0 right-0 z-50 h-[2px] bg-white/5 lg:hidden">
        <div
          ref={topFillRef}
          className="h-full w-0 bg-gradient-to-r from-gold-deep via-gold to-gold-bright shadow-[0_0_10px_rgba(220,178,100,0.7)]"
        />
      </div>

      {/* contador */}
      <div className="fixed top-4 right-4 sm:top-6 sm:right-8 z-50 rounded-full border border-gold/20 bg-noir/60 px-4 py-1.5 font-util text-[0.68rem] tracking-micro text-muted backdrop-blur-md">
        <span className="text-gold">{String(counter).padStart(2, '0')}</span>
        <span className="mx-1 opacity-50">/</span>
        {String(sections.length).padStart(2, '0')}
      </div>

      {/* hilo dorado (desktop) */}
      <nav
        aria-label="Secciones del manual"
        className="fixed left-8 top-1/2 z-50 hidden -translate-y-1/2 lg:block"
      >
        <div className="relative flex flex-col gap-7 pl-5">
          {/* trazo */}
          <div className="absolute left-0 top-1 bottom-1 w-px bg-gold/15">
            <div
              ref={fillRef}
              className="w-px bg-gradient-to-b from-gold-deep via-gold to-gold-bright shadow-[0_0_8px_rgba(220,178,100,0.8)]"
              style={{ height: '0%' }}
            />
          </div>

          {navItems.map((item) => {
            const isActive = active === item.id
            return (
              <button
                key={item.id}
                data-rail-item
                onClick={() => scrollToSection(item.id)}
                aria-current={isActive ? 'true' : undefined}
                className="group relative flex items-center gap-3 text-left"
              >
                <span
                  className={`h-[7px] w-[7px] rounded-full transition-all duration-500 ${
                    isActive
                      ? 'scale-125 bg-gold shadow-[0_0_12px_rgba(220,178,100,0.9)]'
                      : 'bg-gold/25 group-hover:bg-gold/60'
                  }`}
                />
                <span
                  className={`font-util text-[0.66rem] uppercase tracking-micro transition-all duration-500 ${
                    isActive
                      ? 'translate-x-0 text-gold-bright opacity-100'
                      : '-translate-x-1 text-muted opacity-0 group-hover:translate-x-0 group-hover:opacity-70'
                  }`}
                >
                  {item.nav}
                </span>
              </button>
            )
          })}
        </div>
      </nav>
    </>
  )
}
