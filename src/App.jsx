import React from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Info from './components/Info';
import Requirements from './components/Requirements';
import Forms from './components/Forms';
import Gallery from './components/Gallery';
import Footer from './components/Footer';

function App() {
  // Ссылка на вашу Google-форму (не забудь вставить свою)
  const formLink = "https://docs.google.com/forms/d/e/1FAIpQLSd0ZEVtqczbMOuTTojbLC5aC_GZWs8HmPEydY3Q9Cpjhe3R1Q/viewform?usp=header"; 

  return (
    <div className="min-h-screen bg-moon-dark text-white font-sans selection:bg-moon-silver selection:text-moon-dark">
      <Navbar /> 
      <Hero formLink={formLink} />
      
      <div className="max-w-5xl mx-auto px-4">
        <About />
        <Info />
        <Requirements />
        <Forms />
        <Gallery />
      </div>

      <Footer />
    </div>
  );
}

export default App;