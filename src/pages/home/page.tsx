
import { useState } from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import Services from './components/Services';
import BookingForm from './components/BookingForm';
import Gallery from './components/Gallery';
import Contact from './components/Contact';
import Footer from './components/Footer';

export default function Home() {
  return (
    <div className="min-h-screen bg-[#1E1E1E] text-white">
      <Header />
      <Hero />
      <Services />
      <BookingForm />
      <Gallery />
      <Contact />
      <Footer />
    </div>
  );
}
