
import React from 'react';
import PageWrapper from '../components/PageWrapper';
import { Book, booksData } from '../data/books';
import { Page } from '../App';
import BookCard from '../components/BookCard';

interface BookDetailPageProps {
  book: Book;
  setCurrentPage: (page: Page) => void;
  onSelectBook: (bookId: number) => void;
}

const DetailSection: React.FC<{ title: string; items: string[] }> = ({ title, items }) => (
    <div className="bg-white dark:bg-gray-800 p-8 rounded-lg shadow-md">
        <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-6">{title}</h3>
        <ul className="space-y-4">
            {items.map((item, index) => (
                <li key={index} className="flex items-start">
                    <svg className="flex-shrink-0 h-6 w-6 text-green-500 dark:text-green-400 mt-1" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                    <p className="ml-3 text-gray-700 dark:text-gray-300">{item}</p>
                </li>
            ))}
        </ul>
    </div>
);


const BookDetailPage: React.FC<BookDetailPageProps> = ({ book, setCurrentPage, onSelectBook }) => {
  const relatedBooks = booksData
    .filter(relatedBook => relatedBook.category === book.category && relatedBook.id !== book.id)
    .slice(0, 3);

  return (
    <PageWrapper>
        <section className="py-20 md:py-28 bg-gray-50 dark:bg-gray-900">
            <div className="container mx-auto px-4 sm:px-6 lg:px-8">
                <div className="max-w-4xl mx-auto">
                    <button 
                        onClick={() => setCurrentPage('books')} 
                        className="mb-8 font-semibold text-indigo-600 dark:text-indigo-400 hover:underline flex items-center gap-2"
                    >
                        <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
                          <path fillRule="evenodd" d="M12.707 5.293a1 1 0 010 1.414L9.414 10l3.293 3.293a1 1 0 01-1.414 1.414l-4-4a1 1 0 010-1.414l4-4a1 1 0 011.414 0z" clipRule="evenodd" />
                        </svg>
                        Back to All Books
                    </button>
                    <div className="grid md:grid-cols-3 gap-8 md:gap-12 items-start">
                        <div className="md:col-span-1">
                            <img 
                                src={book.coverImage} 
                                alt={book.title} 
                                className="rounded-lg shadow-2xl w-full"
                            />
                        </div>
                        <div className="md:col-span-2">
                             <h1 className="text-4xl md:text-5xl font-extrabold text-gray-900 dark:text-white leading-tight">
                                {book.title}
                            </h1>
                            <p className="mt-4 text-lg text-gray-600 dark:text-gray-300">
                                {book.description}
                            </p>
                             <div className="mt-8">
                                <a
                                    href="#"
                                    onClick={(e) => {e.preventDefault(); setCurrentPage('pricing')}}
                                    className="inline-block w-full sm:w-auto text-center bg-indigo-600 text-white font-bold py-4 px-10 rounded-lg text-xl hover:bg-indigo-700 transition-transform transform hover:scale-105"
                                >
                                    Buy Now for ${book.price}
                                </a>
                            </div>
                        </div>
                    </div>

                    <div className="mt-16 space-y-12">
                        <DetailSection title="What You'll Learn (Tutorial Content)" items={book.tutorialContent} />
                        <DetailSection title="Why It's Important" items={book.importance} />
                    </div>

                    {relatedBooks.length > 0 && (
                        <div className="mt-16 pt-12 border-t border-gray-200 dark:border-gray-700">
                            <h2 className="text-3xl font-bold text-center text-gray-900 dark:text-white mb-8">You Might Also Like</h2>
                            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 max-w-4xl mx-auto">
                                {relatedBooks.map(relatedBook => (
                                    <BookCard key={relatedBook.id} book={relatedBook} onSelect={onSelectBook} />
                                ))}
                            </div>
                        </div>
                    )}
                </div>
            </div>
        </section>
    </PageWrapper>
  );
};

export default BookDetailPage;