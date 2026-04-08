"use client"

import Link from "next/link"

const navLinks = [
  { href: "#apie", label: "Apie mus" },
  { href: "#paslaugos", label: "Paslaugos" },
  { href: "#projektai", label: "Projektai" },
  { href: "#kontaktai", label: "Kontaktai" },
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
              <div className="border border-bronze/60 px-4 py-2 bg-forest/50">
                <div className="flex flex-col items-center leading-none">
                  <span className="text-parchment text-xs tracking-[0.3em] font-sans">ILGAS</span>
                  <span className="text-parchment text-sm font-bold tracking-wider font-serif">AMŽIUS</span>
                </div>
              </div>
            </Link>
            <p className="text-parchment/70 mt-6 font-serif text-lg italic">
              Statome amžiams.
            </p>
            <p className="text-parchment/50 text-sm mt-4">
              © 2026 Ilgas Amžius. Visos teisės saugomos.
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
            <p className="text-parchment/60 text-sm">Vilnius, Lietuva</p>
            <p className="text-parchment/60 text-sm mt-1">info@ilgasamzius.lt</p>
            <p className="text-parchment/60 text-sm mt-1">+370 600 00000</p>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-16 pt-8 border-t border-bronze/20">
          <p className="text-center text-bronze/80 text-sm tracking-[0.15em] uppercase">
            Kokybė, kuri išlieka.
          </p>
        </div>
      </div>
    </footer>
  )
}
