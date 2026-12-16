import React from 'react';
import './App.css';
import { Navbar } from './components/Navbar';
import { Page } from './components/Page';
import Footer from './components/Footer';

export const App = () => {
  return (
    <>
      <Navbar />
      <main>
        <Page />
      </main>
      <Footer />
    </>
  );
};
