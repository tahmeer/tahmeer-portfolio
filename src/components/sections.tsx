import {
  ArrowRight,
  Blocks,
  BriefcaseBusiness,
  Check,
  CloudCog,
  Database,
  Download,
  ExternalLink,
  Gauge,
  GraduationCap,
  Languages,
  Mail,
  MapPin,
  Network,
  Phone,
  Send,
  ServerCog,
  ShieldCheck,
  Sparkles,
  Workflow,
  type LucideIcon,
} from 'lucide-react'
import { Link } from 'react-router-dom'
import {
  education,
  experiences,
  impacts,
  languages,
  philosophy,
  portfolio,
  projects,
  skills,
  stats,
  withBase,
} from '../data/portfolio'
import { Reveal } from './Reveal'

const iconMap: Record<string, LucideIcon> = {
  Blocks,
  CloudCog,
  Database,
  Gauge,
  Network,
  ServerCog,
  ShieldCheck,
  Sparkles,
  Workflow,
}

function SectionHeading({
  eyebrow,
  title,
  text,
  align = 'left',
}: {
  eyebrow: string
  title: string
  text?: string
  align?: 'left' | 'center'
}) {
  return (
    <div className={`section-heading section-heading--${align}`}>
      <span className="eyebrow">{eyebrow}</span>
      <h2>{title}</h2>
      {text && <p>{text}</p>}
    </div>
  )
}

export function Hero() {
  return (
    <section id="overview" className="hero-section">
      <div className="hero-grid container">
        <Reveal className="hero-copy">
          <span className="location-badge">
            <MapPin size={15} aria-hidden="true" />
            {portfolio.location}
          </span>
          <p className="hero-kicker">Engineering systems that scale with the business.</p>
          <h1>{portfolio.name}</h1>
          <h2>{portfolio.title}</h2>
          <p className="hero-description">{portfolio.hero}</p>
          <div className="hero-actions">
            <a className="button button--primary" href="#experience">
              View Experience <ArrowRight size={17} />
            </a>
            <a className="button button--secondary" href={withBase(portfolio.cvPath)} download>
              <Download size={17} /> Download CV
            </a>
            <a className="button button--ghost" href="#contact">
              Contact Me
            </a>
          </div>
          <div className="trust-row">
            <span><Check size={15} /> Available in Riyadh</span>
            <span><Check size={15} /> Enterprise delivery</span>
            <span><Check size={15} /> GCP-first architecture</span>
          </div>
        </Reveal>

        <Reveal className="architecture-card" delay={0.12}>
          <div className="architecture-topline">
            <span>Engineering leadership</span>
            <span className="status-dot">Active</span>
          </div>
          <div className="portrait-frame">
            <img
              src={withBase('/tahmeer-profile.jpg')}
              alt="Syed Tahmeer Hussain Naqvi, Senior Software Engineer"
              width="800"
              height="800"
            />
            <div className="portrait-caption">
              <div className="core-icon"><ServerCog size={24} /></div>
              <div>
                <small>PRIMARY FOCUS</small>
                <strong>Backend Systems Architect</strong>
                <span>Cloud-native · Distributed · Secure</span>
              </div>
            </div>
          </div>
          <div className="architecture-metrics">
            <div><strong>5+</strong><span>Years</span></div>
            <div><strong>KSA</strong><span>Market</span></div>
            <div><strong>DDD</strong><span>Driven</span></div>
          </div>
        </Reveal>
      </div>
    </section>
  )
}

export function ImpactHighlights() {
  return (
    <section id="impact" className="section section--tint">
      <div className="container">
        <Reveal>
          <SectionHeading
            eyebrow="Impact highlights"
            title="Engineering outcomes, not just outputs."
            text="A track record of translating complex technical requirements into dependable platforms and measurable business value."
          />
        </Reveal>
        <div className="impact-grid">
          {impacts.map((impact, index) => {
            const Icon = iconMap[impact.icon]
            return (
              <Reveal className="impact-card" delay={index * 0.06} key={impact.title}>
                <div className="card-icon"><Icon size={23} /></div>
                <h3>{impact.title}</h3>
                <p>{impact.text}</p>
                <span className="tag tag--accent">{impact.tag}</span>
              </Reveal>
            )
          })}
        </div>
      </div>
    </section>
  )
}

