import AgentAv from './common/AgentAv';
import Typing from './common/Typing';

function UnifiedMock() {
  return (
    <div className="mock">
      <div className="mock-head">
        <div className="mock-lights"><i></i><i></i><i></i></div>
        <span>nodeo · unified thread</span>
      </div>
      <div className="unified">
        <div className="side">
          <h5>Channels</h5>
          <div className="side-item active"><span className="dotg" style={{background:'var(--agent-finance)'}}></span> Q2 planning</div>
          <div className="side-item"><span className="dotg" style={{background:'var(--agent-research)'}}></span> Competitor scan</div>
          <div className="side-item"><span className="dotg" style={{background:'var(--agent-marketing)'}}></span> Launch copy</div>
          <div className="side-item"><span className="dotg" style={{background:'#aaa'}}></span> Personal</div>
          <h5 style={{marginTop:16}}>Agents</h5>
          <div className="side-item"><AgentAv kind="finance" /> Finance</div>
          <div className="side-item"><AgentAv kind="marketing" /> Marketing</div>
          <div className="side-item"><AgentAv kind="research" /> Research</div>
          <div className="side-item"><AgentAv kind="ops" /> Ops</div>
        </div>
        <div className="convo">
          <div className="msg-row me"><AgentAv kind="user" /><div className="bubble">What's our runway if we add 2 eng hires?</div></div>
          <div className="msg-row"><AgentAv kind="finance" /><div className="bubble agent" style={{flex:1}}><div className="agent-tag"><span className="pill finance">FINANCE</span></div>Runway goes from 22 → 17 months at current burn.</div></div>
          <div className="msg-row me"><AgentAv kind="user" /><div className="bubble">Loop in <span className="mono" style={{opacity:.7}}>@Ops</span> on hiring timeline.</div></div>
          <div className="msg-row"><AgentAv kind="ops" /><div className="bubble agent" style={{flex:1}}><div className="agent-tag"><span className="pill ops">OPS</span></div>Realistic ramp is 6 weeks per hire. I can draft the JD — want me to?</div></div>
        </div>
      </div>
    </div>
  );
}

function MultiAgentMock() {
  return (
    <div className="mock">
      <div className="mock-head">
        <div className="mock-lights"><i></i><i></i><i></i></div>
        <span>3 agents responding…</span>
      </div>
      <div className="thread">
        <div className="question">Is our new onboarding flow ready to ship?</div>
        <div className="row">
          <AgentAv kind="research" />
          <div className="resp">
            <div className="hd"><span className="pill research">RESEARCH</span> <span className="state">● responding</span></div>
            Drop-off on step 3 is still 34%. I'd retest the copy before ship.
          </div>
        </div>
        <div className="row">
          <AgentAv kind="marketing" />
          <div className="resp">
            <div className="hd"><span className="pill marketing">MARKETING</span> <span className="state">● thinking</span></div>
            <Typing />
          </div>
        </div>
        <div className="row">
          <AgentAv kind="ops" />
          <div className="resp">
            <div className="hd"><span className="pill ops">OPS</span> <span className="state" style={{color:'var(--muted)'}}>queued</span></div>
            Waiting for Research + Marketing…
          </div>
        </div>
      </div>
    </div>
  );
}

