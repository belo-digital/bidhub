import React from 'react';
import {
  Mail,
  Phone,
  MapPin,
  Facebook,
  Twitter,
  Instagram,
  Linkedin } from
'lucide-react';
export function Footer() {
  return (
    <footer className="bg-primary text-white pt-16 pb-8 px-6 md:px-12 mt-12">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 mb-12">
        {/* Contact Info */}
        <div>
          <h3 className="font-roboto font-bold text-2xl mb-6">BidHub</h3>
          <p className="font-poppins text-blue-100 text-sm mb-6 leading-relaxed">
            Kenya's premier online auction platform for properties, vehicles,
            and industrial equipment.
          </p>
          <div className="space-y-3 font-inter text-sm text-blue-50">
            <div className="flex items-center">
              <MapPin className="w-4 h-4 mr-3 text-blue-300" />
              Nairobi, Kenya
            </div>
            <div className="flex items-center">
              <Phone className="w-4 h-4 mr-3 text-blue-300" />
              +254 700 000 000
            </div>
            <div className="flex items-center">
              <Mail className="w-4 h-4 mr-3 text-blue-300" />
              support@bidhub.co.ke
            </div>
          </div>
        </div>

        {/* Quick Links */}
        <div>
          <h4 className="font-roboto font-bold text-lg mb-6">Quick Links</h4>
          <ul className="space-y-3 font-inter text-sm text-blue-100">
            <li>
              <a href="#" className="hover:text-white transition-colors">
                Live Auctions
              </a>
            </li>
            <li>
              <a href="#" className="hover:text-white transition-colors">
                Upcoming Auctions
              </a>
            </li>
            <li>
              <a href="#" className="hover:text-white transition-colors">
                Past Results
              </a>
            </li>
            <li>
              <a href="#" className="hover:text-white transition-colors">
                How to Bid
              </a>
            </li>
            <li>
              <a href="#" className="hover:text-white transition-colors">
                Sell with Us
              </a>
            </li>
          </ul>
        </div>

        {/* Legal */}
        <div>
          <h4 className="font-roboto font-bold text-lg mb-6">Legal</h4>
          <ul className="space-y-3 font-inter text-sm text-blue-100">
            <li>
              <a href="#" className="hover:text-white transition-colors">
                Terms & Conditions
              </a>
            </li>
            <li>
              <a href="#" className="hover:text-white transition-colors">
                Privacy Policy
              </a>
            </li>
            <li>
              <a href="#" className="hover:text-white transition-colors">
                Auction Rules
              </a>
            </li>
            <li>
              <a href="#" className="hover:text-white transition-colors">
                Buyer's Premium
              </a>
            </li>
            <li>
              <a href="#" className="hover:text-white transition-colors">
                FAQs
              </a>
            </li>
          </ul>
        </div>

        {/* Newsletter */}
        <div>
          <h4 className="font-roboto font-bold text-lg mb-6">Newsletter</h4>
          <p className="font-inter text-sm text-blue-100 mb-4">
            Subscribe to get updates on new listings and upcoming auctions.
          </p>
          <form className="flex flex-col space-y-3">
            <input
              type="email"
              placeholder="Enter your email"
              className="px-4 py-2 rounded text-dark font-inter text-sm focus:outline-none focus:ring-2 focus:ring-blue-300" />
            
            <button
              type="submit"
              className="bg-dark text-white px-4 py-2 rounded font-inter font-medium text-sm hover:bg-gray-800 transition-colors">
              
              Subscribe
            </button>
          </form>

          <div className="flex space-x-4 mt-8">
            <a
              href="#"
              className="text-blue-200 hover:text-white transition-colors">
              
              <Facebook className="w-5 h-5" />
            </a>
            <a
              href="#"
              className="text-blue-200 hover:text-white transition-colors">
              
              <Twitter className="w-5 h-5" />
            </a>
            <a
              href="#"
              className="text-blue-200 hover:text-white transition-colors">
              
              <Instagram className="w-5 h-5" />
            </a>
            <a
              href="#"
              className="text-blue-200 hover:text-white transition-colors">
              
              <Linkedin className="w-5 h-5" />
            </a>
          </div>
        </div>
      </div>

      {/* Copyright */}
      <div className="border-t border-blue-800/50 pt-8 mt-8 text-center font-inter text-sm text-blue-200">
        <p>&copy; {new Date().getFullYear()} BidHub. All rights reserved.</p>
      </div>
    </footer>);

}