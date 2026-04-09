"use client"

import { useState, useEffect } from "react"
import Image from "next/image"
import { motion } from "framer-motion"
import { Menu, X, Clock, Phone, Mail } from "lucide-react"

const navLinks = [
  { href: "#", label: "Home" },
  { href: "#apie", label: "About Us" },
  { href: "#paslaugos", label: "Service" },
  { href: "#projektai", label: "Projects" },
  { href: "#karjera", label: "Career" },
  { href: "#kontaktai", label: "Contacts" },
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
    if (href === "#") return
    e.preventDefault()
    const element = document.querySelector(href)
    if (element) {
      const offset = 100
      const elementPosition = element.getBoundingClientRect().top
      const offsetPosition = elementPosition + window.pageYOffset - offset
      window.scrollTo({ top: offsetPosition, behavior: "smooth" })
    }
    setMobileMenuOpen(false)
  }

  return (
    <div className="fixed top-0 left-0 right-0 z-50">
      {/* Top info bar */}
      <div className="bg-forest border-b border-bronze/20 hidden md:block">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="flex items-center justify-end gap-8 h-10 text-xs text-parchment/60 tracking-wider">
            <div className="flex items-center gap-2">
              <Clock size={12} className="text-bronze" />
              <span>7:30–16:30</span>
            </div>
            <div className="flex items-center gap-2">
              <Phone size={12} className="text-bronze" />
              <span>+37068538522</span>
            </div>
            <div className="flex items-center gap-2">
              <Mail size={12} className="text-bronze" />
              <span>INFO@SINTERVALAS.LT</span>
            </div>
          </div>
        </div>
      </div>

      {/* Main nav */}
      <motion.nav
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
        className={`transition-all duration-500 ${
          scrolled
            ? "bg-forest shadow-[0_4px_24px_rgba(0,0,0,0.3)]"
            : "bg-forest/95 backdrop-blur-sm"
        }`}
      >
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            {/* Logo */}
            <button
              onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
              className="flex items-center"
              aria-label="Go to top"
            >
              <Image
                src="/sintervalas logo.png"
                alt="Sintervalas"
                width={160}
                height={48}
                className="h-10 w-auto object-contain"
                priority
              />
            </button>

            {/* Desktop Navigation */}
            <div className="hidden md:flex items-center gap-6">
              {navLinks.map((link) => (
                <a
                  key={link.href + link.label}
                  href={link.href}
                  onClick={(e) => scrollToSection(e, link.href)}
                  className="text-parchment/80 hover:text-bronze text-xs tracking-[0.12em] uppercase transition-colors duration-300 font-medium"
                >
                  {link.label}
                </a>
              ))}

              {/* Language Switcher */}
              <div className="flex items-center gap-2 text-parchment/60 text-xs border-l border-parchment/20 pl-6 ml-2">
                <span className="text-bronze font-medium">LT</span>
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
              {/* Mobile top info */}
              <div className="flex flex-col gap-2 pb-4 border-b border-bronze/20 text-xs text-parchment/60">
                <div className="flex items-center gap-2"><Clock size={12} className="text-bronze" /><span>7:30–16:30</span></div>
                <div className="flex items-center gap-2"><Phone size={12} className="text-bronze" /><span>+37068538522</span></div>
                <div className="flex items-center gap-2"><Mail size={12} className="text-bronze" /><span>INFO@SINTERVALAS.LT</span></div>
              </div>
              {navLinks.map((link) => (
                <a
                  key={link.href + link.label}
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
    </div>
  )
}
