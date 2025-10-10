import React from 'react';
import FooterLinks from './FooterLinks';
import FooterSocials from './FooterSocials';
import FooterCopyright from './FooterCopyright';

const Footer = () => {
  return (
    <footer className="bg-gray-900 text-gray-200 pt-12 pb-6 mt-10">
      <div className="max-w-7xl mx-auto px-4 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-10">
        {/* About the school */}
        <div>
          <h2 className="text-xl font-semibold text-white mb-4">
            About Our School
          </h2>
          <p className="text-sm leading-relaxed text-gray-400">
            Our mission is to nurture students to achieve academic excellence,
            develop moral integrity, and become globally responsible citizens.
            We combine modern technology with traditional learning to create a
            strong foundation for success.
          </p>
        </div>

        {/* Quick Links */}
        <FooterLinks
          title="Quick Links"
          links={[
            { label: 'Home', href: '/' },
            { label: 'About Us', href: '/about' },
            { label: 'Academics', href: '/academics' },
            { label: 'Admission', href: '/admission' },
            { label: 'News & Events', href: '/news' },
            { label: 'Contact Us', href: '/contact' },
          ]}
        />

        {/* Academics */}
        <FooterLinks
          title="Academic Resources"
          links={[
            { label: 'Curriculum', href: '/curriculum' },
            { label: 'Subjects & Syllabus', href: '/subjects' },
            { label: 'Examination Guide', href: '/exams' },
            { label: 'WAEC & NECO Past Questions', href: '/past-questions' },
            { label: 'E-learning Portal', href: '/elearning' },
          ]}
        />

        {/* Student Support */}
        <FooterLinks
          title="Student Resources"
          links={[
            { label: 'Library Access', href: '/library' },
            { label: 'Clubs & Societies', href: '/clubs' },
            { label: 'Parent Portal', href: '/parents' },
            { label: 'Career Guidance', href: '/career' },
            { label: 'Counselling Unit', href: '/counselling' },
          ]}
        />
      </div>

      <div className="max-w-7xl mx-auto px-4 mt-10 border-t border-gray-700 pt-8">
        <FooterSocials />
        <FooterCopyright />
      </div>
    </footer>
  );
};

export default Footer;
