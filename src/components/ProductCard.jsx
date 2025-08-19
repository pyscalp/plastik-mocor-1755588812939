import React from 'react'
import { motion } from 'framer-motion'

function ProductCard({ image, name, description }) {
  return (
    <motion.div
      initial={{ scale: 0.9, opacity: 0 }}
      whileInView={{ scale: 1, opacity: 1 }}
      viewport={{ once: true, amount: 0.3 }}
      transition={{ duration: 0.5 }}
      className="bg-white rounded-lg shadow-lg overflow-hidden transform hover:scale-105 transition-transform duration-300 ease-in-out"
    >
      <img src={image} alt={name} className="w-full h-48 object-contain p-4 bg-gray-50" />
      <div className="p-6">
        <h3 className="text-xl font-semibold text-primary mb-2">{name}</h3>
        <p className="text-gray-600 text-sm">{description}</p>
      </div>
    </motion.div>
  )
}

export default ProductCard