import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { prefersReducedMotion } from '../hooks/useSmoothScroll'

gsap.registerPlugin(ScrollTrigger)

/**
 * Fondo dinámico: dos orbes dorados desenfocados que se desplazan
 * según el progreso global del scroll + grano sutil.
 */
export default function Backdrop() {
  const orbA = useRef(null)
  const orbB = useRef(null)

  useEffect(() => {
    if (prefersReducedMotion()) return

    const st = ScrollTrigger.create({
      trigger: document.body,
      start: 'top top',
      end: 'bottom bottom',
      onUpdate: (self) => {
        const p = self.progress
        gsap.to(orbA.current, {
          xPercent: -20 + p * 55,
          yPercent: -10 + p * 45,
          scale: 1 + p * 0.35,
          duration: 0.6,
          overwrite: 'auto',
          ease: 'power1.out',
        })
        gsap.to(orbB.current, {
          xPercent: 25 - p * 60,
          yPercent: 30 - p * 50,
          scale: 1.15 - p * 0.25,
          duration: 0.6,
          overwrite: 'auto',
          ease: 'power1.out',
        })
      },
    })
    return () => st.kill()
  }, [])

  return (
    <div className="fixed inset-0 -z-10 overflow-hidden" aria-hidden="true">
      {/* base */}
      <div className="absolute inset-0 bg-noir" />
      {/* orbes */}
      <div
        ref={orbA}
        className="absolute left-[8%] top-[6%] h-[55vmax] w-[55vmax] rounded-full opacity-[0.16]"
        style={{
          background:
            'radial-gradient(circle, rgba(220,178,100,0.9), rgba(143,107,36,0.25) 45%, transparent 70%)',
          filter: 'blur(70px)',
        }}
      />
      <div
        ref={orbB}
        className="absolute right-[2%] bottom-[4%] h-[48vmax] w-[48vmax] rounded-full opacity-[0.10]"
        style={{
          background:
            'radial-gradient(circle, rgba(246,227,172,0.85), rgba(143,107,36,0.2) 50%, transparent 72%)',
          filter: 'blur(80px)',
        }}
      />
      {/* viñeta */}
      <div
        className="absolute inset-0"
        style={{
          background:
            'radial-gradient(ellipse at 50% 50%, transparent 45%, rgba(6,6,5,0.65) 100%)',
        }}
      />
      {/* grano */}
      <div
        className="absolute inset-0 opacity-[0.05] mix-blend-overlay"
        style={{
          backgroundImage:
            "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='140' height='140'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='2' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E\")",
        }}
      />
    </div>
  )
}
