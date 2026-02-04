
import React from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import Problem from './components/Problem';
import Positioning from './components/Positioning';
import Methodology from './components/Methodology';
import Solutions from './components/Solutions';
import TargetAudience from './components/TargetAudience';
import Partnerships from './components/Partnerships';
import FinalCTA from './components/FinalCTA';
import Footer from './components/Footer';

const App: React.FC = () => {
  return (
    <div className="bg-[#0a0a0a] text-gray-200 font-sans">
      <Header />
      <main>
        <Hero />
        <Problem />
        <Positioning />
        <Methodology />
        <Solutions />
        <TargetAudience />
        <Partnerships />
        <FinalCTA />
      </main>
      <Footer />
    </div>
  );
};

export default App;
