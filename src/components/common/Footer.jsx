import React from 'react';
import logo from '../../assets/images/Sakshi-Forge.png';
import { 
  Facebook, 
  Instagram, 
  Twitter, 
  Youtube, 
  MapPin, 
  Phone, 
  Mail, 
  ArrowUp,
  Check
} from 'lucide-react';

// =========================================
// LOGO IMPORT SETUP
// =========================================
// 1. Placeholder for now. 
//    To use your actual logo:
//    a. Import it: import logoWhite from '../assets/logo-white.png';
//    b. Replace the string below with the variable `logoWhite`.
const footerLogoSrc = "https://placehold.co/180x50/000000/FFF?text=SAKSHIFORGE"; 

const Footer = () => {
  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    });
  };

  return (
    <footer className="bg-zinc-950 text-zinc-300 font-sans relative">
      
      {/* ==========================================
          MAIN FOOTER SECTION (4 Columns)
      ========================================== */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-x-8 gap-y-12">
          
          {/* 1. BRAND & COPYRIGHT COLUMN */}
          <div className="flex flex-col space-y-6">
            <div className="flex items-center gap-3">
               {/* Logo Image */}
               <img 
                 src={logo} 
                 alt="SakshiForge Logo" 
                 className="h-20 w-auto object-contain brightness-0 invert" 
               />
            </div>
            
            <div className="text-zinc-500 text-sm leading-relaxed space-y-1">
              <p>Privacy | Integrity ©2025 SakshiForge.</p>
              <p>All Rights Reserved.</p>
            </div>
          </div>

          {/* 2. SERVICES COLUMN */}
          <div>
            <h4 className="text-white font-bold uppercase tracking-wider mb-6 text-xs">Services</h4>
            <ul className="space-y-4 font-medium text-sm">
              {['Oil & Gas exploited', 'Automotive Manufacturing', 'Transportation & Distribution', 'Manufacture', 'Industrial Construction', 'Green Energy'].map((item) => (
                <li key={item}>
                  <a href="#" className="text-zinc-400 hover:text-white transition-colors">
                    {item}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* 3. QUICK LINKS COLUMN */}
          <div>
             <h4 className="text-white font-bold uppercase tracking-wider mb-6 text-xs">Quick Links</h4>
             <ul className="space-y-4 font-medium text-sm">
              {['About us', 'Contact us', 'The news', 'Terms & conditions', 'Case Studies'].map((item) => (
                <li key={item}>
                  <a href="#" className="text-zinc-400 hover:text-white transition-colors">
                    {item}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* 4. NEWSLETTER & SOCIALS COLUMN */}
          <div>
            <h4 className="text-white font-bold uppercase tracking-wider mb-6 text-xs">Newsletter</h4>
            {/* Newsletter Input */}
            <form className="flex mb-8">
              <input 
                type="email" 
                placeholder="Email Address" 
                className="bg-zinc-900 border border-zinc-800 text-white px-4 py-3 text-sm flex-grow focus:outline-none focus:border-zinc-600 placeholder:text-zinc-600"
              />
              <button 
                type="submit" 
                className="bg-zinc-100 hover:bg-white text-black p-3 transition-colors flex items-center justify-center min-w-[50px] border border-zinc-100"
              >
                <Check size={20} />
              </button>
            </form>

            {/* Social Icons */}
            <div className="flex items-center gap-4">
              <span className="text-zinc-500 text-sm lowercase">follow us:</span>
              <div className="flex space-x-4">
                <a href="#" className="text-zinc-500 hover:text-white transition-colors"><Facebook size={18} /></a>
                <a href="#" className="text-zinc-500 hover:text-white transition-colors"><Instagram size={18} /></a>
                <a href="#" className="text-zinc-500 hover:text-white transition-colors"><Twitter size={18} /></a>
                <a href="#" className="text-zinc-500 hover:text-white transition-colors"><Youtube size={18} /></a>
              </div>
            </div>
          </div>

        </div>
      </div>

      {/* ==========================================
          BOTTOM CONTACT BAR (Black)
      ========================================== */}
      <div className="bg-black py-6 border-t border-zinc-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
            
            {/* Contact Details Group */}
            <div className="flex flex-col md:flex-row gap-6 md:gap-12 text-sm">
              
              {/* Address */}
              <div className="flex items-center gap-3 group">
                <div className="p-2 rounded-full bg-zinc-900 group-hover:bg-zinc-800 transition-colors">
                  <MapPin size={16} className="text-zinc-400 group-hover:text-white transition-colors" />
                </div>
                <span className="text-zinc-400">Plot No. 123, Industrial Area, Mumbai, India</span>
              </div>

              {/* Phone */}
              <div className="flex items-center gap-3 group">
                <div className="p-2 rounded-full bg-zinc-900 group-hover:bg-zinc-800 transition-colors">
                  <Phone size={16} className="text-zinc-400 group-hover:text-white transition-colors" />
                </div>
                <span className="text-zinc-400">+91 82913 66340</span>
              </div>

              {/* Email */}
              <div className="flex items-center gap-3 group">
                <div className="p-2 rounded-full bg-zinc-900 group-hover:bg-zinc-800 transition-colors">
                  <Mail size={16} className="text-zinc-400 group-hover:text-white transition-colors" />
                </div>
                <span className="text-zinc-400">info@sakshiforge.com</span>
              </div>

            </div>

            {/* Back to Top Button */}
            <button 
               onClick={scrollToTop}
               className="hidden md:flex items-center gap-2 bg-zinc-900 hover:bg-zinc-800 text-zinc-400 hover:text-white px-4 py-2 rounded-sm text-sm font-bold transition-all uppercase tracking-wider text-xs border border-zinc-800 hover:border-zinc-700"
            >
               Back to top
               <ArrowUp size={14} />
            </button>

          </div>
        </div>
      </div>

    </footer>
  );
};

export default Footer;