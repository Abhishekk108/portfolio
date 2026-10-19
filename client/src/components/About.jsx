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
            About Me
          </h2>

          <div className="about-grid">
            <div className="about-text">
              <p>
                I'm a B.Tech student specializing in Artificial Intelligence & Data Science at PES Modern College of Engineering, Pune, with a strong interest in software development, backend engineering, and AI-driven applications.
              </p>
              <p>
                I enjoy building practical solutions that combine clean software engineering with intelligent technologies. My experience spans full-stack development, backend systems, databases, AI/ML, and REST APIs, while I continuously strengthen my problem-solving skills through Data Structures & Algorithms and competitive programming.
              </p>
              <p>
                I'm particularly interested in backend engineering and AI-powered software, and I'm always looking for opportunities to work on challenging problems, explore new technologies, and grow as a software engineer.
              </p>

              <div className="about-stats">
                <div className="stat-card">
                  <div className="stat-value">{education[0].score.replace('CGPA: ', '')}</div>
                  <div className="stat-label">CGPA</div>
                </div>
                <div className="stat-card">
                  <div className="stat-value">3nd Year</div>
                  <div className="stat-label">Current Year</div>
                </div>
                <div className="stat-card">
                  <div className="stat-value">2024–Present</div>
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
