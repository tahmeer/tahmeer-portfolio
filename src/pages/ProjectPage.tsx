import { ArrowLeft, ArrowRight, ExternalLink } from 'lucide-react'
import { Link, Navigate, useParams } from 'react-router-dom'
import { Reveal } from '../components/Reveal'
import { projects, withBase } from '../data/portfolio'

export function ProjectPage() {
  const { slug } = useParams()
  const project = projects.find((item) => item.slug === slug)

  if (!project) return <Navigate to="/" replace />

  const nextProject = projects[(projects.indexOf(project) + 1) % projects.length]

  return (
    <div className="project-page">
      <section className="project-hero">
        <div className="container project-hero-inner">
          <Reveal>
            <Link className="back-link" to="/#projects"><ArrowLeft size={16} /> Back to projects</Link>
            <span className="eyebrow">{project.category}</span>
            <h1>{project.name}</h1>
            <p>{project.description}</p>
            <div className="tags">
              {project.tech.map((tech) => <span className="tag" key={tech}>{tech}</span>)}
            </div>
          </Reveal>
        </div>
      </section>

      <section className="section">
        <div className="container case-study-grid">
          <Reveal className="case-main">
            <span className="eyebrow">Case study overview</span>
            <h2>Engineering contribution</h2>
            <p className="case-lead">{project.contribution}</p>
            {project.highlights && (
              <>
                <h3>Key highlights</h3>
                <ul className="case-highlights">
                  {project.highlights.map((item) => <li key={item}>{item}</li>)}
                </ul>
              </>
            )}
            {project.images && (
              <>
                <h3>Screens</h3>
                <div className="case-gallery">
                  {project.images.map((image) => (
                    <a key={image.src} href={withBase(image.src)} target="_blank" rel="noreferrer">
                      <img src={withBase(image.src)} alt={image.alt} loading="lazy" />
                    </a>
                  ))}
                </div>
                <p className="case-gallery-note">Screenshots use sample data. Source code and client data are private.</p>
              </>
            )}
            <h3>The mandate</h3>
            <p>
              Build a dependable technical foundation aligned with the product’s operating context,
              customer expectations, and long-term growth—without slowing down practical delivery.
            </p>
            <h3>Architecture approach</h3>
            <p>
              The work prioritized clear service boundaries, efficient data access, secure interfaces,
              production visibility, and maintainable patterns that enable engineering teams to move confidently.
            </p>
            <div className="case-principles">
              <div><strong>01</strong><span>Scalable by design</span></div>
              <div><strong>02</strong><span>Security embedded</span></div>
              <div><strong>03</strong><span>Operationally pragmatic</span></div>
            </div>
          </Reveal>

          <Reveal className="case-sidebar" delay={0.1}>
            <div><span>Business domain</span><strong>{project.domain}</strong></div>
            <div><span>Role</span><strong>{project.role}</strong></div>
            <div><span>Engagement</span><strong>{project.note ?? 'Public platform'}</strong></div>
            {project.link && (
              <a className="button button--primary button--full" href={project.link} target="_blank" rel="noreferrer">
                {project.linkLabel ?? 'Visit platform'} <ExternalLink size={16} />
              </a>
            )}
          </Reveal>
        </div>
      </section>

      <section className="next-project">
        <div className="container">
          <span>Next case study</span>
          <Link to={`/projects/${nextProject.slug}`}>{nextProject.name} <ArrowRight size={22} /></Link>
        </div>
      </section>
    </div>
  )
}
