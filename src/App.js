import React from 'react';
import Nav from './components/Nav';
import Hero from './components/Hero';
import BrickDivider from './components/BrickDivider';
import About from './components/About';
import WhyJoin from './components/WhyJoin';
import Timeline from './components/Timeline';
import Criteria from './components/Criteria';
import Prizes from './components/Prizes';
import Rules from './components/Rules';
import Register from './components/Register';
import Contact from './components/Contact';
import Footer from './components/Footer';

export default function App() {
  return (
    <>
      <Nav />
      <main>
        <Hero />
        <BrickDivider />
        <About />
        <BrickDivider />
        <WhyJoin />
        <BrickDivider />
        <Timeline />
        <BrickDivider />
        <Criteria />
        <BrickDivider />
        <Prizes />
        <BrickDivider />
        <Rules />
        <BrickDivider />
        <Register />
        <BrickDivider />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
