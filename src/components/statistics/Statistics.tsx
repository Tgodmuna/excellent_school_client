import React, { useEffect, useRef, useState } from 'react';
import { secondarySchoolStatistics } from './statistics.data';

const Statistics: React.FC<{ statistics?: StatisticsProps[] }> = ({
  statistics = secondarySchoolStatistics,
}) => {
  const sectionRef = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);
  const [counts, setCounts] = useState<number[]>(statistics.map(() => 0));

  useEffect(() => {
    const observer = new IntersectionObserver(
      entries => {
        const [entry] = entries;
        if (entry.isIntersecting) {
          setVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.5 }
    );

    if (sectionRef.current) observer.observe(sectionRef.current);

    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!visible) return;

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
  }, [visible, statistics]);

  return (
    <div
      ref={sectionRef}
      className="flex flex-col items-center justify-center my-10 bg-secondary p-6 rounded-lg shadow-lg overflow-hidden"
    >
      <h2 className="text-2xl font-Berkshire uppercase mb-4 text-white">
        our statistics over the years
      </h2>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 w-full max-w-4xl">
        {statistics.map((stat, i) => (
          <div
            key={stat.id}
            className="bg-white p-6 rounded-lg shadow-md text-center transform transition-all duration-500 hover:scale-105 hover:shadow-xl"
          >
            <stat.icon className="h-8 w-8 text-secondary m-auto mb-2" />
            <h3 className="font-bold text-lg mb-1">{stat.title}</h3>
            <p className="text-3xl font-extrabold text-secondary">
              {typeof stat.value === 'number' ? counts[i] : stat.value}
            </p>
            <p className="text-sm text-gray-600 mt-1">{stat.description}</p>
          </div>
        ))}
      </div>
    </div>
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
