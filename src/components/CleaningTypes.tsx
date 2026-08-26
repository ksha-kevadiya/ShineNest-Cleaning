import { cleaningTypes } from '../data/services'
import SectionHeader from './SectionHeader'
import AnimatedSection, {
  StaggerContainer,
  StaggerItem,
} from './ui/AnimatedSection'

const cardStyles = [
  {
    card: 'border-sky-200 bg-gradient-to-br from-sky-50 via-white to-white hover:border-sky-300',
    icon: 'bg-gradient-to-br from-sky-100 to-blue-200 text-sky-700 ring-1 ring-sky-200',
  },
  {
    card: 'border-amber-200 bg-gradient-to-br from-amber-50 via-white to-white hover:border-amber-300',
    icon: 'bg-gradient-to-br from-amber-100 to-orange-200 text-amber-700 ring-1 ring-amber-200',
  },
  {
    card: 'border-rose-200 bg-gradient-to-br from-rose-50 via-white to-white hover:border-rose-300',
    icon: 'bg-gradient-to-br from-rose-100 to-pink-200 text-rose-700 ring-1 ring-rose-200',
  },
  {
    card: 'border-cyan-200 bg-gradient-to-br from-cyan-50 via-white to-white hover:border-cyan-300',
    icon: 'bg-gradient-to-br from-cyan-100 to-teal-200 text-cyan-700 ring-1 ring-cyan-200',
  },
  {
    card: 'border-emerald-200 bg-gradient-to-br from-emerald-50 via-white to-white hover:border-emerald-300',
    icon: 'bg-gradient-to-br from-emerald-100 to-lime-200 text-emerald-700 ring-1 ring-emerald-200',
  },
]

export default function CleaningTypes() {
  return (
    <section id="types" className="section-padding bg-white">
      <div className="mx-auto max-w-7xl">
        <AnimatedSection>
          <SectionHeader
            label="Specialised Solutions"
            title="Types of Cleaning"
            description="Whatever your space needs, we offer a full range of cleaning services tailored to your requirements."
          />
        </AnimatedSection>

        <StaggerContainer className="mt-12 grid gap-4 sm:mt-16 sm:grid-cols-2 sm:gap-5 lg:grid-cols-3 lg:gap-6">
          {cleaningTypes.map((type, index) => {
            const Icon = type.icon
            const styles = cardStyles[index % cardStyles.length]
            return (
              <StaggerItem key={type.title}>
                <div className={`group flex h-full gap-4 rounded-2xl border p-5 transition-all duration-300 hover:-translate-y-1 hover:shadow-lg sm:gap-5 sm:p-6 ${styles.card}`}>
                  <div className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl shadow-md transition group-hover:rotate-6 group-hover:scale-110 group-hover:shadow-lg ${styles.icon}`}>
                    <Icon className="h-6 w-6" />
                  </div>
                  <div className="min-w-0">
                    <h3 className="font-bold text-gray-900">{type.title}</h3>
                    <p className="mt-1.5 text-sm leading-relaxed text-gray-600">
                      {type.description}
                    </p>
                  </div>
                </div>
              </StaggerItem>
            )
          })}
        </StaggerContainer>
      </div>
    </section>
  )
}
