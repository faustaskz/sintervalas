"use client"

import { motion } from "framer-motion"
import Image from "next/image"

export function Hero() {
  const scrollToSection = (href: string) => {
    const element = document.querySelector(href)
    if (element) {
      const offset = 80
      const elementPosition = element.getBoundingClientRect().top
      const offsetPosition = elementPosition + window.pageYOffset - offset
      window.scrollTo({
        top: offsetPosition,
        behavior: "smooth"
      })
    }
  }

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden grain">
      {/* Background Image */}
      <div className="absolute inset-0">
        <Image
          src="https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=1600&q=80"
          alt="Monumentali architektūra"
          fill
          className="object-cover"
          priority
        />
        {/* Dark overlay */}
        <div className="absolute inset-0 bg-forest/80" />
      </div>

      {/* Content */}
      <div className="relative z-10 w-full max-w-7xl mx-auto px-6 sm:px-8 lg:px-12">
        <div className="max-w-3xl">
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1], delay: 0.2 }}
          >
            {/* Manifesto Headline */}
            <h1
              className="font-serif text-parchment leading-[1.05] tracking-[-0.02em]"
              style={{ fontSize: 'clamp(2.5rem, 6vw, 5.5rem)' }}
            >
              <span className="block">Build with precision.</span>
              <span className="block text-bronze">Build with art.</span>
            </h1>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, ease: [0.16, 1, 0.3, 1], delay: 0.5 }}
            className="mt-6 sm:mt-8 lg:mt-10"
          >
            {/* Subtext */}
            <p
              className="text-parchment/70 tracking-[0.15em] uppercase leading-relaxed max-w-md"
              style={{ fontSize: 'clamp(0.7rem, 1.2vw, 0.875rem)' }}
            >
              Construction services across Lithuania — we hold ourselves to the strictest requirements
            </p>
          </motion.div>

          {/* CTAs */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, ease: [0.16, 1, 0.3, 1], delay: 0.8 }}
            className="mt-10 sm:mt-12 lg:mt-14 flex flex-col sm:flex-row gap-4"
          >
            <button
              onClick={() => scrollToSection("#paslaugos")}
              className="px-6 sm:px-8 py-3.5 sm:py-4 bg-bronze text-parchment font-medium tracking-wider uppercase text-xs sm:text-sm hover:bg-bronze/90 hover:-translate-y-px hover:shadow-[0_6px_24px_rgba(0,0,0,0.25)] transition-[background-color,transform,box-shadow] duration-300 ease-out"
            >
              Our Services
            </button>
            <button
              onClick={() => scrollToSection("#kontaktai")}
              className="px-6 sm:px-8 py-3.5 sm:py-4 border border-parchment/40 text-parchment font-medium tracking-wider uppercase text-xs sm:text-sm hover:bg-parchment/10 hover:border-parchment/70 hover:-translate-y-px transition-[background-color,border-color,transform] duration-300 ease-out"
            >
              Contact Us
            </button>
          </motion.div>
        </div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5, duration: 1 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2"
      >
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
          className="w-px h-16 bg-gradient-to-b from-bronze to-transparent"
        />
      </motion.div>
    </section>
  )
}
