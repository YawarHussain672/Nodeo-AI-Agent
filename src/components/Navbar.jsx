import { useState } from 'react';

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <nav className="nav">
      <div className="wrap nav-inner">
        <div className="brand">
          <div className="brand-mark">N</div>
          Nodeo
        </div>
        
        {/* Desktop Navigation */}
        <div className="nav-links">
          <a href="#product">Product</a>
          <a href="#modes">Modes</a>
          <a href="#how">How it works</a>
          <a href="#pricing">Pricing</a>
        </div>
        <a className="nav-cta desktop-cta" href="#waitlist">Get early access →</a>
        
        {/* Mobile Hamburger Button */}
        <button 
          className="hamburger" 
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle menu"
        >
          <span className={`hamburger-line ${menuOpen ? 'open' : ''}`}></span>
          <span className={`hamburger-line ${menuOpen ? 'open' : ''}`}></span>
          <span className={`hamburger-line ${menuOpen ? 'open' : ''}`}></span>
        </button>
      </div>
      
      {/* Mobile Menu */}
      <div className={`mobile-menu ${menuOpen ? 'open' : ''}`}>
        <div className="mobile-nav-links">
          <a href="#product" onClick={() => setMenuOpen(false)}>Product</a>
          <a href="#modes" onClick={() => setMenuOpen(false)}>Modes</a>
          <a href="#how" onClick={() => setMenuOpen(false)}>How it works</a>
          <a href="#pricing" onClick={() => setMenuOpen(false)}>Pricing</a>
        </div>
        <a className="nav-cta mobile-cta" href="#waitlist" onClick={() => setMenuOpen(false)}>
          Get early access →
        </a>
      </div>
    </nav>
  );
}
