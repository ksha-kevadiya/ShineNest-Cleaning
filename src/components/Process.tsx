import { processSteps } from '../data/content'
import image16 from '../assets/images-self/image16.jpg'
import SectionHeader from './SectionHeader'
import ImageContentSection from './ui/ImageContentSection'
import AnimatedSection from './ui/AnimatedSection'

export default function Process() {
  return (
    <ImageContentSection
      id="process"
      image={image16}
      overlay="text-shadow"
      className="py-12 sm:py-16"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <AnimatedSection>
          <SectionHeader
            label="Simple Process"
            labelClassName="text-black"
            title="How It Works"
            description="Getting a spotless space is easy. From quote to clean, we handle everything so you can relax."
            descriptionClassName="font-bold !text-black"
          />
        </AnimatedSection>

        <div className="mt-8 grid gap-4 sm:mt-10 sm:grid-cols-2 lg:grid-cols-4 lg:gap-5">
          {processSteps.map((step) => (
            <div
              key={step.step}
              className="rounded-2xl border border-white/30 bg-white/90 p-5 shadow-lg backdrop-blur-sm sm:p-6"
            >
              <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-forest text-sm font-extrabold text-white">
                {step.step}
              </span>
              <h3 className="mt-4 font-bold text-gray-900">{step.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-gray-600">
                {step.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </ImageContentSection>
  )
}
