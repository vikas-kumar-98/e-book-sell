
import React from 'react';

const AboutAuthor: React.FC = () => {
  return (
    <section id="author" className="py-20 md:py-28 bg-white dark:bg-gray-800">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-3 gap-10 items-center">
          <div className="flex justify-center md:justify-end">
            <img 
              className="w-48 h-48 rounded-full object-cover shadow-lg" 
              src="https://picsum.photos/seed/author/200" 
              alt="Author" 
            />
          </div>
          <div className="md:col-span-2 text-center md:text-left">
            <h2 className="text-3xl md:text-4xl font-extrabold text-gray-900 dark:text-white">About the Author</h2>
            <p className="mt-4 text-lg text-gray-600 dark:text-gray-300">
              <strong>Jane Doe</strong> is a renowned productivity coach and author with over a decade of experience helping individuals and teams unlock their full potential. Her work has been featured in major publications, and she is passionate about sharing actionable advice that creates lasting change.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutAuthor;
