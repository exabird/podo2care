'use client'

import { Suspense, useRef, useState, useEffect } from 'react'
import { Canvas, useFrame, useThree } from '@react-three/fiber'
import { useGLTF } from '@react-three/drei'
import * as THREE from 'three'

// Mouse/Touch tracking
let mouseX = 0
let mouseY = 0
let touchRotationY = 0
let scrollProgress = 0
let isTouching = false
let isHorizontalSwipe = false

function Foot({ isMobile = false }: { isMobile?: boolean }) {
  const groupRef = useRef<THREE.Group>(null)
  const { scene } = useGLTF('/models/foot2.glb')
  const { clock } = useThree()
  
  useFrame(() => {
    if (groupRef.current) {
      // Rotation automatique oscillante de 90° (±45°) - très lente (désactivée si touch actif)
      const autoRotation = isTouching ? 0 : Math.sin(clock.elapsedTime * 0.15) * (Math.PI / 4)
      
      // Scroll rotation (ajoute jusqu'à 180° de rotation basé sur le scroll)
      const scrollRotation = scrollProgress * Math.PI
      
      // Effet de souris/touch + rotation automatique + rotation de base (30°) + scroll
      const baseY = Math.PI / 6
      const baseX = Math.PI / 9 // 20° vers le bas
      
      let targetY: number
      let targetX: number
      
      if (isMobile) {
        // Sur mobile: rotation tactile horizontale uniquement
        targetY = baseY + touchRotationY + (isTouching ? 0 : autoRotation) + scrollRotation
        targetX = baseX // Pas de rotation X sur mobile (réservé au scroll)
      } else {
        // Sur desktop: souris + auto-rotation
        targetY = mouseX * 0.8 + baseY + autoRotation + scrollRotation
        targetX = mouseY * 0.3 + baseX
      }
      
      groupRef.current.rotation.y += (targetY - groupRef.current.rotation.y) * 0.08
      groupRef.current.rotation.x += (targetX - groupRef.current.rotation.x) * 0.08
    }
  })
  
  // Position: centré sur mobile dans le conteneur 60%, décalé sur desktop
  const xPos = isMobile ? 0 : 1.5
  const yPos = isMobile ? 0.3 : 0.3
  const modelScale = isMobile ? 2.2 : 2.2  // Zoom réduit de 30%
  
  return (
    <group ref={groupRef} position={[xPos, yPos, 0]} scale={modelScale} rotation={[Math.PI / 9, Math.PI / 6, 0]}>
      <primitive object={scene} />
    </group>
  )
}

export default function FootModel({ className = '', forceMobile = false }: { className?: string, forceMobile?: boolean }) {
  const [mounted, setMounted] = useState(false)
  const [isMobile, setIsMobile] = useState(forceMobile)
  const containerRef = useRef<HTMLDivElement>(null)
  
  useEffect(() => {
    setMounted(true)
    
    // Set mobile based on prop (passed from parent based on CSS breakpoint)
    setIsMobile(forceMobile)
    
    const onMouseMove = (e: MouseEvent) => {
      mouseX = (e.clientX / window.innerWidth) * 2 - 1
      mouseY = (e.clientY / window.innerHeight) * 2 - 1
    }
    
    // Touch tracking for mobile - variables locales
    let touchStartX = 0
    let touchStartY = 0
    let lastTouchRotationY = 0
    let directionLocked = false
    
    const onTouchStart = (e: TouchEvent) => {
      // Vérifier si le touch est dans la zone du hero
      const touchY = e.touches[0].clientY
      const heroSection = document.getElementById('accueil')
      if (heroSection && e.touches.length === 1) {
        const rect = heroSection.getBoundingClientRect()
        // Si le touch est dans la section hero (zone 3D, environ 60% du haut)
        const heroTop = rect.top
        const hero3DBottom = rect.top + (rect.height * 0.6)
        if (touchY >= heroTop && touchY <= hero3DBottom) {
          touchStartX = e.touches[0].clientX
          touchStartY = e.touches[0].clientY
          lastTouchRotationY = touchRotationY
          directionLocked = false
          isHorizontalSwipe = false
        }
      }
    }
    
    const onTouchMove = (e: TouchEvent) => {
      if (e.touches.length === 1 && touchStartX !== 0) {
        const deltaX = e.touches[0].clientX - touchStartX
        const deltaY = e.touches[0].clientY - touchStartY
        
        // Détecter la direction au premier mouvement significatif
        if (!directionLocked && (Math.abs(deltaX) > 10 || Math.abs(deltaY) > 10)) {
          directionLocked = true
          // Si le mouvement horizontal est plus grand → c'est un swipe horizontal
          isHorizontalSwipe = Math.abs(deltaX) > Math.abs(deltaY)
          if (isHorizontalSwipe) {
            isTouching = true
          }
        }
        
        // Si c'est un swipe horizontal, contrôler le modèle
        if (isHorizontalSwipe && isTouching) {
          e.preventDefault() // Bloquer le scroll
          // Rotation Y (gauche/droite) basée sur le swipe horizontal
          touchRotationY = lastTouchRotationY + (deltaX / window.innerWidth) * Math.PI * 2
        }
        // Si c'est un swipe vertical, laisser le scroll normal (ne rien faire)
      }
    }
    
    const onTouchEnd = () => {
      isTouching = false
      isHorizontalSwipe = false
      directionLocked = false
      touchStartX = 0
      touchStartY = 0
    }
    
    // Scroll tracking for rotation effect
    const onScroll = () => {
      const heroSection = document.getElementById('accueil')
      if (heroSection) {
        const rect = heroSection.getBoundingClientRect()
        const heroHeight = heroSection.offsetHeight
        // Calculate progress from 0 to 1 as hero scrolls out of view
        scrollProgress = Math.max(0, Math.min(1, -rect.top / heroHeight))
      }
    }
    
    window.addEventListener('mousemove', onMouseMove)
    window.addEventListener('scroll', onScroll, { passive: true })
    
    // Attach touch events to window for global capture
    window.addEventListener('touchstart', onTouchStart, { passive: true })
    window.addEventListener('touchmove', onTouchMove, { passive: false }) // passive: false pour pouvoir appeler preventDefault
    window.addEventListener('touchend', onTouchEnd)
    window.addEventListener('touchcancel', onTouchEnd)
    
    return () => {
      window.removeEventListener('mousemove', onMouseMove)
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('touchstart', onTouchStart)
      window.removeEventListener('touchmove', onTouchMove)
      window.removeEventListener('touchend', onTouchEnd)
      window.removeEventListener('touchcancel', onTouchEnd)
    }
  }, [forceMobile])
  
  if (!mounted) return null

  return (
    <div ref={containerRef} className={`absolute inset-0 ${className}`} style={{ zIndex: 5 }}>
      <Canvas
        camera={{ position: [0, 0, isMobile ? 5 : 6], fov: isMobile ? 50 : 45 }}
        gl={{ antialias: false, alpha: true, powerPreference: 'low-power' }}
        style={{ background: 'transparent' }}
      >
        <ambientLight intensity={0.6} />
        <directionalLight position={[5, 8, 5]} intensity={1} />
        <pointLight position={[-5, 3, -5]} intensity={0.4} color="#a5b396" />
        
        <Suspense fallback={null}>
          <Foot isMobile={isMobile} />
        </Suspense>
      </Canvas>
    </div>
  )
}

useGLTF.preload('/models/foot2.glb')
