import React from 'react';
import { motion } from 'framer-motion';

const Intro = () => {
  return (
    <section className="relative flex flex-col items-center justify-center text-center py-16 px-6 bg-gradient-to-b from-white to-gray-100 overflow-hidden">
      {/* Background soft circle */}
      <div className="absolute top-20 -left-20 w-72 h-72 bg-yellow-200 opacity-20 rounded-full blur-3xl"></div>
      <div className="absolute bottom-20 -right-20 w-72 h-72 bg-yellow-300 opacity-10 rounded-full blur-2xl"></div>

      <motion.h1
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="text-2xl md:text-3xl text-yellow-600 font-poppins font-semibold mb-2 tracking-wide"
      >
        We are the best school..!
      </motion.h1>

      <motion.h2
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 1 }}
        className="text-3xl md:text-5xl font-berkshire text-gray-800 mb-6"
      >
        Welcome to <span className="text-yellow-600">Excellent School</span>
      </motion.h2>

      {/* Video container */}
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        whileInView={{ opacity: 1, scale: 1 }}
        transition={{ duration: 1.2 }}
        className="relative w-full max-w-3xl rounded-2xl overflow-hidden shadow-xl"
      >
        <video
          src="/assets/videos/intro/temp_vid.mp4"
          className="w-full h-auto object-cover"
          autoPlay
          loop
          muted
          playsInline
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent"></div>
        <div className="absolute bottom-6 left-6 text-left text-white">
          <h3 className="text-xl md:text-2xl font-semibold">
            Nurturing Brilliance,
          </h3>
          <p className="text-sm md:text-base opacity-90">
            Building bright futures every day
          </p>
        </div>
      </motion.div>

      {/* Paragraph */}
      <motion.p
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        transition={{ delay: 0.4, duration: 1 }}
        className="text-lg md:text-xl text-gray-700 mt-6 max-w-2xl font-poppins"
      >
        At Excellent School, we believe in nurturing talents, shaping character,
        and inspiring confidence for the leaders of tomorrow.
      </motion.p>

      {/* Learn More Button */}
      <motion.button
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        className="mt-6 px-6 py-3 bg-yellow-500 text-white font-semibold rounded-full shadow-md hover:bg-yellow-600 transition-all duration-300"
      >
        Learn More
      </motion.button>
    </section>
  );
};

export default Intro;
