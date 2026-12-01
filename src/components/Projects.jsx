import { useState } from 'react'
import { ArrowUpRight, FileText, Lock } from 'lucide-react'
import ProjectVisual from './ProjectVisual'
import CaseStudyModal from './CaseStudyModal'

export default function Projects({ t }) {
  const { projectsSection } = t
  const { labels, filters, caseStudies, experiments } = projectsSection
  const [activeFilter, setActiveFilter] = useState('all')
  const [selectedId, setSelectedId] = useState(null)

  const visibleCases =
    activeFilter === 'all'
      ? caseStudies
      : caseStudies.filter((c) => c.category === activeFilter)

  const selectedProject = caseStudies.find((c) => c.id === selectedId) || null
  const base = import.meta.env.BASE_URL

  const filterButtons = [
    ['all', filters.all],
    ['fullstack', filters.fullstack],
    ['product', filters.product],
    ['creative', filters.creative],
  ]

  return (
    <section className="sectionBlock" id="projects">
      <div className="container">
        <div className="sectionHeader">
          <div>
            <div className="sectionMetaRow">
              <span className="sectionNum">{projectsSection.number}</span>
              <p className="eyebrow">{projectsSection.eyebrow}</p>
            </div>
            <h2>{projectsSection.title}</h2>
          </div>
          <p className="sectionIntro">{projectsSection.intro}</p>
        </div>

        <div className="filterRow" role="group" aria-label={projectsSection.eyebrow}>
          {filterButtons.map(([id, text]) => (
            <button
              key={id}
              type="button"
              className={`filterBtn ${activeFilter === id ? 'active' : ''}`}
              aria-pressed={activeFilter === id}
              onClick={() => setActiveFilter(id)}
            >
              {text}
            </button>
          ))}
        </div>

        <div className="caseStudiesStack">
          {visibleCases.map((project) => (
            <article
              key={project.id}
              className={`caseCard revealCard ${project.featured ? 'caseCard--lead' : ''}`}
            >
              <div className="caseContent">
                <div className="caseTopMeta">
                  <span className="caseIndex">{project.index}</span>
                  <span
                    className={`statusBadge ${
                      project.links.length === 0 ? 'statusBadge--warm' : ''
                    }`}
                  >
                    {project.status}
                  </span>
                </div>

                <p className="caseSubtitle">{project.subtitle}</p>
                <h3>{project.title}</h3>
                <p className="caseSummary">{project.summary}</p>

                <div className="caseDetailPair">
                  <div className="caseDetailItem">
                    <strong>{labels.contribution}</strong>
                    <p>{project.contribution}</p>
                  </div>
                  <div className="caseDetailItem">
                    <strong>{labels.results}</strong>
                    <p>{project.results}</p>
                  </div>
                </div>

                <div className="techTags">
                  {project.technologies.map((tech) => (
                    <span className="techTag" key={tech}>
                      {tech}
                    </span>
                  ))}
                </div>

                <div className="caseActions">
                  <button
                    type="button"
                    className="caseInspectBtn"
                    onClick={() => setSelectedId(project.id)}
                  >
                    <FileText size={15} aria-hidden="true" />
                    <span>{labels.inspect}</span>
                  </button>

                  {project.links.length > 0 ? (
                    project.links.map((link) => (
                      <a
                        key={link.href}
                        href={link.href}
                        target="_blank"
                        rel="noreferrer"
                        className="caseActionLink"
                      >
                        <span>{link.label}</span>
                        <ArrowUpRight size={15} aria-hidden="true" />
                      </a>
                    ))
                  ) : (
                    <span className="privateBadgeText">
                      <Lock size={14} aria-hidden="true" />
                      <span>{labels.privateRepo}</span>
                    </span>
                  )}
                </div>
              </div>

              <ProjectVisual project={project} schematicBadge={labels.schematicBadge} />
            </article>
          ))}
        </div>

        <div className="experimentsBlock">
          <div className="experimentsHeader">
            <p className="eyebrow">{experiments.eyebrow}</p>
            <h3>{experiments.title}</h3>
            <p>{experiments.intro}</p>
          </div>

          <div className="experimentsGrid">
            {experiments.items.map((item) => (
              <article key={item.id} className="experimentCard revealCard">
                <div className="expTop">
                  <span className="expTag">{item.tag}</span>
                  <span className="statusBadge">{item.status}</span>
                </div>

                {item.image && (
                  <div className="expThumb">
                    <img
                      src={`${base}${item.image}`}
                      alt={item.imageAlt}
                      width={item.imageWidth}
                      height={item.imageHeight}
                      loading="lazy"
                      decoding="async"
                    />
                  </div>
                )}

                <h4>{item.title}</h4>
                <p>{item.summary}</p>
                <p className="expContrib">{item.contribution}</p>

                <div className="techTags" style={{ marginBottom: 4 }}>
                  {item.technologies.map((tech) => (
                    <span className="techTag" key={tech}>
                      {tech}
                    </span>
                  ))}
                </div>

                {item.links.length > 0 && (
                  <div className="caseActions" style={{ marginTop: 'auto' }}>
                    {item.links.map((link) => (
                      <a
                        key={link.href}
                        href={link.href}
                        target="_blank"
                        rel="noreferrer"
                        className="caseActionLink"
                      >
                        <span>{link.label}</span>
                        <ArrowUpRight size={15} aria-hidden="true" />
                      </a>
                    ))}
                  </div>
                )}
              </article>
            ))}
          </div>
        </div>
      </div>

      <CaseStudyModal
        project={selectedProject}
        labels={labels}
        onClose={() => setSelectedId(null)}
      />
    </section>
  )
}
