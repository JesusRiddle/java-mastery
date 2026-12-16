'use strict';
const $=id=>document.getElementById(id);
const el=(tag,text,cls)=>{const e=document.createElement(tag);if(text!==undefined)e.textContent=text;if(cls)e.className=cls;return e};
const kids=n=>n.modules||n.topics||n.subtopics||n.lessons||[];
const find=(nodes,id,trail=[])=>{for(const n of nodes){const path=[...trail,n];if(n.id===id)return path;const found=find(kids(n),id,path);if(found)return found}return null};
async function get(path){const r=await fetch(path,{cache:'no-store'});if(!r.ok)throw Error('HTTP '+r.status);return r}
function inline(parent,text){
 const re=/(`[^`\n]+`|\*\*[^*\n]+\*\*|\*[^*\n]+\*|\[[^\]\n]+\]\(https:\/\/[^\s)]+\))/g;
 let last=0;for(const m of text.matchAll(re)){parent.append(document.createTextNode(text.slice(last,m.index)));const v=m[0];if(v.startsWith('`'))parent.append(el('code',v.slice(1,-1)));else if(v.startsWith('**'))parent.append(el('strong',v.slice(2,-2)));else if(v.startsWith('*'))parent.append(el('em',v.slice(1,-1)));else{const split=v.lastIndexOf(']('),link=el('a',v.slice(1,split));try{const url=new URL(v.slice(split+2,-1));if(url.protocol!=='https:')throw Error();link.href=url.href;link.target='_blank';link.rel='noopener noreferrer';parent.append(link)}catch{parent.append(document.createTextNode(v))}}last=m.index+v.length}parent.append(document.createTextNode(text.slice(last)));return parent
}
function renderDiagram(lines){
 const rows=lines.filter(l=>l.trim()).map(l=>l.split('|').map(s=>s.trim()));
 if(!rows.length||rows.some(([kind,...items])=>!['primary','row','step','arrow'].includes(kind)||!items.length||items.some(s=>!s)||(kind!=='row'&&items.length!==1)))return null;
 const diagram=el('div',undefined,'diagram');diagram.setAttribute('role','group');diagram.setAttribute('aria-label','Diagrama conceptual');
 for(const [kind,...items] of rows){
  if(kind==='arrow'){const arrow=el('div',undefined,'diagram-arrow');const mark=el('span','↓');mark.setAttribute('aria-hidden','true');arrow.append(mark);if(items[0]!=='-')arrow.append(document.createTextNode(items[0]));diagram.append(arrow);continue}
  const row=el('div',undefined,'diagram-row '+kind);
  for(const item of items){const [symbol,title,detail]=item.split('~').map(s=>s.trim());if(!title)return null;const card=el('div',undefined,'diagram-node');if(symbol){const icon=el('span',symbol,'diagram-icon');icon.setAttribute('aria-hidden','true');card.append(icon)}card.append(el('strong',title));if(detail)card.append(el('small',detail));row.append(card)}diagram.append(row);
 }
 return diagram;
}
function renderMarkdown(md,article,toc){
 const lines=md.replace(/\r\n?/g,'\n').split('\n');let section=null,seq=0,i=0;
 function target(){if(!section){section=el('section');article.append(section)}return section}
 function cells(line){return line.trim().replace(/^\|/,'').replace(/\|$/,'').split('|').map(x=>x.trim())}
 function tableSeparator(line){return /^\s*\|?\s*:?-{3,}:?\s*(?:\|\s*:?-{3,}:?\s*)+\|?\s*$/.test(line||'')}
 function special(line){return /^\s*(?:#{1,3}\s|\x60{3}|[-*]\s|\d+\.\s|>\s)/.test(line)||!line.trim()}
 while(i<lines.length){
  const line=lines[i];if(!line.trim()){i++;continue}
  if(/^#\s+/.test(line)){i++;continue}
  const heading=line.match(/^(#{2,3})\s+(.+)$/);
  if(heading){if(heading[1].length===2){section=el('section');section.id='section-'+(++seq);const title=inline(el('h2'),heading[2]);section.append(title);article.append(section);const link=el('a',title.textContent);link.href='#'+section.id;toc.append(link)}else target().append(inline(el('h3'),heading[2]));i++;continue}
  if(/^\s*\x60{3}/.test(line)){const lang=line.trim().slice(3).trim(),code=[];i++;while(i<lines.length&&!/^\s*\x60{3}\s*$/.test(lines[i]))code.push(lines[i++]);if(i<lines.length)i++;if(lang==='diagram'){const diagram=renderDiagram(code);if(diagram){target().append(diagram);continue}}const pre=el('pre'),body=el('code',code.join('\n'));if(lang)body.setAttribute('aria-label','Código '+lang);pre.append(body);target().append(pre);continue}
  if(line.includes('|')&&tableSeparator(lines[i+1])){const wrap=el('div',undefined,'table-wrap'),table=el('table'),head=el('thead'),row=el('tr');for(const cell of cells(line))row.append(inline(el('th'),cell));head.append(row);table.append(head);const body=el('tbody');i+=2;while(i<lines.length&&lines[i].includes('|')&&lines[i].trim()&&!special(lines[i])){const tr=el('tr');for(const cell of cells(lines[i++]))tr.append(inline(el('td'),cell));body.append(tr)}table.append(body);wrap.append(table);target().append(wrap);continue}
  const item=line.match(/^\s*([-*]|\d+\.)\s+(.+)$/);
  if(item){const ordered=/\d/.test(item[1]),list=el(ordered?'ol':'ul'),pattern=ordered?/^\s*\d+\.\s+(.+)$/:/^\s*[-*]\s+(.+)$/;while(i<lines.length){const m=lines[i].match(pattern);if(!m)break;list.append(inline(el('li'),m[1]));i++}target().append(list);continue}
  if(/^>\s/.test(line)){const parts=[];while(i<lines.length&&/^>\s/.test(lines[i]))parts.push(lines[i++].replace(/^>\s/,''));target().append(inline(el('blockquote'),parts.join(' ')));continue}
  const parts=[line.trim()];i++;while(i<lines.length&&!special(lines[i])&&!(lines[i].includes('|')&&tableSeparator(lines[i+1])))parts.push(lines[i++].trim());target().append(inline(el('p'),parts.join(' ')));
 }
}
async function init(){
 const id=new URLSearchParams(location.search).get('id')||'';
 if(!/^N\d{2,}\.M\d{2,}\.T\d{2,}\.S\d{2,}\.L\d{2,}$/.test(id))throw Error('Selecciona una lección válida desde el temario.');
 const [c,p]=await Promise.all([get('curriculum.json').then(r=>r.json()),get('progress.json').then(r=>r.json()).catch(()=>null)]);
 const path=find(c.levels,id);if(!path||path.length!==5)throw Error('La lección no pertenece al temario vigente.');
 const n=path[4];$('back').href='index.html#'+id;
 if(!p?.lessons||typeof p.lessons!=='object'||Array.isArray(p.lessons))throw Error('No se pudo cargar el registro de progreso. Inténtalo de nuevo.');
 const record=p.lessons[id];if(record?.content!==true)throw Error('Esta lección aún no tiene una ficha de referencia publicada.');
 const md=await get('lessons/'+encodeURIComponent(id)+'.md').then(r=>r.text()).catch(()=>{throw Error('La ficha no está disponible. Vuelve al temario o inténtalo de nuevo.')});
 if(!md.trim())throw Error('La ficha está vacía.');
 if(!/^##\s+\S/m.test(md))throw Error('La ficha no contiene secciones de referencia.');
 document.title=n.title+' · Java Mastery';$('identity').textContent='LECCIÓN · '+id;$('title').textContent=n.title;$('trail').textContent=path.slice(0,4).map(x=>x.title).join(' › ');inline($('description'),n.description||'');
 const labels={learning:'En aprendizaje',understood:'Completada',mastered:'Dominada'};$('state').textContent=labels[record.status]||'Sin datos';$('state').classList.add(record.status==='learning'?'learning':['understood','mastered'].includes(record.status)?'done':'pending');
 $('review').href='https://chatgpt.com/?q='+encodeURIComponent('Retomemos Java Mastery en https://github.com/JesusRiddle/java-mastery. Lee README.md, AGENTS.md, curriculum.json, exam-objectives.json, progress.json y lessons/'+id+'.md en main. Quiero repasar '+id+' — '+n.title+'. Sigue AGENTS.md, espera mis respuestas antes de revelar soluciones y, al cerrar la sesión evaluada, guarda el progreso real y la ficha según lessons/EDITORIAL.md y lessons/_template.md en un mismo commit de main; verifica los cambios.');
 $('questions').href='https://chatgpt.com/?q='+encodeURIComponent('Retomemos Java Mastery en https://github.com/JesusRiddle/java-mastery. Lee README.md, AGENTS.md, curriculum.json, exam-objectives.json, progress.json y lessons/'+id+'.md en main. Quiero resolver dudas específicas de la lección '+id+' — '+n.title+'. Espera mis preguntas, responde en español con Java SE 21 sin preview y contrasta el alcance con el temario para evitar redundancias. No registres un repaso ni modifiques archivos sin una evaluación o solicitud explícita.');
 renderMarkdown(md,$('article'),$('toc'));$('notice').hidden=true;$('content').hidden=false;
 const anchor=location.hash.slice(1);if(/^section-\d+$/.test(anchor))requestAnimationFrame(()=>$(anchor)?.scrollIntoView());
}
init().catch(e=>{$('notice').textContent=e.message||'No se pudo cargar la ficha.'});
