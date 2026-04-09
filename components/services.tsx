"use client"

import { motion, useInView } from "framer-motion"
import { useRef } from "react"
import { Building2, Layers, Frame, PanelTop, HardHat, ClipboardList, ArrowRight } from "lucide-react"

const services = [
  {
    icon: Building2,
    title: "Monolithic & Reinforced Concrete",
    description: "Installation of monolithic and reinforced concrete structures for residential, commercial and industrial buildings."
  },
  {
    icon: Layers,
    title: "Brick Wall Installation",
    description: "Support and finishing brick wall installation — load-bearing and partition walls built to the strictest standards."
  },
  {
    icon: Frame,
    title: "Metal Structure Installation",
    description: "Design and erection of steel and metal structural frameworks for large-scale construction projects."
  },
  {
    icon: PanelTop,
    title: "Facade Panel Mounting",
    description: "External wall finishing and facade panel mounting — weatherproof, energy-efficient, and visually precise."
  },
  {
    icon: HardHat,
    title: "General Construction",
    description: "Full-cycle construction management from ground works and foundations through to handover."
  },
  {
    icon: ClipboardList,
    title: "Project Management",
    description: "End-to-end project supervision: scheduling, cost control, subcontractor coordination."
  }
]

export function Services() {
  const sectionRef = useRef(null)
  const isInView = useInView(sectionRef, { once: true, amount: 0.05 })

  return (
    <section id="paslaugos" ref={sectionRef} className="py-24 lg:py-40 bg-stone">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          className="mb-16 lg:mb-24"
        >
          <span className="text-olive uppercase tracking-[0.2em] text-xs font-medium">
            What we do
          </span>
          <h2 className="font-serif text-5xl sm:text-6xl lg:text-7xl text-forest mt-4">
            Our Services
          </h2>
        </motion.div>

        {/* Services Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((service, index) => (
            <motion.div
              key={service.title}
              initial={{ opacity: 0, y: 40 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ 
                duration: 0.8, 
                ease: [0.16, 1, 0.3, 1],
                delay: index * 0.1
              }}
              className="group bg-forest p-8 lg:p-10 relative overflow-hidden transition-[transform,box-shadow] duration-500 ease-out hover:-translate-y-1 hover:scale-[1.012] hover:shadow-[0_12px_40px_rgba(0,0,0,0.18)] active:-translate-y-1 active:scale-[1.012] active:shadow-[0_12px_40px_rgba(0,0,0,0.18)]"
            >
              {/* Bronze accent line */}
              <div className="absolute top-0 left-0 right-0 h-1 bg-bronze" />

              <service.icon className="w-10 h-10 text-bronze mb-6" strokeWidth={1.5} />

              <h3 className="font-serif text-2xl text-parchment mb-4">
                {service.title}
              </h3>

              <p className="text-parchment/70 leading-relaxed">
                {service.description}
              </p>

              {/* Arrow indicator — appears on hover */}
              <div className="mt-6 flex justify-end">
                <ArrowRight
                  className="w-4 h-4 text-bronze opacity-40 sm:opacity-0 sm:-translate-x-1 group-hover:opacity-60 group-hover:translate-x-0 group-active:opacity-60 group-active:translate-x-0 transition-[opacity,transform] duration-300 ease-out"
                  strokeWidth={1.5}
                />
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
