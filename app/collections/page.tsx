'use client'
import { useState } from 'react'
import ProductCard from '@/components/ProductCard'

export default function Collections() {
  const [expandedCollection, setExpandedCollection] = useState<number | null>(null)

  const collections = [
    {
      id: 1,
      name: "Diamond Collection",
      image: "https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?w=800&h=600&fit=crop&q=80",
      description: "Exquisite diamonds crafted to perfection",
      itemCount: 24,
      products: [
        {
          id: 101,
          images: ["https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?w=800&h=600&fit=crop&q=80", "https://images.unsplash.com/photo-1605100804763-247f67b3557e?w=800&h=600&fit=crop&q=80"],
          title: "Diamond Solitaire Ring",
          description: "Classic 1-carat diamond solitaire in platinum setting",
          price: 5999,
          originalPrice: 7999,
          rating: 5,
          reviews: 128,
          badge: "Diamond Jewelry",
          discount: "25% OFF"
        },
        {
          id: 102,
          images: ["https://images.unsplash.com/photo-1605100804763-247f67b3557e?w=800&h=600&fit=crop&q=80", "https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?w=800&h=600&fit=crop&q=80"],
          title: "Diamond Tennis Bracelet",
          description: "Elegant tennis bracelet with premium diamonds",
          price: 3499,
          rating: 5,
          reviews: 89,
          badge: "Diamond Jewelry"
        }
      ]
    },
    {
      id: 2,
      name: "Gold Jewelry",
      image: "https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?w=800&h=600&fit=crop&q=80",
      description: "Premium gold pieces for every occasion",
      itemCount: 18,
      products: [
        {
          id: 201,
          images: ["https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?w=800&h=600&fit=crop&q=80", "https://images.unsplash.com/photo-1611652022419-a9419f74343d?w=800&h=600&fit=crop&q=80"],
          title: "Gold Chain Necklace",
          description: "18K gold chain with intricate design",
          price: 1299,
          originalPrice: 1599,
          rating: 4,
          reviews: 67,
          badge: "Gold Jewelry",
          discount: "19% OFF"
        },
        {
          id: 202,
          images: ["https://images.unsplash.com/photo-1611652022419-a9419f74343d?w=800&h=600&fit=crop&q=80", "https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?w=800&h=600&fit=crop&q=80"],
          title: "Gold Earrings Set",
          description: "Elegant gold earrings with pearl accents",
          price: 899,
          rating: 5,
          reviews: 45,
          badge: "Gold Jewelry"
        }
      ]
    },
    {
      id: 3,
      name: "Luxury Watches",
      image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRgDTFBnXSPhwkC1hB2RQL6PjRaP8iFj-Li-w&s",
      description: "Swiss crafted timepieces",
      itemCount: 12,
      products: [
        {
          id: 301,
          images: ["https://images.unsplash.com/photo-1594736797933-d0401ba2fe65?w=800&h=600&fit=crop&q=80", "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=800&h=600&fit=crop&q=80"],
          title: "Swiss Luxury Watch",
          description: "Premium Swiss movement with leather strap",
          price: 2999,
          originalPrice: 3999,
          rating: 5,
          reviews: 156,
          badge: "Luxury Watch",
          discount: "25% OFF"
        },
        {
          id: 302,
          images: ["https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=800&h=600&fit=crop&q=80", "https://images.unsplash.com/photo-1594736797933-d0401ba2fe65?w=800&h=600&fit=crop&q=80"],
          title: "Gold Chronograph",
          description: "Precision chronograph with gold case",
          price: 4599,
          rating: 5,
          reviews: 92,
          badge: "Luxury Watch"
        }
      ]
    },
    {
      id: 4,
      name: "Precious Stones",
      image: "https://images.unsplash.com/photo-1617038220319-276d3cfab638?w=800&h=600&fit=crop&q=80",
      description: "Rare gemstones and precious stones",
      itemCount: 15,
      products: [
        {
          id: 401,
          images: ["https://images.unsplash.com/photo-1617038220319-276d3cfab638?w=800&h=600&fit=crop&q=80", "https://images.unsplash.com/photo-1506630448388-4e683c67ddb0?w=800&h=600&fit=crop&q=80"],
          title: "Emerald Ring",
          description: "Natural emerald with diamond accents",
          price: 3299,
          originalPrice: 4299,
          rating: 5,
          reviews: 73,
          badge: "Precious Stone",
          discount: "23% OFF"
        },
        {
          id: 402,
          images: ["https://images.unsplash.com/photo-1506630448388-4e683c67ddb0?w=800&h=600&fit=crop&q=80", "https://images.unsplash.com/photo-1617038220319-276d3cfab638?w=800&h=600&fit=crop&q=80"],
          title: "Sapphire Pendant",
          description: "Blue sapphire pendant in white gold",
          price: 2199,
          rating: 4,
          reviews: 58,
          badge: "Precious Stone"
        }
      ]
    }
  ]

  return (
    <div className="w-full min-h-screen bg-gradient-to-b from-amber-50 to-white">
      <div className="w-full pt-12 xs:pt-16 sm:pt-20 pb-8 xs:pb-12 sm:pb-16">
        <div className="w-full max-w-7xl mx-auto px-2 xs:px-4 sm:px-6 lg:px-8">
          <div className="w-full text-center mb-4 xs:mb-6 sm:mb-8 md:mb-12 lg:mb-16">
            <h1 className="text-lg xs:text-xl sm:text-2xl md:text-3xl lg:text-4xl xl:text-5xl font-bold mb-2 xs:mb-3 sm:mb-4 md:mb-6 bg-gradient-to-r from-amber-600 to-yellow-600 bg-clip-text text-transparent px-1 xs:px-2 sm:px-4">
              Our Collections
            </h1>
            <p className="text-xs xs:text-sm sm:text-base md:text-lg lg:text-xl text-gray-600 max-w-3xl mx-auto px-1 xs:px-2 sm:px-4 leading-relaxed">
              Discover our carefully curated collections of luxury jewelry, each piece telling its own unique story
            </p>
          </div>

          <div className="w-full grid grid-cols-1 xs:grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-2 xs:gap-3 sm:gap-4 md:gap-6 mb-6 xs:mb-8 sm:mb-10 md:mb-12">
            {collections.map((collection) => (
              <div key={collection.id} className="w-full group relative bg-white rounded-lg xs:rounded-xl sm:rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 hover:-translate-y-1 overflow-hidden">
                <div className="w-full relative h-32 xs:h-36 sm:h-40 md:h-48 lg:h-56 xl:h-64 overflow-hidden">
                  <img 
                    src={collection.image}
                    alt={collection.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent"></div>
                  <div className="absolute bottom-1 xs:bottom-2 sm:bottom-3 md:bottom-4 left-1 xs:left-2 sm:left-3 md:left-4 right-1 xs:right-2 sm:right-3 md:right-4 text-white">
                    <h3 className="text-xs xs:text-sm sm:text-base md:text-lg font-bold mb-0.5 xs:mb-1 leading-tight">{collection.name}</h3>
                    <p className="text-white/90 text-xs sm:text-sm mb-1 xs:mb-2 sm:mb-3 line-clamp-2 leading-tight">{collection.description}</p>
                    <div className="flex items-center justify-between gap-1 xs:gap-2">
                      <span className="text-xs bg-white/20 backdrop-blur-sm px-1 xs:px-2 py-0.5 xs:py-1 rounded-full whitespace-nowrap">
                        {collection.itemCount} Items
                      </span>
                      <button 
                        onClick={() => setExpandedCollection(expandedCollection === collection.id ? null : collection.id)}
                        className="bg-amber-600 hover:bg-amber-700 text-white px-1.5 xs:px-2 sm:px-3 md:px-4 py-0.5 xs:py-1 rounded-full text-xs sm:text-sm font-semibold transition-colors duration-200 whitespace-nowrap"
                      >
                        View
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {expandedCollection && (
            <div className="w-full mt-4 xs:mt-6 sm:mt-8 md:mt-12 lg:mt-16 bg-white rounded-lg xs:rounded-xl sm:rounded-2xl md:rounded-3xl shadow-2xl p-2 xs:p-3 sm:p-4 md:p-6 lg:p-8">
              {collections.map((collection) => {
                if (collection.id !== expandedCollection) return null
                
                return (
                  <div key={collection.id} className="w-full">
                    <div className="w-full text-center mb-4 xs:mb-6 sm:mb-8 md:mb-12">
                      <h2 className="text-base xs:text-lg sm:text-xl md:text-2xl lg:text-3xl xl:text-4xl font-bold mb-2 xs:mb-3 sm:mb-4 bg-gradient-to-r from-amber-600 to-yellow-600 bg-clip-text text-transparent">
                        {collection.name}
                      </h2>
                      <p className="text-gray-600 text-xs xs:text-sm sm:text-base md:text-lg">{collection.description}</p>
                    </div>
                    
                    <div className="w-full grid grid-cols-1 lg:grid-cols-2 gap-3 xs:gap-4 sm:gap-6 md:gap-8">
                      {collection.products.map((product) => (
                        <ProductCard
                          key={product.id}
                          id={product.id}
                          images={product.images}
                          title={product.title}
                          description={product.description}
                          price={product.price}
                          originalPrice={product.originalPrice}
                          rating={product.rating}
                          reviews={product.reviews}
                          badge={product.badge}
                          discount={product.discount}
                        />
                      ))}
                    </div>
                    
                    <div className="w-full text-center mt-4 xs:mt-6 sm:mt-8 md:mt-10 lg:mt-12">
                      <button 
                        onClick={() => setExpandedCollection(null)}
                        className="bg-gray-100 text-gray-600 px-4 xs:px-6 sm:px-8 py-1.5 xs:py-2 sm:py-3 rounded-lg xs:rounded-xl sm:rounded-2xl font-semibold hover:bg-gray-200 transition-all duration-300 text-xs xs:text-sm sm:text-base"
                      >
                        Close Collection
                      </button>
                    </div>
                  </div>
                )
              })}
            </div>
          )}
        </div>
      </div>
    </div>
  )
}