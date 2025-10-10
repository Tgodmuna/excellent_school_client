import React from 'react';
import { motion } from 'framer-motion';
import TestimonialCard from './TestimonialCard';
import { testimonialsData } from './testimonials.data';

const Testimonials: React.FC = () => {
  return (
    <section className="py-20 bg-gradient-to-br from-gray-50 via-white to-gray-100 relative overflow-hidden">
      <div className="container mx-auto px-6 text-center">
        {/* Header */}
        <motion.h2
          className="text-4xl font-Berkshire text-secondary mb-4"
          initial={{ opacity: 0, y: -30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          What People Say About Us
        </motion.h2>

        <motion.p
          className="text-gray-600 max-w-2xl mx-auto mb-10"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ delay: 0.3, duration: 0.8 }}
        >
          Hear from our students, parents, and staff — their experiences define
          the spirit of Excellent Institute.
        </motion.p>

        {/* Testimonials Grid */}
        <motion.div
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={{
            hidden: {},
            visible: { transition: { staggerChildren: 0.3 } },
          }}
        >
          {testimonialsData.map(t => (
            <TestimonialCard key={t.id} testimonial={t} />
          ))}
        </motion.div>
      </div>

      {/* Floating accent shapes */}
      <motion.div
        className="absolute top-10 left-20 w-32 h-32 bg-secondary/10 rounded-full blur-3xl"
        animate={{ y: [0, 30, 0], opacity: [0.8, 1, 0.8] }}
        transition={{ duration: 6, repeat: Infinity }}
      />
      <motion.div
        className="absolute bottom-10 right-20 w-40 h-40 bg-primary/10 rounded-full blur-3xl"
        animate={{ y: [0, -30, 0], opacity: [0.8, 1, 0.8] }}
        transition={{ duration: 8, repeat: Infinity }}
      />
    </section>
  );
};

export default Testimonials;
