
import React from 'react';
import Hero from '../components/Hero';
import Features from '../components/Features';
import Testimonials from '../components/Testimonials';
import PageWrapper from '../components/PageWrapper';
import { Page } from '../App';

interface HomePageProps {
  setCurrentPage: (page: Page) => void;
}

const HomePage: React.FC<HomePageProps> = ({ setCurrentPage }) => {
  return (
    <PageWrapper>
      <Hero setCurrentPage={setCurrentPage} />
      <Features />
      <Testimonials />
    </PageWrapper>
  );
};

export default HomePage;
