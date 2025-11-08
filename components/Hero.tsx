
import React from 'react';
import { Page } from '../App';

interface HeroProps {
  setCurrentPage: (page: Page) => void;
}

const Hero: React.FC<HeroProps> = ({ setCurrentPage }) => {
  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, page: Page) => {
    e.preventDefault();
    setCurrentPage(page);
  };

  return (
    <section id="hero" className="py-20 md:py-32 bg-white dark:bg-gray-900">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div className="text-center md:text-left">
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-extrabold text-gray-900 dark:text-white leading-tight">
              Unlock Your Potential with Our E-Book Collection
            </h1>
            <p className="mt-4 text-lg md:text-xl text-gray-600 dark:text-gray-300 max-w-xl mx-auto md:mx-0">
              Discover the secrets to success, productivity, and personal growth. A library of step-by-step guides to transform your life.
            </p>
            <div className="mt-8 flex justify-center md:justify-start space-x-4">
              <a
                href="#"
                onClick={(e) => handleNavClick(e, 'pricing')}
                className="inline-block bg-indigo-600 text-white font-bold py-3 px-8 rounded-lg text-lg hover:bg-indigo-700 transition-transform transform hover:scale-105"
              >
                Get Your Copy
              </a>
              <a
                href="#"
                onClick={(e) => handleNavClick(e, 'books')}
                className="inline-block bg-gray-200 dark:bg-gray-700 text-gray-800 dark:text-gray-200 font-bold py-3 px-8 rounded-lg text-lg hover:bg-gray-300 dark:hover:bg-gray-600 transition-colors"
              >
                Learn More
              </a>
            </div>
          </div>
          <div className="flex justify-center">
            <img 
              src="https://placehold.co/400x550/6366f1/ffffff?text=The+Ultimate\nGuide\n\n-Jane+Doe-" 
              alt="E-book Cover" 
              className="rounded-lg shadow-2xl max-w-xs md:max-w-sm w-full transform hover:scale-105 transition-transform duration-300"
            />
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
