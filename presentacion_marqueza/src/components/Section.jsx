import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { prefersReducedMotion } from '../hooks/useSmoothScroll'

gsap.registerPlugin(ScrollTrigger)

/**
 * Sección a pantalla completa.
 * - Revela en cascada todo hijo marcado con [data-reveal].
 * - Si recibe `numeral`, dibuja un numeral gigante con parallax detrás.
 */
export default function Section({ id, numeral, children, className = '' }) {
  const ref = useRef(null)

  useEffect(() => {
    if (prefersReducedMotion()) return
    const ctx = gsap.context(() => {
      const items = ref.current.querySelectorAll('[data-reveal]')
      if (items.length) {
        gsap.fromTo(
          items,
          { opacity: 0, y: 46, filter: 'blur(6px)' },
          {
            opacity: 1,
            y: 0,
            filter: 'blur(0px)',
            duration: 1,
            stagger: 0.12,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: ref.current,
              start: 'top 62%',
              toggleActions: 'play none none reverse',
            },
          }
        )
      }
      const num = ref.current.querySelector('[data-numeral]')
      if (num) {
        gsap.fromTo(
          num,
          { yPercent: 18 },
          {
            yPercent: -18,
            ease: 'none',
            scrollTrigger: {
              trigger: ref.current,
              start: 'top bottom',
              end: 'bottom top',
              scrub: 0.6,
            },
          }
        )
      }
    }, ref)
    return () => ctx.revert()
  }, [])

  return (
    <section
      id={id}
      ref={ref}
      className={`relative flex min-h-screen w-full items-center overflow-hidden px-6 py-24 sm:px-12 lg:px-28 xl:px-36 ${className}`}
    >
      {numeral && (
        <span
          data-numeral
          aria-hidden="true"
          className="pointer-events-none absolute right-[-4%] top-1/2 -translate-y-1/2 select-none font-display text-[42vmin] font-light leading-none text-transparent opacity-[0.55]"
          style={{ WebkitTextStroke: '1px rgba(220,178,100,0.16)' }}
        >
          {numeral}
        </span>
      )}
      <div className="relative z-10 mx-auto w-full max-w-5xl">{children}</div>
    </section>
  )
}
