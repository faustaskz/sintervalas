"use client"

import { motion, useInView } from "framer-motion"
import { useRef, useState } from "react"
import { Phone, Mail, Clock, MapPin } from "lucide-react"

export function Contact() {
  const sectionRef = useRef(null)
  const isInView = useInView(sectionRef, { once: true, margin: "-100px" })
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    message: ""
  })

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    // Form submission logic would go here
    console.log("Form submitted:", formData)
    setFormData({ name: "", phone: "", message: "" })
  }

  return (
    <section id="kontaktai" ref={sectionRef} className="relative">
      {/* Gold divider line */}
      <div className="absolute top-0 left-0 right-0 h-px bg-bronze/30" />

      <div className="grid lg:grid-cols-5">
        {/* Left - Contact Form (60%) */}
        <div className="lg:col-span-3 bg-forest py-24 lg:py-40 px-6 lg:px-16">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
            className="max-w-xl"
          >
            <span className="text-bronze uppercase tracking-[0.2em] text-xs font-medium">
              Susisiekite
            </span>
            <h2 className="font-serif text-4xl sm:text-5xl lg:text-6xl text-parchment mt-4 mb-12">
              Kontaktai
            </h2>

            {/* Contact Details */}
            <div className="grid sm:grid-cols-2 gap-6 mb-12">
              <div className="flex items-start gap-4">
                <MapPin className="w-5 h-5 text-bronze flex-shrink-0 mt-1" />
                <div>
                  <p className="text-parchment font-medium">UAB „Ilgas Amžius"</p>
                  <p className="text-parchment/70">Vilnius, Lietuva</p>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <Phone className="w-5 h-5 text-bronze flex-shrink-0 mt-1" />
                <div>
                  <p className="text-parchment/70">Tel:</p>
                  <p className="text-parchment font-medium">+370 600 00000</p>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <Mail className="w-5 h-5 text-bronze flex-shrink-0 mt-1" />
                <div>
                  <p className="text-parchment/70">El. paštas:</p>
                  <p className="text-parchment font-medium">info@ilgasamzius.lt</p>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <Clock className="w-5 h-5 text-bronze flex-shrink-0 mt-1" />
                <div>
                  <p className="text-parchment/70">Darbo laikas:</p>
                  <p className="text-parchment font-medium">I–V 8:00–18:00</p>
                </div>
              </div>
            </div>

            {/* Contact Form */}
            <form onSubmit={handleSubmit} className="space-y-6">
              <div>
                <label htmlFor="name" className="sr-only">Vardas</label>
                <input
                  type="text"
                  id="name"
                  placeholder="Jūsų vardas"
                  value={formData.name}
                  onChange={(e) => setFormData({...formData, name: e.target.value})}
                  className="w-full bg-transparent border-b border-parchment/30 py-4 text-parchment placeholder:text-parchment/50 focus:outline-none focus:border-bronze transition-colors"
                  required
                />
              </div>
              <div>
                <label htmlFor="phone" className="sr-only">Telefonas</label>
                <input
                  type="tel"
                  id="phone"
                  placeholder="Telefono numeris"
                  value={formData.phone}
                  onChange={(e) => setFormData({...formData, phone: e.target.value})}
                  className="w-full bg-transparent border-b border-parchment/30 py-4 text-parchment placeholder:text-parchment/50 focus:outline-none focus:border-bronze transition-colors"
                  required
                />
              </div>
              <div>
                <label htmlFor="message" className="sr-only">Žinutė</label>
                <textarea
                  id="message"
                  rows={4}
                  placeholder="Jūsų žinutė"
                  value={formData.message}
                  onChange={(e) => setFormData({...formData, message: e.target.value})}
                  className="w-full bg-transparent border-b border-parchment/30 py-4 text-parchment placeholder:text-parchment/50 focus:outline-none focus:border-bronze transition-colors resize-none"
                  required
                />
              </div>
              <button
                type="submit"
                className="px-8 py-4 bg-bronze text-parchment font-medium tracking-wider uppercase text-sm hover:bg-bronze/90 transition-colors duration-300"
              >
                Siųsti žinutę
              </button>
            </form>
          </motion.div>
        </div>

        {/* Right - Map (40%) */}
        <div className="lg:col-span-2 h-[400px] lg:h-auto">
          <iframe
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d36966.13451508629!2d25.219093374999998!3d54.687156!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x46dd93fb5c6408f5%3A0x400d18c70e9dc40!2sVilnius%2C%20Lithuania!5e0!3m2!1sen!2sus!4v1699900000000!5m2!1sen!2sus"
            width="100%"
            height="100%"
            style={{ border: 0, filter: "grayscale(100%) contrast(1.2)" }}
            allowFullScreen
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            title="Mūsų vieta Vilniuje"
          />
        </div>
      </div>
    </section>
  )
}
