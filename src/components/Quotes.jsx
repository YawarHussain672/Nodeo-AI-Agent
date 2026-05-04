import ScrollReveal, { ScrollRevealGroup } from './ScrollReveal';

export default function Quotes() {
  return (
    <section className="sect" style={{paddingTop:40}}>
      <div className="wrap">
        <ScrollRevealGroup className="quotes" staggerDelay={200}>
          <div className="quote hover-lift">
            <q>This feels like managing a team, not using tools.</q>
            <div className="who">
              <div style={{width:36, height:36, borderRadius:'50%', background:'linear-gradient(135deg, #e0dcd0, #b8b4a8)'}}></div>
              <div className="info"><span className="name">Maya Chen</span><span className="role">Founder · Loop</span></div>
            </div>
          </div>
          <div className="quote hover-lift">
            <q>I replaced five apps in one day.</q>
            <div className="who">
              <div style={{width:36, height:36, borderRadius:'50%', background:'linear-gradient(135deg, #d8d0c0, #a89e8a)'}}></div>
              <div className="info"><span className="name">Dev Raghavan</span><span className="role">Head of Ops · Northscope</span></div>
            </div>
          </div>
        </ScrollRevealGroup>
      </div>
    </section>
  );
}
