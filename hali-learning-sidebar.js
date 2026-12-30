/* HALI library navigation: the same single sidebar serves students and staff.
   No assignment, curriculum, or authentication rule is changed. */
(function(){
'use strict';
const nav=document.querySelector('.hali-combined-nav'),mainFolder=document.querySelector('#haliLibraryFolder');
if(!nav||!mainFolder)return;
const css=document.createElement('style');
css.textContent='.staff-nav .hali-library-folder{border:1px solid #d8e1ed;border-radius:12px;background:#fff;overflow:hidden;min-width:0}.staff-nav .hali-library-folder>summary,.staff-nav .hali-library-group>summary{cursor:pointer;list-style:none;display:flex;align-items:center;gap:9px;line-height:1.35;color:#14284b;font-weight:800}.staff-nav .hali-library-folder>summary{min-height:52px;padding:12px;font-size:15px}.staff-nav .hali-library-group>summary{min-height:42px;padding:10px 9px;font-size:14px;border-radius:8px;background:#f2f5f9}.staff-nav .hali-library-folder>summary::-webkit-details-marker,.staff-nav .hali-library-group>summary::-webkit-details-marker{display:none}.staff-nav .hali-library-folder>summary:before,.staff-nav .hali-library-group>summary:before{content:"";width:18px;height:13px;background:#edb437;border-radius:3px;box-shadow:0 -3px 0 -1px #edb437;flex:none}.staff-nav .hali-library-folder>summary:after,.staff-nav .hali-library-group>summary:after{content:"+";margin-left:auto;color:#64758a;flex:none}.staff-nav .hali-library-folder[open]>summary:after,.staff-nav .hali-library-group[open]>summary:after{content:"−"}.staff-nav .hali-library-folder[open]>summary{background:#fff4cd}.staff-nav .hali-library-items,.staff-nav .hali-library-children{display:grid;gap:5px;padding:7px}.staff-nav .hali-library-children{padding:5px 0 5px 8px;margin-left:6px;border-left:2px solid #e1e8f1}.staff-nav .hali-library-folder:not([open])>.hali-library-items,.staff-nav .hali-library-group:not([open])>.hali-library-children{display:none!important}.staff-nav .hali-library-group[open]>summary{background:#e5ecf6}.staff-nav .hali-library-group[data-active="true"]>summary{color:#17365d;box-shadow:inset 3px 0 #edb437}.staff-nav .hali-library-items button{width:100%;min-width:0;text-align:left;white-space:normal;line-height:1.35;padding:10px 11px;border:0;background:#f5f7fa;border-radius:8px;color:#203957;font-weight:650;font-size:14px;overflow-wrap:anywhere}.staff-nav .hali-library-children button{font-size:13px;min-height:40px}.staff-nav .hali-library-items button.active{color:#fff;background:#19365c;box-shadow:inset 4px 0 #edb437}.staff-nav .hali-library-items button:hover:not(.active){background:#fff3d4}.staff-nav .hali-library-folder summary:focus-visible,.staff-nav .hali-library-items button:focus-visible{outline:3px solid #de9f28;outline-offset:-3px}.hali-hub-crumb{display:flex;align-items:center;gap:8px;flex-wrap:wrap;font-size:14px;color:#6b7a8d;margin:8px 0}.hali-hub-crumb button{background:none;border:0;padding:4px 0;color:#214c87;font:inherit;text-decoration:underline;cursor:pointer}.hali-combined-nav .hali-task-folder[hidden]{display:none!important}@media(min-width:1000px){.horizontal-shell .workspace:has(> .hali-combined-nav:not([hidden])){grid-template-columns:clamp(230px,20vw,278px) minmax(0,1fr)}}';
document.head.append(css);
const prevTabs=gradeTabs;
gradeTabs=function(){
 const t=document.createElement('template');t.innerHTML=prevTabs();
 t.content.querySelectorAll('.class-tabs').forEach(n=>n.remove());
 const labels={cambridgeHub:'Cambridge English',gsHub:'Global Success',cambridge:'Pre-starter, YLE & Grammar',schools:'English for Schools',cambridgePractice:'Luyện đề Cambridge',gs3:'Lớp 3 – Global Success',gs4:'Lớp 4 – Global Success'};
 const hub=['cambridge','schools','cambridgePractice'].includes(selectedCourse)?'cambridgeHub':['gs3','gs4'].includes(selectedCourse)?'gsHub':'';
 if(selectedCourse==='cambridgeHub'||selectedCourse==='gsHub'||hub){
  const parts=['<button type="button" data-cam-nav="home">Tất cả</button>'];
  if(hub)parts.push('<button type="button" data-hali-library-hub="'+hub+'">'+esc(labels[hub])+'</button>');
  parts.push('<strong aria-current="page">'+esc(labels[selectedCourse])+'</strong>');
  return '<nav class="hali-hub-crumb" aria-label="Đường dẫn học liệu">'+parts.join('<span aria-hidden="true">/</span>')+'</nav>'+t.innerHTML;
 }
 return t.innerHTML;
};
const prevGroups=courseGroups;
function rootCards(){
 const saved=selectedCourse;let html;
 try{selectedCourse='all';html=prevGroups();}finally{selectedCourse=saved;}
 const t=document.createElement('template');t.innerHTML=html;
 return {cam:t.content.querySelector('button[data-cam-nav="parent"]'),schools:t.content.querySelector('button[data-cam-nav="schools"]'),practice:t.content.querySelector('button[data-cp-nav="root"]'),gs3:t.content.querySelector('button[data-cam-nav="gs3Root"]'),gs4:t.content.querySelector('button[data-cam-nav="gs4Root"]'),kindy:t.content.querySelector('button[data-kindy-nav="kindy"]'),extra:t.content.querySelector('button[data-cam-nav="extraRoot"]')};
}
function hubCard(key,html){
 const t=document.createElement('template');t.innerHTML=html;const b=t.content.querySelector('button');if(!b)return '';
 b.removeAttribute('data-cam-nav');b.setAttribute('data-hali-library-hub',key);
 return b.outerHTML;
}
function outer(b){return b?b.outerHTML:'';}
function grouped(cards){const html=cards.filter(Boolean).join('');return html?'<div class="cam-root-grid">'+html+'</div>':camEmpty();}
courseGroups=function(){
 const selected=selectedCourse;
 if(!['all','cambridgeHub','gsHub'].includes(selected))return prevGroups();
 const c=rootCards();
 if(selected==='cambridgeHub'){
  if(c.cam){const title=c.cam.querySelector('.cam-root-copy strong');if(title)title.textContent='Pre-starter, YLE & Grammar';}
  return grouped([outer(c.cam),outer(c.schools),outer(c.practice)]);
 }
 if(selected==='gsHub')return grouped([outer(c.gs3),outer(c.gs4)]);
 const cam=c.cam||c.schools||c.practice?hubCard('cambridgeHub',camRootCard().replace('Pre-starter · YLE · Grammar','YLE · English for Schools · Luyện đề')):'';
 const gs=c.gs3||c.gs4?hubCard('gsHub',camFolderCard('gs3Root','Global Success','Lớp 3 · Lớp 4','GS','#e3f0f8','#24578c')):'';
 return grouped([cam,gs,outer(c.kindy),outer(c.extra)]);
};
function currentKey(){
 const s=selectedCourse;
 if(s==='cambridgeHub'||s==='gsHub')return s;
 if(s==='cambridge'||camCourseIds.includes(s))return 'cambridge';
 if(s==='schools'||schoolCourseIds.includes(s))return 'schools';
 if(s==='cambridgePractice')return s;
 if(['gs3','gs4'].includes(s))return s;
 if(s==='kindy'||/^kindy[12]$/.test(s))return 'kindy';
 if(s==='extra'||isSupplemental(s))return 'extra';
 return 'all';
}
function groupKey(key){return ['cambridgeHub','cambridge','schools','cambridgePractice'].includes(key)?'cambridge':['gsHub','gs3','gs4'].includes(key)?'global':'';}
let lastState='';
function sync(){
 const show=!!(isStaff()||['library','category','classInbox'].includes(current));if(nav.hidden===show)nav.hidden=!show;
 const inStudy=['library','category','flashcards','classInbox'].includes(current),key=currentKey(),grp=groupKey(key);
 const state=[current,key,!!isStaff()].join('|');
 const changed=state!==lastState;lastState=state;
 if(changed&&inStudy&&show){mainFolder.open=true;nav.querySelectorAll('.hali-task-folder').forEach(d=>d.open=false);mainFolder.querySelectorAll('.hali-library-group').forEach(d=>d.open=d.dataset.haliLibGroup===grp);}
 else if(changed&&staffPages.includes(current))mainFolder.open=false;
 mainFolder.querySelectorAll('[data-hali-lib-key]').forEach(b=>{const active=inStudy&&current!=='classInbox'&&b.dataset.haliLibKey===key;b.classList.toggle('active',active);if(active)b.setAttribute('aria-current','page');else b.removeAttribute('aria-current');});
 mainFolder.querySelectorAll('[data-hali-lib-group]').forEach(d=>{d.dataset.active=String(inStudy&&d.dataset.haliLibGroup===grp);});
}
mainFolder.querySelector('summary').addEventListener('click',()=>{if(!mainFolder.open)nav.querySelectorAll('.hali-task-folder').forEach(d=>d.open=false);});
nav.querySelectorAll('.hali-task-folder>summary').forEach(el=>el.addEventListener('click',()=>{if(!el.parentElement.open)mainFolder.open=false;}));
mainFolder.querySelectorAll('.hali-library-group>summary').forEach(el=>el.addEventListener('click',()=>{if(!el.parentElement.open)mainFolder.querySelectorAll('.hali-library-group').forEach(d=>{if(d!==el.parentElement)d.open=false;});}));
document.addEventListener('click',e=>{
 const b=e.target.closest('button[data-hali-library-hub]');if(!b)return;
 const target=b.dataset.haliLibraryHub;if(!['cambridgeHub','gsHub'].includes(target))return;
 e.preventDefault();e.stopImmediatePropagation();selectedCourse=target;camFolder='';query='';route('library');
},true);
const prevLib=library;library=function(){
 prevLib();
 const title={cambridgeHub:'Cambridge English',gsHub:'Global Success'}[selectedCourse];
 if(title){const h=app.querySelector('.library-searchbar h2'),p=app.querySelector('.library-searchbar p');if(h)h.textContent=title;if(p)p.textContent=selectedCourse==='cambridgeHub'?'Chọn chương trình hoặc bộ đề luyện thi.':'Chọn lớp học.';}
 sync();
};
const prevNav=updateNav;updateNav=function(){prevNav();sync();};
const priorRoute=route;route=function(page){const r=priorRoute(page);sync();if(window.matchMedia('(max-width:999px)').matches){nav.classList.remove('staff-menu-open');nav.querySelector('.staff-menu-toggle')?.setAttribute('aria-expanded','false');}return r;};
sync();
// Re-render the initial public library so the previous horizontal tabs are not left behind.
if(current==='library'&&app.querySelector('.library-controls'))library();
})();