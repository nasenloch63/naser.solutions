"use client"

import { useEffect, useRef, useState } from "react"
import type * as ThreeTypes from "three"
import { Aperture, Camera, Radio, Video } from "lucide-react"

export interface StudioTalent {
  id: number
  code: string
  name: string
  role: string
  format: string
  accentHex: number
  accentCss: string
  lensMm: string
}

const STUDIO_TALENTS: StudioTalent[] = [
  {
    id: 0,
    code: "01",
    name: "LUNA",
    role: "UGC Creator",
    format: "9:16 UGC HOOK",
    accentHex: 0xc084fc,
    accentCss: "#c084fc",
    lensMm: "35mm T1.5",
  },
  {
    id: 1,
    code: "02",
    name: "KAI",
    role: "Cinematic Reels",
    format: "4K 60FPS REEL",
    accentHex: 0xa855f7,
    accentCss: "#a855f7",
    lensMm: "24mm T1.4",
  },
  {
    id: 2,
    code: "03",
    name: "MAYA",
    role: "Editorial Photo",
    format: "STUDIO PORTRAIT",
    accentHex: 0xe879f9,
    accentCss: "#e879f9",
    lensMm: "50mm T1.2",
  },
  {
    id: 3,
    code: "04",
    name: "ZED",
    role: "Brand Film",
    format: "ANAMORPHIC RAW",
    accentHex: 0x818cf8,
    accentCss: "#818cf8",
    lensMm: "85mm T1.8",
  },
]

