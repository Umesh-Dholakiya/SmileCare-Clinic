import React from 'react';
import { motion } from 'framer-motion';
import { FaTooth, FaAward, FaUserMd, FaHospital, FaHeart, FaShieldAlt, FaMicroscope, FaCheckCircle, FaArrowRight, FaFacebook, FaInstagram, FaTwitter, FaCheck, FaCalendarCheck, FaUser } from 'react-icons/fa';
import { Link } from 'react-router-dom';

const About = () => {
  const teamMembers = [
    { name: 'Dr. Amit Patel', role: 'Lead Implantologist', img: 'https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?w=800&q=80', patients: '10K+', exp: '18+', bio: 'Expert in complex dental implants and full mouth rehabilitation.' },
    { name: 'Dr. Priya Shah', role: 'Orthodontist', img: 'https://images.unsplash.com/photo-1594824476967-48c8b964273f?w=800&q=80', patients: '5K+', exp: '12+', bio: 'Specialist in invisible aligners and aesthetic orthodontic solutions.' },
    { name: 'Dr. Rahul Mehta', role: 'Endodontist', img: 'https://images.unsplash.com/photo-1622253692010-333f2da6031d?w=800&q=80', patients: '7K+', exp: '15+', bio: 'Renowned for painless root canal treatments using advanced tech.' },
    { name: 'Dr. Sneha Vyas', role: 'Periodontist', img: 'https://plus.unsplash.com/premium_photo-1661755107647-0d4cd0b64e5c?w=800&q=80', patients: '3K+', exp: '8+', bio: 'Expert in gum health treatments and aesthetic periodontal surgery.' },
    { name: 'Dr. Vikram Rathore', role: 'Oral Surgeon', img: 'https://images.unsplash.com/photo-1537368910025-700350fe46c7?w=800&q=80', patients: '6K+', exp: '14+', bio: 'Specialist in maxillofacial surgery and complex wisdom tooth extractions.' },
    { name: 'Dr. Ananya Sharma', role: 'Pedodontist', img: 'https://images.unsplash.com/photo-1683349370055-7eba66a404c6?q=80&w=687', patients: '4K+', exp: '10+', bio: 'Dedicated to providing gentle and friendly dental care for children.' }
  ];

  const infrastructureTech = [
    { icon: <FaMicroscope />, title: 'Digital X-Rays', text: '90% less radiation than traditional x-rays.' },
    { icon: <FaHospital />, title: 'Intraoral Scanners', text: 'No more messy molds for crowns or braces.' },
    { icon: <FaShieldAlt />, title: 'Advanced Sterilization', text: 'Class B Autoclaves for 100% safety.' }
  ];

  const coreValues = [
    { icon: <FaCheckCircle />, title: 'Integrity', text: 'We believe in transparent pricing and honest clinical advice. No unnecessary treatments, ever.' },
    { icon: <FaHospital />, title: 'Innovation', text: 'Investing in the latest 3D imaging, laser dentistry, and digital scanners for precise results.' },
    { icon: <FaUserMd />, title: 'Compassion', text: 'We understand dental anxiety. Our team is trained to provide a gentle, supportive experience.' }
  ];

  return (
    <div className="pt-24 bg-white">
      {/* 1. Hero Section */}
      <section className="bg-gradient-to-br from-[#1565C0] to-[#00BCD4] py-24 relative overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          {[...Array(15)].map((_, i) => (
            <FaTooth key={i} className="absolute text-white" style={{ left: `${Math.random() * 100}%`, top: `${Math.random() * 100}%`, fontSize: `${20 + Math.random() * 40}px` }} />
          ))}
        </div>
        <div className="max-w-7xl mx-auto px-4 text-center relative z-10">
          <motion.span initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="text-[#00E5FF] font-bold tracking-widest uppercase text-sm mb-4 block">Dedicated to your smile</motion.span>
          <motion.h1 className="text-4xl md:text-6xl font-bold text-white mb-6" initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }}>Excellence in Dental Care</motion.h1>
          <p className="text-xl text-white/80 max-w-2xl mx-auto leading-relaxed">For over 18 years, SmileCare has been the beacon of advanced, compassionate, and pain-free dentistry in Ahmedabad.</p>
        </div>
      </section>

      {/* 2. Our Legacy / Story */}
      <section className="py-24 overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <motion.div initial={{ opacity: 0, x: -50 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }}>
              <div className="relative">
                <div className="absolute -inset-4 bg-gradient-to-br from-[#1E88E5]/20 to-[#00BCD4]/20 rounded-3xl blur-2xl" />
                <img src="https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?w=800&q=80" alt="Dr. Amit Patel" className="relative rounded-3xl shadow-2xl w-full h-[500px] object-cover" />
                <div className="absolute -bottom-8 -right-8 bg-white p-6 rounded-2xl shadow-xl border border-gray-100 hidden md:block">
                  <div className="text-3xl font-bold text-[#1E88E5]">18+ Years</div>
                  <div className="text-gray-600 font-medium">Of Clinical Excellence</div>
                </div>
              </div>
            </motion.div>
            <motion.div initial={{ opacity: 0, x: 50 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }}>
              <h2 className="text-3xl md:text-5xl font-bold text-gray-900 mb-6">Our Legacy & Mission</h2>
              <p className="text-gray-600 text-lg leading-relaxed mb-6">
                Founded in 2006 by <span className="text-[#1E88E5] font-bold">Dr. Amit Patel</span>, SmileCare was built on a simple yet profound philosophy: every patient deserves a smile they are proud to share. What started as a small clinic has grown into Ahmedabad's most trusted multi-speciality dental hub.
              </p>
              <p className="text-gray-600 text-lg leading-relaxed mb-8">
                Our mission is to combine art and science to provide exceptional dental care. We focus not just on treating symptoms, but on improving the overall quality of life for our patients through preventive education and innovative restorative treatments.
              </p>
              <div className="grid grid-cols-2 gap-6">
                <div className="flex gap-4">
                  <div className="w-12 h-12 bg-blue-50 rounded-xl flex items-center justify-center text-[#1E88E5] shrink-0"><FaHeart /></div>
                  <div><h4 className="font-bold text-gray-900">Patient First</h4><p className="text-sm text-gray-500">Your comfort is our top priority.</p></div>
                </div>
                <div className="flex gap-4">
                  <div className="w-12 h-12 bg-cyan-50 rounded-xl flex items-center justify-center text-[#00BCD4] shrink-0"><FaShieldAlt /></div>
                  <div><h4 className="font-bold text-gray-900">Highest Hygiene</h4><p className="text-sm text-gray-500">Global sterilization standards.</p></div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* 3. Core Values */}
      <section className="py-24 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="mb-16">
            <h2 className="text-3xl md:text-5xl font-bold text-gray-900 mb-4">Values That Define Us</h2>
            <div className="w-20 h-1 bg-gradient-to-r from-[#1E88E5] to-[#00BCD4] mx-auto rounded-full" />
          </motion.div>
          <div className="grid md:grid-cols-3 gap-8">
            {coreValues.map((val, i) => (
              <motion.div key={i} className="bg-white p-8 rounded-3xl shadow-lg border border-gray-100" initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.1 }}>
                <div className="w-16 h-16 bg-gradient-to-br from-[#1E88E5] to-[#00BCD4] rounded-2xl flex items-center justify-center text-white text-2xl mx-auto mb-6">{val.icon}</div>
                <h3 className="text-xl font-bold text-gray-900 mb-4">{val.title}</h3>
                <p className="text-gray-600 leading-relaxed">{val.text}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* 4. Technology & Infrastructure */}
      <section className="py-24 overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <motion.div initial={{ opacity: 0, x: -50 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }}>
              <h2 className="text-3xl md:text-5xl font-bold text-gray-900 mb-6">Cutting-Edge Infrastructure</h2>
              <p className="text-gray-600 text-lg mb-8">We believe that the best care requires the best tools. Our clinic is equipped with the latest dental technology to ensure faster healing and more predictable outcomes.</p>
              <div className="space-y-4">
                {infrastructureTech.map((tech, i) => (
                  <div key={i} className="flex gap-4 p-4 rounded-2xl hover:bg-gray-50 transition-colors group">
                    <div className="text-2xl text-[#1E88E5] mt-1 group-hover:scale-110 transition-transform">{tech.icon}</div>
                    <div><h4 className="font-bold text-gray-900">{tech.title}</h4><p className="text-gray-500">{tech.text}</p></div>
                  </div>
                ))}
              </div>
            </motion.div>
            <motion.div initial={{ opacity: 0, x: 50 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} className="relative">
              <div className="relative z-10 w-4/5 ml-auto">
                <img src="https://images.unsplash.com/photo-1629909613654-28e377c37b09?w=800&q=80" alt="Clinic Office" className="rounded-3xl shadow-2xl border-8 border-white" />
              </div>
              <div className="absolute top-1/4 left-0 z-20 w-1/2">
                <img src="https://images.unsplash.com/photo-1579684385127-1ef15d508118?w=600&q=80" alt="Dental Tech" className="rounded-3xl shadow-2xl border-8 border-white" />
              </div>
              <div className="absolute -bottom-10 -right-10 w-40 h-40 bg-gradient-to-br from-[#1E88E5] to-[#00BCD4] rounded-full blur-3xl opacity-20" />
            </motion.div>
          </div>
        </div>
      </section>

      {/* 5. Team Section */}
      <section className="py-24 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="mb-16">
            <h2 className="text-3xl md:text-5xl font-bold text-gray-900 mb-4">Meet Our Expert Specialists</h2>
            <div className="w-20 h-1 bg-gradient-to-r from-[#1E88E5] to-[#00BCD4] mx-auto rounded-full" />
            <p className="text-gray-600 mt-4 max-w-2xl mx-auto">A team of dedicated professionals committed to your oral health and smile transformation.</p>
          </motion.div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-10">
            {teamMembers.map((member, i) => (
              <motion.div key={i} className="bg-white rounded-[3rem] overflow-hidden shadow-xl border border-gray-100 group hover:shadow-2xl transition-all duration-500"
                initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.1 }}>
                <div className="relative h-80 m-5 rounded-[2.5rem] overflow-hidden">
                  <img src={member.img} alt={member.name} className="w-full h-full object-cover object-top transition-transform duration-700 group-hover:scale-110" />
                </div>
                <div className="px-10 pb-10 text-left">
                  <div className="flex items-center gap-5 mb-4 text-xs font-bold text-gray-500">
                    <span className="flex items-center gap-2"><FaUser className="text-[#1E88E5] text-sm" /> {member.patients} Patients</span>
                    <span className="flex items-center gap-2"><FaCalendarCheck className="text-[#1E88E5] text-sm" /> {member.exp} Years Exp</span>
                  </div>
                  <div className="flex items-center justify-between mb-3">
                    <h4 className="text-2xl font-bold text-gray-900">{member.name}</h4>
                    <div className="w-6 h-6 bg-[#1E88E5] rounded-full flex items-center justify-center text-white text-[10px]">
                      <FaCheck />
                    </div>
                  </div>
                  <p className="text-[#1E88E5] font-bold text-base mb-4">{member.role}</p>
                  <p className="text-gray-500 text-sm leading-relaxed mb-8 line-clamp-2">{member.bio}</p>
                  <Link to="/contact" className="w-full flex items-center justify-center gap-3 py-4 bg-gray-50 border border-gray-100 rounded-2xl text-sm font-bold text-gray-700 hover:bg-[#1E88E5] hover:text-white hover:border-[#1E88E5] transition-all duration-300 shadow-sm">
                    <FaCalendarCheck className="text-base" /> Book an Appointment
                  </Link>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* 6. Call to Action */}
      <section className="py-24 bg-gradient-to-r from-[#1E88E5] to-[#00BCD4]">
        <div className="max-w-4xl mx-auto px-4 text-center text-white">
          <h2 className="text-3xl md:text-5xl font-bold mb-6">Ready for a Life-Changing Smile?</h2>
          <p className="text-xl mb-10 opacity-90">Join 10,000+ happy patients who trust SmileCare for their dental health.</p>
          <div className="flex flex-wrap justify-center gap-4">
            <Link to="/contact" className="px-10 py-4 bg-white text-[#1E88E5] font-bold rounded-full hover:shadow-2xl transition-all hover:scale-105">
              Book Appointment
            </Link>
            <a href="tel:+919825123456" className="px-10 py-4 border-2 border-white/30 font-bold rounded-full hover:bg-white/10 transition-all">
              Call +91 98251 23456
            </a>
          </div>
        </div>
      </section>
    </div>
  );
};

export default About;
