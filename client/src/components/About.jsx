import { education, coursework } from '../data/portfolioData'
import useScrollReveal from '../hooks/useScrollReveal'
import '../styles/about.css'

export default function About() {
  const ref = useScrollReveal()

  return (
    <section id="about" className="about">
      <div className="container">
        <div className="about-content" ref={ref}>
          <h2 className="section-title">
            <span className="title-number">01.</span> About Me
          </h2>

          <div className="about-grid">
            <div className="about-text">
              <p>
                Currently pursuing <strong>{education.degree}</strong> at{' '}
                <strong>{education.college}</strong>, I'm passionate about building 
                full-stack applications that solve real-world problems.
              </p>
              <p>
                My journey in tech has been driven by curiosity and hands-on learning. 
                From graph algorithms to data visualization, I love exploring how 
                different technologies can come together to create impactful solutions.
              </p>
              <p>
                As a hackathon enthusiast, I've competed at national-level events, 
                leading teams to build systems in fraud detection, healthcare, and 
                AI-powered welfare tools. These experiences have sharpened my ability 
                to work under pressure and deliver functional products in tight deadlines.
              </p>

              <div className="about-stats">
                <div className="stat-card">
                  <div className="stat-value">{education.cgpa}</div>
                  <div className="stat-label">CGPA</div>
                </div>
                <div className="stat-card">
                  <div className="stat-value">{education.currentYear}</div>
                  <div className="stat-label">Current Year</div>
                </div>
                <div className="stat-card">
                  <div className="stat-value">{education.year}</div>
                  <div className="stat-label">Batch</div>
                </div>
              </div>
            </div>

            <div className="about-coursework">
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
