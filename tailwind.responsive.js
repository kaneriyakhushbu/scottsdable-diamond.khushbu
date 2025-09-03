// Enhanced Tailwind CSS responsive configuration
module.exports = {
  theme: {
    screens: {
      'xs': '320px',    // Extra small devices
      'sm': '640px',    // Small devices (landscape phones)
      'md': '768px',    // Medium devices (tablets)
      'lg': '1024px',   // Large devices (desktops)
      'xl': '1280px',   // Extra large devices
      '2xl': '1536px',  // 2X Extra large devices
      '3xl': '1920px',  // Ultra wide screens
      
      // Custom breakpoints for specific use cases
      'mobile': {'max': '767px'},
      'tablet': {'min': '768px', 'max': '1023px'},
      'desktop': {'min': '1024px'},
      
      // Height-based breakpoints
      'h-sm': {'raw': '(min-height: 640px)'},
      'h-md': {'raw': '(min-height: 768px)'},
      'h-lg': {'raw': '(min-height: 1024px)'},
      
      // Orientation breakpoints
      'landscape': {'raw': '(orientation: landscape)'},
      'portrait': {'raw': '(orientation: portrait)'},
      
      // Touch device detection
      'touch': {'raw': '(hover: none) and (pointer: coarse)'},
      'no-touch': {'raw': '(hover: hover) and (pointer: fine)'},
      
      // High DPI screens
      'retina': {'raw': '(-webkit-min-device-pixel-ratio: 2), (min-resolution: 192dpi)'},
    },
    
    extend: {
      // Responsive spacing
      spacing: {
        'responsive-xs': 'clamp(0.5rem, 2vw, 1rem)',
        'responsive-sm': 'clamp(1rem, 3vw, 1.5rem)',
        'responsive-md': 'clamp(1.5rem, 4vw, 2rem)',
        'responsive-lg': 'clamp(2rem, 5vw, 3rem)',
        'responsive-xl': 'clamp(3rem, 6vw, 4rem)',
      },
      
      // Responsive font sizes
      fontSize: {
        'responsive-xs': ['clamp(0.75rem, 2vw, 0.875rem)', '1.2'],
        'responsive-sm': ['clamp(0.875rem, 2.5vw, 1rem)', '1.4'],
        'responsive-base': ['clamp(1rem, 3vw, 1.125rem)', '1.5'],
        'responsive-lg': ['clamp(1.125rem, 3.5vw, 1.25rem)', '1.6'],
        'responsive-xl': ['clamp(1.25rem, 4vw, 1.5rem)', '1.4'],
        'responsive-2xl': ['clamp(1.5rem, 5vw, 2rem)', '1.3'],
        'responsive-3xl': ['clamp(2rem, 6vw, 3rem)', '1.2'],
        'responsive-4xl': ['clamp(3rem, 8vw, 4rem)', '1.1'],
      },
      
      // Responsive container sizes
      maxWidth: {
        'responsive-sm': 'min(100%, 640px)',
        'responsive-md': 'min(100%, 768px)',
        'responsive-lg': 'min(100%, 1024px)',
        'responsive-xl': 'min(100%, 1280px)',
        'responsive-2xl': 'min(100%, 1536px)',
      },
      
      // Responsive grid columns
      gridTemplateColumns: {
        'responsive-auto': 'repeat(auto-fit, minmax(250px, 1fr))',
        'responsive-cards': 'repeat(auto-fit, minmax(300px, 1fr))',
        'responsive-products': 'repeat(auto-fill, minmax(280px, 1fr))',
      },
    }
  },
  
  // Responsive variants
  variants: {
    extend: {
      display: ['responsive', 'group-hover', 'focus-within'],
      visibility: ['responsive', 'group-hover'],
      opacity: ['responsive', 'group-hover', 'focus-within'],
      scale: ['responsive', 'group-hover', 'focus-within'],
      translate: ['responsive', 'group-hover', 'focus-within'],
      rotate: ['responsive', 'group-hover'],
      skew: ['responsive', 'group-hover'],
      transformOrigin: ['responsive'],
    }
  }
}