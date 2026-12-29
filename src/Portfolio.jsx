import { useEffect, useState } from 'react'
import {
  FiArrowDown,
  FiArrowUpRight,
  FiBriefcase,
  FiCheck,
  FiCode,
  FiDatabase,
  FiDownload,
  FiExternalLink,
  FiGithub,
  FiGlobe,
  FiLayers,
  FiLinkedin,
  FiMapPin,
  FiMenu,
  FiMoon,
  FiServer,
  FiSun,
  FiX,
} from 'react-icons/fi'
import profileImage from './assets/profileimage.png'
import resumePdf from './components/Resume/_Ashutosh_Pal__Resume06.pdf'
import './Portfolio.css'

const storeImage = '/images/image_2.png'
const weddingImage = '/images/image_3.png'

const githubUrl = 'https://github.com/AshutoshPal9161'
const linkedInUrl = 'https://www.linkedin.com/in/ashutoshpal-cs360/'
const emailAddress = 'ashutoshpal6125@gmail.com'

const skills = [
  { category: 'languages', icon: FiCode, title: 'Programming Languages', items: ['Python', 'JavaScript', 'SQL'] },
  { category: 'frontend', icon: FiGlobe, title: 'Frontend Development', items: ['HTML5', 'CSS3', 'React.js', 'Tailwind CSS', 'Bootstrap'] },
  { category: 'backend', icon: FiServer, title: 'Backend Development', items: ['Django', 'Django REST Framework', 'REST APIs'] },
  { category: 'backend', icon: FiDatabase, title: 'Database', items: ['MySQL', 'SQLite'] },
  { category: 'tools', icon: FiBriefcase, title: 'Developer Tools & Workflow', items: ['Git', 'GitHub', 'VS Code', 'Thunder Client'] },
]

const projects = [
  {
    id: 'ecommerce',
    title: 'E-Commerce Website & Admin Panel',
    description: 'Full-stack storefront and admin dashboard with product management, categories, authentication, CRUD operations, shopping cart, and wishlist.',
    image: storeImage,
    imageAlt: 'E-commerce storefront and analytics dashboard interface',
    tags: ['Python', 'Django', 'JavaScript', 'MySQL'],
    details: 'A full-stack shopping experience paired with an administration dashboard for managing catalog data and customer workflows.',
    features: ['Role-based authentication and session management', 'Product and category CRUD in a custom admin panel', 'Shopping cart and persistent wishlist workflows'],
  },
  {
    id: 'shaadisnap',
    title: 'ShaadiSnap – Wedding Photography',
    description: 'A photography discovery platform with photographer profiles, studio details, portfolio galleries, and client-facing interfaces.',
    image: weddingImage,
    imageAlt: 'Wedding photography discovery platform design',
    tags: ['React.js', 'Django REST Framework', 'JavaScript'],
    details: 'A client-facing discovery experience that brings photographer profiles, studio details, and wedding galleries together.',
    features: ['Photographer profiles and studio detail views', 'Curated wedding portfolio galleries', 'REST API integration between React and Django REST Framework'],
  },
  {
    id: 'atm',
    title: 'ATM / Bank Management System',
    description: 'A structured banking application for account management, deposits, withdrawals, balances, and transaction records.',
    tags: ['Python', 'Django', 'SQL'],
    details: 'A database-backed banking project focused on account workflows and consistent transaction records.',
    features: ['Customer account creation and management', 'Deposit, withdrawal, and balance operations', 'Structured transaction history ledger'],
  },
]

const services = [
  { icon: FiLayers, title: 'Full Stack Web Development', description: 'End-to-end web applications combining Python and Django backends with interactive React frontends.' },
  { icon: FiGlobe, title: 'Responsive Website Development', description: 'Mobile-first layouts that adapt cleanly across desktop, tablet, and phone.' },
  { icon: FiCode, title: 'REST API Development', description: 'Clean JSON endpoints with Django REST Framework, authentication, and API testing.' },
  { icon: FiServer, title: 'Django Backend Development', description: 'Server-side business logic, admin panels, role-based access, and CRUD workflows.' },
  { icon: FiCode, title: 'React.js Frontend Development', description: 'Component-driven interfaces, client-side state, and smooth API integration.' },
  { icon: FiDatabase, title: 'Database Integration', description: 'Relational schema design, SQL queries, and ORM integration using MySQL and SQLite.' },
]

