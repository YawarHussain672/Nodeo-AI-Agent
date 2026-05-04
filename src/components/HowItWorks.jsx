import ScrollReveal, { ScrollRevealGroup } from './ScrollReveal';

export default function HowItWorks() {
  const steps = [
    {n:'1', h:'Create agents', p:'Pick from templates or roll your own. Any model, any role.'},
    {n:'2', h:'Assign roles', p:'Finance, Marketing, Ops, Research — or invent your own.'},
    {n:'3', h:'Chat like WhatsApp', p:'Message your team. Tag agents. Switch modes. It just works.'},
    {n:'4', h:'Watch them collaborate', p:'Multi-agent threads, auto-summaries, extracted tasks.'},
  ];

  return (
    <section className="sect">
      <div className="wrap">
        <ScrollReveal animation="animate-on-scroll">
          <div className="sect-head">
            <div>
              <div className="sect-kicker">05 · How it works</div>
              <h2>From zero to <span className="em">AI team</span> in four steps.</h2>
            </div>
            <p>No prompts to memorize. No configs to manage. Just talk.</p>
          </div>
        </ScrollReveal>
        <ScrollRevealGroup className="steps" staggerDelay={150}>
          {steps.map((s,i) => (
            <div className="step hover-lift" key={i}>
              <div className="n">{s.n}</div>
              <div>
                <h4>{s.h}</h4>
                <p>{s.p}</p>
              </div>
            </div>
          ))}
        </ScrollRevealGroup>
      </div>
    </section>
  );
}
