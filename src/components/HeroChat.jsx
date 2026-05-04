import { useState, useEffect } from 'react';
import AgentAv from './common/AgentAv';

export default function HeroChat({ headline }) {
  const [phase, setPhase] = useState(0);
  
  useEffect(() => {
    const timers = [
      setTimeout(() => setPhase(1), 700),
      setTimeout(() => setPhase(2), 1800),
      setTimeout(() => setPhase(3), 2700),
      setTimeout(() => setPhase(4), 3500),
      setTimeout(() => setPhase(5), 4400),
    ];
    return () => timers.forEach(clearTimeout);
  }, []);

  return (
    <div className="chat-stage">
      <div className="float-card tl">
        <div><span className="k">mode</span> · Discuss</div>
        <div className="arrow"></div>
      </div>
      <div className="float-card br">
        <div><span className="k">agents</span> · 3 active</div>
        <div className="arrow"></div>
      </div>

      <div className="chat">
        <div className="chat-head">
          <div className="chat-head-title">
            <div className="avgroup">
              <AgentAv kind="finance" /><AgentAv kind="marketing" /><AgentAv kind="research" />
            </div>
            Q2 launch planning
          </div>
          <div className="right">
            <div className="mode-badge">/ command</div>
            <div className="mode-badge">⌘ K</div>
          </div>
        </div>

        <div className="chat-body">
          <div className="msg-row me">
            <AgentAv kind="user" />
            <div className="bubble">Should we launch the new pricing in Q2? Ask <span className="mono" style={{opacity:0.7}}>@Finance @Marketing @Research</span>.</div>
          </div>

          {phase >= 1 && (
            <div className="status-row" style={{marginLeft:34}}>
              <div className="status-chip">
                <AgentAv kind="finance" /> Finance
                {phase < 2 ? <div className="bar" /> : <span style={{color:'var(--ink)'}}>✓</span>}
              </div>
              <div className="status-chip">
                <AgentAv kind="marketing" /> Marketing
                {phase < 3 ? <div className="bar" /> : <span style={{color:'var(--ink)'}}>✓</span>}
              </div>
              <div className="status-chip">
                <AgentAv kind="research" /> Research
                {phase < 4 ? <div className="bar" /> : <span style={{color:'var(--ink)'}}>✓</span>}
              </div>
            </div>
          )}

          {phase >= 2 && (
            <div className="msg-row">
              <AgentAv kind="finance" />
              <div className="bubble agent" style={{flex:1}}>
                <div className="agent-tag"><span className="pill finance">FINANCE AI</span> 0.6s</div>
                Margins support it. We'd gain <b>+$1.2M ARR</b> at the proposed tier, assuming &lt;6% churn delta.
              </div>
            </div>
          )}
          {phase >= 3 && (
            <div className="msg-row">
              <AgentAv kind="marketing" />
              <div className="bubble agent" style={{flex:1}}>
                <div className="agent-tag"><span className="pill marketing">MARKETING AI</span> 0.9s</div>
                Timing works — Q2 aligns with conference cycle. Suggest a <b>soft launch May 12</b>, full push June 3.
              </div>
            </div>
          )}
          {phase >= 4 && (
            <div className="msg-row">
              <AgentAv kind="research" />
              <div className="bubble agent" style={{flex:1}}>
                <div className="agent-tag"><span className="pill research">RESEARCH AI</span> 1.1s</div>
                Competitor pricing has moved +14% YoY. You're still <b>18% below market</b> at the new tier.
              </div>
            </div>
          )}

          {phase >= 5 && (
            <div className="summary">
              <div className="title">Combined answer</div>
              Yes — proceed. Margins justify it, competitor pricing gives headroom, and Q2 calendar timing is optimal. <br/>
              <span className="mono" style={{fontSize:12, color:'var(--muted)'}}>Suggested next: create launch plan · assign to @Ops</span>
            </div>
          )}
        </div>

        <div className="composer">
          <div className="slash">/</div>
          <div className="input">Message your AI team…</div>
          <div className="send">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M5 12h14M13 6l6 6-6 6"/></svg>
          </div>
        </div>
      </div>
    </div>
  );
}
