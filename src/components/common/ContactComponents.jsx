import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FaPhone, FaEnvelope, FaMapMarkerAlt, FaClock, FaCheck, FaCalendarCheck } from 'react-icons/fa';

export const ContactSection = () => {
  return (
    <section className="py-24 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-3 gap-8 mb-12">
          {[
            { icon: <FaMapMarkerAlt />, title: 'Visit Us', info: 'Ahmedabad, Gujarat, India', color: 'from-[#1E88E5] to-[#42A5F5]' },
            { icon: <FaPhone />, title: 'Call Us', info: '+91 98251 23456', color: 'from-[#00BCD4] to-[#26C6DA]' },
            { icon: <FaEnvelope />, title: 'Email Us', info: 'smilecareclinic@gmail.com', color: 'from-[#1565C0] to-[#1E88E5]' }
          ].map((item, i) => (
            <motion.div key={i} className="bg-white rounded-2xl p-8 shadow-lg border border-gray-100 text-center group hover:shadow-xl transition-all"
              initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.15 }} whileHover={{ y: -5 }}>
              <div className={`w-16 h-16 mx-auto bg-gradient-to-br ${item.color} rounded-2xl flex items-center justify-center text-white mb-4 group-hover:scale-110 transition-transform`}>
                {item.icon}
              </div>
              <h3 className="text-lg font-bold text-gray-900 mb-2">{item.title}</h3>
              <p className="text-gray-600">{item.info}</p>
            </motion.div>
          ))}
        </div>
        <motion.div className="rounded-3xl overflow-hidden shadow-xl border border-gray-200" initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
          <div className="bg-gradient-to-br from-[#1565C0]/10 to-[#00BCD4]/10 h-96 flex items-center justify-center relative">
            <div className="absolute inset-0 opacity-30">
              <img src="https://images.unsplash.com/photo-1524661135-423995f22d0b?w=1200&q=80" alt="Ahmedabad Map" className="w-full h-full object-cover" />
            </div>
            <div className="relative z-10 text-center">
              <FaMapMarkerAlt className="w-16 h-16 text-[#1E88E5] mx-auto mb-4" />
              <h3 className="text-2xl font-bold text-gray-900">SmileCare Dental Clinic</h3>
              <p className="text-gray-600 mt-2">Ahmedabad, Gujarat</p>
              <a href="https://maps.google.com/?q=Ahmedabad,Gujarat" target="_blank" rel="noopener noreferrer"
                className="inline-flex items-center gap-2 mt-4 px-6 py-3 bg-[#1E88E5] text-white rounded-full font-semibold hover:bg-[#1565C0] transition-colors">
                <FaMapMarkerAlt /> Open in Google Maps
              </a>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export const AppointmentSection = () => {
  const [formData, setFormData] = useState({ name: '', phone: '', email: '', service: '', date: '', time: '' });
  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  const services = ['Teeth Cleaning', 'Root Canal', 'Dental Implants', 'Teeth Whitening', 'Braces & Aligners', 'Smile Designing', 'Consultation'];
  const timeSlots = ['09:00 AM', '10:00 AM', '11:00 AM', '12:00 PM', '02:00 PM', '03:00 PM', '04:00 PM', '05:00 PM'];

  const validate = () => {
    const newErrors = {};
    if (!formData.name.trim()) newErrors.name = 'Name is required';
    if (!formData.phone.trim()) newErrors.phone = 'Phone is required';
    else if (!/^\d{10}$/.test(formData.phone.replace(/\D/g, ''))) newErrors.phone = 'Enter valid 10-digit phone';
    if (!formData.email.trim()) newErrors.email = 'Email is required';
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) newErrors.email = 'Enter valid email';
    if (!formData.service) newErrors.service = 'Please select a service';
    if (!formData.date) newErrors.date = 'Please select a date';
    if (!formData.time) newErrors.time = 'Please select a time slot';
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!validate()) return;
    setIsSubmitting(true);
    setTimeout(() => {
      setIsSubmitting(false);
      setIsSuccess(true);
      setFormData({ name: '', phone: '', email: '', service: '', date: '', time: '' });
      setTimeout(() => setIsSuccess(false), 5000);
    }, 2000);
  };

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
    if (errors[e.target.name]) setErrors({ ...errors, [e.target.name]: '' });
  };

  return (
    <section className="py-24 bg-gradient-to-br from-gray-50 to-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-16 items-start">
          <motion.div initial={{ opacity: 0, x: -50 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }}>
            <span className="text-[#1E88E5] font-semibold tracking-widest uppercase text-sm">Book Now</span>
            <h2 className="text-3xl md:text-5xl font-bold text-gray-900 mt-3 mb-6">Schedule Your<br />Appointment</h2>
            <p className="text-gray-600 text-lg mb-8 leading-relaxed">Take the first step towards a healthier smile. Fill out the form and our team will confirm your appointment within 24 hours.</p>
            <div className="space-y-6">
              {[
                { icon: <FaPhone />, text: '+91 98251 23456', label: 'Call Us' },
                { icon: <FaEnvelope />, text: 'smilecareclinic@gmail.com', label: 'Email Us' },
                { icon: <FaMapMarkerAlt />, text: 'Ahmedabad, Gujarat', label: 'Visit Us' },
                { icon: <FaClock />, text: 'Mon - Sat: 9AM - 6PM', label: 'Working Hours' }
              ].map((item, i) => (
                <motion.div key={i} className="flex items-center gap-4 p-4 bg-white rounded-xl shadow-md border border-gray-100"
                  initial={{ opacity: 0, x: -20 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.1 }} whileHover={{ x: 10 }}>
                  <div className="w-12 h-12 bg-gradient-to-br from-[#1E88E5] to-[#00BCD4] rounded-xl flex items-center justify-center text-white">{item.icon}</div>
                  <div><div className="text-xs text-gray-500 uppercase tracking-wider">{item.label}</div><div className="font-semibold text-gray-900">{item.text}</div></div>
                </motion.div>
              ))}
            </div>
          </motion.div>

          <motion.div initial={{ opacity: 0, x: 50 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} className="bg-white rounded-3xl shadow-2xl p-8 md:p-10 border border-gray-100">
            <AnimatePresence>
              {isSuccess && (
                <motion.div initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -20 }}
                  className="mb-6 p-4 bg-green-50 border border-green-200 rounded-xl flex items-center gap-3 text-green-700">
                  <FaCheck className="w-5 h-5 flex-shrink-0" />
                  <div><p className="font-semibold">Appointment Booked Successfully!</p><p className="text-sm">We will contact you shortly.</p></div>
                </motion.div>
              )}
            </AnimatePresence>

            <form onSubmit={handleSubmit} className="space-y-5">
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">Full Name *</label>
                <input type="text" name="name" value={formData.name} onChange={handleChange}
                  className={`w-full px-4 py-3 rounded-xl border-2 transition-all duration-300 focus:outline-none ${errors.name ? 'border-red-300 bg-red-50' : 'border-gray-200 focus:border-[#1E88E5] focus:shadow-lg focus:shadow-[#1E88E5]/10'}`}
                  placeholder="Enter your full name" />
                {errors.name && <p className="text-red-500 text-sm mt-1">{errors.name}</p>}
              </div>
              <div className="grid md:grid-cols-2 gap-5">
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">Phone Number *</label>
                  <input type="tel" name="phone" value={formData.phone} onChange={handleChange}
                    className={`w-full px-4 py-3 rounded-xl border-2 transition-all duration-300 focus:outline-none ${errors.phone ? 'border-red-300 bg-red-50' : 'border-gray-200 focus:border-[#1E88E5] focus:shadow-lg focus:shadow-[#1E88E5]/10'}`}
                    placeholder="+91 98765 43210" />
                  {errors.phone && <p className="text-red-500 text-sm mt-1">{errors.phone}</p>}
                </div>
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">Email *</label>
                  <input type="email" name="email" value={formData.email} onChange={handleChange}
                    className={`w-full px-4 py-3 rounded-xl border-2 transition-all duration-300 focus:outline-none ${errors.email ? 'border-red-300 bg-red-50' : 'border-gray-200 focus:border-[#1E88E5] focus:shadow-lg focus:shadow-[#1E88E5]/10'}`}
                    placeholder="your@email.com" />
                  {errors.email && <p className="text-red-500 text-sm mt-1">{errors.email}</p>}
                </div>
              </div>
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">Select Service *</label>
                <select name="service" value={formData.service} onChange={handleChange}
                  className={`w-full px-4 py-3 rounded-xl border-2 transition-all duration-300 focus:outline-none bg-white ${errors.service ? 'border-red-300 bg-red-50' : 'border-gray-200 focus:border-[#1E88E5] focus:shadow-lg focus:shadow-[#1E88E5]/10'}`}>
                  <option value="">Choose a service</option>
                  {services.map(s => <option key={s} value={s}>{s}</option>)}
                </select>
                {errors.service && <p className="text-red-500 text-sm mt-1">{errors.service}</p>}
              </div>
              <div className="grid md:grid-cols-2 gap-5">
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">Preferred Date *</label>
                  <input type="date" name="date" value={formData.date} onChange={handleChange} min={new Date().toISOString().split('T')[0]}
                    className={`w-full px-4 py-3 rounded-xl border-2 transition-all duration-300 focus:outline-none ${errors.date ? 'border-red-300 bg-red-50' : 'border-gray-200 focus:border-[#1E88E5] focus:shadow-lg focus:shadow-[#1E88E5]/10'}`} />
                  {errors.date && <p className="text-red-500 text-sm mt-1">{errors.date}</p>}
                </div>
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">Time Slot *</label>
                  <select name="time" value={formData.time} onChange={handleChange}
                    className={`w-full px-4 py-3 rounded-xl border-2 transition-all duration-300 focus:outline-none bg-white ${errors.time ? 'border-red-300 bg-red-50' : 'border-gray-200 focus:border-[#1E88E5] focus:shadow-lg focus:shadow-[#1E88E5]/10'}`}>
                    <option value="">Select time</option>
                    {timeSlots.map(t => <option key={t} value={t}>{t}</option>)}
                  </select>
                  {errors.time && <p className="text-red-500 text-sm mt-1">{errors.time}</p>}
                </div>
              </div>
              <button type="submit" disabled={isSubmitting}
                className="w-full py-4 bg-gradient-to-r from-[#1E88E5] to-[#00BCD4] text-white font-bold rounded-xl hover:shadow-xl hover:shadow-[#1E88E5]/30 transition-all duration-300 hover:scale-[1.02] disabled:opacity-70 disabled:cursor-not-allowed flex items-center justify-center gap-2">
                {isSubmitting ? (
                  <><motion.div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full" animate={{ rotate: 360 }} transition={{ duration: 1, repeat: Infinity, ease: "linear" }} /> Booking...</>
                ) : (
                  <><FaCalendarCheck /> Book Appointment</>
                )}
              </button>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
