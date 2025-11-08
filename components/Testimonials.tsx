
import React from 'react';

const StarIcon: React.FC<{ className: string }> = ({ className }) => (
    <svg className={className} xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor">
        <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
    </svg>
);

const TestimonialCard: React.FC<{ quote: string; name: string; avatar: string; }> = ({ quote, name, avatar }) => (
  <div className="bg-white dark:bg-gray-800 p-8 rounded-xl shadow-lg flex flex-col items-center text-center transform hover:-translate-y-2 transition-transform duration-300">
    <img className="w-20 h-20 rounded-full object-cover mb-4" src={avatar} alt={name} />
    <div className="flex items-center mb-4">
        {[...Array(5)].map((_, i) => <StarIcon key={i} className="w-5 h-5 text-yellow-400" />)}
    </div>
    <blockquote className="text-gray-600 dark:text-gray-300 italic mb-4">“{quote}”</blockquote>
    <p className="font-bold text-gray-800 dark:text-white">{name}</p>
    <p className="text-sm text-gray-500 dark:text-gray-400">Verified Buyer</p>
  </div>
);

const Testimonials: React.FC = () => {
  const testimonialsData = [
    {
      quote: "This e-book completely changed my perspective on productivity. The strategies are practical and easy to follow. Highly recommended!",
      name: 'Sarah Johnson',
      avatar: 'https://picsum.photos/seed/person1/100',
    },
    {
      quote: "An absolute game-changer. I was stuck in a rut, and this book gave me the clarity and tools I needed to move forward. A must-read!",
      name: 'Michael Chen',
      avatar: 'https://picsum.photos/seed/person2/100',
    },
    {
      quote: "I've read many self-help books, but this one stands out. It's concise, powerful, and filled with wisdom that actually works.",
      name: 'Emily Rodriguez',
      avatar: 'https://picsum.photos/seed/person3/100',
    },
  ];

  return (
    <section id="testimonials" className="py-20 md:py-28 bg-white dark:bg-gray-900">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-extrabold text-gray-900 dark:text-white">Loved by Readers Worldwide</h2>
          <p className="mt-4 text-lg text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">
            Don't just take our word for it. Here's what people are saying about their transformations.
          </p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {testimonialsData.map((testimonial, index) => (
            <TestimonialCard key={index} {...testimonial} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
