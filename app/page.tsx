"use client"

import { Navigation } from "@/components/navigation"
import { Hero } from "@/components/hero"
import { Manifesto } from "@/components/manifesto"
import { Services } from "@/components/services"
import { Projects } from "@/components/projects"
import { WhyUs } from "@/components/why-us"
import { Contact } from "@/components/contact"
import { Footer } from "@/components/footer"

export default function Home() {
  return (
    <main className="min-h-screen">
      <Navigation />
      <Hero />
      <Manifesto />
      <Services />
      <Projects />
      <WhyUs />
      <Contact />
      <Footer />
    </main>
  )
}
