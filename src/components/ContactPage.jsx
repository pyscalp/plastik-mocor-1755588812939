// src/pages/ContactPage.jsx
import React from 'react'
import { motion } from 'framer-motion'
import SectionHeader from '../components/SectionHeader'
import { Mail, Phone, MapPin } from 'lucide-react'
import { useForm } from 'react-hook-form'
import toast from 'react-hot-toast'

function ContactPage() {
  const { register, handleSubmit, reset, formState: { errors } } = useForm()

  const onSubmit = (data) => {
    console.log(data)
    toast.success('Pesan Anda telah terkirim! Kami akan segera menghubungi Anda.')
    reset()
  }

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
            Hubungi Kami
          </motion.h1>
          <motion.p
            initial={{ y: 50, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-lg md:text-xl max-w-3xl mx-auto"
          >
            Kami siap membantu Anda. Jangan ragu untuk menghubungi kami melalui formulir atau informasi kontak di bawah ini.
          </motion.p>
        </div>
      </section>

      <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <SectionHeader
            title="Mari Berkolaborasi"
            subtitle="Apakah Anda memiliki pertanyaan, proyek baru, atau ingin berdiskusi lebih lanjut? Kami menantikan pesan Anda."
          />
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            <motion.div
              initial={{ x: -100, opacity: 0 }}
              whileInView={{ x: 0, opacity: 1 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.8 }}
              className="bg-gray-50 p-8 rounded-lg shadow-md"
            >
              <h3 className="text-2xl font-bold text-primary mb-6">Kirim Pesan kepada Kami</h3>
              <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
                <div>
                  <label htmlFor="name" className="block text-gray-700 text-sm font-bold mb-2">Nama Lengkap</label>
                  <input
                    type="text"
                    id="name"
                    {...register('name', { required: 'Nama lengkap wajib diisi' })}
                    className={`shadow appearance-none border rounded w-full py-3 px-4 text-gray-700 leading-tight focus:outline-none focus:ring-2 focus:ring-primary ${errors.name ? 'border-red-500' : ''}`}
                    placeholder="Nama Anda"
                  />
                  {errors.name && <p className="text-red-500 text-xs italic mt-1">{errors.name.message}</p>}
                </div>
                <div>
                  <label htmlFor="email" className="block text-gray-700 text-sm font-bold mb-2">Email</label>
                  <input
                    type="email"
                    id="email"
                    {...register('email', {
                      required: 'Email wajib diisi',
                      pattern: {
                        value: /^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i,
                        message: 'Alamat email tidak valid'
                      }
                    })}
                    className={`shadow appearance-none border rounded w-full py-3 px-4 text-gray-700 leading-tight focus:outline-none focus:ring-2 focus:ring-primary ${errors.email ? 'border-red-500' : ''}`}
                    placeholder="email@contoh.com"
                  />
                  {errors.email && <p className="text-red-500 text-xs italic mt-1">{errors.email.message}</p>}
                </div>
                <div>
                  <label htmlFor="subject" className="block text-gray-700 text-sm font-bold mb-2">Subjek</label>
                  <input
                    type="text"
                    id="subject"
                    {...register('subject', { required: 'Subjek wajib diisi' })}
                    className={`shadow appearance-none border rounded w-full py-3 px-4 text-gray-700 leading-tight focus:outline-none focus:ring-2 focus:ring-primary ${errors.subject ? 'border-red-500' : ''}`}
                    placeholder="Subjek pesan Anda"
                  />
                  {errors.subject && <p className="text-red-500 text-xs italic mt-1">{errors.subject.message}</p>}
                </div>
                <div>
                  <label htmlFor="message" className="block text-gray-700 text-sm font-bold mb-2">Pesan Anda</label>
                  <textarea
                    id="message"
                    rows="5"
                    {...register('message', { required: 'Pesan wajib diisi' })}
                    className={`shadow appearance-none border rounded w-full py-3 px-4 text-gray-700 leading-tight focus:outline-none focus:ring-2 focus:ring-primary ${errors.message ? 'border-red-500' : ''}`}
                    placeholder="Tulis pesan Anda di sini..."
                  ></textarea>
                  {errors.message && <p className="text-red-500 text-xs italic mt-1">{errors.message.message}</p>}
                </div>
                <button
                  type="submit"
                  className="bg-accent hover:bg-purple-700 text-white font-bold py-3 px-6 rounded-full shadow-lg transition-all duration-300 transform hover:scale-105"
                >
                  Kirim Pesan
                </button>
              </form>
            </motion.div>

            <motion.div
              initial={{ x: 100, opacity: 0 }}
              whileInView={{ x: 0, opacity: 1 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.8 }}
              className="bg-gray-50 p-8 rounded-lg shadow-md"
            >
              <h3 className="text-2xl font-bold text-primary mb-6">Informasi Kontak</h3>
              <div className="space-y-6 text-gray-700">
                <div className="flex items-center space-x-4">
                  <Mail size={28} className="text-secondary" />
                  <div>
                    <p className="font-semibold">Email Kami:</p>
                    <p>info@plastikmocor.com</p>
                  </div>
                </div>
                <div className="flex items-center space-x-4">
                  <Phone size={28} className="text-secondary" />
                  <div>
                    <p className="font-semibold">Telepon Kami:</p>
                    <p>+62 812 3456 7890</p>
                  </div>
                </div>
                <div className="flex items-start space-x-4">
                  <MapPin size={28} className="text-secondary flex-shrink-0" />
                  <div>
                    <p className="font-semibold">Alamat Kami:</p>
                    <p>Jl. Industri Plastik No. 123</p>
                    <p>Kecamatan Plastik Jaya, Kota Mocor</p>
                    <p>Jakarta, 12345, Indonesia</p>
                  </div>
                </div>
                <div className="mt-8">
                  <h4 className="text-xl font-bold text-primary mb-4">Jam Operasional</h4>
                  <p>Senin - Jumat: 08:00 - 17:00 WIB</p>
                  <p>Sabtu: 08:00 - 12:00 WIB</p>
                  <p>Minggu: Tutup</p>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>
      <Toaster /> {/* Add Toaster for react-hot-toast messages */}
    </div>
  )
}

export default ContactPage