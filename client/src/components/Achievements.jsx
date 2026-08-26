import { achievements } from '../data/portfolioData'
import useScrollReveal from '../hooks/useScrollReveal'
import '../styles/achievements.css'

export default function Achievements() {
  const ref = useScrollReveal()

  return (
    <section id="achievements" className="achievements">
      <div className="container">
        <div className="achievements-content" ref={ref}>
          <h2 className="section-title">
            <span className="title-number">04.</span> Leadership & Achievements
          </h2>

          <div className="timeline">
            {achievements.map((achievement, index) => (
              <div key={index} className="timeline-item">
                <div className="timeline-marker"></div>
                <div className="timeline-content">
                  <div className="achievement-header">
                    <h3 className="achievement-title">{achievement.title}</h3>
                    <span className="achievement-date">{achievement.date}</span>
                  </div>
                  <div className="achievement-meta">
                    <span className="achievement-role">{achievement.role}</span>
                    <span className="achievement-location">📍 {achievement.location}</span>
                  </div>
                  <p className="achievement-type">{achievement.type}</p>
                  <ul className="achievement-bullets">
                    {achievement.bullets.map((bullet, bulletIndex) => (
                      <li key={bulletIndex}>{bullet}</li>
                    ))}
                  </ul>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
