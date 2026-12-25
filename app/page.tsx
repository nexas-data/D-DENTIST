'use client';

import { motion } from 'framer-motion';
import { useEffect } from 'react';
import Header from '../components/Header';
import { About, Hero, Services, Team } from '../components/Sections1';
import { Booking, Comparison, Testimonials } from '../components/Sections2';
import { Blog, Cta, Faq, Footer, Pricing } from '../components/Sections3';

export default function Home() {
  useEffect(() => { document.dispatchEvent(new Event('demo-ready')) }, [])
  return (
    <div className="flex min-h-screen flex-col">
      <Header />
      <main className="flex-1">
        {/* fade-in la încărcarea paginii, ca în șablon */}
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5, ease: 'easeOut' }}>
          <Hero />
          <About />
          <Services />
          <Team />
          <Testimonials />
          <Comparison />
          <Booking />
          <Pricing />
          <Blog />
          <Faq />
          <Cta />
          <Footer />
        </motion.div>
      </main>
    </div>
  );
}
