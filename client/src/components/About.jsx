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
                I'm a <strong>B.Tech student specializing in Artificial Intelligence &amp; Data Science</strong> at{' '}
                <strong>PES Modern College of Engineering, Pune</strong>, with a strong interest in{' '}
                <strong>software development, backend engineering, and AI-driven applications</strong>.
              </p>
              <p>
                I enjoy building practical solutions that combine <strong>clean software engineering with intelligent technologies</strong>. My experience spans{' '}
                <strong>full-stack development, backend systems, databases, AI/ML, and REST APIs</strong>, while I continuously strengthen my{' '}
                problem-solving skills through <strong>Data Structures &amp; Algorithms and competitive programming</strong>.
              </p>
              <p>
                I'm particularly interested in <strong>backend engineering and AI-powered software</strong>, and I'm always looking for opportunities to work on challenging problems,{' '}
                explore new technologies, and grow as a software engineer.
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
