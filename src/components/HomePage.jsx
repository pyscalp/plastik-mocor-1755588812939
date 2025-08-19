// src/pages/HomePage.jsx
import React from 'react'
import { motion } from 'framer-motion'
import HeroSection from '../components/HeroSection'
import SectionHeader from '../components/SectionHeader'
import { Check } from 'lucide-react'

function HomePage() {
  const features = [
    {
      title: 'Kualitas Terjamin',
      description: 'Produk plastik dengan standar kualitas tertinggi, tahan lama dan andal.',
    },
    {
      title: 'Inovasi Berkelanjutan',
      description: 'Mengembangkan solusi plastik ramah lingkungan dan dapat didaur ulang.',
    },
    {
      title: 'Desain Kustom',
      description: 'Fleksibilitas dalam desain dan produksi sesuai kebutuhan spesifik Anda.',
    },
    {
      title: 'Pengiriman Cepat',
      description: 'Sistem logistik efisien untuk memastikan pengiriman tepat waktu.',
    },
  ]

  return (
    <div className="pt-16"> {/* Padding top for fixed navbar */}
      <HeroSection
        title="PLASTIK MOCOR: Inovasi Plastik Terbaik untuk Kebutuhan Anda"
        subtitle="Kami menyediakan solusi plastik berkualitas tinggi, inovatif, dan berkelanjutan untuk berbagai industri."
        imageUrl="/images/hero-plastic.svg"
        buttonText="Lihat Layanan Kami"
        buttonLink="/services"
      />

      <section className="py-16 bg-gray-50">
        <div className="container mx-auto px-4">
          <SectionHeader
            title="Mengapa Memilih PLASTIK MOCOR?"
            subtitle="Kami berkomitmen untuk memberikan produk dan layanan terbaik dengan fokus pada kualitas, inovasi, dan keberlanjutan."
          />
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {features.map((feature, index) => (
              <motion.div
                key={index}
                initial={{ y: 50, opacity: 0 }}
                whileInView={{ y: 0, opacity: 1 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="bg-white p-6 rounded-lg shadow-md text-center"
              >
                <div className="flex justify-center mb-4">
                  <Check size={40} className="text-primary" />
                </div>
                <h3 className="text-xl font-semibold text-primary mb-2">{feature.title}</h3>
                <p className="text-gray-600">{feature.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 bg-white">
        <div className="container mx-auto px-4 text-center">
          <SectionHeader
            title="Siap Memulai Proyek Anda?"
            subtitle="Hubungi kami sekarang untuk konsultasi gratis dan dapatkan solusi plastik terbaik yang disesuaikan dengan kebutuhan Anda."
          />
          <motion.div
            initial={{ y: 50, opacity: 0 }}
            whileInView={{ y: 0, opacity: 1 }}
            viewport={{ once: true, amount: 0.5 }}
            transition={{ duration: 0.6 }}
          >
            <Link
              to="/contact"
              className="inline-block bg-accent hover:bg-purple-700 text-white font-bold py-3 px-8 rounded-full shadow-lg transition-all duration-300 transform hover:scale-105 text-lg"
            >
              Hubungi Kami
            </Link>
          </motion.div>
        </div>
      </section>
    </div>
  )
}

export default HomePage