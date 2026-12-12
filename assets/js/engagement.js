(() => {
  'use strict';
  const base = new URL('../data/engagement/', document.currentScript.src);
  const cache = new Map();
  const load = name => {
    if (!cache.has(name)) cache.set(name, fetch(new URL(name + '.json', base)).then(r => {
      if (!r.ok) throw Error(`HTTP ${r.status}: ${name}`);
      return r.json();
    }));
    return cache.get(name);
  };
  const el = (tag, cls, text) => { const e = document.createElement(tag); if(cls) e.className=cls; if(text!==undefined)e.textContent=text; return e; };
  const ns='http://www.w3.org/2000/svg';
  const s = (tag, attrs, text) => { const e=document.createElementNS(ns,tag); Object.entries(attrs).forEach(([k,v])=>e.setAttribute(k,v)); if(text!==undefined)e.textContent=text; return e; };
  const svg = (w,h,label) => s('svg',{viewBox:`0 0 ${w} ${h}`,class:'eng-chart',role:'img','aria-label':label});
  const txt=(g,x,y,t,cls='eng-tick',anchor='start')=>g.append(s('text',{x,y,class:cls,'text-anchor':anchor},t));
  const line=(g,x1,y1,x2,y2,cls='eng-rule')=>g.append(s('line',{x1,y1,x2,y2,class:cls}));
  const rect=(g,x,y,width,height,cls)=>g.append(s('rect',{x,y,width,height,class:cls}));
  const fmt=n=>Number(n).toLocaleString('en-US');
  const profiles={new_york_exact:['New York','827','engagement counts'],new_york_hearts:['New York','827','hearts'],oxford_upvotes:['Oxford','.8k','upvotes'],chicago_upvotes:['Chicago','.8k','upvotes']};
  function drawTen(rows){const a=rows.slice(); for(let i=0;i<10;i++){const j=i+Math.floor(Math.random()*(a.length-i)); [a[i],a[j]]=[a[j],a[i]];} return a.slice(0,10);}
  async function widget(root){
    const compare=root.dataset.engagementWidget==='conversation-draw';
    const keys=compare?['new_york_hearts','oxford_upvotes','chicago_upvotes']:[root.dataset.study];
    const datasets=Object.fromEntries(await Promise.all(keys.map(async k=>[k,await load(k)])));
    for(const k of keys){if(!Array.isArray(datasets[k])||datasets[k].length<10)throw Error('Invalid sample');}
    let key=keys[0]; const wrap=el('div','eng-sampler'); const tabs=el('div','eng-tabs'); const grid=el('div','eng-counts'); const result=el('p','eng-result'); result.setAttribute('aria-live','polite'); const note=el('p','eng-note'); const button=el('button','eng-button','Draw ten'); button.type='button';
    function render(sample){grid.replaceChildren(); const [city,pattern,kind]=profiles[key]; for(let i=0;i<10;i++){const row=sample?.[i], cell=el('div','eng-count'); const symbol=row?(row.kind==='upvote'?'↑':row.kind==='comment'?'○':'♡'):(kind==='upvotes'?'↑':'♡'); const glyph=el('span','eng-glyph',symbol); glyph.setAttribute('aria-hidden','true'); cell.append(glyph); const value=el('span','eng-value'); if(row){const display=row.exact?fmt(row.value):String(row.display); if(row.highlight){value.append(document.createTextNode(display.slice(0,-pattern.length)),el('span','eng-hit',display.slice(-pattern.length)));}else value.textContent=display; cell.setAttribute('aria-label',`${display} ${row.kind}${row.highlight?', matches '+pattern:''}`);}if(row) cell.append(value); grid.append(cell);} result.textContent=sample?`${sample.filter(r=>r.highlight).length} of 10 end in ${pattern}.`:' '; note.textContent=`${city} · ${fmt(datasets[key].length)} observed ${kind}`; button.textContent=sample?'Draw again ↻':'Draw ten'; }
    if(compare){for(const k of keys){const b=el('button','eng-tab',profiles[k][0]);b.type='button';b.setAttribute('aria-pressed',String(k===key));b.addEventListener('click',()=>{key=k;for(const t of tabs.children)t.setAttribute('aria-pressed',String(t===b));render(null);});tabs.append(b);}wrap.append(tabs);}
    button.addEventListener('click',()=>render(drawTen(datasets[key])));wrap.append(grid,result,button,note);render(null);root.replaceChildren(wrap);
  }
  async function figure(root){let g; const name=root.dataset.engagementFigure;
    if(name==='first30'){
      const rows=await load('first30');g=svg(600,164,'First thirty occurrences: 25 of 827 and five of 1,827, across assistant replies 369–429.');const x=v=>74+(v-369)/60*504;
      [827,1827].forEach((v,i)=>{const y=42+i*53;line(g,74,y,578,y);txt(g,62,y+4,fmt(v),'eng-label','end'); rows.filter(r=>r.value===v).forEach(r=>{const c=s('circle',{cx:x(r.assistant_index),cy:y,r:3.4,class:v===1827?'eng-clay':'eng-stone'});c.append(s('title',{},`Reply ${r.assistant_index}: ${fmt(v)}`));g.append(c);});});
      [369,379,389,399,409,419,429].forEach(v=>{line(g,x(v),116,x(v),121);txt(g,x(v),136,v,'eng-tick','middle');});txt(g,326,155,'Assistant reply index','eng-tick','middle');
    }else if(name==='suffix-progression'){
      const rows=await load('suffix_progression');g=svg(600,280,'Share ending in 827 by conversation fifth: not applicable, 0%, 3.8%, 38.7%, 76.5%.');const y=p=>216-p*1.9;
      [0,25,50,75,100].forEach(p=>{line(g,48,y(p),588,y(p));txt(g,39,y(p)+4,p+'%','eng-tick','end');});rows.forEach((r,i)=>{const x=102+i*108;if(r.pct===null)txt(g,x,206,'N/A','eng-tick','middle');else{rect(g,x-29,y(r.pct),58,Math.max(0,216-y(r.pct)),i===4?'eng-clay':'eng-stone');txt(g,x,y(r.pct)-9,r.pct.toFixed(1)+'%','eng-label','middle');}txt(g,x,238,`${r.start_pct}–${r.end_pct}%`,'eng-tick','middle');txt(g,x,255,`n=${fmt(r.n)}`,'eng-tick','middle');});
    }else if(name==='digit-distribution'){
      const rows=await load('digit_distribution');g=svg(600,285,'Distribution of displayed digits in New York, Oxford and Chicago. Digits 2 and 8 dominate the two long conversations.');const studies=['new_york','oxford','chicago'], colors=['eng-clay','eng-stone','eng-outline'],labels=['New York','Oxford','Chicago'];const y=p=>224-p*7;
      studies.forEach((k,i)=>{rect(g,55+i*178,9,12,12,colors[i]);txt(g,73+i*178,20,labels[i],'eng-label');});[0,5,10,15,20,25].forEach(p=>{line(g,42,y(p),588,y(p));txt(g,34,y(p)+4,p+'%','eng-tick','end');});for(let d=0;d<10;d++){let x=66+d*54;studies.forEach((k,i)=>{const r=rows.find(r=>r.study===k&&r.digit===d);const b=s('rect',{x:x-18+i*13,y:y(r.pct),width:11,height:r.pct*7,class:colors[i]});b.append(s('title',{},`${labels[i]} · ${d}: ${r.pct.toFixed(1)}%`));g.append(b);});txt(g,x,244,d,'eng-label','middle');}txt(g,312,270,'Displayed digit','eng-tick','middle');
    }else if(name==='matched-samples'){
      const [rows,summary]=await Promise.all([load('matched_samples'),load('random_summary')]);const random=summary.find(r=>r.label==='unique');g=svg(600,245,'Distinct values out of 79: Chicago 73, Oxford first 29, middle 32, last 27. Random Oxford mean 48.758, central 95% 42–55.');const x=v=>151+v/79*420; rows.forEach((r,i)=>{const y=18+i*40;txt(g,0,y+15,r.label,'eng-label');rect(g,151,y,420,18,'eng-track');rect(g,151,y,x(r.unique)-151,18,i===0?'eng-clay':'eng-stone');txt(g,594,y+14,r.unique,'eng-label','end');});const yy=191;txt(g,0,yy+4,'Oxford random','eng-label');line(g,x(random['p2.5']),yy,x(random['p97.5']),yy,'eng-interval');[random['p2.5'],random['p97.5']].forEach(v=>line(g,x(v),yy-6,x(v),yy+6,'eng-interval'));g.append(s('circle',{cx:x(random.mean),cy:yy,r:4,class:'eng-clay'}));txt(g,594,yy+4,random.mean.toFixed(1),'eng-label','end');[0,20,40,60,79].forEach(v=>txt(g,x(v),230,v,'eng-tick','middle'));
    }else return;
    root.replaceChildren(g);
  }
  function init(){document.querySelectorAll('[data-engagement-widget]').forEach(root=>widget(root).catch(e=>console.warn('Engagement widget:',e)));document.querySelectorAll('[data-engagement-figure]').forEach(root=>figure(root).catch(e=>console.warn('Engagement figure:',e)));}
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',init,{once:true});else init();
})();
