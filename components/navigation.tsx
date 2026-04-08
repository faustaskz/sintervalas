"use client"

import { useState, useEffect } from "react"
import Link from "next/link"
import { motion } from "framer-motion"
import { Menu, X } from "lucide-react"

const navLinks = [
  { href: "#apie", label: "Apie mus" },
  { href: "#paslaugos", label: "Paslaugos" },
  { href: "#projektai", label: "Projektai" },
  { href: "#kontaktai", label: "Kontaktai" },
]

export function Navigation() {
  const [scrolled, setScrolled] = useState(false)
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50)
    }
    window.addEventListener("scroll", handleScroll)
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  const scrollToSection = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault()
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
    setMobileMenuOpen(false)
  }

  return (
    <motion.nav
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled 
          ? "bg-forest border-b border-bronze/30" 
          : "bg-transparent"
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          {/* Logo */}
          <Link href="/" className="flex items-center">
            <div className="border border-bronze/60 px-4 py-2 bg-forest/80 backdrop-blur-sm">
              <div className="flex flex-col items-center leading-none">
                <span className="text-parchment text-xs tracking-[0.3em] font-sans">ILGAS</span>
                <span className="text-parchment text-sm font-bold tracking-wider font-serif">AMŽIUS</span>
              </div>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center gap-8">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={(e) => scrollToSection(e, link.href)}
                className="text-parchment/80 hover:text-bronze text-sm tracking-wider uppercase transition-colors duration-300"
              >
                {link.label}
              </a>
            ))}
            
            {/* Language Switcher */}
            <div className="flex items-center gap-2 text-parchment/60 text-sm border-l border-parchment/20 pl-8">
              <span className="text-bronze">LT</span>
              <span>|</span>
              <span className="hover:text-parchment cursor-pointer transition-colors">EN</span>
            </div>
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="md:hidden text-parchment p-2"
            aria-label="Toggle menu"
          >
            {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {mobileMenuOpen && (
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -20 }}
          className="md:hidden bg-forest border-t border-bronze/30"
        >
          <div className="px-6 py-6 space-y-4">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={(e) => scrollToSection(e, link.href)}
                className="block text-parchment/80 hover:text-bronze text-lg tracking-wider uppercase transition-colors duration-300"
              >
                {link.label}
              </a>
            ))}
            <div className="flex items-center gap-2 text-parchment/60 text-sm pt-4 border-t border-parchment/10">
              <span className="text-bronze">LT</span>
              <span>|</span>
              <span className="hover:text-parchment cursor-pointer transition-colors">EN</span>
            </div>
          </div>
        </motion.div>
      )}
    </motion.nav>
  )
}
