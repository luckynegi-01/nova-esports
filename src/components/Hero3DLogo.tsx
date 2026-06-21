
"use client"

import React, { useEffect, useRef } from 'react'
import * as THREE from 'three'
import Image from 'next/image'
import LogoImg from '../Logo/Logo.jpeg'

export const Hero3DLogo = () => {
  const containerRef = useRef<HTMLDivElement>(null)
  const textureRef = useRef<THREE.Texture | null>(null)
  const logoPlaneRef = useRef<THREE.Mesh | null>(null)

  useEffect(() => {
    if (!containerRef.current) return

    const isMobile = window.innerWidth < 768
    const scene = new THREE.Scene()
    const camera = new THREE.PerspectiveCamera(50, 1, 0.1, 1000)
    const renderer = new THREE.WebGLRenderer({ 
      alpha: true, 
      antialias: !isMobile,
      powerPreference: 'high-performance'
    })
    
    const width = 300
    const height = 300
    renderer.setSize(width, height)
    renderer.setPixelRatio(isMobile ? 1 : Math.min(window.devicePixelRatio, 2))
    containerRef.current.appendChild(renderer.domElement)

    // Load logo texture
    const textureLoader = new THREE.TextureLoader()
    const logoTexture = textureLoader.load(LogoImg.src)
    textureRef.current = logoTexture

    // Create main logo group
    const logoGroup = new THREE.Group()
    
    // Enhanced Hexagonal Geometry base
    const hexGeo = new THREE.CylinderGeometry(1.6, 1.6, 0.15, 6)
    const hexMat = new THREE.MeshPhongMaterial({ 
      color: 0xFFB800,
      emissive: 0xFF6000,
      shininess: 120,
      transparent: true,
      opacity: 0.4,
      wireframe: false
    })
    const logoHex = new THREE.Mesh(hexGeo, hexMat)
    logoHex.rotation.x = Math.PI / 2
    logoHex.castShadow = true
    logoGroup.add(logoHex)

    // 3D Logo Plane - the actual logo image in 3D space
    const logoPlaneGeo = new THREE.PlaneGeometry(1.8, 1.8)
    const logoMat = new THREE.ShaderMaterial({
      uniforms: {
        map: { value: logoTexture }
      },
      vertexShader: `
        varying vec2 vUv;
        void main() {
          vUv = uv;
          gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
        }
      `,
      fragmentShader: `
        uniform sampler2D map;
        varying vec2 vUv;
        void main() {
          vec4 texColor = texture2D(map, vUv);
          float gray = dot(texColor.rgb, vec3(0.299, 0.587, 0.114));
          gl_FragColor = vec4(vec3(gray), texColor.a);
        }
      `,
      transparent: true
    })
    const logoPlaneMesh = new THREE.Mesh(logoPlaneGeo, logoMat)
    logoPlaneMesh.position.z = 0.2
    logoPlaneMesh.castShadow = true
    logoPlaneMesh.receiveShadow = true
    logoGroup.add(logoPlaneMesh)
    logoPlaneRef.current = logoPlaneMesh

    // Glow plane behind logo
    const glowPlaneGeo = new THREE.PlaneGeometry(2.2, 2.2)
    const glowMat = new THREE.MeshBasicMaterial({
      color: 0xFFB800,
      transparent: true,
      opacity: 0.08,
      fog: false
    })
    const glowPlaneMesh = new THREE.Mesh(glowPlaneGeo, glowMat)
    glowPlaneMesh.position.z = 0.1
    logoGroup.add(glowPlaneMesh)

    // Multiple glow rings for depth
    const ring1Geo = new THREE.TorusGeometry(1.7, 0.07, 32, 8)
    const ring1Mat = new THREE.MeshBasicMaterial({ color: 0xFFD700, fog: false })
    const glowRing1 = new THREE.Mesh(ring1Geo, ring1Mat)
    glowRing1.position.z = 0.15
    logoGroup.add(glowRing1)

    const ring2Geo = new THREE.TorusGeometry(2.0, 0.05, 32, 8)
    const ring2Mat = new THREE.MeshBasicMaterial({ color: 0xFFC700, transparent: true, opacity: 0.5 })
    const glowRing2 = new THREE.Mesh(ring2Geo, ring2Mat)
    glowRing2.position.z = 0.08
    logoGroup.add(glowRing2)

    // Inner rotating ring
    const innerRingGeo = new THREE.TorusGeometry(1.1, 0.04, 32, 100)
    const innerRingMat = new THREE.MeshBasicMaterial({ color: 0xFFB800, wireframe: true })
    const innerRing = new THREE.Mesh(innerRingGeo, innerRingMat)
    logoGroup.add(innerRing)

    // External halo
    const haloGeo = new THREE.TorusGeometry(2.3, 0.015, 32, 100)
    const haloMat = new THREE.MeshBasicMaterial({ color: 0xFFB800, transparent: true, opacity: 0.1 })
    const halo = new THREE.Mesh(haloGeo, haloMat)
    logoGroup.add(halo)

    // Particles for enhanced effect
    const particlesGeo = new THREE.BufferGeometry()
    const particleCount = isMobile ? 30 : 60
    const posArray = new Float32Array(particleCount * 3)
    
    for (let i = 0; i < particleCount * 3; i += 3) {
      const angle = Math.random() * Math.PI * 2
      const distance = 2 + Math.random() * 1.5
      posArray[i] = Math.cos(angle) * distance
      posArray[i + 1] = (Math.random() - 0.5) * 1
      posArray[i + 2] = Math.sin(angle) * distance
    }
    
    particlesGeo.setAttribute('position', new THREE.BufferAttribute(posArray, 3))
    const particleMat = new THREE.PointsMaterial({ 
      color: 0xFFB800, 
      size: 0.06,
      transparent: true,
      opacity: 0.6
    })
    const particles = new THREE.Points(particlesGeo, particleMat)
    logoGroup.add(particles)

    scene.add(logoGroup)

    // Enhanced Lighting
    const mainLight = new THREE.PointLight(0xFFB800, 6, 150)
    mainLight.position.set(3, 3, 5)
    mainLight.castShadow = true
    scene.add(mainLight)

    const backLight = new THREE.PointLight(0xFF6000, 3, 100)
    backLight.position.set(-4, -2, -3)
    scene.add(backLight)

    const sideLight = new THREE.PointLight(0xFFC700, 2, 80)
    sideLight.position.set(5, 0, 2)
    scene.add(sideLight)

    scene.add(new THREE.AmbientLight(0xFFB800, 0.5))

    camera.position.z = 8

    let animationId: number
    const animate = () => {
      animationId = requestAnimationFrame(animate)
      const time = Date.now() * 0.0005
      
      // Primary rotation with floating effect
      logoGroup.rotation.y += 0.012
      logoGroup.rotation.z += 0.003
      logoGroup.rotation.x = Math.sin(time) * 0.3

      // Floating motion
      logoGroup.position.y = Math.sin(time) * 0.3
      logoGroup.position.x = Math.cos(time * 0.7) * 0.15

      // Logo plane 3D animation
      if (logoPlaneRef.current) {
        logoPlaneRef.current.rotation.z = Math.sin(time * 2) * 0.1
        logoPlaneRef.current.scale.setScalar(1 + Math.sin(time * 1.5) * 0.05)
      }

      // Ring animations
      glowRing1.rotation.z += 0.008
      glowRing1.scale.setScalar(1 + Math.sin(time * 2) * 0.08)
      
      glowRing2.rotation.z -= 0.012
      glowRing2.scale.setScalar(1 + Math.sin(time * 1.5) * 0.1)

      innerRing.rotation.z += 0.025
      innerRing.scale.setScalar(0.8 + Math.sin(time * 2.5) * 0.15)

      // Halo pulsing
      halo.scale.setScalar(1 + Math.sin(time * 3) * 0.15)

      // Particle animation
      particles.rotation.z += 0.002
      particles.rotation.y += 0.003

      renderer.render(scene, camera)
    }

    animate()

    // Handle window resize
    const handleResize = () => {
      if (containerRef.current) {
        const newWidth = Math.min(300, window.innerWidth - 32)
        const newHeight = newWidth
        renderer.setSize(newWidth, newHeight)
      }
    }
    window.addEventListener('resize', handleResize)

    return () => {
      window.removeEventListener('resize', handleResize)
      cancelAnimationFrame(animationId)
      if (containerRef.current && renderer.domElement && containerRef.current.contains(renderer.domElement)) {
        containerRef.current.removeChild(renderer.domElement)
      }
      renderer.dispose()
      hexGeo.dispose()
      hexMat.dispose()
      ring1Geo.dispose()
      ring1Mat.dispose()
      ring2Geo.dispose()
      ring2Mat.dispose()
      innerRingGeo.dispose()
      innerRingMat.dispose()
      haloGeo.dispose()
      haloMat.dispose()
      particlesGeo.dispose()
      particleMat.dispose()
      logoPlaneGeo.dispose()
      logoMat.dispose()
      glowPlaneGeo.dispose()
      glowMat.dispose()
      if (textureRef.current) {
        textureRef.current.dispose()
      }
    }
  }, [])

  return (
    <div className="relative flex items-center justify-center w-full h-auto">
      {/* THREE.js Container - Logo fully integrated in 3D */}
      <div ref={containerRef} className="relative z-10" />

      {/* Background Glow Enhancement */}
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none -z-10">
        <div className="absolute w-72 h-72 md:w-80 md:h-80 bg-gradient-radial from-white/10 via-white/5 to-transparent rounded-full blur-[100px] animate-pulse" style={{ animationDuration: '3s' }} />
        <div className="absolute w-64 h-64 md:w-72 md:h-72 bg-white/8 rounded-full blur-[80px] animate-pulse" style={{ animationDuration: '4s', animationDelay: '1s' }} />
        <div className="absolute w-60 h-60 md:w-64 md:h-64 bg-gradient-conic from-white/10 via-transparent to-white/10 rounded-full blur-xl animate-spin" style={{ animationDuration: '8s' }} />
      </div>
    </div>
  )
}
