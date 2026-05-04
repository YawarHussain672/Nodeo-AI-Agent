import HeroChat from './HeroChat';
import ScrollReveal from './ScrollReveal';

export default function Hero({ headline }) {
  const parsed = headline.split('. ');
  
  return (
    <section className="hero">
      <div className="wrap">
        <div className="hero-grid">
          <ScrollReveal animation="animate-fade-right" delay={0}>
            <div>
              <div className="eyebrow">
                <span className="dot"></span> New · Private beta now open
              </div>
              <h1 className="display">
                {parsed[0]}.<br/><span className="em">{parsed[1] || 'One chat.'}</span>
              </h1>
              <p className="lede">
                Stop switching between tools. Talk to every AI agent — work, personal, and everything between — inside one unified interface.
              </p>
              <div className="hero-ctas">
                <a className="btn btn-primary" href="#waitlist">Get early access →</a>
                <a className="btn btn-ghost" href="#product">See how it works</a>
              </div>
              <div className="hero-meta">
                <span><span className="check">✓</span> Any model</span>
                <span><span className="check">✓</span> Any agent</span>
                <span><span className="check">✓</span> No lock-in</span>
              </div>
            </div>
          </ScrollReveal>
          <ScrollReveal animation="animate-fade-left" delay={200}>
            <HeroChat headline={headline} />
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
}
