import React, { useState } from 'react';
import PageWrapper from '../components/PageWrapper';
import { booksData } from '../data/books';
import BookCard from '../components/BookCard';

interface BooksPageProps {
  onSelectBook: (bookId: number) => void;
}

const BooksPage: React.FC<BooksPageProps> = ({ onSelectBook }) => {
  const [searchQuery, setSearchQuery] = useState('');

  const filteredBooks = booksData.filter(book =>
    book.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
    book.description.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <PageWrapper>
      <section className="py-20 md:py-28 bg-gray-50 dark:bg-gray-900">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-extrabold text-gray-900 dark:text-white">Our E-Book Collection</h2>
            <p className="mt-4 text-lg text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">
              A curated library of guides designed to help you master new skills, improve your life, and unlock your potential.
            </p>
          </div>

          <div className="mb-12 max-w-2xl mx-auto">
            <label htmlFor="book-search" className="sr-only">Search for books</label>
            <div className="relative">
              <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                <svg className="h-5 w-5 text-gray-400" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor" aria-hidden="true">
                  <path fillRule="evenodd" d="M8 4a4 4 0 100 8 4 4 0 000-8zM2 8a6 6 0 1110.89 3.476l4.817 4.817a1 1 0 01-1.414 1.414l-4.816-4.816A6 6 0 012 8z" clipRule="evenodd" />
                </svg>
              </div>
              <input
                id="book-search"
                name="book-search"
                className="block w-full bg-white dark:bg-gray-800 border border-gray-300 dark:border-gray-700 rounded-md py-3 pl-10 pr-3 text-sm placeholder-gray-500 dark:placeholder-gray-400 focus:outline-none focus:text-gray-900 dark:focus:text-white focus:placeholder-gray-400 dark:focus:placeholder-gray-500 focus:ring-1 focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm"
                placeholder="Search by title or description..."
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
            </div>
          </div>
          
          {filteredBooks.length > 0 ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-8">
              {filteredBooks.map((book) => (
                <BookCard key={book.id} book={book} onSelect={onSelectBook} />
              ))}
            </div>
          ) : (
            <div className="text-center py-16">
              <h3 className="text-xl font-semibold text-gray-900 dark:text-white">No books found</h3>
              <p className="mt-2 text-gray-600 dark:text-gray-400">Try adjusting your search terms.</p>
            </div>
          )}
        </div>
      </section>
    </PageWrapper>
  );
};

export default BooksPage;