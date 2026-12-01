function SuojaSchematic() {
  return (
    <svg viewBox="0 0 560 320" fill="none" role="img" aria-label="SUOJA offline-first architecture diagram">
      <rect width="560" height="320" rx="12" fill="#F8F6F1" />
      <rect x="20" y="20" width="520" height="280" rx="10" stroke="#D7D2C7" strokeWidth="1.2" fill="#FFFFFF" />
      <rect x="38" y="38" width="142" height="26" rx="6" fill="#E3EFEA" />
      <text x="50" y="55" fontFamily="monospace" fontSize="11" fontWeight="700" fill="#134238">LOCAL-ONLY PWA</text>

      <rect x="38" y="84" width="148" height="86" rx="8" stroke="#174E42" strokeWidth="1.4" fill="#F6F4EF" />
      <text x="52" y="108" fontFamily="sans-serif" fontSize="13" fontWeight="700" fill="#14171A">Household Inputs</text>
      <text x="52" y="128" fontFamily="monospace" fontSize="10.5" fill="#434C54">Just me / Household</text>
      <text x="52" y="145" fontFamily="monospace" fontSize="10.5" fill="#434C54">Water + 72h baseline</text>

      <path d="M188 127 H218" stroke="#174E42" strokeWidth="1.6" />
      <polygon points="218,123 226,127 218,131" fill="#174E42" />

      <rect x="228" y="76" width="152" height="102" rx="8" stroke="#174E42" strokeWidth="1.6" fill="#E3EFEA" />
      <text x="242" y="102" fontFamily="sans-serif" fontSize="13" fontWeight="700" fill="#134238">Preparedness Engine</text>
      <text x="242" y="122" fontFamily="monospace" fontSize="10.5" fill="#14171A">Deterministic JS rules</text>
      <text x="242" y="139" fontFamily="monospace" fontSize="10.5" fill="#14171A">Explainable source IDs</text>
      <text x="242" y="156" fontFamily="monospace" fontSize="10.5" fill="#134238">No external AI calls</text>

      <path d="M382 127 H410" stroke="#174E42" strokeWidth="1.6" />
      <polygon points="410,123 418,127 410,131" fill="#174E42" />

      <rect x="420" y="84" width="104" height="86" rx="8" stroke="#9A4324" strokeWidth="1.4" fill="#F7EBE6" />
      <text x="432" y="108" fontFamily="sans-serif" fontSize="13" fontWeight="700" fill="#9A4324">Local Vault</text>
      <text x="432" y="128" fontFamily="monospace" fontSize="10.5" fill="#14171A">AES-256-GCM</text>
      <text x="432" y="145" fontFamily="monospace" fontSize="10.5" fill="#14171A">PBKDF2 key</text>

      <rect x="38" y="202" width="486" height="72" rx="8" stroke="#D7D2C7" strokeWidth="1.2" fill="#F6F4EF" />
      <text x="54" y="226" fontFamily="monospace" fontSize="11" fontWeight="700" fill="#134238">OFFLINE SHELL &amp; VERIFICATION BOUNDARY</text>
      <text x="54" y="246" fontFamily="sans-serif" fontSize="12" fill="#434C54">Service Worker Cache · Android WebView Package · Zero Network / Geo Leakage</text>
      <text x="54" y="263" fontFamily="monospace" fontSize="10.5" fill="#535C64">Verified by deterministic regression tests (TRL 3 Proof of Concept)</text>
    </svg>
  )
}

