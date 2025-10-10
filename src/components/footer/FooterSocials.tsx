import React from 'react';
import { Facebook, Twitter, Instagram, Linkedin, Youtube } from 'lucide-react';

const FooterSocials = () => {
  const socials = [
    { icon: <Facebook />, href: 'https://facebook.com' },
    { icon: <Twitter />, href: 'https://twitter.com' },
    { icon: <Instagram />, href: 'https://instagram.com' },
    { icon: <Linkedin />, href: 'https://linkedin.com' },
    { icon: <Youtube />, href: 'https://youtube.com' },
  ];

  return (
    <div className="flex flex-wrap items-center justify-center sm:justify-between gap-6">
      <div className="flex gap-4">
        {socials.map((item, index) => (
          <a
            key={index}
            href={item.href}
            target="_blank"
            rel="noopener noreferrer"
            className="text-gray-400 hover:text-blue-400 transition-colors duration-200"
          >
            {item.icon}
          </a>
        ))}
      </div>
    </div>
  );
};

export default FooterSocials;
