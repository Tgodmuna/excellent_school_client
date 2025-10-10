import Header from '../components/header/Header';
import HeroImage from '../components/hero/HeroImage';
import Statistics from '../components/statistics/Statistics';
import Intro from '../components/about/Intro';
import NewsEvents from '../components/news/NewsEvents';
import Testimonials from '../components/Testimonials/Testimonial';
import Footer from '../components/footer/Footer';

const Layout = () => {
  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <main className={'flex-grow'}>
        <HeroImage />
        <Statistics />
        <Intro />
        <NewsEvents />
        <Testimonials />
      </main>
      <Footer />
    </div>
  );
};

export default Layout;
