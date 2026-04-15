import React from 'react';
import { motion } from 'framer-motion';
export function HeroBanner() {
  return (
    <div className="relative w-full h-[400px] md:h-[500px] bg-gray-900 overflow-hidden">
      {/* Background Image */}
      <div
        className="absolute inset-0 bg-cover bg-center"
        style={{
          backgroundImage:
          'url("https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&q=80&w=2000")'
        }} />
      

      {/* Gradient Overlay */}
      <div className="absolute inset-0 bg-gradient-to-r from-primary/90 via-primary/60 to-transparent" />

      {/* Content */}
      <div className="relative h-full flex flex-col justify-center px-6 md:px-12 max-w-7xl mx-auto">
        <motion.div
          initial={{
            opacity: 0,
            y: 20
          }}
          animate={{
            opacity: 1,
            y: 0
          }}
          transition={{
            duration: 0.6
          }}
          className="max-w-2xl text-white">
          
          <span className="inline-block px-3 py-1 bg-danger text-white text-xs font-bold rounded-sm mb-4 tracking-wider uppercase">
            Featured Auction
          </span>
          <h1 className="text-4xl md:text-6xl font-roboto font-bold leading-tight mb-4">
            Prime Real Estate in Nairobi
          </h1>
          <p className="text-lg md:text-xl font-poppins mb-8 text-gray-100">
            Bid on exclusive properties, vehicles, and equipment across Kenya.
            Don't miss out on today's top listings.
          </p>
          <button className="bg-white text-primary px-8 py-3 rounded-md font-inter font-bold hover:bg-gray-100 transition-colors shadow-lg">
            View Auction Details
          </button>
        </motion.div>
      </div>

      {/* Carousel Dots */}
      <div className="absolute bottom-6 left-1/2 -translate-x-1/2 flex space-x-2">
        <div className="w-3 h-3 rounded-full bg-white shadow-md" />
        <div className="w-3 h-3 rounded-full bg-white/50 hover:bg-white/80 cursor-pointer transition-colors" />
        <div className="w-3 h-3 rounded-full bg-white/50 hover:bg-white/80 cursor-pointer transition-colors" />
      </div>
    </div>);

}