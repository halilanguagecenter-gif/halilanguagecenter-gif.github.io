/* HALI: private staff navigation for approved electronic lesson resources.
   Only catalog metadata is kept in this public static site. Linked documents must
   enforce their own restricted permission; do not publish PPT files on GitHub. */
(function(){
'use strict';
const PAGE='teachingLibrary';
staffPages.push(PAGE);
pages[PAGE]='Bài giảng điện tử';
const css=document.createElement('style');
css.textContent='.hali-lesson-library{max-width:1050px;margin:0 auto}.hali-lesson-tree{display:grid;gap:12px;margin:16px 0}.hali-lesson-folder{display:flex;align-items:center;text-align:left;width:100%;gap:16px;padding:17px 20px;background:#fff;border:1px solid #dce4ee;border-radius:13px;min-height:82px;color:#183453;box-shadow:0 2px 12px #19365c0a}.hali-lesson-folder:hover{border-color:#e7b13d;background:#fffdf6}.hali-lesson-folder:focus-visible{outline:3px solid #dfab36;outline-offset:2px}.hali-lesson-folder>.hali-lesson-icon{width:43px;height:31px;background:#edb83d;border-radius:6px;box-shadow:0 -5px 0 -2px #e6a72d;flex:none;position:relative}.hali-lesson-folder>.hali-lesson-icon:after{content:"";position:absolute;inset:8px 0 0;background:#f8cd5e;border-radius:5px}.hali-lesson-folder>.hali-lesson-label{display:flex;flex:1;flex-direction:column;min-width:0;gap:6px}.hali-lesson-label strong{font-size:18px;line-height:1.3;overflow-wrap:anywhere}.hali-lesson-label small{font-size:13px;line-height:1.35;color:#67768a}.hali-lesson-folder>.hali-lesson-arrow{font-size:23px;color:#687d94;flex:none}.hali-lesson-crumb{display:flex;align-items:center;gap:8px;flex-wrap:wrap;margin:12px 0 20px;font-size:14px}.hali-lesson-crumb button{background:none;color:#214c87;border:0;padding:5px 2px;text-decoration:underline;text-underline-offset:3px}.hali-lesson-crumb span{color:#74839a}.hali-lesson-row{display:flex;gap:12px;align-items:center;justify-content:space-between;padding:15px 0;border-bottom:1px solid #e4e9ef}.hali-lesson-row:last-child{border-bottom:0}.hali-lesson-row strong{display:block;color:#19365c;overflow-wrap:anywhere}.hali-lesson-row>div{min-width:0}.hali-lesson-row .btn{flex:none}.hali-lesson-empty{padding:26px 20px;text-align:center;line-height:1.6}.hali-lesson-empty h2{font-size:18px;margin:0 0 5px}.hali-lesson-empty p{margin:0}.hali-lesson-search{margin-top:18px;max-width:400px}.hali-lesson-library h2{color:#17375f}@media(max-width:600px){.hali-lesson-folder{padding:14px;gap:12px}.hali-lesson-folder>.hali-lesson-icon{width:32px;height:24px}.hali-lesson-label strong{font-size:16px}.hali-lesson-row{align-items:flex-start;flex-wrap:wrap}.hali-lesson-row .btn{min-height:42px}}';
document.head.append(css);
let chosen=[],data=null,loadError=false,requestId=0,loading=null;
const staff=()=>isStaff()&&!!cloud.user?.uid&&auth?.currentUser?.uid===cloud.user.uid;
function allowed(node,admin=isAdmin(),classes=cloud.classes){
 if(node.children)return node.children.some(c=>allowed(c,admin,classes));
 return admin||classes.some(c=>c.active===true&&!c.archived&&c.program===node.program);
}
function allowedChildren(nodes){return nodes.filter(n=>allowed(n));}
function validLink(url){
 try{const u=new URL(url);return u.protocol==='https:'&&['drive.google.com','docs.google.com'].includes(u.hostname)&&!u.username&&!u.password?u.href:null;}catch(_){return null;}
}
function lessonRows(n){return (Array.isArray(n.lessons)?n.lessons:[]).filter(l=>l&&typeof l.title==='string'&&typeof l.group==='string'&&validLink(l.url)).sort((a,b)=>(Number(a.order)||0)-(Number(b.order)||0)||a.title.localeCompare(b.title,'vi',{numeric:true}));}
function count(n){return n.children?allowedChildren(n.children).reduce((num,c)=>num+count(c),0):lessonRows(n).length;}
function groupLabel(n){return n.groupBy==='day'?'buổi học (Day)':'Unit';}
function folder(id,title,desc){
 return '<button type="button" class="hali-lesson-folder" data-hali-lecture-folder="'+esc(id)+'"><span class="hali-lesson-icon" aria-hidden="true"></span><span class="hali-lesson-label"><strong>'+esc(title)+'</strong><small>'+esc(desc)+'</small></span><span class="hali-lesson-arrow" aria-hidden="true">›</span></button>';
}
function header(title,sub,crumb){
 return '<div class="page-heading"><h1>'+esc(title)+'</h1><p>'+esc(sub)+'</p></div>'+(crumb||'');
}
function crumbHTML(nodes,group){
 if(!nodes.length)return '';
 return '<nav class="hali-lesson-crumb" aria-label="Đường dẫn kho bài giảng"><button type="button" data-hali-lecture-back="0">Bài giảng điện tử</button>'+nodes.map((n,i)=>'<span aria-hidden="true">/</span>'+(i===nodes.length-1&&!group?'<strong aria-current="page">'+esc(n.title)+'</strong>':'<button type="button" data-hali-lecture-back="'+(i+1)+'">'+esc(n.title)+'</button>')).join('')+(group?'<span aria-hidden="true">/</span><strong aria-current="page">'+esc(group)+'</strong>':'')+'</nav>';
}
function walk(){
 let nodes=allowedChildren(data?.programs||[]),chain=[];
 for(const id of chosen){const n=nodes.find(x=>x.id===id);if(!n)break;chain.push(n);nodes=n.children?allowedChildren(n.children):[];}
 return {nodes,chain,leaf:chain.at(-1)};
}
function empty(n){return '<section class="panel hali-lesson-empty"><h2>Chưa có bài giảng được phát hành</h2><p class="muted">Thư mục đã sẵn sàng. Bài giảng '+esc(n?'sẽ được thêm theo '+groupLabel(n):'sẽ xuất hiện ở đây')+' sau khi hoàn tất và nghiệm thu.</p></section>';}
function draw(group=''){
 if(current!==PAGE)return;if(!staff()){app.innerHTML='<p class="notice">Đăng nhập giáo viên để mở kho bài giảng.</p>';return;}
 if(!data){app.innerHTML=header('Bài giảng điện tử','Kho bài giảng dành cho giáo viên HALI.')+'<div class="panel">'+(loadError?'<p class="notice">Chưa tải được danh mục. Hãy thử lại.</p><button class="btn light" id="haliLectureRetry">Làm mới</button>':'<p role="status">Đang tải danh mục…</p>')+'</div>';app.querySelector('#haliLectureRetry')?.addEventListener('click',()=>{loading=null;open();});return;}
 const {nodes,chain,leaf}=walk();chosen=chain.map(x=>x.id);
 const title=group||leaf?.title||'Bài giảng điện tử';
 const subtitle=!leaf?'Chọn chương trình để mở kho bài giảng.':leaf.children?'Chọn giáo trình.':'Bài giảng dành cho giáo viên · '+groupLabel(leaf);
 let html='<div class="hali-lesson-library">'+header(title,subtitle,crumbHTML(chain,group));
 if(!leaf||leaf.children){
  html+=nodes.length?'<div class="hali-lesson-tree">'+nodes.map(n=>folder(n.id,n.title,n.children?allowedChildren(n.children).length+' giáo trình':count(n)?count(n)+' bài giảng':'Chưa có bài giảng')).join('')+'</div>':(isAdmin()?empty(null):'<p class="notice">Chưa có chương trình Cambridge hoặc Kindy được phân công. Liên hệ quản trị viên nếu cần quyền truy cập.</p>');
 }else{
  const rows=lessonRows(leaf);
  if(!rows.length)html+=empty(leaf);
  else if(!group){
   const gs=[...new Set(rows.map(r=>r.group))].sort((a,b)=>a.localeCompare(b,'vi',{numeric:true}));
   html+='<label class="field hali-lesson-search">Tìm '+esc(groupLabel(leaf))+'<input type="search" id="haliLectureSearch" placeholder="Nhập tên hoặc số buổi…"></label><div class="hali-lesson-tree" id="haliLectureGroups">'+gs.map((g,i)=>folder(String(i),g,rows.filter(l=>l.group===g).length+' bài giảng')).join('')+'</div>';
  }else{
   const selected=rows.filter(r=>r.group===group);
   html+='<section class="panel">'+(selected.length?selected.map(r=>'<div class="hali-lesson-row"><div><strong>'+esc(r.title)+'</strong><small class="muted">'+esc(r.type||'Bài giảng')+'</small></div><a class="btn yellow" href="'+esc(validLink(r.url))+'" target="_blank" rel="noopener noreferrer">Mở bài giảng</a></div>').join(''):empty(leaf))+'</section>';
  }
 }
 app.innerHTML=html+'</div>';
 app.querySelectorAll('[data-hali-lecture-back]').forEach(b=>b.onclick=()=>{if(!staff())return;chosen=chosen.slice(0,Number(b.dataset.haliLectureBack));draw();window.scrollTo(0,0);});
 if(!leaf||leaf.children){
  app.querySelectorAll('[data-hali-lecture-folder]').forEach(b=>b.onclick=()=>{if(!staff())return;const n=nodes.find(x=>x.id===b.dataset.haliLectureFolder);if(!n||!allowed(n))return;chosen.push(n.id);draw();window.scrollTo(0,0);});
 }else if(!group){
  const gs=[...new Set(lessonRows(leaf).map(r=>r.group))].sort((a,b)=>a.localeCompare(b,'vi',{numeric:true}));
  app.querySelectorAll('[data-hali-lecture-folder]').forEach(b=>b.onclick=()=>{if(staff()&&allowed(leaf)){const g=gs[Number(b.dataset.haliLectureFolder)];if(g){draw(g);window.scrollTo(0,0);}}});
  const search=app.querySelector('#haliLectureSearch');if(search)search.oninput=()=>{const q=search.value.trim().toLocaleLowerCase('vi');app.querySelectorAll('[data-hali-lecture-folder]').forEach(b=>b.style.display=gs[Number(b.dataset.haliLectureFolder)].toLocaleLowerCase('vi').includes(q)?'':'none');};
 }
}
async function open(){
 if(!staff())return route('login');
 const id=++requestId,uid=cloud.user.uid;loadError=false;draw();
 if(data)return;
 try{
  if(!loading)loading=fetch('hali-teaching-catalog.json',{cache:'no-store'}).then(r=>{if(!r.ok)throw Error('catalog');return r.json();}).then(d=>{if(d.schema!==1||!Array.isArray(d.programs))throw Error('catalog schema');return d;});
  const result=await loading;
  if(id!==requestId||current!==PAGE||!staff()||cloud.user.uid!==uid)return;
  data=result;draw();
 }catch(e){if(id===requestId&&current===PAGE&&staff()&&cloud.user.uid===uid){loading=null;loadError=true;draw();}}
}
const priorRender=render;render=function(){if(current===PAGE)return open();return priorRender();};
const priorRoute=route;route=function(page){if(page===PAGE)chosen=[];else requestId++;return priorRoute(page);};
})();