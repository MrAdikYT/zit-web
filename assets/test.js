(function(){
  const NAZVY={infra:"Univerzitní služby",internet:"Internet a sítě",linux:"Linux",git:"Git",docker:"Docker",web:"Web a HTTP",frontend:"HTML, CSS, JS",typo:"Typografie, LaTeX",ai:"Umělá inteligence"};
  const KLIC='zit-videne';
  function mix(a){a=a.slice();for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]];}return a;}
  function nactiVidene(){try{return new Set(JSON.parse(localStorage.getItem(KLIC)||'[]'));}catch(e){return new Set();}}
  function ulozVidene(s){try{localStorage.setItem(KLIC,JSON.stringify([...s]));}catch(e){}}
  function sada(n){
    const vse=[];
    Object.keys(OTAZKY).forEach(k=>OTAZKY[k].forEach(it=>vse.push({k,it})));
    let videne=nactiVidene();
    let nove=mix(vse.filter(x=>!videne.has(x.it.q)));
    if(nove.length<Math.min(n,vse.length)){
      nove=nove.concat(mix(vse.filter(x=>videne.has(x.it.q))));
      videne=new Set();
    }
    const vyber=nove.slice(0,n);
    vyber.forEach(x=>videne.add(x.it.q));
    ulozVidene(videne);
    const stav=document.getElementById('stav');
    if(stav){const zbyva=vse.filter(x=>!videne.has(x.it.q)).length;
      stav.textContent=`V bance je ${vse.length} otázek. Neviděných ti zbývá ${zbyva}, pak se začne znovu.`;}
    return vyber.map(({k,it})=>{
      const idx=mix(it.a.map((_,i)=>i));
      return {q:`<span style="font-weight:400;color:var(--muted);font-size:.85rem">${NAZVY[k]}</span><br>${it.q}`,
        a:idx.map(i=>it.a[i]),ok:idx.indexOf(it.ok),why:it.why};
    });
  }
  function start(){
    const sel=document.getElementById('pocet');
    const n=sel?parseInt(sel.value,10):40;
    Quiz.mount('test',sada(n));
  }
  window.ZitTest={start};
  document.addEventListener('DOMContentLoaded',()=>{
    start();
    const b=document.getElementById('nova');if(b)b.addEventListener('click',start);
    const r=document.getElementById('reset');if(r)r.addEventListener('click',()=>{ulozVidene(new Set());start();});
  });
})();
