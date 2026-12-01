export default function Background({ t }) {
  const { backgroundSection } = t

  return (
    <section className="sectionBlock" id="background">
      <div className="container">
        <div className="sectionHeader">
          <div>
            <div className="sectionMetaRow">
              <span className="sectionNum">{backgroundSection.number}</span>
              <p className="eyebrow">{backgroundSection.eyebrow}</p>
            </div>
            <h2>{backgroundSection.title}</h2>
          </div>
          <p className="sectionIntro">{backgroundSection.intro}</p>
        </div>

        <div className="backgroundGrid">
          <div className="timelineList">
            {backgroundSection.timeline.map((item) => (
              <article key={item.period + item.org} className="timelineCard revealCard">
                <span className="timelinePeriod">{item.period}</span>
                <h3>{item.role}</h3>
                <p className="timelineOrg">{item.org}</p>
                <p className="timelineSummary">{item.summary}</p>
                <p className="timelineHighlight">{item.highlight}</p>
              </article>
            ))}
          </div>

          <aside className="backgroundAside">
            <div className="asideCard asideCard--accent revealCard">
              <h3>{backgroundSection.advantageTitle}</h3>
              <p>{backgroundSection.advantageText}</p>
            </div>

            <div className="asideCard revealCard">
              <h3>{backgroundSection.languagesTitle}</h3>
              <div className="langRows">
                {backgroundSection.languagesList.map(([name, desc]) => (
                  <div className="langRow" key={name}>
                    <strong>{name}</strong>
                    <span>{desc}</span>
                  </div>
                ))}
              </div>
            </div>
          </aside>
        </div>
      </div>
    </section>
  )
}
