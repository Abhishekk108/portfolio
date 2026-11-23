import './PillNav.css'

const items = [
  { label: 'About', href: '#about' },
  { label: 'Projects', href: '#projects' }
]

export default function PillNav() {
  return (
    <div className="pill-nav-container">
      <nav className="pill-nav" aria-label="Primary navigation">
        <div className="pill-nav-logo">
          <a className="pill-logo" href="#hero" aria-label="Go to home">
            <i className="fa-solid fa-terminal" aria-hidden="true"></i>
          </a>
        </div>

        <div className="pill-nav-items">
          {items.map((item) => (
            <a key={item.href} className="pill" href={item.href}>
              <span>{item.label}</span>
            </a>
          ))}
        </div>

        <div className="pill-nav-actions">
          <a className="pill-resume" href="/resume.pdf" target="_blank" rel="noopener noreferrer">
            <span className="pill-label">Resume</span>
            <svg className="pill-download-icon" viewBox="0 0 24 24" aria-hidden="true">
              <path d="M12 4v11m0 0 4-4m-4 4-4-4M5 20h14" />
            </svg>
          </a>
        </div>
      </nav>
    </div>
  )
}
