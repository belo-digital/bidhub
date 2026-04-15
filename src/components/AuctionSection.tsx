import React from 'react';
import { motion } from 'framer-motion';
import { AuctionCard, AuctionCardProps } from './AuctionCard';
interface AuctionSectionProps {
  title: string;
  items: AuctionCardProps[];
}
export function AuctionSection({ title, items }: AuctionSectionProps) {
  return (
    <motion.section
      initial={{
        opacity: 0,
        y: 20
      }}
      whileInView={{
        opacity: 1,
        y: 0
      }}
      viewport={{
        once: true,
        margin: '-80px'
      }}
      transition={{
        duration: 0.5
      }}
      className="w-full py-10 px-6 md:px-12 max-w-[1400px] mx-auto">
      
      <h2 className="font-roboto font-bold text-3xl md:text-[36px] text-dark mb-8">
        {title}
      </h2>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {items.map((item) =>
        <AuctionCard key={item.id} {...item} />
        )}
      </div>
    </motion.section>);

}