"use client"

import { motion, useInView } from "framer-motion"
import { useRef, useEffect, useState } from "react"

function AnimatedCounter({ end, suffix = "", duration = 2 }: { end: number; suffix?: string; duration?: number }) {
  const [count, setCount] = useState(0)
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, amount: 0.1 })

  useEffect(() => {
    if (isInView) {
      let startTime: number
      const animate = (currentTime: number) => {
        if (!startTime) startTime = currentTime
        const progress = Math.min((currentTime - startTime) / (duration * 1000), 1)
        setCount(Math.floor(progress * end))
        if (progress < 1) {
          requestAnimationFrame(animate)
        }
      }
      requestAnimationFrame(animate)
    }
  }, [isInView, end, duration])

  return (
    <span ref={ref}>
      {count}{suffix}
    </span>
  )
}

export function Manifesto() {
  const sectionRef = useRef(null)
  const isInView = useInView(sectionRef, { once: true, amount: 0.1 })

  return (
    <section id="apie" ref={sectionRef} className="py-24 lg:py-40 bg-forest relative">
      {/* Gold divider line */}
      <div className="absolute top-0 left-0 right-0 h-px bg-bronze/30" />
      
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        {/* Pull Quote */}
        <motion.blockquote
          initial={{ opacity: 0, y: 40 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
          className="text-center mb-20 lg:mb-32"
        >
          <p className="font-serif text-2xl sm:text-3xl md:text-4xl lg:text-5xl text-parchment leading-relaxed max-w-5xl mx-auto text-balance">
            &ldquo;Every structure is more than material and labor.
            <span className="text-bronze"> It is a story that future generations will tell.</span>&rdquo;
          </p>
        </motion.blockquote>

        {/* Two Column Layout */}
        <div className="grid lg:grid-cols-2 gap-16 lg:gap-24 items-start">
          {/* Left - About Text */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 1, ease: [0.16, 1, 0.3, 1], delay: 0.2 }}
          >
            <p className="text-parchment/80 text-lg lg:text-xl leading-relaxed">
              UAB „Sintervalas" is a construction company that believes quality has no expiry date.
              We work with private clients, commercial and public sector projects.
              Every project is a commitment to the future.
            </p>
          </motion.div>

          {/* Right - Stats */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 1, ease: [0.16, 1, 0.3, 1], delay: 0.4 }}
            className="space-y-8"
          >
            <div className="flex items-baseline gap-4 border-b border-bronze/30 pb-6">
              <span className="font-serif text-5xl lg:text-6xl text-bronze">
                <AnimatedCounter end={12} suffix="+" />
              </span>
              <span className="text-parchment/70 uppercase tracking-wider text-sm">Years of experience</span>
            </div>
            <div className="flex items-baseline gap-4 border-b border-bronze/30 pb-6">
              <span className="font-serif text-5xl lg:text-6xl text-bronze">
                <AnimatedCounter end={150} suffix="+" />
              </span>
              <span className="text-parchment/70 uppercase tracking-wider text-sm">Completed projects</span>
            </div>
            <div className="flex items-baseline gap-4">
              <span className="font-serif text-5xl lg:text-6xl text-bronze">
                <AnimatedCounter end={100} suffix="%" />
              </span>
              <span className="text-parchment/70 uppercase tracking-wider text-sm">Quality guarantee on every project</span>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Gold divider line */}
      <div className="absolute bottom-0 left-0 right-0 h-px bg-bronze/30" />
    </section>
  )
}
