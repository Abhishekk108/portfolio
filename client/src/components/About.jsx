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
                I enjoy turning ideas into practical, scalable solutions and continuously strengthen my skills through{' '}
                <strong>DSA, full-stack development, and hands-on projects</strong>. I've worked with technologies across the
                frontend, backend, databases, and AI ecosystem, and I'm particularly interested in building systems that are
                both technically sound and useful in the real world.
              </p>
              <p>
                Beyond development, I actively participate in <strong>hackathons and technical projects</strong>, where I've
                collaborated with teams to design and build solutions under tight deadlines. These experiences have helped me
                develop a strong problem-solving mindset, adaptability, and the ability to turn concepts into working products.
              </p>
              <p>
                I'm always looking to learn, build, and take on challenging problems that push me to grow as a developer.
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
