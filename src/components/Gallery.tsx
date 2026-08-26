import { images } from '../data/images'
import SectionHeader from './SectionHeader'
import AnimatedSection from './ui/AnimatedSection'

export default function Gallery() {
  return (
    <section id="gallery" className="bg-white py-12 sm:py-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <AnimatedSection>
          <SectionHeader
            label="Our Work"
            title="See the Shine Nest Difference"
            description="Real results from homes, offices, and rental properties we have cleaned across the area."
          />
        </AnimatedSection>

        <div className="mt-8 grid grid-cols-2 gap-3 sm:mt-10 sm:grid-cols-3 sm:gap-4">
          {images.gallery.map((item) => (
            <div
              key={item.src}
              className="group relative aspect-[4/3] overflow-hidden rounded-2xl shadow-md"
            >
              <img
                src={item.src}
                alt={item.label}
                className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                loading="lazy"
              />
              <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/70 to-transparent p-3 opacity-0 transition group-hover:opacity-100">
                <p className="text-xs font-semibold text-white sm:text-sm">
                  {item.label}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
