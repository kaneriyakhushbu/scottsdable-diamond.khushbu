'use client'
import { AnimatedSection, ParallaxElement, GlowingText } from './AnimatedComponents'

export default function BoutiqueHero() {
  return (
    <div className="relative min-h-[70vh] flex items-center justify-center overflow-hidden bg-gradient-to-br from-purple-900 via-blue-900 to-indigo-900">
      {/* Animated Background */}
      <div className="absolute inset-0">
        <ParallaxElement speed={0.3}>
          <div className="absolute top-20 left-20 w-96 h-96 bg-gradient-to-r from-purple-500/20 to-pink-500/20 rounded-full blur-3xl animate-float"></div>
        </ParallaxElement>
        <ParallaxElement speed={0.5}>
          <div className="absolute bottom-20 right-20 w-80 h-80 bg-gradient-to-r from-blue-500/20 to-cyan-500/20 rounded-full blur-3xl animate-bounce-gentle"></div>
        </ParallaxElement>
        <ParallaxElement speed={0.2}>
          <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-gradient-to-r from-indigo-500/10 to-purple-500/10 rounded-full blur-3xl animate-pulse-glow"></div>
        </ParallaxElement>
      </div>

      {/* Grid Pattern */}
      <div className="absolute inset-0 bg-grid-white/[0.02] bg-[size:50px_50px]"></div>

      {/* Content */}
      <div className="relative z-10 text-center px-4 max-w-4xl mx-auto">
        <AnimatedSection animation="fade-down">
          <GlowingText className="text-6xl md:text-8xl font-bold text-white mb-6">
            Boutique
          </GlowingText>
        </AnimatedSection>
        
        <AnimatedSection animation="fade-up" delay={200}>
          <p className="text-xl md:text-2xl text-gray-300 mb-8 leading-relaxed">
            Discover extraordinary jewelry pieces crafted with passion and precision
          </p>
        </AnimatedSection>

        <AnimatedSection animation="scale-in" delay={400}>
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <button className="px-8 py-4 bg-gradient-to-r from-purple-500 to-pink-500 text-white rounded-xl font-semibold hover:from-purple-600 hover:to-pink-600 transform hover:scale-105 transition-all duration-300 shadow-2xl hover-shine">
              Explore Collection
            </button>
            <button className="px-8 py-4 bg-white/10 backdrop-blur-sm text-white border border-white/20 rounded-xl font-semibold hover:bg-white/20 transition-all duration-300">
              Watch Our Story
            </button>
          </div>
        </AnimatedSection>
      </div>

      {/* Floating Elements */}
      <div className="absolute top-20 left-10 w-4 h-4 bg-white/30 rounded-full animate-float"></div>
      <div className="absolute top-40 right-20 w-3 h-3 bg-purple-400/50 rounded-full animate-bounce-gentle"></div>
      <div className="absolute bottom-32 left-1/4 w-2 h-2 bg-pink-400/40 rounded-full animate-pulse"></div>
      <div className="absolute bottom-20 right-1/3 w-5 h-5 bg-blue-400/30 rounded-full animate-float"></div>
    </div>
  )
}