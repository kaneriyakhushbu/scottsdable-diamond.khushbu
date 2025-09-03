'use client'
import { ReactNode, ButtonHTMLAttributes } from 'react'

interface ResponsiveButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  children: ReactNode
  variant?: 'primary' | 'secondary' | 'outline' | 'ghost'
  size?: 'xs' | 'sm' | 'md' | 'lg' | 'xl'
  fullWidth?: boolean
  responsive?: boolean
  icon?: ReactNode
  iconPosition?: 'left' | 'right'
}

export default function ResponsiveButton({ 
  children, 
  className = '',
  variant = 'primary',
  size = 'md',
  fullWidth = false,
  responsive = true,
  icon,
  iconPosition = 'left',
  ...props
}: ResponsiveButtonProps) {
  const baseClasses = 'inline-flex items-center justify-center font-semibold rounded-xl transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-offset-2 disabled:opacity-50 disabled:cursor-not-allowed'

  const variantClasses = {
    primary: 'bg-gradient-to-r from-amber-500 to-yellow-500 text-white hover:from-amber-600 hover:to-yellow-600 focus:ring-amber-500 shadow-lg hover:shadow-xl hover:scale-105',
    secondary: 'bg-white text-gray-900 border-2 border-gray-200 hover:bg-gray-50 hover:border-gray-300 focus:ring-gray-500 shadow-md hover:shadow-lg',
    outline: 'bg-transparent text-amber-600 border-2 border-amber-500 hover:bg-amber-50 hover:border-amber-600 focus:ring-amber-500',
    ghost: 'bg-transparent text-gray-600 hover:bg-gray-100 hover:text-gray-900 focus:ring-gray-500'
  }

  const sizeClasses = responsive ? {
    xs: 'px-2 py-1 xs:px-3 xs:py-1.5 text-xs xs:text-sm',
    sm: 'px-3 py-1.5 xs:px-4 xs:py-2 text-xs xs:text-sm',
    md: 'px-4 py-2 xs:px-6 xs:py-3 sm:px-8 sm:py-4 text-sm xs:text-base',
    lg: 'px-6 py-3 xs:px-8 xs:py-4 sm:px-10 sm:py-5 text-base xs:text-lg',
    xl: 'px-8 py-4 xs:px-10 xs:py-5 sm:px-12 sm:py-6 text-lg xs:text-xl'
  } : {
    xs: 'px-3 py-1.5 text-xs',
    sm: 'px-4 py-2 text-sm',
    md: 'px-6 py-3 text-base',
    lg: 'px-8 py-4 text-lg',
    xl: 'px-10 py-5 text-xl'
  }

  const touchClasses = responsive ? 'touch-target min-h-[44px]' : ''
  const widthClasses = fullWidth ? 'w-full' : ''

  const iconClasses = responsive ? 'w-4 h-4 xs:w-5 xs:h-5' : 'w-5 h-5'
  const gapClasses = 'gap-2'

  return (
    <button 
      className={`${baseClasses} ${variantClasses[variant]} ${sizeClasses[size]} ${touchClasses} ${widthClasses} ${gapClasses} ${className}`}
      {...props}
    >
      {icon && iconPosition === 'left' && (
        <span className={iconClasses}>{icon}</span>
      )}
      <span>{children}</span>
      {icon && iconPosition === 'right' && (
        <span className={iconClasses}>{icon}</span>
      )}
    </button>
  )
}