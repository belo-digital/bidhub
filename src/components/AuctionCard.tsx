import React from 'react';
import { Heart, Eye } from 'lucide-react';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
export interface AuctionCardProps {
  id: string;
  title: string;
  location: string;
  imageUrl: string;
  daysLeft: number;
  startDate: string;
  endDate: string;
}
export function AuctionCard({
  id,
  title,
  location,
  imageUrl,
  daysLeft,
  startDate,
  endDate
}: AuctionCardProps) {
  const navigate = useNavigate();
  return (
    <motion.div
      whileHover={{
        y: -2
      }}
      className="flex flex-col group cursor-pointer"
      onClick={() => navigate(`/item/${id}`)}>
      
      {/* Image */}
      <div className="relative w-full aspect-[4/3] bg-gray-200 rounded overflow-hidden">
        <img
          src={imageUrl}
          alt={title}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
        
        <button
          className="absolute top-3 right-3 w-9 h-9 flex items-center justify-center bg-white/60 backdrop-blur-sm rounded-full text-gray-500 hover:text-danger hover:bg-white transition-colors"
          onClick={(e) => {
            e.stopPropagation();
            // Handle favorite
          }}>
          
          <Heart className="w-5 h-5" />
        </button>
      </div>

      {/* Content below image */}
      <div className="pt-3 flex flex-col">
        {/* Days Left */}
        <span className="text-danger font-poppins font-semibold text-sm mb-1">
          {daysLeft} Days Left
        </span>

        {/* Title */}
        <h3 className="font-poppins font-bold text-dark text-[15px] leading-snug mb-1 line-clamp-2">
          {title}
        </h3>

        {/* Location */}
        <p className="text-gray-500 font-poppins text-sm mb-2">{location}</p>

        {/* Dates + Button row */}
        <div className="flex items-end justify-between">
          <div className="text-gray-500 font-poppins text-xs leading-relaxed">
            <p>Start: {startDate}</p>
            <p>End: {endDate}</p>
          </div>

          <button className="flex items-center gap-1.5 bg-dark text-white px-4 py-2 rounded-full font-inter font-medium text-xs hover:bg-gray-800 transition-colors whitespace-nowrap">
            <Eye className="w-3.5 h-3.5" />
            MORE DETAILS
          </button>
        </div>
      </div>
    </motion.div>);

}