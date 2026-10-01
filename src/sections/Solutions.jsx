import SectionHeading from '../components/SectionHeading.jsx'
import SolutionCard from '../components/SolutionCard.jsx'
import { solutions } from '../data/solutions.js'

export default function Solutions() {
  return (
    <section id="solucoes" className="section-pad">
      <div className="content-wrap">
        <SectionHeading
          title="O que podemos construir juntos"
          description="Soluções sob medida para cada etapa do seu produto digital."
        />

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {solutions.map((item) => (
            <SolutionCard key={item.title} {...item} />
          ))}
        </div>
      </div>
    </section>
  )
}
