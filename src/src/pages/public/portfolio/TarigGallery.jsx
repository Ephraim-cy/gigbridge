import { useEffect, useRef, useState } from 'react'
import * as THREE from 'three'
import './TarigGallery.css'

const PROFILE = new URL('./assets/tarig-profile.jpg', import.meta.url).href

// These are presentation-only sample images. Replace them with Tarig's own work
// before publishing the portfolio as a factual project gallery.
const EXHIBITS = [
  { title: 'Wedding stories', category: 'EVENT PHOTOGRAPHY', description: 'A sample direction for capturing meaningful celebrations.', image: 'https://images.unsplash.com/photo-1519741497674-611481863552?w=1200&q=85' },
  { title: 'Celebrations', category: 'EVENT PHOTOGRAPHY', description: 'Color, atmosphere and the moments people remember.', image: 'https://images.unsplash.com/photo-1511795409834-ef04bbd61622?w=1200&q=85' },
  { title: 'Portrait studies', category: 'PORTRAIT PHOTOGRAPHY', description: 'Personal portraits with a considered sense of light.', image: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=1200&q=85' },
  { title: 'Everyday stories', category: 'LIFESTYLE', description: 'Small details and candid moments, framed with intention.', image: 'https://images.unsplash.com/photo-1511988617509-a57c8a288659?w=1200&q=85' },
  { title: 'Visual sequences', category: 'VIDEO EDITING', description: 'A space for short films, event highlights and edits.', image: 'https://images.unsplash.com/photo-1492619375914-88005aa9e8fb?w=1200&q=85' },
  { title: 'Creative details', category: 'PHOTOGRAPHY', description: 'A flexible showcase for the range of assignments Tarig takes on.', image: 'https://images.unsplash.com/photo-1492691527719-9d1e07e534b4?w=1200&q=85' },
]

const PHOTO_URLS = [
  'https://images.unsplash.com/photo-1519741497674-611481863552?w=1200&q=85',
  'https://images.unsplash.com/photo-1511795409834-ef04bbd61622?w=1200&q=85',
  'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=1200&q=85',
  'https://images.unsplash.com/photo-1511988617509-a57c8a288659?w=1200&q=85',
  'https://images.unsplash.com/photo-1492619375914-88005aa9e8fb?w=1200&q=85',
  'https://images.unsplash.com/photo-1492691527719-9d1e07e534b4?w=1200&q=85',
]

function makeTextTexture(title, subtitle) {
  const canvas = document.createElement('canvas')
  canvas.width = 1024; canvas.height = 512
  const c = canvas.getContext('2d')
  const g = c.createLinearGradient(0, 0, 1024, 512)
  g.addColorStop(0, '#102a20'); g.addColorStop(1, '#07130f')
  c.fillStyle = g; c.fillRect(0, 0, 1024, 512)
  c.strokeStyle = '#d8b85b'; c.lineWidth = 5; c.strokeRect(34, 34, 956, 444)
  c.fillStyle = '#f5f1e7'; c.font = '500 62px Georgia'; c.fillText(title, 76, 230)
  c.fillStyle = '#d8b85b'; c.font = '24px Arial'; c.fillText(subtitle, 80, 290)
  const texture = new THREE.CanvasTexture(canvas); texture.colorSpace = THREE.SRGBColorSpace
  return texture
}

function createGallery(host, onSelect) {
  const scene = new THREE.Scene()
  scene.background = new THREE.Color('#f1f0eb')
  scene.fog = new THREE.Fog('#f1f0eb', 23, 48)
  const camera = new THREE.PerspectiveCamera(66, 1, .1, 100)
  camera.position.set(0, 1.68, 0)
  const renderer = new THREE.WebGLRenderer({ antialias: true, powerPreference: 'high-performance' })
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, window.innerWidth < 700 ? 1.45 : 2))
  renderer.outputColorSpace = THREE.SRGBColorSpace
  renderer.toneMapping = THREE.ACESFilmicToneMapping
  renderer.toneMappingExposure = 1.12
  host.appendChild(renderer.domElement)
  renderer.domElement.className = 'tarig-world-canvas'

  scene.add(new THREE.HemisphereLight(0xffffff, 0xb8b5ac, 2.05))
  const ambient = new THREE.AmbientLight(0xffffff, .55); scene.add(ambient)
  const warm = new THREE.PointLight(0xffedcf, 82, 30); warm.position.set(0, 5.1, 0); scene.add(warm)
  const daylight = new THREE.PointLight(0xe7f1ff, 42, 26); daylight.position.set(-7, 4.5, -4); scene.add(daylight)
  const softGold = new THREE.PointLight(0xffdca0, 35, 24); softGold.position.set(7, 4.6, 5); scene.add(softGold)

  const radius = 14.5, roomHeight = 6.6
  const floorMat = new THREE.MeshStandardMaterial({ color: 0xe8e6df, roughness: .27, metalness: .04 })
  const wallMat = new THREE.MeshStandardMaterial({ color: 0xf8f7f2, roughness: .88, side: THREE.DoubleSide })
  const ceilingMat = new THREE.MeshStandardMaterial({ color: 0xfaf9f5, roughness: .92, side: THREE.DoubleSide })
  const trimMat = new THREE.MeshStandardMaterial({ color: 0xb79a61, metalness: .48, roughness: .3 })
  const shadowMat = new THREE.MeshStandardMaterial({ color: 0xd7d4cc, roughness: .9 })

  // A true circular white-cube exhibition room, rather than the previous narrow corridor.
  const floor = new THREE.Mesh(new THREE.CircleGeometry(radius, 128), floorMat)
  floor.rotation.x = -Math.PI / 2; floor.position.y = 0; scene.add(floor)
  const wall = new THREE.Mesh(new THREE.CylinderGeometry(radius, radius, roomHeight, 128, 1, true), wallMat)
  wall.position.y = roomHeight / 2; wall.rotation.y = Math.PI; scene.add(wall)
  const ceiling = new THREE.Mesh(new THREE.CircleGeometry(radius, 128), ceilingMat)
  ceiling.rotation.x = Math.PI / 2; ceiling.position.y = roomHeight; scene.add(ceiling)

  // Layered ceiling rings, recessed cove lighting and a soft central skylight.
  for (const r of [4.2, 8.4, 12.6]) {
    const ring = new THREE.Mesh(new THREE.TorusGeometry(r, .035, 8, 160), trimMat)
    ring.rotation.x = Math.PI / 2; ring.position.y = 6.18; scene.add(ring)
  }
  const skylight = new THREE.Mesh(new THREE.CircleGeometry(3.35, 64), new THREE.MeshBasicMaterial({ color: 0xffffff, transparent: true, opacity: .42 }))
  skylight.rotation.x = Math.PI / 2; skylight.position.y = 6.12; scene.add(skylight)
  const floorRing = new THREE.Mesh(new THREE.TorusGeometry(5.2, .018, 8, 128), new THREE.MeshStandardMaterial({ color: 0xc7c2b5, roughness: .55 }))
  floorRing.rotation.x = Math.PI / 2; floorRing.position.y = .018; scene.add(floorRing)
  const centerDisc = new THREE.Mesh(new THREE.CircleGeometry(2.1, 64), new THREE.MeshStandardMaterial({ color: 0xf2f0e9, roughness: .36 }))
  centerDisc.rotation.x = -Math.PI / 2; centerDisc.position.y = .012; scene.add(centerDisc)

  // Soft pools of gallery light around the perimeter.
  for (let i = 0; i < 12; i++) {
    const a = i * Math.PI * 2 / 12
    const light = new THREE.SpotLight(0xfff1d9, 23, 9, Math.PI / 5, .72, 1.3)
    light.position.set(Math.sin(a) * 10.5, 5.8, Math.cos(a) * 10.5)
    light.target.position.set(Math.sin(a) * 13.6, 2.6, Math.cos(a) * 13.6)
    scene.add(light, light.target)
  }

  const loader = new THREE.TextureLoader(); loader.crossOrigin = 'anonymous'
  const clickable = []
  function addFrame(item, index, angle) {
    const x = Math.sin(angle) * 13.55
    const z = Math.cos(angle) * 13.55
    const group = new THREE.Group()
    group.position.set(x, 2.75, z)
    group.rotation.y = Math.PI + angle
    const w = index % 3 === 0 ? 3.55 : 3.15
    const h = index % 3 === 0 ? 2.65 : 2.85
    const shadow = new THREE.Mesh(new THREE.BoxGeometry(w + .48, h + .48, .18), shadowMat)
    shadow.position.z = -.12; group.add(shadow)
    const outer = new THREE.Mesh(new THREE.BoxGeometry(w + .34, h + .34, .16), trimMat)
    outer.position.z = 0; group.add(outer)
    const mat = new THREE.MeshBasicMaterial({ map: makeTextTexture(item.title, item.category), color: 0xffffff })
    const imagePlane = new THREE.Mesh(new THREE.PlaneGeometry(w, h), mat)
    imagePlane.position.z = .105; group.add(imagePlane)
    if (item.image) loader.load(item.image, texture => {
      texture.colorSpace = THREE.SRGBColorSpace
      texture.anisotropy = renderer.capabilities.getMaxAnisotropy()
      texture.minFilter = THREE.LinearMipmapLinearFilter
      texture.magFilter = THREE.LinearFilter
      mat.map = texture; mat.needsUpdate = true
    }, undefined, () => {})
    // Small museum-style caption plate below each artwork.
    const plaqueCanvas = document.createElement('canvas'); plaqueCanvas.width = 768; plaqueCanvas.height = 128
    const pc = plaqueCanvas.getContext('2d'); pc.fillStyle = '#f7f6f1'; pc.fillRect(0,0,768,128)
    pc.fillStyle = '#25251f'; pc.font = '26px Georgia'; pc.fillText(item.title.toUpperCase(), 24, 48)
    pc.fillStyle = '#77746c'; pc.font = '17px Arial'; pc.fillText(item.category, 24, 84)
    const plaqueTex = new THREE.CanvasTexture(plaqueCanvas); plaqueTex.colorSpace = THREE.SRGBColorSpace
    const plaque = new THREE.Mesh(new THREE.PlaneGeometry(w, .48), new THREE.MeshBasicMaterial({ map: plaqueTex }))
    plaque.position.set(0, -h / 2 - .37, .12); group.add(plaque)
    group.userData.exhibitIndex = index
    scene.add(group); clickable.push(group)
  }
  // Artwork follows the curved perimeter like a real exhibition, with generous breathing room.
  EXHIBITS.forEach((item, i) => addFrame(item, i, -Math.PI / 2 + i * (Math.PI * 2 / EXHIBITS.length)))

  // A central sculptural portrait feature gives the room a clear focal point.
  const plinth = new THREE.Mesh(new THREE.CylinderGeometry(1.15, 1.28, .42, 64), new THREE.MeshStandardMaterial({ color: 0xfaf9f4, roughness: .28 }))
  plinth.position.set(0, .21, 0); scene.add(plinth)
  const portraitFrame = new THREE.Mesh(new THREE.BoxGeometry(2.55, 3.45, .16), trimMat)
  portraitFrame.position.set(0, 2.2, -.12); scene.add(portraitFrame)
  const portraitMat = new THREE.MeshBasicMaterial({ color: 0xffffff })
  const portrait = new THREE.Mesh(new THREE.PlaneGeometry(2.36, 3.26), portraitMat)
  portrait.position.set(0, 2.2, -.025); scene.add(portrait)
  loader.load(PROFILE, t => { t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = renderer.capabilities.getMaxAnisotropy(); portraitMat.map = t; portraitMat.needsUpdate = true })

  const raycaster = new THREE.Raycaster(), pointer = new THREE.Vector2()
  let yaw = Math.PI, pitch = 0, dragging = false, lastX = 0, lastY = 0, pointerMoved = false
  let activePointers = new Map(), pinchStart = 0, baseFov = camera.fov
  const keys = new Set(); let joystick = { x: 0, y: 0 }, raf = 0, active = true
  const maxRadius = 10.4
  function resize() { const w = host.clientWidth, h = host.clientHeight; if (!w || !h) return; renderer.setSize(w, h, false); camera.aspect = w / h; camera.updateProjectionMatrix() }
  function down(e) {
    activePointers.set(e.pointerId, { x: e.clientX, y: e.clientY })
    if (activePointers.size === 2) { const pts = [...activePointers.values()]; pinchStart = Math.hypot(pts[0].x-pts[1].x, pts[0].y-pts[1].y); baseFov = camera.fov; dragging = false; return }
    dragging = true; pointerMoved = false; lastX = e.clientX; lastY = e.clientY
    renderer.domElement.setPointerCapture?.(e.pointerId)
  }
  function move(e) {
    if (activePointers.has(e.pointerId)) activePointers.set(e.pointerId, { x: e.clientX, y: e.clientY })
    if (activePointers.size === 2) { const pts=[...activePointers.values()]; const d=Math.hypot(pts[0].x-pts[1].x,pts[0].y-pts[1].y); if(pinchStart>0){camera.fov=THREE.MathUtils.clamp(baseFov*pinchStart/Math.max(1,d),38,76);camera.updateProjectionMatrix()} return }
    if (!dragging) return
    const dx=e.clientX-lastX, dy=e.clientY-lastY
    if(Math.abs(dx)+Math.abs(dy)>3) pointerMoved=true
    yaw -= dx*.004; pitch=THREE.MathUtils.clamp(pitch-dy*.003,-.62,.62)
    lastX=e.clientX;lastY=e.clientY
  }
  function up(e) {
    activePointers.delete(e.pointerId); if(activePointers.size<2)pinchStart=0
    if(dragging&&!pointerMoved){const r=renderer.domElement.getBoundingClientRect();pointer.set((e.clientX-r.left)/r.width*2-1,-((e.clientY-r.top)/r.height)*2+1);raycaster.setFromCamera(pointer,camera);const hit=raycaster.intersectObjects(clickable,true)[0];if(hit){let obj=hit.object;while(obj&&obj.userData.exhibitIndex===undefined)obj=obj.parent;if(obj)onSelect(obj.userData.exhibitIndex)}}
    dragging=false
  }
  function keyDown(e){const k=e.key.toLowerCase();if(['w','a','s','d','arrowup','arrowdown','arrowleft','arrowright'].includes(k)){keys.add(k);e.preventDefault()}}
  function keyUp(e){keys.delete(e.key.toLowerCase())}
  function wheel(e){e.preventDefault();camera.fov=THREE.MathUtils.clamp(camera.fov+Math.sign(e.deltaY)*2,38,76);camera.updateProjectionMatrix()}
  function cancel(e){activePointers.delete(e.pointerId);dragging=false;pinchStart=0}
  renderer.domElement.addEventListener('pointerdown',down);renderer.domElement.addEventListener('pointermove',move);renderer.domElement.addEventListener('pointerup',up);renderer.domElement.addEventListener('pointercancel',cancel);renderer.domElement.addEventListener('wheel',wheel,{passive:false})
  window.addEventListener('keydown',keyDown);window.addEventListener('keyup',keyUp)
  const resizeObserver=new ResizeObserver(resize);resizeObserver.observe(host);resize()
  const clock=new THREE.Clock()
  function animate(){if(!active)return;raf=requestAnimationFrame(animate);const dt=Math.min(clock.getDelta(),.04)
    const forward=(keys.has('w')||keys.has('arrowup')?1:0)-(keys.has('s')||keys.has('arrowdown')?1:0)-joystick.y
    const strafe=(keys.has('d')||keys.has('arrowright')?1:0)-(keys.has('a')||keys.has('arrowleft')?1:0)+joystick.x
    const dir=new THREE.Vector3(strafe,0,-forward);if(dir.lengthSq()>0)dir.normalize().multiplyScalar(3.3*dt).applyAxisAngle(new THREE.Vector3(0,1,0),yaw)
    camera.position.x+=dir.x;camera.position.z+=dir.z
    const dist=Math.hypot(camera.position.x,camera.position.z);if(dist>maxRadius){camera.position.x*=maxRadius/dist;camera.position.z*=maxRadius/dist}
    camera.position.y=1.68;camera.rotation.order='YXZ';camera.rotation.y=yaw;camera.rotation.x=pitch
    renderer.render(scene,camera)
  }
  animate()
  return {setJoystick(x,y){joystick={x,y}},dispose(){active=false;cancelAnimationFrame(raf);resizeObserver.disconnect();renderer.domElement.removeEventListener('pointerdown',down);renderer.domElement.removeEventListener('pointermove',move);renderer.domElement.removeEventListener('pointerup',up);renderer.domElement.removeEventListener('pointercancel',cancel);renderer.domElement.removeEventListener('wheel',wheel);window.removeEventListener('keydown',keyDown);window.removeEventListener('keyup',keyUp);renderer.dispose();renderer.forceContextLoss();scene.traverse(o=>{if(o.geometry)o.geometry.dispose();if(o.material){const mats=Array.isArray(o.material)?o.material:[o.material];mats.forEach(m=>{if(m.map)m.map.dispose();m.dispose()})}});renderer.domElement.remove()}}
}

