import { Code2 } from 'lucide-react'
import SectionHeading from '../components/SectionHeading.jsx'
import { technologies } from '../data/technologies.js'

export default function Technologies() {
  return (
    <section className="section-pad">
      <div className="content-wrap">
        <SectionHeading
          title="Tecnologias que utilizamos"
          description="Um conjunto sólido de ferramentas para construir soluções confiáveis."
        />

        <div className="flex flex-wrap gap-3">
          {technologies.map((tech) => (
            <span
              key={tech}
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-full border border-cactus-700/10 bg-white text-sm font-medium text-cactus-800 hover:border-sunset-500/40 transition-colors"
            >
              <Code2 size={14} className="text-sunset-500" />
              {tech}
            </span>
          ))}
        </div>
      </div>
    </section>
  )
}
