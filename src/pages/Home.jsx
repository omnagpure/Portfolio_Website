import Hero from '../sections/Hero'
import About from '../sections/About'
import Skills from '../sections/Skills'
import Projects from '../sections/Projects'
import Education from '../sections/Education'
import Certifications from '../sections/Certifications'
import Experience from '../sections/Experience'
import Learning from '../sections/Learning'
import Contact from '../sections/Contact'
import { useSeo } from '../lib/seo'

export default function Home() {
  useSeo()
  return (
    <>
      <Hero />
      <About />
      <Skills />
      <Projects />
      <Education />
      <Certifications />
      <Experience />
      <Learning />
      <Contact />
    </>
  )
}
