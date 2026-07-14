# Manual Interno — Marqueza

Experiencia web premium (React + Vite + TailwindCSS + GSAP ScrollTrigger + Lenis) que presenta las políticas internas, la retención en la fuente y el cronograma de pagos del estudio.

## Desarrollo local

```bash
npm install
npm run dev
```

## Build de producción

```bash
npm run build   # genera /dist
npm run preview # previsualiza el build
```

## Despliegue en Vercel

1. Sube este proyecto a un repositorio de GitHub.
2. En Vercel: **Add New → Project → Import** el repositorio.
3. Vercel detecta Vite automáticamente (Build: `npm run build`, Output: `dist`). No necesitas configurar nada más.
4. Deploy.

También puedes desplegar sin repositorio con la CLI: `npx vercel`.

## Estructura

- `src/content.js` — todo el contenido editable del manual (textos, pasos, fechas).
- `src/components/` — componentes reutilizables (GlassCard, SideRail, Eyebrow, etc.).
- `src/sections/` — renderizadores por tipo de sección (hero, política, capítulo, pasos, ejemplo, cronograma, cierre).
- `src/hooks/useSmoothScroll.js` — integración Lenis + GSAP ScrollTrigger (respeta `prefers-reduced-motion`).
