'use client'
import { useState, useEffect } from 'react'
import Link from 'next/link'
import { Menu, X, ShoppingCart } from 'lucide-react'
import { navLinks } from '@/lib/data'
import { useCart } from '@/context/CartContext'

export default function Header() {
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  
  // Get cart data
  const { cart } = useCart()

  // Calculate total quantity for the badge
  const cartItemCount = cart.reduce((total, item) => total + item.quantity, 0)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20)
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <header className={`fixed top-0 inset-x-0 z-50 transition-all ${scrolled ? 'bg-black/90 backdrop-blur-md py-3' : 'bg-transparent py-5'}`}>
      <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">
        <a href="#home" className="text-2xl font-bold text-white tracking-tight">
          Lex<span className="text-amber-400">Media</span>
        </a>
        
        {/* Desktop Nav */}
        <nav className="hidden md:flex items-center gap-8">
          {navLinks.map(l => (
            <a key={l.href} href={l.href} className="text-white/80 hover:text-amber-400 text-sm font-medium transition">
              {l.label}
            </a>
          ))}
        </nav>

        {/* Cart & Mobile Menu Toggle */}
        <div className="flex items-center gap-4">
          <Link 
            href="/cart" 
            className="relative p-2 text-white hover:text-amber-400 transition-colors flex items-center"
          >
            <ShoppingCart size={24} />
            {cartItemCount > 0 && (
              <span className="absolute top-0 right-0 -mt-1 -mr-1 flex h-5 w-5 items-center justify-center rounded-full bg-amber-400 text-xs font-bold text-black">
                {cartItemCount}
              </span>
            )}
          </Link>

          <button onClick={() => setOpen(!open)} className="md:hidden text-white">
            {open ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      {/* Mobile Nav */}
      {open && (
        <nav className="md:hidden bg-black/95 px-6 py-4 flex flex-col gap-4 border-b border-white/10">
          {navLinks.map(l => (
            <a key={l.href} href={l.href} onClick={() => setOpen(false)} className="text-white/80 hover:text-amber-400">
              {l.label}
            </a>
          ))}
        </nav>
      )}
    </header>
  )
}