'use client'
import { useState, useEffect } from 'react'
import { useCart } from '@/lib/CartContext'

export default function Boutique() {
  const { addToCart } = useCart()
  const [notification, setNotification] = useState('')
  const [hoveredCard, setHoveredCard] = useState<number | null>(null)

  const boutiqueItems = [
    {
      id: 1,
      title: "Diamond Necklace",
      price: 2999,
      image: "https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?w=500&h=500&fit=crop&q=95",
      category: "Luxury",
      description: "Exquisite diamond necklace with premium craftsmanship"
    },
    {
      id: 2,
      title: "Gold Bracelet",
      price: 1599,
      image: "https://images.unsplash.com/photo-1617038220319-276d3cfab638?w=500&h=500&fit=crop&q=95",
      category: "Classic",
      description: "Elegant gold bracelet perfect for any occasion"
    },
    {
      id: 3,
      title: "Pearl Earrings",
      price: 899,
      image: "https://images.unsplash.com/photo-1573408301185-9146fe634ad0?w=500&h=500&fit=crop&q=95",
      category: "Elegant",
      description: "Timeless pearl earrings with sophisticated design"
    },
    {
      id: 4,
      title: "Silver Ring",
      price: 599,
      image: "https://images.unsplash.com/photo-1605100804763-247f67b3557e?w=500&h=500&fit=crop&q=95",
      category: "Modern",
      description: "Contemporary silver ring with minimalist appeal"
    },
    {
      id: 5,
      title: "Sapphire Pendant",
      price: 1899,
      image: "https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?w=500&h=500&fit=crop&q=95",
      category: "Premium",
      description: "Stunning sapphire pendant with royal elegance"
    },
    {
      id: 6,
      title: "Rose Gold Watch",
      price: 3299,
      image: "https://images.unsplash.com/photo-1524592094714-0f0654e20314?w=500&h=500&fit=crop&q=95",
      category: "Luxury",
      description: "Premium rose gold watch with Swiss movement"
    }
  ]

  const handleAddToCart = (item: any) => {
    addToCart(item)
    setNotification(`${item.title} added to cart!`)
    setTimeout(() => setNotification(''), 3000)
  }

  return (
    <div className="min-h-screen pt-20 pb-16 bg-gradient-to-br from-gray-50 via-white to-gray-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <h1 className="text-4xl md:text-6xl font-bold bg-gradient-to-r from-amber-600 via-yellow-600 to-black bg-clip-text text-transparent mb-4">
            Boutique Collection
          </h1>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Discover our curated selection of premium jewelry and accessories
          </p>
        </div>

        {/* Products Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {boutiqueItems.map((item) => (
            <div 
              key={item.id}
              className="group relative bg-white rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-500 overflow-hidden border border-gray-100"
              onMouseEnter={() => setHoveredCard(item.id)}
              onMouseLeave={() => setHoveredCard(null)}
            >
              {/* Category Badge */}
              <div className="absolute top-4 left-4 z-10">
                <span className="px-3 py-1 text-xs font-semibold bg-gradient-to-r from-amber-500 to-yellow-500 text-white rounded-full">
                  {item.category}
                </span>
              </div>

              {/* Image */}
              <div className="relative overflow-hidden">
                <div className="aspect-square">
                  <img 
                    src={item.image} 
                    alt={item.title}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/20 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                </div>
              </div>

              {/* Content */}
              <div className="p-6">
                <h3 className="text-xl font-bold text-gray-800 mb-2 group-hover:text-amber-600 transition-colors">
                  {item.title}
                </h3>
                <p className="text-sm text-gray-600 mb-4">
                  {item.description}
                </p>
                
                <div className="flex items-center justify-between mb-4">
                  <div>
                    <p className="text-2xl font-bold bg-gradient-to-r from-amber-600 to-yellow-600 bg-clip-text text-transparent">
                      ${item.price.toLocaleString()}
                    </p>
                    <p className="text-xs text-gray-500">Free shipping</p>
                  </div>
                </div>

                {/* Add to Cart Button */}
                <button 
                  onClick={() => handleAddToCart(item)}
                  className="w-full py-3 px-6 rounded-xl font-semibold text-white bg-gradient-to-r from-amber-500 via-yellow-500 to-black hover:from-amber-600 hover:via-yellow-600 hover:to-gray-800 transform hover:scale-105 transition-all duration-300 shadow-lg hover:shadow-xl"
                >
                  <span className="flex items-center justify-center space-x-2">
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 3h2l.4 2M7 13h10l4-8H5.4m0 0L7 13m0 0l-2.5 5M7 13l2.5 5m6-5v6a2 2 0 11-4 0v-6m4 0V9a2 2 0 10-4 0v4.01" />
                    </svg>
                    <span>Add to Cart</span>
                  </span>
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* CTA Section */}
        <div className="text-center mt-20">
          <div className="bg-white/80 backdrop-blur-sm rounded-3xl p-8 border border-gray-200 shadow-xl">
            <h2 className="text-3xl font-bold bg-gradient-to-r from-amber-600 to-yellow-600 bg-clip-text text-transparent mb-4">
              Can't find what you're looking for?
            </h2>
            <p className="text-gray-600 mb-6 max-w-md mx-auto">
              Our expert jewelers can create custom pieces tailored to your unique style.
            </p>
            <button className="bg-gradient-to-r from-amber-500 to-yellow-500 hover:from-amber-600 hover:to-yellow-600 text-white px-8 py-3 rounded-xl font-semibold transform hover:scale-105 transition-all duration-300 shadow-lg">
              Contact Our Designers
            </button>
          </div>
        </div>
      </div>

      {/* Notification */}
      {notification && (
        <div className="fixed top-24 right-4 z-50 animate-pulse">
          <div className="bg-gradient-to-r from-green-500 to-emerald-500 text-white px-6 py-4 rounded-xl shadow-2xl">
            <div className="flex items-center space-x-3">
              <div className="w-6 h-6 bg-white/20 rounded-full flex items-center justify-center">
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                </svg>
              </div>
              <span className="font-medium">{notification}</span>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}