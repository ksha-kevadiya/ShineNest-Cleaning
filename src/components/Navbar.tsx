import { useState, useEffect } from 'react'
import { Menu, X, Phone } from 'lucide-react'
import { navLinks } from '../data/services'
import { contactInfo } from '../data/contact'

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20)
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    document.body.style.overflow = isOpen ? 'hidden' : ''
    return () => {
      document.body.style.overflow = ''
    }
  }, [isOpen])

  const closeMenu = () => setIsOpen(false)

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-50 border-b transition-all duration-300 ${
          scrolled
            ? 'border-gray-200/80 bg-white/95 shadow-sm backdrop-blur-xl'
            : 'border-gray-100 bg-white'
        }`}
      >
        <nav className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-4 px-4 sm:h-20 sm:px-6 lg:px-8">
          <a href="#home" className="shrink-0">
            <img
              src="/logo.png"
              alt="Shine Nest Cleaning"
              className="-my-2 h-20 w-auto object-contain sm:h-24"
            />
          </a>

          <ul className="hidden items-center gap-0.5 xl:flex">
            {navLinks.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  className="rounded-lg px-3 py-2 text-sm font-medium text-gray-600 transition hover:bg-gray-50 hover:text-forest"
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>

          <div className="hidden items-center gap-3 xl:flex">
            <a
              href={contactInfo.phoneHref}
              className="flex items-center gap-2 rounded-lg px-3 py-2 text-sm font-semibold text-gray-700 transition hover:text-forest"
            >
              <Phone className="h-4 w-4" />
              {contactInfo.phone}
            </a>
            <a
              href="#contact"
              className="rounded-full bg-gold px-5 py-2.5 text-sm font-bold text-gray-900 shadow-md shadow-gold/20 transition hover:bg-gold-light"
            >
              Get a Quote
            </a>
          </div>

          <button
            type="button"
            className="rounded-xl p-2.5 text-gray-700 transition hover:bg-gray-100 xl:hidden"
            onClick={() => setIsOpen(!isOpen)}
            aria-label={isOpen ? 'Close menu' : 'Open menu'}
          >
            {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </nav>
      </header>

      <div
        className={`fixed inset-0 z-40 bg-white transition-all duration-300 xl:hidden ${
          isOpen ? 'visible opacity-100' : 'invisible opacity-0'
        }`}
      >
        <div className="flex h-full flex-col px-6 pb-8 pt-24">
          <ul className="flex flex-col gap-1">
            {navLinks.map((link, i) => (
              <li
                key={link.href}
                style={{ animationDelay: `${i * 50}ms` }}
                className={isOpen ? 'animate-fade-up' : ''}
              >
                <a
                  href={link.href}
                  onClick={closeMenu}
                  className="block rounded-xl px-4 py-4 text-lg font-semibold text-gray-800 transition hover:bg-gray-50"
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>

          <div className="mt-auto space-y-3">
            <a
              href={contactInfo.phoneHref}
              onClick={closeMenu}
              className="flex items-center justify-center gap-2 rounded-xl border border-gray-200 py-4 text-base font-semibold text-gray-800"
            >
              <Phone className="h-5 w-5" />
              Call {contactInfo.phone}
            </a>
            <a
              href="#contact"
              onClick={closeMenu}
              className="block rounded-full bg-gold py-4 text-center text-base font-bold text-gray-900"
            >
              Get a Free Quote
            </a>
          </div>
        </div>
      </div>
    </>
  )
}