function buildCinemaCamera(THREE: typeof ThreeTypes) {
  const camRoot = new THREE.Group()

  const matteBody = new THREE.MeshStandardMaterial({
    color: 0x241c38,
    roughness: 0.34,
    metalness: 0.65,
  })
  const darkMetal = new THREE.MeshStandardMaterial({
    color: 0x161026,
    roughness: 0.25,
    metalness: 0.82,
  })
  const neonPurple = new THREE.MeshStandardMaterial({
    color: 0xc084fc,
    emissive: 0xa855f7,
    emissiveIntensity: 2.2,
    roughness: 0.2,
    metalness: 0.2,
  })
  const neonMagenta = new THREE.MeshStandardMaterial({
    color: 0xf0abfc,
    emissive: 0xd946ef,
    emissiveIntensity: 2.4,
    roughness: 0.2,
    metalness: 0.2,
  })
  const glassLens = new THREE.MeshPhysicalMaterial({
    color: 0x2e1065,
    emissive: 0x6d28d9,
    emissiveIntensity: 0.45,
    roughness: 0.05,
    metalness: 0.1,
    transmission: 0.35,
    clearcoat: 1,
    clearcoatRoughness: 0.06,
  })

  // Main Cinema Camera Chassis (RED / ARRI-inspired) with subtle neon wireframe edge
  const body = new THREE.Mesh(new THREE.BoxGeometry(1.18, 0.82, 1.55), matteBody)
  const bodyEdges = new THREE.LineSegments(
    new THREE.EdgesGeometry(new THREE.BoxGeometry(1.19, 0.83, 1.56)),
    new THREE.LineBasicMaterial({ color: 0xa855f7, transparent: true, opacity: 0.42 }),
  )
  camRoot.add(body, bodyEdges)

  // Rear V-Mount Battery Pack
  const battery = new THREE.Mesh(new THREE.BoxGeometry(0.92, 0.68, 0.38), darkMetal)
  battery.position.set(0, -0.02, -0.94)
  camRoot.add(battery)

  // Glowing side accent rails
  const railGeo = new THREE.BoxGeometry(0.04, 0.08, 1.24)
  const railL = new THREE.Mesh(railGeo, neonPurple)
  railL.position.set(0.61, 0.16, 0)
  const railR = new THREE.Mesh(railGeo, neonPurple)
  railR.position.set(-0.61, 0.16, 0)
  camRoot.add(railL, railR)

  // Top Cinema Handle
  const handlePostF = new THREE.Mesh(new THREE.BoxGeometry(0.14, 0.28, 0.14), darkMetal)
  handlePostF.position.set(0, 0.54, 0.44)
  const handlePostB = new THREE.Mesh(new THREE.BoxGeometry(0.14, 0.28, 0.14), darkMetal)
  handlePostB.position.set(0, 0.54, -0.42)
  const handleBar = new THREE.Mesh(new THREE.BoxGeometry(0.18, 0.13, 1.26), matteBody)
  handleBar.position.set(0, 0.69, 0.02)
  const handleGlow = new THREE.Mesh(new THREE.BoxGeometry(0.2, 0.03, 0.86), neonMagenta)
  handleGlow.position.set(0, 0.76, 0.02)
  camRoot.add(handlePostF, handlePostB, handleBar, handleGlow)

  // External Director Monitor on top-right
  const monitorArm = new THREE.Mesh(new THREE.CylinderGeometry(0.03, 0.03, 0.34, 12), darkMetal)
  monitorArm.position.set(0.38, 0.62, -0.25)
  monitorArm.rotation.z = -0.35
  const monitorFrame = new THREE.Mesh(new THREE.BoxGeometry(0.66, 0.4, 0.07), darkMetal)
  monitorFrame.position.set(0.54, 0.84, -0.34)
  monitorFrame.rotation.y = -0.28
  const monitorScreen = new THREE.Mesh(
    new THREE.PlaneGeometry(0.56, 0.3),
    new THREE.MeshBasicMaterial({ color: 0x9333ea }),
  )
  monitorScreen.position.set(0, 0, -0.04)
  monitorScreen.rotation.y = Math.PI
  monitorFrame.add(monitorScreen)
  camRoot.add(monitorArm, monitorFrame)

  // Cinema Lens Barrel (faces +Z)
  const lensGroup = new THREE.Group()
  lensGroup.position.set(0, -0.02, 0.78)

  const mountRing = new THREE.Mesh(new THREE.CylinderGeometry(0.38, 0.41, 0.18, 32), darkMetal)
  mountRing.rotation.x = Math.PI / 2
  mountRing.position.z = 0.09
  lensGroup.add(mountRing)

  const mainBarrel = new THREE.Mesh(new THREE.CylinderGeometry(0.35, 0.36, 0.76, 32), matteBody)
  mainBarrel.rotation.x = Math.PI / 2
  mainBarrel.position.z = 0.52
  lensGroup.add(mainBarrel)

  // Glowing Focus & Aperture Rings
  const focusRing = new THREE.Mesh(new THREE.TorusGeometry(0.375, 0.028, 16, 40), neonPurple)
  focusRing.position.z = 0.44
  const irisRing = new THREE.Mesh(new THREE.TorusGeometry(0.37, 0.022, 16, 40), neonMagenta)
  irisRing.position.z = 0.72
  lensGroup.add(focusRing, irisRing)

  // Follow Focus Gear on the side
  const followFocus = new THREE.Mesh(new THREE.CylinderGeometry(0.18, 0.18, 0.14, 24), darkMetal)
  followFocus.rotation.z = Math.PI / 2
  followFocus.position.set(0.46, -0.18, 0.44)
  const ffTrim = new THREE.Mesh(new THREE.TorusGeometry(0.18, 0.016, 12, 24), neonPurple)
  ffTrim.rotation.y = Math.PI / 2
  ffTrim.position.set(0.53, -0.18, 0.44)
  lensGroup.add(followFocus, ffTrim)

  // Front Optical Glass Element
  const frontGlass = new THREE.Mesh(new THREE.SphereGeometry(0.3, 32, 20, 0, Math.PI * 2, 0, Math.PI * 0.42), glassLens)
  frontGlass.rotation.x = Math.PI / 2
  frontGlass.position.z = 0.78
  lensGroup.add(frontGlass)

  // Cinema Matte Box (angled trapezoidal sunshade)
  const matteBox = new THREE.Group()
  matteBox.position.z = 1.02
  const mbTop = new THREE.Mesh(new THREE.BoxGeometry(1.06, 0.06, 0.34), darkMetal)
  mbTop.position.set(0, 0.42, 0.05)
  mbTop.rotation.x = -0.18
  const mbBot = new THREE.Mesh(new THREE.BoxGeometry(1.02, 0.06, 0.28), darkMetal)
  mbBot.position.set(0, -0.4, 0.02)
  mbBot.rotation.x = 0.15
  const mbLeft = new THREE.Mesh(new THREE.BoxGeometry(0.06, 0.84, 0.3), darkMetal)
  mbLeft.position.set(-0.5, 0.01, 0.03)
  mbLeft.rotation.y = -0.16
  const mbRight = new THREE.Mesh(new THREE.BoxGeometry(0.06, 0.84, 0.3), darkMetal)
  mbRight.position.set(0.5, 0.01, 0.03)
  mbRight.rotation.y = 0.16
  const mbGlow = new THREE.LineSegments(
    new THREE.EdgesGeometry(new THREE.BoxGeometry(1.02, 0.82, 0.04)),
    new THREE.LineBasicMaterial({ color: 0xe879f9, transparent: true, opacity: 0.75 }),
  )
  mbGlow.position.z = 0.18
  matteBox.add(mbTop, mbBot, mbLeft, mbRight, mbGlow)
  lensGroup.add(matteBox)

  camRoot.add(lensGroup)

  // Blinking REC Tally Light
  const recMat = new THREE.MeshStandardMaterial({
    color: 0xff2e93,
    emissive: 0xff1e78,
    emissiveIntensity: 3.5,
    roughness: 0.1,
  })
  const recTally = new THREE.Mesh(new THREE.SphereGeometry(0.075, 16, 16), recMat)
  recTally.position.set(-0.42, 0.44, 0.68)
  camRoot.add(recTally)

  // Volumetric Recording Light Beam Cone (+Z out of lens)
  const beamLength = 7.6
  const beamGeo = new THREE.ConeGeometry(2.0, beamLength, 36, 1, true)
  beamGeo.translate(0, -beamLength / 2, 0)
  beamGeo.rotateX(-Math.PI / 2)
  const beamMat = new THREE.MeshBasicMaterial({
    color: 0xc084fc,
    transparent: true,
    opacity: 0.16,
    side: THREE.DoubleSide,
    depthWrite: false,
    blending: THREE.AdditiveBlending,
  })
  const beamCone = new THREE.Mesh(beamGeo, beamMat)
  beamCone.position.set(0, -0.02, 1.85)
  camRoot.add(beamCone)

  // Crisp Frustum Wireframe Rays (gives unmistakable "filming / framing" look)
  const frustumGeo = new THREE.ConeGeometry(1.9, beamLength, 4, 1, true)
  frustumGeo.rotateY(Math.PI / 4)
  frustumGeo.translate(0, -beamLength / 2, 0)
  frustumGeo.rotateX(-Math.PI / 2)
  const frustumLines = new THREE.LineSegments(
    new THREE.EdgesGeometry(frustumGeo),
    new THREE.LineBasicMaterial({
      color: 0xe879f9,
      transparent: true,
      opacity: 0.42,
      blending: THREE.AdditiveBlending,
    }),
  )
  frustumLines.position.set(0, -0.02, 1.85)
  camRoot.add(frustumLines)

  // Subtle Gimbal Ring around the Camera
  const gimbalRing = new THREE.Mesh(
    new THREE.TorusGeometry(1.18, 0.028, 12, 48),
    new THREE.MeshStandardMaterial({
      color: 0x1f1636,
      emissive: 0x7c3aed,
      emissiveIntensity: 0.7,
      metalness: 0.85,
      roughness: 0.25,
    }),
  )
  gimbalRing.rotation.x = Math.PI / 2
  gimbalRing.position.y = -0.62
  camRoot.add(gimbalRing)

  return { camRoot, recMat, beamMat, focusRing, irisRing, gimbalRing }
}

