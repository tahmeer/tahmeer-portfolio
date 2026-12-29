import {
  Contact,
  Experience,
  Hero,
  ImpactHighlights,
  Philosophy,
  Projects,
  Skills,
  Summary,
} from '../components/sections'

export function HomePage() {
  return (
    <>
      <Hero />
      <ImpactHighlights />
      <Summary />
      <Skills />
      <Experience />
      <Projects />
      <Philosophy />
      <Contact />
    </>
  )
}
