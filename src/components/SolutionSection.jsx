import ScrollReveal, { ScrollRevealGroup } from './ScrollReveal';

export default function SolutionSection() {
  const pillars = [
    {g:'⇆', h:'Unified chat', p:'Every agent, every model, one thread. Tag @Finance, @Marketing, or anyone on your team.'},
    {g:'◎', h:'Multi-agent', p:'Bring multiple agents into one conversation. See them think, respond, and compare notes.'},
    {g:'⊹', h:'Delegate', p:'Turn chats into tasks, docs, or workflows. Route work to the right agent automatically.'},
    {g:'☲', h:'Memory', p:'Persistent context across personal and professional. Your AI never forgets what you told it.'},
  ];

  return (
    <section className="sect" style={{paddingBottom:60}}>
      <div className="wrap">
        <ScrollReveal animation="animate-fade-left">
          <div className="sect-head">
            <div>
              <div className="sect-kicker">02 · The solution</div>
              <h2>Meet the <span className="em">operating system</span><br/>for your AI agents.</h2>
            </div>
            <p>A single, chat-native interface built for the way AI actually works now — as a team, not a toolbox.</p>
          </div>
        </ScrollReveal>
        <ScrollRevealGroup className="pillars" staggerDelay={120}>
          {pillars.map((p,i) => (
            <div className="pillar hover-lift" key={i}>
              <div className="glyph">{p.g}</div>
              <div>
                <h4>{p.h}</h4>
                <p>{p.p}</p>
              </div>
            </div>
          ))}
        </ScrollRevealGroup>
      </div>
    </section>
  );
}
