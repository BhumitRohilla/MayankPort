import Nav from './components/Nav';
import Hero from './components/Hero';
import Marquee from './components/Marquee';
import Services from './components/Services';
import Results from './components/Results';
import FinalCTA from './components/FinalCTA';
import Footer from './components/Footer';
import FloatingWA from './components/FloatingWA';

export default function Page() {
  return (
    <>
      <Nav />
      <main id="main">
        <Hero />
        <Marquee />
        <Services />
        <Results />
        <FinalCTA />
      </main>
      <Footer />
      <FloatingWA />
    </>
  );
}
