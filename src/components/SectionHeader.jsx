import React from 'react'
import { motion } from 'framer-motion'

function SectionHeader({ title, subtitle }) {
  return (
    <motion.div
      initial={{ y: 50, opacity: 0 }}
      whileInView={{ y: 0, opacity: 1 }}
      viewport={{ once: true, amount: 0.5 }}
      transition={{ duration: 0.6 }}
      className="text-center mb-12 px-4"
    >
      <h2 className="text-4xl font-bold text-primary mb-4">{title}</h2>
      <p className="text-lg text-gray-600 max-w-2xl mx-auto">{subtitle}</p>
    </motion.div>
  )
}

export default SectionHeader