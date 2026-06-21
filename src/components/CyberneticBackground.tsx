"use client"

import React, { useEffect, useRef } from 'react'
import * as THREE from 'three'

export const CyberneticBackground: React.FC = () => {
  const containerRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (!containerRef.current) return

    const isMobile = window.innerWidth < 768
    const scene = new THREE.Scene()
    const camera = new THREE.PerspectiveCamera(75, window.innerWidth / window.innerHeight, 0.1, 1000)
    const renderer = new THREE.WebGLRenderer({ alpha: true, antialias: !isMobile })
    
    renderer.setSize(window.innerWidth, window.innerHeight)
    renderer.setPixelRatio(isMobile ? 1 : Math.min(window.devicePixelRatio, 2))
    renderer.powerPreference = 'high-performance'
    containerRef.current.appendChild(renderer.domElement)

    /**
     * Galaxy Parameters - Optimized for performance
     */
    const parameters = {
      count: isMobile ? 5000 : 10000,
      size: 0.015,
      radius: 8,
      branches: 3,
      spin: 1,
      randomness: 0.5,
      randomnessPower: 3,
      insideColor: '#FFB800',
      outsideColor: '#FF6000'
    }

    let geometry: THREE.BufferGeometry | null = null
    let material: THREE.PointsMaterial | null = null
    let points: THREE.Points | null = null

    const generateGalaxy = () => {
      if (points !== null) {
        geometry?.dispose()
        material?.dispose()
        scene.remove(points)
      }

      geometry = new THREE.BufferGeometry()
      const positions = new Float32Array(parameters.count * 3)
      const colors = new Float32Array(parameters.count * 3)

      const colorInside = new THREE.Color(parameters.insideColor)
      const colorOutside = new THREE.Color(parameters.outsideColor)

      for (let i = 0; i < parameters.count; i++) {
        const i3 = i * 3

        // Position
        const radius = Math.random() * parameters.radius
        const spinAngle = radius * parameters.spin
        const branchAngle = ((i % parameters.branches) / parameters.branches) * Math.PI * 2

        const randomX = Math.pow(Math.random(), parameters.randomnessPower) * (Math.random() < 0.5 ? 1 : -1) * parameters.randomness * radius
        const randomY = Math.pow(Math.random(), parameters.randomnessPower) * (Math.random() < 0.5 ? 1 : -1) * parameters.randomness * radius
        const randomZ = Math.pow(Math.random(), parameters.randomnessPower) * (Math.random() < 0.5 ? 1 : -1) * parameters.randomness * radius

        positions[i3] = Math.cos(branchAngle + spinAngle) * radius + randomX
        positions[i3 + 1] = randomY
        positions[i3 + 2] = Math.sin(branchAngle + spinAngle) * radius + randomZ

        // Color
        const mixedColor = colorInside.clone()
        mixedColor.lerp(colorOutside, radius / parameters.radius)

        colors[i3] = mixedColor.r
        colors[i3 + 1] = mixedColor.g
        colors[i3 + 2] = mixedColor.b
      }

      geometry.setAttribute('position', new THREE.BufferAttribute(positions, 3))
      geometry.setAttribute('color', new THREE.BufferAttribute(colors, 3))

      material = new THREE.PointsMaterial({
        size: parameters.size,
        sizeAttenuation: true,
        depthWrite: false,
        blending: THREE.AdditiveBlending,
        vertexColors: true,
        transparent: true,
        opacity: 0.6
      })

      points = new THREE.Points(geometry, material)
      scene.add(points)
    }

    generateGalaxy()

    camera.position.z = 8
    camera.position.y = 4
    camera.lookAt(0, 0, 0)

    let mouseX = 0
    let mouseY = 0
    let scrollY = 0
    let lastMouseUpdate = 0

    const throttle = (callback: Function, delay: number) => {
      let last = 0
      return (...args: any[]) => {
        const now = Date.now()
        if (now - last >= delay) {
          callback(...args)
          last = now
        }
      }
    }

    const handleMouseMove = throttle((event: MouseEvent) => {
      mouseX = (event.clientX / window.innerWidth) - 0.5
      mouseY = (event.clientY / window.innerHeight) - 0.5
    }, 50)

    const handleScroll = throttle(() => {
      scrollY = window.scrollY
    }, 100)

    window.addEventListener('mousemove', handleMouseMove)
    window.addEventListener('scroll', handleScroll)

    const animate = () => {
      requestAnimationFrame(animate)

      if (points) {
        points.rotation.y += 0.001
        
        // Interactive movement
        points.position.x += (mouseX * 0.5 - points.position.x) * 0.05
        points.position.y += (-mouseY * 0.5 - points.position.y) * 0.05
        
        // Scroll reaction
        points.rotation.x = scrollY * 0.0005
      }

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
      geometry?.dispose()
      material?.dispose()
    }
  }, [])

  return (
    <div 
      ref={containerRef} 
      className="fixed inset-0 z-[-1] pointer-events-none bg-black"
    />
  )
}
