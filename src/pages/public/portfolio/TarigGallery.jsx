import { useEffect, useRef, useState } from 'react'
import { createPortal } from 'react-dom'
import * as THREE from 'three'
import './TarigGallery.css'

const PROFILE = new URL('./assets/tarig-profile.jpg', import.meta.url).href

// These are presentation-only sample images. Replace them with Tarig's own work
// before publishing the portfolio as a factual project gallery.
const EXHIBITS = [
  { title: 'Wedding stories', category: 'EVENT PHOTOGRAPHY', description: 'A sample direction for capturing meaningful celebrations.', image: 'https://images.unsplash.com/photo-1519741497674-611481863552?w=1600&q=85' },
  { title: 'Celebrations', category: 'EVENT PHOTOGRAPHY', description: 'Color, atmosphere and the moments people remember.', image: 'https://images.unsplash.com/photo-1511795409834-ef04bbd61622?w=1600&q=85' },
  { title: 'Portrait studies', category: 'PORTRAIT PHOTOGRAPHY', description: 'Personal portraits with a considered sense of light.', image: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=1600&q=85' },
  { title: 'Everyday stories', category: 'LIFESTYLE', description: 'Small details and candid moments, framed with intention.', image: 'https://images.unsplash.com/photo-1511988617509-a57c8a288659?w=1600&q=85' },
  { title: 'Visual sequences', category: 'VIDEO EDITING', description: 'A space for short films, event highlights and edits.', image: 'https://images.unsplash.com/photo-1492619375914-88005aa9e8fb?w=1600&q=85' },
  { title: 'Creative details', category: 'PHOTOGRAPHY', description: 'A flexible showcase for the range of assignments Tarig takes on.', image: 'https://images.unsplash.com/photo-1492691527719-9d1e07e534b4?w=1600&q=85' },
]

// Curved hall: photos hang on the outer wall. "a" is the angle along the hall, "r" the radius.
const R = 22, RI = 12, H = 5, A0 = -0.15, A1 = 1.5
const angleOf = i => 0.2 + i * 0.2
const point = (a, r, y = 0) => new THREE.Vector3(r * Math.cos(a), y, -r * Math.sin(a))

function canvasTexture(w, h, draw) {
  const c = document.createElement('canvas'); c.width = w; c.height = h
  draw(c.getContext('2d'), w, h)
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8
  return t
}

// Wall lighting is painted in, so it looks the same on every device and never washes out.
const wallTexture = () => canvasTexture(4096, 512, (c, w, h) => {
  const base = c.createLinearGradient(0, 0, 0, h)
  base.addColorStop(0, '#a9a39a'); base.addColorStop(.35, '#cfcac2'); base.addColorStop(1, '#bbb6ae')
  c.fillStyle = base; c.fillRect(0, 0, w, h)
  EXHIBITS.forEach((_, i) => {
    const x = (angleOf(i) - A0) / (A1 - A0) * w
    const glow = c.createRadialGradient(x, 90, 5, x, 150, 250)
    glow.addColorStop(0, 'rgba(255,249,232,1)'); glow.addColorStop(.45, 'rgba(255,243,218,.6)'); glow.addColorStop(1, 'rgba(255,240,210,0)')
    c.fillStyle = glow; c.fillRect(x - 260, 0, 520, h)
    c.shadowColor = 'rgba(40,30,20,.55)'; c.shadowBlur = 28; c.shadowOffsetY = 20
    c.fillStyle = '#c9c3b9'; c.fillRect(x - 155, 122, 310, 300); c.shadowColor = 'transparent'
  })
  c.fillStyle = '#e9e5de'; c.fillRect(0, h - 14, w, 14)
})

const woodTexture = () => {
  const t = canvasTexture(1024, 1024, (c, w) => {
    const tones = ['#a8713f', '#b98250', '#9c6738', '#c08b57', '#ad7746']
    let n = 7
    const rand = () => (n = (n * 16807) % 2147483647) / 2147483647
    for (let x = 0; x < w; x += 32) for (let y = -rand() * 300; y < w; ) {
      const len = 160 + rand() * 260
      c.fillStyle = tones[Math.floor(rand() * tones.length)]; c.fillRect(x, y, 32, len)
      c.fillStyle = 'rgba(55,30,10,.45)'; c.fillRect(x, y, 32, 2); c.fillRect(x, y, 1.5, len)
      y += len
    }
  })
  t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(7, 7)
  return t
}

function createGallery(host, onSelect, onNear) {
  const renderer = new THREE.WebGLRenderer({ antialias: true })
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2))
  renderer.outputColorSpace = THREE.SRGBColorSpace
  renderer.domElement.className = 'tarig-world-canvas'
  host.appendChild(renderer.domElement)
  const scene = new THREE.Scene(); scene.background = new THREE.Color('#2a2621')
  const camera = new THREE.PerspectiveCamera(60, 1, .1, 100)
  camera.rotation.order = 'YXZ'
  const flat = (color, extra) => new THREE.MeshBasicMaterial({ color, side: THREE.DoubleSide, ...extra })
  const add = (geometry, material, position, ry = 0, parent = scene) => {
    const m = new THREE.Mesh(geometry, material)
    if (position) m.position.copy(position)
    m.rotation.y = ry; parent.add(m); return m
  }
  const curve = (r, height) => new THREE.CylinderGeometry(r, r, height, 128, 1, true, A0 + Math.PI / 2, A1 - A0)
  const sector = (inner, outer) => new THREE.RingGeometry(inner, outer, 128, 1, A0, A1 - A0)

  const wallMat = flat(0xffffff, { map: wallTexture() })
  add(curve(R, H), wallMat, new THREE.Vector3(0, H / 2, 0))
  add(curve(R, H), wallMat, new THREE.Vector3(0, -H / 2, 0)).scale.y = -1 // reflection
  add(curve(RI, H), flat(0x8f877b), new THREE.Vector3(0, H / 2, 0))
  const floor = add(sector(RI, R), flat(0xffffff, { map: woodTexture(), transparent: true, opacity: .84, depthWrite: false }))
  floor.rotation.x = -Math.PI / 2
  add(sector(RI, R), flat(0xb4aa9c), new THREE.Vector3(0, H, 0)).rotation.x = -Math.PI / 2
  add(sector(R - 2.3, R - 2.15), flat(0x6d655a), new THREE.Vector3(0, H - .02, 0)).rotation.x = -Math.PI / 2
  EXHIBITS.forEach((_, i) => {
    const a = angleOf(i)
    add(new THREE.CylinderGeometry(.11, .15, .34, 16), flat(0xd8d3ca), point(a, R - 2.22, H - .22))
    add(new THREE.SphereGeometry(.09, 12, 8), flat(0xfff6da), point(a, R - 2.18, H - .4))
  })

  // End wall with a doorway into a second lit room, and the start wall behind the visitor.
  const radial = (a, from, to, y, height, color) =>
    add(new THREE.BoxGeometry(to - from, height, .2), flat(color), point(a, (from + to) / 2, y), a)
  radial(A1, RI, 14, H / 2, H, 0xbdb6ab); radial(A1, 17, R, H / 2, H, 0xc6c0b6); radial(A1, 14, 17, 4.1, 1.8, 0xc1bbb0)
  radial(A1 + .12, 13, 18, H / 2, H, 0xe6cfa8)
  radial(A0, RI, R, H / 2, H, 0x9d968a)
  for (const a of [.45, .95]) {
    add(new THREE.BoxGeometry(.8, .16, 2.2), flat(0x4a3526), point(a, RI + 1.3, .5), a)
    for (const d of [-.04, .04]) add(new THREE.BoxGeometry(.65, .42, .1), flat(0x211a14), point(a + d, RI + 1.3, .21), a)
  }

  const loader = new THREE.TextureLoader()
  const clickable = []
  let alive = true
  function hang(position, ry, w, h, url, title, index) {
    const group = new THREE.Group(); group.position.copy(position); group.rotation.y = ry; scene.add(group)
    const mirror = new THREE.Group(); mirror.position.set(position.x, -position.y, position.z); mirror.rotation.y = ry; mirror.scale.y = -1; scene.add(mirror)
    const print = flat(0xffffff, { map: canvasTexture(512, 512, c => {
      c.fillStyle = '#4b463f'; c.fillRect(0, 0, 512, 512); c.fillStyle = '#f4efe6'; c.textAlign = 'center'; c.font = '34px Georgia'; c.fillText(title, 256, 262)
    }) })
    for (const g of [group, mirror]) {
      add(new THREE.BoxGeometry(w + .36, h + .36, .1), flat(0xbfa57f), null, 0, g)
      add(new THREE.PlaneGeometry(w + .24, h + .24), flat(0xf7f4ee), new THREE.Vector3(0, 0, .056), 0, g)
      add(new THREE.PlaneGeometry(w, h), print, new THREE.Vector3(0, 0, .062), 0, g)
    }
    loader.load(url, t => {
      if (!alive) return t.dispose()
      t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = renderer.capabilities.getMaxAnisotropy()
      const ratio = (t.image.width / t.image.height) / (w / h)
      if (ratio > 1) { t.repeat.x = 1 / ratio; t.offset.x = (1 - 1 / ratio) / 2 } else { t.repeat.y = ratio; t.offset.y = (1 - ratio) / 2 }
      print.map.dispose(); print.map = t; print.needsUpdate = true
    })
    group.userData.index = index; clickable.push(group)
  }
  EXHIBITS.forEach((item, i) => hang(point(angleOf(i), R - .14, 2.3), angleOf(i) - Math.PI / 2, 2.5, 2.75, item.image, item.title, i))
  hang(point(A1, 19.5, 2.3).add(new THREE.Vector3(Math.sin(A1), 0, Math.cos(A1)).multiplyScalar(.18)), A1, 2.4, 2.42, PROFILE, 'Tarig Abdullah', -1)

  const pos = point(0, R - 5.2)
  let yaw = -.5, pitch = 0, zoom = 0, baseFov = 60, goal = null, travel = 0, near = -2, raf = 0
  const keys = new Set(), pointers = new Map(), raycaster = new THREE.Raycaster()
  let moved = false, pinch = 0

  function focus(i) {
    const a = angleOf(i), narrow = host.clientWidth <= 700
    const half = Math.tan(THREE.MathUtils.degToRad(baseFov / 2))
    const d = THREE.MathUtils.clamp(3.4 / (2 * half * camera.aspect), 5, R - RI - .8)
    goal = { pos: point(a, R - d), yaw: a - Math.PI / 2 - (narrow ? 0 : .22), pitch: narrow ? -.18 : 0 }
    zoom = 0; travel = 0; onSelect(i)
  }
  const manual = () => { goal = null }
  function resize() {
    const w = host.clientWidth, h = host.clientHeight; if (!w || !h) return
    renderer.setSize(w, h, false); camera.aspect = w / h; baseFov = w < h ? 74 : 60; camera.updateProjectionMatrix()
  }
  const spread = () => { const [p, q] = [...pointers.values()]; return Math.hypot(p.x - q.x, p.y - q.y) }
  function down(e) {
    pointers.set(e.pointerId, { x: e.clientX, y: e.clientY }); renderer.domElement.setPointerCapture(e.pointerId)
    if (pointers.size === 1) moved = false; else { moved = true; pinch = spread() }
  }
  function move(e) {
    const p = pointers.get(e.pointerId); if (!p) return
    const dx = e.clientX - p.x, dy = e.clientY - p.y
    if (!moved && Math.hypot(dx, dy) < 6) return
    moved = true; manual(); p.x = e.clientX; p.y = e.clientY
    if (pointers.size === 2) { const d = spread(); zoom = THREE.MathUtils.clamp(zoom + (pinch - d) * .12, -30, 10); pinch = d; return }
    yaw += dx * .0035; pitch = THREE.MathUtils.clamp(pitch + dy * .0028, -.5, .5)
  }
  function up(e) {
    if (pointers.delete(e.pointerId) && !moved && e.type === 'pointerup') {
      const box = renderer.domElement.getBoundingClientRect()
      raycaster.setFromCamera(new THREE.Vector2((e.clientX - box.left) / box.width * 2 - 1, 1 - (e.clientY - box.top) / box.height * 2), camera)
      let hit = raycaster.intersectObjects(clickable, true)[0]?.object
      while (hit && hit.userData.index === undefined) hit = hit.parent
      if (hit && hit.userData.index >= 0) focus(hit.userData.index)
    }
  }
  function wheel(e) { e.preventDefault(); manual(); travel = THREE.MathUtils.clamp(travel - e.deltaY * .012, -5, 5) }
  const MOVES = ['w', 'a', 's', 'd', 'arrowup', 'arrowdown', 'arrowleft', 'arrowright']
  function keyDown(e) { const k = e.key.toLowerCase(); if (MOVES.includes(k)) { e.preventDefault(); manual(); travel = 0; keys.add(k) } }
  function keyUp(e) { keys.delete(e.key.toLowerCase()) }
  const clearKeys = () => keys.clear()
  const el = renderer.domElement
  el.addEventListener('pointerdown', down); el.addEventListener('pointermove', move)
  el.addEventListener('pointerup', up); el.addEventListener('pointercancel', up)
  el.addEventListener('wheel', wheel, { passive: false })
  window.addEventListener('keydown', keyDown); window.addEventListener('keyup', keyUp); window.addEventListener('blur', clearKeys)
  const observer = new ResizeObserver(resize); observer.observe(host); resize()

  const clock = new THREE.Clock()
  function animate() {
    raf = requestAnimationFrame(animate)
    const dt = Math.min(clock.getDelta(), .05), k = 1 - Math.exp(-4 * dt)
    const on = (...n) => n.some(x => keys.has(x)) ? 1 : 0
    let step = (on('w', 'arrowup') - on('s', 'arrowdown')) * 4 * dt
    const side = (on('d', 'arrowright') - on('a', 'arrowleft')) * 3 * dt
    if (travel) { const t = travel * Math.min(1, 5 * dt); step += t; travel = Math.abs(travel - t) < .01 ? 0 : travel - t }
    if (goal) {
      pos.lerp(goal.pos, k); pitch += (goal.pitch - pitch) * k
      yaw += Math.atan2(Math.sin(goal.yaw - yaw), Math.cos(goal.yaw - yaw)) * k
    } else if (step || side) {
      // Walking follows the curve of the hall.
      const a = Math.atan2(-pos.z, pos.x), r = Math.hypot(pos.x, pos.z)
      const na = THREE.MathUtils.clamp(a + step / r, A0 + .03, A1 - .12)
      pos.copy(point(na, THREE.MathUtils.clamp(r + side, RI + .8, R - 2.2)))
      yaw += na - a
    }
    const a = Math.atan2(-pos.z, pos.x)
    const closest = THREE.MathUtils.clamp(Math.round((a + .12 - angleOf(0)) / .2), 0, EXHIBITS.length - 1)
    if (closest !== near) { near = closest; onNear(closest) }
    camera.position.set(pos.x, 2.15, pos.z); camera.rotation.set(pitch, yaw, 0)
    const fov = THREE.MathUtils.clamp(baseFov + zoom, 30, 84)
    if (Math.abs(fov - camera.fov) > .01) { camera.fov += (fov - camera.fov) * Math.min(1, 10 * dt); camera.updateProjectionMatrix() }
    renderer.render(scene, camera)
  }
  animate()

  return {
    focus,
    walk(direction) { manual(); travel = direction * 3 },
    release() { goal = null },
    dispose() {
      alive = false; cancelAnimationFrame(raf); observer.disconnect()
      window.removeEventListener('keydown', keyDown); window.removeEventListener('keyup', keyUp); window.removeEventListener('blur', clearKeys)
      scene.traverse(o => { o.geometry?.dispose(); o.material?.map?.dispose(); o.material?.dispose() })
      renderer.dispose(); renderer.forceContextLoss(); el.remove()
    },
  }
}

