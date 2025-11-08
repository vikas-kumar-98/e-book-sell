
import React, { useState, useEffect } from 'react';
import Header from './components/Header';
import Footer from './components/Footer';
import HomePage from './pages/HomePage';
import AuthorPage from './pages/AuthorPage';
import PricingPage from './pages/PricingPage';
import BlogPage from './pages/BlogPage';
import ContactPage from './pages/ContactPage';
import GalleryPage from './pages/GalleryPage';
import BooksPage from './pages/BooksPage';
import BookDetailPage from './pages/BookDetailPage';
import { booksData } from './data/books';


export type Page = 'home' | 'books' | 'bookDetail' | 'author' | 'pricing' | 'blog' | 'contact' | 'gallery';

const App: React.FC = () => {
  const [currentPage, setCurrentPage] = useState<Page>('home');
  const [selectedBookId, setSelectedBookId] = useState<number | null>(null);

  // Scroll to top on page change
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [currentPage, selectedBookId]);
  
  const handleSelectBook = (bookId: number) => {
    setSelectedBookId(bookId);
    setCurrentPage('bookDetail');
  }

  const renderPage = () => {
    switch (currentPage) {
      case 'home':
        return <HomePage setCurrentPage={setCurrentPage} />;
      case 'books':
        return <BooksPage onSelectBook={handleSelectBook} />;
      case 'bookDetail': {
        const selectedBook = booksData.find(book => book.id === selectedBookId);
        if (selectedBook) {
            return <BookDetailPage book={selectedBook} setCurrentPage={setCurrentPage} onSelectBook={handleSelectBook} />;
        }
        // Fallback to books page if no book is selected
        return <BooksPage onSelectBook={handleSelectBook} />;
      }
      case 'author':
        return <AuthorPage />;
      case 'pricing':
        return <PricingPage />;
      case 'blog':
        return <BlogPage />;
      case 'contact':
        return <ContactPage />;
      case 'gallery':
        return <GalleryPage />;
      default:
        return <HomePage setCurrentPage={setCurrentPage} />;
    }
  };

  return (
    <div className="font-sans antialiased flex flex-col min-h-screen">
      <Header currentPage={currentPage} setCurrentPage={setCurrentPage} />
      <main className="flex-grow">
        {renderPage()}
      </main>
      <Footer setCurrentPage={setCurrentPage} />
    </div>
  );
};

export default App;