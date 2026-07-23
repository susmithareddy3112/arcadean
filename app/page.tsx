import Navbar from '@/components/Navbar';
import Hero from '@/components/Hero';
import TrustBar from '@/components/TrustBar';
import ValueProps from '@/components/ValueProps';
import Journey from '@/components/Journey';
import Analytics from '@/components/Analytics';
import Testimonials from '@/components/Testimonials';
import LeadForm from '@/components/LeadForm';
import Footer from '@/components/Footer';

export default function Home() {
  return (
    <main className="bg-parchment">
      <Navbar />
      <Hero />
      <TrustBar />
      <ValueProps />
      <Journey />
      <Analytics />
      <Testimonials />
      <LeadForm />
      <Footer />
    </main>
  );
}
