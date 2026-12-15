'use strict';
const VIEWER_VERSION='1.0';
const $=id=>document.getElementById(id);
const el=(tag,text,cls)=>{const e=document.createElement(tag);if(text!==undefined)e.textContent=text;if(cls)e.className=cls;return e};
const inline=(tag,value,cls)=>{const e=el(tag,undefined,cls);const parts=String(value).split('`');if(parts.length%2===0){e.textContent=value;return e}parts.forEach((part,i)=>{if(i%2)e.append(el('code',part));else if(part)e.append(document.createTextNode(part))});return e};
const children=n=>[...(n.modules||[]),...(n.topics||[]),...(n.subtopics||[]),...(n.lessons||[])];
const normalize=s=>String(s||'').replace(/`/g,'').normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase();
const searchable=n=>normalize([n.id,n.title,n.description,n.scope].join(' '));
async function read(path){const r=await fetch(path,{cache:'no-cache'});if(!r.ok)throw Error(path+': HTTP '+r.status);return r.json()}
async function init(){
const [c,examResult,progressResult]=await Promise.all([read('curriculum.json'),read('exam-objectives.json').catch(()=>null),fetch('progress.json',{cache:'no-store'}).then(r=>{if(!r.ok)throw Error('HTTP '+r.status);return r.json()}).then(p=>p&&p.lessons&&typeof p.lessons==='object'&&!Array.isArray(p.lessons)?p:null).catch(()=>null)]);
const levels=c.levels, modules=levels.flatMap(l=>l.modules), objectives=examResult?.objectives||[];
const records=progressResult?.lessons||{};
const validStatus=new Set(['learning','understood','mastered']);
const state=n=>progressResult?(Object.hasOwn(records,n.id)?(validStatus.has(records[n.id]?.status)?records[n.id].status:'unknown'):'pending'):'unknown';
const complete=n=>['understood','mastered'].includes(state(n));
const totals=new Map();
function aggregate(n,depth=0){
 const v={total:0,done:0};
 if(depth===4){v.total=1;v.done=complete(n)?1:0}
 else for(const child of children(n)){const count=aggregate(child,depth+1);v.total+=count.total;v.done+=count.done}
 totals.set(n.id,v);return v;
}
const overall=levels.map(n=>aggregate(n)).reduce((a,b)=>({total:a.total+b.total,done:a.done+b.done}),{total:0,done:0});
$('subtitle').textContent='Java SE '+c.javaVersion+' · Certificación Oracle '+c.exam;
for(const [v,label] of [[levels.length,'Niveles'],[modules.length,'Módulos'],[overall.total.toLocaleString('es-MX'),'Lecciones'],[c.sessionMinutes+' min','Por sesión']]){const s=el('div',undefined,'stat');s.append(el('strong',v),el('span',label));$('stats').append(s)}
$('stats').hidden=false;
function progressView(v,global=false){
 const wrap=el('div',undefined,'learning-progress');
 if(!progressResult||!v.total){wrap.append(el('span','Progreso no disponible','progress-label'));return wrap}
 const pct=v.done/v.total*100,shown=pct===100?'100':pct===0?'0':pct<0.1?'<0.1':String(Math.min(99.9,Math.round(pct*10)/10));
 const line=el('div',undefined,'progress-caption');line.append(el('span',v.done.toLocaleString('es-MX')+' de '+v.total.toLocaleString('es-MX')+' lecciones completadas','progress-label'),el('strong',shown+' %'));wrap.append(line);
 const meter=el('progress');meter.max=v.total;meter.value=v.done;meter.setAttribute('aria-label',global?'Progreso general':'Lecciones completadas');wrap.append(meter);return wrap
}
const global=$('globalProgress');global.append(el('div','Progreso general','global-progress-title'),progressView(overall,true));global.hidden=false;
function lessonStatus(n){
 const status=state(n);return el('span',({pending:'Pendiente',learning:'En aprendizaje',understood:'Completada',mastered:'Dominada',unknown:'Sin datos'})[status],'lesson-status status-'+status);
}
function lessonAccess(n){
 const status=state(n), record=records[n.id], action=({pending:'Iniciar lección',learning:'Continuar lección',understood:'Repasar lección',mastered:'Repasar lección',unknown:'Abrir lección'})[status];
 const area=el('div',undefined,'lesson-actions');
 const prompt='Retomemos Java Mastery en https://github.com/JesusRiddle/java-mastery. Lee README.md, AGENTS.md, curriculum.json, exam-objectives.json y progress.json en main. Quiero '+(status==='learning'?'continuar':complete(n)?'repasar':'estudiar')+' la lección '+n.id+' — '+n.title+'. Sigue AGENTS.md, espera mis respuestas antes de revelar soluciones y, al cerrar la sesión evaluada, guarda el progreso real y la ficha según lessons/EDITORIAL.md y lessons/_template.md en un mismo commit de main; verifica los cambios.';
 const link=el('a',action+' →','lesson-action');link.setAttribute('aria-label',action+': '+n.title);link.href='https://chatgpt.com/?q='+encodeURIComponent(prompt);link.target='_blank';link.rel='noopener noreferrer';area.append(link);
 if(record?.content===true){const notes=el('a','Consultar contenido','lesson-notes');notes.setAttribute('aria-label','Consultar contenido: '+n.title);notes.href='lesson.html?id='+encodeURIComponent(n.id);notes.target='_blank';notes.rel='noopener noreferrer';area.append(notes)}
 return area
}
const classes=['level','module','topic','subtopic','leaf'];
const bookIcon=()=>{const ns='http://www.w3.org/2000/svg',svg=document.createElementNS(ns,'svg');svg.setAttribute('viewBox','0 0 24 24');svg.setAttribute('class','lesson-icon');svg.setAttribute('aria-hidden','true');const p=document.createElementNS(ns,'path');p.setAttribute('d','M12 6v15M3 4h5a4 4 0 0 1 4 4 4 4 0 0 1 4-4h5v15h-5a4 4 0 0 0-4 2 4 4 0 0 0-4-2H3z');p.setAttribute('fill','none');p.setAttribute('stroke','currentColor');p.setAttribute('stroke-width','1.6');p.setAttribute('stroke-linejoin','round');svg.append(p);return svg};
function heading(n,depth,ordinal){
 const box=el('div',undefined,'hierarchy-heading'),meta=el('div',undefined,'hierarchy-meta'),title=el('span',undefined,'hierarchy-title');
 const identity=el('span',undefined,'hierarchy-identity');
 identity.append(el('span',['Nivel','Módulo','Tema','Subtema','Lección'][depth],'hierarchy-label'),el('span',n.id,'id'));meta.append(identity);
 if(depth===4){title.append(bookIcon());meta.append(lessonStatus(n))}
 title.append(document.createTextNode(ordinal+'. '+n.title));box.append(meta,title);
 if(depth<4){const count=children(n).length;const names=[['módulo','módulos'],['tema','temas'],['subtema','subtemas'],['lección','lecciones']][depth];box.append(el('span',count+' '+names[count===1?0:1],'count'));box.append(progressView(totals.get(n.id)))}
 return box;
}
let visibleHeadings=[],locationFrame=0,rebuildFrame=0,lastLocation='';
function refreshLocation(){
 locationFrame=0;
 const bar=$('location');
 if(!visibleHeadings.length){bar.hidden=true;lastLocation='';return}
 bar.hidden=false;
 const line=Math.max(0,bar.getBoundingClientRect().bottom)+1;
 let lo=0,hi=visibleHeadings.length-1,idx=0;
 while(lo<=hi){const mid=(lo+hi)>>1;if(visibleHeadings[mid].getBoundingClientRect().top<=line){idx=mid;lo=mid+1}else hi=mid-1}
 const current=visibleHeadings[idx],owner=current.parentElement,id=owner.id;
 if(id===lastLocation)return;
 lastLocation=id;
 $('locationPath').textContent=id.split('.').join(' › ');
 $('locationTitle').textContent=current.querySelector('.hierarchy-title').textContent;
}
function queueLocation(){if(!locationFrame)locationFrame=requestAnimationFrame(refreshLocation)}
function rebuildLocation(){
 rebuildFrame=0;
 visibleHeadings=Array.from($('tree').querySelectorAll('summary,.leaf>.hierarchy-heading')).filter(x=>x.getClientRects().length);
 lastLocation='';queueLocation();
}
window.addEventListener('scroll',queueLocation,{passive:true});
function queueRebuild(){if(!rebuildFrame)rebuildFrame=requestAnimationFrame(rebuildLocation)}
window.addEventListener('resize',queueRebuild);
$('tree').addEventListener('toggle',queueRebuild,true);
const searchText=new Map();
function indexSearch(n){searchText.set(n.id,searchable(n));children(n).forEach(indexSearch)}
levels.forEach(indexSearch);
const matched=new Set();
function matchTree(n,q){let found=searchText.get(n.id).includes(q);for(const child of children(n))if(matchTree(child,q))found=true;if(found)matched.add(n.id);return found}
function node(n,depth,q,ancestorMatch=false,ordinal=1){
 const kids=children(n), own=ancestorMatch||!q||searchText.get(n.id).includes(q);
 if(depth>=4){const leaf=el('div',undefined,'leaf');leaf.id=n.id;leaf.append(heading(n,depth,ordinal));if(n.description)leaf.append(inline('p',n.description,'muted'));leaf.append(lessonAccess(n));return leaf}
 const d=el('details',undefined,classes[depth]);d.id=n.id;
 const s=el('summary');s.append(heading(n,depth,ordinal));
 d.append(s);const b=el('div',undefined,depth===0?'level-body':'body');
 if(n.scope||n.description)b.append(inline('p',n.scope||n.description,'muted'));
 if(depth===1){const linked=objectives.filter(o=>o.modules.includes(n.id));if(linked.length){const p=el('p',undefined,'muted');p.append(document.createTextNode('Objetivos vinculados: '));for(const o of linked){const span=el('span',o.id,'tag');span.title=o.description;p.append(span)}b.append(p)}}
 for(const [i,k] of kids.entries())if(own||matched.has(k.id))b.append(node(k,depth+1,q,own,i+1));
 if(!kids.length)b.append(el('p','Desglose pendiente.','muted'));d.append(b);d.open=depth===0||Boolean(q);return d
}
function render(){const q=normalize($('search').value.trim()),tree=$('tree');matched.clear();if(q)levels.forEach(l=>matchTree(l,q));const fragment=document.createDocumentFragment();for(const [i,l] of levels.entries()){if(q&&!matched.has(l.id))continue;fragment.append(node(l,0,q,false,i+1))}tree.replaceChildren(fragment);if(!tree.childElementCount)tree.append(el('p','No hay coincidencias.','muted'));rebuildLocation()}
$('search').addEventListener('input',render);function setExpanded(open){$('tree').querySelectorAll('details').forEach(d=>d.open=open);rebuildLocation()}
$('stickyExpand').onclick=()=>setExpanded(true);
$('stickyCollapse').onclick=()=>setExpanded(false);
$('stickyTop').onclick=()=>window.scrollTo({top:0,behavior:window.matchMedia('(prefers-reduced-motion: reduce)').matches?'instant':'smooth'});
function navigateNode(id,updateHash=false){
 if(!/^N\d+(?:\.M\d+(?:\.T\d+(?:\.S\d+(?:\.L\d+)?)?)?)?$/.test(id))return;
 if($('search').value){$('search').value='';render()}
 const target=$(id);if(!target||!$('tree').contains(target))return;
 for(let p=target;p&&p!==$('tree');p=p.parentElement){if(p.tagName==='DETAILS')p.open=true}
 const summary=target.matches('details')?target.querySelector('summary'):target;if(!target.matches('details'))target.tabIndex=-1;
 rebuildLocation();
 if(updateHash&&location.hash!=='#'+id)history.pushState(null,'','#'+id);
 if(summary)summary.focus({preventScroll:true});
 const bar=$('location');
 bar.hidden=false;
 refreshLocation();
 const offset=bar.getBoundingClientRect().height+12;
 window.scrollTo({top:Math.max(0,target.getBoundingClientRect().top+window.scrollY-offset),behavior:window.matchMedia('(prefers-reduced-motion: reduce)').matches?'instant':'smooth'});
 queueLocation();
}
function navigateHash(){const id=location.hash.slice(1);if(/^N\d+(?:\.M\d+(?:\.T\d+(?:\.S\d+(?:\.L\d+)?)?)?)?$/.test(id))navigateNode(id)}
window.addEventListener('hashchange',navigateHash);
if(examResult){
 const panel=$('objectives');
 const groups=[['E','Objetivos de evaluación'],['S','Conocimientos suplementarios']];
 const overview=el('div',undefined,'exam-overview');
 for(const [kind,label] of groups){const items=objectives.filter(o=>o.kind===kind);const item=el('div',undefined,'exam-stat');item.append(el('strong',items.length),el('span',label));overview.append(item)}
 panel.append(overview);
 for(const [kind,label] of groups){
  const items=objectives.filter(o=>o.kind===kind);
  if(!items.length)continue;
  const section=el('section',undefined,'exam-group');
  const heading=el('h3',label);heading.append(el('span',items.length,'exam-group-count'));section.append(heading);
  const grid=el('div',undefined,'exam-grid');
  for(const o of items){
   const card=el('article',undefined,'exam-card');
   const head=el('div',undefined,'exam-card-head');head.append(el('span',o.id,'exam-code'),inline('p',o.description,'exam-description'));card.append(head);
   const references=el('div',undefined,'exam-references');references.append(el('div',o.modules.length===1?'Módulo vinculado':'Módulos vinculados','exam-reference-label'));
   const chips=el('div',undefined,'exam-chips');for(const id of o.modules){const module=modules.find(m=>m.id===id);const chip=el(module?'a':'span',id,'exam-module');if(module){chip.href='#'+id;chip.title=module.title;chip.setAttribute('aria-label','Ir a '+id+': '+module.title);chip.addEventListener('click',event=>{if(event.button!==0||event.ctrlKey||event.metaKey||event.shiftKey||event.altKey)return;event.preventDefault();navigateNode(id,true)})}chips.append(chip)}references.append(chips);card.append(references);grid.append(card);
  }
  section.append(grid);panel.append(section);
 }
}else{$('objectives').append(el('p','No fue posible cargar los objetivos. El temario sigue disponible.','muted'))}
render();$('status').hidden=true;$('content').hidden=false;rebuildLocation();if(location.hash)requestAnimationFrame(navigateHash);
}
init().catch(e=>{$('status').textContent='No se pudo cargar el temario. Abre la página desde un servidor HTTP o GitHub Pages y vuelve a intentar. '+e.message});
