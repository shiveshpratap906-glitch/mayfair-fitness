import { useState } from 'react';
import Navbar from './components/Navbar.jsx';
import BookingModal from './components/BookingModal.jsx';
import { Hero, About, Services, Plans, Trainers, Gallery, Location, Contact, Footer } from './components/Sections.jsx';

export default function App() {
  const [booking, setBooking] = useState({ open: false, plan: '' });
  const openBooking = (plan = '') => setBooking({ open: true, plan });
  return (
    <>
      <Navbar onJoin={() => openBooking()} />
      <main>
        <Hero onJoin={() => openBooking()} />
        <About />
        <Services />
        <Plans onJoin={openBooking} />
        <Trainers />
        <Gallery />
        <Location />
        <Contact />
      </main>
      <Footer />
      {booking.open && <BookingModal initialPlan={booking.plan} onClose={() => setBooking({ open: false, plan: '' })} />}
    </>
  );
}
