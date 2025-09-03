'use client'
import Link from 'next/link'
import { useCart } from '@/lib/CartContext'

export default function Cart() {
  const { cartItems, updateQuantity, removeFromCart, cartTotal } = useCart()
  
  const tax = cartTotal * 0.08
  const total = cartTotal + tax

  return (
    <div className="min-h-screen bg-gradient-to-br from-amber-50/30 via-white to-slate-50/40">
      {/* Elegant Background Elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-20 right-20 w-96 h-96 bg-amber-400/5 rounded-full blur-3xl"></div>
        <div className="absolute bottom-20 left-20 w-80 h-80 bg-slate-400/3 rounded-full blur-2xl"></div>
      </div>

      <div className="relative pt-24 pb-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Header */}
          <div className="text-center mb-12">
            <div className="inline-flex items-center gap-3 bg-white/80 backdrop-blur-sm border border-amber-200 px-6 py-3 rounded-full shadow-lg mb-6">
              <div className="w-2 h-2 bg-amber-500 rounded-full animate-pulse"></div>
              <span className="text-sm font-bold text-amber-700 tracking-wider uppercase">💎 Your Selection</span>
            </div>
            <h1 className="text-4xl md:text-5xl font-black mb-4">
              <span className="bg-gradient-to-r from-amber-600 via-yellow-500 to-amber-700 bg-clip-text text-transparent">
                Shopping Cart
              </span>
            </h1>
            <p className="text-lg text-slate-600 max-w-2xl mx-auto">
              Curated luxury pieces ready for checkout
            </p>
          </div>

          {cartItems.length === 0 ? (
            <div className="text-center py-20">
              <div className="w-32 h-32 bg-gradient-to-br from-amber-100 to-amber-200 rounded-full flex items-center justify-center mx-auto mb-8">
                <svg className="w-16 h-16 text-amber-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3 3h2l.4 2M7 13h10l4-8H5.4m0 0L7 13m0 0l-2.5 5M7 13l2.5 5m6-5v6a2 2 0 11-4 0v-6m4 0V9a2 2 0 10-4 0v4.01" />
                </svg>
              </div>
              <h2 className="text-3xl font-bold text-slate-800 mb-4">Your cart awaits</h2>
              <p className="text-slate-600 mb-8 max-w-md mx-auto">Discover our exquisite collection of handcrafted jewelry pieces</p>
              <Link href="/products" className="inline-flex items-center gap-3 bg-gradient-to-r from-amber-500 to-yellow-500 text-white px-8 py-4 rounded-xl font-semibold hover:from-amber-600 hover:to-yellow-600 transition-all duration-300 hover:scale-105 shadow-lg">
                <span>Explore Collection</span>
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                </svg>
              </Link>
            </div>
          ) : (
            <div className="grid grid-cols-1 xl:grid-cols-3 gap-8">
              {/* Cart Items */}
              <div className="xl:col-span-2">
                <div className="bg-white/70 backdrop-blur-sm rounded-2xl border border-white/50 shadow-xl p-6 mb-6">
                  <div className="flex items-center justify-between mb-6">
                    <h2 className="text-2xl font-bold text-slate-800">Selected Items</h2>
                    <span className="text-sm text-slate-600 bg-slate-100 px-3 py-1 rounded-full">
                      {cartItems.length} {cartItems.length === 1 ? 'item' : 'items'}
                    </span>
                  </div>
                  
                  <div className="space-y-6">
                    {cartItems.map((item, index) => (
                      <div key={item.id} className={`group relative ${index !== cartItems.length - 1 ? 'border-b border-slate-100 pb-6' : ''}`}>
                        <div className="flex items-start gap-6">
                          {/* Product Image */}
                          <div className="relative">
                            <img 
                              src={item.image} 
                              alt={item.title}
                              className="w-28 h-28 object-cover rounded-xl shadow-md group-hover:shadow-lg transition-shadow duration-300"
                            />
                            <div className="absolute -top-2 -right-2 w-6 h-6 bg-amber-500 text-white text-xs rounded-full flex items-center justify-center font-bold">
                              {item.quantity}
                            </div>
                          </div>
                          
                          {/* Product Details */}
                          <div className="flex-1 min-w-0">
                            <h3 className="text-xl font-semibold text-slate-800 mb-2 group-hover:text-amber-600 transition-colors">
                              {item.title}
                            </h3>
                            <div className="flex items-center justify-between">
                              <div className="text-2xl font-bold bg-gradient-to-r from-amber-600 to-yellow-600 bg-clip-text text-transparent">
                                ${item.price.toLocaleString()}
                              </div>
                              
                              {/* Quantity Controls */}
                              <div className="flex items-center gap-3">
                                <div className="flex items-center bg-slate-50 rounded-xl p-1">
                                  <button 
                                    onClick={() => updateQuantity(item.id, item.quantity - 1)}
                                    className="w-8 h-8 flex items-center justify-center text-slate-600 hover:text-amber-600 hover:bg-white rounded-lg transition-all duration-200"
                                  >
                                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20 12H4" />
                                    </svg>
                                  </button>
                                  <span className="w-8 text-center font-semibold text-slate-800">{item.quantity}</span>
                                  <button 
                                    onClick={() => updateQuantity(item.id, item.quantity + 1)}
                                    className="w-8 h-8 flex items-center justify-center text-slate-600 hover:text-amber-600 hover:bg-white rounded-lg transition-all duration-200"
                                  >
                                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6v6m0 0v6m0-6h6m-6 0H6" />
                                    </svg>
                                  </button>
                                </div>
                                
                                <button 
                                  onClick={() => removeFromCart(item.id)}
                                  className="p-2 text-slate-400 hover:text-red-500 hover:bg-red-50 rounded-lg transition-all duration-200"
                                >
                                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                                  </svg>
                                </button>
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
                
                {/* Continue Shopping */}
                <Link href="/products" className="inline-flex items-center gap-2 text-amber-600 hover:text-amber-700 font-medium transition-colors">
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
                  </svg>
                  Continue Shopping
                </Link>
              </div>

              {/* Order Summary */}
              <div className="xl:col-span-1">
                <div className="bg-white/80 backdrop-blur-sm rounded-2xl border border-white/50 shadow-xl p-8 sticky top-24">
                  <h2 className="text-2xl font-bold text-slate-800 mb-6">Order Summary</h2>
                  
                  <div className="space-y-4 mb-6">
                    <div className="flex justify-between items-center">
                      <span className="text-slate-600">Subtotal</span>
                      <span className="font-semibold text-slate-800">${cartTotal.toLocaleString()}</span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-slate-600">Shipping</span>
                      <div className="flex items-center gap-2">
                        <span className="text-xs bg-green-100 text-green-700 px-2 py-1 rounded-full font-medium">FREE</span>
                        <span className="font-semibold text-green-600">$0</span>
                      </div>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-slate-600">Tax</span>
                      <span className="font-semibold text-slate-800">${tax.toFixed(2)}</span>
                    </div>
                    
                    <div className="border-t border-slate-200 pt-4">
                      <div className="flex justify-between items-center">
                        <span className="text-xl font-bold text-slate-800">Total</span>
                        <span className="text-2xl font-bold bg-gradient-to-r from-amber-600 to-yellow-600 bg-clip-text text-transparent">
                          ${total.toLocaleString()}
                        </span>
                      </div>
                    </div>
                  </div>
                  
                  {/* Security Badge */}
                  <div className="bg-slate-50 rounded-xl p-4 mb-6">
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 bg-green-100 rounded-full flex items-center justify-center">
                        <svg className="w-4 h-4 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                        </svg>
                      </div>
                      <div>
                        <div className="text-sm font-semibold text-slate-800">Secure Checkout</div>
                        <div className="text-xs text-slate-600">SSL encrypted & protected</div>
                      </div>
                    </div>
                  </div>
                  
                  <div className="space-y-3">
                    <button className="w-full bg-gradient-to-r from-amber-500 to-yellow-500 text-white py-4 px-6 rounded-xl font-semibold hover:from-amber-600 hover:to-yellow-600 transition-all duration-300 hover:scale-105 shadow-lg hover:shadow-xl">
                      Proceed to Checkout
                    </button>
                    
                    <button className="w-full border-2 border-amber-200 text-amber-700 py-3 px-6 rounded-xl font-semibold hover:bg-amber-50 hover:border-amber-300 transition-all duration-300">
                      Save for Later
                    </button>
                  </div>
                  
                  {/* Payment Methods */}
                  <div className="mt-6 pt-6 border-t border-slate-200">
                    <div className="text-sm text-slate-600 mb-3">We accept:</div>
                    <div className="flex items-center gap-2">
                      <div className="w-8 h-6 bg-slate-100 rounded flex items-center justify-center text-xs font-bold">💳</div>
                      <div className="w-8 h-6 bg-slate-100 rounded flex items-center justify-center text-xs font-bold">💰</div>
                      <div className="w-8 h-6 bg-slate-100 rounded flex items-center justify-center text-xs font-bold">🏦</div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}