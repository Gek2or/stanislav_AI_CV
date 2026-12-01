import { useState } from 'react'
import { ArrowUpRight, Check, Copy, Download, Github, Mail, MapPin, Phone } from 'lucide-react'
import { sharedProfile } from '../data/content'

export default function Contact({ t }) {
  const { contactSection } = t
  const [copied, setCopied] = useState(false)
  const base = import.meta.env.BASE_URL

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(sharedProfile.email)
      setCopied(true)
      window.setTimeout(() => setCopied(false), 2400)
    } catch {
      setCopied(false)
    }
  }

  return (
    <section className="sectionBlock" id="contact">
      <div className="container">
        <div className="sectionHeader">
          <div>
            <div className="sectionMetaRow">
              <span className="sectionNum">{contactSection.number}</span>
              <p className="eyebrow">{contactSection.eyebrow}</p>
            </div>
            <h2>{contactSection.title}</h2>
          </div>
          <p className="sectionIntro">{contactSection.intro}</p>
        </div>

        <div className="contactGrid">
          <div className="contactCard revealCard">
            <div className="contactList">
              <div className="contactRow">
                <div className="contactRowMain">
                  <Mail size={18} aria-hidden="true" />
                  <div>
                    <span className="contactRowLabel">{contactSection.emailLabel}</span>
                    <a href={`mailto:${sharedProfile.email}`} className="contactRowLink">
                      {sharedProfile.email}
                    </a>
                  </div>
                </div>
                <button type="button" className="copyBtn" onClick={handleCopyEmail}>
                  {copied ? (
                    <span style={{ display: 'inline-flex', alignItems: 'center', gap: 5 }}>
                      <Check size={14} aria-hidden="true" />
                      {contactSection.copiedEmail}
                    </span>
                  ) : (
                    <span style={{ display: 'inline-flex', alignItems: 'center', gap: 5 }}>
                      <Copy size={14} aria-hidden="true" />
                      {contactSection.copyEmail}
                    </span>
                  )}
                </button>
              </div>

              <div className="contactRow">
                <div className="contactRowMain">
                  <Phone size={18} aria-hidden="true" />
                  <div>
                    <span className="contactRowLabel">{contactSection.phoneLabel}</span>
                    <a href={sharedProfile.phoneHref} className="contactRowLink">
                      {sharedProfile.phone}
                    </a>
                  </div>
                </div>
              </div>

              <div className="contactRow">
                <div className="contactRowMain">
                  <Github size={18} aria-hidden="true" />
                  <div>
                    <span className="contactRowLabel">{contactSection.githubLabel}</span>
                    <a
                      href={sharedProfile.githubUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="contactRowLink"
                      style={{ display: 'inline-flex', alignItems: 'center', gap: 4 }}
                    >
                      <span>github.com/Gek2or</span>
                      <ArrowUpRight size={14} aria-hidden="true" />
                    </a>
                  </div>
                </div>
              </div>

              <div className="contactRow">
                <div className="contactRowMain">
                  <MapPin size={18} aria-hidden="true" />
                  <div>
                    <span className="contactRowLabel">{contactSection.locationLabel}</span>
                    <span className="contactRowLink">{contactSection.locationValue}</span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="contactCard revealCard">
            <div className="availabilityBox">
              <strong>{contactSection.availabilityTitle}</strong>
              <p>{contactSection.availabilityText}</p>
            </div>

            <h3 style={{ fontSize: '1.08rem', marginBottom: 12 }}>{contactSection.cvTitle}</h3>
            <div className="cvDownloadList">
              <a
                href={`${base}${sharedProfile.cvFiles.fi}`}
                download={sharedProfile.cvFiles.fi}
                className="cvDownloadCard"
              >
                <div>
                  <strong>{contactSection.cvFiTitle}</strong>
                  <small>{contactSection.cvFiMeta}</small>
                </div>
                <Download size={18} aria-hidden="true" />
              </a>

              <a
                href={`${base}${sharedProfile.cvFiles.en}`}
                download={sharedProfile.cvFiles.en}
                className="cvDownloadCard"
              >
                <div>
                  <strong>{contactSection.cvEnTitle}</strong>
                  <small>{contactSection.cvEnMeta}</small>
                </div>
                <Download size={18} aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
