/* Global Success 3 · private source bank, class-scoped assignment media.
   Public code contains no questions, keys, audio or artwork. */
(function(){
'use strict';
const CFG=window.GlobalSuccess3Config||{},FMT='global-success-grade3-private-v1',TITLE='Global Success 3',ID='gs3-hk1-',LIMIT=240000;
const hali=typeof window.haliCanOpenCode==='function',cat=hali?'starters':'grade3',NUMBERS=Object.keys(CFG).map(Number).sort((a,b)=>a-b);
const valid=n=>Object.hasOwn(CFG,n),key=w=>/^gs3-hk[12]-/.test(String(w?.id||'')),task=w=>!!w?.stations?.[0]?.gsTask;
const permitted=()=>hali?!!window.haliCanOpenCode(cat,'vocab'):canProgram(cat);
const assert=(ok,msg='Gói Global Success 3 không hợp lệ hoặc thiếu dữ liệu.')=>{if(!ok)throw Error(msg)};
const digest=async bytes=>Array.from(new Uint8Array(await crypto.subtle.digest('SHA-256',bytes)),x=>x.toString(16).padStart(2,'0')).join('');
const coll=n=>api.collection(db,'globalSuccess3','unit'+n,'tasks'),ref=(n,id)=>api.doc(coll(n),id);
const records=(id,s)=>{let out=[];for(let i=0;i<s.length;){let end=Math.min(i+LIMIT,s.length);if(end<s.length&&/[\uD800-\uDBFF]/.test(s[end-1]))end--;out.push({id:id+'-'+out.length,index:out.length,payload:s.slice(i,end)});i=end}return out};
const mediaOK=v=>typeof v==='string'&&/^data:(image\/jpeg|audio\/mpeg);base64,[A-Za-z0-9+/=]+$/.test(v);
const assets=t=>[...new Set([t.pic,t.bank,...(t.extra||[]),...(t.questions||[]).flatMap(q=>[q.pic,...(q.pics||[])]),t.audio?'track'+String(t.audio).padStart(2,'0'):null].filter(Boolean))];
const name=n=>TITLE+' Unit '+n;
const norm=v=>String(v??'').normalize('NFC').trim().toLowerCase().replace(/[.?!]+$/,'').replace(/\s+/g,' ');
let metadata={},owner='',loading={};
function reset(){metadata={};loading={};owner='';worksheets=worksheets.filter(w=>!key(w))}
async function registerStaff(){
 if(!isStaff()||!permitted())throw Error('Không có quyền kho Global Success 3.');
 if(hali&&!isAdmin()){
  const c=cloud.classes.find(c=>c.active&&!c.archived&&catForProgram(c.program)===cat&&canManage(c.id));
  if(!c)throw Error('Chưa được phân công lớp Starters.');
  const r=api.doc(db,'miniTrainerAccess',cloud.user.uid),s=await api.getDocFromServer(r);
  if(!s.exists()||s.data().cid!==c.id)await api.setDoc(r,{cid:c.id});
 }
}
function rows(n,m){
 const scored=m.tasks.filter(t=>t.questions.length);
 const mk=(id,title,ts)=>({id:(n>10?'gs3-hk2-':ID)+n+'-'+id,cat,section:'unit',gs3Semester:n>10?2:1,gs3Unit:n,unit:'Unit '+n,title:name(n)+' · '+title,stations:ts.map(t=>({name:t.name,gsTask:t,gsUnit:n,gsAssets:Object.fromEntries(assets(t).map(k=>[k,m.counts[k]])),questions:t.questions.map(q=>({q:q.q,a:q.a[0],type:'text'}))}))});
 if(!scored.length)return [];
 // Each supplied Unit is one worksheet. Split only if the complete assignment would exceed the documented batch limit.
 const weight=ts=>JSON.stringify(ts).length*2+[...new Set(ts.flatMap(assets))].reduce((n,k)=>n+(m.sizes[k]||0)+4000,0)+40000;
 const qcount=ts=>ts.reduce((v,t)=>v+t.questions.length,0);if(weight(scored)<8750000&&(n<=10||qcount(scored)<=200))return [mk('all','Bài tập và Listening',scored)];
 let groups=[],pending=[];for(const t of scored){if(pending.length&&(weight([...pending,t])>=8750000||(n>10&&qcount([...pending,t])>200))){groups.push(pending);pending=[]}pending.push(t)}if(pending.length)groups.push(pending);
 return groups.map((g,i)=>mk('part'+(i+1),'Bài tập · Phần '+(i+1),g));
}
function putRows(){worksheets=worksheets.filter(w=>!key(w));if(!isStaff()||!permitted())return;for(const n of NUMBERS)if(metadata[n])worksheets.push(...rows(n,metadata[n]))}
async function load(n){
 if(!cloud.ready||!isStaff()||!permitted()||!valid(n))return false;
 const uid=cloud.user?.uid||auth.currentUser?.uid;if(!uid)return false;
 if(owner!==uid){reset();owner=uid}
 if(loading[n])return loading[n];
 if(metadata[n])return true;
 const capture=uid;
 const job=(async()=>{await registerStaff();const s=await api.getDocFromServer(ref(n,'catalog-0'));if(!s.exists())return false;
 const m=JSON.parse(s.data().payload);assert(m.hash===CFG[n].sha&&m.test===n&&m.tasks.length===CFG[n].tasks&&m.tasks.reduce((v,t)=>v+t.questions.length,0)===CFG[n].questions);
 const stillAllowed=()=>owner===capture&&permitted()&&isStaff()&&cloud.user?.uid===capture;
 if(!stillAllowed())return false;
 // Only a signed-in member of staff who can already read this unit may use its reviewed supplement.
 const reviewed=typeof gvPrimaryRead==='function'?await gvPrimaryRead(3,n,m):m;
 if(!stillAllowed())return false;
 metadata[n]=reviewed;putRows();return true})();
 loading[n]=job;try{return await job}finally{if(loading[n]===job)delete loading[n]}
}
async function loadAll(semester=0){if(!cloud.ready||!permitted()||!isStaff())return;await registerStaff();const ns=semester?NUMBERS.filter(n=>(n>10?2:1)===semester):NUMBERS;for(let i=0;i<ns.length;i+=4)await Promise.all(ns.slice(i,i+4).map(load))}
function validate(d,n){
 assert(d?.format===FMT&&d.test===n&&d.book===TITLE&&d.label==='Unit'&&Array.isArray(d.tasks)&&Array.isArray(d.vocab)&&d.vocab.length===0&&d.media&&valid(n));
 assert(d.tasks.length===CFG[n].tasks&&d.tasks.reduce((s,t)=>s+t.questions.length,0)===CFG[n].questions&&Object.keys(d.media).length===CFG[n].media);
 let ids=new Set();for(const t of d.tasks){assert(/^[a-z0-9_-]+$/.test(t.id)&&!ids.has(t.id)&&Array.isArray(t.questions)&&typeof t.name==='string'&&typeof t.prompt==='string');ids.add(t.id);
  for(const q of t.questions){assert(typeof q.q==='string'&&Array.isArray(q.a)&&q.a.length&&q.a.every(v=>typeof v==='string'&&v.trim().length));if(q.o)assert(Array.isArray(q.o)&&q.o.every(v=>typeof v==='string')&&q.a.some(v=>q.o.some(o=>norm(v)===norm(o))));if(q.pics)assert(q.o&&q.pics.length===q.o.length)}
  assert(assets(t).every(k=>Object.hasOwn(d.media,k)));
 }
 for(const [k,v] of Object.entries(d.media))assert(/^[a-z0-9_]+$/i.test(k)&&mediaOK(v));
 assert(d.media.track01&&d.media.track02,'Thiếu bản nghe gốc.');
}
async function importData(file,report){
 assert(isAdmin(),'Chỉ quản trị được đồng bộ.');
 const bytes=await file.arrayBuffer(),hash=await digest(bytes),d=JSON.parse(new TextDecoder().decode(bytes)),n=d.test;
 assert(valid(n)&&hash===CFG[n].sha,'Gói không nằm trong danh mục đã xác minh.');validate(d,n);
 const counts={},sizes={},mediaRecords=[];
 for(const [k,v] of Object.entries(d.media)){const rs=records(k,v);counts[k]=rs.length;sizes[k]=v.length;mediaRecords.push(...rs)}
 const meta={format:FMT,book:TITLE,label:'Unit',test:n,source:d.source,hash,tasks:d.tasks,counts,sizes};
 const catalog=records('catalog',JSON.stringify(meta));assert(catalog.length===1,'Danh mục quá lớn.');
 const checkAdmin=()=>assert(isAdmin(),'Không còn quyền quản trị.');
 async function prepare(rs){
  const missing=[];for(let i=0;i<rs.length;i+=12){checkAdmin();await Promise.all(rs.slice(i,i+12).map(async exp=>{
   const s=await api.getDocFromServer(ref(n,exp.id));if(!s.exists()){missing.push(exp);return}
   const r=s.data();assert(r.index===exp.index&&r.payload===exp.payload,'Kho riêng có dữ liệu khác, không ghi đè.');
  }));report(name(n)+' · đối chiếu '+Math.min(i+12,rs.length)+'/'+rs.length);}
  return missing;
 }
 async function write(rs){for(let i=0;i<rs.length;i+=12){checkAdmin();const b=api.writeBatch(db);for(const r of rs.slice(i,i+12))b.set(ref(n,r.id),{index:r.index,payload:r.payload});await b.commit();report(name(n)+' · lưu '+Math.min(i+12,rs.length)+'/'+rs.length)}}
 const all=[...mediaRecords,...catalog],missing=await prepare(all);
 await write(missing.filter(r=>!r.id.startsWith('catalog-')));await write(missing.filter(r=>r.id.startsWith('catalog-')));
 assert(!(await prepare(all)).length,'Chưa đọc lại đủ dữ liệu.');
 metadata[n]=meta;owner=cloud.user.uid;putRows();return n;
}
async function getAsset(n,kind,k,count,cid,aid){
 assert(Number.isInteger(count)&&count>0&&count<100);
 const chunks=await Promise.all(Array.from({length:count},(_,i)=>api.getDocFromServer(kind==='assignment'?api.doc(db,'classes',cid,'assignments',aid,'globalSuccess3Media',k+'-'+i):ref(n,k+'-'+i))));
 assert(chunks.every((s,i)=>s.exists()&&s.data().index===i&&typeof s.data().payload==='string'));
 const data=chunks.map(s=>s.data().payload).join('');assert(mediaOK(data));return data;
}
async function mediaFor(w){
 const counts=Object.assign({},...w.stations.map(s=>s.gsAssets)),kind=w.assigned&&!w.preview?'assignment':'tasks',n=w.stations[0].gsUnit,media={};assert(valid(n));if(kind==='tasks')await registerStaff();
 const ids=Object.keys(counts);for(let i=0;i<ids.length;i+=4)await Promise.all(ids.slice(i,i+4).map(async k=>media[k]=await getAsset(n,kind,k,counts[k],w.cid,w.id)));return media;
}
async function verifyAll(report){
 const done=[];for(const n of NUMBERS){if(!await load(n))continue;const m=metadata[n],ids=Object.keys(m.counts);for(let i=0;i<ids.length;i+=4){await Promise.all(ids.slice(i,i+4).map(async k=>assert((await getAsset(n,'tasks',k,m.counts[k])).length===m.sizes[k])));report(name(n)+' · kiểm tra '+Math.min(i+4,ids.length)+'/'+ids.length)}done.push(n)}return done;
}
async function publish(w,cid,deadline){
 const c=getClass(cid);assert(isStaff()&&canManage(cid)&&c?.active&&!c.archived&&catForProgram(c.program)===cat,'Chỉ giao đúng lớp được phân công.');
 const media=await mediaFor(w);assert(canManage(cid)&&getClass(cid)?.active,'Quyền lớp đã thay đổi.');
 const a=api.doc(api.collection(db,'classes',cid,'assignments')),batch=api.writeBatch(db),body={...buildAssignmentRecord(w,cid),dueAt:deadline??null};
 let size=new TextEncoder().encode(JSON.stringify(body)).length;batch.set(a,body);
 for(const [k,v] of Object.entries(media))for(const r of records(k,v)){size+=r.payload.length+200;batch.set(api.doc(db,'classes',cid,'assignments',a.id,'globalSuccess3Media',r.id),{index:r.index,payload:r.payload})}
 assert(size<8800000,'Bài vượt giới hạn dữ liệu giao một lần.');await batch.commit();return a;
}
const prevBulk=bulkPublishAssignments;bulkPublishAssignments=async function(ws,cid,deadline){if(!ws.some(task))return prevBulk(ws,cid,deadline);let done=0;for(const w of ws){try{if(task(w)){await publish(w,cid,deadline);done++}else{const r=await prevBulk([w],cid,deadline);done+=r.done;if(r.error)return {done,total:ws.length,error:r.error}}}catch(e){return {done,total:ws.length,error:e}}}return {done,total:ws.length}};
const prevPublish=publishAssignment;publishAssignment=async function(w,cid,deadline){return task(w)?publish(w,cid,deadline):prevPublish(w,cid,deadline)};
const prevSource=assignmentSource,prevLabel=assignmentSourceLabel,prevLesson=asLessonName;
assignmentSource=function(w){return task(w)?'globalSuccess3':prevSource(w)};
assignmentSourceLabel=function(s){return s==='globalSuccess3'?TITLE:prevLabel(s)};
asLessonName=function(w){return task(w)?w.title:prevLesson(w)};
const prevRole=checkRole;checkRole=async function(u){reset();await prevRole(u)};
const prevRefresh=refreshStaff;refreshStaff=async function(){await prevRefresh();if(!permitted())reset()};
const prevIntro=intro;intro=function(){prevIntro();if(!task(active))return;const f=app.querySelector('#begin');if(f)for(const ul of f.querySelectorAll('ul'))ul.innerHTML='<li>Làm đủ câu trong mỗi bài rồi bấm Kiểm tra đáp án một lần. Bài đã kiểm tra sẽ khóa.</li><li>Kiểm tra đủ các bài rồi nộp kết quả cho giáo viên.</li>'};
const prevQuiz=quiz;quiz=async function(){
 const w=active;if(!task(w))return prevQuiz();
 const can=()=>active===w&&current==='quiz'&&(!w.assigned||w.preview||(hali?!!haliIntegrity?.running:!!integrity?.running))&&(!w.assigned||w.preview||!deadlineExpired(w));
 if(!w.assigned&&!isStaff())return route(hali?'classInbox':'myAssignments');if(!can())return route(hali?'haliLocked':'locked');
 const d=draft,n=w.stations[0].gsUnit;
 app.innerHTML='<section class="panel"><h2>'+esc(w.title)+'</h2><p>Đang tải hình và hai phần nghe gốc…</p><div id="gs3Quiz"></div></section>';const mount=app.querySelector('#gs3Quiz');
 try{const media=await mediaFor(w);if(!can()||!mount.isConnected)return;mount.parentElement.querySelector('p').textContent=d.name+' · '+d.className;
 window.GlobalSuccess3Preview.mount(mount,{format:FMT,book:TITLE,label:'Unit',test:n,source:TITLE,tasks:w.stations.map(s=>s.gsTask),vocab:[],media},{mode:'assignment',preview:!w.assigned||w.preview,can,submit:async(score,detail)=>{
 if(!can())throw Error('Phiên làm bài đã khóa hoặc hết hạn.');
 const r={attempt:d.attempt,name:d.name,className:d.className,title:w.title,wid:w.id,score,total:numQ(w),date:new Date().toISOString(),minutes:Math.max(1,Math.round((Date.now()-d.started)/60000)),detail};
 if(!w.assigned||w.preview){lastResult={...r,preview:true};route('success');return}await submitAssigned(r)
 }});
 }catch(e){if(mount.isConnected&&can()){mount.innerHTML='<p role="alert">'+esc(e.message||'Không tải được học liệu.')+'</p><button class="btn light" id="gsRetry">Thử tải lại</button>';mount.querySelector('#gsRetry').onclick=()=>quiz()}}
};
const prevSuccess=success;success=function(){prevSuccess();if(lastResult?.title?.startsWith(TITLE+' Unit '))for(const review of app.querySelectorAll('.answer-review,.test-question'))review.setAttribute('data-protected-material','')};
async function manual(c,n,id){if(!isStaff()||!permitted()||!metadata[n])return;const t=metadata[n].tasks.find(t=>t.id===id&&!t.questions.length);if(!t)return;
 const w={stations:[{gsUnit:n,gsAssets:Object.fromEntries(assets(t).map(k=>[k,metadata[n].counts[k]]))}]};
 app.innerHTML='<button class="back" id="gsManualBack">‹ Quay lại Unit '+n+'</button><div id="gsManual">Đang tải hình…</div>';app.querySelector('#gsManualBack').onclick=()=>gs3SemesterCatalog(c,n);const mount=app.querySelector('#gsManual');
 try{const media=await mediaFor(w);if(!mount.isConnected||!isStaff()||!permitted())return;window.GlobalSuccess3Preview.mount(mount,{...metadata[n],tasks:[t],vocab:[],media},{mode:'manual',can:()=>isStaff()&&permitted()&&mount.isConnected})}catch(e){if(mount.isConnected)mount.textContent='Không tải được học liệu: '+e.message}
}
const prevSemester=gs3SemesterCatalog;gs3SemesterCatalog=async function(c,unit=0,semester=unit>10?2:1){
 if(c.id!==cat||!isStaff()||!permitted())return prevSemester(c,unit,semester);
 app.innerHTML=asHeading(c,modeTitle(c,'unit'),c.name+' · Global Success 3','unit')+'<div class="panel" id="gs3Loading" role="status">Đang tải danh mục Học kỳ '+(semester===2?'II':'I')+'…</div>';
 const anchor=app.querySelector('#gs3Loading');try{if(unit)await load(unit);else await loadAll(semester);if(!anchor.isConnected||!isStaff()||!permitted())return;prevSemester(c,unit,semester);
 if(unit&&metadata[unit]){const ms=metadata[unit].tasks.filter(t=>!t.questions.length);if(ms.length){app.insertAdjacentHTML('beforeend','<section class="panel" data-protected-material><h3>Phần giáo viên đánh giá</h3><p>Không tính vào điểm tự chấm để tránh chấm oan.</p>'+ms.map(t=>'<button class="btn light" data-gs3-manual="'+esc(t.id)+'">'+esc(t.name)+'</button>').join(' ')+'</section>');app.querySelectorAll('[data-gs3-manual]').forEach(b=>b.onclick=()=>manual(c,unit,b.dataset.gs3Manual))}}
 }catch(e){if(anchor.isConnected){anchor.textContent='Chưa tải được kho riêng: '+e.message;const b=document.createElement('button');b.className='btn light';b.textContent='Thử lại';b.onclick=()=>gs3SemesterCatalog(c,unit,semester);anchor.append(b)}}
};
function panel(){
 if(!isAdmin()||app.querySelector('#gs3Import')||!NUMBERS.length)return;
 app.insertAdjacentHTML('beforeend','<section class="panel" id="gs3Import"><h3>Đồng bộ kho Global Success 3 · Học kỳ I và II</h3><p>Chỉ quản trị viên nhập gói đã đối chiếu. Không ghi đè học liệu, quyền hoặc điểm cũ.</p><label class="field">Gói riêng JSON<input type="file" id="gs3Files" multiple accept=".json,application/json"></label><button class="btn yellow" type="button" id="gs3Sync" disabled>Đồng bộ Global Success 3</button> <button class="btn light" type="button" id="gs3Check">Kiểm tra kho riêng Global Success 3</button><p id="gs3Status" role="status"></p></section>');
 const p=app.querySelector('#gs3Import'),f=p.querySelector('#gs3Files'),b=p.querySelector('#gs3Sync'),v=p.querySelector('#gs3Check'),s=p.querySelector('#gs3Status'),report=x=>s.textContent=x;
 f.onchange=()=>{b.disabled=!f.files?.length;report(f.files?.length+' tệp sẵn sàng.')};
 const busy=x=>{v.disabled=f.disabled=x;b.disabled=x||!f.files?.length};
 b.onclick=async()=>{if(!isAdmin())return;busy(true);const fs=[...f.files],done=[],seen=new Set(),progress=['',''],errors=[];let cursor=0,stopped=false;
  const refresh=()=>report('Đã đối chiếu '+done.length+'/'+fs.length+' gói. '+progress.filter(Boolean).join(' | '));
  const worker=async slot=>{while(!stopped){const i=cursor++;if(i>=fs.length)break;const file=fs[i];try{progress[slot]='Kiểm tra '+file.name;refresh();const d=JSON.parse(await file.text());assert(valid(d.test)&&!seen.has(d.test),'Gói không hợp lệ hoặc chọn trùng.');seen.add(d.test);
   const n=await importData(file,x=>{progress[slot]=x;refresh()});done.push(n);progress[slot]='';refresh()
  }catch(e){stopped=true;errors.push(file.name+': '+e.message);progress[slot]='';console.error(e)}}};
  try{await Promise.all([worker(0),worker(1)]);const names=done.sort((a,b)=>a-b).map(name);report(errors.length?'Đã xác minh: '+(names.join('; ')||'chưa có')+'; chưa hoàn tất: '+errors.join('; '):'ĐÃ ĐỒNG BỘ VÀ ĐỐI CHIẾU: '+names.join('; '))}finally{busy(false)}
 };
 v.onclick=async()=>{if(!isAdmin())return;busy(true);try{const done=await verifyAll(report);report('Đã kiểm tra: '+done.map(name).join('; '))}catch(e){report('Chưa xác minh: '+e.message)}finally{busy(false)}};
}
const prevAccount=account;account=function(){prevAccount();panel()};
window.GlobalSuccess3Live={load,loadAll};
})();

