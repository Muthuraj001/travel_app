import React, { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Destinations from './components/Destinations';
import DestinationDetail from './components/DestinationDetail';
import Experiences from './components/Experiences';
import Gallery from './components/Gallery';
import Footer from './components/Footer';
import ScrollProgress from './components/ScrollProgress';
import { tamilNaduData, keralaData } from './data/destinations';

function App() {
  const [scrollY, setScrollY] = useState(0);

  useEffect(() => {
    const handleScroll = () => setScrollY(window.scrollY);
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <Router>
      <div className="min-h-screen bg-slate-900 text-white overflow-x-hidden">
        <ScrollProgress />
        <Navbar scrollY={scrollY} />

        <Routes>
          <Route path="/" element={
            <>
              <Hero />
              <Destinations 
                title="Tamil Nadu" 
                subtitle="The Land of Temples & Tradition" 
                data={tamilNaduData} 
                theme="orange"
                accentColor="tamil-orange"
              />
              <Destinations 
                title="Kerala" 
                subtitle="God's Own Country" 
                data={keralaData} 
                theme="green"
                accentColor="kerala-green"
              />
              <Experiences />
              <Gallery />
            </>
          } />
          <Route path="/destination/:id" element={<DestinationDetail />} />
        </Routes>

        <Footer />
      </div>
    </Router>
  );
}

export default App;