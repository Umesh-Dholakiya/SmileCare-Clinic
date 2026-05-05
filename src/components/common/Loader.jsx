import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { FaTooth } from 'react-icons/fa';

const Loader = ({ onComplete }) => {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setProgress(prev => {
        if (prev >= 100) {
          clearInterval(interval);
          setTimeout(onComplete, 500);
          return 100;
        }
        return prev + 2;
      });
    }, 50);
    return () => clearInterval(interval);
  }, [onComplete]);

  return (
    <motion.div
      className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-white"
      exit={{ opacity: 0 }}
      transition={{ duration: 0.5 }}
    >
      <motion.div
        animate={{ scale: [1, 1.2, 1], rotate: [0, 10, -10, 0] }}
        transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
        className="mb-8"
      >
        <FaTooth className="w-24 h-24 text-[#1E88E5]" />
      </motion.div>
      <h2 className="text-2xl font-bold text-[#1565C0] mb-2 tracking-wide">SmileCare</h2>
      <p className="text-gray-500 mb-6 text-sm tracking-widest uppercase">Dental Excellence</p>
      <div className="w-64 h-1 bg-gray-200 rounded-full overflow-hidden">
        <motion.div className="h-full bg-gradient-to-r from-[#1E88E5] to-[#00BCD4]" initial={{ width: 0 }} animate={{ width: `${progress}%` }} />
      </div>
      <p className="mt-3 text-gray-400 text-sm">{progress}%</p>
    </motion.div>
  );
};

export default Loader;
