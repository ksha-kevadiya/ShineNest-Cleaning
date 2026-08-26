import { Phone, Mail, MapPin, Share2 } from 'lucide-react'
import { navLinks } from '../data/services'
import { contactInfo } from '../data/contact'

export default function Footer() {
  const year = new Date().getFullYear()

  return (
    <footer className="relative overflow-hidden bg-gradient-to-br from-forest-dark via-forest to-forest-dark text-white">
      <div className="pointer-events-none absolute -left-24 top-0 h-64 w-64 rounded-full bg-lime/10 blur-3xl" />
      <div className="pointer-events-none absolute -right-24 bottom-0 h-72 w-72 rounded-full bg-lime/8 blur-3xl" />

      <div className="relative mx-auto max-w-7xl px-4 py-12 sm:px-6 sm:py-14 lg:px-8">
        {/* CTA strip */}
        <div className="mb-10 flex flex-col items-center justify-between gap-5 rounded-2xl border border-white/15 bg-white/10 p-6 backdrop-blur-sm sm:flex-row sm:p-7">
          <div>
            <p className="text-lg font-extrabold text-white sm:text-xl">
              Ready to experience the Shine Nest difference?
            </p>
            <p className="mt-1 text-sm text-white/70">
              Book your free quote today — no obligation, 24h response.
            </p>
          </div>
          <a
            href="#contact"
            className="shrink-0 rounded-full bg-gold px-7 py-3 text-sm font-bold text-gray-900 shadow-lg transition hover:-translate-y-0.5 hover:bg-gold-light"
          >
            Get Free Quote
          </a>
        </div>

        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-12 lg:gap-8">
          <div className="lg:col-span-4">
            <img
              src="/logo.png"
              alt="Shine Nest Cleaning"
              className="h-14 w-auto object-contain brightness-110"
            />
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-white/70">
              Professional commercial, domestic, and end of lease cleaning.
              Eco-friendly products, trusted team, guaranteed results.
            </p>
            <p className="mt-3 text-sm text-white/80">
              Founded by{' '}
              <span className="font-bold text-lime-bright">
                {contactInfo.founder}
              </span>
            </p>
            <div className="mt-5">
              <a
                href={contactInfo.emailHref}
                className="inline-flex h-10 items-center gap-2 rounded-xl border border-white/20 bg-white/10 px-4 text-sm text-white/80 transition hover:bg-white/20 hover:text-white"
                aria-label="Email us"
              >
                <Share2 className="h-4 w-4" />
                Contact Us
              </a>
            </div>
          </div>

          <div className="lg:col-span-2">
            <h3 className="text-sm font-bold uppercase tracking-wider text-lime-bright">
              Quick Links
            </h3>
            <ul className="mt-4 space-y-2.5">
              {navLinks.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="text-sm text-white/70 transition hover:text-lime-bright"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-3">
            <h3 className="text-sm font-bold uppercase tracking-wider text-lime-bright">
              Our Services
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm text-white/70">
              <li>Commercial Cleaning</li>
              <li>Domestic Cleaning</li>
              <li>End of Lease Cleaning</li>
              <li>Deep &amp; Spring Cleaning</li>
              <li>Window Cleaning</li>
            </ul>
          </div>

          <div className="lg:col-span-3">
            <h3 className="text-sm font-bold uppercase tracking-wider text-lime-bright">
              Contact Us
            </h3>
            <ul className="mt-4 space-y-3">
              <li>
                <a
                  href={contactInfo.phoneHref}
                  className="flex items-center gap-2 text-sm text-white/70 transition hover:text-lime-bright"
                >
                  <Phone className="h-4 w-4 shrink-0 text-lime-bright" />
                  {contactInfo.phone}
                </a>
              </li>
              <li>
                <a
                  href={contactInfo.emailHref}
                  className="flex items-center gap-2 text-sm text-white/70 transition hover:text-lime-bright"
                >
                  <Mail className="h-4 w-4 shrink-0 text-lime-bright" />
                  {contactInfo.email}
                </a>
              </li>
              <li className="flex items-start gap-2 text-sm text-white/70">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-lime-bright" />
                Metro &amp; surrounding suburbs
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-10 flex flex-col items-center justify-between gap-3 border-t border-white/15 pt-7 sm:flex-row">
          <p className="text-xs text-white/50 sm:text-sm">
            &copy; {year} Shine Nest Cleaning. All rights reserved.
          </p>
          <p className="text-xs text-white/50 sm:text-sm">
            Eco-friendly cleaning for homes &amp; businesses
          </p>
        </div>
      </div>
    </footer>
  )
}
