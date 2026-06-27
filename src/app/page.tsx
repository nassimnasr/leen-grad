import Hero from '@/components/Hero';
import Countdown from '@/components/Countdown';
import EventDetails from '@/components/EventDetails';
import DressCode from '@/components/DressCode';
import Message from '@/components/Message';
import RSVPForm from '@/components/RSVPForm';
import Footer from '@/components/Footer';

export default function Home() {
  return (
    <main>
      <Hero />
      <Countdown />
      <Message />
      <EventDetails />
      <DressCode />
      <RSVPForm />
      <Footer />
    </main>
  );
}