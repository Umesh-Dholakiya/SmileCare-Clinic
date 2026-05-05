import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { FaTooth, FaPhone, FaBars, FaTimes } from 'react-icons/fa';

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Home', path: '/' },
    { name: 'Services', path: '/services' },
    { name: 'About', path: '/about-us' },
    { name: 'Contact', path: '/contact' }
  ];

  const isHomePage = location.pathname === '/';
  const navBgClass = (isScrolled || !isHomePage) ? 'bg-white/95 backdrop-blur-md shadow-lg py-3' : 'bg-transparent py-5';
  const textColorClass = (isScrolled || !isHomePage) ? 'text-gray-700' : 'text-white';
  const logoColorClass = (isScrolled || !isHomePage) ? 'text-[#1E88E5]' : 'text-white';
  const brandColorClass = (isScrolled || !isHomePage) ? 'text-[#1565C0]' : 'text-white';

  return (
    <motion.nav className={`fixed top-0 left-0 right-0 z-40 transition-all duration-300 ${navBgClass}`}
      initial={{ y: -100 }} animate={{ y: 0 }} transition={{ duration: 0.6 }}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between">
          <Link to="/" className="flex items-center gap-3 group">
            <div className="relative">
              <FaTooth className={`w-10 h-10 transition-colors duration-300 ${logoColorClass} group-hover:text-[#00BCD4]`} />
            </div>
            <div className="flex flex-col">
              <span className={`text-xl font-bold tracking-tight transition-colors ${brandColorClass}`}>SmileCare</span>
              <span className={`text-xs tracking-widest uppercase transition-colors ${logoColorClass} opacity-80`}>Dental Clinic</span>
            </div>
          </Link>

          <div className="hidden md:flex items-center gap-8">
            {navLinks.map((link) => (
              <Link key={link.name} to={link.path}
                className={`text-sm font-medium transition-all duration-300 hover:text-[#00BCD4] relative group ${location.pathname === link.path ? (isScrolled || !isHomePage ? 'text-[#1E88E5]' : 'text-white') : textColorClass
                  }`}>
                {link.name}
                <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-[#00BCD4] transition-all duration-300 group-hover:w-full" />
              </Link>
            ))}
          </div>

          <div className="hidden md:flex items-center gap-4">
            <a href="tel:+919825123456" className={`flex items-center gap-2 text-sm font-semibold transition-colors ${textColorClass} hover:text-[#00BCD4]`}>
              <FaPhone className="w-4 h-4" /> +91 98251 23456
            </a>
            <Link to="/contact" className="px-6 py-2.5 bg-gradient-to-r from-[#1E88E5] to-[#00BCD4] text-white text-sm font-semibold rounded-full hover:shadow-lg hover:shadow-[#1E88E5]/30 transition-all duration-300 hover:scale-105">
              Book Appointment
            </Link>
          </div>

          <button className="md:hidden p-2" onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}>
            {isMobileMenuOpen ? <FaTimes className={`w-6 h-6 ${isScrolled || !isHomePage ? 'text-gray-800' : 'text-white'}`} /> : <FaBars className={`w-6 h-6 ${isScrolled || !isHomePage ? 'text-gray-800' : 'text-white'}`} />}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div className="md:hidden absolute top-full left-0 right-0 bg-white shadow-xl border-t"
            initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: 'auto' }} exit={{ opacity: 0, height: 0 }}>
            <div className="px-4 py-6 space-y-4">
              {navLinks.map((link) => (
                <Link key={link.name} to={link.path} className="block text-gray-800 font-medium py-2 hover:text-[#1E88E5] transition-colors" onClick={() => setIsMobileMenuOpen(false)}>
                  {link.name}
                </Link>
              ))}
              <div className="pt-4 border-t space-y-3">
                <a href="tel:+919825123456" className="flex items-center gap-2 text-[#1E88E5] font-semibold"><FaPhone /> +91 98251 23456</a>
                <Link to="/contact" className="block w-full text-center px-6 py-3 bg-gradient-to-r from-[#1E88E5] to-[#00BCD4] text-white font-semibold rounded-full" onClick={() => setIsMobileMenuOpen(false)}>
                  Book Appointment
                </Link>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.nav>
  );
};

export default Navbar;
