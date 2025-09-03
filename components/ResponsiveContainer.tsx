'use client'
import { ReactNode } from 'react'

interface ResponsiveContainerProps {
  children: ReactNode
  className?: string
  size?: 'narrow' | 'default' | 'wide' | 'full'
  padding?: 'none' | 'sm' | 'md' | 'lg' | 'xl'
}

export default function ResponsiveContainer({ 
  children, 
  className = '', 
  size = 'default',
  padding = 'md'
}: ResponsiveContainerProps) {
  const sizeClasses = {
    narrow: 'max-w-4xl',
    default: 'max-w-7xl',
    wide: 'max-w-screen-2xl',
    full: 'max-w-none'
  }

  const paddingClasses = {
    none: '',
    sm: 'px-3 xs:px-4 sm:px-6',
    md: 'px-4 xs:px-6 sm:px-8 lg:px-12',
    lg: 'px-4 xs:px-6 sm:px-8 lg:px-12 xl:px-16',
    xl: 'px-4 xs:px-6 sm:px-8 lg:px-12 xl:px-20'
  }

  return (
    <div className={`w-full ${sizeClasses[size]} mx-auto ${paddingClasses[padding]} ${className}`}>
      {children}
    </div>
  )
}