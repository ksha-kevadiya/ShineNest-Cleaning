import { motion } from 'framer-motion'
import type { ReactNode } from 'react'

interface SectionHeaderProps {
  label: string
  title: string
  description?: string
  labelClassName?: string
  titleClassName?: string
  descriptionClassName?: string
  light?: boolean
  align?: 'center' | 'left'
}

export default function SectionHeader({
  label,
  title,
  description,
  labelClassName = '',
  titleClassName = '',
  descriptionClassName = '',
  light = false,
  align = 'center',
}: SectionHeaderProps) {
  const Wrapper = ({ children }: { children: ReactNode }) => (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5 }}
      className={`max-w-2xl ${align === 'center' ? 'mx-auto text-center' : 'text-left'}`}
    >
      {children}
    </motion.div>
  )

  return (
    <Wrapper>
      <span
        className={`inline-block rounded-full border border-lime/20 bg-lime/10 px-4 py-1.5 text-xs font-bold uppercase tracking-widest text-forest ${labelClassName}`}
      >
        {label}
      </span>
      <h2
        className={`mt-4 text-3xl font-extrabold tracking-tight sm:text-4xl lg:text-[2.75rem] ${
          light ? 'text-white' : 'text-gray-900'
        } ${titleClassName}`}
      >
        {title}
      </h2>
      {description && (
        <p
          className={`mt-4 text-base leading-relaxed sm:text-lg ${
            light ? 'text-white/75' : 'text-gray-600'
          } ${descriptionClassName}`}
        >
          {description}
        </p>
      )}
    </Wrapper>
  )
}
