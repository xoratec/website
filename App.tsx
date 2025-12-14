import React, { useState } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Services from './components/Services';
import Portfolio from './components/Portfolio';
import Contact from './components/Contact';
import Footer from './components/Footer';
import PrivacyPolicy from './components/PrivacyPolicy';
import TermsOfService from './components/TermsOfService';
import CookiePolicy from './components/CookiePolicy';
import CookieConsent from './components/CookieConsent';

const App: React.FC = () => {
  const [currentView, setCurrentView] = useState('home');

  const handleNavigate = (view: string) => {
    setCurrentView(view);
    window.scrollTo({ top: 0, behavior: 'instant' });
  };

  return (
    <div className="bg-slate-950 min-h-screen">
      <Navbar onNavigate={handleNavigate} currentView={currentView} />
      <main>
        {currentView === 'home' && (
          <>
            <Hero />
            <About />
            <Services />
            <Portfolio />
            <Contact />
          </>
        )}
        {currentView === 'privacy' && <PrivacyPolicy />}
        {currentView === 'terms' && <TermsOfService />}
        {currentView === 'cookies' && <CookiePolicy />}
      </main>
      
      {/* Cookie Banner */}
      <CookieConsent />
      
      <Footer onNavigate={handleNavigate} />
    </div>
  );
};

export default App;