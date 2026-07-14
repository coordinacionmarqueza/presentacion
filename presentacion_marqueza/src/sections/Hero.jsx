import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { prefersReducedMotion, scrollToSection } from '../hooks/useSmoothScroll'

export default function Hero({ data }) {
  const ref = useRef(null)

  useEffect(() => {
    if (prefersReducedMotion()) return
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ defaults: { ease: 'power3.out' } })
      tl.fromTo(
        '[data-hero-letter]',
        { opacity: 0, y: 60, rotateX: -55 },
        { opacity: 1, y: 0, rotateX: 0, duration: 1.1, stagger: 0.055 }
      )
        .fromTo(
          '[data-hero-rule]',
          { scaleX: 0 },
          { scaleX: 1, duration: 1, ease: 'power2.inOut' },
          '-=0.6'
        )
        .fromTo(
          '[data-hero-fade]',
          { opacity: 0, y: 22 },
          { opacity: 1, y: 0, duration: 0.9, stagger: 0.14 },
          '-=0.55'
        )
      gsap.to('[data-hero-cue]', {
        y: 8,
        repeat: -1,
        yoyo: true,
        duration: 1.1,
        ease: 'sine.inOut',
        delay: 2,
      })
    }, ref)
    return () => ctx.revert()
  }, [])

  return (
    <section
      id={data.id}
      ref={ref}
      className="relative flex min-h-screen w-full flex-col items-center justify-center px-6 text-center"
    >
      <p
        data-hero-fade
        className="mb-8 rounded-full border border-gold/25 bg-noir/50 px-5 py-2 font-util text-[0.65rem] uppercase tracking-micro text-muted backdrop-blur-md"
      >
        {data.badge}
      </p>

      <h1
        aria-label={data.brand}
        className="font-display text-[13.5vw] font-light leading-[0.95] sm:text-[10vw] lg:text-[8.5rem]"
        style={{ perspective: '600px' }}
      >
        {data.brand.split('').map((ch, i) => (
          <span key={i} data-hero-letter className="inline-block text-gilded">
            {ch}
          </span>
        ))}
      </h1>

      <div
        data-hero-rule
        className="my-8 h-px w-40 origin-center bg-gradient-to-r from-transparent via-gold to-transparent sm:w-64"
      />

      <h2
        data-hero-fade
        className="font-display text-2xl font-light italic text-cream sm:text-3xl"
      >
        {data.title}
      </h2>
      <p data-hero-fade className="mt-4 max-w-md text-sm font-light text-muted sm:text-base">
        {data.subtitle}
      </p>

      <button
        data-hero-fade
        data-hero-cue
        onClick={() => scrollToSection('domingos')}
        className="group absolute bottom-10 flex flex-col items-center gap-3 font-util text-[0.65rem] uppercase tracking-micro text-muted transition-colors hover:text-gold"
      >
        {data.cue}
        <span className="block h-10 w-px bg-gradient-to-b from-gold/70 to-transparent transition-all group-hover:h-14" />
      </button>
    </section>
  )
}
