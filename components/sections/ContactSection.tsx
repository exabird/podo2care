'use client'

import { motion } from 'framer-motion'
import { MapPin, Phone, Mail, Clock, Send, Calendar } from 'lucide-react'
import { useState } from 'react'

const contactInfo = [
  {
    icon: MapPin,
    label: 'Adresse',
    value: 'Avenue de France 9',
    detail: '1400 Nivelles, Belgique',
  },
  {
    icon: Phone,
    label: 'Téléphone',
    value: '+32 471 99 69 47',
    href: 'tel:+32471996947',
  },
  {
    icon: Mail,
    label: 'Email',
    value: 'contact@podo2care.be',
    href: 'mailto:contact@podo2care.be',
  },
]

const hours = [
  { day: 'Lundi - Vendredi', time: '9h00 - 19h00' },
  { day: 'Samedi', time: '9h00 - 13h00' },
  { day: 'Dimanche', time: 'Fermé' },
]

export default function ContactSection() {
  const [formState, setFormState] = useState({ name: '', email: '', phone: '', message: '' })

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    alert('Merci pour votre message ! Nous vous recontacterons rapidement.')
    setFormState({ name: '', email: '', phone: '', message: '' })
  }

  return (
    <section id="contact" className="section-padding relative overflow-hidden bg-cream">
      {/* Background */}
      <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-sage-200/30 rounded-full blur-3xl" />
      <div className="absolute bottom-0 left-0 w-[400px] h-[400px] bg-sand-200/30 rounded-full blur-3xl" />
      
      <div className="container-main relative z-10">
        {/* Header */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.6 }}
          className="text-center max-w-2xl mx-auto mb-16"
        >
          <span className="inline-block px-4 py-1.5 bg-sage-100 text-sage-700 rounded-full text-sm font-medium mb-4">
            Contact
          </span>
          <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-semibold text-forest mb-4">
            Prenez{' '}
            <span className="text-sage-600">rendez-vous</span>
          </h2>
          <p className="text-lg text-forest/60">
            Une question ? Un rendez-vous ? Contactez-nous par téléphone 
            ou via le formulaire ci-dessous.
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16">
          {/* Left - Contact Info & Image */}
          <motion.div 
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-100px' }}
            transition={{ duration: 0.8 }}
            className="space-y-8"
          >
            {/* Cabinet Image - Podologie / Bien-être */}
            <div className="relative rounded-3xl overflow-hidden shadow-2xl shadow-sage-900/10">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img 
                src="https://images.unsplash.com/photo-1600334089648-b0d9d3028eb2?w=600&h=400&fit=crop&q=80"
                alt="Cabinet de podologie Podo2Care"
                className="w-full h-64 object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-forest/60 to-transparent" />
              <div className="absolute bottom-4 left-4 text-white">
                <p className="font-display font-semibold text-lg">Cabinet Podo2Care</p>
                <p className="text-sm text-white/80">Nivelles, Belgique</p>
              </div>
            </div>

            {/* Contact cards */}
            <div className="grid gap-4">
              {contactInfo.map((info, index) => (
                <motion.div
                  key={info.label}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1, duration: 0.5 }}
                  className="flex items-center gap-4 p-4 bg-white rounded-2xl shadow-sm border border-sage-100 hover:shadow-md transition-shadow"
                >
                  <div className="w-12 h-12 bg-sage-100 rounded-xl flex items-center justify-center flex-shrink-0">
                    <info.icon className="w-5 h-5 text-sage-600" />
                  </div>
                  <div>
                    <p className="text-sm text-forest/50">{info.label}</p>
                    {info.href ? (
                      <a href={info.href} className="font-medium text-forest hover:text-sage-600 transition-colors">
                        {info.value}
                      </a>
                    ) : (
                      <>
                        <p className="font-medium text-forest">{info.value}</p>
                        {info.detail && <p className="text-sm text-forest/60">{info.detail}</p>}
                      </>
                    )}
                  </div>
                </motion.div>
              ))}
            </div>

            {/* Hours */}
            <div className="bg-white rounded-3xl p-6 shadow-sm border border-sage-100">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-10 h-10 bg-sage-100 rounded-xl flex items-center justify-center">
                  <Clock className="w-5 h-5 text-sage-600" />
                </div>
                <h3 className="font-display text-lg font-semibold text-forest">Horaires d&apos;ouverture</h3>
              </div>
              <div className="space-y-2">
                {hours.map((hour) => (
                  <div key={hour.day} className="flex justify-between text-sm">
                    <span className="text-forest/70">{hour.day}</span>
                    <span className="font-medium text-forest">{hour.time}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* DoctorAnytime CTA */}
            <motion.a
              href="https://www.doctoranytime.be/d/podologue/martin-beirnaert"
              target="_blank"
              rel="noopener noreferrer"
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              className="flex items-center justify-center gap-3 w-full p-4 bg-sage-600 hover:bg-sage-700 text-white rounded-2xl font-medium transition-colors shadow-lg shadow-sage-600/30"
            >
              <Calendar className="w-5 h-5" />
              Réserver sur DoctorAnytime
            </motion.a>
          </motion.div>

          {/* Right - Form */}
          <motion.div 
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-100px' }}
            transition={{ duration: 0.8 }}
          >
            <form onSubmit={handleSubmit} className="bg-white rounded-3xl p-8 shadow-xl shadow-sage-200/50 border border-sage-100">
              <h3 className="font-display text-xl font-semibold text-forest mb-6">
                Envoyez-nous un message
              </h3>

              <div className="space-y-5">
                <div>
                  <label htmlFor="name" className="block text-sm font-medium text-forest/70 mb-2">
                    Nom complet
                  </label>
                  <input
                    type="text"
                    id="name"
                    value={formState.name}
                    onChange={(e) => setFormState({ ...formState, name: e.target.value })}
                    required
                    className="w-full px-4 py-3 rounded-xl border border-sage-200 focus:border-sage-500 focus:ring-2 focus:ring-sage-200 outline-none transition-all text-forest"
                    placeholder="Jean Dupont"
                  />
                </div>

                <div className="grid sm:grid-cols-2 gap-5">
                  <div>
                    <label htmlFor="email" className="block text-sm font-medium text-forest/70 mb-2">
                      Email
                    </label>
                    <input
                      type="email"
                      id="email"
                      value={formState.email}
                      onChange={(e) => setFormState({ ...formState, email: e.target.value })}
                      required
                      className="w-full px-4 py-3 rounded-xl border border-sage-200 focus:border-sage-500 focus:ring-2 focus:ring-sage-200 outline-none transition-all text-forest"
                      placeholder="email@exemple.be"
                    />
                  </div>
                  <div>
                    <label htmlFor="phone" className="block text-sm font-medium text-forest/70 mb-2">
                      Téléphone
                    </label>
                    <input
                      type="tel"
                      id="phone"
                      value={formState.phone}
                      onChange={(e) => setFormState({ ...formState, phone: e.target.value })}
                      className="w-full px-4 py-3 rounded-xl border border-sage-200 focus:border-sage-500 focus:ring-2 focus:ring-sage-200 outline-none transition-all text-forest"
                      placeholder="+32 4XX XX XX XX"
                    />
                  </div>
                </div>

                <div>
                  <label htmlFor="message" className="block text-sm font-medium text-forest/70 mb-2">
                    Votre message
                  </label>
                  <textarea
                    id="message"
                    rows={4}
                    value={formState.message}
                    onChange={(e) => setFormState({ ...formState, message: e.target.value })}
                    required
                    className="w-full px-4 py-3 rounded-xl border border-sage-200 focus:border-sage-500 focus:ring-2 focus:ring-sage-200 outline-none transition-all resize-none text-forest"
                    placeholder="Décrivez votre demande..."
                  />
                </div>

                <button
                  type="submit"
                  className="w-full flex items-center justify-center gap-2 py-4 px-6 bg-forest hover:bg-forest/90 text-white rounded-xl font-medium transition-all shadow-lg shadow-forest/20 hover:shadow-xl hover:shadow-forest/30"
                >
                  <Send className="w-4 h-4" />
                  Envoyer le message
                </button>

                <p className="text-xs text-center text-forest/50 mt-4">
                  En soumettant ce formulaire, vous acceptez notre politique de confidentialité.
                </p>
              </div>
            </form>

            {/* Map - Nivelles */}
            <div className="mt-6 rounded-3xl overflow-hidden h-48 relative">
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2533.8!2d4.3269!3d50.5978!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x47c3c90c5b2e3a97%3A0x0!2sAvenue%20de%20France%209%2C%201400%20Nivelles!5e0!3m2!1sfr!2sbe!4v1700000000000!5m2!1sfr!2sbe"
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="grayscale hover:grayscale-0 transition-all duration-500"
              />
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