export default function TarigGallery({ onClose }) {
  const host = useRef(null), api = useRef(null)
  const [selected, setSelected] = useState(-1)
  const [near, setNear] = useState(0)
  const [full, setFull] = useState(false)
  const [zoomed, setZoomed] = useState(false)
  const [origin, setOrigin] = useState('50% 50%')

  useEffect(() => {
    api.current = createGallery(host.current, setSelected, setNear)
    const overflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    return () => { api.current.dispose(); document.body.style.overflow = overflow }
  }, [])

  const close = () => { setSelected(-1); api.current.release() }
  const go = i => { setZoomed(false); api.current.focus((i + EXHIBITS.length) % EXHIBITS.length) }

  useEffect(() => {
    function key(e) {
      if (e.key !== 'Escape') return
      if (full) setFull(false); else if (selected >= 0) close(); else onClose()
    }
    window.addEventListener('keydown', key)
    return () => window.removeEventListener('keydown', key)
  })

  const item = EXHIBITS[selected]
  const current = selected >= 0 ? selected : near
  const point_ = e => { const b = e.currentTarget.getBoundingClientRect(); setOrigin(`${(e.clientX - b.left) / b.width * 100}% ${(e.clientY - b.top) / b.height * 100}%`) }

  // Portal to <body> so parent page styles cannot box in or clip the exhibition.
  return createPortal(
    <div className="tarig-gallery" role="dialog" aria-modal="true" aria-label="Tarig Abdullah exhibition">
      <div className="tarig-world" ref={host} />
      <header className="tarig-hud">
        <div><strong>Tarig Abdullah</strong><small>Photographer and video editor</small></div>
        <button onClick={onClose}>Exit gallery</button>
      </header>
      {!item && <p className="tarig-hint">Drag to look. Scroll or use arrow keys to walk. Select a photo to view it.</p>}
      <nav className="tarig-tour">
        <button onClick={() => api.current.walk(1)} aria-label="Walk forward">↑</button>
        <button onClick={() => api.current.walk(-1)} aria-label="Walk back">↓</button>
        <button onClick={() => go(current - 1)} aria-label="Previous photo">‹</button>
        <button className="tarig-title" onClick={() => go(current)}>{EXHIBITS[current].title}<small>{current + 1} of {EXHIBITS.length}</small></button>
        <button onClick={() => go(current + 1)} aria-label="Next photo">›</button>
      </nav>
      {item && <aside className="tarig-detail" key={selected}>
        <button className="tarig-x" onClick={close} aria-label="Close details">×</button>
        <h2>{item.title}</h2>
        <p>{item.description}</p>
        <button className="tarig-view" onClick={() => { setZoomed(false); setFull(true) }}>View full photo</button>
        <small>Sample image, not Tarig’s own work.</small>
      </aside>}
      {full && item && <div className="tarig-full">
        <img src={item.image} alt={item.title} className={zoomed ? 'zoomed' : ''} style={{ transformOrigin: origin }}
          onClick={e => { point_(e); setZoomed(z => !z) }} onPointerMove={e => { if (zoomed) point_(e) }} />
        <button onClick={() => setFull(false)}>Close photo</button>
        <p>Click or tap to zoom. Move to explore the detail.</p>
      </div>}
    </div>, document.body)
}