function buildStylizedAvatar(THREE: typeof ThreeTypes, talent: StudioTalent) {
  const root = new THREE.Group()
  const figure = new THREE.Group()
  root.add(figure)

  const bodyMat = new THREE.MeshStandardMaterial({
    color: 0x261d3d,
    roughness: 0.3,
    metalness: 0.55,
  })
  const accentMat = new THREE.MeshStandardMaterial({
    color: talent.accentHex,
    emissive: talent.accentHex,
    emissiveIntensity: 1.8,
    roughness: 0.2,
    metalness: 0.25,
  })
  const visorMat = new THREE.MeshStandardMaterial({
    color: 0xffffff,
    emissive: talent.accentHex,
    emissiveIntensity: 2.6,
    roughness: 0.08,
    metalness: 0.1,
  })

  // Torso (sculpted capsule/tapered silhouette)
  const torso = new THREE.Mesh(new THREE.CapsuleGeometry(0.32, 0.62, 14, 24), bodyMat)
  torso.position.y = 0.88
  figure.add(torso)

  // Glowing Collar / Hoodie Neon Trim
  const collar = new THREE.Mesh(new THREE.TorusGeometry(0.27, 0.032, 12, 32), accentMat)
  collar.rotation.x = Math.PI / 2
  collar.position.y = 1.32
  figure.add(collar)

  // Head Group (rotates toward camera when active)
  const headGroup = new THREE.Group()
  headGroup.position.y = 1.68

  const head = new THREE.Mesh(new THREE.SphereGeometry(0.28, 28, 24), bodyMat)
  headGroup.add(head)

  // Futuristic Gen-Z Neon Visor / Shades across the eyes
  const visor = new THREE.Mesh(
    new THREE.CylinderGeometry(0.295, 0.295, 0.1, 24, 1, true, -0.85, 1.7),
    visorMat,
  )
  visor.position.set(0, 0.02, 0)
  headGroup.add(visor)

  // Unique per-avatar Gen-Z accessory
  if (talent.id === 0) {
    // LUNA (UGC Creator): Floating glowing 9:16 Smartphone in hand
    const phone = new THREE.Mesh(new THREE.BoxGeometry(0.22, 0.4, 0.03), bodyMat)
    phone.position.set(0.56, 1.18, 0.32)
    phone.rotation.y = -0.45
    phone.rotation.z = -0.1
    const phoneScreen = new THREE.Mesh(
      new THREE.PlaneGeometry(0.18, 0.34),
      new THREE.MeshBasicMaterial({ color: talent.accentHex }),
    )
    phoneScreen.position.z = 0.02
    phone.add(phoneScreen)
    figure.add(phone)
  } else if (talent.id === 1) {
    // KAI (Reels): Studio Headphones + vertical 9:16 Holographic Reel Frame
    const band = new THREE.Mesh(new THREE.TorusGeometry(0.31, 0.032, 12, 28, Math.PI), accentMat)
    band.position.y = 0.03
    headGroup.add(band)
    const earL = new THREE.Mesh(new THREE.CylinderGeometry(0.11, 0.11, 0.07, 18), bodyMat)
    earL.rotation.z = Math.PI / 2
    earL.position.set(-0.31, 0.01, 0)
    const earR = earL.clone()
    earR.position.x = 0.31
    headGroup.add(earL, earR)

    const reelFrame = new THREE.LineSegments(
      new THREE.EdgesGeometry(new THREE.BoxGeometry(0.88, 1.56, 0.02)),
      new THREE.LineBasicMaterial({ color: talent.accentHex, transparent: true, opacity: 0.6 }),
    )
    reelFrame.position.set(0, 1.12, -0.45)
    figure.add(reelFrame)
  } else if (talent.id === 2) {
    // MAYA (Editorial Photo): Glowing Studio Ring-Light Halo behind her
    const ringLight = new THREE.Mesh(new THREE.TorusGeometry(0.76, 0.026, 16, 48), accentMat)
    ringLight.position.set(0, 1.28, -0.42)
    figure.add(ringLight)
  } else {
    // ZED (Brand Film): Orbiting Cinema Accent Ring + Floating Clapper Accent
    const orbitHalo = new THREE.Mesh(new THREE.TorusGeometry(0.55, 0.02, 12, 40), accentMat)
    orbitHalo.rotation.x = 1.25
    orbitHalo.rotation.y = 0.35
    orbitHalo.position.set(0, 1.15, 0)
    figure.add(orbitHalo)
  }

  figure.add(headGroup)

  // Stylized Arms (subtle expressive angle)
  const armGeo = new THREE.CapsuleGeometry(0.095, 0.46, 10, 16)
  const armL = new THREE.Mesh(armGeo, bodyMat)
  armL.position.set(-0.46, 0.94, 0.04)
  armL.rotation.z = 0.24
  const armR = new THREE.Mesh(armGeo, bodyMat)
  armR.position.set(0.46, 0.96, 0.08)
  armR.rotation.z = -0.26
  armR.rotation.x = talent.id === 0 ? -0.42 : -0.1
  figure.add(armL, armR)

  // Glowing Stage Pedestal Base + Active Focus Ring
  const pedestal = new THREE.Mesh(
    new THREE.CylinderGeometry(0.58, 0.66, 0.12, 32),
    new THREE.MeshStandardMaterial({
      color: 0x0d091a,
      roughness: 0.35,
      metalness: 0.82,
    }),
  )
  pedestal.position.y = 0.06
  root.add(pedestal)

  const pedRingMat = new THREE.MeshBasicMaterial({
    color: talent.accentHex,
    transparent: true,
    opacity: 0.55,
  })
  const pedRing = new THREE.Mesh(new THREE.TorusGeometry(0.68, 0.024, 12, 40), pedRingMat)
  pedRing.rotation.x = Math.PI / 2
  pedRing.position.y = 0.13
  root.add(pedRing)

  // 3D Active Focus Frame (appears brightly around whichever avatar is currently being filmed)
  const focusFrameMat = new THREE.LineBasicMaterial({
    color: talent.accentHex,
    transparent: true,
    opacity: 0.0,
    blending: THREE.AdditiveBlending,
  })
  const focusFrame = new THREE.LineSegments(
    new THREE.EdgesGeometry(new THREE.BoxGeometry(1.36, 2.28, 1.36)),
    focusFrameMat,
  )
  focusFrame.position.y = 1.2
  root.add(focusFrame)

  return { root, figure, headGroup, accentMat, pedRing, pedRingMat, focusFrame, focusFrameMat }
}

