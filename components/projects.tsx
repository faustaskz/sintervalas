"use client"

import { motion, useInView } from "framer-motion"
import { useRef } from "react"
import Image from "next/image"

const projects = [
  {
    src: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1600&q=80",
    location: "Vilnius",
    year: "2024",
    tall: true
  },
  {
    src: "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1600&q=80",
    location: "Kaunas",
    year: "2024",
    tall: false
  },
  {
    src: "https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?auto=format&fit=crop&w=1600&q=80",
    location: "Vilnius",
    year: "2023",
    tall: false
  },
  {
    src: "https://images.unsplash.com/photo-1600573472550-8090b5e0745e?auto=format&fit=crop&w=1600&q=80",
    location: "Klaipėda",
    year: "2023",
    tall: true
  },
  {
    src: "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=1600&q=80",
    location: "Vilnius",
    year: "2024",
    tall: false
  }
]

export function Projects() {
  const sectionRef = useRef(null)
  const isInView = useInView(sectionRef, { once: true, margin: "-100px" })

  return (
    <section id="projektai" ref={sectionRef} className="py-24 lg:py-40 bg-forest relative">
      {/* Gold divider line */}
      <div className="absolute top-0 left-0 right-0 h-px bg-bronze/30" />

      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          className="mb-16 lg:mb-24"
        >
          <span className="text-bronze uppercase tracking-[0.2em] text-xs font-medium">
            Mūsų darbai
          </span>
          <h2 className="font-serif text-5xl sm:text-6xl lg:text-7xl text-parchment mt-4">
            Projektai
          </h2>
        </motion.div>

        {/* Asymmetric Grid */}
        <div className="grid grid-cols-2 lg:grid-cols-3 gap-4 lg:gap-6">
          {projects.map((project, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 40 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ 
                duration: 0.8, 
                ease: [0.16, 1, 0.3, 1],
                delay: index * 0.1
              }}
              className={`relative group overflow-hidden cursor-pointer ${
                project.tall ? "row-span-2" : ""
              } ${index === 0 ? "col-span-2 lg:col-span-1" : ""}`}
            >
              <div className={`relative w-full ${project.tall ? "h-[400px] lg:h-[600px]" : "h-[200px] lg:h-[280px]"}`}>
                <Image
                  src={project.src}
                  alt={`Projektas ${project.location}`}
                  fill
                  className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                />
                {/* Hover overlay */}
                <div className="absolute inset-0 bg-forest/0 group-hover:bg-forest/70 transition-all duration-500 flex items-center justify-center">
                  <div className="opacity-0 group-hover:opacity-100 transition-opacity duration-500 text-center">
                    <p className="text-parchment font-serif text-xl lg:text-2xl">{project.location}</p>
                    <p className="text-bronze text-sm tracking-wider mt-2">{project.year}</p>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Gold divider line */}
      <div className="absolute bottom-0 left-0 right-0 h-px bg-bronze/30" />
    </section>
  )
}
