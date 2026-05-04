import { useState } from 'react';
import ScrollReveal from './ScrollReveal';

export default function CTA() {
  const [email, setEmail] = useState('');
  const [done, setDone] = useState(false);

  return (
    <section className="cta" id="waitlist">
      <div className="wrap">
        <ScrollReveal animation="animate-scale">
          <h2>Stop managing tools.<br/>Start managing <span className="em">intelligence.</span></h2>
          <p>Join the private beta. Lifetime pricing for the first 500. No credit card, no filler emails.</p>
          {done ? (
            <div style={{color:'var(--bg)', fontFamily:'Geist Mono, monospace', fontSize:13}}>
              ✓ You're in. We'll be in touch within 48 hours.
            </div>
          ) : (
            <form className="cta-form" onSubmit={(e)=>{e.preventDefault(); if(email) setDone(true);}}>
              <input type="email" required value={email} onChange={e=>setEmail(e.target.value)} placeholder="you@company.com" />
              <button type="submit">Get early access →</button>
            </form>
          )}
          <div className="cta-small">From AI tools to AI teams.</div>
        </ScrollReveal>
      </div>
    </section>
  );
}
