import { ACCENTS } from '../constants';

export default function Tweaks({ state, setState, open }) {
  if (!open) return null;
  const accents = Object.keys(ACCENTS);
  const swatchColors = {cobalt:'#3066ff', emerald:'#10b981', amber:'#d97706', magenta:'#d946ef'};

  return (
    <div id="tweaks-panel" className="open">
      <h6>Tweaks</h6>
      <div className="tweak-row">
        <label>Accent</label>
        <div className="swatches">
          {accents.map(a => (
            <div key={a} className={`sw ${state.accent===a?'active':''}`}
              style={{background:swatchColors[a]}}
              onClick={() => setState(s => ({...s, accent:a}))}/>
          ))}
        </div>
      </div>
      <div className="tweak-row">
        <label>Dense layout</label>
        <div className={`toggle-switch ${state.dense?'on':''}`} onClick={() => setState(s => ({...s, dense: !s.dense}))}>
          <div className="knob"></div>
        </div>
      </div>
      <div style={{marginTop: 12}}>
        <label style={{fontSize:12, color:'var(--ink-2)'}}>Headline</label>
        <input type="text" value={state.headline} onChange={e=>setState(s=>({...s, headline:e.target.value}))}
          style={{width:'100%', marginTop:6, padding:'8px 10px', border:'1px solid var(--line-2)', borderRadius:8, fontFamily:'inherit', fontSize:13, background:'#fff'}}/>
      </div>
    </div>
  );
}
