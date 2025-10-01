import React, { useState, useEffect } from 'react';
import './App.css';
import Wrapper from './components/Wrapper/Wrapper';
import Header from './components/Header/Header';
import Pictur from './components/Pictur/Pictur';
import Card from './components/Card/Card';
import Cards from './components/Cards/Cards';
// import Section from './components/Section/Section';
import Contact from './components/Contact/Contact';
import Footer from './components/Footer/Footer';
function App() {
  return (
    <div className="App">
      <Wrapper/>
      <Header/>
      <Pictur/>
      <Card/>
      <Cards/>
      {/* <Section/> */}
      <Contact/>
      <Footer/>
    </div>
  );
}

export default App;