export function GenZCameraHero3D() {
  const containerRef = useRef<HTMLDivElement>(null)
  const [activeIndex, setActiveIndex] = useState(1)
  const [autoCut, setAutoCut] = useState(false)
  const [timecode, setTimecode] = useState("00:00:00:00")
  const [webglReady, setWebglReady] = useState(true)

  const activeIndexRef = useRef(activeIndex)
  activeIndexRef.current = activeIndex

  // Live cinema timecode ticker (24fps vibe)
  useEffect(() => {
    const started = performance.now()
    const id = window.setInterval(() => {
      const elapsed = Math.floor(performance.now() - started)
      const hrs = String(Math.floor(elapsed / 3600000) % 24).padStart(2, "0")
      const mins = String(Math.floor(elapsed / 60000) % 60).padStart(2, "0")
      const secs = String(Math.floor(elapsed / 1000) % 60).padStart(2, "0")
      const frames = String(Math.floor((elapsed % 1000) / (1000 / 24))).padStart(2, "0")
      setTimecode(`${hrs}:${mins}:${secs}:${frames}`)
    }, 80)
    return () => window.clearInterval(id)
  }, [])

  // Auto-cut director mode switches between avatars every 3.8s
  useEffect(() => {
    if (!autoCut) return
    const id = window.setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % STUDIO_TALENTS.length)
    }, 3800)
    return () => window.clearInterval(id)
  }, [autoCut])

  // Three.js 3D Studio Scene
  useEffect(() => {
    const container = containerRef.current
    if (!container) return

    let disposed = false
    let rafId = 0
    let cleanup: (() => void) | null = null

    async function initScene() {
      const THREE = await import("three")
      if (disposed || !container) return

      let renderer: ThreeTypes.WebGLRenderer
      try {
        renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true, powerPreference: "high-performance" })
      } catch {
        setWebglReady(false)
        return
      }

      renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2))
      renderer.setSize(container.clientWidth || 640, container.clientHeight || 520)
      renderer.toneMapping = THREE.ACESFilmicToneMapping
      renderer.toneMappingExposure = 1.2
      container.innerHTML = ""
      container.appendChild(renderer.domElement)

      const scene = new THREE.Scene()
      scene.fog = new THREE.FogExp2(0x06030e, 0.048)

      const viewCam = new THREE.PerspectiveCamera(
        39,
        (container.clientWidth || 640) / Math.max(container.clientHeight || 520, 1),
        0.1,
        100,
      )
      // Dramatic 3/4 director side angle so the full Cinema Camera + lens + neon beam + all 4 avatars are clearly visible
      viewCam.position.set(-4.35, 3.15, 7.85)
      viewCam.lookAt(0.45, 1.15, -0.45)

      // Studio Lighting
      const ambient = new THREE.AmbientLight(0x7c3aed, 1.85)
      scene.add(ambient)

      const keyLight = new THREE.PointLight(0xc084fc, 38, 28, 1.4)
      keyLight.position.set(-5.5, 5.5, 5.5)
      scene.add(keyLight)

      const rimLight = new THREE.PointLight(0xe879f9, 34, 28, 1.4)
      rimLight.position.set(5.5, 4.8, -3.5)
      scene.add(rimLight)

      const coolFill = new THREE.PointLight(0xa5b4fc, 22, 22, 1.5)
      coolFill.position.set(-1.5, 2.8, 6.8)
      scene.add(coolFill)

      // Neon Studio Grid Floor
      const grid = new THREE.GridHelper(28, 38, 0xa855f7, 0x3b0764)
      grid.position.y = 0
      const gridMats = Array.isArray(grid.material) ? grid.material : [grid.material]
      gridMats.forEach((m) => {
        m.transparent = true
        m.opacity = 0.45
      })
      scene.add(grid)

      // Build Cinema Camera Rig on foreground-left aiming diagonally across the studio at the 4 avatars
      const cinema = buildCinemaCamera(THREE)
      const camBasePos = new THREE.Vector3(-2.35, 1.38, 2.35)
      cinema.camRoot.position.copy(camBasePos)
      scene.add(cinema.camRoot)

      // Dynamic Spotlight emitted from Cinema Camera toward active avatar
      const camSpot = new THREE.SpotLight(0xd946ef, 58, 18, Math.PI / 5.8, 0.6, 1.1)
      camSpot.position.copy(camBasePos)
      const spotTarget = new THREE.Object3D()
      spotTarget.position.set(1.8, 1.2, -1.2)
      scene.add(camSpot, spotTarget)
      camSpot.target = spotTarget

      // Build 4 Avatars on a curved studio semicircle facing the cinema camera (all 4 framed cleanly)
      const avatarCoords: [number, number, number][] = [
        [-0.75, 0, -2.55],
        [1.15, 0, -2.25],
        [2.75, 0, -1.15],
        [3.55, 0, 0.55],
      ]

      const avatars = STUDIO_TALENTS.map((talent, idx) => {
        const av = buildStylizedAvatar(THREE, talent)
        const [x, y, z] = avatarCoords[idx]
        av.root.position.set(x, y, z)
        // Orient each avatar gently toward the cinema camera
        av.root.lookAt(camBasePos.x, 0, camBasePos.z)
        scene.add(av.root)
        return { ...av, talent, basePos: new THREE.Vector3(x, y, z) }
      })

      // Ambient Floating Neon Studio Particles
      const particleCount = 160
      const pPositions = new Float32Array(particleCount * 3)
      for (let i = 0; i < particleCount; i++) {
        pPositions[i * 3] = (Math.random() - 0.5) * 14
        pPositions[i * 3 + 1] = 0.25 + Math.random() * 5.2
        pPositions[i * 3 + 2] = (Math.random() - 0.5) * 11
      }
      const pGeo = new THREE.BufferGeometry()
      pGeo.setAttribute("position", new THREE.BufferAttribute(pPositions, 3))
      const pMat = new THREE.PointsMaterial({
        color: 0xd8b4fe,
        size: 0.055,
        transparent: true,
        opacity: 0.72,
        blending: THREE.AdditiveBlending,
        depthWrite: false,
      })
      const particles = new THREE.Points(pGeo, pMat)
      scene.add(particles)

      // Smooth pointer parallax
      const reduced = window.matchMedia("(prefers-reduced-motion: reduce)")
      const pointer = { x: 0, y: 0, targetX: 0, targetY: 0 }
      const onPointerMove = (e: PointerEvent) => {
        const rect = container.getBoundingClientRect()
        if (!rect.width || !rect.height) return
        pointer.targetX = ((e.clientX - rect.left) / rect.width - 0.5) * 2
        pointer.targetY = ((e.clientY - rect.top) / rect.height - 0.5) * 2
      }
      const onPointerLeave = () => {
        pointer.targetX = 0
        pointer.targetY = 0
      }
      container.addEventListener("pointermove", onPointerMove)
      container.addEventListener("pointerleave", onPointerLeave)

      const onResize = () => {
        if (!container) return
        const w = container.clientWidth || 640
        const h = container.clientHeight || 520
        viewCam.aspect = w / Math.max(h, 1)
        viewCam.updateProjectionMatrix()
        renderer.setSize(w, h)
      }
      const resizeObserver = new ResizeObserver(onResize)
      resizeObserver.observe(container)

      const smoothLookTarget = new THREE.Vector3(avatarCoords[1][0], 1.25, avatarCoords[1][2])
      const targetColor = new THREE.Color(STUDIO_TALENTS[1].accentHex)
      const clock = new THREE.Clock()

      const animate = () => {
        if (disposed) return
        rafId = window.requestAnimationFrame(animate)

        const t = reduced.matches ? 0 : clock.getElapsedTime()
        const idx = activeIndexRef.current
        const activeAv = avatars[idx] || avatars[0]

        // Smooth pointer parallax around the 3/4 side-director vantage
        pointer.x = reduced.matches ? 0 : pointer.x + (pointer.targetX - pointer.x) * 0.05
        pointer.y = reduced.matches ? 0 : pointer.y + (pointer.targetY - pointer.y) * 0.05
        viewCam.position.x = -4.25 + pointer.x * 1.4 + Math.sin(t * 0.35) * 0.35
        viewCam.position.y = 3.15 - pointer.y * 0.55 + Math.cos(t * 0.45) * 0.14
        viewCam.position.z = 7.75 + Math.sin(t * 0.28) * 0.25
        viewCam.lookAt(0.45 + smoothLookTarget.x * 0.14, 1.15, -0.35)

        // Smoothly pan the 3D Cinema Camera toward the active avatar
        const desired = new THREE.Vector3(activeAv.basePos.x, 1.26, activeAv.basePos.z)
        smoothLookTarget.lerp(desired, reduced.matches ? 1 : 0.065)

        cinema.camRoot.position.y = camBasePos.y + Math.sin(t * 1.4) * 0.075
        cinema.camRoot.position.x = camBasePos.x + Math.sin(t * 0.6) * 0.12
        cinema.camRoot.lookAt(smoothLookTarget)

        // Sync spotlight + beam color to active talent accent
        targetColor.setHex(activeAv.talent.accentHex)
        camSpot.position.copy(cinema.camRoot.position)
        spotTarget.position.copy(smoothLookTarget)
        camSpot.color.lerp(targetColor, 0.08)
        cinema.beamMat.color.lerp(targetColor, 0.08)
        cinema.beamMat.opacity = 0.15 + Math.sin(t * 3.2) * 0.035

        // Blinking REC tally & subtle lens ring motion
        cinema.recMat.emissiveIntensity = 1.8 + Math.sin(t * 5.5) * 1.7
        cinema.focusRing.rotation.z = t * 0.4
        cinema.irisRing.rotation.z = -t * 0.3
        cinema.gimbalRing.rotation.z = Math.sin(t * 0.9) * 0.25

        // Animate all 4 avatars (active one rises slightly, turns to lens, glows bright)
        avatars.forEach((av, i) => {
          const isActive = i === idx
          const bob = Math.sin(t * 2.1 + i * 1.55) * 0.065
          const targetLift = isActive ? 0.22 : 0.0
          av.figure.position.y += (targetLift + bob - av.figure.position.y) * 0.08

          const targetScale = isActive ? 1.09 : 0.94
          av.figure.scale.lerp(new THREE.Vector3(targetScale, targetScale, targetScale), 0.08)

          // Expressive head sway
          av.headGroup.rotation.y = Math.sin(t * (isActive ? 1.9 : 0.8) + i) * (isActive ? 0.22 : 0.08)
          av.headGroup.rotation.x = isActive ? Math.sin(t * 1.3) * 0.07 : 0

          // Pedestal & 3D AF Focus Frame glow
          const desiredFrameOpacity = isActive ? 0.72 + Math.sin(t * 4.5) * 0.18 : 0.0
          av.focusFrameMat.opacity += (desiredFrameOpacity - av.focusFrameMat.opacity) * 0.1
          av.focusFrame.rotation.y = t * 0.35

          const desiredEmissive = isActive ? 2.8 : 0.75
          av.accentMat.emissiveIntensity += (desiredEmissive - av.accentMat.emissiveIntensity) * 0.08
          av.pedRingMat.opacity += ((isActive ? 0.95 : 0.28) - av.pedRingMat.opacity) * 0.08
          const ringScale = isActive ? 1.12 + Math.sin(t * 3.8) * 0.05 : 0.96
          av.pedRing.scale.lerp(new THREE.Vector3(ringScale, ringScale, 1), 0.1)
        })

        // Drift particles upward gently
        particles.rotation.y = t * 0.045

        renderer.render(scene, viewCam)
      }

      animate()

      cleanup = () => {
        window.cancelAnimationFrame(rafId)
        resizeObserver.disconnect()
        container.removeEventListener("pointermove", onPointerMove)
        container.removeEventListener("pointerleave", onPointerLeave)
        scene.traverse(node => {
          if (node instanceof THREE.Mesh || node instanceof THREE.Points || node instanceof THREE.Line) {
            node.geometry.dispose()
            const materials = Array.isArray(node.material) ? node.material : [node.material]
            for (const material of materials) material.dispose()
          }
        })
        renderer.domElement.remove()
        renderer.dispose()
      }
    }

    void initScene()

    return () => {
      disposed = true
      cleanup?.()
    }
  }, [])

  const activeTalent = STUDIO_TALENTS[activeIndex]

  return (
    <div className="relative w-full overflow-hidden rounded-[2rem] border border-purple-500/30 bg-[#070412] shadow-[0_0_80px_-20px_rgba(168,85,247,0.45)]">
      {/* Subtle Neon Edge Glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 rounded-[2rem] ring-1 ring-inset ring-fuchsia-400/20"
      />

      {/* Top Cinema Viewfinder HUD */}
      <div className="pointer-events-none absolute inset-x-0 top-0 z-20 flex flex-wrap items-center justify-between gap-2 px-4 py-3.5 sm:px-5">
        <div className="flex items-center gap-2.5 rounded-full border border-fuchsia-500/35 bg-[#090517]/80 px-3 py-1 backdrop-blur-md">
          <span className="inline-block size-2 animate-pulse rounded-full bg-fuchsia-500 shadow-[0_0_10px_#e879f9]" />
          <span className="font-mono text-[11px] font-semibold tracking-[0.18em] text-fuchsia-200">
            REC {timecode}
          </span>
        </div>

        <div className="flex items-center gap-2 rounded-full border border-purple-400/25 bg-[#090517]/80 px-3 py-1 backdrop-blur-md">
          <Aperture className="size-3.5 text-purple-300" />
          <span className="font-mono text-[11px] tracking-[0.12em] text-purple-200">
            {activeTalent.lensMm} · ISO 800 · 4K 60FPS
          </span>
        </div>
      </div>

      {/* Viewfinder Corner Brackets */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-5 z-10">
        <span className="absolute left-0 top-8 h-5 w-5 border-l-2 border-t-2 border-purple-400/45" />
        <span className="absolute right-0 top-8 h-5 w-5 border-r-2 border-t-2 border-purple-400/45" />
        <span className="absolute bottom-14 left-0 h-5 w-5 border-b-2 border-l-2 border-fuchsia-400/45" />
        <span className="absolute bottom-14 right-0 h-5 w-5 border-b-2 border-r-2 border-fuchsia-400/45" />
      </div>

      {/* 3D WebGL Viewport */}
      <div
        ref={containerRef}
        className="relative h-[430px] w-full cursor-grab active:cursor-grabbing sm:h-[500px] lg:h-[560px]"
        aria-label="Interaktive 3D-Kamera-Szene, die vier Gen-Z-Creator-Avatare im Neon-Studio filmt"
      >
        {!webglReady && (
          <div className="flex h-full items-center justify-center p-8 text-center text-sm text-purple-200/80">
            3D-Studio-Ansicht benötigt WebGL im Browser.
          </div>
        )}
      </div>

      {/* Floating Active Target Readout */}
      <div className="pointer-events-none absolute bottom-20 left-4 z-20 sm:left-5">
        <div className="inline-flex items-center gap-2 rounded-xl border border-purple-400/30 bg-[#0b061c]/85 px-3 py-1.5 backdrop-blur-md">
          <Video className="size-3.5 text-fuchsia-400" />
          <span className="font-mono text-[11px] uppercase tracking-[0.15em] text-purple-200">
            AF-C LOCK: <strong className="text-white">{activeTalent.name}</strong> · {activeTalent.format}
          </span>
        </div>
      </div>

      {/* Bottom Interactive Director Switcher */}
      <div className="relative z-20 flex flex-wrap items-center justify-between gap-2 border-t border-purple-500/20 bg-[#080415]/92 px-3.5 py-2.5 backdrop-blur-xl sm:px-4">
        <div className="flex flex-wrap items-center gap-1.5">
          {STUDIO_TALENTS.map((talent) => {
            const selected = talent.id === activeIndex
            return (
              <button
                key={talent.id}
                type="button"
                onClick={() => {
                  setAutoCut(false)
                  setActiveIndex(talent.id)
                }}
                className={`inline-flex cursor-pointer items-center gap-1.5 rounded-full px-2.5 py-1 text-xs font-medium transition-all duration-200 ${
                  selected
                    ? "border border-fuchsia-400/70 bg-purple-600/35 text-white shadow-[0_0_20px_rgba(217,70,239,0.45)]"
                    : "border border-purple-500/20 bg-purple-950/40 text-purple-200/75 hover:border-purple-400/45 hover:text-white"
                }`}
              >
                <span
                  className="inline-block size-1.5 rounded-full"
                  style={{ backgroundColor: talent.accentCss }}
                />
                <span className="font-mono text-[10px] opacity-70">{talent.code}</span>
                <span>{talent.name}</span>
              </button>
            )
          })}
        </div>

        <button
          type="button"
          onClick={() => setAutoCut((v) => !v)}
          className={`inline-flex cursor-pointer items-center gap-1.5 rounded-full border px-2.5 py-1 font-mono text-[10px] uppercase tracking-[0.14em] transition-all ${
            autoCut
              ? "border-purple-400/50 bg-purple-500/20 text-purple-100"
              : "border-purple-500/20 bg-transparent text-purple-300/70 hover:border-purple-400/40 hover:text-white"
          }`}
          title="Automatischen Kameraschwenk umschalten"
        >
          {autoCut ? <Radio className="size-3 text-fuchsia-400 animate-pulse" /> : <Camera className="size-3" />}
          <span>{autoCut ? "Auto-Cam" : "Manuell"}</span>
        </button>
      </div>
    </div>
  )
}
