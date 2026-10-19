import { education } from '../data/portfolioData'
import '../styles/education.css'

export default function Education() {
  return (
    <section id="education" className="education">
      <div className="container">
        <h2 className="section-title">Education</h2>

        <div className="education-list">
          {education.map((item, index) => (
            <div className="education-item" key={index}>
              <div className="education-left">
                <div className="education-dot" />
                <div className="education-bar" />
                <div className="education-info">
                  <h3 className="education-institution">{item.institution}</h3>
                  <p className="education-degree">{item.degree}</p>
                  <p className="education-score">{item.score}</p>
                </div>
              </div>
              <div className="education-period">{item.period}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