export default function TarigGallery({ onClose }) {
  const host = useRef(null), sceneApi = useRef(null), joyRef = useRef(null)
  const [selected, setSelected] = useState(-1)
  useEffect(() => {
    sceneApi.current = createGallery(host.current, setSelected)
    return () => sceneApi.current?.dispose()
  }, [])
  function joystickMove(e) {
    const rect = joyRef.current.getBoundingClientRect()
    const x = (e.clientX - (rect.left + rect.width / 2)) / (rect.width / 2)
    const y = (e.clientY - (rect.top + rect.height / 2)) / (rect.height / 2)
    const len = Math.hypot(x, y) || 1
    sceneApi.current?.setJoystick(x / Math.max(1, len), y / Math.max(1, len))
  }
  const item = EXHIBITS[selected]
  return (
    <div className="tarig-gallery" role="dialog" aria-modal="true" aria-label="Tarig Abdullah 3D portfolio">
      <div className="tarig-world" ref={host} />
      <header className="tarig-hud"><div><span className="tarig-eyebrow">AN IMMERSIVE PORTFOLIO</span><strong>TARIG <i>ABDULLAH</i></strong><small>PHOTOGRAPHER · VIDEO EDITOR</small></div><button className="tarig-close" onClick={onClose} aria-label="Close gallery">× <span>Exit gallery</span></button></header>
      <div className="tarig-controls"><span className="desktop-hint">WASD / ARROWS <b>MOVE</b> · DRAG <b>LOOK</b> · SCROLL <b>ZOOM</b> · CLICK ART <b>VIEW</b></span><span className="mobile-hint">DRAG TO LOOK · PINCH TO ZOOM · JOYSTICK TO WALK · TAP ART</span></div>
      <div className="tarig-crosshair" aria-hidden="true">+</div>
      <div className="tarig-joystick" ref={joyRef} onPointerDown={e => { e.currentTarget.setPointerCapture(e.pointerId); joystickMove(e) }} onPointerMove={e => { if (e.buttons) joystickMove(e) }} onPointerUp={() => sceneApi.current?.setJoystick(0,0)} onPointerCancel={() => sceneApi.current?.setJoystick(0,0)}><span>MOVE</span></div>
      <div className="tarig-bottom-note"><span>01 / WALK THROUGH THE GALLERY</span><span>BUILT FOR DESKTOP & MOBILE</span></div>
      {item && <div className="tarig-detail"><button onClick={() => setSelected(-1)} aria-label="Close project details">×</button><img src={item.image} alt={item.title} /><span>{item.category}</span><h2>{item.title}</h2><p>{item.description}</p><small>Illustrative sample image — replace with Tarig's original work.</small></div>}
    </div>
  )
}
