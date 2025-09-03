'use client'
import { useState, useEffect } from 'react'
import { useRouter } from 'next/navigation'
import { useCart } from '@/lib/CartContext'
import DiamondLuxuryCard from './DiamondLuxuryCard'

export default function HomePage() {
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 })
  const [showCartNotification, setShowCartNotification] = useState(false)
  const [addedItem, setAddedItem] = useState('')
  const router = useRouter()
  const { addToCart } = useCart()

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      setMousePosition({ x: e.clientX, y: e.clientY })
    }
    window.addEventListener('mousemove', handleMouseMove)
    return () => window.removeEventListener('mousemove', handleMouseMove)
  }, [])
  
  const featuredProducts = [
    {
      id: 1,
      image: "https://images.unsplash.com/photo-1605100804763-247f67b3557e?w=600&h=600&fit=crop&q=90",
      title: "Modern Diamond Ring",
      description: "Contemporary 2-carat diamond with geometric platinum setting",
      price: 12999,
      originalPrice: 16999,
      category: "Modern Rings",
      badge: "NEW 2024",
      discount: "23% OFF"
    },
    {
      id: 2,
      image: "https://images.unsplash.com/photo-1573408301185-9146fe634ad0?w=600&h=600&fit=crop&q=90",
      title: "Minimalist Gold Earrings",
      description: "Sleek 18K gold hoops with modern geometric design",
      price: 2499,
      originalPrice: 3299,
      category: "Modern Earrings",
      badge: "TRENDING",
      discount: "24% OFF"
    },
    {
      id: 3,
      image: "https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?w=600&h=600&fit=crop&q=90",
      title: "Contemporary Necklace",
      description: "Modern layered design with diamonds and rose gold",
      price: 4799,
      originalPrice: 6299,
      category: "Modern Necklaces",
      badge: "BESTSELLER",
      discount: "24% OFF"
    },
    {
      id: 4,
      image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=600&h=600&fit=crop&q=90",
      title: "Smart Luxury Watch",
      description: "Hybrid smartwatch with premium materials and Swiss movement",
      price: 18999,
      originalPrice: null,
      category: "Smart Watches",
      badge: "INNOVATION",
      discount: "TECH"
    },
    {
      id: 5,
      image: "https://images.unsplash.com/photo-1617038220319-276d3cfab638?w=600&h=600&fit=crop&q=90",
      title: "Modern Tennis Bracelet",
      description: "Sleek design with lab-grown diamonds in white gold",
      price: 5999,
      originalPrice: 7999,
      category: "Modern Bracelets",
      badge: "ECO-LUXURY",
      discount: "25% OFF"
    },
    {
      id: 6,
      image: "https://images.unsplash.com/photo-1506630448388-4e683c67ddb0?w=600&h=600&fit=crop&q=90",
      title: "Statement Modern Ring",
      description: "Bold architectural design with premium gemstones",
      price: 8999,
      originalPrice: null,
      category: "Designer Rings",
      badge: "ARCHITECT",
      discount: "UNIQUE"
    }
  ]

  return (
    <div className="min-h-screen">
      {/* Modern Hero Section */}
      <section id="home" className="relative min-h-screen flex items-center justify-center overflow-hidden">
        <video 
          autoPlay 
          muted 
          loop 
          className="absolute inset-0 w-full h-full object-cover"
        >
          <source src="https://pub-fcbdfa5d08884a7fb45a0457f296badb.r2.dev/video/b/1713940466054.mp4" type="video/mp4" />
        </video>
        <div className="absolute inset-0 bg-black/50"></div>
        
        <div className="absolute inset-0 z-0">
          <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-gradient-to-r from-amber-500/20 to-yellow-500/20 rounded-full blur-3xl animate-pulse"></div>
          <div className="absolute bottom-1/4 right-1/4 w-80 h-80 bg-gradient-to-r from-yellow-400/15 to-amber-400/15 rounded-full blur-3xl animate-pulse delay-1000"></div>
        </div>

        <div className="relative z-10 flex items-center justify-center min-h-screen px-4">
          <div className="text-center max-w-4xl mx-auto">
            <div className="space-y-12">
              <div className="animate-fade-in-up">
                <div className="inline-block bg-white/10 backdrop-blur-md border border-white/20 px-6 py-3 rounded-full mb-8">
                  <span className="text-white font-medium">✨ Premium Diamond Collection</span>
                </div>
                
                <h1 className="text-5xl sm:text-6xl lg:text-7xl xl:text-8xl font-black text-white leading-tight mb-8">
                  <span className="bg-gradient-to-r from-amber-400 to-yellow-400 bg-clip-text text-transparent">Scottsdale</span> Diamond
                </h1>
                
                <p className="text-xl text-white/80 max-w-2xl mx-auto mb-12">
                  Experience contemporary design meets traditional craftsmanship
                </p>
              </div>
              
              <div className="animate-fade-in-up delay-300 flex flex-col sm:flex-row gap-4 justify-center">
                <button 
                  onClick={() => router.push('/boutique')}
                  className="bg-gradient-to-r from-amber-500 to-yellow-500 text-white px-12 py-4 rounded-full font-bold text-xl hover:scale-105 transition-all duration-300 shadow-2xl"
                >
                  Shop Now
                </button>
                <button 
                  onClick={() => router.push('/contact')}
                  className="bg-gradient-to-r from-amber-500 to-yellow-500 text-white px-12 py-4 rounded-full font-bold text-xl hover:scale-105 transition-all duration-300 shadow-2xl"
                >
                  Custom Design
                </button>
              </div>
              
              <div className="flex justify-center gap-16 pt-16 animate-fade-in-up delay-500">
                <div className="text-center">
                  <div className="text-4xl font-black text-white mb-2">10K+</div>
                  <div className="text-white/70">Happy Clients</div>
                </div>
                <div className="text-center">
                  <div className="text-4xl font-black bg-gradient-to-r from-amber-400 to-yellow-400 bg-clip-text text-transparent mb-2">2500+</div>
                  <div className="text-white/70">Modern Pieces</div>
                </div>
                <div className="text-center">
                  <div className="text-4xl font-black text-white mb-2">75+</div>
                  <div className="text-white/70">Years Excellence</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Products Section */}
      <section className="py-16 bg-white relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-gray-50 via-white to-gray-100"></div>
        
        <div className="max-w-7xl mx-auto px-4 relative z-10">
          {/* Luxury Header */}
          <div className="text-center mb-16">
            <div className="inline-flex items-center gap-3 bg-gradient-to-r from-gray-50 to-white backdrop-blur-xl border border-gray-200/50 px-6 py-3 rounded-full mb-8 shadow-lg">
              <div className="w-2 h-2 bg-gradient-to-r from-gray-400 to-gray-600 rounded-full animate-pulse"></div>
              <span className="text-gray-700 text-sm font-semibold tracking-wider">✦ PREMIUM DIAMOND COLLECTION</span>
              <div className="w-2 h-2 bg-gradient-to-r from-gray-400 to-gray-600 rounded-full animate-pulse"></div>
            </div>
            
            <div className="relative">
              <h2 className="text-5xl font-black text-gray-900 mb-6 leading-none">
                Diamond Luxury
              </h2>
              
              {/* Decorative Elements */}
              <div className="absolute -top-8 -left-8 w-16 h-16 border-2 border-gray-200 rounded-full opacity-30"></div>
              <div className="absolute -top-4 -right-12 w-8 h-8 bg-gray-100 rounded-full opacity-40"></div>
              <div className="absolute -bottom-8 left-1/4 w-12 h-12 border border-gray-300 rotate-45 opacity-20"></div>
            </div>
            
            <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed mb-8">
              Discover our exclusive collection where 
              <span className="font-semibold text-gray-800">timeless elegance</span> meets 
              <span className="font-semibold text-gray-800">contemporary sophistication</span>
            </p>
            
            {/* Luxury Stats */}
            <div className="flex flex-wrap justify-center gap-12 mt-12">
              <div className="text-center group">
                <div className="text-4xl font-black bg-gradient-to-b from-gray-700 to-gray-900 bg-clip-text text-transparent mb-2 group-hover:scale-110 transition-transform duration-300">500+</div>
                <div className="text-gray-500 font-medium text-sm tracking-wide">EXCLUSIVE PIECES</div>
              </div>
              <div className="text-center group">
                <div className="text-4xl font-black bg-gradient-to-b from-gray-700 to-gray-900 bg-clip-text text-transparent mb-2 group-hover:scale-110 transition-transform duration-300">4.9★</div>
                <div className="text-gray-500 font-medium text-sm tracking-wide">CLIENT SATISFACTION</div>
              </div>
              <div className="text-center group">
                <div className="text-4xl font-black bg-gradient-to-b from-gray-700 to-gray-900 bg-clip-text text-transparent mb-2 group-hover:scale-110 transition-transform duration-300">75+</div>
                <div className="text-gray-500 font-medium text-sm tracking-wide">YEARS HERITAGE</div>
              </div>
            </div>
          </div>

          {/* Enhanced Diamond Luxury Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {featuredProducts.map((item, index) => (
              <DiamondLuxuryCard
                key={item.id}
                id={item.id}
                image={item.image}
                title={item.title}
                description={item.description}
                price={item.price}
                originalPrice={item.originalPrice}
                category={item.category}
                badge={item.badge}
                discount={item.discount}
                index={index}
                onAddToCart={(addedItem) => {
                  setAddedItem(addedItem.title)
                  setShowCartNotification(true)
                  setTimeout(() => {
                    setShowCartNotification(false)
                  }, 2000)
                }}
              />
            ))}
          </div>

          {/* Luxury CTA */}
          <div className="text-center mt-16">
            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-12">
              <button 
                onClick={() => router.push('/products')}
                className="bg-gradient-to-r from-gray-800 to-gray-900 text-white px-12 py-5 rounded-2xl font-bold hover:from-gray-900 hover:to-black transition-all duration-300 hover:scale-105 shadow-xl hover:shadow-2xl"
              >
                Explore All Diamonds
              </button>
              <button 
                onClick={() => router.push('/boutique')}
                className="border-2 border-gray-800 text-gray-800 px-12 py-5 rounded-2xl font-bold hover:bg-gray-800 hover:text-white transition-all duration-300 hover:scale-105"
              >
                Visit Boutique
              </button>
            </div>
            
            {/* Trust Badges */}
            <div className="flex flex-wrap justify-center items-center gap-8 pt-8 border-t border-gray-200">
              <div className="flex items-center gap-2 text-gray-600">
                <span className="text-green-500 text-lg">✓</span>
                <span className="font-medium">Certified Diamonds</span>
              </div>
              <div className="flex items-center gap-2 text-gray-600">
                <span className="text-green-500 text-lg">✓</span>
                <span className="font-medium">Lifetime Warranty</span>
              </div>
              <div className="flex items-center gap-2 text-gray-600">
                <span className="text-green-500 text-lg">✓</span>
                <span className="font-medium">30-Day Returns</span>
              </div>
              <div className="flex items-center gap-2 text-gray-600">
                <span className="text-green-500 text-lg">✓</span>
                <span className="font-medium">Expert Craftsmanship</span>
              </div>
            </div>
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
              <div className="flex-1 min-w-0">
                <div className="text-sm font-semibold text-gray-900">Added to Cart!</div>
                <div className="text-xs text-gray-600 truncate">{addedItem}</div>
              </div>
              <button 
                onClick={() => setShowCartNotification(false)}
                className="text-gray-400 hover:text-gray-600 p-1"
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