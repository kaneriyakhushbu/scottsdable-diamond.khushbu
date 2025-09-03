'use client'
import { useState, useEffect, useRef } from 'react'
import { useCart } from '@/lib/CartContext'
import ImageModal from './ImageModal'

interface ProductCardProps {
  id: number
  images: string[]
  title: string
  description: string
  price: number
  originalPrice?: number
  rating: number
  reviews: number
  badge: string
  discount?: string
  onAddToCart?: (item: any) => void
}

export default function ProductCard({
  id,
  images,
  title,
  description,
  price,
  originalPrice,
  rating,
  reviews,
  badge,
  discount,
  onAddToCart
}: ProductCardProps) {
  const [isModalOpen, setIsModalOpen] = useState(false)
  const [currentImageIndex, setCurrentImageIndex] = useState(0)
  const [isHovered, setIsHovered] = useState(false)
  const [isAddingToCart, setIsAddingToCart] = useState(false)
  const [showAddedFeedback, setShowAddedFeedback] = useState(false)
  const [isWishlisted, setIsWishlisted] = useState(false)
  const [isAutoPlaying, setIsAutoPlaying] = useState(false)
  const intervalRef = useRef<NodeJS.Timeout | null>(null)
  const { addToCart } = useCart()

  // Auto-cycle images on hover for jewelry items
  useEffect(() => {
    const isJewelry = badge.toLowerCase().includes('jewelry') || 
                     badge.toLowerCase().includes('diamond') || 
                     title.toLowerCase().includes('jewelry') ||
                     title.toLowerCase().includes('diamond')
    
    if (isHovered && images.length > 1 && isJewelry) {
      setIsAutoPlaying(true)
      intervalRef.current = setInterval(() => {
        setCurrentImageIndex((prev) => (prev + 1) % images.length)
      }, 1500)
    } else {
      setIsAutoPlaying(false)
      if (intervalRef.current) {
        clearInterval(intervalRef.current)
        intervalRef.current = null
      }
    }

    return () => {
      if (intervalRef.current) {
        clearInterval(intervalRef.current)
      }
    }
  }, [isHovered, images.length, badge, title])

  const handleImageClick = (index: number) => {
    setCurrentImageIndex(index)
    setIsModalOpen(true)
  }

  const handleAddToCart = async () => {
    setIsAddingToCart(true)
    
    const item = {
      id,
      title,
      price,
      image: images[0]
    }
    
    // Simulate API call delay for better UX
    await new Promise(resolve => setTimeout(resolve, 800))
    
    addToCart(item)
    onAddToCart?.(item)
    
    setIsAddingToCart(false)
    setShowAddedFeedback(true)
    
    // Hide feedback after 2 seconds
    setTimeout(() => {
      setShowAddedFeedback(false)
    }, 2000)
  }

  const renderStars = (rating: number) => {
    return Array.from({ length: 5 }, (_, i) => (
      <span key={i} className={i < rating ? 'text-yellow-400' : 'text-gray-300'}>
        ⭐
      </span>
    ))
  }

  return (
    <>
      <div 
        className="group relative bg-white rounded-3xl shadow-lg hover:shadow-2xl transition-all duration-500 hover:-translate-y-2 overflow-hidden border border-gray-100 backdrop-blur-sm"
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
      >
        {/* Modern Hover Overlay */}
        <div className="absolute inset-0 bg-gradient-to-br from-amber-500/5 via-transparent to-yellow-500/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500 z-10"></div>
        
        {/* Image Container */}
        <div className="relative overflow-hidden rounded-t-3xl">
          <div 
            className="cursor-pointer relative"
            onClick={() => handleImageClick(currentImageIndex)}
            onMouseEnter={() => setIsHovered(true)}
            onMouseLeave={() => {
              setIsHovered(false)
              if (!isAutoPlaying) setCurrentImageIndex(0)
            }}
          >
            <img 
              src={images[currentImageIndex]}
              alt={title}
              className={`w-full h-80 object-cover transition-all duration-700 filter group-hover:brightness-110 ${
                isHovered ? 'scale-105' : 'scale-100'
              } ${isAutoPlaying ? 'transition-opacity duration-500' : 'transition-transform'}`}
            />
            
            {/* Image Navigation Dots */}
            {images.length > 1 && (
              <div className="absolute bottom-2 left-1/2 transform -translate-x-1/2 flex gap-1">
                {images.map((_, index) => (
                  <button
                    key={index}
                    onClick={(e) => {
                      e.stopPropagation()
                      setCurrentImageIndex(index)
                    }}
                    className={`w-2 h-2 rounded-full transition-all duration-200 ${
                      index === currentImageIndex 
                        ? 'bg-white scale-125' 
                        : 'bg-white/50 hover:bg-white/75'
                    }`}
                  />
                ))}
              </div>
            )}
            
            {/* Image Navigation Arrows - Hidden during auto-play */}
            {images.length > 1 && isHovered && !isAutoPlaying && (
              <>
                <button
                  onClick={(e) => {
                    e.stopPropagation()
                    setCurrentImageIndex((prev) => (prev - 1 + images.length) % images.length)
                  }}
                  className="absolute left-2 top-1/2 transform -translate-y-1/2 w-8 h-8 bg-black/50 hover:bg-black/70 text-white rounded-full flex items-center justify-center transition-all duration-200 z-30"
                >
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
                  </svg>
                </button>
                <button
                  onClick={(e) => {
                    e.stopPropagation()
                    setCurrentImageIndex((prev) => (prev + 1) % images.length)
                  }}
                  className="absolute right-2 top-1/2 transform -translate-y-1/2 w-8 h-8 bg-black/50 hover:bg-black/70 text-white rounded-full flex items-center justify-center transition-all duration-200 z-30"
                >
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                  </svg>
                </button>
              </>
            )}
            
            {/* Auto-play indicator for jewelry */}
            {isAutoPlaying && (
              <div className="absolute top-2 left-1/2 transform -translate-x-1/2 bg-black/70 text-white px-3 py-1 rounded-full text-xs font-medium z-30 flex items-center gap-2">
                <div className="w-2 h-2 bg-amber-400 rounded-full animate-pulse"></div>
                Auto Preview
              </div>
            )}
          </div>
          
          {/* Gradient Overlay */}
          <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent"></div>
          
          {/* Modern Badge */}
          <div className="absolute top-4 left-4 bg-gradient-to-r from-amber-500 to-yellow-500 text-white px-4 py-2 rounded-2xl text-sm font-bold shadow-lg z-20 backdrop-blur-sm border border-white/20">
            <span className="flex items-center gap-2">
              <span className="w-2 h-2 bg-white rounded-full animate-pulse"></span>
              {badge}
            </span>
          </div>
          
          {/* Discount Badge */}
          {originalPrice && discount && (
            <div className="absolute top-4 right-4 bg-red-500 text-white px-3 py-1 rounded-full text-xs font-bold z-20">
              {discount}
            </div>
          )}

          {/* Image Gallery Indicator */}
          {images.length > 1 && (
            <div className="absolute bottom-4 right-4 bg-black/70 text-white px-3 py-1 rounded-full text-xs font-medium z-20">
              {(badge.toLowerCase().includes('jewelry') || badge.toLowerCase().includes('diamond')) ? '💎' : '📷'} {images.length}
            </div>
          )}
          
          {/* Rating & Reviews */}
          <div className="absolute bottom-4 left-4 right-4 z-20">
            <div className="flex items-center justify-between text-white">
              <div className="flex items-center gap-1">
                <div className="flex">
                  {renderStars(rating)}
                </div>
                <span className="text-sm ml-2">({reviews})</span>
              </div>
            </div>
          </div>

          {/* Enhanced Quick View Button */}
          <div className={`absolute inset-0 flex items-center justify-center transition-all duration-300 z-20 ${
            isHovered ? 'opacity-100' : 'opacity-0'
          }`}>
            <button
              onClick={() => handleImageClick(0)}
              className="bg-white/95 backdrop-blur-md text-gray-800 px-8 py-4 rounded-2xl font-bold hover:bg-white transition-all duration-300 shadow-xl hover:scale-105 border border-amber-200"
            >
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
          <div className="flex items-start justify-between mb-4">
            <h3 className="text-2xl font-bold text-gray-900 group-hover:text-amber-600 transition-colors duration-300 flex-1">
              {title}
            </h3>
            <button 
              onClick={() => setIsWishlisted(!isWishlisted)}
              className={`ml-4 p-2 rounded-full transition-all duration-300 ${
                isWishlisted 
                  ? 'bg-red-100 text-red-500' 
                  : 'bg-gray-100 text-gray-400 hover:bg-red-50 hover:text-red-400'
              }`}
            >
              <svg className="w-5 h-5" fill={isWishlisted ? 'currentColor' : 'none'} stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
              </svg>
            </button>
          </div>
          <p className="text-gray-600 mb-6 leading-relaxed text-sm">
            {description}
          </p>
          
          {/* Price */}
          <div className="flex items-center justify-between mb-6">
            <div>
              <span className="text-3xl font-bold text-gray-900">
                ${price.toLocaleString()}
              </span>
              {originalPrice && (
                <span className="text-lg text-gray-400 line-through ml-3">
                  ${originalPrice.toLocaleString()}
                </span>
              )}
            </div>
            {originalPrice && (
              <div className="text-green-600 font-semibold text-sm">
                Save ${(originalPrice - price).toLocaleString()}
              </div>
            )}
          </div>
          
          {/* Enhanced Action Buttons */}
          <div className="flex gap-3">
            <button 
              onClick={handleAddToCart}
              disabled={isAddingToCart || showAddedFeedback}
              className={`flex-1 py-4 px-6 rounded-2xl font-bold hover:shadow-xl transform hover:-translate-y-1 transition-all duration-300 flex items-center justify-center gap-3 ${
                showAddedFeedback
                  ? 'bg-gradient-to-r from-green-500 to-emerald-500 text-white'
                  : isAddingToCart
                  ? 'bg-gray-400 text-white cursor-not-allowed'
                  : 'bg-gradient-to-r from-amber-600 to-yellow-600 text-white hover:from-amber-700 hover:to-yellow-700 shadow-lg'
              }`}
            >
              {showAddedFeedback ? (
                <>
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                  Added!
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
                  Add to Cart
                </>
              )}
            </button>
            <button 
              onClick={() => handleImageClick(0)}
              className="px-6 py-4 border-2 border-amber-200 text-amber-600 rounded-2xl hover:bg-amber-50 hover:border-amber-300 transition-all duration-300 flex items-center justify-center font-semibold"
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
              </svg>
            </button>
          </div>

          {/* Additional Images Preview */}
          {images.length > 1 && (
            <div className="mt-6 pt-6 border-t border-gray-100">
              <div className="flex gap-2 overflow-x-auto">
                {images.slice(1, 4).map((image, index) => (
                  <button
                    key={index}
                    onClick={() => {
                      setCurrentImageIndex(index + 1)
                      handleImageClick(index + 1)
                    }}
                    onMouseEnter={() => setCurrentImageIndex(index + 1)}
                    className={`flex-shrink-0 w-16 h-16 rounded-lg overflow-hidden border-2 transition-all duration-200 ${
                      currentImageIndex === index + 1 
                        ? 'border-amber-400 scale-105' 
                        : 'border-gray-200 hover:border-amber-400'
                    }`}
                  >
                    <img
                      src={image}
                      alt={`${title} view ${index + 2}`}
                      className="w-full h-full object-cover"
                    />
                  </button>
                ))}
                {images.length > 4 && (
                  <button
                    onClick={() => handleImageClick(0)}
                    className="flex-shrink-0 w-16 h-16 rounded-lg bg-gray-100 border-2 border-gray-200 hover:border-amber-400 transition-colors flex items-center justify-center text-gray-600 text-xs font-medium"
                  >
                    +{images.length - 4}
                  </button>
                )}
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Image Modal */}
      <ImageModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        images={images}
        currentIndex={currentImageIndex}
        productTitle={title}
        productPrice={price}
        onAddToCart={handleAddToCart}
      />
    </>
  )
}