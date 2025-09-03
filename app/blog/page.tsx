'use client'
import { useState } from 'react'

export default function BlogPage() {
  const [selectedCategory, setSelectedCategory] = useState('All')
  const [selectedPost, setSelectedPost] = useState(null)

  const blogPosts = [
    {
      id: 1,
      title: "The Art of Modern Jewelry Design",
      excerpt: "Discover how contemporary designers are revolutionizing traditional jewelry craftsmanship with innovative techniques and materials.",
      image: "https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?w=600&h=400&fit=crop&q=90",
      category: "Design",
      date: "Dec 15, 2024",
      readTime: "5 min read"
    },
    {
      id: 2,
      title: "Sustainable Luxury: Lab-Grown Diamonds",
      excerpt: "Explore the future of ethical jewelry with lab-grown diamonds that offer the same beauty without environmental impact.",
      image: "https://images.unsplash.com/photo-1605100804763-247f67b3557e?w=600&h=400&fit=crop&q=90",
      category: "Sustainability",
      date: "Dec 12, 2024",
      readTime: "7 min read"
    },
    {
      id: 3,
      title: "Jewelry Care: Maintaining Your Investment",
      excerpt: "Learn professional tips and techniques to keep your precious jewelry looking brilliant for generations to come.",
      image: "https://images.unsplash.com/photo-1611652022419-a9419f74343d?w=600&h=400&fit=crop&q=90",
      category: "Care",
      date: "Dec 10, 2024",
      readTime: "4 min read"
    },
    {
      id: 4,
      title: "Trending: Minimalist Jewelry Styles",
      excerpt: "Discover why less is more in 2024's jewelry trends, featuring clean lines and geometric designs that make a statement.",
      image: "https://images.unsplash.com/photo-1573408301185-9146fe634ad0?w=600&h=400&fit=crop&q=90",
      category: "Trends",
      date: "Dec 8, 2024",
      readTime: "6 min read"
    },
    {
      id: 5,
      title: "Custom Jewelry: Your Vision, Our Craft",
      excerpt: "From concept to creation, learn about our bespoke jewelry process and how we bring your unique vision to life.",
      image: "https://images.unsplash.com/photo-1617038220319-276d3cfab638?w=600&h=400&fit=crop&q=90",
      category: "Custom",
      date: "Dec 5, 2024",
      readTime: "8 min read"
    },
    {
      id: 6,
      title: "Investment Pieces: Jewelry That Appreciates",
      excerpt: "Understand which jewelry pieces hold their value over time and make smart investment decisions for your collection.",
      image: "https://images.unsplash.com/photo-1506630448388-4e683c67ddb0?w=600&h=400&fit=crop&q=90",
      category: "Investment",
      date: "Dec 3, 2024",
      readTime: "5 min read"
    }
  ]

  const categories = ['All', 'Design', 'Sustainability', 'Care', 'Trends', 'Custom', 'Investment']

  const filteredPosts = selectedCategory === 'All' 
    ? blogPosts 
    : blogPosts.filter(post => post.category === selectedCategory)

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-white">
      {/* Hero Section */}
      <section className="relative py-20 bg-gradient-to-br from-gray-900 via-slate-800 to-black">
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-5xl md:text-6xl font-black text-white mb-6">
            Jewelry <span className="bg-gradient-to-r from-amber-400 to-yellow-400 bg-clip-text text-transparent">Blog</span>
          </h1>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto">
            Discover the latest trends, care tips, and insights from the world of luxury jewelry
          </p>
        </div>
      </section>

      {/* Categories Filter */}
      <section className="py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap justify-center gap-4">
            {categories.map((category) => (
              <button
                key={category}
                onClick={() => setSelectedCategory(category)}
                className={`px-6 py-3 rounded-full font-semibold transition-all duration-300 ${
                  selectedCategory === category
                    ? 'bg-gradient-to-r from-amber-500 to-yellow-500 text-white shadow-lg'
                    : 'bg-white text-gray-700 hover:bg-gray-100 border border-gray-200'
                }`}
              >
                {category}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Blog Posts Grid */}
      <section className="pb-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredPosts.map((post) => (
              <article key={post.id} className="bg-white rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 hover:-translate-y-2 overflow-hidden group">
                <div className="relative overflow-hidden">
                  <img 
                    src={post.image} 
                    alt={post.title}
                    className="w-full h-64 object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                  <div className="absolute top-4 left-4">
                    <span className="bg-gradient-to-r from-amber-500 to-yellow-500 text-white px-3 py-1 rounded-full text-sm font-bold">
                      {post.category}
                    </span>
                  </div>
                </div>

                <div className="p-6">
                  <div className="flex items-center gap-4 text-sm text-gray-500 mb-3">
                    <span>{post.date}</span>
                    <span>•</span>
                    <span>{post.readTime}</span>
                  </div>
                  
                  <h2 className="text-xl font-bold text-gray-900 mb-3 group-hover:text-amber-600 transition-colors">
                    {post.title}
                  </h2>
                  
                  <p className="text-gray-600 mb-4 line-clamp-3">
                    {post.excerpt}
                  </p>
                  
                  <button 
                    onClick={() => setSelectedPost(post)}
                    className="text-amber-600 font-semibold hover:text-amber-700 transition-colors flex items-center gap-2"
                  >
                    Read More
                    <svg className="w-4 h-4 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                    </svg>
                  </button>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Modal */}
      {selectedPost && (
        <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl max-w-4xl w-full max-h-[90vh] overflow-y-auto">
            <div className="relative">
              <img src={selectedPost.image} alt={selectedPost.title} className="w-full h-64 object-cover" />
              <button 
                onClick={() => setSelectedPost(null)}
                className="absolute top-4 right-4 bg-black/50 text-white p-2 rounded-full hover:bg-black/70"
              >
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
            </div>
            <div className="p-8">
              <div className="flex items-center gap-4 text-sm text-gray-500 mb-4">
                <span className="bg-amber-100 text-amber-800 px-3 py-1 rounded-full font-semibold">{selectedPost.category}</span>
                <span>{selectedPost.date}</span>
                <span>•</span>
                <span>{selectedPost.readTime}</span>
              </div>
              <h1 className="text-3xl font-bold text-gray-900 mb-6">{selectedPost.title}</h1>
              <div className="prose max-w-none">
                <p className="text-lg text-gray-700 mb-6">{selectedPost.excerpt}</p>
                <p className="text-gray-700 mb-4">Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris.</p>
                <p className="text-gray-700 mb-4">Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum.</p>
                <p className="text-gray-700">Sed ut perspiciatis unde omnis iste natus error sit voluptatem accusantium doloremque laudantium, totam rem aperiam, eaque ipsa quae ab illo inventore veritatis.</p>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}