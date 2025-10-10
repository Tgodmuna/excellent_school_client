import React, { useEffect, useRef, useState } from 'react';
import { motion, useAnimation, useInView } from 'framer-motion';
import { secondarySchoolStatistics } from './statistics.data';

const Statistics: React.FC<{ statistics?: StatisticsProps[] }> = ({
  statistics = secondarySchoolStatistics,
}) => {
  const sectionRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(sectionRef, { once: true, amount: 0.4 });
  const controls = useAnimation();

  const [counts, setCounts] = useState<number[]>(statistics.map(() => 0));

  // Animate counting when visible
  useEffect(() => {
    if (isInView) {
      controls.start('visible');

      const duration = 1500;
      const frameRate = 20;
      const totalFrames = duration / frameRate;

      statistics.forEach((stat, index) => {
        const target = typeof stat.value === 'number' ? stat.value : 0;
        let frame = 0;

        const counter = setInterval(() => {
          frame++;
          const progress = frame / totalFrames;
          const currentValue = Math.floor(target * progress);

          setCounts(prev => {
            const updated = [...prev];
            updated[index] = currentValue;
            return updated;
          });

          if (frame === totalFrames) clearInterval(counter);
        }, frameRate);
      });
    }
  }, [isInView, statistics, controls]);

  // Animation Variants
  const sectionVariant = {
    hidden: { opacity: 0, y: 60 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.8 } },
  };

  const cardVariant = (delay: number) => ({
    hidden: { opacity: 0, y: 40, scale: 0.95 },
    visible: {
      opacity: 1,
      y: 0,
      scale: 1,
      transition: { duration: 0.6, delay },
    },
  });

  return (
    <section
      ref={sectionRef}
      className="relative flex flex-col items-center justify-center py-16 px-6 bg-gradient-to-b from-yellow-600 via-yellow-500 to-yellow-400 rounded-2xl shadow-2xl overflow-hidden"
    >
      {/* Soft animated background blob */}
      <motion.div
        initial={{ opacity: 0.2, scale: 1 }}
        animate={{ opacity: [0.2, 0.4, 0.2], scale: [1, 1.1, 1] }}
        transition={{ duration: 8, repeat: Infinity }}
        className="absolute -top-32 -left-32 w-80 h-80 bg-white/30 blur-3xl rounded-full"
      />
      <motion.div
        initial={{ opacity: 0.2, scale: 1 }}
        animate={{ opacity: [0.2, 0.3, 0.2], scale: [1, 1.2, 1] }}
        transition={{ duration: 10, repeat: Infinity }}
        className="absolute -bottom-32 -right-32 w-72 h-72 bg-white/20 blur-3xl rounded-full"
      />

      {/* Section Heading */}
      <motion.h2
        variants={sectionVariant}
        initial="hidden"
        animate={isInView ? 'visible' : 'hidden'}
        className="text-3xl md:text-4xl font-berkshire text-white uppercase mb-10 tracking-wide z-10"
      >
        Our Statistics Over The Years
      </motion.h2>

      {/* Statistics Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 w-full max-w-5xl z-10">
        {statistics.map((stat, i) => (
          <motion.div
            key={stat.id}
            variants={cardVariant(i * 0.2)}
            initial="hidden"
            animate={isInView ? 'visible' : 'hidden'}
            whileHover={{
              scale: 1.05,
              boxShadow: '0px 8px 24px rgba(0,0,0,0.2)',
            }}
            className="bg-white rounded-xl p-6 shadow-lg text-center transition-all duration-500 hover:shadow-2xl"
          >
            <div className="flex justify-center mb-3">
              <motion.div
                initial={{ rotate: 0 }}
                whileHover={{ rotate: 360 }}
                transition={{ duration: 0.8 }}
              >
                <stat.icon className="h-10 w-10 text-yellow-500" />
              </motion.div>
            </div>
            <h3 className="font-semibold text-lg text-gray-800 mb-1">
              {stat.title}
            </h3>
            <p className="text-4xl font-extrabold text-yellow-600 drop-shadow-sm">
              {typeof stat.value === 'number' ? counts[i] : stat.value}
            </p>
            <p className="text-sm text-gray-600 mt-1">{stat.description}</p>
          </motion.div>
        ))}
      </div>
    </section>
  );
};

export default Statistics;

export interface StatisticsProps {
  id: number;
  title: string;
  value: number | string;
  icon: React.ElementType;
  description: string;
}
