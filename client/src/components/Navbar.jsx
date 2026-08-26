import CardNav from './CardNav'

const navItems = [
  {
    label: 'About',
    bgColor: '#1b1722',
    textColor: '#fff',
    links: [
      { label: 'Overview', href: '#about', ariaLabel: 'Go to About section' },
      { label: 'Skills', href: '#skills', ariaLabel: 'Go to Skills section' },
      { label: 'Achievements', href: '#achievements', ariaLabel: 'Go to Achievements section' }
    ]
  },
  {
    label: 'Work',
    bgColor: '#2f293a',
    textColor: '#fff',
    links: [
      { label: 'Projects', href: '#projects', ariaLabel: 'Go to Projects section' },
      { label: 'GitHub', href: 'https://github.com/abhishek1101', ariaLabel: 'Visit GitHub profile' },
      { label: 'Resume', href: '/resume.pdf', ariaLabel: 'Download resume PDF' }
    ]
  },
  {
    label: 'Connect',
    bgColor: '#2f293a',
    textColor: '#fff',
    links: [
      { label: 'Contact', href: '#contact', ariaLabel: 'Go to Contact section' },
      { label: 'Email', href: 'mailto:abhishekjadhav3010@gmail.com', ariaLabel: 'Send an email' },
      { label: 'LinkedIn', href: 'https://www.linkedin.com/in/abhishek-jadhav-a7793527a/', ariaLabel: 'Visit LinkedIn profile' }
    ]
  }
]

export default function Navbar() {
  return (
    <CardNav
      logo=""
      logoAlt="Abhishek portfolio"
      items={navItems}
      baseColor="rgba(255,255,255,0.96)"
      menuColor="#111"
      buttonBgColor="#111"
      buttonTextColor="#fff"
      ease="power3.out"
      ctaLabel="Resume"
      ctaHref="/resume.pdf"
      ctaTarget="_blank"
      ctaRel="noopener noreferrer"
    />
  )
}
