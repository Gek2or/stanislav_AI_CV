import { useEffect, useRef, useState } from 'react'

export default function SpatialCanvas({ label, title, togglePauseText, togglePlayText, fallbackHint }) {
  const containerRef = useRef(null)
  const mountRef = useRef(null)
  const [desktopEligible, setDesktopEligible] = useState(false)
  const [paused, setPaused] = useState(false)
  const [webglReady, setWebglReady] = useState(false)

  useEffect(() => {
    const mqWidth = window.matchMedia('(min-width: 768px)')
    const mqMotion = window.matchMedia('(prefers-reduced-motion: reduce)')

    const syncEligibility = () => {
      setDesktopEligible(mqWidth.matches && !mqMotion.matches)
    }

    syncEligibility()
    mqWidth.addEventListener('change', syncEligibility)
    mqMotion.addEventListener('change', syncEligibility)
    return () => {
      mqWidth.removeEventListener('change', syncEligibility)
      mqMotion.removeEventListener('change', syncEligibility)
    }
  }, [])

  useEffect(() => {
    if (!desktopEligible || paused) {
      setWebglReady(false)
      return undefined
    }

    let cancelled = false
    let cleanupThree = null

    const initThree = async () => {
      const mount = mountRef.current
      const box = containerRef.current
      if (!mount || !box || cancelled) return

      try {
        const THREE = await import('three')
        if (cancelled) return

        const width = Math.max(mount.clientWidth, 280)
        const height = Math.max(mount.clientHeight, 180)

        const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true, powerPreference: 'low-power' })
        renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2))
        renderer.setSize(width, height)
        mount.innerHTML = ''
        mount.appendChild(renderer.domElement)

        const scene = new THREE.Scene()
        const camera = new THREE.PerspectiveCamera(34, width / height, 0.1, 100)
        camera.position.set(0.3, 0.65, 5.2)
        camera.lookAt(0, 0, 0)

        const group = new THREE.Group()
        scene.add(group)

        // Nordic architectural nested wireframe prisms + subtle base grid
        const grid = new THREE.GridHelper(4.8, 12, 0x174e42, 0xc8c2b6)
        grid.position.y = -0.85
        grid.material.transparent = true
        grid.material.opacity = 0.45
        group.add(grid)

        const outerGeo = new THREE.BoxGeometry(1.75, 1.18, 1.35)
        const outerEdges = new THREE.EdgesGeometry(outerGeo)
        const outerMat = new THREE.LineBasicMaterial({ color: 0x174e42, transparent: true, opacity: 0.9 })
        const outerWire = new THREE.LineSegments(outerEdges, outerMat)
        outerWire.position.set(-0.25, 0.05, 0)
        group.add(outerWire)

        const innerGeo = new THREE.BoxGeometry(0.95, 1.5, 0.9)
        const innerEdges = new THREE.EdgesGeometry(innerGeo)
        const innerMat = new THREE.LineBasicMaterial({ color: 0x9a4324, transparent: true, opacity: 0.78 })
        const innerWire = new THREE.LineSegments(innerEdges, innerMat)
        innerWire.position.set(0.45, 0.18, 0.12)
        group.add(innerWire)

        const planeGeo = new THREE.PlaneGeometry(1.75, 1.35)
        const planeMat = new THREE.MeshBasicMaterial({
          color: 0x174e42,
          transparent: true,
          opacity: 0.09,
          side: THREE.DoubleSide,
        })
        const plane = new THREE.Mesh(planeGeo, planeMat)
        plane.rotation.x = Math.PI / 2
        plane.position.set(-0.25, -0.52, 0)
        group.add(plane)

        let targetRx = 0.06
        let targetRy = -0.45
        let inViewport = true
        let frameId = 0

        const onPointerMove = (e) => {
          const rect = box.getBoundingClientRect()
          if (!rect.width || !rect.height) return
          const nx = (e.clientX - rect.left) / rect.width - 0.5
          const ny = (e.clientY - rect.top) / rect.height - 0.5
          targetRy = -0.45 + nx * 0.48
          targetRx = 0.06 + ny * 0.25
        }

        const onResize = () => {
          if (!mount) return
          const w = Math.max(mount.clientWidth, 240)
          const h = Math.max(mount.clientHeight, 160)
          camera.aspect = w / h
          camera.updateProjectionMatrix()
          renderer.setSize(w, h)
        }

        const observer = new IntersectionObserver(
          ([entry]) => {
            inViewport = entry?.isIntersecting ?? true
          },
          { threshold: 0.05 },
        )
        observer.observe(box)

        box.addEventListener('pointermove', onPointerMove, { passive: true })
        window.addEventListener('resize', onResize)

        setWebglReady(true)

        const clock = new THREE.Clock()
        const tick = () => {
          frameId = window.requestAnimationFrame(tick)
          if (!inViewport || document.hidden) return
          const t = clock.getElapsedTime()
          group.rotation.y += (targetRy + Math.sin(t * 0.35) * 0.14 - group.rotation.y) * 0.05
          group.rotation.x += (targetRx - group.rotation.x) * 0.05
          renderer.render(scene, camera)
        }
        tick()

        cleanupThree = () => {
          window.cancelAnimationFrame(frameId)
          observer.disconnect()
          box.removeEventListener('pointermove', onPointerMove)
          window.removeEventListener('resize', onResize)
          outerGeo.dispose()
          outerEdges.dispose()
          outerMat.dispose()
          innerGeo.dispose()
          innerEdges.dispose()
          innerMat.dispose()
          planeGeo.dispose()
          planeMat.dispose()
          grid.geometry.dispose()
          if (Array.isArray(grid.material)) {
            grid.material.forEach((m) => m.dispose())
          } else {
            grid.material.dispose()
          }
          renderer.dispose()
          if (renderer.domElement.parentNode === mount) {
            mount.removeChild(renderer.domElement)
          }
        }
      } catch {
        setWebglReady(false)
      }
    }

    let idleHandle = null
    let timerHandle = null
    if (typeof window.requestIdleCallback === 'function') {
      idleHandle = window.requestIdleCallback(() => initThree(), { timeout: 900 })
    } else {
      timerHandle = window.setTimeout(() => initThree(), 450)
    }

    return () => {
      cancelled = true
      if (idleHandle !== null && typeof window.cancelIdleCallback === 'function') {
        window.cancelIdleCallback(idleHandle)
      }
      if (timerHandle !== null) {
        window.clearTimeout(timerHandle)
      }
      if (cleanupThree) cleanupThree()
    }
  }, [desktopEligible, paused])

  return (
    <div className="spatialBox" ref={containerRef}>
      {!webglReady && (
        <svg
          className="spatialFallbackSvg"
          viewBox="0 0 460 240"
          fill="none"
          aria-hidden="true"
          preserveAspectRatio="xMidYMid slice"
        >
          <path d="M40 190 L230 140 L420 190 L230 228 Z" stroke="#C8C2B6" strokeWidth="1" fill="#EAE6DC" fillOpacity="0.55" />
          <path d="M120 155 L230 120 L340 155 L230 190 Z" stroke="#174E42" strokeWidth="1.2" fill="#174E42" fillOpacity="0.06" />
          <path d="M120 82 L230 48 L340 82 L230 116 Z" stroke="#174E42" strokeWidth="1.4" />
          <line x1="120" y1="82" x2="120" y2="155" stroke="#174E42" strokeWidth="1.2" />
          <line x1="230" y1="48" x2="230" y2="120" stroke="#174E42" strokeWidth="1.2" />
          <line x1="340" y1="82" x2="340" y2="155" stroke="#174E42" strokeWidth="1.2" />
          <rect x="250" y="64" width="62" height="92" stroke="#9A4324" strokeWidth="1.2" strokeDasharray="4 3" />
        </svg>
      )}
      <div className="spatialCanvasMount" ref={mountRef} aria-hidden="true" />
      <div className="spatialTopBar">
        <span className="spatialTag">{label}</span>
        {desktopEligible && (
          <button
            type="button"
            className="spatialToggleBtn"
            onClick={() => setPaused((p) => !p)}
          >
            {paused ? togglePlayText : togglePauseText}
          </button>
        )}
      </div>
      <div className="spatialCaption">
        <span>{webglReady ? title : fallbackHint}</span>
      </div>
    </div>
  )
}
