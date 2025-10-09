import React from 'react';
import Header from '../components/header/Header';
import HeroImage from '../components/hero/HeroImage';
import Statistics from '../components/statistics/Statistics';
import Intro from '../components/about/Intro';

const Layout = () => {
  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <main className={'flex-grow'}>
        <HeroImage />
        <Statistics />
        <Intro />
      </main>
      <footer>
        <h3>Footer</h3>
      </footer>
    </div>
  );
};

export default Layout;
