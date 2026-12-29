(() => {
  const root = document.documentElement;
  const defaults = {layout:'immersive',palette:'wood'};
  const valid = {layout: ['immersive','album','gallery','grid'], palette: ['wood','linen','moss','ink']};
  const key = 'muyusen-appearance-v1';
  let saved={};
  try { saved=JSON.parse(localStorage.getItem(key)||'{}')||{} } catch {}
  const state = Object.fromEntries(Object.entries(defaults).map(([k,v])=>[k,valid[k].includes(saved[k])?saved[k]:v]));
  function apply() { Object.assign(root.dataset,state); }
  apply();
  document.addEventListener('pointerdown',e=>{
    if(e.target.closest?.('.mast .nav-toggle,.site-menu,.appearance-panel')) root.dataset.menuPointer='';
  },true);
  document.addEventListener('keydown',e=>{
    if(['Tab','Enter',' ','Escape','ArrowUp','ArrowDown','ArrowLeft','ArrowRight'].includes(e.key)) delete root.dataset.menuPointer;
  },true);
  document.addEventListener('DOMContentLoaded',()=>{
    const panel=document.querySelector('#appearance');
    let opener;
    function update(){panel.querySelectorAll('input[type=radio]').forEach(e=>e.checked=e.value===state[e.name]);}
    function open(trigger){
      if(panel.open) return;
      opener=trigger;
      update(); panel.showModal();
      root.classList.add('appearance-open');
    }
    document.querySelectorAll('[data-appearance-open]').forEach(trigger=>trigger.addEventListener('click', e=>{
      e.preventDefault();
      const menu=document.querySelector('.mast .nav-toggle');
      if(trigger.closest('.site-menu')) {
        if(menu?.getAttribute('aria-expanded')==='true') menu.click();
        open(menu||trigger);
      } else open(trigger);
    }));
    panel.addEventListener('change',e=>{
      const {name,value}=e.target;
      if(!valid[name]?.includes(value)) return;
      state[name]=value; apply();
      window.dispatchEvent(new Event('resize'));
      try{localStorage.setItem(key,JSON.stringify(state))}catch{}
    });
    panel.addEventListener('close',()=>{root.classList.remove('appearance-open');opener?.focus({preventScroll:true});});
    panel.addEventListener('click', e=>{
      if(e.target!==panel) return;
      const r=panel.getBoundingClientRect();
      if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)panel.close();
    });
  });
})();
