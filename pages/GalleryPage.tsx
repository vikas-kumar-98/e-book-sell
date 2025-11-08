
import React from 'react';
import PageWrapper from '../components/PageWrapper';

const galleryImages = [
  { src: 'https://placehold.co/600x400/e2e8f0/64748b?text=Book+on+Tablet', alt: 'E-book on a tablet' },
  { src: 'https://placehold.co/600x400/e2e8f0/64748b?text=Infographic+Example', alt: 'Sample infographic from the book' },
  { src: 'https://placehold.co/600x400/e2e8f0/64748b?text=Happy+Reader', alt: 'A person reading the e-book' },
  { src: 'https://placehold.co/600x400/e2e8f0/64748b?text=Book+Mockup', alt: 'E-book cover mockup' },
  { src: 'https://placehold.co/600x400/e2e8f0/64748b?text=Worksheet+Preview', alt: 'Preview of an interactive worksheet' },
  { src: 'https://placehold.co/600x400/e2e8f0/64748b?text=Chapter+Art', alt: 'Illustration from a chapter' },
];

const GalleryPage: React.FC = () => {
  return (
    <PageWrapper>
      <section className="py-20 md:py-28 bg-gray-50 dark:bg-gray-900">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-extrabold text-gray-900 dark:text-white">Visual Gallery</h2>
            <p className="mt-4 text-lg text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">
              A glimpse into the visual world of our e-book, from mockups to chapter art.
            </p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {galleryImages.map((image, index) => (
              <div key={index} className="bg-white dark:bg-gray-800 rounded-lg shadow-md overflow-hidden group">
                <img 
                  src={image.src} 
                  alt={image.alt} 
                  className="w-full h-64 object-cover transform group-hover:scale-105 transition-transform duration-300" 
                />
                 <div className="p-4">
                    <p className="text-center text-gray-700 dark:text-gray-300">{image.alt}</p>
                 </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </PageWrapper>
  );
};

export default GalleryPage;
