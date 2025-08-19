// src/pages/ServicesPage.jsx
import React from 'react'
import { motion } from 'framer-motion'
import SectionHeader from '../components/SectionHeader'
import { Check } from 'lucide-react'

function ServicesPage() {
  const services = [
    {
      title: 'Manufaktur Plastik Kustom',
      description: 'Produksi berbagai jenis produk plastik sesuai spesifikasi dan kebutuhan unik Anda. Kami melayani pesanan dalam skala kecil hingga besar.',
      icon: Check,
    },
    {
      title: 'Desain & Prototyping',
      description: 'Bantuan ahli dalam mendesain produk plastik Anda, dari konsep awal hingga prototipe fungsional.',
      icon: Check,
    },
    {
      title: 'Solusi Daur Ulang Plastik',
      description: 'Layanan pengolahan dan daur ulang limbah plastik menjadi bahan baku berkualitas tinggi untuk mengurangi jejak karbon.',
      icon: Check,
    },
    {
      title: 'Injeksi Molding',
      description: 'Teknologi injeksi molding presisi untuk produksi massal komponen plastik dengan toleransi ketat.',
      icon: Check,
    },
    {
      title: 'Ekstrusi Plastik',
      description: 'Produksi profil, pipa, dan lembaran plastik melalui proses ekstrusi yang efisien dan berkualitas.',
      icon: Check,
    },
    {
      title: 'Pengemasan Plastik',
      description: 'Solusi kemasan plastik inovatif dan fungsional untuk berbagai produk, memastikan keamanan dan daya tarik.',
      icon: Check,
    },
  ]

  return (
    <div className="pt-16"> {/* Padding top for fixed navbar */}
      <section className="bg-gradient-to-br from-primary to-secondary text-white py-20 md:py-24">
        <div className="container mx-auto px-4 text-center">
          <motion.h1
            initial={{ y: -50, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.6 }}
            className="text-4xl md:text-5xl font-bold mb-4"
          >
            Layanan Kami
          </motion.h1>
          <motion.p
            initial={{ y: 50, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-lg md:text-xl max-w-3xl mx-auto"
          >
            PLASTIK MOCOR menawarkan berbagai layanan komprehensif untuk memenuhi kebutuhan plastik Anda.
          </motion.p>
        </div>
      </section>

      <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <SectionHeader
            title="Solusi Plastik Terpadu"
            subtitle="Kami menyediakan layanan lengkap mulai dari konsultasi, desain, produksi, hingga daur ulang, semua dengan standar kualitas tertinggi."
          />
          <div className="flex flex-col md:flex-row items-center gap-12 mb-12">
            <motion.div
              initial={{ x: -100, opacity: 0 }}
              whileInView={{ x: 0, opacity: 1 }}
              viewport={{ once: true, amount: 0.5 }}
              transition={{ duration: 0.8 }}
              className="md:w-1/2"
            >
              <img src="/images/services-plastic.svg" alt="Our Services" className="w-full h-auto rounded-lg shadow-lg" />
            </motion.div>
            <motion.div
              initial={{ x: 100, opacity: 0 }}
              whileInView={{ x: 0, opacity: 1 }}
              viewport={{ once: true, amount: 0.5 }}
              transition={{ duration: 0.8 }}
              className="md:w-1/2 text-gray-700 leading-relaxed"
            >
              <p className="mb-4">
                Di PLASTIK MOCOR, kami memahami bahwa setiap proyek memiliki kebutuhan yang unik. Oleh karena itu, kami menawarkan rangkaian layanan yang fleksibel dan dapat disesuaikan untuk memastikan hasil yang optimal. Tim ahli kami siap membantu Anda di setiap langkah, dari ide awal hingga produk jadi.
              </p>
              <p>
                Kami berinvestasi pada teknologi terbaru dan proses produksi yang efisien untuk menjamin kualitas, presisi, dan kecepatan. Komitmen kami terhadap inovasi juga berarti kami terus mencari cara baru untuk meningkatkan produk dan layanan kami, termasuk solusi yang lebih berkelanjutan.
              </p>
            </motion.div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {services.map((service, index) => (
              <motion.div
                key={index}
                initial={{ y: 50, opacity: 0 }}
                whileInView={{ y: 0, opacity: 1 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="bg-gray-50 p-6 rounded-lg shadow-md flex items-start space-x-4"
              >
                <service.icon size={32} className="text-primary flex-shrink-0 mt-1" />
                <div>
                  <h3 className="text-xl font-semibold text-primary mb-2">{service.title}</h3>
                  <p className="text-gray-600">{service.description}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </div>
  )
}

export default ServicesPage