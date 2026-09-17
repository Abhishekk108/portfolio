import { skillCategories } from '../data/portfolioData'
import useScrollReveal from '../hooks/useScrollReveal'
import WarpText from './WarpText'
import '../styles/skills.css'

export default function Skills() {
  const ref = useScrollReveal()

  return (
    <section id="skills" className="skills">
      <div className="container">
        <div className="skills-content" ref={ref}>
          <h2 className="section-title">
            <span className="title-number">03.</span> Skills & Technologies
          </h2>

          <div className="skills-grid">
            {skillCategories.map((category) => (
              <div key={category.label} className="skill-category">
                <WarpText
                  text={category.label}
                  className="category-label"
                  color="var(--accent)"
                  fontSize="1.15rem"
                  fontWeight={600}
                  style={{ height: '2rem' }}
                />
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
        </div>
      </div>
    </section>
  )
}
