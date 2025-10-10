import React from 'react';

const FooterCopyright = () => {
  return (
    <div className="text-center text-gray-400 text-sm mt-6">
      <p>
        © {new Date().getFullYear()} Excellent Institute. All rights reserved.
      </p>
      <p className="mt-2">
        Designed & Developed by{' '}
        <a
          href="https://github.com/Tgodmuna"
          target="_blank"
          rel="noopener noreferrer"
          className="text-blue-400 hover:underline"
        >
          ThankGod Munachimso Agu (Tgod), +2348137808640
        </a>{' '}
        — Passionate Full Stack Developer from Nigeria.
      </p>
    </div>
  );
};

export default FooterCopyright;
