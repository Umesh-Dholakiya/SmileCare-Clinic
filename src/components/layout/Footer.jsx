import React from 'react';
import { Link } from 'react-router-dom';
import { FaTooth, FaFacebook, FaInstagram, FaWhatsapp, FaLinkedin, FaArrowRight, FaMapMarkerAlt, FaPhone, FaEnvelope, FaClock } from 'react-icons/fa';

const Footer = () => {
  return (
    <footer className="bg-gray-900 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-12">
          <div>
            <Link to="/" className="flex items-center gap-3 mb-6">
              <FaTooth className="w-10 h-10 text-[#00BCD4]" />
              <div><span className="text-xl font-bold">SmileCare</span><span className="block text-xs text-gray-400 tracking-widest uppercase">Dental Clinic</span></div>
            </Link>
            <p className="text-gray-400 leading-relaxed mb-6">Creating beautiful, healthy smiles with advanced dental care and compassionate service.</p>
            <div className="flex gap-4">
              {[{ icon: <FaFacebook />, href: '#' }, { icon: <FaInstagram />, href: '#' }, { icon: <FaWhatsapp />, href: 'https://wa.me/919825123456' }, { icon: <FaLinkedin />, href: '#' }].map((social, i) => (
                <a key={i} href={social.href} className="w-10 h-10 bg-gray-800 rounded-full flex items-center justify-center hover:bg-[#1E88E5] transition-colors">{social.icon}</a>
              ))}
            </div>
          </div>
          <div>
            <h4 className="text-lg font-bold mb-6">Quick Links</h4>
            <ul className="space-y-3">
              {['Home', 'About Us', 'Services', 'Contact'].map((link, i) => (
                <li key={i}>
                  <Link to={link === 'Home' ? '/' : `/${link.toLowerCase().replace(' ', '-')}`} className="text-gray-400 hover:text-[#00BCD4] transition-colors flex items-center gap-2">
                    <FaArrowRight className="w-3 h-3" /> {link}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h4 className="text-lg font-bold mb-6">Our Services</h4>
            <ul className="space-y-3">
              {['Teeth Cleaning', 'Root Canal', 'Dental Implants', 'Teeth Whitening', 'Braces & Aligners'].map((service, i) => (
                <li key={i}>
                  <Link to="/services" className="text-gray-400 hover:text-[#00BCD4] transition-colors flex items-center gap-2">
                    <FaTooth className="w-3 h-3" /> {service}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h4 className="text-lg font-bold mb-6">Contact Info</h4>
            <ul className="space-y-4">
              <li className="flex items-start gap-3 text-gray-400"><FaMapMarkerAlt className="w-5 h-5 text-[#00BCD4] mt-1" /><span>Ahmedabad, Gujarat, India</span></li>
              <li className="flex items-center gap-3 text-gray-400"><FaPhone className="w-5 h-5 text-[#00BCD4]" /><span>+91 98251 23456</span></li>
              <li className="flex items-center gap-3 text-gray-400"><FaEnvelope className="w-5 h-5 text-[#00BCD4]" /><span>smilecareclinic@gmail.com</span></li>
              <li className="flex items-center gap-3 text-gray-400"><FaClock className="w-5 h-5 text-[#00BCD4]" /><span>Mon - Sat: 9AM - 6PM</span></li>
            </ul>
          </div>
        </div>
        <div className="border-t border-gray-800 mt-12 pt-8 text-center text-gray-500 text-sm">
          <p>&copy; 2024 SmileCare Dental Clinic. All rights reserved. | Designed with care for Dr. Amit Patel</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
