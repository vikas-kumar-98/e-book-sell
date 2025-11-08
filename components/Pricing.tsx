
import React from 'react';

const CheckIcon: React.FC = () => (
    <svg className="w-6 h-6 text-green-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
    </svg>
);

const Pricing: React.FC = () => {
  const benefits = [
    "Complete E-Book (PDF, EPUB, MOBI)",
    "Actionable Worksheets & Checklists",
    "Access to a Private Community",
    "Lifetime Updates for Free",
  ];
  return (
    <section id="pricing" className="py-20 md:py-28 bg-gray-50 dark:bg-gray-900">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-md mx-auto bg-white dark:bg-gray-800 rounded-2xl shadow-2xl overflow-hidden">
          <div className="p-8 md:p-10">
            <div className="text-center">
              <h3 className="text-2xl font-bold text-gray-900 dark:text-white">Get Your Copy Today</h3>
              <p className="mt-2 text-gray-600 dark:text-gray-400">One-time payment. Instant access.</p>
              <div className="mt-6">
                <span className="text-5xl font-extrabold text-gray-900 dark:text-white">$19.99</span>
                <span className="text-base font-medium text-gray-500 dark:text-gray-400">/ USD</span>
              </div>
            </div>
            <ul className="mt-8 space-y-4">
              {benefits.map((benefit, index) => (
                <li key={index} className="flex items-start">
                  <div className="flex-shrink-0">
                    <CheckIcon />
                  </div>
                  <p className="ml-3 text-base text-gray-700 dark:text-gray-300">{benefit}</p>
                </li>
              ))}
            </ul>
            <div className="mt-10">
              <a
                href="#"
                onClick={(e) => e.preventDefault()}
                className="block w-full text-center bg-indigo-600 text-white font-bold py-4 px-8 rounded-lg text-lg hover:bg-indigo-700 transition-transform transform hover:scale-105"
              >
                Buy Now & Start Learning
              </a>
            </div>
            <p className="text-center mt-4 text-sm text-gray-500 dark:text-gray-400">30-Day Money-Back Guarantee</p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Pricing;
