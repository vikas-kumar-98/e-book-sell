
import React from 'react';
import PageWrapper from '../components/PageWrapper';

const ContactPage: React.FC = () => {
  return (
    <PageWrapper>
      <div className="bg-white dark:bg-gray-900">
        <div className="py-20 md:py-28 container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
            <div className="max-w-lg">
              <h2 className="text-3xl md:text-4xl font-extrabold text-gray-900 dark:text-white">Get in Touch</h2>
              <p className="mt-4 text-lg text-gray-600 dark:text-gray-400">
                Have a question, comment, or feedback? We'd love to hear from you. Fill out the form, and we'll get back to you as soon as possible.
              </p>
              <div className="mt-8">
                <h3 className="text-lg font-semibold text-gray-900 dark:text-white">Email Us</h3>
                <a href="mailto:support@ebookify.com" className="text-indigo-600 dark:text-indigo-400 hover:underline">support@ebookify.com</a>
              </div>
            </div>
            <div className="bg-gray-50 dark:bg-gray-800 p-8 rounded-lg shadow-md">
              <form onSubmit={(e) => e.preventDefault()} className="space-y-6">
                <div>
                  <label htmlFor="name" className="block text-sm font-medium text-gray-700 dark:text-gray-300">Full Name</label>
                  <div className="mt-1">
                    <input type="text" name="name" id="name" required className="block w-full rounded-md border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 sm:text-sm p-3" />
                  </div>
                </div>
                <div>
                  <label htmlFor="email" className="block text-sm font-medium text-gray-700 dark:text-gray-300">Email Address</label>
                  <div className="mt-1">
                    <input type="email" name="email" id="email" required className="block w-full rounded-md border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 sm:text-sm p-3" />
                  </div>
                </div>
                <div>
                  <label htmlFor="message" className="block text-sm font-medium text-gray-700 dark:text-gray-300">Message</label>
                  <div className="mt-1">
                    <textarea name="message" id="message" rows={4} required className="block w-full rounded-md border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 sm:text-sm p-3"></textarea>
                  </div>
                </div>
                <div>
                  <button type="submit" className="w-full inline-flex justify-center py-3 px-4 border border-transparent shadow-sm text-base font-medium rounded-md text-white bg-indigo-600 hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2">
                    Send Message
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>
      </div>
    </PageWrapper>
  );
};

export default ContactPage;
