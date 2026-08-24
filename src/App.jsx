import React from 'react';
import { createGlobalStyle } from 'styled-components';
import { useSmoothScroll } from './hooks/useSmoothScroll';
import { Navbar } from './components/Navbar/Navbar';
import { Hero } from './components/Hero/Hero';
import { Favorites } from './components/CustomerFavorites/Favorites';
import { About } from './components/AboutSection/About';
import { Offers } from './components/Offers/Offers';
import { Reviews } from './components/Reviews/Reviews';
import { Footer } from './components/Footer/Footer';

const GlobalStyles = createGlobalStyle`
  * {
    margin: 0;
    padding: 0;
    box-sizing: border-box;
  }
  body {
    background-color: #070a08;
    font-family: 'Inter', sans-serif;
    color: #ffffff;
    overflow-x: hidden;
  }
`;

function App() {
  useSmoothScroll();

  return (
    <>
      <GlobalStyles />
      <Navbar />
      <Hero />
      <Favorites />
      <About />
      <Offers />
      <Reviews />
      <Footer />
    </>
  );
}

export default App;