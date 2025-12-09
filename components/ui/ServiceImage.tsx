'use client'

import Image from 'next/image'

// Photos Unsplash gratuites pour chaque service
const serviceImages: Record<string, { src: string; alt: string }> = {
  pedicure: {
    src: 'https://images.unsplash.com/photo-1519824145371-296894a0daa9?w=400&h=300&fit=crop&q=80',
    alt: 'Soins de pédicurie professionnels'
  },
  orthopedic: {
    src: 'https://images.unsplash.com/photo-1584515933487-779824d29309?w=400&h=300&fit=crop&q=80',
    alt: 'Semelles orthopédiques sur mesure'
  },
  diagnostic: {
    src: 'https://images.unsplash.com/photo-1576091160550-2173dba999ef?w=400&h=300&fit=crop&q=80',
    alt: 'Bilan podologique complet'
  },
  diabetes: {
    src: 'https://images.unsplash.com/photo-1579684385127-1ef15d508118?w=400&h=300&fit=crop&q=80',
    alt: 'Suivi diabétique spécialisé'
  },
  sport: {
    src: 'https://images.unsplash.com/photo-1476480862126-209bfaa8edc8?w=400&h=300&fit=crop&q=80',
    alt: 'Podologie du sport'
  },
  pediatric: {
    src: 'https://images.unsplash.com/photo-1503454537195-1dcabb73ffb9?w=400&h=300&fit=crop&q=80',
    alt: 'Podologie pédiatrique'
  },
}

interface ServiceImageProps {
  type: keyof typeof serviceImages
  className?: string
}

export default function ServiceImage({ type, className = '' }: ServiceImageProps) {
  const image = serviceImages[type]
  
  return (
    <div className={`relative overflow-hidden ${className}`}>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={image.src}
        alt={image.alt}
        className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent" />
    </div>
  )
}



