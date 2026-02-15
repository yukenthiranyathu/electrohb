// components/Footer.tsx
import React from 'react';
import Link from 'next/link';
import { 
  FaBolt,
  FaGlobe,
  FaShareAlt,
  FaYoutube,
  FaMapMarkerAlt,
  FaPhone,
  FaEnvelope,
  FaClock
} from 'react-icons/fa';
import { FiMapPin, FiPhone, FiMail, FiClock } from 'react-icons/fi';

const Footer: React.FC = () => {

  return (
    <footer className="bg-[#0f172a] text-white mt-16 sm:mt-20 pt-12 sm:pt-16 pb-6 sm:pb-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Main Footer Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 sm:gap-10 lg:gap-12 border-b border-white/10 pb-12 sm:pb-16">
          {/* Company Info */}
          <div className="space-y-4 sm:space-y-6 col-span-1 sm:col-span-2 lg:col-span-1">
            <div className="flex items-center gap-2">
              <div className="bg-[#2bee6c] p-1.5 sm:p-2 rounded-lg">
                <FaBolt className="text-[#0f172a] text-xl sm:text-2xl" />
              </div>
              <h2 className="text-xl sm:text-2xl font-black tracking-tighter uppercase italic">
                Electro<span className="text-[#2bee6c] not-italic">Hub</span>
              </h2>
            </div>
            <p className="text-gray-400 text-xs sm:text-sm leading-relaxed">
              Your ultimate destination for cutting-edge technology and premium electronics. We bridge the gap between human imagination and digital reality.
            </p>
            <div className="flex gap-3 sm:gap-4">
              <Link href="#" className="w-8 h-8 sm:w-9 sm:h-9 md:w-10 md:h-10 rounded-full bg-white/5 flex items-center justify-center hover:bg-[#2bee6c] hover:text-[#0f172a] transition-all">
                <FaGlobe className="text-base sm:text-lg" />
              </Link>
              <Link href="#" className="w-8 h-8 sm:w-9 sm:h-9 md:w-10 md:h-10 rounded-full bg-white/5 flex items-center justify-center hover:bg-[#2bee6c] hover:text-[#0f172a] transition-all">
                <FaShareAlt className="text-base sm:text-lg" />
              </Link>
              <Link href="#" className="w-8 h-8 sm:w-9 sm:h-9 md:w-10 md:h-10 rounded-full bg-white/5 flex items-center justify-center hover:bg-[#2bee6c] hover:text-[#0f172a] transition-all">
                <FaYoutube className="text-base sm:text-lg" />
              </Link>
            </div>
          </div>

          {/* Shop Categories */}
          <div className="space-y-3 sm:space-y-4">
            <h4 className="text-xs sm:text-sm font-black uppercase tracking-widest text-[#2bee6c]">Shop Categories</h4>
            <ul className="space-y-2 sm:space-y-3 text-xs sm:text-sm text-gray-400">
              <li><Link href="#" className="hover:text-[#2bee6c] transition-colors">Smartphones & Tablets</Link></li>
              <li><Link href="#" className="hover:text-[#2bee6c] transition-colors">Laptops & Desktops</Link></li>
              <li><Link href="#" className="hover:text-[#2bee6c] transition-colors">Smart Home & IoT</Link></li>
              <li><Link href="#" className="hover:text-[#2bee6c] transition-colors">Audio & Headphones</Link></li>
              <li><Link href="#" className="hover:text-[#2bee6c] transition-colors">Wearable Tech</Link></li>
            </ul>
          </div>

          {/* Customer Care */}
          <div className="space-y-3 sm:space-y-4">
            <h4 className="text-xs sm:text-sm font-black uppercase tracking-widest text-[#2bee6c]">Customer Care</h4>
            <ul className="space-y-2 sm:space-y-3 text-xs sm:text-sm text-gray-400">
              <li><Link href="#" className="hover:text-[#2bee6c] transition-colors">Support Center</Link></li>
              <li><Link href="#" className="hover:text-[#2bee6c] transition-colors">Shipping & Returns</Link></li>
              <li><Link href="#" className="hover:text-[#2bee6c] transition-colors">Warranty Information</Link></li>
              <li><Link href="#" className="hover:text-[#2bee6c] transition-colors">Order Tracking</Link></li>
              <li><Link href="#" className="hover:text-[#2bee6c] transition-colors">Privacy Policy</Link></li>
            </ul>
          </div>

          {/* Contact Info */}
          <div className="space-y-3 sm:space-y-4">
            <h4 className="text-xs sm:text-sm font-black uppercase tracking-widest text-[#2bee6c]">Contact Info</h4>
            <ul className="space-y-2 sm:space-y-3 text-xs sm:text-sm text-gray-400">
              <li className="flex gap-2 sm:gap-3">
                <FiMapPin className="text-[#2bee6c] text-base sm:text-lg shrink-0 mt-0.5" />
                <span>1234 Tech Blvd, Suite 100<br />Silicon Valley, CA 94025</span>
              </li>
              <li className="flex gap-2 sm:gap-3">
                <FiPhone className="text-[#2bee6c] text-base sm:text-lg shrink-0" />
                <span>+1 (800) ELECTRO-HUB</span>
              </li>
              <li className="flex gap-2 sm:gap-3">
                <FiMail className="text-[#2bee6c] text-base sm:text-lg shrink-0" />
                <span>support@electrohub.com</span>
              </li>
              <li className="flex gap-2 sm:gap-3">
                <FiClock className="text-[#2bee6c] text-base sm:text-lg shrink-0" />
                <span>Mon - Sat: 9am - 8pm</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-6 sm:mt-8 flex flex-col sm:flex-row justify-between items-center gap-3 sm:gap-4 text-[10px] sm:text-xs text-gray-500 font-medium">
          <p>© 2026 ELECTROHUB INC. ALL RIGHTS RESERVED.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;