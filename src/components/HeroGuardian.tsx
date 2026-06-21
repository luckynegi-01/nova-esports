"use client"

import React, { useEffect, useRef, useState } from 'react'
import * as THREE from 'three'

export const HeroGuardian: React.FC = () => {
  const containerRef = useRef<HTMLDivElement>(null)
  const [isHovered, setIsHovered] = useState(false)

  useEffect(() => {
    if (!containerRef.current) return

    const isMobile = window.innerWidth < 768
    const scene = new THREE.Scene()
    const camera = new THREE.PerspectiveCamera(45, 1, 0.1, 1000)
    const renderer = new THREE.WebGLRenderer({ 
      alpha: true, 
      antialias: !isMobile,
      powerPreference: 'high-performance'
    })
    
    renderer.setSize(containerRef.current.clientWidth, containerRef.current.clientHeight)
    containerRef.current.appendChild(renderer.domElement)

    // Mascot Group
    const mascotGroup = new THREE.Group()
    
    // Abstract geometric mascot (Core)
    const coreGeometry = new THREE.IcosahedronGeometry(1, 0)
    const coreMaterial = new THREE.MeshPhongMaterial({
      color: 0xFFB800, // Gold
      emissive: 0xFF6000,
      shininess: 100,
      flatShading: true,
      wireframe: true
    })
    const core = new THREE.Mesh(coreGeometry, coreMaterial)
    mascotGroup.add(core)

    // Outer ring
    const ringGeometry = new THREE.TorusGeometry(1.5, 0.05, 16, 100)
    const ringMaterial = new THREE.MeshBasicMaterial({ color: 0xFFC700, transparent: true, opacity: 0.5 })
    const ring = new THREE.Mesh(ringGeometry, ringMaterial)
    ring.rotation.x = Math.PI / 2
    mascotGroup.add(ring)

    // Floating cubes (satellites)
    const satellites: THREE.Mesh[] = []
    const satCount = isMobile ? 3 : 6
    for(let i=0; i<satCount; i++) {
        const satGeo = new THREE.BoxGeometry(0.2, 0.2, 0.2)
        const satMat = new THREE.MeshPhongMaterial({ color: 0xFFC700, emissive: 0xFFB800 })
        const sat = new THREE.Mesh(satGeo, satMat)
        const angle = (i / satCount) * Math.PI * 2
        sat.position.x = Math.cos(angle) * 2
        sat.position.y = Math.sin(angle) * 2
        satellites.push(sat)
        mascotGroup.add(sat)
    }

    scene.add(mascotGroup)

    // Lights
    const light = new THREE.PointLight(0xFFB800, 2, 100)
    light.position.set(5, 5, 5)
    scene.add(light)
    scene.add(new THREE.AmbientLight(0xFFB800, 0.5))

    camera.position.z = 6

    let mouseX = 0
    let mouseY = 0
    let targetX = 0
    let targetY = 0

    const handleMouseMove = (event: MouseEvent) => {
        const rect = containerRef.current?.getBoundingClientRect()
        if (rect) {
            mouseX = ((event.clientX - rect.left) / rect.width) * 2 - 1
            mouseY = -((event.clientY - rect.top) / rect.height) * 2 + 1
        }
    }

    let throttleTimer: ReturnType<typeof setTimeout> | null = null
    const throttledMouseMove = (event: MouseEvent) => {
      if (!throttleTimer) {
        handleMouseMove(event)
        throttleTimer = setTimeout(() => {
          throttleTimer = null
        }, 50)
      }
    }

    window.addEventListener('mousemove', throttledMouseMove)

    const animate = () => {
      requestAnimationFrame(animate)

      targetX += (mouseX - targetX) * 0.1
      targetY += (mouseY - targetY) * 0.1

      mascotGroup.rotation.y += 0.005 + (isHovered ? 0.02 : 0)
      mascotGroup.rotation.x = targetY * 0.5
      mascotGroup.rotation.y += targetX * 0.5

      satellites.forEach((sat, i) => {
          sat.rotation.x += 0.01
          sat.rotation.y += 0.01
          const time = Date.now() * 0.002
          const angle = (i / satCount) * Math.PI * 2 + time * 0.5
          sat.position.x = Math.cos(angle) * (2 + Math.sin(time) * 0.2)
          sat.position.y = Math.sin(angle) * (2 + Math.cos(time) * 0.2)
      })

      renderer.render(scene, camera)
    }

    animate()

    const handleResize = () => {
        if (!containerRef.current) return
        const width = containerRef.current.clientWidth
        const height = containerRef.current.clientHeight
        renderer.setSize(width, height)
        camera.aspect = width / height
        camera.updateProjectionMatrix()
    }

    window.addEventListener('resize', handleResize)

    return () => {
      window.removeEventListener('mousemove', throttledMouseMove)
      window.removeEventListener('resize', handleResize)
      containerRef.current?.removeChild(renderer.domElement)
    }
  }, [isHovered])

  return (
    <div 
      ref={containerRef} 
      className="w-full h-[400px] md:h-[600px] flex items-center justify-center cursor-pointer"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
    </div>
  )
}