function CommandMock() {
  const items = [
    {g:'≡', t:'Summarize this thread', k:'⌘ ⏎'},
    {g:'✓', t:'Turn into a task', k:'/ task'},
    {g:'→', t:'Send to @Research', k:'/ send'},
    {g:'✎', t:'Draft as document', k:'/ doc'},
    {g:'◎', t:'Add to workflow', k:'/ flow'},
  ];

  return (
    <div className="mock cmd">
      <div className="mock-head">
        <div className="mock-lights"><i></i><i></i><i></i></div>
        <span>command palette</span>
      </div>
      <div className="input-row">
        <span className="slash">/</span>
        <span className="q">summari</span>
        <span className="caret"></span>
      </div>
      <div className="list">
        {items.map((it,i) => (
          <div key={i} className={`cmd-item ${i===0?'sel':''}`}>
            <div className="glyph">{it.g}</div>
            <span>{it.t}</span>
            <span className="key">{it.k}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

function MemoryMock() {
  return (
    <div className="mock memory">
      <div className="mem-grid">
        <div className="mem-card">
          <div className="hd">Personal</div>
          <div className="item"><span>Lives in</span><span className="val">Austin, TX</span></div>
          <div className="item"><span>Kids</span><span className="val">2 (ages 4, 7)</span></div>
          <div className="item"><span>Prefers</span><span className="val">concise answers</span></div>
          <div className="item"><span>Hates</span><span className="val">emoji in work</span></div>
        </div>
        <div className="mem-card">
          <div className="hd">Professional</div>
          <div className="item"><span>Company</span><span className="val">Acme, 42ppl</span></div>
          <div className="item"><span>Role</span><span className="val">Founder/CEO</span></div>
          <div className="item"><span>ICP</span><span className="val">PLG B2B SaaS</span></div>
          <div className="item"><span>Stage</span><span className="val">Series A</span></div>
        </div>
      </div>
      <div style={{marginTop:14, display:'flex', alignItems:'center', gap:8, fontSize:12, color:'var(--muted)', fontFamily:'Geist Mono, monospace'}}>
        <span style={{width:6, height:6, borderRadius:'50%', background:'var(--accent)'}}></span> You control what each agent sees. Revoke anytime.
      </div>
    </div>
  );
}

function TeamMock() {
  return (
    <div className="mock team">
      <div className="team-group">
        <div className="gh">Work · 4 agents</div>
        <div className="agent-row">
          <AgentAv kind="finance" lg />
          <div><div className="name">Finance</div><div className="role">conservative · numbers-first</div></div>
          <div className="status"><span className="dot"></span> active</div>
        </div>
        <div className="agent-row">
          <AgentAv kind="marketing" lg />
          <div><div className="name">Marketing</div><div className="role">creative · narrative-driven</div></div>
          <div className="status"><span className="dot"></span> active</div>
        </div>
        <div className="agent-row">
          <AgentAv kind="research" lg />
          <div><div className="name">Research</div><div className="role">analytical · citations</div></div>
          <div className="status"><span className="dot" style={{background:'#d4b454'}}></span> 3 tasks</div>
        </div>
      </div>
      <div className="team-group">
        <div className="gh">Personal · 2 agents</div>
        <div className="agent-row">
          <AgentAv kind="ops" lg />
          <div><div className="name">Health</div><div className="role">supportive · firm</div></div>
          <div className="status"><span className="dot"></span> active</div>
        </div>
      </div>
    </div>
  );
}

export default function FeaturesSection() {
  const f = [
    {num:'01 · Unified Chat', h:<>{'Talk to every agent.'}<br/><span className="em">In one place.</span></>, p:'No more tab chaos. Switch between agents with a @mention. Pull any model into any conversation.',
      bullets:['@Tag any agent, any model', 'Instant context switching', 'Works across personal + work'], mock: <UnifiedMock />},
    {num:'02 · Multi-agent', h:<>{'One question.'}<br/><span className="em">Multiple expert answers.</span></>, p:'Bring 2, 3, or 10 agents into the same thread. Watch them think in parallel, then compare perspectives side-by-side.',
      bullets:['See who\'s thinking, responding, executing', 'Real-time collaboration between agents', 'Combined summary at the end'], mock: <MultiAgentMock />},
    {num:'03 · Command + Delegate', h:<>{"Don't just chat."}<br/><span className="em">Get things done.</span></>, p:'Type / to invoke any action. Turn any message into a task, a document, or a workflow routed to the right agent.',
      bullets:['/task, /doc, /flow — built in', 'Automatic action detection', 'Slack meets Notion, built for AI'], mock: <CommandMock />},
    {num:'04 · Persistent memory', h:<>Your context<br/><span className="em">stays with you.</span></>, p:'A personal + professional memory layer that every agent can use — with per-agent permissions you control.',
      bullets:['Agents don\'t "forget"', 'Separate personal and work memory', 'Revoke or edit anytime'], mock: <MemoryMock />},
    {num:'05 · AI team management', h:<>Your agents,<br/><span className="em">organized.</span></>, p:'Group agents by project or life area. Assign personalities and roles. Track what everyone is working on.',
      bullets:['Group: Work / Personal / Health', 'Assign tone: analytical, creative, firm', 'See activity across your team'], mock: <TeamMock />},
  ];

  return (
    <section className="sect" style={{paddingTop: 20, paddingBottom: 120}}>
      <div className="wrap">
        <div className="sect-head">
          <div>
            <div className="sect-kicker">03 · Core features</div>
            <h2>Five primitives.<br/>One <span className="em">communication layer.</span></h2>
          </div>
          <p>Every feature designed around one idea: intelligence should feel like a team, not a tool.</p>
        </div>
        {f.map((item, i) => (
          <div className="feature" key={i} style={{gridTemplateColumns: i%2 ? '1.15fr 1fr' : '1fr 1.15fr'}}>
            {i%2 === 0 ? (
              <>
                <div className="copy">
                  <div className="num">{item.num}</div>
                  <h3>{item.h}</h3>
                  <p>{item.p}</p>
                  <ul>{item.bullets.map((b,j) => <li key={j}>{b}</li>)}</ul>
                </div>
                <div>{item.mock}</div>
              </>
            ) : (
              <>
                <div>{item.mock}</div>
                <div className="copy">
                  <div className="num">{item.num}</div>
                  <h3>{item.h}</h3>
                  <p>{item.p}</p>
                  <ul>{item.bullets.map((b,j) => <li key={j}>{b}</li>)}</ul>
                </div>
              </>
            )}
          </div>
        ))}
      </div>
    </section>
  );
}
