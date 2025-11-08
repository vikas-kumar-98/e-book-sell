
import React from 'react';
import { Book } from '../data/books';

interface BookCardProps {
  book: Book;
  onSelect: (bookId: number) => void;
}

const BookCard: React.FC<BookCardProps> = ({ book, onSelect }) => {
  return (
    <div 
      className="bg-white dark:bg-gray-800 rounded-lg shadow-md overflow-hidden flex flex-col group cursor-pointer transition-all duration-300 hover:shadow-2xl hover:-translate-y-2"
      onClick={() => onSelect(book.id)}
    >
      <img src={book.coverImage} alt={book.title} className="w-full h-auto object-cover aspect-[400/550]" />
      <div className="p-6 text-center">
        <h3 className="text-xl font-bold text-gray-900 dark:text-white">{book.title}</h3>
        <span className="mt-4 inline-block font-semibold text-indigo-600 dark:text-indigo-400 group-hover:underline">
          View Details &rarr;
        </span>
      </div>
    </div>
  );
};

export default BookCard;
