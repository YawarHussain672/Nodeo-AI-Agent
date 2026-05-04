import { useState } from 'react';
import AgentAv from './common/AgentAv';
import ScrollReveal, { ScrollRevealGroup } from './ScrollReveal';

export default function ModesSection() {
  const modes = [
    {id:'discuss', glyph:'◎', name:'Discuss', desc:'Agents respond freely. Great for exploring ideas.',
      preview: [
        {a:'finance', t:'We could delay, but timing is already tight.'},
        {a:'marketing', t:'I actually disagree — we need the runway.'},
        {a:'research', t:'Data supports launching. 68% intent score.'},
      ]},
    {id:'consensus', glyph:'⊙', name:'Consensus', desc:'Agents converge to one recommendation.',
      preview: [
        {sum:true, t:'Consensus reached — all 3 agents recommend Launch in Q2 with staged rollout.'},
      ]},
    {id:'debate', glyph:'⇌', name:'Debate', desc:'Agents argue opposing sides. Best for strategy.',
      preview: [
        {a:'finance', t:'FOR — margins and runway both justify it.'},
        {a:'research', t:'AGAINST — user signal is weak. You\'re reading noise.'},
        {a:'finance', t:'Respond — signal is weak because we haven\'t launched.'},
      ]},
    {id:'execute', glyph:'→', name:'Execute', desc:'Action only, no chatter. Just get it done.',
      preview: [
        {a:'ops', t:'✓ Draft created'},
        {a:'ops', t:'✓ Routed to @Marketing for review'},
        {a:'ops', t:'✓ Scheduled for May 12'},
      ]},
  ];

  const [active, setActive] = useState(modes[0]);

  return (
    <section className="sect" style={{background:'var(--bg-2)', borderTop:'1px solid var(--line-2)', borderBottom:'1px solid var(--line-2)'}}>
      <div className="wrap">
        <ScrollReveal animation="animate-on-scroll">
          <div className="sect-head">
            <div>
              <div className="sect-kicker">04 · UX innovation</div>
              <h2>Conversation modes,<br/>not just <span className="em">conversations.</span></h2>
            </div>
            <p>Tell your AI team <em>how</em> to think together. A single toggle changes everything.</p>
          </div>
        </ScrollReveal>
        <div className="modes-wrap">
          <div className="mode-picker">
            {modes.map(m => (
              <div key={m.id} className={`mode-btn ${active.id===m.id?'active':''}`} onClick={()=>setActive(m)}>
                <div className="glyph">{m.glyph}</div>
                <div>
                  <h5>{m.name} mode</h5>
                  <p>{m.desc}</p>
                </div>
              </div>
            ))}
          </div>
          <div className="mock">
            <div className="mock-head">
              <div className="mock-lights"><i></i><i></i><i></i></div>
              <span>mode · {active.name}</span>
            </div>
            <div style={{padding:24, display:'grid', gap:12, minHeight:320}}>
              <div className="msg-row me">
                <AgentAv kind="user" />
                <div className="bubble">Should we ship the Q2 pricing update next week?</div>
              </div>
              {active.preview.map((p, i) => (
                p.sum ? (
                  <div key={i} className="summary" style={{marginLeft: 0}}>
                    <div className="title">Consensus</div>
                    {p.t}
                  </div>
                ) : (
                  <div key={i} className="msg-row" style={{animationDelay:`${i*0.1}s`}}>
                    <AgentAv kind={p.a} />
                    <div className="bubble agent" style={{flex:1}}>
                      <div className="agent-tag">
                        <span className={`pill ${p.a}`}>{p.a.toUpperCase()}</span>
                      </div>
                      {p.t}
                    </div>
                  </div>
                )
              ))}
            </div>
          </div>
        </div>

        {/* Extra UX moats */}
        <ScrollRevealGroup className="pillars" staggerDelay={100} style={{marginTop:48}}>
          <div className="pillar hover-lift">
            <div className="glyph">↻</div>
            <div><h4>Agent turn system</h4><p>Queue-based responses. Prioritize "@Finance first" — no more wall of text.</p></div>
          </div>
          <div className="pillar hover-lift">
            <div className="glyph">≡</div>
            <div><h4>Summary layer</h4><p>Every multi-agent thread ends with one combined answer. No more overload.</p></div>
          </div>
          <div className="pillar hover-lift">
            <div className="glyph">◔</div>
            <div><h4>Transparency panel</h4><p>See active context, memory in use, and which agent is using what. Zero black box.</p></div>
          </div>
          <div className="pillar hover-lift">
            <div className="glyph">✎</div>
            <div><h4>Task extraction</h4><p>"Looks like a task — create?" Auto-detect actions from any conversation.</p></div>
          </div>
        </ScrollRevealGroup>
      </div>
    </section>
  );
}
