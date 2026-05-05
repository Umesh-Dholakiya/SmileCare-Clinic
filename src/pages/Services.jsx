import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { FaTooth, FaTeeth, FaSyringe, FaSmileBeam, FaTeethOpen, FaHeart, FaCheck, FaArrowRight } from 'react-icons/fa';

const Services = () => {
  const services = [
    { icon: <FaTeeth className="w-12 h-12" />, title: 'Teeth Cleaning', description: 'Our professional teeth cleaning service removes plaque, tartar, and stains that regular brushing cannot eliminate. We use ultrasonic scalers and polishing tools to leave your teeth feeling fresh and looking their brightest.', features: ['Ultrasonic Scaling', 'Polishing', 'Fluoride Treatment', 'Oral Health Assessment'], duration: '45-60 minutes', price: 'From Rs.1,500' },
    { icon: <FaSyringe className="w-12 h-12" />, title: 'Root Canal Treatment', description: 'Save your natural tooth with our advanced root canal therapy. Using digital imaging and rotary endodontics, we ensure precise, comfortable treatment with minimal visits.', features: ['Digital X-Rays', 'Rotary Endodontics', 'Painless Anesthesia', 'Crown Placement'], duration: '1-3 sessions', price: 'From Rs.4,000' },
    { icon: <FaTooth className="w-12 h-12" />, title: 'Dental Implants', description: 'Replace missing teeth with permanent dental implants that look, feel, and function like natural teeth. Our implant specialists use premium titanium implants for lasting results.', features: ['Titanium Implants', 'Bone Grafting', 'Digital Planning', 'Lifetime Warranty'], duration: '3-6 months', price: 'From Rs.25,000' },
    { icon: <FaSmileBeam className="w-12 h-12" />, title: 'Teeth Whitening', description: 'Get a brighter, whiter smile with our professional whitening treatments. We offer both in-office laser whitening and custom take-home kits for your convenience.', features: ['Laser Whitening', 'Custom Trays', 'Sensitivity Management', 'Long-lasting Results'], duration: '60-90 minutes', price: 'From Rs.5,000' },
    { icon: <FaTeethOpen className="w-12 h-12" />, title: 'Braces & Aligners', description: 'Straighten your teeth with modern orthodontic solutions. From traditional braces to invisible aligners, we have options for every age and lifestyle.', features: ['Metal Braces', 'Ceramic Braces', 'Invisalign', 'Retainers'], duration: '12-24 months', price: 'From Rs.35,000' },
    { icon: <FaHeart className="w-12 h-12" />, title: 'Smile Designing', description: 'Transform your smile with our comprehensive smile design service. Using digital smile simulation, we plan your perfect smile before any treatment begins.', features: ['Digital Simulation', 'Veneers', 'Crowns', 'Gum Contouring'], duration: '2-4 weeks', price: 'Custom Quote' }
  ];

  const imageIds = [
    '1629909613654-28e377c37b09', // Teeth Cleaning
    '1606811971618-4486d14f3f99', // Root Canal
    '1600170311833-c2cf5280ce49', // Dental Implants (FIXED)
    '1609840114035-3c981b782dfe', // Teeth Whitening
    '1720685193964-4529228a33c1', // Braces & Aligners (FIXED)
    '1579684385127-1ef15d508118'  // Smile Designing
  ];

  return (
    <div className="pt-24">
      <section className="bg-gradient-to-br from-[#1565C0] to-[#00BCD4] py-24 relative overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          {[...Array(10)].map((_, i) => (
            <FaTooth key={i} className="absolute text-white" style={{ left: `${Math.random() * 100}%`, top: `${Math.random() * 100}%`, fontSize: '40px' }} />
          ))}
        </div>
        <div className="max-w-7xl mx-auto px-4 text-center relative z-10">
          <motion.h1 className="text-4xl md:text-6xl font-bold text-white mb-6" initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }}>
            Our Dental Services
          </motion.h1>
          <p className="text-xl text-white/80 max-w-2xl mx-auto">Comprehensive dental care tailored to your needs using the latest technology and techniques.</p>
        </div>
      </section>
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="space-y-16">
            {services.map((service, i) => (
              <motion.div key={i} className="grid lg:grid-cols-2 gap-12 items-center" initial={{ opacity: 0, y: 50 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
                <div className={i % 2 === 1 ? 'lg:order-2' : ''}>
                  <div className="w-20 h-20 bg-gradient-to-br from-[#1E88E5] to-[#00BCD4] rounded-2xl flex items-center justify-center text-white mb-6">
                    {service.icon}
                  </div>
                  <h2 className="text-3xl font-bold text-gray-900 mb-4">{service.title}</h2>
                  <p className="text-gray-600 text-lg leading-relaxed mb-6">{service.description}</p>
                  <div className="grid grid-cols-2 gap-3 mb-6">
                    {service.features.map((feature, fi) => (
                      <div key={fi} className="flex items-center gap-2 text-gray-700">
                        <FaCheck className="w-4 h-4 text-[#00BCD4]" />
                        <span className="text-sm">{feature}</span>
                      </div>
                    ))}
                  </div>
                  <div className="flex gap-6 mb-8">
                    <div className="bg-gray-50 px-4 py-2 rounded-lg">
                      <span className="text-xs text-gray-500 uppercase">Duration</span>
                      <p className="font-semibold text-gray-900">{service.duration}</p>
                    </div>
                    <div className="bg-gray-50 px-4 py-2 rounded-lg">
                      <span className="text-xs text-gray-500 uppercase">Starting Price</span>
                      <p className="font-semibold text-[#1E88E5]">{service.price}</p>
                    </div>
                  </div>
                  <Link to="/contact" className="inline-flex items-center gap-2 px-8 py-4 bg-gradient-to-r from-[#1E88E5] to-[#00BCD4] text-white font-bold rounded-full hover:shadow-xl transition-all hover:scale-105">
                    Book This Service <FaArrowRight />
                  </Link>
                </div>
                <div className={i % 2 === 1 ? 'lg:order-1' : ''}>
                  <div className="relative">
                    <div className="absolute -inset-4 bg-gradient-to-br from-[#1E88E5]/20 to-[#00BCD4]/20 rounded-3xl blur-xl" />
                    <img src={`https://images.unsplash.com/photo-${imageIds[i]}?w=600&q=80`} alt={service.title} className="relative w-full h-100 object-cover rounded-2xl shadow-xl" />
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default Services;
