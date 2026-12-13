(() => {
  'use strict';
  const el = (tag, cls, text) => { const e = document.createElement(tag); if (cls) e.className = cls; if (text !== undefined) e.textContent = text; return e; };
  const fmt = n => Number(n).toLocaleString('en-US');
  const pct = n => Number(n).toFixed(2) + '%';
  const pp = n => Number(n).toFixed(2) + ' pp';
  const button = (label, fn, cls = 'eng-button') => { const b = el('button', cls, label); b.type = 'button'; b.addEventListener('click', fn); return b; };
  const note = text => el('p', 'eng-note', text);
  function select(label, entries) {
    const wrap = el('label', 'eng2-field', label), input = el('select');
    entries.forEach(([value, text]) => { const opt = el('option', '', text); opt.value = value; input.append(opt); });
    wrap.append(input); return [wrap, input];
  }
  function bar(label, value, max, colour, formatted) {
    const row = el('div', 'eng2-bar-row');
    const track = el('div', 'eng2-track'), fill = el('div', `eng2-fill ${colour}`);
    track.setAttribute('aria-hidden', 'true'); fill.style.width = `${Math.max(0, Math.min(100, value / max * 100))}%`;
    track.append(fill); row.append(el('span', '', label), track, el('span', 'eng2-number', formatted)); return row;
  }
  function live() { const out = el('div', 'eng2-results'); out.setAttribute('aria-live', 'polite'); return out; }
  const schemes = [['original','Original intervals'],['narrow_5k','Fixed 5k'],['wide_10k','Fixed 10k'],['log_1.5','Geometric ×1.5'],['quantile_10','Empirical deciles']];
  const distances = [[20,300],[10,200],[50,300],[20,200],[20,400]];
  function sensitivity(data) {
    if (!Array.isArray(data) || data.length !== 50) throw Error('Expected 50 sensitivity rows');
    const index = new Map(data.map(r => [`${r.study}|${r.scheme}|${r.near_max}/${r.far_min}`,r]));
    const studies = [['oxford','Oxford'],['new_york','New York']];
    for (const [id] of studies) for (const [scheme] of schemes) for (const [near,far] of distances) {
      const r=index.get(`${id}|${scheme}|${near}/${far}`);
      if (!r || !['near_pct','far_pct','difference_pp','ratio','bins','near_pairs','far_pairs'].every(k=>Number.isFinite(r[k]))) throw Error('Incomplete sensitivity data');
    }
    const max = Math.ceil(Math.max(...data.flatMap(r => [r.near_pct,r.far_pct])) / 5) * 5;
    const wrap = el('div','eng2-panel'), controls = el('div','eng2-controls'), out=live();
    const [schemeLabel,scheme] = select('Magnitude intervals', schemes);
    const [distanceLabel,distance] = select('Near / far counter distance', distances.map(([n,f])=>[`${n}/${f}`,`1–${n} / ${f}+`]));
    controls.append(schemeLabel,distanceLabel); wrap.append(controls,out);
    function render() {
      out.replaceChildren();
      for (const [id,title] of studies) {
        const r=index.get(`${id}|${scheme.value}|${distance.value}`), group=el('div','eng2-study');
        group.append(el('h4','eng2-title',title),bar('Near',r.near_pct,max,'eng2-clay',pct(r.near_pct)),bar('Far',r.far_pct,max,'eng2-stone',pct(r.far_pct)),el('p','eng2-detail',`Gap ${pp(r.difference_pp)} · ${r.ratio.toFixed(2)}× · ${r.bins} comparable intervals`),note(`${fmt(r.near_pairs)} near pairs · ${fmt(r.far_pairs)} far pairs`));
        if(r.bins<=2) group.append(el('p','eng2-warning','Narrow support: only one or two comparable magnitude intervals. Interpret this ratio cautiously.'));
        out.append(group);
      }
      out.append(note(`Shared bar scale: 0–${max}%. Weighted rates; precomputed results.`));
    }
    scheme.addEventListener('change',render);distance.addEventListener('change',render);render();return wrap;
  }
  function collision(rows,lag){let matches=0,pairs=0;for(let i=0;i<rows.length;i++)for(let j=i+1;j<rows.length&&j-i<=lag;j++){pairs++;if(rows[i].display===rows[j].display)matches++;}return {matches,pairs,pct:100*matches/pairs};}
  function shuffleCopy(rows){const a=rows.slice();for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]];}return a;}
  function shuffle(data){
    const keys=[['new_york_hearts','New York'],['oxford_upvotes','Oxford']];
    for(const [key] of keys){const w=data[key];if(!w||w.observations.length!==40||w.max_lag!==5||w.observations.some(r=>typeof r.display!=='string'))throw Error('Invalid shuffle window');}
    let key=keys[0][0], current=data[key].observations.slice(), shuffled=false;
    const wrap=el('div','eng2-panel'), tabs=el('div','eng-tabs'), out=live(), grid=el('div','eng2-window'), actions=el('div','eng2-actions');
    const buttons=[];
    for(const [k,name] of keys){const b=button(name,()=>{key=k;current=data[key].observations.slice();shuffled=false;render();},'eng-tab');buttons.push([k,b]);tabs.append(b);}
    const mix=button('Shuffle',()=>{current=shuffleCopy(data[key].observations);shuffled=true;render();});
    const reset=button('Reset',()=>{current=data[key].observations.slice();shuffled=false;render();});actions.append(mix,reset);
    function render(){
      buttons.forEach(([k,b])=>b.setAttribute('aria-pressed',String(k===key)));
      const original=data[key].observations, a=collision(original,5), b=collision(current,5), marked=new Set();
      for(let i=0;i<current.length;i++)for(let j=i+1;j<Math.min(current.length,i+6);j++)if(current[i].display===current[j].display){marked.add(i);marked.add(j);}
      grid.replaceChildren();current.forEach((r,i)=>{const cell=el('span',`eng2-cell${marked.has(i)?' eng2-matched':''}`,key==='new_york_hearts'?fmt(r.value):r.display);cell.title=`Position ${i+1}${marked.has(i)?'; exact match within five positions':''}`;grid.append(cell);});
      out.replaceChildren(el('p','eng2-detail',`Original: ${a.matches}/${a.pairs} (${pct(a.pct)})`),el('p','eng2-detail',`${shuffled?'Shuffled':'Current'}: ${b.matches}/${b.pairs} (${pct(b.pct)})`));reset.disabled=!shuffled;
    }
    wrap.append(tabs,grid,out,actions,note('Underlined counts have an identical neighbour within five positions. This illustration does not condition on magnitude or test significance.'));render();return wrap;
  }
  function ablation(data){
    const rows=['full','without827'].map(sample=>data.find(r=>r.scope==='all'&&r.block===25&&r.sample===sample));
    if(rows.some((r,i)=>!r||r.bins!==3||r.permutations!==999||r.n!==[994,657][i]||!['observed_pp','residual_pp','p'].every(k=>Number.isFinite(r[k]))))throw Error('Expected all-pairs ablation results');
    let removed=false;const wrap=el('div','eng2-panel'),out=live(),actions=el('div','eng2-actions');
    const toggle=button('Remove 827',()=>{removed=!removed;render();});actions.append(toggle);
    const max=Math.ceil(Math.max(...rows.flatMap(r=>[r.observed_pp,r.residual_pp])));
    function render(){const r=rows[removed?1:0];out.replaceChildren();
      out.append(el('h4','eng2-title',removed?'Without 827':'With 827'),el('p','eng2-detail',`${fmt(r.n)} observations · ${removed?'337 removed':'337 ending in 827'}`));
      const track=el('div','eng2-population');track.setAttribute('aria-hidden','true');const kept=el('span','eng2-kept');kept.style.width=`${657/994*100}%`;track.append(kept);if(!removed){const family=el('span','eng2-family');family.style.width=`${337/994*100}%`;track.append(family);}out.append(track);
      out.append(el('p','eng2-detail','Observed near–far gap'),bar('Full',rows[0].observed_pp,max,'eng2-stone',pp(rows[0].observed_pp)));
      if(removed)out.append(bar('Removed',r.observed_pp,max,'eng2-clay',pp(r.observed_pp)));
      out.append(el('p','eng2-detail','Residual after 25-reply shuffle'),bar('Full',rows[0].residual_pp,max,'eng2-stone',pp(rows[0].residual_pp)));
      if(removed)out.append(bar('Removed',r.residual_pp,max,'eng2-clay',pp(r.residual_pp)));
      out.append(note(`Current permutation p = ${r.p.toFixed(3)} · same 0–${max} pp scale for all bars`));toggle.textContent=removed?'Restore 827':'Remove 827';toggle.setAttribute('aria-pressed',String(removed));}
    wrap.append(out,actions,note('All pairs · GPT-6.2 · three common magnitude intervals · 999 permutations. The two p-values do not test a difference between removal conditions.'));render();return wrap;
  }
  const renderers={'sensitivity-explorer':sensitivity,shuffle,'remove-827':ablation};
  async function init(){for(const root of document.querySelectorAll('[data-engagement-widget]')){const renderer=renderers[root.dataset.engagementWidget];if(!renderer)continue;try{const response=await fetch(root.dataset.source);if(!response.ok)throw Error(`HTTP ${response.status}`);const panel=renderer(await response.json());root.replaceChildren(panel);}catch(err){console.warn('Engagement Part II:',err);}}}
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',init,{once:true});else init();
})();
