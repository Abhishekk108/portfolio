import { skillCategories, coursework } from '../data/portfolioData'
import useScrollReveal from '../hooks/useScrollReveal'
import '../styles/skills.css'

export default function Skills() {
  const ref = useScrollReveal()

  return (
    <section id="skills" className="skills">
      <div className="container">
        <div className="skills-content" ref={ref}>
          <h2 className="section-title">
            Skills & Technologies
          </h2>

          <div className="skills-layout">
            <div className="skills-grid">
              {skillCategories.map((category) => (
                <div key={category.label} className="skill-category">
                  <h3 className="category-label">{category.label}</h3>
                  <div className="skill-list">
                    {category.skills.map((skill) => (
                      <p key={skill} className="skill-list-item">
                        {skill}
                      </p>
                    ))}
                  </div>
                </div>
              ))}
            </div>

            <div className="skills-coursework">
              <h3>Relevant Coursework</h3>
              <div className="coursework-chips">
                {coursework.map((course, index) => (
                  <span key={index} className="chip">
                    {course}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
