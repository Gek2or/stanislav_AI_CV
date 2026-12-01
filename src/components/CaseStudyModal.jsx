import { useEffect, useRef } from 'react'
import { ArrowUpRight, Lock, X } from 'lucide-react'
import ProjectVisual from './ProjectVisual'

export default function CaseStudyModal({ project, labels, onClose }) {
  const closeBtnRef = useRef(null)

  useEffect(() => {
    if (!project) return undefined

    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    closeBtnRef.current?.focus()

    const onKeyDown = (e) => {
      if (e.key === 'Escape') onClose()
    }
    window.addEventListener('keydown', onKeyDown)

    return () => {
      document.body.style.overflow = previousOverflow
      window.removeEventListener('keydown', onKeyDown)
    }
  }, [project, onClose])

  if (!project) return null

  return (
    <div
      className="modalBackdrop"
      role="presentation"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose()
      }}
    >
      <div
        className="modalDialog"
        role="dialog"
        aria-modal="true"
        aria-labelledby="case-modal-title"
      >
        <div className="modalTop">
          <div>
            <div className="caseTopMeta">
              <span className="caseIndex">{project.index}</span>
              <span className="statusBadge">{project.status}</span>
            </div>
            <p className="caseSubtitle">{project.subtitle}</p>
            <h2 id="case-modal-title">{project.title}</h2>
          </div>

          <button
            ref={closeBtnRef}
            type="button"
            className="modalCloseBtn"
            aria-label={labels.close}
            onClick={onClose}
          >
            <X size={20} aria-hidden="true" />
          </button>
        </div>

        <ProjectVisual project={project} schematicBadge={labels.schematicBadge} />

        <div className="modalSectionGrid">
          <div className="modalBlock">
            <strong>{labels.problem}</strong>
            <p>{project.problem}</p>
          </div>
          <div className="modalBlock">
            <strong>{labels.solution}</strong>
            <p>{project.solution}</p>
          </div>
          <div className="modalBlock">
            <strong>{labels.contribution}</strong>
            <p>{project.contribution}</p>
          </div>
          <div className="modalBlock">
            <strong>{labels.results}</strong>
            <p>{project.results}</p>
          </div>
          {project.confidentialityNote && (
            <div className="modalBlock modalBlock--warn">
              <strong>{labels.confidentiality}</strong>
              <p>{project.confidentialityNote}</p>
            </div>
          )}
        </div>

        <div className="techTags" style={{ marginTop: 18 }}>
          {project.technologies.map((tech) => (
            <span className="techTag" key={tech}>
              {tech}
            </span>
          ))}
        </div>

        <div className="caseActions">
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
    </div>
  )
}
