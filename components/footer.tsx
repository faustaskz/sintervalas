"use client"

import Link from "next/link"

const navLinks = [
  { href: "#apie", label: "About Us" },
  { href: "#paslaugos", label: "Service" },
  { href: "#projektai", label: "Projects" },
  { href: "#kontaktai", label: "Contacts" },
]

export function Footer() {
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
  }

  return (
    <footer className="bg-deep-dark relative">
      {/* Gold divider line */}
      <div className="absolute top-0 left-0 right-0 h-px bg-bronze/30" />

      <div className="max-w-7xl mx-auto px-6 lg:px-8 py-16 lg:py-24">
        <div className="grid lg:grid-cols-3 gap-12 lg:gap-8">
          {/* Left - Logo & Tagline */}
          <div>
            <Link href="/" className="inline-block">
              <div className="flex flex-col leading-none">
                <span className="text-parchment text-xs tracking-[0.3em] font-sans font-bold">SINTERVALAS</span>
                <span className="text-bronze text-xs tracking-[0.25em] font-sans mt-0.5">STATYBA</span>
              </div>
            </Link>
            <p className="text-parchment/70 mt-6 font-serif text-lg italic">
              Build with art.
            </p>
            <p className="text-parchment/50 text-sm mt-4">
              © 2026 Sintervalas. All rights reserved.
            </p>
          </div>

          {/* Center - Nav Links */}
          <div className="flex flex-col lg:items-center">
            <nav className="space-y-3">
              {navLinks.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={(e) => scrollToSection(e, link.href)}
                  className="block text-parchment/60 hover:text-bronze text-sm tracking-wider uppercase transition-colors duration-300"
                >
                  {link.label}
                </a>
              ))}
            </nav>
          </div>

          {/* Right - Contact Info */}
          <div className="lg:text-right">
            <p className="text-parchment/60 text-sm">Lithuania</p>
            <p className="text-parchment/60 text-sm mt-1">info@sintervalas.lt</p>
            <p className="text-parchment/60 text-sm mt-1">+37068538522</p>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-16 pt-8 border-t border-bronze/20">
          <p className="text-center text-bronze/80 text-sm tracking-[0.15em] uppercase">
            Quality that endures.
          </p>
        </div>
      </div>
    </footer>
  )
}
