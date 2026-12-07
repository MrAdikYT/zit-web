(function(){
  const NAZVY={infra:"Univerzitní služby",internet:"Internet a sítě",linux:"Linux",git:"Git",docker:"Docker",web:"Web a HTTP",frontend:"HTML, CSS, JS",typo:"Typografie, LaTeX",ai:"Umělá inteligence"};
  function mix(a){a=a.slice();for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]];}return a;}
  function sada(n){
    const vse=[];
    Object.keys(OTAZKY).forEach(k=>OTAZKY[k].forEach(it=>vse.push({k,it})));
    return mix(vse).slice(0,n).map(({k,it})=>{
      const idx=mix(it.a.map((_,i)=>i));
      return {q:`<span style="font-weight:400;color:var(--muted);font-size:.85rem">${NAZVY[k]}</span><br>${it.q}`,
        a:idx.map(i=>it.a[i]),ok:idx.indexOf(it.ok),why:it.why};
    });
  }
  function start(){
    const sel=document.getElementById('pocet');
    const n=sel?parseInt(sel.value,10):30;
    Quiz.mount('test',sada(n));
  }
  window.ZitTest={start};
  document.addEventListener('DOMContentLoaded',()=>{
    start();
    const b=document.getElementById('nova');if(b)b.addEventListener('click',start);
  });
})();
