import React, { useMemo, useState } from 'react';
import { motion } from 'framer-motion';
import { newsData } from './news_data';
import NewsTabs from './NewsTabs';

const NewsEvents: React.FC = () => {
  const [activeTab, setActiveTab] = useState('events');
  const [filtered, setFiltered] = useState<null | typeof newsData>(null);

  React.useEffect(() => {
    const filteredNews = () =>
      newsData.filter( item => item.category === activeTab );
    console.log('Filtering news for category:', activeTab, filteredNews());

    console.log('Tab changed, re-filtering now:', activeTab);
    setFiltered(filteredNews);
  }, [activeTab]);

  return (
    <section className="relative py-16 bg-gradient-to-r from-gray-50 via-white to-gray-100 overflow-hidden">
      <div className="container mx-auto px-4 text-center">
        <motion.h2
          className="text-4xl font-Berkshire uppercase mb-6 text-secondary"
          initial={{ opacity: 0, y: -20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          Latest News & Events
        </motion.h2>

        {/* Tabs */}
        <NewsTabs activeTab={activeTab} setActiveTab={setActiveTab} />

        {/* News Grid */}
        <motion.div
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={{
            hidden: {},
            visible: {
              transition: { staggerChildren: 0.2 },
            },
          }}
        >
          {filtered && filtered.length > 0
            ? filtered?.map((news, i) => (
                <motion.div
                  key={news.id}
                  className="bg-white rounded-2xl shadow-lg overflow-hidden hover:shadow-2xl transition-all duration-500 group"
                  variants={{
                    hidden: { opacity: 0, y: 50 },
                    visible: {
                      opacity: 1,
                      y: 0,
                      transition: {
                        delay: i * 0.1,
                        type: 'spring',
                        stiffness: 120,
                        damping: 15,
                      },
                    },
                  }}
                whileHover={ { scale: 1.03 } }
                whileInView={ { opacity: 1, y: 0, } }
                >
                  <div className="relative w-full h-52 overflow-hidden">
                    <motion.img
                      src={news.image}
                      alt={news.title}
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                    />
                    <div className="absolute top-4 left-4 bg-secondary/80 text-white text-xs px-3 py-1 rounded-full">
                      {news.category.toUpperCase()}
                    </div>
                  </div>
                  <div className="p-6 text-left">
                    <h3 className="text-xl font-bold mb-2 text-secondary">
                      {news.title}
                    </h3>
                    <p className="text-gray-600 text-sm mb-4">
                      {news.description}
                    </p>
                    <div className="flex justify-between items-center text-sm text-gray-500">
                      <span>{news.date}</span>
                      <motion.button
                        className="text-secondary font-semibold hover:underline"
                        whileHover={{ scale: 1.1 }}
                      >
                        Read More →
                      </motion.button>
                    </div>
                  </div>
                </motion.div>
              ))
            : 'No news items available for this category.'}
        </motion.div>
      </div>

      {/* Floating background shapes */}
      <motion.div
        className="absolute top-20 left-20 w-24 h-24 bg-secondary/10 rounded-full blur-3xl"
        animate={{ y: [0, 30, 0], opacity: [0.8, 1, 0.8] }}
        transition={{ duration: 6, repeat: Infinity }}
      />
      <motion.div
        className="absolute bottom-20 right-20 w-32 h-32 bg-primary/10 rounded-full blur-3xl"
        animate={{ y: [0, -30, 0], opacity: [0.8, 1, 0.8] }}
        transition={{ duration: 8, repeat: Infinity }}
      />
    </section>
  );
};

export default NewsEvents;
