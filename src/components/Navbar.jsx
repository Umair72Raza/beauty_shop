import { useState } from 'react'
import { Link, NavLink } from 'react-router-dom'
import { Menu, X } from 'lucide-react'

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false)

  const navLinks = [
    { name: 'Home', path: '/' },
    { name: 'Services', path: '/services' },
    { name: 'Our Team', path: '/team' },
    { name: 'Gallery', path: '/gallery' },
    { name: 'Book Now', path: '/book' },
    { name: 'Contact', path: '/contact' }
  ]

  return (
    <header className="sticky top-0 z-50 bg-[#F8F6F2]/95 backdrop-blur-sm border-b border-salon-stone/40 transition-all duration-300">
      <div className="max-w-7xl mx-auto px-6 md:px-12 h-20 flex items-center justify-between">
        {/* Brand Logo */}
        <Link 
          to="/" 
          className="font-serif text-lg md:text-xl tracking-mega uppercase text-salon-charcoal hover:opacity-85 transition-opacity duration-300"
          onClick={() => setIsOpen(false)}
        >
          Studio Bloom
        </Link>

        {/* Desktop Navigation */}
        <nav className="hidden md:flex items-center space-x-8 lg:space-x-12">
          {navLinks.map((link) => (
            <NavLink
              key={link.name}
              to={link.path}
              className={({ isActive }) => 
                `text-xs uppercase tracking-widest link-elegant font-medium ${
                  isActive ? 'active text-salon-charcoal' : 'text-salon-charcoal/70'
                }`
              }
            >
              {link.name}
            </NavLink>
          ))}
        </nav>

        {/* Mobile Menu Button */}
        <button
          onClick={() => setIsOpen(!isOpen)}
          className="md:hidden text-salon-charcoal p-1 focus:outline-none focus:ring-1 focus:ring-salon-stone rounded-sm transition-colors duration-300"
          aria-label="Toggle menu"
          aria-expanded={isOpen}
        >
          {isOpen ? <X size={20} strokeWidth={1.5} /> : <Menu size={20} strokeWidth={1.5} />}
        </button>
      </div>

      {/* Mobile Drawer Menu */}
      <div
        className={`fixed inset-0 top-20 z-40 bg-salon-cream md:hidden transition-all duration-500 ease-in-out border-t border-salon-stone/30 ${
          isOpen ? 'opacity-100 translate-y-0 visible' : 'opacity-0 -translate-y-4 invisible pointer-events-none'
        }`}
      >
        <nav className="flex flex-col items-center justify-center space-y-8 h-[70vh] px-6">
          {navLinks.map((link) => (
            <NavLink
              key={link.name}
              to={link.path}
              onClick={() => setIsOpen(false)}
              className={({ isActive }) =>
                `text-sm uppercase tracking-mega font-medium transition-all duration-300 hover:text-salon-olive ${
                  isActive ? 'text-salon-charcoal border-b border-salon-charcoal' : 'text-salon-charcoal/70'
                }`
              }
            >
              {link.name}
            </NavLink>
          ))}
        </nav>
      </div>
    </header>
  )
}