const navLinks = [
  ['Home', '#home'],
  ['About', '#about'],
  ['Skills', '#skills'],
  ['Projects', '#projects'],
  ['Experience', '#experience'],
  ['Contact', '#contact'],
]

function SectionHeading({ eyebrow, children }) {
  return (
    <div className="section-heading">
      <span className="eyebrow">{eyebrow}</span>
      <h2>{children}</h2>
    </div>
  )
}

function Portfolio() {
  const [theme, setTheme] = useState('dark')
  const [skillFilter, setSkillFilter] = useState('all')
  const [activeProject, setActiveProject] = useState(null)
  const [menuOpen, setMenuOpen] = useState(false)
  const [formStatus, setFormStatus] = useState('')

  useEffect(() => {
    if (!activeProject) return undefined
    function closeOnEscape(event) {
      if (event.key === 'Escape') setActiveProject(null)
    }
    window.addEventListener('keydown', closeOnEscape)
    return () => window.removeEventListener('keydown', closeOnEscape)
  }, [activeProject])

  const filteredSkills = skills.filter((skill) => skillFilter === 'all' || skill.category === skillFilter)

  function handleContactSubmit(event) {
    event.preventDefault()
    const formData = new FormData(event.currentTarget)
    const name = formData.get('name')
    const senderEmail = formData.get('email')
    const subject = formData.get('subject')
    const message = formData.get('message')
    const mailSubject = encodeURIComponent(`${subject} — ${name}`)
    const mailBody = encodeURIComponent(`From: ${name} (${senderEmail})\n\n${message}`)
    setFormStatus('Opening your email app to send this message…')
    window.location.href = `mailto:${emailAddress}?subject=${mailSubject}&body=${mailBody}`
  }

  return (
    <div className="portfolio" data-theme={theme}>
      <header className="site-header">
        <div className="header-inner shell">
          <a className="brand" href="#home" aria-label="Ashutosh Pal, home">
            <span className="brand-mark">AP</span>
            <span>Ashutosh Pal</span>
          </a>
          <button className="mobile-menu-toggle icon-button" type="button" aria-label={menuOpen ? 'Close navigation' : 'Open navigation'} aria-expanded={menuOpen} onClick={() => setMenuOpen(!menuOpen)}>
            {menuOpen ? <FiX /> : <FiMenu />}
          </button>
          <nav className={`main-nav${menuOpen ? ' is-open' : ''}`} aria-label="Primary navigation">
            {navLinks.map(([label, href]) => (
              <a key={href} href={href} onClick={() => setMenuOpen(false)}>{label}</a>
            ))}
          </nav>
          <div className="header-actions">
            <button className="icon-button theme-toggle" type="button" aria-label={`Switch to ${theme === 'dark' ? 'light' : 'dark'} theme`} onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}>
              {theme === 'dark' ? <FiSun /> : <FiMoon />}
            </button>
            <a className="button button-primary button-small" href={resumePdf} download>
              <FiDownload aria-hidden="true" /> Resume
            </a>
          </div>
        </div>
      </header>

      <main className="shell">
        <section className="hero section-space" id="home">
          <div className="hero-copy">
            <div className="availability"><span /> Available for opportunities · Prayagraj, India</div>
            <div className="hero-title-wrap">
              <p className="eyebrow">Ashutosh Pal <span>—</span> Python Full Stack Developer</p>
              <h1>Building modern web experiences with <span>Python &amp; React.</span></h1>
            </div>
            <p className="hero-description">I’m a full stack developer focused on building responsive web applications, scalable backend systems, and thoughtful digital experiences.</p>
            <div className="hero-actions">
              <a className="button button-primary" href="#projects">View projects <FiArrowDown aria-hidden="true" /></a>
              <a className="button button-secondary" href={resumePdf} download><FiDownload aria-hidden="true" /> Download resume</a>
              <a className="button button-secondary" href="#contact">Contact me</a>
            </div>
            <div className="social-links">
              <a href={githubUrl} target="_blank" rel="noreferrer"><FiGithub aria-hidden="true" /> GitHub</a>
              <span aria-hidden="true">/</span>
              <a href={linkedInUrl} target="_blank" rel="noreferrer"><FiLinkedin aria-hidden="true" /> LinkedIn</a>
            </div>
          </div>
          <aside className="profile-card" aria-label="Developer profile">
            <div className="profile-image-wrap"><img src={profileImage} alt="Portrait of Ashutosh Pal" /></div>
            <div className="code-card">
              <div><span>developer.py</span><span>BCA · 2026</span></div>
              <code>stack = ["Python", "Django", "DRF", "React.js", "MySQL"]</code>
            </div>
          </aside>
        </section>

        <section className="about section-space section-divider" id="about">
          <div className="about-intro">
            <SectionHeading eyebrow="About me">Engineering clean backends and responsive interfaces.</SectionHeading>
          </div>
          <div className="about-content">
            <p className="lead">I’m a 2026 Bachelor of Computer Applications graduate based in Prayagraj, Uttar Pradesh, India, specializing in full-stack web development with Python, Django, Django REST Framework, and React.js.</p>
            <p>Through structured full-stack training and hands-on projects—from multi-role e-commerce admin panels to REST-powered photography platforms—I focus on maintainable code, thoughtful relational data models, and fast, accessible interfaces. I’m looking for an internship or fresher role, and I’m also open to freelance web projects.</p>
            <div className="about-facts">
              <article className="info-card"><span className="eyebrow">Education</span><h3>BCA Graduate, 2026</h3><p>Prof. Rajendra Singh University · CGPA 7.0/10</p></article>
              <article className="info-card"><span className="eyebrow">Core focus</span><h3>Python, Django &amp; React.js</h3><p>REST APIs, CRUD architectures, and responsive UI systems</p></article>
            </div>
          </div>
        </section>

        <section className="skills section-space section-divider" id="skills">
          <div className="section-topline">
            <SectionHeading eyebrow="Technical stack">Tools &amp; technologies</SectionHeading>
            <div className="filter-list" role="group" aria-label="Filter skill categories">
              {[
                ['all', 'All'],
                ['languages', 'Languages'],
                ['frontend', 'Frontend'],
                ['backend', 'Backend & DB'],
              ].map(([value, label]) => (
                <button key={value} type="button" className={`filter-chip${skillFilter === value ? ' is-active' : ''}`} aria-pressed={skillFilter === value} onClick={() => setSkillFilter(value)}>{label}</button>
              ))}
            </div>
          </div>
          <div className="skill-grid">
            {filteredSkills.map(({ category, icon: Icon, title, items }) => (
              <article className={`skill-card${category === 'tools' ? ' skill-card-wide' : ''}`} key={title}>
                <div className="skill-card-heading"><span className="skill-icon"><Icon aria-hidden="true" /></span><h3>{title}</h3></div>
                <div className="tag-list">{items.map((item) => <span className="tag" key={item}>{item}</span>)}</div>
              </article>
            ))}
          </div>
        </section>

        <section className="projects section-space section-divider" id="projects">
          <SectionHeading eyebrow="Featured work">Selected projects</SectionHeading>
          <div className="project-grid">
            {projects.map((project) => (
              <article className="project-card" key={project.id}>
                {project.image ? (
                  <div className="project-image"><img src={project.image} alt={project.imageAlt} loading="lazy" /></div>
                ) : (
                  <div className="project-image project-placeholder" aria-label="Bank management project preview"><FiDatabase aria-hidden="true" /><span>Banking system</span><code>accounts · transfers · ledger</code></div>
                )}
                <div className="project-card-content">
                  <h3>{project.title}</h3>
                  <p>{project.description}</p>
                  <div className="tag-list">{project.tags.map((tag) => <span className="tag" key={tag}>{tag}</span>)}</div>
                </div>
                <div className="project-card-footer">
                  <button className="button button-primary button-small" type="button" onClick={() => setActiveProject(project)}>View details</button>
                  <a className="button button-muted button-small" href={githubUrl} target="_blank" rel="noreferrer">GitHub <FiArrowUpRight aria-hidden="true" /></a>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section className="experience section-space section-divider" id="experience">
          <div className="experience-heading"><SectionHeading eyebrow="Background">Education &amp; training</SectionHeading></div>
          <div className="experience-list">
            <article className="experience-card">
              <div className="experience-meta"><span className="tag tag-highlight">Industrial training</span><span>Arudan Technologies Pvt. Ltd.</span></div>
              <h3>Django Python Full Stack Training</h3>
              <p>Practical hands-on exposure to Python full-stack web development, Django MVC/MVT architecture, REST APIs, and database-backed application workflows.</p>
            </article>
            <article className="experience-card">
              <div className="experience-meta"><span className="tag">Graduation · 2026</span><span className="blue-text">CGPA: 7.0 / 10</span></div>
              <h3>Bachelor of Computer Applications (BCA)</h3>
              <p>Prof. Rajendra Singh University · Core coursework in programming, data structures, relational databases, and web technologies.</p>
            </article>
          </div>
        </section>

        <section className="services section-space section-divider" id="services">
          <SectionHeading eyebrow="Capabilities">What I can do</SectionHeading>
          <div className="service-grid">
            {services.map(({ icon: Icon, title, description }) => (
              <article className="service-card" key={title}><Icon className="service-icon" aria-hidden="true" /><h3>{title}</h3><p>{description}</p></article>
            ))}
          </div>
        </section>

        <section className="github-callout section-space section-divider" id="github">
          <div><span className="eyebrow">Open source &amp; code</span><h2>Explore repositories on GitHub</h2><p>Browse source code, project history, and documentation on my GitHub profile.</p></div>
          <a className="button button-primary" href={githubUrl} target="_blank" rel="noreferrer">github.com/AshutoshPal9161 <FiExternalLink aria-hidden="true" /></a>
        </section>

        <section className="contact section-space section-divider" id="contact">
          <div className="contact-copy">
            <SectionHeading eyebrow="Get in touch">Have an opportunity or project in mind? Let’s build something together.</SectionHeading>
            <div className="contact-details">
              <div className="contact-detail"><FiMapPin aria-hidden="true" /><div><span>Location</span><p>Prayagraj, Uttar Pradesh, India</p></div></div>
              <a className="contact-detail" href={`mailto:${emailAddress}`}><FiExternalLink aria-hidden="true" /><div><span>Email</span><p>{emailAddress}</p></div></a>
              <div className="contact-socials"><a href={linkedInUrl} target="_blank" rel="noreferrer">LinkedIn <FiArrowUpRight aria-hidden="true" /></a><a href={githubUrl} target="_blank" rel="noreferrer">GitHub <FiArrowUpRight aria-hidden="true" /></a></div>
            </div>
          </div>
          <form className="contact-form" onSubmit={handleContactSubmit}>
            <div className="form-row">
              <label>Name<input name="name" type="text" placeholder="Your full name" autoComplete="name" required /></label>
              <label>Email<input name="email" type="email" placeholder="you@company.com" autoComplete="email" required /></label>
            </div>
            <label>Subject<input name="subject" type="text" placeholder="Internship, full-time role, or freelance inquiry" required /></label>
            <label>Message<textarea name="message" rows="5" placeholder="Tell me about the role or project…" required /></label>
            <div className="form-submit-row"><button className="button button-primary" type="submit">Send message <FiArrowUpRight aria-hidden="true" /></button>{formStatus && <span className="form-status" role="status"><FiCheck aria-hidden="true" />{formStatus}</span>}</div>
          </form>
        </section>
      </main>

      <footer className="site-footer">
        <div className="footer-inner shell">
          <div><strong>Ashutosh Pal</strong><span>Python Full Stack Developer · Prayagraj, India</span></div>
          <nav aria-label="Footer navigation">{[['Home', '#home'], ['About', '#about'], ['Skills', '#skills'], ['Projects', '#projects'], ['Contact', '#contact']].map(([label, href]) => <a key={href} href={href}>{label}</a>)}</nav>
          <span className="copyright">© {new Date().getFullYear()} Ashutosh Pal</span>
        </div>
      </footer>

      {activeProject && (
        <div className="modal-backdrop" role="presentation" onMouseDown={(event) => { if (event.target === event.currentTarget) setActiveProject(null) }}>
          <section className="project-modal" role="dialog" aria-modal="true" aria-labelledby="project-modal-title">
            <div className="modal-heading"><div><span className="eyebrow">Project overview</span><h2 id="project-modal-title">{activeProject.title}</h2></div><button className="icon-button" type="button" aria-label="Close project details" onClick={() => setActiveProject(null)}><FiX /></button></div>
            <p>{activeProject.details}</p>
            <ul>{activeProject.features.map((feature) => <li key={feature}><FiCheck aria-hidden="true" />{feature}</li>)}</ul>
            <a className="button button-primary" href={githubUrl} target="_blank" rel="noreferrer">View GitHub profile <FiArrowUpRight aria-hidden="true" /></a>
          </section>
        </div>
      )}
    </div>
  )
}

export default Portfolio