function SuojaHubSchematic() {
  return (
    <svg viewBox="0 0 560 320" fill="none" role="img" aria-label="SUOJA Hub Next.js and PostgreSQL architecture diagram">
      <rect width="560" height="320" rx="12" fill="#F8F6F1" />
      <rect x="20" y="20" width="520" height="280" rx="10" stroke="#D7D2C7" strokeWidth="1.2" fill="#FFFFFF" />
      <rect x="38" y="38" width="186" height="26" rx="6" fill="#E3EFEA" />
      <text x="50" y="55" fontFamily="monospace" fontSize="11" fontWeight="700" fill="#134238">NEXT.JS 16 + POSTGRESQL</text>

      <rect x="38" y="82" width="136" height="190" rx="8" stroke="#174E42" strokeWidth="1.4" fill="#F6F4EF" />
      <text x="52" y="106" fontFamily="sans-serif" fontSize="13" fontWeight="700" fill="#14171A">RBAC Roles</text>
      <rect x="50" y="120" width="112" height="26" rx="5" fill="#174E42" />
      <text x="62" y="137" fontFamily="monospace" fontSize="11" fill="#FFFFFF">founder</text>
      <rect x="50" y="154" width="112" height="26" rx="5" fill="#E3EFEA" />
      <text x="62" y="171" fontFamily="monospace" fontSize="11" fill="#134238">cofounder</text>
      <rect x="50" y="188" width="112" height="26" rx="5" fill="#E3EFEA" />
      <text x="62" y="205" fontFamily="monospace" fontSize="11" fill="#134238">mentor</text>
      <rect x="50" y="222" width="112" height="26" rx="5" fill="#EDEAE2" />
      <text x="62" y="239" fontFamily="monospace" fontSize="11" fill="#434C54">viewer</text>

      <path d="M176 175 H206" stroke="#174E42" strokeWidth="1.6" />
      <polygon points="206,171 214,175 206,179" fill="#174E42" />

      <rect x="216" y="82" width="154" height="190" rx="8" stroke="#174E42" strokeWidth="1.4" fill="#FFFFFF" />
      <text x="230" y="106" fontFamily="sans-serif" fontSize="13" fontWeight="700" fill="#14171A">App Router API</text>
      <text x="230" y="130" fontFamily="monospace" fontSize="10.5" fill="#434C54">• Updates &amp; Reviews</text>
      <text x="230" y="150" fontFamily="monospace" fontSize="10.5" fill="#434C54">• Milestone Branches</text>
      <text x="230" y="170" fontFamily="monospace" fontSize="10.5" fill="#434C54">• Meeting Calendar</text>
      <text x="230" y="190" fontFamily="monospace" fontSize="10.5" fill="#434C54">• Mentor Kit &amp; Chat</text>
      <text x="230" y="210" fontFamily="monospace" fontSize="10.5" fill="#434C54">• Invite Token Auth</text>
      <rect x="230" y="226" width="126" height="28" rx="6" fill="#F7EBE6" />
      <text x="242" y="244" fontFamily="monospace" fontSize="10.5" fontWeight="700" fill="#9A4324">Zod + Audit Log</text>

      <path d="M372 175 H400" stroke="#174E42" strokeWidth="1.6" />
      <polygon points="400,171 408,175 400,179" fill="#174E42" />

      <rect x="410" y="82" width="114" height="190" rx="8" stroke="#174E42" strokeWidth="1.4" fill="#E3EFEA" />
      <text x="422" y="106" fontFamily="sans-serif" fontSize="13" fontWeight="700" fill="#134238">Data Layer</text>
      <text x="422" y="132" fontFamily="monospace" fontSize="10.5" fill="#14171A">PostgreSQL</text>
      <text x="422" y="148" fontFamily="monospace" fontSize="10.5" fill="#434C54">(Neon cloud)</text>
      <line x1="422" y1="166" x2="510" y2="166" stroke="#BFD4CD" />
      <text x="422" y="186" fontFamily="monospace" fontSize="10.5" fill="#14171A">SQLite</text>
      <text x="422" y="202" fontFamily="monospace" fontSize="10.5" fill="#434C54">(Local dev)</text>
      <line x1="422" y1="220" x2="510" y2="220" stroke="#BFD4CD" />
      <text x="422" y="242" fontFamily="monospace" fontSize="10.5" fontWeight="700" fill="#134238">5 Migrations</text>
    </svg>
  )
}

