
import React from 'react';
import Navbar from './Navbar';
import Hero from './Hero';
import Process from './Process'; 
import Calculator from './Calculator';

function App() {
  return (
    <div className="min-h-screen bg-white dark:bg-gray-900 transition-colors duration-300">
      <Navbar />
      <Hero />
      <Process />  
      <Calculator />
      
      <footer className="bg-gray-900 dark:bg-black text-white py-12 text-center">
        <p>© 2025 Sparkle & Shine Detailing.</p>
      </footer>
    </div>
  );
}

export default App;