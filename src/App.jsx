import { useState, useEffect } from 'react';
import { ACCENTS, TWEAK_DEFAULTS } from './constants';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import ProblemSection from './components/ProblemSection';
import SolutionSection from './components/SolutionSection';
import FeaturesSection from './components/FeaturesSection';
import ModesSection from './components/ModesSection';
import HowItWorks from './components/HowItWorks';
import Quotes from './components/Quotes';
import CTA from './components/CTA';
import Footer from './components/Footer';
import Tweaks from './components/Tweaks';

function App() {
  const [tweaks, setTweaks] = useState(TWEAK_DEFAULTS);
  const [tweaksOpen, setTweaksOpen] = useState(false);

  // Apply accent to CSS var
  useEffect(() => {
    document.documentElement.style.setProperty('--accent', ACCENTS[tweaks.accent] || ACCENTS.cobalt);
  }, [tweaks.accent]);

  // Tweaks protocol (for embedded use)
  useEffect(() => {
    function handler(e) {
      if (!e.data) return;
      if (e.data.type === '__activate_edit_mode') setTweaksOpen(true);
      if (e.data.type === '__deactivate_edit_mode') setTweaksOpen(false);
    }
    window.addEventListener('message', handler);
    window.parent.postMessage({type:'__edit_mode_available'}, '*');
    return () => window.removeEventListener('message', handler);
  }, []);

  // Persist tweaks
  useEffect(() => {
    window.parent.postMessage({type:'__edit_mode_set_keys', edits: tweaks}, '*');
  }, [tweaks]);

  return (
    <>
      <Navbar />
      <Hero headline={tweaks.headline} />
      <ProblemSection />
      <div id="product" />
      <SolutionSection />
      <FeaturesSection />
      <div id="modes" />
      <ModesSection />
      <div id="how" />
      <HowItWorks />
      <Quotes />
      <CTA />
      <Footer />
      <Tweaks state={tweaks} setState={setTweaks} open={tweaksOpen} />
    </>
  );
}

export default App;
