const view=document.querySelector('#subView'), subMain=document.querySelector('#subMain'), subFoot=document.querySelector('#subFooter'), head=document.querySelector('#subHead'), menu=document.querySelector('#subMenu'), nav=document.querySelector('#subNav')
const qs=new URLSearchParams(location.search);const origin='https://mysjxjj.dzncm.cn/';let oldOverflow='',last=0,locked=false
function setMenu(open){if(open){oldOverflow=document.body.style.overflow;document.body.style.overflow='hidden'}else document.body.style.overflow=oldOverflow;menu.setAttribute('aria-expanded',String(open));menu.setAttribute('aria-label',open?'关闭菜单':'菜单');nav.setAttribute('aria-hidden',String(!open));nav.inert=!open;head.classList.toggle('is-menu-open',open);nav.classList.toggle('is-open',open);subMain.inert=open;subFoot.inert=open;if(!open)menu.focus({preventScroll:true})}
menu.onclick=()=>setMenu(menu.getAttribute('aria-expanded')!=='true');document.addEventListener('keydown',e=>{if(menu.getAttribute('aria-expanded')!=='true')return;if(e.key==='Escape'){e.preventDefault();setMenu(false)}if(e.key==='Tab'){const a=[...head.querySelectorAll('button,a'),...nav.querySelectorAll('a')];if(e.shiftKey&&document.activeElement===a[0]){e.preventDefault();a.at(-1).focus()}else if(!e.shiftKey&&document.activeElement===a.at(-1)){e.preventDefault();a[0].focus()}}})
nav.addEventListener('click',e=>{if(e.target===nav)setMenu(false)})
window.addEventListener('scroll',()=>{if(locked)return;locked=true;requestAnimationFrame(()=>{locked=false;const y=scrollY;if(menu.getAttribute('aria-expanded')!=='true'){if(y>400&&y>last+4)head.classList.add('is-hidden');else if(y<last-4||y<400)head.classList.remove('is-hidden')}last=y})},{passive:true})
function el(tag,klass,text){let e=document.createElement(tag);if(klass)e.className=klass;if(text!==undefined)e.textContent=text;return e}
function link(label,href,klass,external=false){const a=el('a',klass,label);a.href=href;if(external){a.target='_blank';a.rel='noopener noreferrer'}return a}
function href(fields){return 'catalog.html'+(Object.keys(fields).length?'?'+new URLSearchParams(fields).toString():'')}
function safeImg(src){try{const u=new URL(src);return u.origin===new URL(origin).origin&&u.pathname.startsWith('/uploadfile/')?u.href:''}catch{return ''}}
function img(src,alt=''){const i=el('img');i.src=src;i.alt=alt;i.loading='lazy';i.decoding='async';i.referrerPolicy='no-referrer';return i}
function title(name,trail=[]){document.title=name+' ｜ 木与森旧写家具';const path=el('div','trail');path.append(link('首页','index.html'));for(const t of trail){path.append(el('span','','/'),link(t[0],t[1]))}view.append(path,el('h1','sub-title',name))}
function sectionEmpty(text){view.append(el('p','about',text))}
function video(){title('一木成器');const area=el('div','videos');const metadata=[['书柜工厂实拍','factory-video.webp',3],['杏叶桌','table-video.webp',4]];for(const [nm,src,id] of metadata){const a=link('',origin+'index.php?c=show&id='+id+'&s=video','movie',true),m=el('span','movie-img'),play=el('span','play','▶');play.setAttribute('aria-hidden','true');m.append(img(src),play);a.append(m,el('h3','',nm));area.append(a)}view.append(area)}
const contactDrawer=document.querySelector('#contactDrawer');
let drawerOpener;
function connectContactDrawer(trigger){
 if(typeof contactDrawer?.showModal!=='function')return;
 trigger.setAttribute('aria-haspopup','dialog');
 trigger.setAttribute('aria-controls',contactDrawer.id);
 trigger.addEventListener('click',e=>{
  if(e.defaultPrevented||e.metaKey||e.ctrlKey||e.shiftKey||e.altKey)return;
  e.preventDefault();
  if(contactDrawer.open)return;
  const facts=subFoot.querySelector('.footer-contact').cloneNode(true);
  facts.className='contact-facts';
  contactDrawer.querySelector('.drawer-info').replaceChildren(facts);
  drawerOpener=trigger;
  contactDrawer.showModal();
  document.body.classList.add('contact-drawer-open');
 });
}
contactDrawer?.addEventListener('click',e=>{
 if(e.target!==contactDrawer)return;
 const rect=contactDrawer.getBoundingClientRect();
 if(e.clientX<rect.left||e.clientX>rect.right||e.clientY<rect.top||e.clientY>rect.bottom)contactDrawer.close();
});
contactDrawer?.addEventListener('close',()=>{
 document.body.classList.remove('contact-drawer-open');
 drawerOpener?.focus({preventScroll:true});
 drawerOpener=null;
});
function contact(){
 document.body.classList.add('contact-page');
 title('联系咨询');
 const panel=el('section','contact-panel');
 panel.setAttribute('aria-label','木与森联系方式');
 panel.id='contact-panel';
 panel.tabIndex=-1;
 head.querySelector('.contact').href='#contact-panel';
 const company=el('h2','contact-company','木与森旧写家具');
 const facts=subFoot.querySelector('.footer-contact').cloneNode(true);
 facts.className='contact-facts';
 panel.append(company,facts);
 view.append(panel);
 subFoot.hidden=true;
}
function product(data,id){const p=data.products[id];if(!p){title('产品未找到',[['全部系列',href({})]]);sectionEmpty('没有这件商品的记录。');return}const g=data.categories.find(x=>x.id===qs.get('group'));document.body.classList.add('product-full');head.hidden=true;subFoot.hidden=true;document.title=p.name+' ｜ 木与森旧写家具';const top=el('header','product-top'),back=link('← 返回',g?href({group:g.id}):href({}),'product-back'),name=el('h1','product-name',p.name),contact=link('咨询',href({view:'contact'}),'product-contact');connectContactDrawer(contact);top.append(back,name,contact);view.append(top);const area=el('div','detail-block'),track=el('div','detail-track'),controls=el('div','detail-controls');let images=(p.images?.length?p.images:[p.cover]).map(safeImg).filter(Boolean);track.tabIndex=0;track.setAttribute('aria-label','产品图片，左右箭头切换');images.forEach((s,i)=>{const f=el('figure'),im=img(s,p.name+' · '+(i+1));if(i<2)im.loading='eager';if(i===0)im.fetchPriority='high';f.append(im);track.append(f)});area.append(track);if(images.length>1){const back=el('button','','←'),next=el('button','','→'),pos=el('span','detail-pos');back.type=next.type='button';back.setAttribute('aria-label','上一张');next.setAttribute('aria-label','下一张');pos.setAttribute('aria-live','polite');controls.append(back,pos,next);area.append(controls);let shown=0,scheduled=false;const count=images.length, motion=matchMedia('(prefers-reduced-motion: reduce)'),update=(i)=>{shown=Math.max(0,Math.min(count-1,i));back.disabled=shown===0;next.disabled=shown===count-1;pos.textContent=String(shown+1).padStart(2,'0')+' / '+String(count).padStart(2,'0')};const go=i=>{i=Math.max(0,Math.min(count-1,i));track.scrollTo({left:i*track.clientWidth,behavior:motion.matches?'instant':'smooth'});update(i)};back.onclick=()=>go(shown-1);next.onclick=()=>go(shown+1);track.addEventListener('keydown',e=>{if(e.key==='ArrowLeft'||e.key==='ArrowRight'){e.preventDefault();go(shown+(e.key==='ArrowLeft'?-1:1))}});track.addEventListener('scroll',()=>{if(scheduled)return;scheduled=true;requestAnimationFrame(()=>{scheduled=false;update(Math.round(track.scrollLeft/track.clientWidth))})},{passive:true});update(0)}view.append(area)}
function catalogue(data){
 const id=qs.get('group')||'',group=data.categories.find(x=>x.id===id), query=(qs.get('q')||'').trim().slice(0,80);const all=data.groups[group?.id||'']||[];const filtered=all.filter(x=>!query||data.products[x]?.name.toLowerCase().includes(query.toLowerCase()))
 title(group?.name||'全部系列');const bar=el('div','catalog-bar'),cat=el('nav','categories');cat.setAttribute('aria-label','分类');const choices=[{name:'全部',id:''},...data.categories];for(const item of choices){const a=link(item.name,href(item.id?{group:item.id}:{}));if(item.id===(group?.id||''))a.setAttribute('aria-current','page');cat.append(a)}
 const f=el('form','catalog-search');f.method='get';f.action='catalog.html';if(group){let h=el('input');h.type='hidden';h.name='group';h.value=group.id;f.append(h)}const q=el('input');q.name='q';q.type='search';q.maxLength=80;q.placeholder='搜索商品';q.setAttribute('aria-label','搜索商品');q.value=query;const submit=el('button','','搜索');f.append(q,submit);bar.append(cat,f);view.append(bar)
 if(!filtered.length){sectionEmpty(query?'没有找到相关商品。':'这个分类暂未收录商品。');return}const size=18,total=Math.ceil(filtered.length/size),page=Math.min(total,Math.max(1,Number.parseInt(qs.get('page')||'1')||1));const grid=el('div','catalog-grid');for(const p of filtered.slice((page-1)*size,page*size).map(x=>data.products[x])){const a=link('',href({product:p.id,...(group?{group:group.id}:{})}),'product-link');const s=safeImg(p.cover);if(s)a.append(img(s));a.append(el('h3','',p.name));grid.append(a)}view.append(grid)
 if(total>1){const b=el('nav','pager');b.setAttribute('aria-label','分页');const f=n=>href({...group&&{group:group.id},...query&&{q:query},page:n});if(page>1)b.append(link('上一页',f(page-1)));b.append(el('span','',page+' / '+total));if(page<total)b.append(link('下一页',f(page+1)));view.append(b)}
}
const mode=qs.get('view');if(mode!=='contact')connectContactDrawer(head.querySelector('a.contact'));if(mode==='video')video();else if(mode==='contact')contact();else fetch('catalog-data.json').then(r=>{if(!r.ok)throw Error('load');return r.json()}).then(v=>qs.get('product')?product(v,qs.get('product')):catalogue(v)).catch(()=>{title('系列');sectionEmpty('暂时无法读取产品目录。')});
