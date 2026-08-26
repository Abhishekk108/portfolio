import { projects } from '../data/portfolioData'
import ProjectCard from './ProjectCard'
import useScrollReveal from '../hooks/useScrollReveal'
import '../styles/projects.css'

export default function Projects() {
  const ref = useScrollReveal()

  return (
    <section id="projects" className="projects">
      <div className="container">
        <div className="projects-content" ref={ref}>
          <h2 className="section-title">
            <span className="title-number">02.</span> Featured Projects
          </h2>

          <div className="projects-grid">
            {projects.map((project) => (
              <ProjectCard key={project.id} project={project} />
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
