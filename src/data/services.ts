import {
  Building2,
  Home,
  KeyRound,
  Sparkles,
  SprayCan,
  Wind,
  Droplets,
  ShieldCheck,
  type LucideIcon,
} from 'lucide-react'
import { images } from './images'

export interface Service {
  id: string
  title: string
  description: string
  features: string[]
  icon: LucideIcon
  image: string
}

export interface CleaningType {
  title: string
  description: string
  icon: LucideIcon
}

export interface Feature {
  title: string
  description: string
  icon: LucideIcon
}

export const mainServices: Service[] = [
  {
    id: 'commercial',
    title: 'Commercial Cleaning',
    description:
      'Keep your workplace spotless and professional. We tailor cleaning schedules to offices, retail spaces, and commercial properties of every size.',
    features: [
      'Office & workspace cleaning',
      'Retail & showroom maintenance',
      'Flexible daily or weekly schedules',
      'After-hours service available',
    ],
    icon: Building2,
    image: images.services.commercial,
  },
  {
    id: 'domestic',
    title: 'Domestic Cleaning',
    description:
      'Come home to a fresh, sparkling space. Our trusted team handles regular home cleaning so you can focus on what matters most.',
    features: [
      'Regular weekly or fortnightly cleans',
      'Kitchen & bathroom deep sanitisation',
      'Dusting, vacuuming & mopping',
      'Eco-friendly products used',
    ],
    icon: Home,
    image: images.services.domestic,
  },
  {
    id: 'end-of-lease',
    title: 'End of Lease Cleaning',
    description:
      'Move out with confidence. Our bond-back guarantee ensures your property meets inspection standards — every corner, every time.',
    features: [
      'Full property deep clean',
      'Oven & windows included',
      'Bond-back satisfaction guarantee',
      'Same-day availability on request',
    ],
    icon: KeyRound,
    image: images.services.endOfLease,
  },
]

export const cleaningTypes: CleaningType[] = [
  {
    title: 'Regular Cleaning',
    description:
      'Consistent upkeep to keep your space fresh, tidy, and welcoming week after week.',
    icon: Sparkles,
  },
  {
    title: 'Deep Cleaning',
    description:
      'Intensive top-to-bottom clean targeting built-up grime, hidden corners, and high-touch areas.',
    icon: SprayCan,
  },
  {
    title: 'Spring Cleaning',
    description:
      'Seasonal refresh for your entire home or office — declutter, sanitise, and rejuvenate.',
    icon: Wind,
  },
  {
    title: 'Window Cleaning',
    description:
      'Streak-free interior and exterior windows for maximum natural light and curb appeal.',
    icon: Sparkles,
  },
  {
    title: 'Sanitisation',
    description:
      'Hospital-grade disinfection for kitchens, bathrooms, and high-traffic commercial zones.',
    icon: ShieldCheck,
  },
]

export const features: Feature[] = [
  {
    title: 'Eco-Friendly Products',
    description:
      'Safe, non-toxic cleaning solutions that protect your family, pets, and the planet.',
    icon: Droplets,
  },
  {
    title: 'Fully Insured Team',
    description:
      'Professional, vetted cleaners with full insurance for your complete peace of mind.',
    icon: ShieldCheck,
  },
  {
    title: 'Flexible Scheduling',
    description:
      'Book at times that suit you — mornings, evenings, weekends, and one-off cleans.',
    icon: Sparkles,
  },
  {
    title: 'Satisfaction Guaranteed',
    description:
      'Not happy with the result? We will re-clean at no extra cost until you are satisfied.',
    icon: ShieldCheck,
  },
]

export const navLinks = [
  { label: 'Home', href: '#home' },
  { label: 'Services', href: '#services' },
  { label: 'Process', href: '#process' },
  { label: 'Gallery', href: '#gallery' },
  { label: 'Reviews', href: '#testimonials' },
  { label: 'FAQ', href: '#faq' },
  { label: 'Contact', href: '#contact' },
]
