import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Link } from 'react-router-dom';
import { 
  FaTooth, FaArrowRight, FaStar, FaTeeth, FaSyringe, FaSmileBeam, 
  FaTeethOpen, FaHeart, FaAward, FaCheck, FaUserMd, FaShieldAlt, 
  FaCalendarCheck, FaChevronDown, FaUser 
} from 'react-icons/fa';
import { ContactSection, AppointmentSection } from '../components/common/ContactComponents';

const Home = () => {
  const [activeIndex, setActiveIndex] = useState(0);
  const [openIndex, setOpenIndex] = useState(0);

  const heroStats = [
    { number: '18+', label: 'Years Experience' }, 
    { number: '10K+', label: 'Happy Patients' }, 
    { number: '50+', label: 'Dental Awards' }
  ];

  const services = [
    { icon: <FaTeeth className="w-8 h-8" />, title: 'Teeth Cleaning', description: 'Professional deep cleaning to remove plaque and tartar, keeping your smile bright and healthy.', color: 'from-[#1E88E5] to-[#42A5F5]' },
    { icon: <FaSyringe className="w-8 h-8" />, title: 'Root Canal', description: 'Pain-free root canal treatments using advanced techniques and modern anesthesia.', color: 'from-[#00BCD4] to-[#26C6DA]' },
    { icon: <FaTooth className="w-8 h-8" />, title: 'Dental Implants', description: 'Permanent tooth replacement solutions that look and function like natural teeth.', color: 'from-[#1565C0] to-[#1E88E5]' },
    { icon: <FaSmileBeam className="w-8 h-8" />, title: 'Teeth Whitening', description: 'Professional whitening treatments for a dazzling, confident smile.', color: 'from-[#00ACC1] to-[#00BCD4]' },
    { icon: <FaTeethOpen className="w-8 h-8" />, title: 'Braces & Aligners', description: 'Straighten your teeth with modern braces and invisible aligners.', color: 'from-[#0277BD] to-[#0288D1]' },
    { icon: <FaHeart className="w-8 h-8" />, title: 'Smile Designing', description: 'Custom smile makeovers combining art and science for your perfect smile.', color: 'from-[#00838F] to-[#0097A7]' }
  ];

  const certifications = [
    'M.D.S. in Prosthodontics', 
    'Member of Indian Dental Association', 
    'Certified Invisalign Provider', 
    'Advanced Implantology Training (USA)', 
    'Fellowship in Cosmetic Dentistry'
  ];

  const reasons = [
    { icon: <FaUserMd className="w-8 h-8" />, title: 'Experienced Doctor', description: '18+ years of expertise with 10,000+ successful treatments' },
    { icon: <FaShieldAlt className="w-8 h-8" />, title: 'Modern Equipment', description: 'State-of-the-art dental technology for precise treatments' },
    { icon: <FaHeart className="w-8 h-8" />, title: 'Pain-Free Treatment', description: 'Advanced anesthesia techniques for comfortable procedures' },
    { icon: <FaCalendarCheck className="w-8 h-8" />, title: 'Affordable Pricing', description: 'Quality care at competitive prices with flexible payment options' }
  ];

  const testimonials = [
    { text: "Very professional doctor. My root canal was completely painless! The clinic is so modern and clean. Highly recommended!", author: "Riya Shah", role: "Patient since 2022", rating: 5 },
    { text: "Best dental clinic in Ahmedabad. Clean and modern setup. Dr. Patel explains everything so clearly. My smile has never looked better!", author: "Kunal Mehta", role: "Patient since 2023", rating: 5 },
    { text: "Highly recommend for braces treatment. Great results in just 18 months! The staff is so caring and friendly.", author: "Neha Patel", role: "Patient since 2021", rating: 5 }
  ];

  const galleryImages = [
    { src: "https://images.unsplash.com/photo-1629909613654-28e377c37b09?w=600&q=80", alt: "Modern Clinic" },
    { src: "https://images.unsplash.com/photo-1579684385127-1ef15d508118?w=600&q=80", alt: "Dental Equipment" },
    { src: "https://images.unsplash.com/photo-1606811971618-4486d14f3f99?w=600&q=80", alt: "Treatment Room" },
    { src: "https://images.unsplash.com/photo-1609840114035-3c981b782dfe?w=600&q=80", alt: "Happy Patient" },
    { src: "https://images.unsplash.com/photo-1598256989800-fe5f95da9787?w=600&q=80", alt: "Dental Tools" },
    { src: "https://images.unsplash.com/photo-1764727291644-5dcb0b1a0375?q=80&w=687", alt: "Reception" }
  ];

  const faqs = [
    { question: 'Is root canal treatment painful?', answer: 'No, modern root canal treatments are virtually painless. We use advanced anesthesia techniques and the latest equipment to ensure your comfort throughout the procedure. Most patients report feeling comfortable during and after the treatment.' },
    { question: 'How often should I visit a dentist?', answer: 'We recommend visiting the dentist every 6 months for routine check-ups and professional cleaning. However, if you experience any dental pain, sensitivity, or notice any changes in your oral health, you should schedule an appointment immediately.' },
    { question: 'What is the cost of teeth whitening?', answer: 'Teeth whitening costs vary depending on the type of treatment. In-office professional whitening starts from Rs.5,000, while take-home whitening kits are more affordable. We offer flexible payment plans and will discuss all options during your consultation.' },
    { question: 'How long do dental implants last?', answer: 'With proper care and maintenance, dental implants can last a lifetime. The success rate is over 95%. Regular dental check-ups, good oral hygiene, and avoiding harmful habits like smoking help ensure the longevity of your implants.' },
    { question: 'Do you offer emergency dental services?', answer: 'Yes, we provide emergency dental services for urgent cases like severe toothache, broken teeth, or dental trauma. Please call us at +91 98251 23456 for immediate assistance. We prioritize emergency cases and try to accommodate same-day appointments.' }
  ];

  useEffect(() => {
    const timer = setInterval(() => setActiveIndex((prev) => (prev + 1) % testimonials.length), 5000);
    return () => clearInterval(timer);
  }, [testimonials.length]);

  return (
    <div className="flex flex-col min-h-screen">
      {/* 1. HERO SECTION */}
      <section className="relative min-h-screen flex items-center overflow-hidden">
        <div className="absolute inset-0">
          <img src="https://images.unsplash.com/photo-1629909613654-28e377c37b09?w=1920&q=80" alt="Modern Dental Clinic" className="w-full h-full object-cover" />
          <div className="absolute inset-0 bg-gradient-to-r from-[#1565C0]/90 via-[#1E88E5]/80 to-[#00BCD4]/70" />
        </div>
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          {[...Array(6)].map((_, i) => (
            <motion.div key={i} className="absolute text-white/10" style={{ left: `${15 + i * 15}%`, top: `${20 + (i % 3) * 25}%` }}
              animate={{ y: [0, -30, 0], rotate: [0, 15, -15, 0], scale: [1, 1.1, 1] }}
              transition={{ duration: 4 + i, repeat: Infinity, delay: i * 0.5, ease: "easeInOut" }}>
              <FaTooth className="w-16 h-16 md:w-24 md:h-24" />
            </motion.div>
          ))}
        </div>
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-32">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <motion.div initial={{ opacity: 0, x: -50 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.8, delay: 0.2 }}>
              <div className="flex items-center gap-2 mb-6">
                <div className="w-12 h-0.5 bg-[#00BCD4]" />
                <span className="text-[#00BCD4] font-semibold tracking-widest uppercase text-sm">Premium Dental Care</span>
              </div>
              <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold text-white leading-tight mb-6">
                Advanced Dental<br /><span className="text-[#00E5FF]">Care You Can</span><br />Trust
              </h1>
              <p className="text-lg md:text-xl text-white/90 mb-8 max-w-lg leading-relaxed">
                18+ Years of Experience in Creating Healthy, Beautiful Smiles. Experience pain-free treatments with state-of-the-art technology.
              </p>
              <div className="flex flex-wrap gap-4">
                <Link to="/contact" className="group px-8 py-4 bg-white text-[#1565C0] font-bold rounded-full hover:shadow-2xl hover:shadow-white/20 transition-all duration-300 hover:scale-105 flex items-center gap-2">
                  Book Appointment <FaArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </Link>
                <Link to="/services" className="px-8 py-4 border-2 border-white/30 text-white font-bold rounded-full hover:bg-white/10 transition-all duration-300">
                  Our Services
                </Link>
              </div>
              <div className="mt-12 grid grid-cols-3 gap-6">
                {heroStats.map((stat, i) => (
                  <motion.div key={i} className="text-center" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.8 + i * 0.2 }}>
                    <div className="text-2xl md:text-3xl font-bold text-white">{stat.number}</div>
                    <div className="text-xs md:text-sm text-white/70 mt-1">{stat.label}</div>
                  </motion.div>
                ))}
              </div>
            </motion.div>
            <motion.div initial={{ opacity: 0, x: 50 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.8, delay: 0.4 }} className="hidden lg:block">
              <div className="relative">
                <div className="absolute -inset-4 bg-white/10 rounded-3xl blur-2xl" />
                <div className="relative bg-white/10 backdrop-blur-md rounded-3xl p-6 border border-white/20">
                  <img src="https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?w=600&q=80" alt="Dr. Amit Patel" className="w-full h-96 object-cover rounded-2xl" />
                  <div className="mt-4 text-center">
                    <h3 className="text-xl font-bold text-white">Dr. Amit Patel</h3>
                    <p className="text-[#00E5FF] text-sm">Cosmetic & General Dentist</p>
                    <div className="flex justify-center gap-1 mt-2">
                      {[...Array(5)].map((_, i) => <FaStar key={i} className="w-4 h-4 text-yellow-400 fill-yellow-400" />)}
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
        <div className="absolute bottom-0 left-0 right-0">
          <svg viewBox="0 0 1440 120" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M0 120L60 110C120 100 240 80 360 70C480 60 600 60 720 65C840 70 960 80 1080 85C1200 90 1320 90 1380 90L1440 90V120H1380C1320 120 1200 120 1080 120C960 120 840 120 720 120C600 120 480 120 360 120C240 120 120 120 60 120H0Z" fill="white" />
          </svg>
        </div>
      </section>

      {/* 2. SERVICES SECTION */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div className="text-center mb-16" initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
            <span className="text-[#1E88E5] font-semibold tracking-widest uppercase text-sm">What We Offer</span>
            <h2 className="text-3xl md:text-5xl font-bold text-gray-900 mt-3">Our Services</h2>
            <div className="w-20 h-1 bg-gradient-to-r from-[#1E88E5] to-[#00BCD4] mx-auto mt-4 rounded-full" />
            <p className="text-gray-600 mt-4 max-w-2xl mx-auto">Comprehensive dental solutions tailored to your unique needs using cutting-edge technology.</p>
          </motion.div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {services.map((service, i) => (
              <motion.div key={i} className="group relative bg-white rounded-2xl p-8 shadow-lg hover:shadow-2xl transition-all duration-500 border border-gray-100 overflow-hidden"
                initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.1 }} whileHover={{ y: -10 }}>
                <div className={`absolute top-0 right-0 w-32 h-32 bg-gradient-to-br ${service.color} opacity-10 rounded-full -translate-y-16 translate-x-16 group-hover:scale-150 transition-transform duration-500`} />
                <div className={`w-16 h-16 rounded-2xl bg-gradient-to-br ${service.color} flex items-center justify-center text-white mb-6 group-hover:scale-110 transition-transform duration-300 shadow-lg`}>
                  {service.icon}
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-3">{service.title}</h3>
                <p className="text-gray-600 leading-relaxed mb-6">{service.description}</p>
                <Link to="/services" className="inline-flex items-center gap-2 text-[#1E88E5] font-semibold group-hover:gap-3 transition-all">
                  Learn More <FaArrowRight className="w-4 h-4" />
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* 3. ABOUT DOCTOR SECTION */}
      <section className="py-24 bg-gradient-to-b from-gray-50 to-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <motion.div initial={{ opacity: 0, x: -50 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} className="relative">
              <div className="absolute -inset-4 bg-gradient-to-br from-[#1E88E5]/20 to-[#00BCD4]/20 rounded-3xl blur-xl" />
              <div className="relative grid grid-cols-2 gap-4">
                <img src="https://images.unsplash.com/photo-1629909615184-74f495363b67?w=400&q=80" alt="Dental Procedure" className="rounded-2xl shadow-lg w-full h-64 object-cover" />
                <img src="https://images.unsplash.com/photo-1606811841689-23dfddce3e95?w=400&q=80" alt="Clinic Interior" className="rounded-2xl shadow-lg w-full h-64 object-cover mt-8" />
                <div className="col-span-2 bg-gradient-to-r from-[#1565C0] to-[#00BCD4] rounded-2xl p-6 text-white">
                  <div className="flex items-center gap-4">
                    <div className="w-16 h-16 bg-white/20 rounded-full flex items-center justify-center"><FaAward className="w-8 h-8" /></div>
                    <div><div className="text-3xl font-bold">18+</div><div className="text-white/80">Years of Excellence</div></div>
                  </div>
                </div>
              </div>
            </motion.div>
            <motion.div initial={{ opacity: 0, x: 50 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }}>
              <span className="text-[#1E88E5] font-semibold tracking-widest uppercase text-sm">About Doctor</span>
              <h2 className="text-3xl md:text-5xl font-bold text-gray-900 mt-3 mb-6">Dr. Amit Patel</h2>
              <p className="text-[#00BCD4] font-semibold text-lg mb-6">Cosmetic & General Dentist</p>
              <p className="text-gray-600 leading-relaxed mb-8 text-lg">
                Dr. Amit Patel is a highly experienced dental surgeon with over 18 years of expertise in cosmetic and restorative dentistry. He has successfully treated <span className="text-[#1E88E5] font-semibold">10,000+ patients</span> and is known for his gentle and pain-free approach.
              </p>
              <div className="space-y-4 mb-8">
                {certifications.map((cert, i) => (
                  <motion.div key={i} className="flex items-center gap-3" initial={{ opacity: 0, x: 20 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.1 }}>
                    <div className="w-6 h-6 rounded-full bg-[#1E88E5]/10 flex items-center justify-center"><FaCheck className="w-3 h-3 text-[#1E88E5]" /></div>
                    <span className="text-gray-700">{cert}</span>
                  </motion.div>
                ))}
              </div>
              <Link to="/about-us" className="inline-flex items-center gap-2 px-8 py-4 bg-gradient-to-r from-[#1E88E5] to-[#00BCD4] text-white font-bold rounded-full hover:shadow-xl hover:shadow-[#1E88E5]/30 transition-all duration-300 hover:scale-105">
                Know More About Us <FaArrowRight />
              </Link>
            </motion.div>
          </div>
        </div>
      </section>

      {/* 4. WHY CHOOSE US */}
      <section className="py-24 bg-gradient-to-br from-[#1565C0] to-[#00BCD4] relative overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          {[...Array(20)].map((_, i) => (
            <FaTooth key={i} className="absolute text-white" style={{ left: `${Math.random() * 100}%`, top: `${Math.random() * 100}%`, fontSize: `${20 + Math.random() * 40}px`, transform: `rotate(${Math.random() * 360}deg)` }} />
          ))}
        </div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div className="text-center mb-16" initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
            <span className="text-[#00E5FF] font-semibold tracking-widest uppercase text-sm">Why Patients Trust Us</span>
            <h2 className="text-3xl md:text-5xl font-bold text-white mt-3">Why Choose SmileCare?</h2>
            <div className="w-20 h-1 bg-white/30 mx-auto mt-4 rounded-full" />
          </motion.div>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {reasons.map((reason, i) => (
              <motion.div key={i} className="group bg-white/10 backdrop-blur-sm rounded-2xl p-8 border border-white/20 hover:bg-white/20 transition-all duration-500 text-center"
                initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.15 }} whileHover={{ y: -10, scale: 1.02 }}>
                <motion.div className="w-20 h-20 mx-auto bg-white rounded-2xl flex items-center justify-center text-[#1565C0] mb-6 shadow-lg group-hover:scale-110 transition-transform duration-300" whileHover={{ rotate: [0, -10, 10, 0] }} transition={{ duration: 0.5 }}>
                  {reason.icon}
                </motion.div>
                <h3 className="text-xl font-bold text-white mb-3">{reason.title}</h3>
                <p className="text-white/80 leading-relaxed">{reason.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* 5. TESTIMONIALS */}
      <section className="py-24 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div className="text-center mb-16" initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
            <span className="text-[#1E88E5] font-semibold tracking-widest uppercase text-sm">Patient Stories</span>
            <h2 className="text-3xl md:text-5xl font-bold text-gray-900 mt-3">What Our Patients Say</h2>
            <div className="w-20 h-1 bg-gradient-to-r from-[#1E88E5] to-[#00BCD4] mx-auto mt-4 rounded-full" />
          </motion.div>
          <div className="max-w-4xl mx-auto">
            <AnimatePresence mode="wait">
              <motion.div key={activeIndex} initial={{ opacity: 0, x: 50 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -50 }} transition={{ duration: 0.5 }}
                className="bg-white rounded-3xl p-8 md:p-12 shadow-xl border border-gray-100 text-center">
                <div className="flex justify-center gap-1 mb-6">
                  {[...Array(testimonials[activeIndex].rating)].map((_, i) => (
                    <motion.div key={i} initial={{ opacity: 0, scale: 0 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: i * 0.1 }}>
                      <FaStar className="w-6 h-6 text-yellow-400 fill-yellow-400" />
                    </motion.div>
                  ))}
                </div>
                <FaTooth className="w-12 h-12 text-[#1E88E5]/20 mx-auto mb-6" />
                <p className="text-xl md:text-2xl text-gray-700 italic leading-relaxed mb-8">&ldquo;{testimonials[activeIndex].text}&rdquo;</p>
                <div>
                  <h4 className="text-lg font-bold text-gray-900">{testimonials[activeIndex].author}</h4>
                  <p className="text-[#1E88E5]">{testimonials[activeIndex].role}</p>
                </div>
              </motion.div>
            </AnimatePresence>
            <div className="flex justify-center gap-3 mt-8">
              {testimonials.map((_, i) => (
                <button key={i} onClick={() => setActiveIndex(i)} className={`w-3 h-3 rounded-full transition-all duration-300 ${i === activeIndex ? 'bg-[#1E88E5] w-8' : 'bg-gray-300 hover:bg-gray-400'}`} />
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 6. GALLERY SECTION */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div className="text-center mb-16" initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
            <span className="text-[#1E88E5] font-semibold tracking-widest uppercase text-sm">Our Clinic</span>
            <h2 className="text-3xl md:text-5xl font-bold text-gray-900 mt-3">Clinic Gallery</h2>
            <div className="w-20 h-1 bg-gradient-to-r from-[#1E88E5] to-[#00BCD4] mx-auto mt-4 rounded-full" />
          </motion.div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {galleryImages.map((img, i) => (
              <motion.div key={i} className="group relative overflow-hidden rounded-2xl shadow-lg cursor-pointer"
                initial={{ opacity: 0, scale: 0.9 }} whileInView={{ opacity: 1, scale: 1 }} viewport={{ once: true }} transition={{ delay: i * 0.1 }} whileHover={{ scale: 1.02 }}>
                <img src={img.src} alt={img.alt} className="w-full h-72 object-cover transition-transform duration-700 group-hover:scale-110" />
                <div className="absolute inset-0 bg-gradient-to-t from-[#1565C0]/80 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-6">
                  <span className="text-white font-semibold text-lg">{img.alt}</span>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* 7. APPOINTMENT SECTION */}
      <AppointmentSection />

      {/* 8. FAQ SECTION */}
      <section className="py-24 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div className="text-center mb-16" initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
            <span className="text-[#1E88E5] font-semibold tracking-widest uppercase text-sm">Have Questions?</span>
            <h2 className="text-3xl md:text-5xl font-bold text-gray-900 mt-3">Frequently Asked Questions</h2>
            <div className="w-20 h-1 bg-gradient-to-r from-[#1E88E5] to-[#00BCD4] mx-auto mt-4 rounded-full" />
          </motion.div>
          <div className="space-y-4">
            {faqs.map((faq, i) => (
              <motion.div key={i} className="border border-gray-200 rounded-2xl overflow-hidden" initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.1 }}>
                <button onClick={() => setOpenIndex(openIndex === i ? -1 : i)} className="w-full flex items-center justify-between p-6 text-left hover:bg-gray-50 transition-colors">
                  <span className="font-semibold text-gray-900 pr-4">{faq.question}</span>
                  <motion.div animate={{ rotate: openIndex === i ? 180 : 0 }} transition={{ duration: 0.3 }}>
                    <FaChevronDown className="w-5 h-5 text-[#1E88E5] flex-shrink-0" />
                  </motion.div>
                </button>
                <AnimatePresence>
                  {openIndex === i && (
                    <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }} exit={{ height: 0, opacity: 0 }} transition={{ duration: 0.3 }}>
                      <div className="px-6 pb-6 text-gray-600 leading-relaxed">{faq.answer}</div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* 9. CONTACT SECTION */}
      <ContactSection />
    </div>
  );
};

export default Home;
