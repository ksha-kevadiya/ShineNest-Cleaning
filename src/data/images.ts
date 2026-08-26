import image15 from '../assets/images-self/image15.jpg'

export const images = {
  hero: {
    main: '/images/hero-bg.png',
    secondary: '/images/supplies.jpg',
    supplies: '/images/clean-dishes.png',
  },
  banners: {
    hero: '/images/hero-bg.png',
    services: '/images/services-bg.png',
    team: '/images/team-bg.png',
    cta: '/images/team-clean.jpg',
  },
  services: {
    commercial: '/images/office-cleaning.png',
    domestic: '/images/domestic.jpg',
    endOfLease: '/images/end-of-lease.jpg',
  },
  backgrounds: {
    services: '/images/services-bg.png',
    process: '/images/team-bg.png',
    testimonials: '/images/kitchen-clean.jpg',
    contact: '/images/bathroom-clean.jpg',
  },
  gallery: [
    { src: '/images/clean-dishes.png', label: 'Office Cleaning Team' },
    { src: '/images/clean-floor.png', label: 'Desk & Surface Cleaning' },
    { src: '/images/clean-furniture.png', label: 'Full Team Service' },
    { src: '/images/clean-kitchen.png', label: 'Professional Cleaning' },
    { src: '/images/clean-mirror-blue.png', label: 'Commercial Spaces' },
    { src: image15, label: 'Professional Team' },
  ],
  whyUs: '/images/commercial-team.png',
} as const
