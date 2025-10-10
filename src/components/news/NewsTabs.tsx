import { motion } from 'framer-motion';
import React, { useState } from 'react';
import tabsData from './news_tabData';

const NewsTabs: React.FC<{
  activeTab: string;
  setActiveTab: React.Dispatch<React.SetStateAction<string>>;
}> = ({ activeTab, setActiveTab }) => {
  const [newsTabData] = useState(tabsData);
  return (
    <div className="flex flex-wrap justify-center gap-3 mb-10">
      {newsTabData.map(tab => (
        <motion.button
          key={tab.key}
          onClick={() => {
            setActiveTab(tab.key);
            // alert(`Tab changed to: ${tab.key}`);
          }}
          className={`flex items-center gap-2 px-5 py-2 rounded-full border transition-all duration-300 ${
            activeTab === tab.key
              ? 'bg-secondary text-white shadow-lg'
              : 'bg-white text-secondary border-secondary hover:bg-secondary/10'
          }`}
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
        >
          {tab.icon}
          <span>{tab.label}</span>
        </motion.button>
      ))}
    </div>
  );
};

export default NewsTabs;
