'use client'
import { useState, useEffect } from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useCart } from '@/lib/CartContext'

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false)
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)
  const pathname = usePathname()
  const { cartCount } = useCart()
  
  const getActiveItem = () => {
    switch(pathname) {
      case '/': return 'Home'
      case '/boutique': return 'Boutique'
      case '/blog': return 'Blog'
      case '/contact': return 'Contact'
      default: return 'Home'
    }
  }

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20)
    }
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const navItems = [
    { name: 'Home', href: '/' },
    { name: 'Boutique', href: '/boutique' },
    { name: 'Blog', href: '/blog' },
    { name: 'Contact', href: '/contact' }
  ]

  return (
    <>
      <nav className={`fixed w-full z-50 transition-all duration-500 ease-out ${
        isScrolled 
          ? 'bg-slate-900/95 backdrop-blur-xl shadow-2xl border-b border-slate-700/50' 
          : 'bg-gradient-to-b from-black/80 via-slate-900/60 to-transparent backdrop-blur-sm'
      }`}>
        
        <div className="container-responsive">
          <div className="flex justify-between items-center nav-responsive">
            {/* Logo */}
            <Link href="/" className="flex items-center group cursor-pointer">
              <div className="relative">
                <div className={`w-12 h-12 rounded-2xl flex items-center justify-center transition-all duration-300 group-hover:scale-110 ${
                  isScrolled 
                    ? 'bg-gradient-to-br from-slate-600 to-slate-700 shadow-lg shadow-slate-600/25' 
                    : 'bg-gradient-to-br from-slate-700 to-slate-800 shadow-xl shadow-slate-700/30'
                }`}>
                  <span className="text-2xl filter drop-shadow-sm">💎</span>
                </div>
                <div className="absolute inset-0 rounded-2xl bg-gradient-to-br from-slate-600 to-slate-700 opacity-0 group-hover:opacity-30 transition-opacity duration-300 blur-xl"></div>
              </div>
              <div className="ml-4">
                <h1 className={`text-2xl font-black tracking-tight transition-all duration-300 ${
                  isScrolled 
                    ? 'text-white' 
                    : 'text-white drop-shadow-lg'
                }`}>
                  Scottsdale Diamond
                </h1>
                <div className={`text-xs font-medium tracking-widest transition-all duration-300 ${
                  isScrolled 
                    ? 'text-slate-400' 
                    : 'text-slate-300'
                }`}>
                  PREMIUM DIAMONDS
                </div>
              </div>
            </Link>
            
            {/* Desktop Menu */}
            <div className="desktop-only">
              <div className={`flex items-center space-x-1 p-2 rounded-2xl transition-all duration-300 ${
                isScrolled 
                  ? 'bg-slate-800/80 backdrop-blur-sm border border-slate-600/50' 
                  : 'bg-white/10 backdrop-blur-md border border-white/20'
              }`}>
                {navItems.map((item) => (
                  <Link 
                    key={item.name} 
                    href={item.href}
                    className={`relative px-3 py-2 xl:px-4 xl:py-2.5 text-sm xl:text-base font-semibold rounded-xl transition-all duration-300 touch-target ${
                      getActiveItem() === item.name
                        ? isScrolled
                          ? 'text-white bg-gradient-to-r from-slate-600 to-slate-700 shadow-lg shadow-slate-600/25'
                          : 'text-slate-900 bg-white/90 backdrop-blur-sm shadow-lg'
                        : isScrolled
                          ? 'text-slate-300 hover:text-white hover:bg-slate-700'
                          : 'text-white/90 hover:text-white hover:bg-white/20'
                    }`}
                  >
                    {item.name}
                  </Link>
                ))}
              </div>
            </div>

            {/* Right Actions - Enhanced Search and Cart */}
            <div className="desktop-only">
              <div className={`flex items-center space-x-3 p-2 rounded-2xl transition-all duration-300 ${
                isScrolled 
                  ? 'bg-slate-800/90 backdrop-blur-xl border border-slate-600/50 shadow-lg' 
                  : 'bg-white/15 backdrop-blur-xl border border-white/30 shadow-xl'
              }`}>
                {/* Modern Search Button */}
                <div className="relative group">
                  <button className={`relative flex items-center gap-2 px-4 py-2.5 rounded-full transition-all duration-300 group touch-target overflow-hidden border-2 ${
                    isScrolled 
                      ? 'text-slate-300 hover:text-white border-slate-600 hover:border-blue-500 hover:bg-blue-500/10' 
                      : 'text-white/80 hover:text-white border-white/30 hover:border-blue-400 hover:bg-blue-400/10'
                  }`}>
                    <svg className="w-4 h-4 group-hover:scale-110 transition-transform duration-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                    </svg>
                    <span className="text-sm font-medium">Search</span>
                  </button>
                </div>
                
                {/* Modern Cart Button */}
                <Link href="/cart" className="relative group">
                  <div className={`relative flex items-center gap-3 px-5 py-2.5 rounded-full font-semibold transition-all duration-300 hover:scale-105 touch-target border-2 ${
                    isScrolled 
                      ? 'text-slate-300 hover:text-white border-slate-600 hover:border-amber-500 bg-slate-800/50 hover:bg-amber-500/10' 
                      : 'text-white/90 hover:text-white border-white/30 hover:border-amber-400 bg-white/10 hover:bg-amber-400/10'
                  }`}>
                    <div className="relative">
                      <svg className="w-5 h-5 group-hover:scale-110 transition-transform duration-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 3h2l.4 2M7 13h10l4-8H5.4m0 0L7 13m0 0l-2.5 5M7 13l2.5 5m6-5v6a2 2 0 01-2 2H9a2 2 0 01-2-2v-6m6 0V9a2 2 0 00-2-2H9a2 2 0 00-2 2v4.01" />
                      </svg>
                      {cartCount > 0 && (
                        <div className="absolute -top-2 -right-2 w-5 h-5 bg-red-500 text-white text-xs rounded-full flex items-center justify-center font-bold animate-bounce">
                          {cartCount > 9 ? '9+' : cartCount}
                        </div>
                      )}
                    </div>
                    <span className="text-sm font-bold">Cart</span>
                  </div>
                </Link>
              </div>
            </div>

            {/* Mobile Menu Button */}
            <div className="mobile-tablet flex items-center space-x-2">
              {/* Enhanced Mobile Search and Cart */}
              <div className={`flex items-center space-x-1 p-1.5 rounded-xl transition-all duration-300 ${
                isScrolled 
                  ? 'bg-slate-800/80 backdrop-blur-sm border border-slate-600/40 shadow-lg' 
                  : 'bg-white/15 backdrop-blur-md border border-white/30 shadow-xl'
              }`}>
                {/* Mobile Search */}
                <button className={`relative p-2.5 rounded-full border transition-all duration-300 group ${
                  isScrolled 
                    ? 'text-slate-300 hover:text-white border-slate-600 hover:border-blue-500 hover:bg-blue-500/10' 
                    : 'text-white/90 hover:text-white border-white/30 hover:border-blue-400 hover:bg-blue-400/10'
                }`}>
                  <svg className="w-4 h-4 group-hover:scale-110 transition-transform duration-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                  </svg>
                </button>
                
                {/* Mobile Cart */}
                <Link href="/cart" className="relative group">
                  <div className={`relative p-2.5 rounded-full border transition-all duration-300 ${
                    isScrolled 
                      ? 'text-slate-300 hover:text-white border-slate-600 hover:border-amber-500 hover:bg-amber-500/10' 
                      : 'text-white/90 hover:text-white border-white/30 hover:border-amber-400 hover:bg-amber-400/10'
                  }`}>
                    <svg className="w-4 h-4 group-hover:scale-110 transition-transform duration-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 3h2l.4 2M7 13h10l4-8H5.4m0 0L7 13m0 0l-2.5 5M7 13l2.5 5m6-5v6a2 2 0 01-2 2H9a2 2 0 01-2-2v-6m6 0V9a2 2 0 00-2-2H9a2 2 0 00-2 2v4.01" />
                    </svg>
                    {cartCount > 0 && (
                      <div className="absolute -top-1 -right-1 w-4 h-4 bg-red-500 text-white text-xs rounded-full flex items-center justify-center font-bold animate-bounce">
                        {cartCount > 9 ? '9+' : cartCount}
                      </div>
                    )}
                  </div>
                </Link>
              </div>
              
              {/* Hamburger Menu */}
              <button 
                onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                className={`p-2 xs:p-3 rounded-xl transition-all duration-300 touch-target ${
                  isScrolled 
                    ? 'text-slate-300 hover:bg-slate-700 border border-slate-600/50' 
                    : 'text-white hover:bg-white/20 border border-white/20'
                }`}
                aria-label="Toggle mobile menu"
              >
                <svg className="h-6 w-6 xs:h-7 xs:w-7" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} 
                    d={isMobileMenuOpen ? "M6 18L18 6M6 6l12 12" : "M4 6h16M4 12h16M4 18h16"} 
                  />
                </svg>
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Menu */}
        <div className={`mobile-tablet transition-all duration-500 ease-out overflow-hidden mobile-menu-landscape ${
          isMobileMenuOpen ? 'max-h-screen opacity-100' : 'max-h-0 opacity-0'
        }`}>
          <div className="bg-slate-900/95 backdrop-blur-xl border-t border-slate-700/50 shadow-2xl">
            <div className="container-responsive py-4 xs:py-6 space-y-2">
              {navItems.map((item) => (
                <Link 
                  key={item.name} 
                  href={item.href}
                  onClick={() => setIsMobileMenuOpen(false)}
                  className={`mobile-menu-item block rounded-xl font-semibold transition-all duration-300 text-base xs:text-lg ${
                    getActiveItem() === item.name
                      ? 'text-white bg-gradient-to-r from-slate-600 to-slate-700 shadow-lg'
                      : 'text-slate-300 hover:text-white hover:bg-slate-700'
                  }`}
                >
                  {item.name}
                </Link>
              ))}
              
              <div className="pt-4 border-t border-slate-700/50 space-y-3">
                <div className="grid grid-cols-2 gap-3">
                  {/* Enhanced Mobile Search */}
                  <button className="relative touch-target p-4 text-slate-400 hover:text-white rounded-2xl border border-slate-600/50 transition-all duration-300 flex flex-col items-center space-y-2 group hover:border-blue-500/50 hover:bg-blue-500/5">
                    <svg className="w-6 h-6 group-hover:scale-110 transition-transform duration-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                    </svg>
                    <span className="text-sm font-medium">Search</span>
                  </button>
                  
                  {/* Enhanced Mobile Cart */}
                  <Link href="/cart" className="relative touch-target p-4 text-slate-400 hover:text-white rounded-2xl border border-slate-600/50 transition-all duration-300 flex flex-col items-center space-y-2 group hover:border-amber-500/50 hover:bg-amber-500/5">
                    <div className="relative">
                      <svg className="w-6 h-6 group-hover:scale-110 transition-transform duration-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 3h2l.4 2M7 13h10l4-8H5.4m0 0L7 13m0 0l-2.5 5M7 13l2.5 5m6-5v6a2 2 0 01-2 2H9a2 2 0 01-2-2v-6m6 0V9a2 2 0 00-2-2H9a2 2 0 00-2 2v4.01" />
                      </svg>
                      {cartCount > 0 && (
                        <div className="absolute -top-2 -right-2 w-5 h-5 bg-red-500 text-white text-xs rounded-full flex items-center justify-center font-bold animate-bounce">
                          {cartCount > 9 ? '9+' : cartCount}
                        </div>
                      )}
                    </div>
                    <span className="text-sm font-medium">Cart</span>
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </nav>
      
      <div className="nav-responsive"></div>
    </>
  )
}