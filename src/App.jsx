
import React from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import SkillsStrip from './components/SkillsStrip';
import Journey from './components/Journey';
import WhatICanDo from './components/WhatICanDo';
import Stats from './components/Stats';
import Projects from './components/Projects';
import BehindTheCode from './components/BehindTheCode';
import ContactCTA from './components/ContactCTA';
import Footer from './components/Footer';

function App() {
  return (
    <div className="min-h-screen bg-[#030302] text-[#E7E7E7]">
      <Navbar />

      <main>
        <Hero />
        <SkillsStrip />
        <Journey />
        <WhatICanDo />
        <Stats />

        {/*
          ==================================================================
          [FUTURE SECTION PLACEHOLDER: OUR PARTNERS]
          Skipped for now as requested. Insert <OurPartners /> here later
          without modifying surrounding sections or spacing.
          ==================================================================
        */}

        <Projects />

        {/*
          ==================================================================
          [FUTURE SECTION PLACEHOLDER: CLIENT FEEDBACK]
          Skipped for now as requested. Insert <ClientFeedback /> here later
          without modifying surrounding sections or spacing.
          ==================================================================
        */}

        <BehindTheCode />
        <ContactCTA />
      </main>

      <Footer />
    </div>
  );
}

export default App;
