import Header from './components/Header.jsx'
import Footer from './components/Footer.jsx'
import Reveal from './components/Reveal.jsx'

import Hero from './sections/Hero.jsx'
import ImpactStatement from './sections/ImpactStatement.jsx'
import Solutions from './sections/Solutions.jsx'
import Projects from './sections/Projects.jsx'
import About from './sections/About.jsx'
import Process from './sections/Process.jsx'
import Technologies from './sections/Technologies.jsx'
import CTA from './sections/CTA.jsx'
import Contact from './sections/Contact.jsx'

export default function App() {
  return (
    <div className="min-h-screen flex flex-col overflow-x-hidden">
      <Header />

      <main className="flex-1">
        <Hero />

        <Reveal>
          <ImpactStatement />
        </Reveal>

        <Reveal>
          <Solutions />
        </Reveal>

        <Reveal>
          <Projects />
        </Reveal>

        <Reveal>
          <About />
        </Reveal>

        <Reveal>
          <Process />
        </Reveal>

        <Reveal>
          <Technologies />
        </Reveal>

        <Reveal>
          <CTA />
        </Reveal>

        <Reveal>
          <Contact />
        </Reveal>
      </main>

      <Footer />
    </div>
  )
}
