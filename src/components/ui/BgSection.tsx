import type { ReactNode } from 'react'

interface BgSectionProps {
  children: ReactNode
  image: string
  id?: string
  className?: string
  overlay?: 'light' | 'medium' | 'dark'
}

export default function BgSection({
  children,
  image,
  id,
  className = '',
  overlay = 'light',
}: BgSectionProps) {
  const overlays = {
    light: 'bg-white/92 backdrop-blur-sm',
    medium: 'bg-white/85 backdrop-blur-md',
    dark: 'bg-gray-900/75 backdrop-blur-sm',
  }

  return (
    <section id={id} className={`relative overflow-hidden ${className}`}>
      <div
        className="absolute inset-0 scale-105 bg-cover bg-center bg-fixed"
        style={{ backgroundImage: `url(${image})` }}
      />
      <div className={`absolute inset-0 ${overlays[overlay]}`} />
      <div className="blob blob-1 pointer-events-none absolute -left-32 top-20 h-64 w-64 rounded-full bg-lime/10 blur-3xl" />
      <div className="blob blob-2 pointer-events-none absolute -right-32 bottom-20 h-72 w-72 rounded-full bg-gold/10 blur-3xl" />
      <div className="relative">{children}</div>
    </section>
  )
}
