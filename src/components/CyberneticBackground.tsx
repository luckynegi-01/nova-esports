"use client"

import React, { useEffect, useRef } from 'react'
import * as THREE from 'three'

export const CyberneticBackground: React.FC = () => {
  const containerRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (!containerRef.current) return

    const scene = new THREE.Scene()
    const camera = new THREE.PerspectiveCamera(75, window.innerWidth / window.innerHeight, 0.1, 1000)
    const renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true })
    
    renderer.setSize(window.innerWidth, window.innerHeight)
    containerRef.current.appendChild(renderer.domElement)

    const particlesCount = 4000
    const positions = new Float32Array(particlesCount * 3)
    const originalPositions = new Float32Array(particlesCount * 3)

    for (let i = 0; i < particlesCount * 3; i++) {
      positions[i] = (Math.random() - 0.5) * 15
      originalPositions[i] = positions[i]
    }

    const geometry = new THREE.BufferGeometry()
    geometry.setAttribute('position', new THREE.BufferAttribute(positions, 3))

    const material = new THREE.PointsMaterial({
      color: 0xA855F7, // Neon Purple
      size: 0.02,
      transparent: true,
      opacity: 0.3,
      blending: THREE.AdditiveBlending
    })

    const points = new THREE.Points(geometry, material)
    scene.add(points)

    camera.position.z = 5

    let mouseX = 0
    let mouseY = 0
    let scrollY = 0

    const handleMouseMove = (event: MouseEvent) => {
      mouseX = (event.clientX / window.innerWidth) * 2 - 1
      mouseY = -(event.clientY / window.innerHeight) * 2 + 1
    }

    const handleScroll = () => {
      scrollY = window.scrollY
    }

    window.addEventListener('mousemove', handleMouseMove)
    window.addEventListener('scroll', handleScroll)

    const animate = () => {
      requestAnimationFrame(animate)

      const positions = geometry.attributes.position.array as Float32Array
      const time = Date.now() * 0.0002

      for (let i = 0; i < particlesCount; i++) {
        const i3 = i * 3
        const x = originalPositions[i3]
        const y = originalPositions[i3 + 1]
        const z = originalPositions[i3 + 2]

        positions[i3] = x + Math.sin(time + x) * 0.4 + mouseX * 0.3
        positions[i3 + 1] = y + Math.cos(time + y) * 0.4 + (mouseY * 0.3) - (scrollY * 0.0008)
        positions[i3 + 2] = z + Math.sin(time + z) * 0.4
      }

      geometry.attributes.position.needsUpdate = true
      points.rotation.y += 0.001

      renderer.render(scene, camera)
    }

    animate()

    const handleResize = () => {
      camera.aspect = window.innerWidth / window.innerHeight
      camera.updateProjectionMatrix()
      renderer.setSize(window.innerWidth, window.innerHeight)
    }

    window.addEventListener('resize', handleResize)

    return () => {
      window.removeEventListener('mousemove', handleMouseMove)
      window.removeEventListener('resize', handleResize)
      window.removeEventListener('scroll', handleScroll)
      if (containerRef.current && renderer.domElement) {
        containerRef.current.removeChild(renderer.domElement)
      }
    }
  }, [])

  return (
    <div 
      ref={containerRef} 
      className="fixed inset-0 z-[-1] pointer-events-none opacity-40"
    />
  )
}