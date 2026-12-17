import Navbar from '../components/Navbar';
import { About, Hero, Marquee, Mission, Services } from '../components/Sections1';
import { Booking, Team, Testimonials } from '../components/Sections2';
import { Blog, Cta, Faq, Footer, Pricing } from '../components/Sections3';

export default function Home() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <Mission />
        <About />
        <Services />
        <Marquee />
        <Team />
        <Testimonials />
        <Booking />
        <Pricing />
        <Blog />
        <Faq />
        <Cta />
      </main>
      <Footer />
    </>
  );
}
