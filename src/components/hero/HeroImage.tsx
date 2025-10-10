import React, { useEffect, useMemo, useState } from 'react';
import GenericBTN from '../../utils/GenericBTN';
import { ArrowBigRight } from 'lucide-react';

const HeroImage: React.FC = () => {
  const images = useMemo(
    () => [
      './assets/images/hero/hero_image1.png',
      './assets/images/hero/hero_image2.png',
    ],
    []
  );

  const [currentIndex, setCurrentIndex] = useState(0);
  const [nextIndex, setNextIndex] = useState(1);
  const [fade, setFade] = useState(false);

  useEffect(() => {
    const interval = setInterval(() => {
      setFade(true);

      // after fade-out duration, switch image
      setTimeout(() => {
        setCurrentIndex(prev => (prev + 1) % images.length);
        setNextIndex(prev => (prev + 1) % images.length);
        setFade(false);
      }, 1000);
    }, 4000);

    return () => clearInterval(interval);
  }, [images.length]);

  return (
    <section className="relative w-full h-[60vh] overflow-hidden">
      {/* Current Image */}
      <img
        key={currentIndex}
        src={images[currentIndex]}
        alt="Hero Current"
        className={`absolute inset-0 w-full h-full object-cover transition-all duration-1000 ease-in-out 
  ${
    fade
      ? 'opacity-0 brightness-50 scale-105'
      : 'opacity-100 brightness-100 scale-100'
  }`}
      />

      {/* Next Image */}
      <img
        key={nextIndex}
        src={images[nextIndex]}
        alt="Hero Next"
        className={`absolute inset-0 w-full h-full object-cover transition-all duration-[1700ms] ease-in-out 
  ${
    fade
      ? 'opacity-100 brightness-100 scale-100'
      : 'opacity-0 brightness-75 scale-105'
  }`}
      />

      {/* Overlay */}
      <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/30 to-transparent"></div>

      {/* Text */}
      <div className="absolute inset-0 flex flex-col items-center justify-center text-gray-200 shadow-md shadow-black text-center px-4">
        <h1 className="text-4xl md:text-7xl font-bold font-Caveat drop-shadow-lg animate-fadeIn">
          Welcome to Excellent Institute
        </h1>
        <p className="mt-3 text-lg opacity-90">
          Empowering Minds, Shaping the Future.
        </p>

        <div className="flex justify-center items-center">
          <GenericBTN
            className={
              'p-1 w-[10rem] transition-all duration-500 hover:scale-105  capitalize bg-secondary m-2 rounded-lg text-primary '
            }
          >
            <p
              className={
                'flex items-center justify-center gap-2  font-Berkshire font-extralight transition-all duration-500 hover:scale-105'
              }
            >
              get started
              <span className="text-primary">
                {<ArrowBigRight color={'white'} amplitude={1} />}
              </span>
            </p>
          </GenericBTN>

          <GenericBTN
            className={
              'p-1 w-[10rem]  transition-all duration-500 font-Berkshire hover:scale-105 capitalize bg-secondary m-2 rounded-lg text-primary '
            }
          >
            <p
              className={
                'flex items-center justify-center gap-2  transition-all duration-500 hover:scale-105'
              }
            >
              learn more
              <span className="text-primary">{<ArrowBigRight />}</span>
            </p>
          </GenericBTN>
        </div>
      </div>
    </section>
  );
};

export default HeroImage;
