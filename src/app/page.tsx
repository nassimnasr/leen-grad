import Hero from '@/components/Hero';
import Countdown from '@/components/Countdown';
import GraduatePortrait from '@/components/GraduatePortrait';
import EventDetails from '@/components/EventDetails';
import DressCode from '@/components/DressCode';
import Message from '@/components/Message';
import ConfirmAttendance from '@/components/ConfirmAttendance';
import Footer from '@/components/Footer';

export default function Home() {
  return (
    <main>
      <Hero />
      <Countdown />
      <GraduatePortrait />
      <Message />
      <EventDetails />
      <DressCode />
      <ConfirmAttendance />
      <Footer />
    </main>
  );
}