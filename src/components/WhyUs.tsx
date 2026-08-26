import { motion } from 'framer-motion'
import { ArrowRight } from 'lucide-react'
import image13 from '../assets/images-self/image13.jpg'
import { features } from '../data/services'
import { images } from '../data/images'
import SectionHeader from './SectionHeader'
import ImageContentSection, {
  ContentPanel,
} from './ui/ImageContentSection'
import AnimatedSection, {
  StaggerContainer,
  StaggerItem,
} from './ui/AnimatedSection'

export default function WhyUs() {
  return (
    <section id="why-us" className="section-padding overflow-hidden bg-white">
      <div className="mx-auto max-w-7xl">
        <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
          <AnimatedSection className="relative order-2 lg:order-1">
            <motion.div
              whileHover={{ scale: 1.02 }}
              transition={{ type: 'spring', stiffness: 200 }}
              className="relative overflow-hidden rounded-3xl shadow-2xl"
            >
              <img
                src={image13}
                alt="Professional cleaning team at work"
                className="aspect-[4/3] w-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-tr from-forest/20 to-transparent" />
            </motion.div>
            <motion.div
              animate={{ y: [0, -6, 0] }}
              transition={{ duration: 3, repeat: Infinity }}
              className="absolute -bottom-5 -right-3 rounded-2xl border border-gray-100 bg-white p-5 shadow-xl sm:-bottom-6 sm:-right-6 sm:p-6"
            >
              <p className="text-3xl font-extrabold text-forest sm:text-4xl">
                8+
              </p>
              <p className="text-sm font-medium text-gray-500">
                Years Experience
              </p>
            </motion.div>
          </AnimatedSection>

          <div className="order-1 lg:order-2">
            <AnimatedSection>
              <SectionHeader
                label="Why Choose Us"
                title="Cleaning You Can Trust & Rely On"
                description="At Shine Nest Cleaning, we treat every space like our own. Our experienced team uses eco-friendly products and proven techniques to deliver a spotless finish — every single time."
                align="left"
              />
            </AnimatedSection>

            <StaggerContainer className="mt-8 grid gap-4 sm:grid-cols-2 sm:gap-5">
              {features.map((feature) => {
                const Icon = feature.icon
                return (
                  <StaggerItem key={feature.title}>
                    <div className="group h-full rounded-2xl border border-gray-100 bg-gradient-to-br from-gray-50 to-white p-5 transition hover:-translate-y-1 hover:border-lime/30 hover:shadow-md">
                      <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-white shadow-sm transition group-hover:scale-110 group-hover:shadow-md">
                        <Icon className="h-5 w-5 text-forest" />
                      </div>
                      <h3 className="mt-3 font-bold text-gray-900">
                        {feature.title}
                      </h3>
                      <p className="mt-1.5 text-sm leading-relaxed text-gray-600">
                        {feature.description}
                      </p>
                    </div>
                  </StaggerItem>
                )
              })}
            </StaggerContainer>
          </div>
        </div>
      </div>
    </section>
  )
}

export function CtaBanner() {
  return (
    <ImageContentSection
      image={images.banners.cta}
      overlay="none"
      minHeight="min-h-[280px] sm:min-h-[320px]"
    >
      <div className="mx-auto flex max-w-7xl items-center px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="max-w-lg"
        >
          <ContentPanel dark>
            <span className="inline-block rounded-full bg-gold/20 px-4 py-1.5 text-xs font-bold uppercase tracking-widest text-gold-light">
              Get Started Today
            </span>
            <h2 className="mt-3 text-2xl font-extrabold text-white sm:text-3xl">
              Ready for a Spotless Space?
            </h2>
            <p className="mt-3 text-sm text-white/85 sm:text-base">
              Our professional team is ready to transform your home or office.
              Free quote — we respond within 24 hours.
            </p>
            <a
              href="#contact"
              className="btn-shimmer mt-6 inline-flex items-center gap-2 rounded-full bg-gold px-7 py-3 text-sm font-bold text-gray-900 transition hover:bg-gold-light"
            >
              Get Your Free Quote
              <ArrowRight className="h-4 w-4" />
            </a>
          </ContentPanel>
        </motion.div>
      </div>
    </ImageContentSection>
  )
}
