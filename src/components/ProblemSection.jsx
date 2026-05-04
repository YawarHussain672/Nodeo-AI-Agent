import ScrollReveal, { ScrollRevealGroup } from './ScrollReveal';

export default function ProblemSection() {
  const tabs = [
    {name:'ChatGPT', host:'chat.openai.com', mark:'G'},
    {name:'Claude', host:'claude.ai', mark:'C'},
    {name:'Gemini', host:'gemini.google.com', mark:'◆'},
    {name:'Perplexity', host:'perplexity.ai', mark:'P'},
    {name:'Notion AI', host:'notion.so', mark:'N'},
    {name:'Midjourney', host:'midjourney.com', mark:'M'},
    {name:'v0', host:'v0.dev', mark:'v'},
  ];

  return (
    <section className="sect problem">
      <div className="wrap">
        <ScrollReveal animation="animate-fade-right">
          <div className="sect-head">
            <div>
              <div className="sect-kicker">01 · The problem</div>
              <h2>AI is powerful.<br/><span className="em">But fragmented.</span></h2>
            </div>
            <p>Seven tabs open. Three subscriptions. One question. This isn't how intelligence should feel.</p>
          </div>
        </ScrollReveal>

        <div className="tabs-demo">
          <ScrollRevealGroup className="tab-stack" staggerDelay={80}>
            {tabs.map((t,i) => (
              <div key={i} className={`tab-chip ${i===0?'highlight':''}`}>
                <div className="l">
                  <div className="favicon">{t.mark}</div>
                  <span>{t.name}</span>
                  <span style={{color:'#7a7a7e'}}>— {t.host}</span>
                </div>
                <span className="x">×</span>
              </div>
            ))}
          </ScrollRevealGroup>
          <ScrollRevealGroup className="problem-points" staggerDelay={150}>
            <div className="problem-point">
              <div className="n">↻ 01</div>
              <h3>Switching tabs</h3>
              <p>You lose 23 minutes of focus every time you context-switch. Your AI workflow should be the fix, not the cause.</p>
            </div>
            <div className="problem-point">
              <div className="n">↻ 02</div>
              <h3>Repeating context</h3>
              <p>Every new chat is a blank page. You re-explain your company, your goals, your customers — again and again.</p>
            </div>
            <div className="problem-point">
              <div className="n">↻ 03</div>
              <h3>Losing continuity</h3>
              <p>Good thinking happens across tools and time. Today, none of it connects.</p>
            </div>
            <div className="problem-point" style={{borderTop:'none', paddingTop:6}}>
              <h3 style={{fontSize:20, color:'#fff'}}><span className="serif" style={{color:'#fff'}}>AI isn't the problem. </span>The interface is.</h3>
            </div>
          </ScrollRevealGroup>
        </div>
      </div>
    </section>
  );
}
