'use client'
import { useState, useEffect } from 'react'
import { useCart } from '@/lib/CartContext'

interface DiamondLuxuryCardProps {
  id: number
  image: string
  title: string
  description: string
  price: number
  originalPrice?: number
  category: string
  badge: string
  discount?: string
  index?: number
  onAddToCart?: (item: any) => void
}

export default function DiamondLuxuryCard({
  id,
  image,
  title,
  description,
  price,
  originalPrice,
  category,
  badge,
  discount,
  index = 0,
  onAddToCart
}: DiamondLuxuryCardProps) {
  const [isHovered, setIsHovered] = useState(false)
  const [isAddingToCart, setIsAddingToCart] = useState(false)
  const [showAddedFeedback, setShowAddedFeedback] = useState(false)
  const [isWishlisted, setIsWishlisted] = useState(false)
  const { addToCart } = useCart()

  const handleAddToCart = async () => {
    setIsAddingToCart(true)
    
    const item = {
      id,
      title,
      price,
      image
    }
    
    await new Promise(resolve => setTimeout(resolve, 800))
    
    addToCart(item)
    onAddToCart?.(item)
    
    setIsAddingToCart(false)
    setShowAddedFeedback(true)
    
    setTimeout(() => {
      setShowAddedFeedback(false)
    }, 2000)
  }

  return (
    <div 
      className="group relative bg-gradient-to-br from-white via-gray-50/50 to-white backdrop-blur-xl border border-gray-200/60 rounded-3xl overflow-hidden hover:shadow-2xl hover:shadow-gray-300/30 transition-all duration-700 hover:scale-[1.02] hover:-translate-y-3 animate-fade-in-up"
      style={{ animationDelay: `${index * 150}ms` }}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      {/* Luxury Shimmer Effect */}
      <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-1000 ease-out"></div>
      
      {/* Premium Image Container */}
      <div className="relative aspect-square overflow-hidden">
        {/* Gradient Overlays */}
        <div className="absolute inset-0 bg-gradient-to-br from-amber-100/30 via-transparent to-yellow-100/30 z-10"></div>
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-all duration-500 z-20"></div>
        
        <img 
          src={image} 
          alt={title}
          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-1000 filter group-hover:brightness-110"
        />
        
        {/* Diamond Sparkle Animation */}
        <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 z-30">
          <div className="absolute top-1/4 left-1/4 w-2 h-2 bg-white rounded-full animate-ping"></div>
          <div className="absolute top-1/3 right-1/3 w-1 h-1 bg-yellow-300 rounded-full animate-pulse delay-300"></div>
          <div className="absolute bottom-1/3 left-1/3 w-1.5 h-1.5 bg-amber-200 rounded-full animate-ping delay-500"></div>
        </div>
        
        {/* Premium Badge */}
        <div className="absolute top-6 left-6 z-40">
          <div className="bg-gradient-to-r from-amber-600 via-yellow-500 to-amber-600 text-white px-4 py-2 rounded-full text-xs font-bold shadow-xl backdrop-blur-sm border border-white/30 animate-pulse-glow">
            <span className="flex items-center gap-2">
              <span className="w-2 h-2 bg-white rounded-full animate-pulse"></span>
              💎 {badge}
            </span>
          </div>
        </div>
        
        {/* Luxury Quick Actions */}
        <div className="absolute top-6 right-6 flex flex-col gap-3 opacity-0 group-hover:opacity-100 transition-all duration-500 transform translate-x-4 group-hover:translate-x-0 z-40">
          <button className="bg-white/95 backdrop-blur-md text-gray-900 p-3 rounded-full hover:bg-white hover:scale-110 transition-all duration-300 shadow-xl border border-amber-200/50">
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
            </svg>
          </button>
          <button 
            onClick={() => setIsWishlisted(!isWishlisted)}
            className={`backdrop-blur-md p-3 rounded-full hover:scale-110 transition-all duration-300 shadow-xl border ${
              isWishlisted 
                ? 'bg-red-500 text-white border-red-300/50' 
                : 'bg-white/95 text-gray-900 border-amber-200/50 hover:bg-white'
            }`}
          >
            <svg className="w-5 h-5" fill={isWishlisted ? 'currentColor' : 'none'} stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
            </svg>
          </button>
        </div>
        
        {/* Discount Badge */}
        {originalPrice && discount && (
          <div className="absolute bottom-4 right-4 z-40">
            <span className="bg-gradient-to-r from-red-500 to-pink-500 text-white px-3 py-1 rounded-full text-xs font-bold shadow-lg animate-bounce">
              {discount}
            </span>
          </div>
        )}

        {/* Luxury Quick View Overlay */}
        <div className={`absolute inset-0 flex items-center justify-center transition-all duration-500 z-30 ${
          isHovered ? 'opacity-100' : 'opacity-0'
        }`}>
          <button className="bg-gradient-to-r from-amber-500 to-yellow-500 text-white px-8 py-4 rounded-2xl font-bold hover:from-amber-600 hover:to-yellow-600 transition-all duration-300 shadow-2xl hover:scale-105 border border-white/30 backdrop-blur-sm">
            <span className="flex items-center gap-3">
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
              </svg>
              Quick View
            </span>
          </button>
        </div>
      </div>

      {/* Enhanced Content */}
      <div className="p-8 relative z-20">
        {/* Rating & Reviews */}
        <div className="flex items-center gap-2 mb-4">
          <div className="flex text-amber-400 text-base">
            ★★★★★
          </div>
          <span className="text-gray-500 text-sm font-medium">(4.9) • 127 reviews</span>
          <div className="ml-auto bg-green-100 text-green-700 px-2 py-1 rounded-full text-xs font-semibold">
            ✓ Certified
          </div>
        </div>
        
        <h3 className="text-gray-900 font-bold text-xl mb-3 group-hover:text-amber-600 transition-colors duration-300 leading-tight">
          {title}
        </h3>
        
        <p className="text-gray-600 text-sm mb-6 line-clamp-2 leading-relaxed">
          {description}
        </p>
        
        {/* Enhanced Price Section */}
        <div className="flex items-center justify-between mb-6">
          <div className="flex flex-col">
            <span className="text-gray-900 font-black text-2xl bg-gradient-to-r from-amber-600 to-yellow-600 bg-clip-text text-transparent">
              ${price.toLocaleString()}
            </span>
            {originalPrice && (
              <div className="flex items-center gap-2">
                <span className="text-gray-400 text-sm line-through">
                  ${originalPrice.toLocaleString()}
                </span>
                <span className="text-green-600 text-xs font-bold bg-green-50 px-2 py-1 rounded-full">
                  Save ${(originalPrice - price).toLocaleString()}
                </span>
              </div>
            )}
          </div>
          <div className="text-right">
            <div className="text-green-600 text-sm font-semibold flex items-center gap-1">
              <span className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></span>
              In Stock
            </div>
            <div className="text-gray-400 text-xs">Free Shipping</div>
          </div>
        </div>
        
        {/* Enhanced Action Buttons */}
        <div className="flex gap-3">
          <button 
            onClick={handleAddToCart}
            disabled={isAddingToCart || showAddedFeedback}
            className={`flex-1 py-4 rounded-2xl font-bold transition-all duration-300 hover:scale-105 hover:shadow-xl shadow-lg flex items-center justify-center gap-3 ${
              showAddedFeedback
                ? 'bg-gradient-to-r from-green-500 to-emerald-500 text-white'
                : isAddingToCart
                ? 'bg-gray-400 text-white cursor-not-allowed'
                : 'bg-gradient-to-r from-amber-600 to-yellow-600 text-white hover:from-amber-700 hover:to-yellow-700'
            }`}
          >
            {showAddedFeedback ? (
              <>
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                </svg>
                Added to Cart!
              </>
            ) : isAddingToCart ? (
              <>
                <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                Adding...
              </>
            ) : (
              <>
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 3h2l.4 2M7 13h10l4-8H5.4m0 0L7 13m0 0l-2.5 5M7 13l2.5 5m6-5v6a2 2 0 11-4 0v-6m4 0V9a2 2 0 10-4 0v4.01" />
                </svg>
                Add to Cart • ${price.toLocaleString()}
              </>
            )}
          </button>
          <button className="bg-gradient-to-r from-gray-100 to-gray-200 hover:from-gray-200 hover:to-gray-300 text-gray-700 px-4 py-4 rounded-2xl transition-all duration-300 hover:scale-105 border border-gray-300/50">
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8.684 13.342C8.886 12.938 9 12.482 9 12c0-.482-.114-.938-.316-1.342m0 2.684a3 3 0 110-2.684m0 2.684l6.632 3.316m-6.632-6l6.632-3.316m0 0a3 3 0 105.367-2.684 3 3 0 00-5.367 2.684zm0 9.316a3 3 0 105.367 2.684 3 3 0 00-5.367-2.684z" />
            </svg>
          </button>
        </div>

        {/* Luxury Features */}
        <div className="mt-6 pt-6 border-t border-gray-200/60">
          <div className="flex flex-wrap gap-3">
            <span className="bg-amber-50 text-amber-700 px-3 py-1 rounded-full text-xs font-semibold border border-amber-200">
              💎 Certified Diamond
            </span>
            <span className="bg-blue-50 text-blue-700 px-3 py-1 rounded-full text-xs font-semibold border border-blue-200">
              🛡️ Lifetime Warranty
            </span>
            <span className="bg-green-50 text-green-700 px-3 py-1 rounded-full text-xs font-semibold border border-green-200">
              🚚 Free Shipping
            </span>
          </div>
        </div>
      </div>

      {/* Decorative Elements */}
      <div className="absolute top-0 right-0 w-20 h-20 bg-gradient-to-bl from-amber-200/20 to-transparent rounded-bl-full opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
      <div className="absolute bottom-0 left-0 w-16 h-16 bg-gradient-to-tr from-yellow-200/20 to-transparent rounded-tr-full opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
    </div>
  )
}