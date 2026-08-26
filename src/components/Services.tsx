import { ArrowRight, CheckCircle2 } from 'lucide-react'
import { mainServices } from '../data/services'
import { images } from '../data/images'
import SectionHeader from './SectionHeader'
import ImageContentSection, {
  ContentPanel,
} from './ui/ImageContentSection'
import AnimatedSection from './ui/AnimatedSection'

export default function Services() {
  return (
    <>
      <ImageContentSection
        image={images.banners.services}
        overlay="none"
        minHeight="min-h-[260px] sm:min-h-[300px]"
      >
        <div className="mx-auto flex max-w-7xl justify-end px-4 py-10 sm:px-6 sm:py-12 lg:px-8">
          <AnimatedSection className="max-w-md lg:max-w-lg">
            <ContentPanel>
              <span className="inline-block rounded-full bg-lime/10 px-4 py-1.5 text-xs font-bold uppercase tracking-widest text-forest">
                What We Offer
              </span>
              <h2 className="mt-3 text-2xl font-extrabold text-gray-900 sm:text-3xl">
                Professional Cleaning for Every Space
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-gray-600 sm:text-base">
                Offices, homes, and rental properties — our trained team
                delivers spotless results with eco-friendly products.
              </p>
            </ContentPanel>
          </AnimatedSection>
        </div>
      </ImageContentSection>

      <section id="services" className="section-padding bg-white">
        <div className="mx-auto max-w-7xl">
          <AnimatedSection>
            <SectionHeader
              label="Our Services"
              title="Choose Your Cleaning Service"
              description="Commercial, domestic, and end of lease cleaning — we have the right solution for every need."
            />
          </AnimatedSection>

          <div className="mt-10 grid gap-6 sm:mt-12 sm:grid-cols-2 xl:grid-cols-3">
            {mainServices.map((service) => {
              const Icon = service.icon
              return (
                <article
                  key={service.id}
                  className="group flex flex-col overflow-hidden rounded-3xl border border-gray-100 bg-white shadow-lg transition hover:-translate-y-1 hover:shadow-xl"
                >
                  <div className="relative h-44 overflow-hidden sm:h-48">
                    <img
                      src={service.image}
                      alt={service.title}
                      className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />
                    <div className="absolute bottom-3 left-3 flex items-center gap-2">
                      <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-white/95">
                        <Icon className="h-4 w-4 text-forest" />
                      </div>
                      <h3 className="text-base font-bold text-white sm:text-lg">
                        {service.title}
                      </h3>
                    </div>
                  </div>

                  <div className="flex flex-1 flex-col p-5 sm:p-6">
                    <p className="text-sm leading-relaxed text-gray-600">
                      {service.description}
                    </p>

                    <ul className="mt-4 flex flex-1 flex-col gap-2">
                      {service.features.map((feature) => (
                        <li
                          key={feature}
                          className="flex items-start gap-2 text-xs text-gray-700 sm:text-sm"
                        >
                          <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-lime" />
                          {feature}
                        </li>
                      ))}
                    </ul>

                    <a
                      href="#contact"
                      className="mt-5 inline-flex items-center justify-center gap-2 rounded-full bg-forest px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-forest-dark"
                    >
                      Request a Quote
                      <ArrowRight className="h-4 w-4" />
                    </a>
                  </div>
                </article>
              )
            })}
          </div>
        </div>
      </section>
    </>
  )
}
