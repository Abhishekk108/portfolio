import { skillCategories } from '../data/portfolioData'
import useScrollReveal from '../hooks/useScrollReveal'
import TiltedCard from './TiltedCard'
import '../styles/skills.css'

const buildCategoryImage = (index) => {
  const colors = ['#0f172a', '#111827', '#1e293b', '#0f766e']
  const color = colors[index % colors.length]
  const svg = `
    <svg xmlns="http://www.w3.org/2000/svg" width="800" height="500" viewBox="0 0 800 500">
      <rect width="800" height="500" fill="${color}" />
      <rect x="0" y="0" width="800" height="500" fill="rgba(0,229,255,0.16)" />
      <circle cx="640" cy="180" r="140" fill="rgba(255,255,255,0.08)" />
      <circle cx="180" cy="340" r="170" fill="rgba(255,255,255,0.06)" />
    </svg>
  `

  return `data:image/svg+xml;charset=UTF-8,${encodeURIComponent(svg)}`
}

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
            {skillCategories.map((category, index) => (
              <div key={index} className="skill-category-card">
                <TiltedCard
                  imageSrc={buildCategoryImage(index)}
                  altText={category.label}
                  captionText={category.label}
                  containerHeight="220px"
                  containerWidth="100%"
                  imageHeight="220px"
                  imageWidth="100%"
                  rotateAmplitude={10}
                  scaleOnHover={1.05}
                  showMobileWarning={false}
                  showTooltip={true}
                  displayOverlayContent={true}
                  overlayContent={
                    <div className="tilted-card-skill-overlay">
                      <div className="skill-category-overlay-content">
                        <h3 className="category-label">{category.label}</h3>
                        <div className="skill-list">
                          {category.skills.map((skill, skillIndex) => (
                            <div key={skillIndex} className="skill-list-item">
                              {skill}
                            </div>
                          ))}
                        </div>
                      </div>
                    </div>
                  }
                />
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
