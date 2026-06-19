
"use client"

import React, { useEffect, useRef } from 'react'
import * as THREE from 'three'

export const Hero3DLogo = () => {
  const containerRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (!containerRef.current) return

    const scene = new THREE.Scene()
    const camera = new THREE.PerspectiveCamera(45, 1, 0.1, 1000)
    const renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true })
    
    const width = 400
    const height = 400
    renderer.setSize(width, height)
    containerRef.current.appendChild(renderer.domElement)

    // Main Logo Disk
    const logoGroup = new THREE.Group()
    
    // Hexagonal Geometry for the Nova Forge feel
    const hexGeo = new THREE.CylinderGeometry(1.5, 1.5, 0.2, 6)
    const hexMat = new THREE.MeshPhongMaterial({ 
      color: 0x111111,
      emissive: 0x000000,
      shininess: 100
    })
    const logoHex = new THREE.Mesh(hexGeo, hexMat)
    logoHex.rotation.x = Math.PI / 2
    logoGroup.add(logoHex)

    // Inner Glow Ring
    const torusGeo = new THREE.TorusGeometry(1.6, 0.05, 16, 6)
    const torusMat = new THREE.MeshBasicMaterial({ color: 0xFFB800 })
    const glowRing = new THREE.Mesh(torusGeo, torusMat)
    logoGroup.add(glowRing)

    // External Halo
    const haloGeo = new THREE.TorusGeometry(2, 0.01, 16, 100)
    const haloMat = new THREE.MeshBasicMaterial({ color: 0xFFB800, transparent: true, opacity: 0.3 })
    const halo = new THREE.Mesh(haloGeo, haloMat)
    logoGroup.add(halo)

    scene.add(logoGroup)

    // Lights
    const light = new THREE.PointLight(0xFFB800, 5, 100)
    light.position.set(2, 2, 5)
    scene.add(light)
    scene.add(new THREE.AmbientLight(0xffffff, 0.5))

    camera.position.z = 6

    const animate = () => {
      requestAnimationFrame(animate)
      logoGroup.rotation.y += 0.01
      logoGroup.rotation.z += 0.005
      
      const time = Date.now() * 0.001
      logoGroup.position.y = Math.sin(time) * 0.1
      
      glowRing.scale.setScalar(1 + Math.sin(time * 2) * 0.05)
      
      renderer.render(scene, camera)
    }

    animate()

    return () => {
      containerRef.current?.removeChild(renderer.domElement)
    }
  }, [])

  return (
    <div className="relative flex items-center justify-center">
      <div ref={containerRef} className="relative z-10" />
      
      {/* 2D Overlay for the 'NF' branding */}
      <div className="absolute inset-0 flex flex-col items-center justify-center z-20 pointer-events-none">
        <span className="text-8xl font-headline font-black text-white italic -mt-8">NF</span>
        <span className="text-xl font-headline font-bold text-white tracking-[0.4em] uppercase -mt-4">NOVA FORGE</span>
      </div>

      {/* Background Glow */}
      <div className="absolute inset-0 bg-primary/20 blur-[100px] rounded-full scale-150 animate-pulse" />
    </div>
  )
}
