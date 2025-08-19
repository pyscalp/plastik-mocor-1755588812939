import React, { useState } from 'react'
import { Link } from 'react-router-dom'
import { Menu, X, Home, User, Package, Image, Mail } from 'lucide-react'
import { motion } from 'framer-motion'

function Navbar() {
  const [isOpen, setIsOpen] = useState(false)

  const navLinks = [
    { name: 'Beranda', path: '/', icon: Home },
    { name: 'Tentang Kami', path: '/about', icon: User },
    { name: 'Layanan', path: '/services', icon: Package },
    { name: 'Galeri', path: '/gallery', icon: Image },
    { name: 'Kontak', path: '/contact', icon: Mail },
  ]

  return (
    <motion.nav
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ type: 'spring', stiffness: 120, damping: 14 }}
      className="bg-primary text-white p-4 shadow-lg fixed w-full z-50"
    >
      <div className="container mx-auto flex justify-between items-center">
        <Link to="/" className="text-2xl font-bold text-white hover:text-accent transition-colors duration-300">
          PLASTIK MOCOR
        </Link>

        <div className="hidden md:flex space-x-6">
          {navLinks.map((link) => (
            <Link
              key={link.name}
              to={link.path}
              className="flex items-center space-x-1 text-white hover:text-accent transition-colors duration-300 font-medium"
            >
              <link.icon size={18} />
              <span>{link.name}</span>
            </Link>
          ))}
        </div>

        <div className="md:hidden">
          <button onClick={() => setIsOpen(!isOpen)} className="text-white focus:outline-none">
            {isOpen ? <X size={28} /> : <Menu size={28} />}
          </button>
        </div>
      </div>

      {isOpen && (
        <motion.div
          initial={{ opacity: 0, height: 0 }}
          animate={{ opacity: 1, height: 'auto' }}
          exit={{ opacity: 0, height: 0 }}
          transition={{ duration: 0.3 }}
          className="md:hidden bg-primary pb-4"
        >
          <div className="flex flex-col items-center space-y-4 pt-4">
            {navLinks.map((link) => (
              <Link
                key={link.name}
                to={link.path}
                onClick={() => setIsOpen(false)}
                className="flex items-center space-x-2 text-white hover:text-accent transition-colors duration-300 text-lg font-medium w-full text-center py-2"
              >
                <link.icon size={20} />
                <span>{link.name}</span>
              </Link>
            ))}
          </div>
        </motion.div>
      )}
    </motion.nav>
  )
}

export default Navbar