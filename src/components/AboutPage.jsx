// src/pages/AboutPage.jsx
import React from 'react'
import { motion } from 'framer-motion'
import SectionHeader from '../components/SectionHeader'

function AboutPage() {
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
            Tentang Kami
          </motion.h1>
          <motion.p
            initial={{ y: 50, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-lg md:text-xl max-w-3xl mx-auto"
          >
            Mengenal lebih dekat PLASTIK MOCOR, visi, misi, dan komitmen kami terhadap inovasi dan keberlanjutan.
          </motion.p>
        </div>
      </section>

      <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <SectionHeader
            title="Siapa Kami?"
            subtitle="PLASTIK MOCOR adalah perusahaan terkemuka dalam industri manufaktur plastik, berdedikasi untuk menyediakan solusi inovatif dan berkualitas tinggi."
          />
          <div className="flex flex-col md:flex-row items-center gap-12">
            <motion.div
              initial={{ x: -100, opacity: 0 }}
              whileInView={{ x: 0, opacity: 1 }}
              viewport={{ once: true, amount: 0.5 }}
              transition={{ duration: 0.8 }}
              className="md:w-1/2"
            >
              <img src="/images/about-plastic.svg" alt="About Us" className="w-full h-auto rounded-lg shadow-lg" />
            </motion.div>
            <motion.div
              initial={{ x: 100, opacity: 0 }}
              whileInView={{ x: 0, opacity: 1 }}
              viewport={{ once: true, amount: 0.5 }}
              transition={{ duration: 0.8 }}
              className="md:w-1/2 text-gray-700 leading-relaxed"
            >
              <p className="mb-4">
                Didirikan dengan semangat inovasi dan komitmen terhadap kualitas, PLASTIK MOCOR telah tumbuh menjadi mitra terpercaya bagi berbagai industri. Kami percaya bahwa plastik, sebagai material serbaguna, memiliki potensi tak terbatas untuk menciptakan solusi yang bermanfaat bagi kehidupan sehari-hari dan industri.
              </p>
              <p className="mb-4">
                Kami mengintegrasikan teknologi canggih dengan keahlian tim profesional untuk menghasilkan produk plastik yang tidak hanya memenuhi, tetapi melampaui ekspektasi pelanggan. Dari bahan baku hingga produk jadi, setiap tahap produksi kami diawasi dengan ketat untuk memastikan standar kualitas tertinggi.
              </p>
              <p>
                Selain itu, kami sangat peduli terhadap dampak lingkungan. PLASTIK MOCOR berkomitmen untuk praktik manufaktur yang berkelanjutan, termasuk penggunaan bahan daur ulang dan pengembangan produk yang lebih ramah lingkungan. Kami berupaya menjadi bagian dari solusi untuk masa depan yang lebih hijau.
              </p>
            </motion.div>
          </div>
        </div>
      </section>

      <section className="py-16 bg-gray-50">
        <div className="container mx-auto px-4">
          <SectionHeader
            title="Visi & Misi Kami"
            subtitle="Mengarahkan langkah kami menuju masa depan yang lebih baik dengan inovasi dan keberlanjutan."
          />
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <motion.div
              initial={{ y: 50, opacity: 0 }}
              whileInView={{ y: 0, opacity: 1 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.6 }}
              className="bg-white p-8 rounded-lg shadow-md"
            >
              <h3 className="text-2xl font-bold text-primary mb-4">Visi</h3>
              <p className="text-gray-700">
                Menjadi pemimpin global dalam industri manufaktur plastik yang inovatif dan berkelanjutan, memberikan nilai tambah bagi pelanggan, karyawan, dan lingkungan.
              </p>
            </motion.div>
            <motion.div
              initial={{ y: 50, opacity: 0 }}
              whileInView={{ y: 0, opacity: 1 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="bg-white p-8 rounded-lg shadow-md"
            >
              <h3 className="text-2xl font-bold text-primary mb-4">Misi</h3>
              <ul className="list-disc list-inside text-gray-700 space-y-2">
                <li>Menghasilkan produk plastik berkualitas tinggi dengan teknologi terkini.</li>
                <li>Mendorong inovasi dalam desain dan material plastik yang ramah lingkungan.</li>
                <li>Membangun kemitraan yang kuat dengan pelanggan berdasarkan kepercayaan dan kepuasan.</li>
                <li>Berkomitmen pada praktik bisnis yang etis dan bertanggung jawab sosial.</li>
              </ul>
            </motion.div>
          </div>
        </div>
      </section>
    </div>
  )
}

export default AboutPage