/* Authorized supplement reader for Global Success units */
// These fingerprints identify reviewed addenda. All lesson content remains in the staff-only catalog.
const gvPrimaryDigests={"3-3":"7616e53e2ec27c8661146e0e781a77b4539c6f72e5f4fe59e431db1352a487ea","3-5":"0ba7d47a012d2962fedd3f79247602b1cb786d264acda5f7173fe89ea0244c31","3-9":"9cd818a3f2c4027604ea97310e0efb3f8ecc434e23f08f73aa88feccf44040c1","3-10":"4e1191038ec938c74977ff13ca74a58795adad9bec16843e47f260d66576f2e2","4-13":"a42ecafbbebda6152678ca0f78fa00381313e618262dd08c26fa2c07c07ffb8c","4-12":"f4e168fb3439e420a2bd5f8a8da4b8803a3a47f59aa656666cc0707168c3b6f9"};
const gvPrimarySource={"3-3":{"sha":"a8c862625b21bb7aa44b2777fe7387953277035f05319c88bebc9151c433e63a","tasks":11,"questions":69,"media":28},"3-5":{"sha":"936cba1503a41a3295e2713bbea4a6c7cec693556bca2262bf147550296fcd53","tasks":15,"questions":97,"media":50},"3-9":{"sha":"4fd04b040b4d77c3efddb8985efa5a690a197ebe5428552d22c338fd90b8554a","tasks":20,"questions":119,"media":82},"3-10":{"sha":"dbede74a890ad233c8b6453dcf70ac1325051fa1fa7f4cb520f9dd6f3766f3a8","tasks":13,"questions":96,"media":41},"4-12":{"sha":"90c2ac790884f5ee54967f9e553b576ec474bf8ef9d1583c5014edac798cf04d","tasks":18,"questions":173,"media":45},"4-13":{"sha":"d2df34cb2a313c71136ab40f2a070b792e24cbcebcd2ee71d7906f653a24188d","tasks":18,"questions":202,"media":41}};
function gvPrimaryPermitted(g){
 return typeof isStaff==='function'&&isStaff()&&typeof window.haliCanOpenCode==='function'&&(g===3?window.haliCanOpenCode('starters','vocab'):g===4&&window.haliCanOpenCode('grade4','gs4'));
}
function gvPrimaryRef(g,u,suffix){
 if(!Object.hasOwn(gvPrimarySource,g+'-'+u)||!['catalog-0','supplement-0'].includes(suffix))throw Error('Sai mã học liệu.');
 if(g===3)return api.doc(db,'globalSuccess3','unit'+u,'tasks',suffix);
 if(g===4)return api.doc(db,'curriculum','grade4','tasks','gs4-u'+String(u).padStart(2,'0')+'-'+suffix);
 throw Error('Sai cấp lớp.');
}
function gvPrimaryMerge(m,d,g,u){
 if(!m||m.test!==u||d.g!==g||d.u!==u||!Object.hasOwn(gvPrimaryDigests,g+'-'+u)||gvHash(d)!==gvPrimaryDigests[g+'-'+u])throw Error('Gói bài tiểu học chưa khớp.');
 const src=gvPrimarySource[g+'-'+u];
 if(!src||m.format!=='global-success-grade'+g+'-private-v1'||m.book!=='Global Success '+g||m.hash!==src.sha||!Array.isArray(m.tasks)||m.tasks.length!==src.tasks||m.tasks.some(t=>!Array.isArray(t.questions))||m.tasks.reduce((n,t)=>n+t.questions.length,0)!==src.questions||new Set(m.tasks.map(t=>t.id)).size!==src.tasks)throw Error('Danh mục hoặc phiên bản học liệu đã thay đổi.');
 const next={...m,tasks:[...m.tasks]};
 for(const p of d.fixes){
  const i=next.tasks.findIndex(t=>t.id===p.id),t=next.tasks[i];
  if(!t||t.questions?.length!==0||gvHash([t.id,t.name,t.prompt])!==p.source)throw Error('Khác đề gốc lớp '+g+', Unit '+u+', '+p.id);
  if(g===4&&u===12&&(!m.counts?.track01||!t.extra?.includes('l1_row1')||!m.counts.l1_row1||t.audio!==1||!p.questions.every(q=>t.extra?.includes(q.pic)&&m.counts[q.pic])))throw Error('Thiếu hình hoặc âm thanh gốc Unit 12');
  if(g===4&&u===13&&!['e5_p1','e5_p2'].every(k=>t.extra?.includes(k)&&m.counts?.[k]))throw Error('Thiếu hình gốc Unit '+u);
  next.tasks[i]={...t,...(g===4&&u===12?{extra:['l1_row1']}:{}),name:p.name,prompt:p.prompt,kind:'regular',questions:p.questions};
 }
 return next;
}
async function gvPrimaryRead(g,u,m){
 if(!Object.hasOwn(gvPrimaryDigests,g+'-'+u)||!gvPrimaryPermitted(g))return m;
 try{
  const sessionUid=cloud.user?.uid;if(!sessionUid)return m;
  const s=await api.getDocFromServer(gvPrimaryRef(g,u,'supplement-0'));
  if(s.exists()&&s.data().index===0&&gvPrimaryPermitted(g)&&cloud.user?.uid===sessionUid)return gvPrimaryMerge(m,JSON.parse(s.data().payload),g,u);
 }catch(e){console.warn('Chưa đọc được bài bổ sung lớp '+g+', Unit '+u,e.code||e.message)}
 return m;
}

