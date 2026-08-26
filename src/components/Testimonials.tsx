import { useState, useCallback, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Star, Quote, ChevronLeft, ChevronRight } from 'lucide-react'
import { testimonials } from '../data/content'
import { contactInfo } from '../data/contact'
import { images } from '../data/images'
import SectionHeader from './SectionHeader'
import ImageContentSection, {
  ContentPanel,
} from './ui/ImageContentSection'
import AnimatedSection from './ui/AnimatedSection'

const CARDS_VISIBLE = 4

const accentStyles: Record<string, string> = {
  lime: 'border-t-4 border-t-lime shadow-lime/10',
  gold: 'border-t-4 border-t-gold shadow-gold/10',
  forest: 'border-t-4 border-t-forest shadow-forest/10',
  sky: 'border-t-4 border-t-sky-400 shadow-sky-100',
}

const avatarColors: Record<string, string> = {
  lime: 'bg-lime/15 text-forest',
  gold: 'bg-gold/15 text-amber-800',
  forest: 'bg-forest/10 text-forest',
  sky: 'bg-sky-100 text-sky-700',
}

function getInitials(name: string) {
  return name
    .split(/[\s&]+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((w) => w[0])
    .join('')
    .toUpperCase()
}

export default function Testimonials() {
  const [page, setPage] = useState(0)
  const totalPages = Math.ceil(testimonials.length / CARDS_VISIBLE)

  const prev = useCallback(() => {
    setPage((p) => (p === 0 ? totalPages - 1 : p - 1))
  }, [totalPages])

  const next = useCallback(() => {
    setPage((p) => (p === totalPages - 1 ? 0 : p + 1))
  }, [totalPages])

  useEffect(() => {
    const timer = setInterval(next, 7000)
    return () => clearInterval(timer)
  }, [next])

  const visible = testimonials.slice(
    page * CARDS_VISIBLE,
    page * CARDS_VISIBLE + CARDS_VISIBLE,
  )

  return (
    <ImageContentSection
      id="testimonials"
      image={images.backgrounds.testimonials}
      imageClassName="opacity-20"
      overlay="light"
      className="py-12 sm:py-16"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <AnimatedSection>
          <ContentPanel className="mx-auto max-w-3xl text-center">
            <SectionHeader
              label="Client Reviews"
              labelClassName="!border-gold/40 !bg-gold/15 !text-amber-800"
              title="What Our Clients Say"
              titleClassName="bg-gradient-to-r from-forest via-sky-700 to-gold bg-clip-text text-transparent"
              description="Don't just take our word for it — hear from homeowners, businesses, and property managers who trust Shine Nest."
              descriptionClassName="!text-slate-600"
            />
            <p className="mt-4 rounded-full bg-lime/10 px-4 py-2 text-sm font-medium text-forest">
              Founded by{' '}
              <span className="font-bold text-forest">{contactInfo.founder}</span>
            </p>
          </ContentPanel>
        </AnimatedSection>

        <div className="relative mt-10">
          {/* Nav buttons */}
          <button
            type="button"
            onClick={prev}
            aria-label="Previous reviews"
            className="absolute -left-2 top-1/2 z-20 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full border border-gray-200 bg-white text-forest shadow-lg transition hover:-translate-y-1/2 hover:scale-105 hover:border-forest hover:bg-forest hover:text-white sm:-left-5"
          >
            <ChevronLeft className="h-5 w-5" />
          </button>
          <button
            type="button"
            onClick={next}
            aria-label="Next reviews"
            className="absolute -right-2 top-1/2 z-20 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full border border-gray-200 bg-white text-forest shadow-lg transition hover:-translate-y-1/2 hover:scale-105 hover:border-forest hover:bg-forest hover:text-white sm:-right-5"
          >
            <ChevronRight className="h-5 w-5" />
          </button>

          <AnimatePresence mode="wait">
            <motion.div
              key={page}
              initial={{ opacity: 0, x: 30 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -30 }}
              transition={{ duration: 0.35 }}
              className="grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-4"
            >
              {visible.map((t) => (
                <article
                  key={t.name}
                  className={`group flex flex-col overflow-hidden rounded-2xl border border-white/80 bg-white/95 shadow-lg backdrop-blur-sm transition hover:-translate-y-1 hover:shadow-xl ${accentStyles[t.accent]}`}
                >
                  <div className="relative h-36 overflow-hidden sm:h-40">
                    <img
                      src={t.image}
                      alt=""
                      className="h-full w-full object-cover transition duration-500 group-hover:scale-110"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />
                    <Quote className="absolute right-3 top-3 h-7 w-7 text-white/50" />
                  </div>

                  <div className="flex flex-1 flex-col p-5">
                    <div className="flex gap-0.5">
                      {Array.from({ length: t.rating }).map((_, i) => (
                        <Star
                          key={i}
                          className="h-3.5 w-3.5 fill-gold text-gold"
                        />
                      ))}
                    </div>

                    <p className="mt-3 flex-1 text-sm leading-relaxed text-gray-600 italic">
                      &ldquo;{t.text}&rdquo;
                    </p>

                    <div className="mt-4 flex items-center gap-3 border-t border-gray-100 pt-4">
                      <div
                        className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-full text-xs font-bold ${avatarColors[t.accent]}`}
                      >
                        {getInitials(t.name)}
                      </div>
                      <div>
                        <p className="text-sm font-bold text-gray-900">
                          {t.name}
                        </p>
                        <p className="text-xs text-gray-500">{t.role}</p>
                      </div>
                    </div>
                  </div>
                </article>
              ))}
            </motion.div>
          </AnimatePresence>

          {/* Dots */}
          <div className="mt-6 flex justify-center gap-2">
            {Array.from({ length: totalPages }).map((_, i) => (
              <button
                key={i}
                type="button"
                onClick={() => setPage(i)}
                aria-label={`Go to page ${i + 1}`}
                className={`h-2 rounded-full transition-all ${
                  i === page
                    ? 'w-6 bg-forest'
                    : 'w-2 bg-gray-300 hover:bg-lime'
                }`}
              />
            ))}
          </div>
        </div>
      </div>
    </ImageContentSection>
  )
}
