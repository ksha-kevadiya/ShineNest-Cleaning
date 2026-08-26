import type { ReactNode } from 'react'

type OverlayVariant =
  | 'none'
  | 'light'
  | 'medium'
  | 'dark'
  | 'gradient-left'
  | 'gradient-right'
  | 'gradient-dark'
  | 'text-shadow'

interface ImageContentSectionProps {
  children: ReactNode
  image: string
  id?: string
  className?: string
  imageClassName?: string
  overlay?: OverlayVariant
  minHeight?: string
}

const overlays: Record<OverlayVariant, string> = {
  none: '',
  light: 'bg-white/90 backdrop-blur-[2px]',
  medium: 'bg-white/80 backdrop-blur-sm',
  dark: 'bg-gray-900/70 backdrop-blur-sm',
  'gradient-left':
    'bg-gradient-to-r from-white/95 via-white/85 to-white/30 backdrop-blur-[1px]',
  'gradient-right':
    'bg-gradient-to-l from-white/95 via-white/85 to-white/30 backdrop-blur-[1px]',
  'gradient-dark':
    'bg-gradient-to-r from-gray-900/90 via-gray-900/75 to-gray-900/35 backdrop-blur-[1px]',
  'text-shadow':
    'bg-gradient-to-t from-black/50 via-transparent to-black/20',
}

export function ContentPanel({
  children,
  className = '',
  dark = false,
}: {
  children: ReactNode
  className?: string
  dark?: boolean
}) {
  return (
    <div
      className={`rounded-2xl p-6 shadow-xl backdrop-blur-md sm:rounded-3xl sm:p-8 ${
        dark
          ? 'bg-black/55 text-white'
          : 'border border-white/40 bg-white/75 text-gray-900'
      } ${className}`}
    >
      {children}
    </div>
  )
}

export default function ImageContentSection({
  children,
  image,
  id,
  className = '',
  imageClassName = '',
  overlay = 'none',
  minHeight = 'min-h-0',
}: ImageContentSectionProps) {
  return (
    <section
      id={id}
      className={`relative overflow-hidden ${minHeight} ${className}`}
    >
      <img
        src={image}
        alt=""
        aria-hidden="true"
        className={`absolute inset-0 h-full w-full object-cover ${imageClassName}`}
      />
      {overlay !== 'none' && (
        <div className={`absolute inset-0 ${overlays[overlay]}`} />
      )}
      <div className="relative z-10">{children}</div>
    </section>
  )
}
