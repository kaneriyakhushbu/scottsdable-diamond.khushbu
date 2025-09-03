'use client'
import { ParallaxElement } from '../AnimatedComponents'
import { useState, useEffect } from 'react'

interface HomePageProps {
  onNavigate: (page: string) => void
}

export default function HomePage({ onNavigate }: HomePageProps) {
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 })

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      setMousePosition({ x: e.clientX, y: e.clientY })
    }
    window.addEventListener('mousemove', handleMouseMove)
    return () => window.removeEventListener('mousemove', handleMouseMove)
  }, [])

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      <ParallaxElement speed={0.3} className="absolute inset-0 z-0">
        <div 
          className="w-full h-full bg-cover bg-center bg-no-repeat scale-110"
          style={{
            backgroundImage: `url('https://images.unsplash.com/photo-1602173574767-37ac01994b2a?w=1920&h=1080&fit=crop&q=80')`,
          }}
        ></div>
        <div className="absolute inset-0 bg-gradient-to-br from-black/80 via-amber-900/40 to-black/85"></div>
        <div className="absolute inset-0 bg-black/20"></div>
      </ParallaxElement>
      
      <div 
        className="fixed w-4 h-4 bg-amber-400/30 rounded-full pointer-events-none z-50 mix-blend-difference transition-transform duration-100 ease-out"
        style={{
          left: mousePosition.x - 8,
          top: mousePosition.y - 8,
          transform: 'scale(1)'
        }}
      ></div>
      
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {[...Array(20)].map((_, i) => (
          <div
            key={i}
            className={`absolute rounded-full ${
              i % 3 === 0 ? 'w-2 h-2 bg-amber-400/20 animate-float' :
              i % 3 === 1 ? 'w-1 h-1 bg-white/40 animate-bounce-gentle' :
              'w-3 h-3 bg-yellow-300/10 animate-pulse'
            }`}
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              animationDelay: `${Math.random() * 4}s`,
              animationDuration: `${2 + Math.random() * 3}s`
            }}
          ></div>
        ))}
      </div>

      <div className="relative z-10 text-center text-white px-4 max-w-5xl mx-auto py-20">
        <div className="mb-6">
          <span className="inline-block bg-white/10 backdrop-blur-sm border border-white/20 px-4 py-2 rounded-full text-sm font-medium mb-6">
            ✨ Premium Luxury Collection
          </span>
        </div>
        <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold mb-6 leading-tight">
          <span className="block mb-2">Exquisite</span>
          <span className="bg-gradient-to-r from-amber-400 via-yellow-400 to-amber-400 bg-clip-text text-transparent">
            Luxury Jewelry
          </span>
        </h1>
        <p className="text-lg md:text-xl lg:text-2xl mb-10 opacity-90 max-w-3xl mx-auto leading-relaxed">
          Discover our handcrafted collection of premium jewelry, designed for those who appreciate timeless elegance and exceptional quality.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
          <button 
            onClick={() => onNavigate('collections')}
            className="bg-gradient-to-r from-amber-600 to-yellow-600 text-white px-8 py-4 rounded-lg font-semibold hover:shadow-xl hover:from-amber-700 hover:to-yellow-700 transition-all duration-300 text-lg flex items-center space-x-2"
          >
            <span>Explore Collection</span>
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
            </svg>
          </button>
          <button 
            onClick={() => onNavigate('about')}
            className="border-2 border-white/50 text-white px-8 py-4 rounded-lg font-semibold hover:bg-white/10 hover:border-white transition-all duration-300 text-lg backdrop-blur-sm"
          >
            Our Story
          </button>
        </div>
      </div>
    </section>
  )
}