function ArkiSchematic() {
  return (
    <svg viewBox="0 0 560 320" fill="none" role="img" aria-label="ARKI Result Hub reactive recalculation diagram">
      <rect width="560" height="320" rx="12" fill="#F8F6F1" />
      <rect x="20" y="20" width="520" height="280" rx="10" stroke="#D7D2C7" strokeWidth="1.2" fill="#FFFFFF" />
      <rect x="38" y="38" width="196" height="26" rx="6" fill="#E3EFEA" />
      <text x="50" y="55" fontFamily="monospace" fontSize="11" fontWeight="700" fill="#134238">REACTIVE RESULT HUB</text>

      <rect x="38" y="88" width="138" height="104" rx="8" stroke="#174E42" strokeWidth="1.4" fill="#F6F4EF" />
      <text x="52" y="114" fontFamily="sans-serif" fontSize="13" fontWeight="700" fill="#14171A">1. Meal Plan</text>
      <text x="52" y="136" fontFamily="monospace" fontSize="10.5" fill="#434C54">Swap 1 dinner</text>
      <text x="52" y="154" fontFamily="monospace" fontSize="10.5" fill="#434C54">Household profile</text>

      <path d="M178 140 H206" stroke="#174E42" strokeWidth="1.6" />
      <polygon points="206,136 214,140 206,144" fill="#174E42" />

      <rect x="216" y="88" width="144" height="104" rx="8" stroke="#174E42" strokeWidth="1.5" fill="#E3EFEA" />
      <text x="230" y="114" fontFamily="sans-serif" fontSize="13" fontWeight="700" fill="#134238">2. Smart Basket</text>
      <text x="230" y="136" fontFamily="monospace" fontSize="10.5" fill="#14171A">Package units</text>
      <text x="230" y="154" fontFamily="monospace" fontSize="10.5" fill="#14171A">Store promos</text>

      <path d="M362 140 H390" stroke="#174E42" strokeWidth="1.6" />
      <polygon points="390,136 398,140 390,144" fill="#174E42" />

      <rect x="400" y="88" width="124" height="104" rx="8" stroke="#9A4324" strokeWidth="1.5" fill="#F7EBE6" />
      <text x="414" y="114" fontFamily="sans-serif" fontSize="13" fontWeight="700" fill="#9A4324">3. Real Cost</text>
      <text x="414" y="136" fontFamily="monospace" fontSize="10.5" fill="#14171A">Basket + Travel</text>
      <text x="414" y="154" fontFamily="monospace" fontSize="10.5" fill="#14171A">Zero stale totals</text>

      <rect x="38" y="212" width="486" height="62" rx="8" stroke="#D7D2C7" strokeWidth="1.2" fill="#F6F4EF" />
      <text x="54" y="237" fontFamily="monospace" fontSize="11" fontWeight="700" fill="#134238">VERIFIED TEST SUITES IN SOURCE WORKSPACE</text>
      <text x="54" y="256" fontFamily="sans-serif" fontSize="12" fill="#434C54">228 Backend · 66 Client Core · 109 Browser Regression · 140 Nordic Responsive</text>
    </svg>
  )
}

export default function ProjectVisual({ project, schematicBadge }) {
  const base = import.meta.env.BASE_URL

  if (project.visualType === 'image' && project.image) {
    return (
      <div className="caseVisualFrame">
        <img
          src={`${base}${project.image}`}
          alt={project.imageAlt}
          width={project.imageWidth}
          height={project.imageHeight}
          loading="lazy"
          decoding="async"
        />
      </div>
    )
  }

  return (
    <div className="caseVisualFrame schematicBox">
      {project.visualType === 'schematic-suoja' && <SuojaSchematic />}
      {project.visualType === 'schematic-hub' && <SuojaHubSchematic />}
      {project.visualType === 'schematic-arki' && <ArkiSchematic />}
      <div className="schematicFooter">
        <span>{schematicBadge}</span>
        <span>{project.index} / 05</span>
      </div>
    </div>
  )
}
