import './globals.css'
import { Inter } from 'next/font/google'
import Navbar from '@/components/Navbar'
import Footer from '@/components/Footer'
import { CartProvider } from '@/lib/CartContext'

const inter = Inter({ subsets: ['latin'] })

export const metadata = {
  title: 'Luxury Jewelry Collection',
  description: 'Exquisite handcrafted jewelry for the discerning connoisseur',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body className={`${inter.className} bg-gradient-to-br from-neutral-50 via-white to-primary-50/30 min-h-screen antialiased`}>
        <CartProvider>
          <Navbar />
          <main className="min-h-screen relative">
            <div className="absolute inset-0 bg-gradient-to-br from-primary-50/40 via-transparent to-accent-50/20 pointer-events-none" />
            <div className="relative z-10">
              {children}
            </div>
          </main>
          <Footer />
        </CartProvider>
      </body>
    </html>
  )
}