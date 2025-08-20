import React from 'react';
import Hero from '../components/Hero';
import About from '../components/About';
import Categories from '../components/Categories';
import References from '../components/References';
import Contact from '../components/Contact';

const Home = () => {
  return (
    <main>
      <Hero />
      <About />
      <Categories />
      <References />
      <Contact />
    </main>
  );
};

export default Home;