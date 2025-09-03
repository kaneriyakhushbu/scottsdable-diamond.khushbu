'use client'
import { useScrollAnimation, useParallax, useMagneticHover } from '@/lib/useScrollAnimation'
import { ReactNode } from 'react'

interface AnimatedSectionProps {
  children: ReactNode
  className?: string
  animation?: 'fade-up' | 'fade-down' | 'fade-left' | 'fade-right' | 'scale-in' | 'slide-up'
  delay?: number
}

export function AnimatedSection({ 
  children, 
  className = '', 
  animation = 'fade-up',
  delay = 0 
}: AnimatedSectionProps) {
  const [ref, isVisible] = useScrollAnimation()
  
  const animationClass = isVisible ? `animate-${animation}` : 'opacity-0'
  const delayClass = delay > 0 ? `animation-delay-${delay}` : ''
  
  return (
    <div 
      ref={ref} 
      className={`${animationClass} ${delayClass} ${className}`}
    >
      {children}
    </div>
  )
}

interface ParallaxElementProps {
  children: ReactNode
  speed?: number
  className?: string
}

export function ParallaxElement({ children, speed = 0.5, className = '' }: ParallaxElementProps) {
  const offset = useParallax()
  
  return (
    <div 
      className={className}
      style={{
        transform: `translateY(${offset * speed}px)`
      }}
    >
      {children}
    </div>
  )
}

interface MagneticButtonProps {
  children: ReactNode
  className?: string
  onClick?: () => void
}

export function MagneticButton({ children, className = '', onClick }: MagneticButtonProps) {
  const ref = useMagneticHover()
  
  return (
    <button 
      ref={ref}
      className={`magnetic-hover ${className}`}
      onClick={onClick}
    >
      {children}
    </button>
  )
}

interface FloatingCardProps {
  children: ReactNode
  className?: string
  intensity?: 'low' | 'medium' | 'high'
}

export function FloatingCard({ children, className = '', intensity = 'medium' }: FloatingCardProps) {
  const intensityClass = {
    low: 'animate-float',
    medium: 'animate-bounce-gentle',
    high: 'hover-lift'
  }[intensity]
  
  return (
    <div className={`${intensityClass} ${className}`}>
      {children}
    </div>
  )
}

interface GlowingTextProps {
  children: ReactNode
  className?: string
  glow?: boolean
}

export function GlowingText({ children, className = '', glow = true }: GlowingTextProps) {
  return (
    <span className={`${glow ? 'text-shadow-glow' : ''} ${className}`}>
      {children}
    </span>
  )
}

interface StaggeredListProps {
  children: ReactNode[]
  className?: string
}

export function StaggeredList({ children, className = '' }: StaggeredListProps) {
  const [ref, isVisible] = useScrollAnimation()
  
  return (
    <div 
      ref={ref}
      className={`${isVisible ? 'stagger-animation' : ''} ${className}`}
    >
      {children}
    </div>
  )
}

interface ShimmerButtonProps {
  children: ReactNode
  className?: string
  onClick?: () => void
}

export function ShimmerButton({ children, className = '', onClick }: ShimmerButtonProps) {
  return (
    <button 
      className={`relative overflow-hidden hover-shine ${className}`}
      onClick={onClick}
    >
      {children}
    </button>
  )
}

interface PulsingElementProps {
  children: ReactNode
  className?: string
  pulse?: boolean
}

export function PulsingElement({ children, className = '', pulse = true }: PulsingElementProps) {
  return (
    <div className={`${pulse ? 'animate-pulse-glow' : ''} ${className}`}>
      {children}
    </div>
  )
}

interface RotatingElementProps {
  children: ReactNode
  className?: string
  speed?: 'slow' | 'medium' | 'fast'
}

export function RotatingElement({ children, className = '', speed = 'slow' }: RotatingElementProps) {
  const speedClass = {
    slow: 'animate-rotate-slow',
    medium: 'animate-spin',
    fast: 'animate-spin duration-500'
  }[speed]
  
  return (
    <div className={`${speedClass} ${className}`}>
      {children}
    </div>
  )
}