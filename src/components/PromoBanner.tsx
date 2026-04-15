import React from 'react';
import { motion } from 'framer-motion';
interface PromoBannerProps {
  title: string;
  subtitle: string;
  buttonText: string;
  align?: 'left' | 'center';
}
export function PromoBanner({
  title,
  subtitle,
  buttonText,
  align = 'center'
}: PromoBannerProps) {
  return (
    <div className="w-full bg-gradient-to-r from-primary to-[#0A4B69] py-16 px-6 md:px-12 my-8">
      <div
        className={`max-w-7xl mx-auto flex flex-col ${align === 'center' ? 'items-center text-center' : 'items-start text-left'}`}>
        
        <motion.h2
          initial={{
            opacity: 0,
            scale: 0.95
          }}
          whileInView={{
            opacity: 1,
            scale: 1
          }}
          viewport={{
            once: true
          }}
          className="font-ribeye text-3xl md:text-5xl text-white mb-4 leading-tight">
          
          {title}
        </motion.h2>
        <motion.p
          initial={{
            opacity: 0
          }}
          whileInView={{
            opacity: 1
          }}
          viewport={{
            once: true
          }}
          transition={{
            delay: 0.2
          }}
          className="font-poppins text-blue-100 text-lg md:text-xl mb-8 max-w-2xl">
          
          {subtitle}
        </motion.p>
        <motion.button
          initial={{
            opacity: 0,
            y: 10
          }}
          whileInView={{
            opacity: 1,
            y: 0
          }}
          viewport={{
            once: true
          }}
          transition={{
            delay: 0.3
          }}
          className="bg-white text-primary px-8 py-3 rounded-md font-inter font-bold hover:bg-gray-100 transition-colors shadow-lg">
          
          {buttonText}
        </motion.button>
      </div>
    </div>);

}