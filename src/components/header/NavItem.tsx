/* eslint-disable jsx-a11y/anchor-is-valid */
import { AnimatePresence, motion } from 'framer-motion';
import React from 'react';
import type { NavLink } from './NavData';

const NavItem = ({ link }: { link: NavLink }) => {
  const [isHovered, setIsHovered] = React.useState(false);

  return (
    <div
      className="relative group bg "
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      <button className="text-white hover:text-yellow-400 font-semibold text-lg relative group transition-all">
        {link.label}
        <span className="absolute left-0 bottom-0 w-0 h-[2px] bg-yellow-400 group-hover:w-full transition-all duration-300"></span>
      </button>

      <AnimatePresence>
        {isHovered && link.children && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.3 }}
            className="absolute left-0 mt-2 bg-primary bg-opacity-35 text-gray-700 rounded-lg shadow-lg overflow-hidden z-50 min-w-[200px]"
          >
            {link.children.map(child => (
              <a
                key={child}
                href="#"
                className="block px-4 py-2 hover:bg-yellow-100 hover:text-secondary transition-all"
              >
                {child}
              </a>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default NavItem;
