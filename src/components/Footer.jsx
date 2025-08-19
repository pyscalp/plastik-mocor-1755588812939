import React from 'react'
import { Mail, Phone, MapPin } from 'lucide-react'

function Footer() {
  return (
    <footer className="bg-secondary text-white p-8 mt-12">
      <div className="container mx-auto grid grid-cols-1 md:grid-cols-3 gap-8">
        <div className="flex flex-col items-center md:items-start">
          <h3 className="text-xl font-bold mb-4">PLASTIK MOCOR</h3>
          <p className="text-center md:text-left">Solusi plastik inovatif dan berkelanjutan untuk masa depan yang lebih baik.</p>
        </div>

        <div className="flex flex-col items-center md:items-start">
          <h3 className="text-xl font-bold mb-4">Kontak Kami</h3>
          <ul className="space-y-2">
            <li className="flex items-center space-x-2">
              <Mail size={20} />
              <span>info@plastikmocor.com</span>
            </li>
            <li className="flex items-center space-x-2">
              <Phone size={20} />
              <span>+62 812 3456 7890</span>
            </li>
            <li className="flex items-center space-x-2">
              <MapPin size={20} />
              <span>Jl. Industri Plastik No. 123, Jakarta, Indonesia</span>
            </li>
          </ul>
        </div>

        <div className="flex flex-col items-center md:items-start">
          <h3 className="text-xl font-bold mb-4">Tautan Cepat</h3>
          <ul className="space-y-2">
            <li><Link to="/" className="hover:text-accent transition-colors duration-300">Beranda</Link></li>
            <li><Link to="/about" className="hover:text-accent transition-colors duration-300">Tentang Kami</Link></li>
            <li><Link to="/services" className="hover:text-accent transition-colors duration-300">Layanan</Link></li>
            <li><Link to="/gallery" className="hover:text-accent transition-colors duration-300">Galeri</Link></li>
            <li><Link to="/contact" className="hover:text-accent transition-colors duration-300">Kontak</Link></li>
          </ul>
        </div>
      </div>
      <div className="border-t border-indigo-600 mt-8 pt-6 text-center text-sm">
        &copy; {new Date().getFullYear()} PLASTIK MOCOR. All rights reserved.
      </div>
    </footer>
  )
}

export default Footer