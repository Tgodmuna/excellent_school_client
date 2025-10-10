import React from "react";
import { motion } from "framer-motion";
import { TestimonialProps } from "./testimonials.data";

const TestimonialCard: React.FC<{ testimonial: TestimonialProps }> = ({
  testimonial,
}) => {
  return (
    <motion.div
      className="bg-white p-6 rounded-2xl shadow-lg flex flex-col items-center text-center relative overflow-hidden"
      whileHover={{ scale: 1.05 }}
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6, ease: "easeOut" }}
    >
      {/* Profile Image */}
      <motion.div
        className="w-20 h-20 rounded-full overflow-hidden border-4 border-secondary mb-4"
        whileHover={{ rotate: 5 }}
      >
        <img
          src={testimonial.image}
          alt={testimonial.name}
          className="w-full h-full object-cover"
        />
      </motion.div>

      {/* Quote Message */}
      <p className="text-gray-600 italic mb-3 leading-relaxed">
        “{testimonial.message}”
      </p>

      {/* Name and Role */}
      <h4 className="text-lg font-semibold text-secondary">
        {testimonial.name}
      </h4>
      <p className="text-sm text-gray-500">{testimonial.role}</p>

      {/* Decorative blur */}
      <motion.div
        className="absolute -bottom-10 -right-10 w-24 h-24 bg-secondary/10 rounded-full blur-2xl"
        animate={{ y: [0, -20, 0], opacity: [0.6, 1, 0.6] }}
        transition={{ duration: 5, repeat: Infinity }}
      />
    </motion.div>
  );
};

export default TestimonialCard;
