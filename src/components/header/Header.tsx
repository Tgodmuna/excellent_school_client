import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import HamburgerMenuButton from './Hamburger';
import Logo from './Logo';
import navLinks from './NavData';
import NavItem from './NavItem';

const Header = () => {
  const [isOpen, setIsOpen] = React.useState<boolean>(false);

  const toggleMenu = () => setIsOpen(!isOpen);

  return (
    <header className="bg-secondary text-gray-200 p-3 shadow-md sticky top-0 z-50 backdrop-blur-md bg-opacity-90">
      <div className="flex items-center justify-between max-w-7xl mx-auto">
        <Logo />

        {/* Desktop Navigation */}
        <nav className="hidden md:flex space-x-8">
          {navLinks.map(link => (
            <NavItem key={link.label} link={link} />
          ))}
        </nav>

        {/* Hamburger for mobile */}
        <div className="md:hidden">
          <HamburgerMenuButton onClick={toggleMenu} isOpen={isOpen} />
        </div>
      </div>

      {/* Mobile Sidebar */}
      <AnimatePresence>
        {isOpen && (
          <motion.aside
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', stiffness: 80 }}
            className="fixed top-0 right-0 w-3/4 h-full bg-secondary text-white shadow-2xl z-40 p-6 flex flex-col space-y-4"
          >
            <button
              onClick={toggleMenu}
              className="text-white font-bold self-end text-2xl"
            >
              ✕
            </button>
            {navLinks.map(link => (
              <div key={link.label}>
                <p className="font-semibold text-lg mb-2">{link.label}</p>
                {link.children && (
                  <ul className="pl-4 space-y-1 text-gray-300">
                    {link.children.map(child => (
                      <li key={child}>{child}</li>
                    ))}
                  </ul>
                )}
              </div>
            ))}
          </motion.aside>
        )}
      </AnimatePresence>
    </header>
  );
};

export default Header;
