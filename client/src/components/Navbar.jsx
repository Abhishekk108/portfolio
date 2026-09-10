import { useEffect, useState } from 'react'
import CardNav from './CardNav'

const navItems = [
  {
    label: 'About',
    bgColor: 'var(--bg-secondary)',
    textColor: 'var(--text-primary)',
    links: [
      { label: 'Overview', href: '#about', ariaLabel: 'Go to About section' },
      { label: 'Skills', href: '#skills', ariaLabel: 'Go to Skills section' },
      { label: 'Achievements', href: '#achievements', ariaLabel: 'Go to Achievements section' }
    ]
  },
  {
    label: 'Work',
    bgColor: 'var(--bg-card)',
    textColor: 'var(--text-primary)',
    links: [
      { label: 'Projects', href: '#projects', ariaLabel: 'Go to Projects section' },
      { label: 'GitHub', href: 'https://github.com/abhishek1101', ariaLabel: 'Visit GitHub profile' },
      { label: 'Resume', href: '/resume.pdf', ariaLabel: 'Download resume PDF' }
    ]
  },
  {
    label: 'Connect',
    bgColor: 'var(--bg-card)',
    textColor: 'var(--text-primary)',
    links: [
      { label: 'Contact', href: '#contact', ariaLabel: 'Go to Contact section' },
      { label: 'Email', href: 'mailto:abhishekjadhav3010@gmail.com', ariaLabel: 'Send an email' },
      { label: 'LinkedIn', href: 'https://www.linkedin.com/in/abhishek-jadhav-a7793527a/', ariaLabel: 'Visit LinkedIn profile' }
    ]
  }
]

export default function Navbar() {
  const [isDarkMode, setIsDarkMode] = useState(() => localStorage.getItem('theme') === 'dark')

  useEffect(() => {
    const theme = isDarkMode ? 'dark' : 'light'
    document.documentElement.dataset.theme = theme
    localStorage.setItem('theme', theme)
  }, [isDarkMode])

  return (
    <CardNav
      logo=""
      logoAlt="Abhishek portfolio"
      items={navItems}
      baseColor="var(--bg-card)"
      menuColor="var(--text-primary)"
      buttonBgColor="var(--accent)"
      buttonTextColor="var(--bg-card)"
      isDarkMode={isDarkMode}
      onToggleTheme={() => setIsDarkMode(current => !current)}
      ease="power3.out"
      ctaLabel="Resume"
      ctaHref="/resume.pdf"
      ctaTarget="_blank"
      ctaRel="noopener noreferrer"
    />
  )
}
