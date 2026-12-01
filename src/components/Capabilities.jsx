export default function Capabilities({ t }) {
  const { capabilitiesSection } = t

  return (
    <section className="sectionBlock" id="capabilities">
      <div className="container">
        <div className="sectionHeader">
          <div>
            <div className="sectionMetaRow">
              <span className="sectionNum">{capabilitiesSection.number}</span>
              <p className="eyebrow">{capabilitiesSection.eyebrow}</p>
            </div>
            <h2>{capabilitiesSection.title}</h2>
          </div>
          <p className="sectionIntro">{capabilitiesSection.intro}</p>
        </div>

        <div className="pillarsGrid">
          {capabilitiesSection.pillars.map((pillar) => (
            <article key={pillar.index} className="pillarCard revealCard">
              <span className="pillarIndex">{pillar.index}</span>
              <h3>{pillar.title}</h3>
              <p className="pillarSummary">{pillar.summary}</p>
              <p className="pillarProof">{pillar.proof}</p>
              <div className="techTags" style={{ marginBottom: 0 }}>
                {pillar.tags.map((tag) => (
                  <span className="techTag" key={tag}>
                    {tag}
                  </span>
                ))}
              </div>
            </article>
          ))}
        </div>

        <div className="workflowPanel revealCard">
          <h3>{capabilitiesSection.workflowTitle}</h3>
          <div className="workflowGrid">
            {capabilitiesSection.workflow.map((item) => (
              <article key={item.step} className="workflowStep">
                <span>{item.step}</span>
                <strong>{item.title}</strong>
                <p>{item.detail}</p>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
