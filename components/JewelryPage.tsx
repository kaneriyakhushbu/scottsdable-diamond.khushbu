'use client'
import { AnimatedSection, ParallaxElement, MagneticButton, FloatingCard, GlowingText, StaggeredList, ShimmerButton } from './AnimatedComponents'
import { useScrollAnimation, useParallax } from '@/lib/useScrollAnimation'
import { useState, useEffect } from 'react'
import { useRouter } from 'next/navigation'
import { useCart } from '@/lib/CartContext'
import ProductCard from './ProductCard'

export default function JewelryPage() {
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 })
  const [showCartNotification, setShowCartNotification] = useState(false)
  const [addedItem, setAddedItem] = useState('')
  const parallaxOffset = useParallax()
  const router = useRouter()
  const { addToCart } = useCart()

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      setMousePosition({ x: e.clientX, y: e.clientY })
    }
    window.addEventListener('mousemove', handleMouseMove)
    return () => window.removeEventListener('mousemove', handleMouseMove)
  }, [])
  
  const jewelryItems = [
    {
      id: 1,
      images: [
        "https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?w=600&h=600&fit=crop&q=80",
        "https://images.unsplash.com/photo-1605100804763-247f67b3557e?w=600&h=600&fit=crop&q=80",
        "https://images.unsplash.com/photo-1544376664-80b17f09d399?w=600&h=600&fit=crop&q=80"
      ],
      title: "Diamond Engagement Ring",
      description: "Brilliant cut diamond with platinum band",
      price: 4999,
      originalPrice: 6999,
      rating: 5,
      reviews: 127,
      badge: "PREMIUM",
      discount: "30% OFF"
    },
    {
      id: 2,
      images: [
        "https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?w=600&h=600&fit=crop&q=80",
        "https://images.unsplash.com/photo-1506630448388-4e683c67ddb0?w=600&h=600&fit=crop&q=80",
        "https://images.unsplash.com/photo-1617038220319-276d3cfab638?w=600&h=600&fit=crop&q=80"
      ],
      title: "Emerald Cocktail Ring",
      description: "Stunning emerald with diamond halo setting",
      price: 3299,
      originalPrice: 4299,
      rating: 5,
      reviews: 89,
      badge: "BESTSELLER",
      discount: "25% OFF"
    },
    {
      id: 3,
      images: [
        "https://images.unsplash.com/photo-1594736797933-d0401ba2fe65?w=600&h=600&fit=crop&q=80",
        "https://images.unsplash.com/photo-1523170335258-f5c6c6bd6eaf?w=600&h=600&fit=crop&q=80",
        "https://images.unsplash.com/photo-1547996160-81dfa63595aa?w=600&h=600&fit=crop&q=80"
      ],
      title: "Luxury Diamond Watch",
      description: "Swiss movement with diamond accents",
      price: 8999,
      originalPrice: 12999,
      rating: 5,
      reviews: 203,
      badge: "LIMITED",
      discount: "31% OFF"
    },
    {
      id: 4,
      images: [
        "https://images.unsplash.com/photo-1617038220319-276d3cfab638?w=600&h=600&fit=crop&q=80",
        "https://images.unsplash.com/photo-1573408301185-9146fe634ad0?w=600&h=600&fit=crop&q=80",
        "https://images.unsplash.com/photo-1611652022419-a9419f74343d?w=600&h=600&fit=crop&q=80"
      ],
      title: "Sapphire Drop Earrings",
      description: "Ceylon blue sapphires with white gold",
      price: 3499,
      originalPrice: null,
      rating: 5,
      reviews: 156,
      badge: "EXCLUSIVE",
      discount: "NEW"
    },
    {
      id: 5,
      images: [
        "https://images.unsplash.com/photo-1611591437281-460bfbe1220a?w=600&h=600&fit=crop&q=80",
        "https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?w=600&h=600&fit=crop&q=80",
        "https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?w=600&h=600&fit=crop&q=80"
      ],
      title: "Ruby Tennis Bracelet",
      description: "Premium Burmese rubies in rose gold",
      price: 5799,
      originalPrice: 7299,
      rating: 5,
      reviews: 94,
      badge: "TRENDING",
      discount: "20% OFF"
    },
    {
      id: 6,
      images: [
        "https://images.unsplash.com/photo-1506630448388-4e683c67ddb0?w=600&h=600&fit=crop&q=80",
        "https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?w=600&h=600&fit=crop&q=80",
        "https://images.unsplash.com/photo-1594736797933-d0401ba2fe65?w=600&h=600&fit=crop&q=80"
      ],
      title: "Emerald Vintage Pendant",
      description: "Colombian emerald with diamond halo",
      price: 6299,
      originalPrice: null,
      rating: 5,
      reviews: 78,
      badge: "VINTAGE",
      discount: "HANDMADE"
    }
  ]

  return (
    <div className="min-h-screen">
      {/* Clean White Hero Section */}
      <section id="home" className="relative min-h-screen flex items-center justify-center overflow-hidden bg-white">
        {/* Modern Jewelry Background */}
        <div className="absolute inset-0 z-0">
          <div 
            className="absolute inset-0 bg-cover bg-center bg-no-repeat"
            style={{
              backgroundImage: `url('https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?w=1920&h=1080&fit=crop&q=80')`,
            }}
          ></div>
          <div className="absolute inset-0 bg-white/30"></div>
          <div className="absolute inset-0 bg-gradient-to-br from-amber-50/20 via-white/30 to-slate-50/25"></div>
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_80%_20%,rgba(245,158,11,0.12),transparent_50%)]"></div>
        </div>
        
        {/* Subtle Accents */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <div className="absolute top-1/4 right-1/4 w-64 h-64 bg-amber-400/8 rounded-full blur-3xl animate-pulse"></div>
          <div className="absolute bottom-1/3 left-1/4 w-48 h-48 bg-slate-400/5 rounded-full blur-2xl animate-float"></div>
        </div>
        
        {/* Clean Cursor */}
        <div 
          className="fixed w-3 h-3 bg-amber-500/70 rounded-full pointer-events-none z-50 transition-all duration-200 ease-out"
          style={{
            left: mousePosition.x - 6,
            top: mousePosition.y - 6
          }}
        ></div>
        
        {/* Minimal Geometric Elements */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none opacity-30">
          <div className="absolute top-24 right-24 w-1 h-24 bg-amber-500 animate-pulse"></div>
          <div className="absolute bottom-24 left-24 w-24 h-1 bg-slate-600 animate-pulse" style={{animationDelay: '1s'}}></div>
        </div>

        {/* Hero Content */}
        <div className="relative z-10 text-center px-6 max-w-7xl mx-auto">
          {/* Clean Badge */}
          <div className="mb-12 animate-fade-in-down">
            <div className="inline-flex items-center gap-3 bg-white border-2 border-amber-400 px-6 py-3 rounded-full shadow-lg">
              <div className="w-2 h-2 bg-amber-500 rounded-full animate-pulse"></div>
              <span className="text-sm font-bold text-amber-700 tracking-wider uppercase">💎 PREMIUM DIAMOND COLLECTION</span>
            </div>
          </div>
          
          {/* Bold Heading */}
          <div className="mb-12 animate-fade-in-up" style={{animationDelay: '0.2s'}}>
            <h1 className="text-[35px] md:text-[45px] lg:text-[55px] font-black mb-8 leading-none">
              <span className="block bg-gradient-to-r from-amber-500 via-yellow-500 to-amber-600 bg-clip-text text-transparent mb-4">
                DIAMOND
              </span>
              <span className="block text-slate-800">
                JEWELRY
              </span>
            </h1>
          </div>
          
          {/* Clean Subtitle */}
          <div className="mb-16 animate-fade-in-up" style={{animationDelay: '0.4s'}}>
            <p className="text-lg md:text-xl lg:text-2xl text-slate-700 max-w-4xl mx-auto leading-relaxed font-light">
              Exquisite diamonds meet timeless craftsmanship. 
              <span className="text-amber-600 font-semibold">Every piece tells a story</span>
            </p>
          </div>
          
          {/* Modern CTAs */}
          <div className="flex flex-col sm:flex-row gap-6 justify-center items-center mb-20 animate-fade-in-up" style={{animationDelay: '0.6s'}}>
            <button className="group px-8 py-4 bg-gradient-to-r from-amber-500 to-yellow-500 text-white rounded-xl font-semibold text-lg hover:from-amber-600 hover:to-yellow-600 transition-all duration-300 hover:scale-105 shadow-lg hover:shadow-xl">
              <div className="flex items-center gap-3">
                <span>View Collection</span>
                <svg className="w-5 h-5 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                </svg>
              </div>
            </button>
            
            <button className="group px-8 py-4 border-2 border-slate-300 text-slate-700 rounded-xl font-semibold text-lg hover:border-amber-500 hover:text-amber-600 transition-all duration-300">
              <div className="flex items-center gap-3">
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
                </svg>
                <span>Our Story</span>
              </div>
            </button>
          </div>
          
          {/* Clean Stats */}
          <div className="grid grid-cols-3 gap-8 max-w-2xl mx-auto animate-fade-in-up" style={{animationDelay: '0.8s'}}>
            <div className="text-center">
              <div className="text-3xl md:text-4xl font-bold text-slate-800 mb-2">30</div>
              <div className="text-slate-600 text-xs md:text-sm font-medium uppercase tracking-wide">Happy Clients</div>
            </div>
            <div className="text-center">
              <div className="text-3xl md:text-4xl font-bold text-amber-600 mb-2">2K+</div>
              <div className="text-slate-600 text-xs md:text-sm font-medium uppercase tracking-wide">Diamond Pieces</div>
            </div>
            <div className="text-center">
              <div className="text-3xl md:text-4xl font-bold text-slate-800 mb-2">25+</div>
              <div className="text-slate-600 text-xs md:text-sm font-medium uppercase tracking-wide">Years Experience</div>
            </div>
          </div>
        </div>
      </section>

      {/* Simple Products Section */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-6xl mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">Our Collection</h2>
            <p className="text-gray-600">Handcrafted jewelry pieces for every occasion</p>
          </div>

          {/* Enhanced Product Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {jewelryItems.map((item) => (
              <ProductCard
                key={item.id}
                id={item.id}
                images={item.images}
                title={item.title}
                description={item.description}
                price={item.price}
                originalPrice={item.originalPrice}
                rating={item.rating}
                reviews={item.reviews}
                badge={item.badge}
                discount={item.discount}
                onAddToCart={(addedItem) => {
                  setAddedItem(addedItem.title)
                  setShowCartNotification(true)
                  setTimeout(() => {
                    setShowCartNotification(false)
                    router.push('/cart')
                  }, 2500)
                }}
              />
            ))}
          </div>
        </div>
      </section>

      {/* Cart Notification */}
      {showCartNotification && (
        <div className="fixed top-24 right-6 z-50 animate-slide-in-right">
          <div className="bg-white border border-green-200 rounded-xl shadow-xl p-4 max-w-sm">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-green-100 rounded-full flex items-center justify-center">
                <svg className="w-5 h-5 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                </svg>
              </div>
              <div className="flex-1">
                <div className="text-sm font-semibold text-gray-900">Added to Cart!</div>
                <div className="text-xs text-gray-600">{addedItem}</div>
                <div className="text-xs text-blue-600 mt-1">Redirecting to cart...</div>
              </div>
              <button 
                onClick={() => setShowCartNotification(false)}
                className="text-gray-400 hover:text-gray-600"
              >
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}