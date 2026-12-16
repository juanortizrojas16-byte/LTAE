(function(){
'use strict';
const pages = [...document.querySelectorAll('.page')];
const links = [...document.querySelectorAll('.navlink')];
function navigate(focus){
  const key = location.hash.slice(1) || 'inicio';
  const target = pages.find(p=>p.id===key);
  if(!target && key==='main') return;
  const active = target || pages[0];
  pages.forEach(p=>p.hidden=p!==active);
  links.forEach(a=>{if(a.hash==='#'+active.id) a.setAttribute('aria-current','page');else a.removeAttribute('aria-current');});
  if(focus){active.querySelector('h1,h2').focus({preventScroll:true});window.scrollTo({top:0,behavior:'instant'});}
}
window.addEventListener('hashchange',()=>navigate(true));navigate(false);
document.querySelectorAll('[data-tab]').forEach(b=>b.addEventListener('click',()=>{
  document.querySelectorAll('[data-tab]').forEach(x=>x.setAttribute('aria-pressed',String(x===b)));
  document.querySelectorAll('.resource-tab').forEach(p=>p.hidden=p.id!==b.dataset.tab);
}));
const filter=document.getElementById('metric-filter');
filter.addEventListener('change',()=>document.querySelectorAll('[data-group]').forEach(d=>{d.hidden=!!filter.value&&d.dataset.group!==filter.value;if(filter.value&&!d.hidden)d.open=true;}));
const data=window.LAB_DATA||{};
function element(tag,text,cls){const e=document.createElement(tag);if(text)e.textContent=text;if(cls)e.className=cls;return e;}
function placeholder(parent,title,desc){const c=element('article',null,'card empty');c.append(element('h3',title),element('p',desc),element('span','Contenido pendiente de publicación','pending'));parent.append(c);}
function safePath(path,folder){return typeof path==='string'&&path.startsWith(folder+'/')&&!path.includes('..')&&!/[\\?#]/.test(path);}
const manuals=document.getElementById('manual-list');
const manualItems=(data.manuales||[]).filter(x=>safePath(x.archivo,'manuales')&&/\.pdf$/i.test(x.archivo));
if(!manualItems.length){['NAO','Pepper','Meta Quest 3','Bambu Lab X1-Carbon','Cortadora láser VANK'].forEach(n=>placeholder(manuals,n,'Espacio reservado para manuales PDF y guías de operación.'));}
else manualItems.forEach(x=>{
  const c=element('article',null,'card manual-card');
  c.append(element('span',x.equipo,'eyebrow'),element('h3',x.titulo));
  if(x.paginas)c.append(element('p','Documento PDF · '+x.paginas+' páginas','manual-meta'));
  const actions=element('div',null,'manual-actions');
  const a=element('a','Abrir PDF','btn primary');a.href=x.archivo;a.target='_blank';a.rel='noopener';
  const d=element('a','Descargar','btn secondary');d.href=x.archivo;d.download='';
  actions.append(a,d);c.append(actions);manuals.append(c);
});
const experiences=document.getElementById('experience-list');
const items=data.experiencias||[];
const expFilter=document.getElementById('experience-filter');
const categories=[...new Set(items.map(x=>x.categoria).filter(Boolean))];
categories.forEach(category=>{const opt=element('option',category);opt.value=category;expFilter.append(opt);});
if(!items.length){placeholder(experiences,'Experiencias','Las experiencias del laboratorio se publicarán aquí.');}
else items.forEach(x=>{
  const c=element('article',null,'card experience-card');c.dataset.category=x.categoria||'';
  if(safePath(x.imagen,'experiencias')){
    const a=element('a',null,'experience-photo');a.href=x.imagen;a.target='_blank';a.rel='noopener';a.setAttribute('aria-label','Ampliar imagen: '+x.titulo);
    const img=element('img',null,'experience-img');img.src=x.imagen;img.alt=x.alt||x.titulo||'Experiencia del laboratorio';img.loading='lazy';a.append(img);c.append(a);
  }
  const info=element('div',null,'experience-info');info.append(element('span',x.categoria,'eyebrow'),element('h3',x.titulo),element('p',x.descripcion));c.append(info);experiences.append(c);
});
expFilter.addEventListener('change',()=>document.querySelectorAll('.experience-card').forEach(c=>{c.hidden=!!expFilter.value&&c.dataset.category!==expFilter.value;}));
})();
