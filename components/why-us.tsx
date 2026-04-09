"use client"

import { motion, useInView } from "framer-motion"
import { useRef, useEffect, useState } from "react"
import { Check } from "lucide-react"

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

const reasons = [
  "We work exclusively with certified materials and proven suppliers",
  "Fixed pricing — no surprise invoices at the end of the project",
  "Up to 5-year quality guarantee on all completed works",
  "Our own in-house workforce — no dependency on subcontractors"
]

export function WhyUs() {
  const sectionRef = useRef(null)
  const isInView = useInView(sectionRef, { once: true, amount: 0.1 })

  return (
    <section ref={sectionRef} className="relative">
      <div className="grid lg:grid-cols-2">
        {/* Left - Dark Green with Stats */}
        <div className="bg-forest py-24 lg:py-40 px-6 lg:px-16">
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
            className="space-y-12"
          >
            <div>
              <span className="font-serif text-6xl lg:text-8xl text-bronze">
                <AnimatedCounter end={12} suffix="+" />
              </span>
              <p className="text-parchment/70 uppercase tracking-wider text-sm mt-2">Years on the market</p>
            </div>
            <div>
              <span className="font-serif text-6xl lg:text-8xl text-bronze">
                <AnimatedCounter end={150} suffix="+" />
              </span>
              <p className="text-parchment/70 uppercase tracking-wider text-sm mt-2">Projects completed</p>
            </div>
            <div>
              <span className="font-serif text-6xl lg:text-8xl text-bronze">
                <AnimatedCounter end={3} />
              </span>
              <p className="text-parchment/70 uppercase tracking-wider text-sm mt-2">Months — average project delivery time</p>
            </div>
          </motion.div>
        </div>

        {/* Right - Stone with Reasons */}
        <div className="bg-stone py-24 lg:py-40 px-6 lg:px-16">
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1], delay: 0.2 }}
          >
            <h2 className="font-serif text-4xl sm:text-5xl lg:text-6xl text-forest mb-12">
              Why Sintervalas?
            </h2>

            <div className="space-y-6">
              {reasons.map((reason, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, x: 20 }}
                  animate={isInView ? { opacity: 1, x: 0 } : {}}
                  transition={{ 
                    duration: 0.6, 
                    ease: [0.16, 1, 0.3, 1],
                    delay: 0.4 + index * 0.1
                  }}
                  className="flex items-start gap-4"
                >
                  <div className="flex-shrink-0 w-6 h-6 rounded-full bg-bronze flex items-center justify-center mt-1">
                    <Check className="w-4 h-4 text-parchment" strokeWidth={2.5} />
                  </div>
                  <p className="text-forest/80 text-lg leading-relaxed">{reason}</p>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
