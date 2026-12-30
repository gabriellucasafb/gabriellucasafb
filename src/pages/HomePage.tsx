import { About } from '../sections/About'
import { Hero } from '../sections/Hero'
import { OtherProjects } from '../sections/OtherProjects'
import { Process } from '../sections/Process'
import { Projects } from '../sections/Projects'

export function HomePage() {
  return (
    <>
      <Hero />
      <Process />
      <Projects />
      <OtherProjects />
      <About />
    </>
  )
}