export function Summary() {
  return (
    <section className="section summary-section">
      <div className="container">
        <Reveal className="summary-grid">
          <SectionHeading eyebrow="Professional summary" title="Technical depth. Commercial perspective." />
          <div className="summary-copy">
            <p>{portfolio.summary}</p>
            <a href="#skills" className="text-link">Explore core capabilities <ArrowRight size={16} /></a>
          </div>
        </Reveal>
        <Reveal className="stats-row">
          {stats.map((stat, index) => (
            <div key={stat}>
              <strong>{index === 0 ? '5+' : index === 1 ? '500' : index === 2 ? 'GCP' : 'KSA'}</strong>
              <span>{stat.replace(/^5\+\s|^Enterprise & Fortune 500\s|^GCP\s|^KSA\s/, '')}</span>
            </div>
          ))}
        </Reveal>
      </div>
    </section>
  )
}

export function Skills() {
  return (
    <section id="skills" className="section section--navy">
      <div className="container">
        <Reveal>
          <SectionHeading
            eyebrow="Skills & services"
            title="Architecture through execution."
            text="Senior-level engineering support across the full backend lifecycle—from system boundaries and cloud foundations to secure production delivery."
          />
        </Reveal>
        <div className="skills-grid">
          {skills.map((skill, index) => {
            const Icon = iconMap[skill.icon]
            return (
              <Reveal className="skill-card" delay={index * 0.06} key={skill.title}>
                <div className="card-icon card-icon--dark"><Icon size={23} /></div>
                <h3>{skill.title}</h3>
                <p>{skill.description}</p>
                <div className="tags">
                  {skill.items.map((item) => <span className="tag" key={item}>{item}</span>)}
                </div>
              </Reveal>
            )
          })}
        </div>
      </div>
    </section>
  )
}

