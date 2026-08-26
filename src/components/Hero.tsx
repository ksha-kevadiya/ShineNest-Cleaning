import { motion } from 'framer-motion'
import { ArrowRight, CheckCircle2, Star } from 'lucide-react'
import { images } from '../data/images'
import { stats } from '../data/content'
import ImageContentSection, {
  ContentPanel,
} from './ui/ImageContentSection'

const highlights = [
  'Commercial & domestic specialists',
  'Eco-friendly cleaning products',
  'Bond-back end of lease guarantee',
]

export default function Hero() {
  return (
    <>
      <ImageContentSection
        id="home"
        image={images.banners.hero}
        overlay="none"
        minHeight="min-h-[85vh] sm:min-h-[90vh]"
        className="pt-20"
      >
        <div className="mx-auto flex max-w-7xl items-end px-4 py-10 sm:px-6 sm:py-14 lg:min-h-[calc(90vh-5rem)] lg:items-center lg:px-8 lg:py-16">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="max-w-lg lg:max-w-xl"
          >
            <ContentPanel dark>
              <img
                src="/logo.png"
                alt="Shine Nest Cleaning"
                className="mb-5 h-14 w-auto object-contain sm:h-16"
              />

              <div className="inline-flex items-center gap-2 rounded-full border border-gold/40 bg-gold/20 px-4 py-1.5 text-xs font-semibold text-gold-light sm:text-sm">
                <Star className="h-3.5 w-3.5 fill-gold text-gold" />
                Professional Cleaning Services
              </div>

              <h1 className="mt-4 text-2xl font-extrabold leading-tight tracking-tight sm:text-4xl lg:text-5xl">
                Your Home &amp; Business,{' '}
                <span className="text-lime-bright">Spotlessly Clean</span>
              </h1>

              <p className="mt-4 text-sm leading-relaxed text-white/85 sm:text-base">
                Shine Nest Cleaning delivers commercial, domestic, and end of
                lease cleaning. Trusted professionals, eco-friendly products,
                guaranteed results.
              </p>

              <ul className="mt-5 flex flex-col gap-2 sm:gap-2.5">
                {highlights.map((item) => (
                  <li
                    key={item}
                    className="flex items-center gap-2 text-sm text-white/90"
                  >
                    <CheckCircle2 className="h-4 w-4 shrink-0 text-lime-bright" />
                    {item}
                  </li>
                ))}
              </ul>

              <div className="mt-6 flex flex-col gap-3 sm:flex-row">
                <a
                  href="#contact"
                  className="btn-shimmer inline-flex items-center justify-center gap-2 rounded-full bg-gold px-6 py-3 text-sm font-bold text-gray-900 transition hover:bg-gold-light"
                >
                  Get Free Quote
                  <ArrowRight className="h-4 w-4" />
                </a>
                <a
                  href="#services"
                  className="inline-flex items-center justify-center gap-2 rounded-full border border-white/30 bg-white/10 px-6 py-3 text-sm font-semibold text-white transition hover:bg-white/20"
                >
                  Our Services
                </a>
              </div>
            </ContentPanel>
          </motion.div>
        </div>
      </ImageContentSection>

      <div className="border-y border-gray-200 bg-white">
        <div className="mx-auto grid max-w-7xl grid-cols-2 divide-x divide-gray-100 sm:grid-cols-4">
          {stats.map((stat, i) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.08 }}
              className="px-4 py-5 text-center sm:py-6"
            >
              <p className="text-xl font-extrabold text-forest sm:text-2xl">
                {stat.value}
              </p>
              <p className="mt-0.5 text-[0.65rem] font-medium uppercase tracking-wider text-gray-500 sm:text-xs">
                {stat.label}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </>
  )
}
