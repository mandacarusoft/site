import SectionHeading from '../components/SectionHeading.jsx'
import ProjectCard from '../components/ProjectCard.jsx'
import { projects } from '../data/projects.js'

export default function Projects() {
  return (
    <section id="projetos" className="section-pad bg-sand-100/60">
      <div className="content-wrap">
        <SectionHeading
          title="Projetos que estamos construindo"
          description="Uma amostra do que estamos desenvolvendo neste momento."
        />

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {projects.map((project) => (
            <ProjectCard key={project.title} {...project} />
          ))}
        </div>
      </div>
    </section>
  )
}