export function Experience() {
  return (
    <section id="experience" className="section">
      <div className="container experience-layout">
        <Reveal className="experience-intro">
          <SectionHeading
            eyebrow="Leadership & experience"
            title="Progressive responsibility. Consistent delivery."
            text="From hands-on backend delivery to architecture ownership and on-site engineering leadership in Saudi Arabia."
          />
          <div className="experience-callout">
            <BriefcaseBusiness size={22} />
            <div><strong>Open to strategic conversations</strong><span>Architecture, technical leadership, and complex backend delivery.</span></div>
          </div>
        </Reveal>
        <div className="timeline">
          {experiences.map((experience, index) => (
            <Reveal className="timeline-entry" delay={index * 0.03} key={`${experience.company}-${experience.dates}`}>
              <span className="timeline-dot" />
              <div className="timeline-meta">
                <span>{experience.dates}</span>
                <strong>{experience.company}</strong>
                {experience.location && <small>{experience.location}</small>}
              </div>
              <div className="timeline-content">
                <h3>{experience.role}</h3>
                <ul>
                  {experience.achievements.map((achievement) => <li key={achievement}>{achievement}</li>)}
                </ul>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}

export function Projects() {
  return (
    <section id="projects" className="section section--tint">
      <div className="container">
        <Reveal className="heading-row">
          <SectionHeading
            eyebrow="Selected case studies"
            title="Systems built around real business demands."
            text="A selection of platform, finance, commerce, and operations work across Saudi and enterprise markets."
          />
          <Link className="text-link" to="/projects/darent">View featured case study <ArrowRight size={16} /></Link>
        </Reveal>
        <div className="projects-grid">
          {projects.map((project, index) => (
            <Reveal className="project-card" delay={index * 0.05} key={project.slug}>
              <div className="project-top">
                <span className="tag tag--accent">{project.category}</span>
                {project.link && (
                  <a href={project.link} target="_blank" rel="noreferrer" aria-label={`Visit ${project.name}`}>
                    <ExternalLink size={18} />
                  </a>
                )}
              </div>
              <h3>{project.name}</h3>
              <p>{project.contribution}</p>
              <dl>
                <div><dt>Business domain</dt><dd>{project.domain}</dd></div>
                <div><dt>Role</dt><dd>{project.role}</dd></div>
              </dl>
              <div className="tags">
                {project.tech.map((tech) => <span className="tag" key={tech}>{tech}</span>)}
              </div>
              <div className="project-footer">
                <Link to={`/projects/${project.slug}`}>View case study <ArrowRight size={15} /></Link>
                {project.note && <small>{project.note}</small>}
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}

export function Philosophy() {
  return (
    <section className="section">
      <div className="container philosophy-grid">
        <Reveal className="philosophy-panel">
          <SectionHeading eyebrow="Engineering philosophy" title="Principles for systems—and teams—that endure." />
          <div className="principles">
            {philosophy.map((item, index) => (
              <div key={item}><span>0{index + 1}</span><p>{item}</p></div>
            ))}
          </div>
        </Reveal>
        <div className="credentials">
          <Reveal className="credential-card">
            <div className="card-icon"><GraduationCap size={23} /></div>
            <span className="eyebrow">Education</span>
            <h3>{education.degree}</h3>
            <p>{education.school}</p>
            <strong>{education.year}</strong>
          </Reveal>
          <Reveal className="credential-card" delay={0.08}>
            <div className="card-icon"><Languages size={23} /></div>
            <span className="eyebrow">Languages</span>
            {languages.map((language) => <p className="language" key={language}>{language}</p>)}
          </Reveal>
        </div>
      </div>
    </section>
  )
}

export function Contact({ page = false }: { page?: boolean }) {
  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    const form = new FormData(event.currentTarget)
    const subject = encodeURIComponent(`Portfolio enquiry from ${form.get('name')}`)
    const body = encodeURIComponent(`${form.get('message')}\n\nFrom: ${form.get('name')}\nEmail: ${form.get('email')}`)
    window.location.href = `mailto:${portfolio.email}?subject=${subject}&body=${body}`
  }

  return (
    <section id="contact" className={`section contact-section ${page ? 'contact-page-section' : ''}`}>
      <div className="container contact-grid">
        <Reveal className="contact-copy">
          <span className="eyebrow eyebrow--light">Start a conversation</span>
          <h2>Have a complex backend challenge?</h2>
          <p>Let’s discuss how pragmatic architecture and senior engineering leadership can move your platform forward.</p>
          <div className="contact-details">
            <a href={`mailto:${portfolio.email}`}><Mail size={18} /><span><small>Email</small>{portfolio.email}</span></a>
            <a href={`tel:${portfolio.phone.replace(/\s/g, '')}`}><Phone size={18} /><span><small>Phone</small>{portfolio.phone}</span></a>
            <div><MapPin size={18} /><span><small>Location</small>{portfolio.location}</span></div>
          </div>
        </Reveal>
        <Reveal className="contact-form-wrap" delay={0.1}>
          <div className="form-heading"><Sparkles size={18} /><span>Tell me about your project</span></div>
          <form onSubmit={handleSubmit}>
            <div className="field-row">
              <label>Name<input required name="name" type="text" autoComplete="name" placeholder="Your name" /></label>
              <label>Email<input required name="email" type="email" autoComplete="email" placeholder="you@company.com" /></label>
            </div>
            <label>Message<textarea required name="message" rows={5} placeholder="What are you looking to build or improve?" /></label>
            <button className="button button--primary button--full" type="submit">Send message <Send size={16} /></button>
            <small className="form-note">Submitting opens your email client. Your details are never stored.</small>
          </form>
        </Reveal>
      </div>
    </section>
  )
}
