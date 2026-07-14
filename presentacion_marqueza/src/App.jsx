import { useSmoothScroll } from './hooks/useSmoothScroll'
import { sections } from './content'
import Backdrop from './components/Backdrop'
import SideRail from './components/SideRail'
import Hero from './sections/Hero'
import { Policy, Chapter, Steps, Example, Schedule, Outro } from './sections/Blocks'

const renderers = {
  hero: Hero,
  policy: Policy,
  chapter: Chapter,
  steps: Steps,
  example: Example,
  schedule: Schedule,
  outro: Outro,
}

export default function App() {
  useSmoothScroll()

  return (
    <>
      <Backdrop />
      <SideRail />
      <main>
        {sections.map((s) => {
          const Renderer = renderers[s.type]
          return Renderer ? <Renderer key={s.id} data={s} /> : null
        })}
      </main>
    </>
  )
}
