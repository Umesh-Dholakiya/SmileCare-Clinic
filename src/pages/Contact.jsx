import React from 'react';
import { motion } from 'framer-motion';
import { ContactSection, AppointmentSection } from '../components/common/ContactComponents';

const Contact = () => {
  return (
    <div className="pt-24">
      <section className="bg-gradient-to-br from-[#1565C0] to-[#00BCD4] py-24">
        <div className="max-w-7xl mx-auto px-4 text-center">
          <motion.h1 className="text-4xl md:text-6xl font-bold text-white mb-6" initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }}>Contact Us</motion.h1>
          <p className="text-xl text-white/80 max-w-2xl mx-auto">We are here to help. Reach out to us for appointments or inquiries.</p>
        </div>
      </section>
      <ContactSection />
      <AppointmentSection />
    </div>
  );
};

export default Contact;
