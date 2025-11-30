'use client'

import { ArrowRight, Shield, Clock, Award } from 'lucide-react'
import Link from 'next/link'
import { motion } from 'framer-motion'
import dynamic from 'next/dynamic'

// Dynamic import for the 3D model - NO SSR
const FootModel = dynamic(() => import('@/components/3d/FootModel'), {
  ssr: false,
  loading: () => null
})

export default function HeroSection() {
  return (
    <section id="accueil" className="relative h-screen lg:min-h-screen flex flex-col lg:flex-row lg:items-center overflow-x-hidden overflow-y-hidden lg:overflow-y-visible">
      {/* Base gradient background - More pronounced sage tones */}
      <div className="absolute inset-0 bg-gradient-to-br from-sage-100 via-sage-50 to-cream" />
      
      {/* Animated gradient orbs - More visible, contained on mobile */}
      <div className="absolute top-20 right-0 w-[400px] lg:w-[700px] h-[400px] lg:h-[700px] bg-gradient-to-br from-sage-200/60 to-sage-300/40 rounded-full blur-3xl" />
      <div className="absolute bottom-0 left-0 w-[300px] lg:w-[500px] h-[300px] lg:h-[500px] bg-gradient-to-tr from-sand-200/50 to-sand-300/30 rounded-full blur-3xl" />
      
      {/* 3D Foot Model - Desktop: absolute, Mobile: in flow at top */}
      <div className="hidden lg:block absolute inset-0 z-[1]">
        <FootModel forceMobile={false} />
      </div>
      
      {/* Mobile 3D Model - 60% of (100vh - 64px header) */}
      <div className="lg:hidden relative h-[calc((100vh-64px)*0.6)] w-full pt-16 z-[1]">
        <FootModel className="!relative w-full h-full" forceMobile={true} />
      </div>
      
      {/* Overlay gradient for text readability - ABOVE 3D */}
      <div className="absolute inset-0 bg-gradient-to-r from-cream via-cream/90 to-transparent z-[2] hidden lg:block" />
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-cream/80 to-cream z-[2] lg:hidden" />
      
      {/* Subtle grain texture */}
      <div className="absolute inset-0 grain z-[3] pointer-events-none" />
      
      {/* Mobile: 40% of (100vh - 64px header) */}
      <div className="container-main relative z-[10] lg:flex-1 flex flex-col justify-start lg:justify-center pt-0 lg:pt-24 pb-4 lg:pb-0 h-[calc((100vh-64px)*0.4)] lg:h-auto">
        <div className="grid lg:grid-cols-[55%_45%] gap-4 lg:gap-8 items-center">
          {/* Content */}
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: 'easeOut' }}
            className="text-center lg:text-left"
          >
            {/* Badge - Hidden on mobile */}
            <motion.div 
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.2, duration: 0.5 }}
              className="hidden lg:inline-flex items-center gap-2 px-4 py-2 bg-white/90 backdrop-blur-sm rounded-full border border-sage-200 shadow-sm mb-6"
            >
              <span className="text-sm font-medium text-sage-700">Cabinet de podologie à Nivelles</span>
            </motion.div>

            {/* Headline - Larger on mobile for 2 lines */}
            <h1 className="font-display text-3xl sm:text-4xl lg:text-5xl xl:text-6xl font-semibold leading-[1.1] text-forest mb-3 lg:mb-6">
              <span className="lg:whitespace-nowrap">Prenez soin de{' '}
              <span className="relative inline-block">
                <span className="relative z-10">vos pieds</span>
                <svg className="absolute -bottom-1 lg:-bottom-2 left-0 w-full" viewBox="0 0 200 12" fill="none">
                  <path 
                    d="M2 8C50 2 150 2 198 8" 
                    stroke="currentColor" 
                    strokeWidth="4" 
                    strokeLinecap="round"
                    className="text-sage-400"
                  />
                </svg>
              </span></span>,
              <br />
              <span className="text-sage-600">Eux, ils vous supportent.</span>
            </h1>

            <p className="text-sm lg:text-xl text-forest/70 leading-relaxed mb-4 lg:mb-8 max-w-xl mx-auto lg:mx-0">
              Podologue diplômé avec plus de 10 ans d&apos;expérience, 
              je vous accompagne avec des soins personnalisés pour votre confort et votre bien-être.
            </p>

            {/* CTAs - Compact side by side on mobile */}
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4, duration: 0.6 }}
              className="flex flex-row gap-2 lg:gap-4 justify-center lg:justify-start"
            >
              <Link href="#contact" className="btn-primary group text-sm lg:text-base px-4 lg:px-6 py-2.5 lg:py-3">
                Prendre RDV
                <ArrowRight className="w-4 h-4 ml-1 lg:ml-2 group-hover:translate-x-1 transition-transform" />
              </Link>
              <Link href="#services" className="btn-secondary text-sm lg:text-base px-4 lg:px-6 py-2.5 lg:py-3">
                Nos soins
              </Link>
            </motion.div>

            {/* Trust indicators - Hidden on mobile */}
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.6, duration: 0.6 }}
              className="hidden lg:flex flex-wrap items-center gap-6 mt-10 justify-center lg:justify-start"
            >
              <div className="flex items-center gap-2">
                <div className="flex -space-x-2">
                  {['https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=32&h=32&fit=crop&q=80',
                    'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=32&h=32&fit=crop&q=80',
                    'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=32&h=32&fit=crop&q=80',
                    'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=32&h=32&fit=crop&q=80'
                  ].map((src, i) => (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img 
                      key={i} 
                      src={src}
                      alt=""
                      className="w-8 h-8 rounded-full border-2 border-cream object-cover"
                    />
                  ))}
                </div>
                <span className="text-sm text-forest/60">+140 avis</span>
              </div>
              <div className="flex items-center gap-1">
                {[1, 2, 3, 4, 5].map((i) => (
                  <svg key={i} className="w-5 h-5 text-amber-400 fill-current" viewBox="0 0 20 20">
                    <path d="M10 15l-5.878 3.09 1.123-6.545L.489 6.91l6.572-.955L10 0l2.939 5.955 6.572.955-4.756 4.635 1.123 6.545z" />
                  </svg>
                ))}
                <span className="text-sm text-forest/60 ml-1">9.9/10</span>
              </div>
            </motion.div>

            {/* Key benefits - Hidden on mobile, compact width */}
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.8, duration: 0.6 }}
              className="hidden lg:block mt-8 pt-6 max-w-md"
            >
              <div className="border-t border-sage-200/50 mb-6" style={{ width: '80%' }} />
              <div className="grid grid-cols-3 gap-2">
                <div className="text-left">
                  <div className="w-9 h-9 bg-white/80 backdrop-blur-sm rounded-xl flex items-center justify-center mb-1.5 shadow-sm">
                    <Shield className="w-4 h-4 text-sage-600" />
                  </div>
                  <p className="text-sm font-medium text-forest">Conventionné</p>
                  <p className="text-xs text-forest/50">INAMI</p>
                </div>
                <div className="text-left">
                  <div className="w-9 h-9 bg-white/80 backdrop-blur-sm rounded-xl flex items-center justify-center mb-1.5 shadow-sm">
                    <Clock className="w-4 h-4 text-sage-600" />
                  </div>
                  <p className="text-sm font-medium text-forest">RDV rapide</p>
                  <p className="text-xs text-forest/50">Sous 48h</p>
                </div>
                <div className="text-left">
                  <div className="w-9 h-9 bg-white/80 backdrop-blur-sm rounded-xl flex items-center justify-center mb-1.5 shadow-sm">
                    <Award className="w-4 h-4 text-sage-600" />
                  </div>
                  <p className="text-sm font-medium text-forest">Diplômé</p>
                  <p className="text-xs text-forest/50">HEPH Condorcet</p>
                </div>
              </div>
            </motion.div>
          </motion.div>

          {/* Right side - Empty for 3D model to show through on desktop */}
          <div className="hidden lg:block" />
        </div>
      </div>

      {/* Mouse interaction hint - Desktop only */}
      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2, duration: 0.6 }}
        className="hidden lg:flex absolute bottom-8 right-8 z-[15] items-center gap-2 text-sage-500 text-sm"
      >
        <svg className="w-5 h-5 animate-pulse" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M15 15l-2 5L9 9l11 4-5 2zm0 0l5 5M7.188 2.239l.777 2.897M5.136 7.965l-2.898-.777M13.95 4.05l-2.122 2.122m-5.657 5.656l-2.12 2.122" />
        </svg>
        <span className="opacity-60">Bougez la souris pour interagir</span>
      </motion.div>

      {/* Scroll indicator - Hidden on mobile for space */}
      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5, duration: 0.6 }}
        className="hidden lg:block absolute bottom-8 left-1/2 -translate-x-1/2 z-[15]"
      >
        <div className="flex flex-col items-center gap-2 text-sage-500">
          <span className="text-xs uppercase tracking-wider">Découvrir</span>
          <div className="w-6 h-10 border-2 border-sage-300 rounded-full flex justify-center pt-2">
            <motion.div 
              animate={{ y: [0, 8, 0] }}
              transition={{ duration: 1.5, repeat: Infinity }}
              className="w-1.5 h-1.5 bg-sage-500 rounded-full"
            />
          </div>
        </div>
      </motion.div>
    </section>
  )
}
