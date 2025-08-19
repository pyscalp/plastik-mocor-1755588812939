import React from 'react'
import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'

function HeroSection({ title, subtitle, imageUrl, buttonText, buttonLink }) {
  return (
    <section className="relative bg-gradient-to-br from-primary to-secondary text-white py-20 md:py-32 overflow-hidden">
      <div className="container mx-auto flex flex-col md:flex-row items-center justify-between px-4">
        <motion.div
          initial={{ x: -100, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="md:w-1/2 text-center md:text-left mb-10 md:mb-0"
        >
          <h1 className="text-4xl md:text-6xl font-extrabold leading-tight mb-4">
            {title}
          </h1>
          <p className="text-lg md:text-xl mb-8">
            {subtitle}
          </p>
          {buttonText && buttonLink && (
            <Link
              to={buttonLink}
              className="inline-block bg-accent hover:bg-purple-700 text-white font-bold py-3 px-8 rounded-full shadow-lg transition-all duration-300 transform hover:scale-105"
            >
              {buttonText}
            </Link>
          )}
        </motion.div>
        <motion.div
          initial={{ x: 100, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="md:w-1/2 flex justify-center"
        >
          <img src={imageUrl} alt="Hero Image" className="max-w-full h-auto w-80 md:w-96" />
        </motion.div>
      </div>
    </section>
  )
}

export default HeroSection