/* HALI — staff folders and individual learning records. */
(function(){
'use strict';
const nav=document.querySelector('.staff-nav');
const css=document.createElement('style');
css.textContent='.staff-nav .hali-task-folder{border:1px solid #d8e1ed;border-radius:12px;background:#fff;overflow:hidden;min-width:0}.staff-nav .hali-task-folder[hidden]{display:none!important}.staff-nav .hali-task-folder>summary{list-style:none;cursor:pointer;display:flex;align-items:center;gap:9px;min-height:52px;padding:12px;color:#14284b;font-weight:800;font-size:15px;line-height:1.35}.staff-nav .hali-task-folder>summary::-webkit-details-marker{display:none}.staff-nav .hali-task-folder>summary:before{content:"";width:18px;height:13px;background:#edb437;border-radius:3px;box-shadow:0 -3px 0 -1px #edb437;flex:none}.staff-nav .hali-task-folder>summary:after{content:"+";margin-left:auto;flex:none;color:#6a7891}.staff-nav .hali-task-folder[open]>summary:after{content:"−"}.staff-nav .hali-task-folder[open]>summary{background:#fff4cd}.staff-nav .hali-task-folder:not([open])>.hali-task-items{display:none!important}.staff-nav .hali-task-items{display:grid;gap:5px;padding:7px}.staff-nav .hali-task-items button{width:100%;min-width:0;text-align:left;white-space:normal;line-height:1.35;padding:10px 11px;border:0;background:#f5f7fa;border-radius:8px;color:#203957;font-size:14px}.staff-nav .hali-task-items button.active{color:#fff;background:#19365c;box-shadow:inset 4px 0 #edb437}.staff-nav summary:focus-visible,.staff-nav .hali-task-items button:focus-visible{outline:3px solid #de9f28;outline-offset:-3px}.hali-sm-grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(145px,1fr));gap:10px;margin:16px 0}.hali-sm-stat{background:#f5f7fa;border:1px solid #e0e6ee;border-radius:12px;padding:14px}.hali-sm-stat strong{display:block;font-size:25px;color:#19365c;margin-bottom:5px}.hali-sm-card{margin-top:14px;padding:18px}.hali-sm-card h2{font-size:19px;margin-bottom:10px}.hali-sm-card details{border:1px solid #e1e7f0;border-radius:9px;padding:11px;margin:8px 0}.hali-sm-card summary{cursor:pointer;font-weight:700;color:#19365c}.hali-sm-card li{margin:7px 0}.hali-sm-card .table-scroll{margin-top:12px}.hali-sm-card .muted{line-height:1.4}.hali-sm-controls{margin-bottom:14px}.hali-sm-controls .form-grid{align-items:end}.hali-sm-notice{background:#fff4d2;color:#665022;padding:10px 13px;border-radius:8px;margin-bottom:12px;font-size:.86rem}.hali-sm-card td{vertical-align:top;overflow-wrap:anywhere}.hali-sm-directory td:last-child{min-width:160px}@media(max-width:550px){.hali-sm-grid{grid-template-columns:repeat(2,minmax(0,1fr))}.hali-sm-card{padding:12px}.hali-sm-stat{padding:9px}.hali-sm-stat strong{font-size:21px}}';
document.head.append(css);
let lastFolderPage='';
function syncFolder(){
 if(!nav||nav.hidden)return;
 if(lastFolderPage===current)return;
 lastFolderPage=current;
 const active=[...nav.querySelectorAll('.hali-task-items [data-page]')].find(b=>b.dataset.page===current);
 const folder=active?.closest('details')||(current==='classDetail'?nav.querySelector('[data-hali-folder="classes"]'):null);
 if(folder&&!folder.hidden){for(const d of nav.querySelectorAll('.hali-task-folder'))d.open=d===folder;}
}
nav?.querySelectorAll('.hali-task-folder').forEach(d=>d.querySelector('summary').addEventListener('click',()=>{if(!d.open)for(const other of nav.querySelectorAll('.hali-task-folder'))if(other!==d)other.open=false;}));
let cidPreferred='',sidPreferred='',period=7;
const ownView=(node,cid,uid)=>node.isConnected&&isStaff()&&auth.currentUser?.uid===uid&&canManage(cid);
const snapRows=s=>s.docs.map(d=>({...d.data(),id:d.id}));
const clsOpts=()=>cloud.classes.filter(c=>!c.archived&&canManage(c.id)).map(c=>'<option value="'+esc(c.id)+'">'+esc(c.name)+(c.active?'':' (tạm dừng)')+'</option>').join('');
const panel=(title,sub,body)=>'<div class="page-heading"><h1>'+esc(title)+'</h1><p>'+esc(sub)+'</p></div>'+body;
const msg=s=>'<p class="notice">'+esc(s)+'</p>';
const val=x=>'<strong>'+esc(x)+'</strong>';
const stat=(n,l)=>'<div class="hali-sm-stat">'+val(n)+'<span>'+esc(l)+'</span></div>';
const ms=t=>t?.toMillis?t.toMillis():t?.seconds?t.seconds*1000:typeof t==='string'?Date.parse(t):typeof t==='number'?t:0;
const stamp=t=>{const x=ms(t);return Number.isFinite(x)&&x>0?new Date(x).toLocaleString('vi-VN',{timeZone:'Asia/Ho_Chi_Minh',hour12:false}):'—'};
const day=t=>new Date(t).toLocaleDateString('vi-VN',{timeZone:'Asia/Ho_Chi_Minh'});
const dur=s=>{s=Math.max(0,Math.floor(s));const h=Math.floor(s/3600),m=Math.floor(s%3600/60),r=s%60;return [h?h+' giờ':'',m?m+' phút':'',r||!h&&!m?r+' giây':''].filter(Boolean).join(' ')};
function selectClass(root){const sel=root.querySelector('#haliSmClass');if([...sel.options].some(o=>o.value===cidPreferred))sel.value=cidPreferred;else if(sel.options.length===2)sel.selectedIndex=1;return sel;}
async function directory(){
 if(!isStaff())return route('login');
 app.innerHTML=panel('Danh sách học sinh & mã truy cập','Chọn lớp để thêm, sửa, cấp mã hoặc xem hồ sơ học tập của từng học sinh.','<section class="panel hali-sm-controls"><div class="form-grid"><label class="field">Lớp học<select id="haliSmClass"><option value="">Chọn lớp</option>'+clsOpts()+'</select></label><label class="field">Tìm học sinh<input id="haliSmSearch" type="search" placeholder="Nhập họ tên"></label></div></section><div id="haliSmOut"></div>');
 const host=app.querySelector('#haliSmOut'),sel=selectClass(app),search=app.querySelector('#haliSmSearch'),uid=auth.currentUser?.uid;
 function filter(){const root=host.querySelector('#rosterBody');if(!root||!rosterPageLive(sel.value,root))return;const q=normalizedName(search.value);root.querySelectorAll('tbody tr').forEach(tr=>{tr.hidden=!normalizedName(tr.cells[1]?.textContent).includes(q);});}
 // The existing roster renderer is the only student/parent directory; keep the same document paths and code actions.
 window.haliRosterAfterRender=(cid,students,root)=>{
  if(!host.contains(root)||!rosterPageLive(cid,root)||sel.value!==cid||auth.currentUser?.uid!==uid)return;
  students.forEach((student,i)=>{const row=root.querySelectorAll('tbody tr')[i],cell=row?.lastElementChild;if(!cell)return;const profile=document.createElement('button');profile.type='button';profile.className='btn light small';profile.textContent='Hồ sơ học tập';profile.onclick=()=>{if(!rosterPageLive(cid,root))return;cidPreferred=cid;sidPreferred=student.id;route('studentStudy');};cell.append(' ',profile);});
  filter();
 };
 async function read(){
  const cid=sel.value;cidPreferred=cid;sidPreferred='';const c=getClass(cid);
  if(!c||!canManage(cid)||!host.isConnected){host.innerHTML=msg('Chọn lớp để mở danh sách học sinh.');return;}
  host.innerHTML=rosterMarkup(c);
  const root=host.querySelector('#rosterBody');root.dataset.haliRosterCid=cid;root.dataset.haliRosterUid=uid;
  host.querySelector('#loadRoster').onclick=()=>{if(rosterPageLive(cid,root))renderRoster(cid);};
  await renderRoster(cid);
 }
 sel.onchange=read;search.oninput=filter;await read();
}
let teacherCid='';
function teacherAssignments(){
 if(!isAdmin())return route('classes');
 app.innerHTML=panel('Phân công giáo viên cho lớp','Chỉ quản trị viên được phân công hoặc thu hồi quyền truy cập vào lớp.','<section class="panel hali-sm-controls"><label class="field">Lớp học<select id="haliTeacherClass"><option value="">Chọn lớp</option>'+clsOpts()+'</select></label><div class="actions"><button type="button" class="btn light" id="haliTeacherRefresh">Làm mới</button></div></section><div id="haliTeacherAssignOut"></div>');
 const sel=app.querySelector('#haliTeacherClass'),out=app.querySelector('#haliTeacherAssignOut'),uid=auth.currentUser?.uid;
 if([...sel.options].some(o=>o.value===teacherCid))sel.value=teacherCid;
 const alive=cid=>current==='teacherAssignments'&&out.isConnected&&isAdmin()&&auth.currentUser?.uid===uid&&sel.value===cid&&canManage(cid);
 const mailKey=emails=>JSON.stringify([...new Set(emails||[])].sort());
 function draw(){
  const cid=sel.value,c=getClass(cid);teacherCid=cid;
  if(!c||!alive(cid)){out.innerHTML=msg('Chọn lớp để phân công giáo viên.');return;}
  const initial=[...new Set(c.teacherEmails||[])],rows=new Map(cloud.teachers.map(t=>[t.email,t]));
  for(const email of initial)if(!rows.has(email))rows.set(email,{email,name:email,active:false,missing:true});
  out.innerHTML='<form class="panel" id="haliTeacherAssignmentForm"><h2>'+esc(c.name)+'</h2><p class="muted">'+esc(c.program)+' · '+initial.length+' giáo viên được phân công</p><div class="space"></div>'+([...rows.values()].map(t=>'<label class="option"><input type="checkbox" name="teacher" value="'+esc(t.email)+'" '+(initial.includes(t.email)?'checked ':'')+(!t.active&&!initial.includes(t.email)?'disabled ':'')+'><span>'+esc(t.name)+' · '+esc(t.email)+(t.missing?' (Không còn hồ sơ)':t.active?'':' (Tạm khóa)')+'</span></label>').join('')||'<p class="muted">Chưa có giáo viên. Vào Danh sách &amp; phân quyền để thêm.</p>')+'<div class="space"></div><button type="submit" class="btn yellow">Lưu phân công</button></form>';
  const form=out.querySelector('form');
  form.onsubmit=async e=>{
   e.preventDefault();if(!alive(cid)||!form.isConnected)return;const emails=[...new Set(new FormData(form).getAll('teacher'))];if(emails.length>30)return toast('Tối đa 30 giáo viên/lớp.');
   const btn=form.querySelector('button[type="submit"]');btn.disabled=true;
   try{
    const ref=api.doc(db,'classes',cid);
    await api.runTransaction(db,async tx=>{const snap=await tx.get(ref);if(!snap.exists()||mailKey(snap.data().teacherEmails)!==mailKey(initial))throw Error('Phân công đã thay đổi. Hãy làm mới.');tx.update(ref,{teacherEmails:emails});});
    await refreshStaff();if(alive(cid)){draw();toast('Đã lưu phân công giáo viên.');}
   }catch(e){if(alive(cid))showError(e);}finally{if(btn.isConnected)btn.disabled=false;}
  };
 }
 sel.onchange=draw;app.querySelector('#haliTeacherRefresh').onclick=async()=>{try{await refreshStaff();if(current==='teacherAssignments'&&out.isConnected&&isAdmin()&&auth.currentUser?.uid===uid)teacherAssignments();}catch(e){showError(e);}};draw();
}
const loadCollection=async(...path)=>snapRows(await api.getDocsFromServer(api.collection(db,...path)));
function matchEvent(e,s,roster){if(e.studentId)return e.studentId===s.id;if(e.studentUid===s.id)return true;if(roster.some(x=>x.id===e.studentUid))return false;return unitMatch(roster,e)===s.id;}
async function assignmentRows(cid,alive){
 const all=(await loadCollection('classes',cid,'assignments')).filter(a=>a.active===true);
 const out=[];
 for(let i=0;i<all.length;i+=4){if(!alive())return null;const rows=await Promise.all(all.slice(i,i+4).map(async a=>{
 const reads=await Promise.allSettled(['results','attempts','violations'].map(k=>loadCollection('classes',cid,'assignments',a.id,k)));
 return {...a,results:reads[0].status==='fulfilled'?reads[0].value:[],attempts:reads[1].status==='fulfilled'?reads[1].value:[],events:reads[2].status==='fulfilled'?reads[2].value:[],resultError:reads[0].status!=='fulfilled',attemptError:reads[1].status!=='fulfilled',eventError:reads[2].status!=='fulfilled'};
 }));out.push(...rows);}
 return out.sort((a,b)=>ms(b.createdAt)-ms(a.createdAt));
}
function buildAssignmentReport(all,s,roster){
 const rows=all.map(a=>{const cell=unitCell(a,s,roster),events=a.events.filter(e=>matchEvent(e,s,roster)),tabs=events.filter(e=>['hidden','blur'].includes(e.reason));return {a,cell,events,tabs};});
 const readable=rows.filter(r=>!r.a.resultError),done=readable.filter(r=>r.cell.done).length,missing=readable.filter(r=>!r.cell.done).length;
 const tabs=rows.flatMap(r=>r.tabs),known=tabs.filter(e=>Number.isSafeInteger(e.durationMs)&&e.durationMs>=0&&e.durationMs<=604800000);
 return {rows,done,missing,unknown:rows.length-readable.length,tabs:tabs.length,unknownTime:tabs.length-known.length,seconds:known.reduce((s,e)=>s+e.durationMs/1000,0),eventsError:rows.filter(r=>r.a.eventError).length,other:rows.reduce((sum,r)=>sum+r.events.length-r.tabs.length,0),overdue:readable.filter(r=>!r.cell.done&&deadlineExpired(r.a)).length};
}
function studyStats(rows,kind,cutoff){
 const valid=rows.filter(s=>s.kind===kind&&ms(s.startedAt)>0&&ms(s.startedAt)+Math.max(0,Number(s.activeSeconds)||0)*1000>=cutoff).sort((a,b)=>ms(b.startedAt)-ms(a.startedAt));const spans=[];
 for(const s of valid){const start=ms(s.startedAt),sec=Math.min(7200,Math.max(0,Number(s.activeSeconds)||0)),end=Math.min(start+sec*1000,ms(s.lastSeenAt)||start+sec*1000);if(end>Math.max(start,cutoff))spans.push([Math.max(start,cutoff),end]);}
 spans.sort((a,b)=>a[0]-b[0]);let total=0,prev=null;for(const [a,b] of spans){if(!prev)prev=[a,b];else if(a<=prev[1])prev[1]=Math.max(prev[1],b);else{total+=prev[1]-prev[0];prev=[a,b];}}if(prev)total+=prev[1]-prev[0];return {rows:valid,seconds:Math.floor(total/1000),days:new Set(valid.map(s=>day(ms(s.startedAt)))).size};
}
function studySection(title,st,error){
 if(error)return '<section class="panel hali-sm-card"><h2>'+esc(title)+'</h2>'+msg('Chưa đọc được nhật ký tự học. Kiểm tra quyền Firebase hoặc bấm Làm mới; không thể kết luận học sinh chưa học.')+'</section>';
 return '<section class="panel hali-sm-card"><h2>'+esc(title)+'</h2><div class="hali-sm-grid">'+stat(st.rows.length,'Lượt tự học')+stat(dur(st.seconds),'Thời gian ghi nhận')+stat(st.days,'Ngày có lượt học')+'</div>'+(st.rows.length?'<div class="table-scroll"><table><thead><tr><th>Nội dung</th><th>Bắt đầu</th><th>Kết thúc / lần cập nhật cuối</th><th>Thời gian</th></tr></thead><tbody>'+st.rows.map(s=>'<tr><td>'+esc(s.topic)+'</td><td>'+esc(stamp(s.startedAt))+'</td><td>'+esc(stamp(s.endedAt||s.lastSeenAt))+(s.status!=='ended'?'<br><small class="muted">Chưa ghi nhận kết thúc</small>':'')+'</td><td>'+esc(dur(Number(s.activeSeconds)||0))+'</td></tr>').join('')+'</tbody></table></div>':'<p class="muted">Chưa có lượt học được ghi nhận trong khoảng thời gian đã chọn.</p>')+'</section>';
}
function showProfile(root,s,c,roster,assignmentData,studyData,days){
 const A=assignmentData.status==='fulfilled'?buildAssignmentReport(assignmentData.value,s,roster):null;
 const cutoff=Date.now()-days*86400000,err=studyData.status!=='fulfilled',v=studyStats(err?[]:studyData.value,'vocab',cutoff),g=studyStats(err?[]:studyData.value,'grammar',cutoff);
 const pct=A&&!A.unknown&&A.rows.length?Math.round(A.done/A.rows.length*100)+'%':'—';
 let html='<section class="panel hali-sm-card"><div class="section-head"><div><h2>'+esc(unitName(s.name))+'</h2><p class="muted">'+esc(c.name)+'</p></div><button id="haliSmCopy" class="btn light small">Sao chép báo cáo phụ huynh</button></div></section>';
 if(A){html+='<section class="panel hali-sm-card"><h2>Bài tập giáo viên giao · Tất cả bài đang mở</h2><div class="hali-sm-grid">'+stat(A.rows.length,'Bài được giao')+stat(A.done,'Đã nộp')+stat(A.missing,'Chưa nộp')+stat(pct,'Tỷ lệ hoàn thành')+stat(A.overdue,'Quá hạn')+stat((A.eventsError?'≥ ':'')+A.tabs,'Rời tab / cửa sổ')+'</div><p class="muted">Tổng thời gian rời tab đã xác định: '+esc(dur(A.seconds))+' · '+A.unknownTime+' lượt chưa có thời lượng · '+A.other+' gián đoạn khác.</p>'+(A.unknown||A.eventsError?msg('Một số bài chưa đọc đủ dữ liệu; số liệu là phần ghi nhận được, không phải toàn bộ.'):'')+'<h3>Chi tiết từng bài</h3>'+A.rows.map(r=>'<details><summary>'+esc(r.a.title||r.a.id)+' · '+esc(r.a.resultError?'Không tải được kết quả':r.cell.label)+' · '+(r.a.eventError?'Chưa tải nhật ký':r.tabs.length+' lượt rời tab')+'</summary><p class="muted">Hạn: '+esc(vnDeadline(r.a))+'</p>'+(r.a.eventError?'<p>Không tải được nhật ký.</p>':r.events.length?'<ul>'+r.events.map(e=>'<li>'+esc(e.reason==='hidden'?'Rời tab':e.reason==='blur'?'Rời cửa sổ':'Gián đoạn: '+(e.reason||'khác'))+' · '+esc(stamp(e.flaggedAt))+' · '+(Number.isSafeInteger(e.durationMs)&&e.durationMs>=0&&e.durationMs<=604800000?esc(dur(e.durationMs/1000)):'Chưa có thời lượng')+(e.returnedAt?' · trở lại '+esc(stamp(e.returnedAt)):'')+'</li>').join('')+'</ul>':'<p class="muted">Chưa ghi nhận gián đoạn.</p>')+'</details>').join('')+(A.rows.length?'':'<p class="muted">Chưa có bài đang mở.</p>')+'</section>';}else html+=msg('Không tải được dữ liệu bài giao. Hãy làm mới.');
 html+=studySection('Tự học từ vựng · '+days+' ngày gần nhất',v,err)+studySection('Tự học ngữ pháp · '+days+' ngày gần nhất',g,err)+'<p class="muted mini">Nhật ký chỉ ghi nhận thời gian ở màn hình học trong HALI, không theo dõi hoạt động ngoài trang. Phiên không tương tác 3 phút sẽ tạm dừng. Thời gian là ước tính, không phải xác nhận đã thuộc bài.</p>';
 root.innerHTML=html;root.querySelector('#haliSmCopy').onclick=()=>{if(!root.isConnected||!canManage(c.id))return;const sections=['HALI Language Center – BÁO CÁO HỌC TẬP','Học sinh: '+unitName(s.name),'Lớp: '+c.name,A?'Bài đang mở: '+A.rows.length+' · Đã nộp: '+A.done+' · Chưa nộp: '+A.missing+' · Hoàn thành: '+pct+'\nRời tab/cửa sổ ghi nhận: '+A.tabs+' lượt · '+dur(A.seconds)+' (thời lượng đã xác định)'+(A.unknownTime?' · '+A.unknownTime+' lượt chưa có thời lượng':'')+(A.unknown||A.eventsError?'\nLưu ý: Dữ liệu bài giao chưa đọc đầy đủ.':''):'Chưa tải được dữ liệu bài giao.',err?'Chưa tải được nhật ký tự học.':'Tự học '+days+' ngày gần nhất:\n• Từ vựng: '+v.rows.length+' lượt · '+dur(v.seconds)+'\n• Ngữ pháp: '+g.rows.length+' lượt · '+dur(g.seconds),A?'Các bài chưa nộp (đã đọc được):\n'+A.rows.filter(r=>!r.a.resultError&&!r.cell.done).map(r=>'• '+r.a.title+' – '+r.cell.label).join('\n'):'',A?'Chi tiết rời tab:\n'+A.rows.filter(r=>r.tabs.length).map(r=>'• '+r.a.title+': '+r.tabs.map(e=>stamp(e.flaggedAt)+' ('+(Number.isSafeInteger(e.durationMs)&&e.durationMs>=0?dur(e.durationMs/1000):'chưa có thời lượng')+')').join('; ')).join('\n'):''];copyPrivate(sections.filter(Boolean).join('\n\n'),'báo cáo học tập');};
}
async function studentStudy(){
 if(!isStaff())return route('login');
 app.innerHTML=panel('Hồ sơ học tập từng học sinh','Theo dõi bài được giao, rời tab và nhật ký tự học từ vựng, ngữ pháp.','<section class="panel hali-sm-controls"><div class="form-grid"><label class="field">Lớp<select id="haliSmClass"><option value="">Chọn lớp</option>'+clsOpts()+'</select></label><label class="field">Học sinh<select id="haliSmStudent" disabled><option value="">Chọn học sinh</option></select></label><label class="field">Khoảng báo cáo tự học<select id="haliSmPeriod"><option value="7">7 ngày gần nhất</option><option value="30">30 ngày gần nhất</option></select></label></div><div class="actions"><button class="btn light" id="haliSmRefresh">Làm mới báo cáo</button><button class="btn light" data-page="studentDirectory">Danh sách học sinh</button></div></section><div id="haliSmOut"></div>');
 const root=app.querySelector('#haliSmOut'),cls=selectClass(app),student=app.querySelector('#haliSmStudent'),p=app.querySelector('#haliSmPeriod'),uid=auth.currentUser?.uid;p.value=String(period);let seq=0,roster=[],cachedAs=null,cachedCid='';
 async function report(){const cid=cls.value,sid=student.value,t=++seq;sidPreferred=sid;period=Number(p.value)||7;const s=roster.find(x=>x.id===sid),c=getClass(cid);if(!s||!c||!canManage(cid)){root.innerHTML=msg('Chọn học sinh để xem hồ sơ.');return;}root.innerHTML=msg('Đang tổng hợp bài giao và thời gian tự học…');const alive=()=>t===seq&&ownView(root,cid,uid)&&cls.value===cid&&student.value===sid;const as=cachedCid===cid&&cachedAs?Promise.resolve(cachedAs):assignmentRows(cid,alive);const [a,j]=await Promise.allSettled([as,loadCollection('classes',cid,'students',sid,'studySessions')]);if(!alive())return;if(a.status==='fulfilled'&&Array.isArray(a.value)){cachedAs=a.value;cachedCid=cid;}showProfile(root,s,c,roster,a,j,period);}
 async function select(){const cid=cls.value,t=++seq;cidPreferred=cid;roster=[];cachedAs=null;cachedCid='';student.disabled=true;student.innerHTML='<option value="">Chọn học sinh</option>';root.innerHTML=msg(cid?'Đang tải học sinh…':'Chọn lớp để xem hồ sơ.');if(!cid||!canManage(cid))return;try{const rows=await getRoster(cid);if(t!==seq||!ownView(root,cid,uid)||cls.value!==cid)return;roster=rows;}catch(e){if(t===seq&&ownView(root,cid,uid))root.innerHTML=msg('Không tải được danh sách học sinh.');return;}
 student.innerHTML='<option value="">Chọn học sinh</option>'+roster.map(s=>'<option value="'+esc(s.id)+'">'+esc(unitName(s.name))+(s.active===false?' (tạm dừng)':'')+'</option>').join('');student.disabled=false;if(roster.some(s=>s.id===sidPreferred))student.value=sidPreferred;else if(roster.length===1)student.selectedIndex=1;await report();}
 cls.onchange=()=>{sidPreferred='';select()};student.onchange=report;p.onchange=report;app.querySelector('#haliSmRefresh').onclick=()=>{cachedAs=null;cachedCid='';if(student.value)report();else select()};await select();
}
staffPages.push('studentDirectory','studentStudy','teacherAssignments');pages.studentDirectory='Danh sách học sinh';pages.studentStudy='Hồ sơ học tập';pages.teacherAssignments='Phân công giáo viên cho lớp';
const priorRender=render;render=function(){if(current==='studentDirectory')return directory();if(current==='studentStudy')return studentStudy();if(current==='teacherAssignments')return teacherAssignments();return priorRender();};
const priorRoute=route;route=function(page){const r=priorRoute(page);syncFolder();return r;};
if(nav){new MutationObserver(()=>{if(nav.hidden)lastFolderPage='';else syncFolder()}).observe(nav,{attributes:true,attributeFilter:['hidden']});syncFolder();}
})();