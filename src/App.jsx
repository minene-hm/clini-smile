import React from 'react';
import Navbar from './components/Navbar/Navbar';
import Hero from './components/Hero/Hero';
import Stats from './components/Stats/Stats';
import AppointmentCTA from './components/AppointmentCTA/AppointmentCTA';
import Services from './components/Services/Services';
import Partners from './components/Partners/Partners';
import Doctors from './components/Doctors/Doctors';
import Testimonials from './components/Testimonials/Testimonials';
import Footer from './components/Footer/Footer';
import './index.css';

function App() {
  return (
    <div className="App">
      <Navbar />
      <Hero />
      <Stats />
      <Services />
      <AppointmentCTA />
      <Partners />
      <Doctors/>
      <Testimonials/>
       <Footer />
    </div>
  );
}

export default App;
