'use client'

import { motion } from 'framer-motion'
import { Quote } from 'lucide-react'

// Vrais avis clients
const testimonials = [
  {
    content: "Très bon contact, prend bien le temps d'analyser et expliquer les choses. Je recommande sans soucis.",
    author: 'A****',
    role: 'Avis vérifié',
    avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=80&h=80&fit=crop&q=80',
    rating: 10,
    date: '29 novembre 2025',
  },
  {
    content: "Explications très claires et complètes. Très pédagogue. Je recommande.",
    author: 'R**** O****',
    role: 'Avis vérifié',
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=80&h=80&fit=crop&q=80',
    rating: 10,
    date: '29 novembre 2025',
  },
  {
    content: "Très professionnel et donne beaucoup d'explications au fur et a mesure de la consultation. Je le conseille vivement et je suis impatiente d'avoir mes semelles.",
    author: 'R**** E****',
    role: '2 avis',
    avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=80&h=80&fit=crop&q=80',
    rating: 10,
    date: '29 novembre 2025',
  },
  {
    content: "Professionnel, super accueillant. Très bien.",
    author: 'H**** I****',
    role: 'Avis vérifié',
    avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=80&h=80&fit=crop&q=80',
    rating: 10,
    date: '29 novembre 2025',
  },
  {
    content: "Rapide et efficace comme d'habitude",
    author: 'V**** A****',
    role: '2 avis',
    avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=80&h=80&fit=crop&q=80',
    rating: 9.7,
    date: '03 novembre 2025',
  },
  {
    content: "Consultation parfaite! Je recommande vivement",
    author: 'A**** A****',
    role: 'Avis vérifié',
    avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=80&h=80&fit=crop&q=80',
    rating: 10,
    date: '01 novembre 2025',
  },
]

export default function TestimonialsSection() {
  return (
    <section className="section-padding relative overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-b from-sage-50 to-cream" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-sage-200/30 rounded-full blur-3xl" />
      
      <div className="container-main relative z-10">
        {/* Header */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.6 }}
          className="text-center max-w-2xl mx-auto mb-16"
        >
          <span className="inline-block px-4 py-1.5 bg-white text-sage-700 rounded-full text-sm font-medium mb-4 shadow-sm">
            Témoignages
          </span>
          <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-semibold text-forest mb-4">
            Ce que disent{' '}
            <span className="text-sage-600">nos patients</span>
          </h2>
          <p className="text-lg text-forest/60">
            La satisfaction de nos patients est notre meilleure récompense.
          </p>
        </motion.div>

        {/* Testimonials Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
          {testimonials.map((testimonial, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ delay: index * 0.1, duration: 0.6 }}
              className="relative group"
            >
              <div className="bg-white rounded-3xl p-8 shadow-sm border border-sage-100 h-full hover:shadow-xl hover:shadow-sage-200/30 transition-shadow duration-500">
                {/* Quote icon */}
                <div className="w-12 h-12 bg-sage-100 rounded-2xl flex items-center justify-center mb-6 group-hover:bg-sage-500 transition-colors">
                  <Quote className="w-5 h-5 text-sage-600 group-hover:text-white transition-colors" />
                </div>

                {/* Rating */}
                <div className="flex items-center gap-2 mb-4">
                  <span className="font-display font-bold text-lg text-forest">{testimonial.rating}/10</span>
                  <div className="flex gap-0.5">
                    {[...Array(5)].map((_, i) => (
                      <svg key={i} className="w-4 h-4 text-amber-400 fill-current" viewBox="0 0 20 20">
                        <path d="M10 15l-5.878 3.09 1.123-6.545L.489 6.91l6.572-.955L10 0l2.939 5.955 6.572.955-4.756 4.635 1.123 6.545z" />
                      </svg>
                    ))}
                  </div>
                </div>

                {/* Content */}
                <p className="text-forest/80 leading-relaxed mb-6">
                  &ldquo;{testimonial.content}&rdquo;
                </p>

                {/* Author */}
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img 
                      src={testimonial.avatar}
                      alt={testimonial.author}
                      className="w-10 h-10 rounded-full object-cover"
                    />
                    <div>
                      <p className="font-medium text-forest text-sm">{testimonial.author}</p>
                      <p className="text-xs text-forest/50 flex items-center gap-1">
                        <svg className="w-3 h-3 text-blue-500" fill="currentColor" viewBox="0 0 20 20">
                          <path fillRule="evenodd" d="M6.267 3.455a3.066 3.066 0 001.745-.723 3.066 3.066 0 013.976 0 3.066 3.066 0 001.745.723 3.066 3.066 0 012.812 2.812c.051.643.304 1.254.723 1.745a3.066 3.066 0 010 3.976 3.066 3.066 0 00-.723 1.745 3.066 3.066 0 01-2.812 2.812 3.066 3.066 0 00-1.745.723 3.066 3.066 0 01-3.976 0 3.066 3.066 0 00-1.745-.723 3.066 3.066 0 01-2.812-2.812 3.066 3.066 0 00-.723-1.745 3.066 3.066 0 010-3.976 3.066 3.066 0 00.723-1.745 3.066 3.066 0 012.812-2.812zm7.44 5.252a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                        </svg>
                        {testimonial.role}
                      </p>
                    </div>
                  </div>
                  <p className="text-xs text-forest/40">{testimonial.date}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Average Rating Badge */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.4, duration: 0.6 }}
          className="flex justify-center mt-12"
        >
          <div className="inline-flex items-center gap-6 px-8 py-5 bg-white rounded-2xl shadow-lg border border-sage-100">
            <div className="text-center">
              <p className="font-display text-3xl font-bold text-forest">10/10</p>
              <p className="text-xs text-forest/50">Note moyenne</p>
            </div>
            <div className="h-10 w-px bg-sage-200" />
            <div className="flex items-center gap-1">
              {[...Array(5)].map((_, i) => (
                <svg key={i} className="w-6 h-6 text-amber-400 fill-current" viewBox="0 0 20 20">
                  <path d="M10 15l-5.878 3.09 1.123-6.545L.489 6.91l6.572-.955L10 0l2.939 5.955 6.572.955-4.756 4.635 1.123 6.545z" />
                </svg>
              ))}
            </div>
            <div className="h-10 w-px bg-sage-200" />
            <div className="text-center">
              <p className="font-display text-lg font-semibold text-forest">+500</p>
              <p className="text-xs text-forest/50">Patients satisfaits</p>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
