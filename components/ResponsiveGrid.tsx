'use client'
import { ReactNode } from 'react'

interface ResponsiveGridProps {
  children: ReactNode
  className?: string
  cols?: {
    xs?: number
    sm?: number
    md?: number
    lg?: number
    xl?: number
    '2xl'?: number
  }
  gap?: 'xs' | 'sm' | 'md' | 'lg' | 'xl'
  autoFit?: boolean
  minItemWidth?: string
}

export default function ResponsiveGrid({ 
  children, 
  className = '',
  cols = { xs: 1, sm: 2, lg: 3, xl: 4 },
  gap = 'md',
  autoFit = false,
  minItemWidth = '280px'
}: ResponsiveGridProps) {
  const gapClasses = {
    xs: 'gap-2 xs:gap-3',
    sm: 'gap-3 xs:gap-4 sm:gap-5',
    md: 'gap-3 xs:gap-4 sm:gap-6 lg:gap-8',
    lg: 'gap-4 xs:gap-6 sm:gap-8 lg:gap-10',
    xl: 'gap-6 xs:gap-8 sm:gap-10 lg:gap-12'
  }

  if (autoFit) {
    return (
      <div 
        className={`grid ${gapClasses[gap]} ${className}`}
        style={{ gridTemplateColumns: `repeat(auto-fit, minmax(${minItemWidth}, 1fr))` }}
      >
        {children}
      </div>
    )
  }

  const colClasses = [
    cols.xs ? `grid-cols-${cols.xs}` : 'grid-cols-1',
    cols.sm ? `xs:grid-cols-${cols.sm}` : '',
    cols.md ? `sm:grid-cols-${cols.md}` : '',
    cols.lg ? `md:grid-cols-${cols.lg}` : '',
    cols.xl ? `lg:grid-cols-${cols.xl}` : '',
    cols['2xl'] ? `xl:grid-cols-${cols['2xl']}` : ''
  ].filter(Boolean).join(' ')

  return (
    <div className={`grid ${colClasses} ${gapClasses[gap]} ${className}`}>
      {children}
    </div>
  )
}