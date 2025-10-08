import React from 'react';
import Header from '../components/header/Header';
import HeroImage from '../components/hero/HeroImage';
import Statistics from '../components/statistics/Statistics';

const Layout = () => {
  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <main className={'flex-grow'}>
        <HeroImage />
        <Statistics />
      </main>
      <footer>
        <h3>Footer</h3>
      </footer>
    </div>
  );
};

export default Layout;
