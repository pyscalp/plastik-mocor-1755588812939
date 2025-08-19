// src/pages/GalleryPage.jsx
import React from 'react'
import { motion } from 'framer-motion'
import SectionHeader from '../components/SectionHeader'
import ProductCard from '../components/ProductCard'

function GalleryPage() {
  const products = [
    {
      name: 'Kantong Plastik Daur Ulang',
      image: '/images/product-bag.svg',
      description: 'Kantong belanja ramah lingkungan, kuat, dan dapat digunakan berulang kali.',
    },
    {
      name: 'Botol Minuman PET',
      image: '/images/product-bottle.svg',
      description: 'Botol transparan berkualitas tinggi untuk minuman, aman dan ringan.',
    },
    {
      name: 'Wadah Makanan Segar',
      image: '/images/product-container.svg',
      description: 'Wadah kedap udara untuk menjaga kesegaran makanan lebih lama.',
    },
    {
      name: 'Plastik Film Pertanian',
      image: '/images/product-film.svg',
      description: 'Film mulsa untuk pertanian, meningkatkan hasil panen dan efisiensi air.',
    },
    {
      name: 'Palet Plastik Industri',
      image: '/images/product-pallet.svg',
      description: 'Palet kokoh dan higienis untuk penyimpanan dan transportasi barang.',
    },
    {
      name: 'Pipa PVC Konstruksi',
      image: '/images/product-pipe.svg',
      description: 'Pipa PVC tahan lama untuk instalasi air dan drainase.',
    },
    {
      name: 'Komponen Elektronik',
      image: '/images/product-component.svg',
      description: 'Komponen plastik presisi untuk berbagai perangkat elektronik.',
    },
    {
      name: 'Mainan Anak Aman',
      image: '/images/product-toy.svg',
      description: 'Mainan plastik berkualitas tinggi, bebas BPA, dan aman untuk anak-anak.',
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
            Galeri Produk
          </motion.h1>
          <motion.p
            initial={{ y: 50, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-lg md:text-xl max-w-3xl mx-auto"
          >
            Jelajahi berbagai inovasi produk plastik berkualitas tinggi dari PLASTIK MOCOR.
          </motion.p>
        </div>
      </section>

      <section className="py-16 bg-gray-50">
        <div className="container mx-auto px-4">
          <SectionHeader
            title="Koleksi Produk Unggulan Kami"
            subtitle="Dari kebutuhan sehari-hari hingga solusi industri, kami menghadirkan produk plastik yang fungsional, estetis, dan berkelanjutan."
          />
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
            {products.map((product, index) => (
              <ProductCard
                key={index}
                image={product.image}
                name={product.name}
                description={product.description}
              />
            ))}
          </div>
        </div>
      </section>
    </div>
  )
}

export default GalleryPage