/* Shared worksheet runtime. No content, question bank or keys are bundled.
   The native parser still validates the class and reads only authorized rows. */
(function(){
'use strict';
const H=window.HALIGrade69;
if(!H||typeof H.parse!=='function'||H.worksheetVersion===4)return;
const originalParse=H.parse;
const gvCandidates=q=>[...new Set([q.a,...(Array.isArray(q.accepted)?q.accepted:[]),...(Array.isArray(q.g9Answers)?q.g9Answers:[]),...(Array.isArray(q.accept)?q.accept:[])].filter(v=>v!=null&&String(v).trim()!==''))];
function gvTextKey(v,format){
 let a=norm(v).replace(/[–—−]/g,'-');
 if(format==='order'){
  const stripped=a.replace(/[\s,;./>→-]/g,'');
  return /^[a-z]+$/.test(stripped)?stripped:null;
 }
 if(format==='sentence')a=a.replace(/[,.!?;:]+(?=\s|$)/g,'').replace(/\s+/g,' ').trim();
 else if(!format)a=a.replace(/-/g,' ');
 return a;
}
function gvTextEqual(q,v){
 const a=gvTextKey(v,q.gvFormat);
 return a!==null&&a!==''&&gvCandidates(q).some(x=>gvTextKey(x,q.gvFormat)===a);
}
function gvBaseCorrections(workList,manualList,patches,grade) {
 const works=[...workList], manuals=[...manualList], applied=[], rejected=[], promoted=[], clozeReady=gvClozePlan(workList,manualList,patches,grade);
 const idOf=x=>String(x?.id||'').replace(/^nm-/,'');
 const origin=new Map([...workList,...manualList].map(w=>[idOf(w),w]));
 const group=new Map();
 for(const p of patches||[]){if(!p||p.g!==grade||typeof p.id!=='string'||(!['station','question'].includes(p.kind)&&(!Array.isArray(p.answers)||!p.answers.length||p.answers.length>4)))continue;if(!group.has(p.id))group.set(p.id,[]);group.get(p.id).push(p);}
 const hasKey=q=>[q.a,...(Array.isArray(q.accepted)?q.accepted:[]),...(Array.isArray(q.g9Answers)?q.g9Answers:[])].some(v=>typeof v==='string'&&v.trim()||typeof v==='number');
 const eq=(a,b)=>JSON.stringify(a)===JSON.stringify(b);
 const cleanTrailing=x=>String(x).replace(/\n\s*\d+\.\s*$/,'');
 const keyOf=p=>p.id+'|'+p.station+'|'+(p.kind==='station'?'station':p.question);
 for(const [id,ps] of group){
  const wi=works.findIndex(x=>idOf(x)===id),mi=manuals.findIndex(x=>idOf(x)===id);
  if(wi<0&&mi<0){rejected.push(...ps.map(p=>keyOf(p)+' · không tìm thấy bài'));continue;}
  const isManual=wi<0,w=JSON.parse(JSON.stringify(isManual?manuals[mi]:works[wi]));
  const done=[];
  for(const p of [...ps].sort((a,b)=>b.station-a.station||((a.mediaCopy||a.mediaHold)?1:(b.mediaCopy||b.mediaHold)?-1:(b.question||0)-(a.question||0)))){
   const st=w.stations?.[p.station],qs=st?.questions,q=qs?.[p.question];
   if(p.kind==='station'){
    if(p.mediaCopy||p.mediaHold){const base=origin.get(id)?.stations?.[p.station],fixed=gvMediaRepair(base,p,origin);if(!fixed){rejected.push(keyOf(p)+' · audio/nội dung gốc không khớp');continue;}if(p.mediaHold){w.stations.splice(p.station,1);/* Keep raw source in private curriculum; omit unavailable listening from new assignments. */}else if(isManual){w.stations.splice(p.station,1);works.push({...w,id:w.id+'-audio-'+p.station,cat:'grade'+grade,section:'unit',g8Skill:'Listening',manualAll:false,title:'Listening · Unit 6 · Exercise 5',stations:[fixed]});promoted.push(id+'-audio-'+p.station);}else w.stations[p.station]=fixed;done.push(p);continue;}
    if(p.clozeGroups||p.clozeDrop){if(!clozeReady.has(p)){rejected.push(keyOf(p)+' · nhóm Reading gốc không khớp');continue;}if(p.clozeDrop)w.stations.splice(p.station,1);else w.stations.splice(p.station,1,...gvExpandCloze(st,p));done.push(p);continue;}
    if(p.bankGroups){const expanded=gvExpandBank(st,p,hasKey);if(!expanded){rejected.push(keyOf(p)+' · đoạn văn hoặc ngân hàng đáp án gốc không khớp');continue;}w.stations.splice(p.station,1,...expanded);done.push(p);continue;}
    const repl=p.newQuestions,indices=Array.isArray(repl)?repl.map(x=>x.oldIndex):[];
    if(p.reviewed===true){
     // An explicit full-station repair from the administrator's private source key.
     // Bind to exact original text and questions. Keep audio, media and assignment identity.
     const valid=st&&Array.isArray(qs)&&Number.isInteger(p.station)&&p.station>=0&&qs.length===p.expectedCount&&gvHash([st.context,qs])===p.expectedSha256&&typeof p.newContext==='string'&&p.newContext.trim()&&p.newContext.length<=60000&&Array.isArray(repl)&&repl.length>0&&repl.length<=600&&repl.every(x=>Number.isInteger(x.oldIndex)&&x.oldIndex>=0&&x.oldIndex<qs.length&&gvValidReplacement(x))&&qs.every((old,i)=>indices.includes(i))&&[...new Set(indices)].every(i=>indices.filter(j=>j===i).length===1||(!hasKey(qs[i])&&qs[i].manual===true&&!qs[i].images&&!qs[i].image&&!qs[i].audio&&!qs[i].pic));
     if(!valid){rejected.push(keyOf(p)+' · bản gốc hoặc nhóm câu không khớp');continue;}
     w.stations[p.station]={...st,context:p.newContext,questions:repl.map(x=>gvReplaceQuestion(qs[x.oldIndex],x))};
     if(p.dropImagesSha){if(!Array.isArray(st.images)||gvHash(st.images)!==p.dropImagesSha){w.stations[p.station]=st;rejected.push(keyOf(p)+' · hình gốc không khớp');continue;}w.stations[p.station].images=[];}
     done.push(p);continue;
    }
    const simple=x=>String(x||'').replace(/[|]/g,'').replace(/\s+/g,' ').trim();
    const valid=st&&Number.isInteger(p.station)&&p.station>=0&&typeof st.context==='string'&&Array.isArray(qs)&&qs.length===p.expectedCount&&gvHash([st.context,qs])===p.expectedSha256&&typeof p.newContext==='string'&&p.newContext.trim()&&Array.isArray(repl)&&repl.length>0&&indices.length===new Set(indices).size&&repl.every(x=>Number.isInteger(x.oldIndex)&&x.oldIndex>=0&&x.oldIndex<qs.length&&gvValidReplacement(x)&&!hasKey(qs[x.oldIndex]))&&qs.every((old,i)=>indices.includes(i)||(!hasKey(old)&&simple(p.newContext).includes(simple(old.q))));
    if(!valid){rejected.push(keyOf(p)+' · bố cục hoặc nội dung gốc đã đổi');continue;}
    w.stations[p.station]={...st,context:p.newContext,questions:repl.map(x=>gvReplaceQuestion(qs[x.oldIndex],x))};done.push(p);continue;
   }
   if(p.kind==='question'){
    const reviewedAlternatives=!!(q&&p.reviewed===true&&p.repairAccepted===true&&q.type==='text'&&!q.manual&&typeof q.a==='string'&&q.a.includes('/')&&Array.isArray(q.accepted)&&q.accepted.length>=2&&p.new?.q===q.q&&p.new.type==='text'&&p.new.manual===false&&Array.isArray(p.new.accepted)&&p.new.accepted.length>=2&&p.new.accepted.includes(p.new.a));
    if(!q||!Number.isInteger(p.station)||!Number.isInteger(p.question)||p.station<0||p.question<0||gvStable(q)!==gvStable(p.expected)||(hasKey(q)&&!reviewedAlternatives)||!gvValidReplacement(p.new)){rejected.push(keyOf(p)+' · câu hoặc dạng nhập gốc không khớp');continue;}
    qs[p.question]=gvReplaceQuestion(q,p.new);done.push(p);continue;
   }
   const valid=Number.isInteger(p.station)&&Number.isInteger(p.question)&&p.station>=0&&p.question>=0&&q&&q.q===p.stem&&eq(q.o,p.oldChoices)&&!hasKey(q)&&!q.opwPair&&!q.wb&&p.answers.every(a=>Array.isArray(a.choices)&&a.choices.length>=2&&a.choices.every(x=>typeof x==='string')&&typeof a.answer==='string'&&a.choices.filter(x=>x===a.answer).length===1)&&eq(p.answers.flatMap(a=>a.choices),p.oldChoices.map(cleanTrailing));
   if(!valid){rejected.push(keyOf(p)+' · không khớp nguyên văn hoặc đã có key');continue;}
   if(p.answers.length>1&&(q.images||q.image||q.audio||q.pic)){rejected.push(keyOf(p)+' · không tự tách câu có hình/audio');continue;}
   const replacements=p.answers.map((a,i)=>({...q,q:p.answers.length===1?(typeof p.newStem==='string'&&p.newStem.trim()?p.newStem:p.stem):(a.sources?.[0]?.qnum?String(a.sources[0].qnum)+'. ':'')+p.stem,o:a.choices,a:a.answer,type:'mc',manual:false,gvVerified:true}));
   qs.splice(p.question,1,...replacements);done.push(p);
  }
  if(!done.length)continue;
  if(isManual&&!w.stations.length){manuals.splice(mi,1);}
  else if(isManual){
   const all=w.stations.every(s=>s.questions?.length&&s.questions.every(q=>hasKey(q)&&!q.manual));
   if(all){w.cat='grade'+grade;w.section='unit';w.manualAll=false;w.title=String(w.title||'').replace(/\s*[·–-]?\s*Luyện tập (?:chưa chấm(?: điểm)?|· cần giáo viên chấm)/gi,'').trim()+' · Bài bổ sung';manuals.splice(mi,1);works.push(w);promoted.push(id);}
   else{manuals[mi]=w;}
  }else works[wi]=w;
  applied.push(...done.map(p=>({id:p.id,station:p.station,question:p.question,count:p.kind==='station'?(p.mediaCopy?5:p.mediaHold?0:p.clozeDrop?0:p.clozeGroups?p.clozeGroups.reduce((n,b)=>n+b.rows.length,0):p.bankGroups?p.bankGroups.length*4:p.newQuestions.length):p.kind==='question'?1:p.answers.length})));
 }
 return {works,manuals,applied,rejected,promoted};
}
function gvCorrections(workList,manualList,patches,grade){
 const prior=(patches||[]).filter(x=>x?.kind!=='verifiedRows'),out=gvBaseCorrections(workList,manualList,prior,grade);
 const newer=(patches||[]).filter(x=>x?.kind==='verifiedRows');
 const byKey=new Set(),promotable=new Set();
 const text=(x,n)=>typeof x==='string'&&x.trim().length>0&&x.length<=n;
 const idOf=w=>String(w?.id||'').replace(/^nm-/,'');
 for(const p of newer){
  const key=p.id+'|'+p.station;
  try{
   if(p.g!==grade||!text(p.id,200)||!Number.isInteger(p.station)||p.station<0||byKey.has(key))throw Error('trùng vị trí');
   byKey.add(key);
   const matches=[...out.works,...out.manuals].filter(w=>idOf(w)===p.id);
   const w=matches[0],st=w?.stations?.[p.station],qs=st?.questions;
   if(matches.length!==1||!Array.isArray(qs)||gvHash([st.context,qs])!==p.expectedSha256)throw Error('đề hoặc đáp án gốc đã thay đổi');
   if(!Array.isArray(p.changes)||!p.changes.length||p.changes.length>qs.length||('context'in p&&typeof p.context!=='string')||(p.context||'').length>60000||('title'in p&&!text(p.title,600)))throw Error('sai nội dung nhóm câu');
   const changes=new Map(p.changes);
   if(changes.size!==p.changes.length||[...changes.keys()].some(i=>!Number.isInteger(i)||i<0||i>=qs.length))throw Error('sai vị trí câu');
   let count=0;
   const questions=qs.flatMap((old,i)=>{
    if(!changes.has(i))return [old];
    const r=changes.get(i);
    if(!r||typeof r!=='object')throw Error('thiếu câu');
    if(r.remove===true&&Object.keys(r).length===1)return [];
    const rows=r.rows||[r];if(!Array.isArray(rows)||!rows.length||rows.length>100)throw Error('sai nhóm câu');
    return rows.map(x=>{
     const q=x.q??old.q,o=x.o??(old.type==='mc'&&!r.rows?old.o:[]),a=x.a;
     const mc=Array.isArray(o)&&o.length>0,accepted=x.accepted||[];
     if(!text(q,12000)||!text(a,1000)||!Array.isArray(o)||!Array.isArray(accepted)||accepted.length>50||!accepted.every(v=>text(v,1000))||('gvFormat'in x&&!['order','sentence'].includes(x.gvFormat)))throw Error('sai định dạng câu '+(i+1));
     if(mc&&(o.length<2||o.length>150||!o.every(y=>text(y,4000))||new Set(o).size!==o.length||![a,...accepted].every(y=>o.includes(y))))throw Error('đáp án ngoài lựa chọn ở câu '+(i+1));
     if(st.gvBank&&(!mc||r.rows||o.join('')!==old.o.join('')))throw Error('sai bảng lựa chọn');
     const result={...old,q,a,type:mc?'mc':'text',o,manual:false,gvVerified:true};
     for(const k of ['accepted','accept','g9Answers','gvFormat'])delete result[k];
     if(!mc)delete result.dropdown;
     if(accepted.length)result.accepted=[...new Set([a,...accepted])];
     if(x.gvFormat)result.gvFormat=x.gvFormat;
     if(x.q&&x.q!==old.q&&old.context&&'context'in p)delete result.context;
     count++;return result;
    });
   });
   if(!questions.length||questions.length>600)throw Error('số câu không hợp lệ');
   const next={...w,stations:[...w.stations]},station={...st,questions};
   if('context'in p){
    station.context=p.context;
    if(st.gvBank&&p.context!==st.context){
     const cut=p.context.lastIndexOf('\n\n'),passage=p.context.slice(0,cut);
     const lines=p.context.slice(cut+2).trim().split('\n');
     const options=st.gvBank.perBlank?lines.map(x=>x.replace(/^\d+\.\s*/,'').split(' | ')):lines;
     const valid=cut>0&&options.length===questions.length&&(!st.gvBank.perBlank||options.every(x=>x.length===4))&&[...passage.matchAll(/\((\d+)\)\s*_{6}(?!_)/g)].length===questions.length;
     if(valid)station.gvBank={...st.gvBank,passage,options};else delete station.gvBank;
    }
   }
   if(p.title){
    station.title=p.title;station.name=p.title;
    if(next.stations.length===1){const prefix=String(w.title||'').split(' · ')[0];next.title=(!p.title.includes(' · ')&&String(w.title||'').includes(' · ')?prefix+' · ':'')+p.title;}
   }
   next.stations[p.station]=station;
   const list=out.works.includes(w)?out.works:out.manuals;
   list[list.indexOf(w)]=next;if(list===out.manuals)promotable.add(p.id);
   out.applied.push({id:p.id,station:p.station,count});
  }catch(e){out.rejected.push(key+' · '+e.message)}
 }
 for(const id of promotable){
  const i=out.manuals.findIndex(w=>idOf(w)===id),w=out.manuals[i];
  if(!w?.stations?.length||!w.stations.every(s=>s.questions?.length&&s.questions.every(q=>!q.manual&&String(q.a??'').trim())))continue;
  out.manuals.splice(i,1);out.works.push({...w,cat:'grade'+grade,section:'unit',manualAll:false,title:String(w.title||'').replace(/\s*[·–-]?\s*Luyện tập (?:chưa chấm(?: điểm)?|· cần giáo viên chấm)/gi,'').trim()+' · Bài bổ sung'});out.promoted.push(id);
 }
 return out;
}
function gvDictionary(ds,ids){
 const sel=new Set(ids),pieces=[];
 for(const w of [...ds.works,...ds.manuals].filter(w=>sel.has(w.id)).sort((a,b)=>a.id<b.id?-1:a.id>b.id?1:0)){
   for(const st of w.stations){
    if(st.context)pieces.push(st.context);
    for(const q of st.questions)pieces.push(q.q,...(q.o||[]));
   }
 }
 return pieces.join('\n');
}
// Reconstruct a private teacher pack from its original curriculum. Validate before use.
async function gvOpenPack(raw,rows){
 const p=JSON.parse(raw);
 if(p.schema!==4)return gvDecodePack(raw);
 const bad=()=>{throw Error('Bản sửa không khớp kho gốc. Vui lòng xuất lại worksheet.')};
 if(p.encoding!=='gzip-delta'||typeof p.data!=='string'||p.data.length>80000||!Number.isInteger(p.size)||p.size<=0||p.size>2000000||![6,7,8,9].includes(p.grade))bad();
 if(typeof DecompressionStream!=='function')throw Error('Cần trình duyệt hỗ trợ giải nén. Hãy cập nhật Chrome hoặc Safari.');
 const bytes=Uint8Array.from(atob(p.data),c=>c.charCodeAt(0));
 const stream=new Blob([bytes]).stream().pipeThrough(new DecompressionStream('gzip')).getReader();
 const result=new Uint8Array(p.size);let offset=0;
 for(;;){const {done,value}=await stream.read();if(done)break;if(offset+value.length>p.size){await stream.cancel();bad()}result.set(value,offset);offset+=value.length;}
 if(offset!==p.size)bad();
 const [ids,parts]=JSON.parse(new TextDecoder('utf-8',{fatal:true}).decode(result));
 if(!Array.isArray(ids)||!Array.isArray(parts)||parts.length%3!==1||parts.length>200000)bad();
 const ds=gvRawDataset(rows,p.grade),dict=gvDictionary(ds,ids);
 let text='';
 for(let i=0;i<parts.length;i+=3){
  if(typeof parts[i]!=='string')bad();
  text+=parts[i];
  if(i+1<parts.length){
   const k=parts[i+1],n=parts[i+2];
   if(!Number.isInteger(k)||k<0||!Number.isInteger(n)||n<=0||k+n>dict.length)bad();
   text+=dict.slice(k,k+n);
  }
  if(text.length>2000000)bad();
 }
 const d=JSON.parse(text);
 if(d.schema!==2||d.grade!==p.grade||!Array.isArray(d.patches))bad();
 // The full pack checksum covers all expected station checksums. Rebuild them
 // from the previous verified snapshot before comparing with the saved checksum.
 const base=gvBaseCorrections(ds.works,ds.manuals,d.patches.filter(x=>x.kind!=='verifiedRows'),p.grade);
 if(base.rejected.length)bad();
 const indexed=new Map([...base.works,...base.manuals].map(w=>[String(w.id).replace(/^nm-/,''),w]));
 for(const x of d.patches.filter(x=>x.kind==='verifiedRows')){
   const st=indexed.get(x.id)?.stations?.[x.station];if(!st)bad();
   x.expectedSha256=gvHash([st.context,st.questions]);
 }
 if(gvHash(d)!==p.sha)bad();
 return d;
}
async function gvPatches(rows,grade){
 const values=rows.filter(r=>r.gvVerified);
 if(!values.length)return [];
 if(values.length!==1)throw Error('Kho có nhiều bản sửa chưa hợp nhất.');
 const d=await gvOpenPack(values[0].gvVerified,rows);
 if(![1,2].includes(d.schema)||d.grade!==grade||!Array.isArray(d.patches))throw Error('Gói đáp án sai lớp.');
 return d.patches;
}

H.parse=async function(cat,kind,rows){
 if(kind!=='tasks'||!H.gradeOK(cat)||!Array.isArray(rows)||!rows.some(row=>row.gvVerified&&JSON.parse(row.gvVerified).schema===4))return originalParse(cat,kind,rows);
 const grade=Number(cat.slice(-1)),key='G'+grade+'_MANUAL';
 const base=await originalParse(cat,kind,rows.map(r=>{const {gvVerified,...source}=r;return source}));
 const edits=await gvPatches(rows,grade);
 const checked=gvCorrections(base.worksheets,base.globals[key]||[],edits,grade);
 if(!edits.length||checked.rejected.length||checked.applied.length!==edits.length)throw Error('Bản sửa không khớp kho lớp '+grade+'. Vui lòng đối chiếu lại.');
 return {...base,worksheets:checked.works,globals:{...base.globals,[key]:checked.manuals}};
};
workbookCorrect=function(q,value){
 const keys=gvCandidates(q);
 if(q.type==='mc')return keys.some(a=>String(a)===String(value));
 const clean=x=>q.unordered?workbookNorm(x).split(/\s+/).sort().join(' '):workbookNorm(x);
 return !!clean(value)&&keys.some(k=>clean(k)===clean(value));
};
const manual=q=>!!q.manual||!gvCandidates(q).length;
function marked(q,v,v2){
 if(manual(q)||v==null||!String(v).trim())return false;
 const keys=gvCandidates(q);
 if(q.type==='mc'){
  const options=q.o||[];
  return keys.some(a=>String(a)===String(v)||(!v2&&!q.gvVerified&&norm(a)===norm(v)&&options.includes(v)&&options.filter(o=>norm(o)===norm(v)).length===1));
 }
 if(q.gvVerified)return gvTextEqual(q,v);
 const pool=v2&&Array.isArray(q.accepted)&&q.accepted.length?q.accepted:keys;
 const clean=x=>v2?norm(x).replace(/-/g,' '):norm(x);
 return pool.some(a=>clean(a)===clean(v));
}
const fmt=x=>esc(x??'').replace(/«([^»]+)»/g,'<u>$1</u>').replace(/\n/g,'<br>');
function display(q,j,answer,done,w,s){
 const label=o=>fmt(gvDisplayText(o,w,s,q));
 const attr=' data-g69-answer="'+j+'" name="g69q'+j+'" '+(done?'disabled':'');
 if(q.type!=='mc')return '<input type="text" class="text-answer" autocomplete="off" aria-label="Câu '+(j+1)+'" value="'+esc(answer)+'"'+attr+'>';
 if(q.dropdown&&!q.o.some(o=>label(o).includes('<u>')))return '<select aria-label="Câu '+(j+1)+'"'+attr+'><option value="">Chọn đáp án</option>'+q.o.map(o=>'<option value="'+esc(o)+'" '+(o===answer?'selected':'')+'>'+label(o)+'</option>').join('')+'</select>';
 return '<div class="opts">'+q.o.map(o=>'<label class="option"><input type="radio"'+attr+' value="'+esc(o)+'" '+(o===answer?'checked':'')+'><span>'+label(o)+'</span></label>').join('')+'</div>';
}
function scoredAttempt(w,d){
 const detail=[];
 w.stations.forEach((s,i)=>s.questions.forEach((q,j)=>{
  const answer=d.answers[i][j],needsTeacher=manual(q);
  detail.push({station:i+1,question:q.q,answer,manual:needsTeacher,correct:marked(q,answer,w.version==2),expected:needsTeacher?'Giáo viên kiểm tra':gvCandidates(q).join(' / ')});
 }));
 return {attempt:d.attempt,wid:w.id,name:d.name,className:d.className,title:w.title,date:new Date().toISOString(),minutes:Math.max(1,Math.round((Date.now()-d.started)/60000)),total:numQ(w),score:detail.filter(t=>t.correct).length,detail};
}
const previous=quiz;
quiz=function(){
 const w=active;
 if(!H.gradeOK(w?.cat||'')||!w?.stations?.length||(!w.assigned&&!w.preview))return previous();
 const live=w.assigned&&!w.preview;
 if(live&&!haliIntegrity?.running)return route('haliLocked');
 if(live&&deadlineExpired(w))return closeExpiredTask();
 const i=station,s=w.stations[i],d=draft,answers=d.answers[i],done=d.checked[i],v2=w.version==2,feedback=done&&!v2;
 const image=url=>'<figure class="g69-image"><img src="'+esc(url)+'" alt="Hình minh họa"></figure>';
 let html='<div class="page-heading"><h1>'+esc(w.title)+'</h1><p>'+esc(d.name)+' · '+esc(d.className)+'</p></div><section class="panel quiz-main"><span class="tag">Phần '+(i+1)+' / '+w.stations.length+'</span><h2>'+esc(s.name||s.title||'')+'</h2>';
 if(s.audio)html+='<audio class="g69-audio" controls controlsList="nodownload" preload="none" src="'+esc(/^g[6-9]\/audio\/[A-Za-z0-9._-]+\.mp3$/i.test(s.audio)?'https://ngocminhenglish.github.io/'+s.audio:s.audio)+'"></audio>';
 if(s.context&&!(s.gvBank&&s.context.startsWith(s.gvBank.passage)))html+='<div class="g69-passage">'+fmt(s.context)+'</div>';
 html+=(s.images||[]).map(image).join('');
 if(s.gvBank){
  html+=gvBankMarkup(s,answers,done,'data-g69-answer',false);
  if(feedback)html+='<p>'+s.questions.map((q,j)=>(j+1)+'. '+(manual(q)?'Giáo viên chấm':marked(q,answers[j],v2)?'✓ Đúng':'✗ Chưa đúng')).join(' · ')+'</p>';
 }else s.questions.forEach((q,j)=>{
  html+='<div class="question">';
  if(q.gvVerified&&q.context)html+='<div class="g69-passage">'+fmt(q.context)+'</div>';
  html+='<p>'+(/^\s*\d+[.)]/.test(q.q)?'':(j+1)+'. ')+fmt(gvDisplayText(q.q,w,s,q))+(manual(q)?' <span class="tag">Giáo viên chấm</span>':'')+'</p>'+(q.images||[]).map(image).join('')+display(q,j,answers[j],done,w,s);
  if(feedback&&!manual(q))html+='<p>'+(marked(q,answers[j],v2)?'✓ Đúng':'✗ Chưa đúng')+'</p>';
  html+='</div>';
 });
 html+='<div class="submit-row"><span id="g69Progress"></span>';
 if(!v2&&!done)html+='<button id="g69Check" class="btn green">Kiểm tra đáp án</button>';
 if(feedback&&i+1<w.stations.length)html+='<button id="g69NextStation" class="btn light">Trạm tiếp theo →</button>';
 if(v2||d.checked.every(Boolean))html+='<button class="btn yellow" id="g69Submit">Nộp bài cho giáo viên</button>';
 app.innerHTML=html+'</div></section>';
 if(haliExamActive()){
  app.classList.add('exam-protected');
  app.insertAdjacentHTML('afterbegin','<div class="notice integrity-notice">Khi em rời tab hoặc cửa sổ, hệ thống sẽ ghi nhận và báo cho giáo viên. Em vẫn có thể tiếp tục làm bài.</div>');
 }else app.classList.remove('exam-protected');
 const get=id=>app.querySelector('#g69'+id),controls=app.querySelectorAll('[data-g69-answer]'),complete=()=>answers.every(x=>String(x||'').trim()),valid=()=>active===w&&draft===d&&station===i;
 let sending=false;
 function refresh(){
  get('Progress').textContent=answers.filter(x=>String(x||'').trim()).length+'/'+s.questions.length+' câu đã trả lời';
  for(const id of ['Check','Submit'])if(get(id))get(id).disabled=sending||!complete();
 }
 controls.forEach(el=>el.addEventListener(el.type==='radio'||el.tagName==='SELECT'?'change':'input',()=>{if(valid()&&!sending&&!done){answers[+el.dataset.g69Answer]=el.value;refresh()}}));
 refresh();
 get('Check')?.addEventListener('click',()=>{if(valid()&&complete()&&!done){d.checked[i]=true;quiz()}});
 get('NextStation')?.addEventListener('click',()=>{if(valid()&&feedback&&i+1<w.stations.length){station++;quiz()}});
 get('Submit')?.addEventListener('click',async()=>{
  if(!valid()||sending||!complete()||(!v2&&!d.checked.every(Boolean)))return;
  if(live&&!haliIntegrity?.running)return route('haliLocked');
  if(live&&deadlineExpired(w))return closeExpiredTask();
  sending=true;refresh();controls.forEach(el=>el.disabled=true);
  try{
   const r=scoredAttempt(w,d);
   if(w.preview){lastResult={...r,preview:true};draft=null;return route('success')}
   await submitAssigned(r);
  }catch(e){showError(e);if(valid()&&haliIntegrity?.running){sending=false;controls.forEach(el=>el.disabled=done);refresh()}}
 });
};
// Retain the teacher record. Only the student's own answers and marks are shown on completion.
const finish=success;
success=function(){
 const saved=lastResult;
 if(isStaff()||!saved?.detail?.length||!saved.assigned)return finish();
 const rows=saved.detail,waiting=rows.filter(q=>q.manual).length;
 lastResult={...saved,detail:[]};
 try{finish()}finally{lastResult=saved}
 if(waiting){
  const score=app.querySelector('.big-score');
  if(score){score.textContent='Đã nộp bài';if(score.nextElementSibling)score.nextElementSibling.textContent=(rows.length>waiting?saved.score+'/'+(rows.length-waiting)+' câu tự chấm đúng · ':'')+waiting+' câu giáo viên chấm.'}
 }
 app.insertAdjacentHTML('beforeend','<section class="panel answer-review" data-protected-material><h2>Chi tiết đáp án</h2>'+rows.map(q=>'<article class="test-question"><strong>'+esc(q.question)+'</strong><span>'+(q.manual?'Giáo viên chấm':q.correct?'✓ Đúng':'✗ Chưa đúng')+'</span><span>Em trả lời '+esc(q.answer||'—')+'</span></article>').join('')+'</section>');
};
const oldPanel=gvMountPanel;
gvMountPanel=function(container,adapter){
 oldPanel(container,adapter);
 if(!adapter.allowed())return;
 const panel=container.querySelector('#gv-repair-panel');
 if(panel)panel.insertAdjacentHTML('afterbegin','<p><a href="/dong-bo-worksheet-lop2-9.html" class="btn green">Đồng bộ worksheet · Nhập tệp Bản 4</a></p>');
};
H.worksheetVersion=4;
})();

