(()=>{'use strict';
const D=window.HALI_KINDY_DATA;if(!D)return;
const levels=D.levels,level=id=>levels.find(x=>x.id===id),isKindy=id=>!!level(id),isKindyRoot=()=>selectedCourse==='kindy'||isKindy(selectedCourse),lower=w=>String(w).toLowerCase(),safe=esc;
let kindySection='vocab',state=null,serial=0,playSerial=0;
const nums=['zero','one','two','three','four','five','six','seven','eight','nine','ten'],colors={red:'#f33a40',blue:'#2478e5',green:'#28ae61',yellow:'#f8d524',pink:'#f278b7',orange:'#ff962e',brown:'#86542c',purple:'#a358c7',black:'#1a1a22',white:'#fff'},shapes=['circle','square','triangle','rectangle'];
const photoAliases={teddy:'teddy bear',mom:'mother',mum:'mother',dad:'father',sandbox:'sandbox'};
const spellAliases={'ice-cream':'ice cream','fire fighter':'firefighter'};
for(const l of levels){if(!cats.some(c=>c.id===l.id))cats.push({id:l.id,name:l.title,desc:'Tiếng Anh mầm non · Kindy',group:'Kindy',symbol:l.id==='kindy1'?'1':'2',sub:'SUPER SAFARI',tint:'#fff0c5',accent:'#805324'});}
const css=document.createElement('style');css.textContent=`
.kindy-root-cover{background-size:cover!important;background-position:center!important;background-repeat:no-repeat!important;background-color:#fff4ce!important}.kindy-cover-badge{background:#fff7dbed;color:#173d66;border-radius:8px;padding:4px 7px;font-weight:850;font-size:16px}
.kindy-folders,.kindy-decks{display:grid;grid-template-columns:repeat(auto-fit,minmax(210px,1fr));gap:14px;margin:18px 0}.kindy-folder,.kindy-deck{background:#fff;border:1px solid #dce6ed;border-radius:17px;padding:18px;text-align:left;color:#173653;box-shadow:0 4px 15px #263b5a0c}.kindy-folder:hover,.kindy-deck:hover{border-color:#e9a83b}.kindy-folder span,.kindy-deck span{font-size:36px;display:block;margin-bottom:10px}.kindy-deck span{font-size:24px}.kindy-deck strong,.kindy-folder strong{display:block;font-size:19px}.kindy-deck small,.kindy-folder small{display:block;color:#65758a;margin-top:6px}.kindy-study{max-width:720px;margin:0 auto;text-align:center;background:white;border-radius:22px;padding:clamp(12px,4vw,28px);box-shadow:0 8px 26px #243a5a0d}.kindy-study h1{margin:6px 0;color:#183e64;font-size:clamp(20px,4.4vw,30px)}.kindy-study .kindy-progress{height:10px;background:#e9f0f9;border-radius:8px;overflow:hidden;margin:12px 0}.kindy-progress span{display:block;background:#f6bc3c;height:100%;border-radius:8px}
.kindy-study .kindy-flash{min-height:clamp(240px,59vw,410px);border:2px solid #c8e3f5;background:#fff;width:100%;border-radius:24px;display:flex;align-items:center;justify-content:center;position:relative!important;padding:55px 14px 18px!important;cursor:pointer;overflow:hidden}.kindy-flash.is-word{background:#e9f5ff}.kindy-flash .kindy-pic{width:100%;height:clamp(180px,47vw,330px)}.kindy-flash strong{font-family:system-ui,sans-serif;font-size:clamp(38px,8vw,65px);line-height:1.1;color:#183e64}.kindy-pic{display:grid;place-items:center;min-width:0;min-height:64px;overflow:hidden}.kindy-pic img{width:100%;height:100%;max-height:100%;object-fit:contain;pointer-events:none;user-select:none;-webkit-user-drag:none}.kindy-letter{font-weight:900;font-size:clamp(54px,16vw,150px);color:#2771b9;line-height:1.1;text-shadow:2px 3px 0 #f7c74b}.kindy-swatch{width:65%;height:65%;min-height:44px;min-width:44px;max-width:240px;max-height:240px;border-radius:20px;background:var(--swatch);border:3px solid #bac9d9}.kindy-shape{width:56%;aspect-ratio:1;background:#2b95d6;border-radius:12px;max-width:210px}.kindy-shape.circle{border-radius:50%}.kindy-shape.triangle{clip-path:polygon(50% 0,100% 100%,0 100%);border-radius:0;background:#f7ac36}.kindy-shape.rectangle{width:70%;aspect-ratio:1.65;background:#fb715a}.kindy-count{display:grid;grid-template-columns:repeat(5,minmax(0,1fr));align-items:center;justify-content:center;gap:6px;width:85%;max-width:480px}.kindy-count i{width:100%;aspect-ratio:1;border-radius:50%;background:#42a9ea;border:2px solid #207dba}.kindy-count img{width:100%;aspect-ratio:1;object-fit:contain}.kindy-zero{font-size:90px;font-weight:900;color:#2070aa}.kindy-sky{width:90%;height:90%;border-radius:13px;background:linear-gradient(#49b8f0,#baeaff)}.kindy-nav{display:flex;justify-content:space-between;gap:10px;margin:14px 0}.kindy-nav button,.kindy-hear{min-height:56px;border-radius:16px;border:1px solid #b9d6ec;background:#e9f6ff;font-size:24px;font-weight:850;color:#204b74;padding:10px 20px;touch-action:manipulation}.kindy-hear{background:#ffd14f;border-color:#f1ac32;font-size:30px;width:100%;color:#193d5f}.kindy-nav button:disabled,.kindy-hear:disabled{opacity:.48}.kindy-credit{font-size:11px;color:#68768b;line-height:1.5;margin-top:12px}.kindy-credit a{color:#426c92}.kindy-status{min-height:27px;color:#28664a;font-weight:700;margin:10px 0}.kindy-gamechoices{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:10px;margin-top:20px}.kindy-gamechoices button{background:#fff7db;border:2px solid #f2d481;border-radius:16px;min-height:135px;padding:10px;color:#254064;font-weight:800;font-size:15px}.kindy-gamechoices span{font-size:42px;display:block;margin-bottom:12px}.kindy-gameboard{position:relative;display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1fr);gap:48px;max-width:630px;margin:12px auto}.kindy-gameboard canvas{position:absolute;inset:0;width:100%;height:100%;pointer-events:none;z-index:2}.kindy-gamecol{display:grid;gap:9px}.kindy-match{position:relative;z-index:1;width:100%;background:#fff;border:2px solid #c6e1f3;border-radius:17px;min-height:85px;height:clamp(86px,19vw,138px);padding:7px;display:grid;place-items:center;color:#22659c;font-size:clamp(31px,8vw,55px);overflow:hidden;touch-action:manipulation}.kindy-match .kindy-pic{width:100%;height:100%;max-height:100%}.kindy-match img{height:100%;object-fit:contain}.kindy-match.selected{border:4px solid #eea526;background:#fff5d0}.kindy-match.matched{border:3px solid #46bd83;background:#eaffef}.kindy-match.matched::before{content:"✓";position:absolute;z-index:3;top:3px;right:7px;background:#35ac70;color:white;border-radius:50%;width:24px;height:24px;font-size:18px;line-height:24px}.kindy-memory{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:10px;margin:15px auto}.kindy-memory button{aspect-ratio:1;min-width:0;border-radius:15px;border:2px solid #a8cae8;background:#dcefff;display:grid;place-items:center;color:#3183ba;font-size:clamp(27px,8vw,50px);overflow:hidden;padding:5px}.kindy-memory button.open{background:#fff}.kindy-memory button.open .kindy-pic{width:100%;height:100%}.kindy-memory button.done{border-color:#5abf86;background:#edffef}.kindy-memory button.done::after{content:"✓";color:#2a9860;font-size:18px;position:absolute;right:6px;top:3px}.kindy-memory button{position:relative}.kindy-empty{padding:25px;text-align:center;color:#755c3a}.kindy-lesson-icon{display:grid;place-items:center;background:#fff0cf;border-radius:14px;width:52px;height:52px;color:#925929;font-size:26px}.kindy-pic .kindy-count{max-height:100%}.kindy-match .kindy-count{gap:2px}.kindy-match .kindy-letter{font-size:53px}.kindy-match .kindy-swatch{min-height:0}.kindy-match .kindy-shape{max-width:70px}.kindy-match .kindy-zero{font-size:50px}.kindy-gameboard canvas{pointer-events:none}.kindy-memory .kindy-letter{font-size:45px}@media(max-width:580px){.kindy-gamechoices{grid-template-columns:1fr}.kindy-gamechoices button{min-height:70px;display:flex;align-items:center;gap:14px;text-align:left}.kindy-gamechoices span{margin:0;font-size:34px}.kindy-folders,.kindy-decks{grid-template-columns:repeat(2,minmax(0,1fr));gap:9px}.kindy-folder,.kindy-deck{padding:13px}.kindy-deck strong{font-size:15px}.kindy-gameboard{gap:36px}.kindy-memory{grid-template-columns:repeat(3,minmax(0,1fr))}.kindy-study{padding:12px}.kindy-match{padding:4px;min-height:78px}}

.kindy-study .kindy-flash{height:clamp(240px,56vw,410px)!important;min-height:0!important;display:flex!important;align-items:center!important;justify-content:center!important;padding:56px 14px 14px!important;box-sizing:border-box!important}
.kindy-study .kindy-flash .kindy-pic{position:absolute!important;inset:54px 14px 14px!important;width:auto!important;height:auto!important;min-width:0!important;min-height:0!important;display:flex!important;align-items:center!important;justify-content:center!important;overflow:hidden!important}
.kindy-study .kindy-flash .kindy-pic>img{position:absolute!important;inset:0!important;display:block!important;width:100%!important;height:100%!important;max-width:100%!important;max-height:100%!important;object-fit:contain!important;object-position:center!important}
.kindy-study .kindy-flash .kindy-count{width:min(85%,360px);max-height:100%;gap:5px}
.kindy-match .kindy-pic,.kindy-memory button.open .kindy-pic{position:relative;min-height:0;min-width:0}
.kindy-match .kindy-pic>img,.kindy-memory .kindy-pic>img{position:absolute;inset:0;width:100%;height:100%;object-fit:contain;object-position:center}
.kindy-practice-locked{color:#725725}.kindy-game-submit{width:100%;margin-top:16px;min-height:56px;font-weight:800;font-size:19px}

/* Independent Kindy layout: contain the entire picture with balanced safety margins.
   No generic flash-card class, img box, intrinsic size or overflow can shift it. */
.kindy-study #kindyFlip.kindy-flash{
  --kindy-inset:clamp(42px,8vw,58px);
  position:relative!important;display:block!important;box-sizing:border-box!important;
  width:100%!important;height:clamp(236px,59vw,410px)!important;
  min-height:0!important;max-height:none!important;margin:0!important;padding:0!important;
  border:2px solid #c8e3f5;border-radius:24px;background:#fff;overflow:hidden;
  appearance:none;-webkit-appearance:none;transform:none!important;
}
.kindy-study #kindyFlip.kindy-flash.is-word{background:#e9f5ff;display:grid!important;place-items:center!important;padding:var(--kindy-inset) 12px!important}
.kindy-study #kindyFlip.kindy-flash>#kindyArt{
  position:absolute!important;inset:var(--kindy-inset) 11%!important;
  display:flex!important;align-items:center!important;justify-content:center!important;
  margin:0!important;padding:0!important;width:auto!important;height:auto!important;
  min-width:0!important;min-height:0!important;max-width:none!important;max-height:none!important;
  transform:none!important;box-sizing:border-box!important;overflow:hidden!important;
}
.kindy-study #kindyArt.kindy-real-photo{
  background-size:contain!important;background-position:50% 50%!important;
  background-repeat:no-repeat!important;background-color:transparent!important;
}
.kindy-study #kindyArt .kindy-count{width:min(100%,320px)!important;max-height:100%;margin:auto;grid-template-columns:repeat(5,minmax(0,1fr));place-items:center}
.kindy-study #kindyArt .kindy-count img,.kindy-study #kindyArt .kindy-count i{
  display:block;position:static!important;inset:auto!important;transform:none!important;
  width:100%!important;height:auto!important;max-width:46px!important;max-height:46px!important;
  aspect-ratio:1;object-fit:contain!important;
}
.kindy-study #kindyArt .kindy-letter{font-size:clamp(48px,13vw,112px)}
.kindy-study #kindyFlip::after{top:7px;right:10px;z-index:3;pointer-events:none}
`;document.head.append(css);
const v='20261226-kindy-photo1',loads=new Map();
function loadJS(file){if(!file)return Promise.resolve();if(!loads.has(file)){const p=new Promise((resolve,reject)=>{const tag=document.createElement('script');tag.src=file+'?v='+(file.startsWith('kindy-photo-')?'20261226-kindy-photo4':v);tag.onload=resolve;tag.onerror=()=>{tag.remove();reject(new Error('Không tải được '+file))};document.head.append(tag)});loads.set(file,p);p.catch(()=>loads.delete(file));}return loads.get(file)}
const opwPictures=new Map(opwDecks.flatMap(d=>d.flash).map(f=>[lower(f.word),f.image]));
const asKey=new Map(Object.keys(window.AS_FLASH_INDEX||{}).map(k=>[lower(k),k]));
async function existingAsset(w){let key=asKey.get(lower(w))||asKey.get(spellAliases[lower(w)]);if(!key)return {};return asGetAsset(key).catch(()=>({}))}
function countInfo(w){const m=lower(w).match(/^(one|two|three|four|five|six|seven|eight|nine|ten) (.+)$/);if(!m)return null;const nouns={bananas:'banana',cakes:'cake',dogs:'dog',eggs:'egg',books:'book',pens:'pen',pencils:'pencil',cars:'car',balls:'ball'};return{n:nums.indexOf(m[1]),word:nouns[m[2]]||m[2],number:m[1],plural:m[2]}}
const pictures=new Map();
async function picture(w){const k=lower(w);if(pictures.has(w))return pictures.get(w);const p=(async()=>{if(nums.includes(k))return{kind:'count',n:nums.indexOf(k)};if(colors[k])return{kind:'color',color:colors[k]};if(shapes.includes(k))return{kind:'shape',shape:k};if(/^[a-z]$/.test(k))return{kind:'letter',word:w};if(k==='clear')return{kind:'sky'};const count=countInfo(w);if(count)return{kind:'many',n:count.n,pic:await picture(count.word)};
 const a=photoAliases[k]||k, file=D.artIndex[a]||D.artIndex[k];if(file){try{await loadJS(file);const src=window.HALI_KINDY_ART?.[a]||window.HALI_KINDY_ART?.[k];if(src)return{kind:'image',src,photo:true}}catch(_){}}
 const r=await existingAsset(w);if(r.pic?.src)return{kind:'image',src:r.pic.src,credit:r.pic};const src=opwPictures.get(k)||opwPictures.get(a);return src?{kind:'image',src}:{kind:'missing'};
 })();pictures.set(w,p);return p}
function picHtml(p){if(!p)return '<span aria-hidden="true">⏳</span>';switch(p.kind){case'image':return '<img draggable="false" alt="Hình minh họa" src="'+safe(p.src)+'">';case'letter':return '<span class="kindy-letter">'+safe(p.word)+'</span>';case'color':return '<span class="kindy-swatch" style="--swatch:'+safe(p.color)+'"></span>';case'shape':return '<span class="kindy-shape '+safe(p.shape)+'"></span>';case'sky':return '<span class="kindy-sky"></span>';case'count':return p.n?'<span class="kindy-count">'+Array.from({length:p.n},()=>'<i></i>').join('')+'</span>':'<span class="kindy-zero">0</span>';case'many':return '<span class="kindy-count">'+Array.from({length:p.n},()=>picHtml(p.pic)).join('')+'</span>';default:return '<span class="kindy-empty" aria-label="Chưa có hình">—</span>'}}
const audioCache=new Map();
async function native(w){const k=lower(w);if(audioCache.has(k))return audioCache.get(k);const promise=(async()=>{const op=window.OPW1_AUDIO?.[w]||window.OPW1_AUDIO?.[k];if(op?.src)return[op];const existing=await existingAsset(w);if(existing.audio?.src)return[existing.audio];const alias=spellAliases[k]||k;const file=D.audioIndex[k]||D.audioIndex[alias];if(file){try{await loadJS(file);const rec=window.HALI_KINDY_AUDIO?.[k]||window.HALI_KINDY_AUDIO?.[alias];if(rec?.src)return[rec]}catch(_){}}
 const remote=D.remoteAudio[k]||D.remoteAudio[alias];if(remote?.src)return[remote];
 const c=countInfo(w),compound={'toy box':['toy','box'],'toy shop':['toy','shop'],'fire fighter':['fire','fighter']};const partsList=c?[c.number,c.plural]:compound[k];if(partsList){const parts=await Promise.all(partsList.map(native));if(parts.every(a=>a.length))return parts.flat()}
 return[]})();audioCache.set(k,promise);return promise}
function credit(el,records){if(!el)return;el.textContent='';records.forEach((r,i)=>{if(i)el.append(document.createTextNode(' · '));asCredit(el,r)})}
function stop(){playSerial++;stopOpwAudio()}
function play(records,status){stop();const tick=playSerial;if(!records?.length){if(status)status.textContent='Chưa có bản thu người bản ngữ.';return}
 let i=0;const next=()=>{if(playSerial!==tick||!(current==='flashcards'||(current==='quiz'&&isTask(active))))return;if(i===records.length){if(status)status.textContent='';return}const rec=records[i++];const player=new Audio(rec.src);opwPlayer=player;player.volume=1;let failed=false;const fail=()=>{if(failed||playSerial!==tick)return;failed=true;if(rec.fallback&&player.src!==rec.fallback){player.src=rec.fallback;player.play().catch(()=>{if(status)status.textContent='Không phát được bản thu. Em thử lại nhé.'});return}if(status)status.textContent='Không phát được bản thu. Em thử lại nhé.'};player.onplaying=()=>{if(status)status.textContent='🔊'};player.onended=next;player.onerror=fail;player.play().catch(fail)};next()}
const can=id=>isKindy(id)&&(isStaff()?isAdmin()||cloud.classes.some(c=>c.active&&!c.archived&&c.program===level(id).title&&canManage(c.id)):window.haliCodeMember?.()?.cat===id);
function requireAccess(id){if(can(id))return true;toast(isStaff()?'Giáo viên chỉ được mở chương trình của lớp được phân công.':window.haliCodeMember?.()?'Học liệu không thuộc lớp của em.':'Em hãy đăng nhập bằng mã học sinh của lớp.');if(!isStaff()&&!window.haliCodeMember?.())route('haliStudentLogin');else route('library');return false}
function rootCard(){return '<button type="button" class="cam-root-card" data-kindy-nav="kindy"><span class="cam-cover kindy-root-cover" style="background-image:url(\''+safe(D.cover)+'\')" aria-hidden="true"></span><span class="cam-root-copy"><strong>Kindy</strong><small>Super Safari 1 · Super Safari 2</small><span class="cam-open">Mở thư mục →</span></span></button>'}
function levelCard(l){return '<button type="button" class="cam-root-card" data-kindy-nav="'+l.id+'"><span class="cam-cover kindy-root-cover" style="background-image:url(\''+safe(D.cover)+'\')"><span class="kindy-cover-badge">'+safe(l.title)+'</span></span><span class="cam-root-copy"><strong>'+safe(l.title)+'</strong><small>'+l.decks.length+' Unit · Luyện tập</small><span class="cam-open">Mở thư mục →</span></span></button>'}
const oldGroups=courseGroups;courseGroups=function(){const q=camNormalized(query.trim()),matches=l=>!q||camNormalized(l.title+' '+l.decks.map(d=>d.title+' '+d.words.join(' ')).join(' ')+' Kindy Tiếng Anh mầm non').includes(q);if(selectedCourse==='all'){const h=oldGroups();if(!levels.some(matches))return h;return h.includes('cam-root-grid')?h.replace(/<\/div>\s*$/,rootCard()+'</div>'):'<div class="cam-root-grid">'+rootCard()+'</div>'}if(selectedCourse==='kindy')return '<div class="cam-root-grid">'+levels.filter(matches).map(levelCard).join('')+'</div>';if(isKindy(selectedCourse))return '<div class="kindy-folders"><button class="kindy-folder" data-kindy-section="vocab"><span aria-hidden="true">🖼️</span><strong>Từ vựng</strong><small>Flashcards · Nghe phát âm</small></button><button class="kindy-folder" data-kindy-section="practice"><span aria-hidden="true">🧩</span><strong>Luyện tập</strong><small>'+(isStaff()?'Nghe nối hình · Nối bóng · Tìm cặp':'🔒 Chỉ làm bài giáo viên giao')+'</small></button></div>';return oldGroups()};
const oldTabs=gradeTabs;gradeTabs=function(){let h=oldTabs();if(isKindyRoot())h=h.replace('class="class-tab active" data-select-course="all" aria-pressed="true"','class="class-tab " data-select-course="all" aria-pressed="false"');const btn='<button type="button" class="class-tab '+(isKindyRoot()?'active':'')+'" data-kindy-nav="kindy" aria-pressed="'+isKindyRoot()+'">Kindy</button>';h=h.replace('</div>',btn+'</div>');if(isKindy(selectedCourse))h+='<nav class="cam-breadcrumb"><button class="cam-crumb-button" data-kindy-nav="kindy">Kindy</button><span>/</span><span aria-current="page">'+safe(level(selectedCourse).title)+'</span></nav>';return h};
const oldLibrary=library;library=function(){oldLibrary();if(isKindyRoot()){const h=app.querySelector('.library-searchbar h2'),p=app.querySelector('.library-searchbar p'),input=app.querySelector('#search');if(h)h.textContent=isKindy(selectedCourse)?level(selectedCourse).title:'Kindy · Tiếng Anh mầm non';if(p)p.textContent=isKindy(selectedCourse)?'Chọn Từ vựng hoặc Luyện tập.':'Chọn giáo trình.';if(input)input.placeholder='Tìm giáo trình, Unit...'}};
function nav(id){if(id!=='kindy'&&!isKindy(id))return;stop();state=null;active=null;selectedCourse=id;if(isKindy(id))courseId=id;query='';selectedMode='vocab';route('library')}
function showSection(mode){if(!requireAccess(courseId))return;if(mode==='practice'&&!isStaff())return lockedPractice();state=null;active=null;kindySection=mode;selectedMode='vocab';route('category')}
function sectionHTML(){const l=level(courseId);if(!l)return;if(!requireAccess(courseId))return;if(kindySection==='practice'&&!isStaff())return lockedPractice();app.innerHTML='<button class="back" data-kindy-nav="'+l.id+'">‹ '+safe(l.title)+'</button><section class="course-heading" style="--tint:#fff0c5;--accent:#805324"><span class="course-symbol">'+(l.id==='kindy1'?'1':'2')+'</span><div><h1>'+safe(kindySection==='vocab'?'Từ vựng':'Luyện tập')+'</h1><p>'+safe(l.title)+'</p></div></section><div class="kindy-decks" data-protected-material>'+l.decks.map((d,i)=>'<button class="kindy-deck" data-kindy-deck="'+i+'"><span aria-hidden="true">'+(kindySection==='vocab'?'🖼️':'🧩')+'</span><strong>'+safe(d.title)+'</strong><small>'+d.words.length+' từ'+(kindySection==='practice'?' · 3 trò chơi':'')+'</small></button>').join('')+'</div>'}
const oldCategory=category;category=function(){if(isKindy(courseId))return sectionHTML();return oldCategory()};
function deck(){return level(state.id)?.decks[state.index]}
function openDeck(index){if(!requireAccess(courseId))return;const d=level(courseId)?.decks[index];if(!d)return;if(kindySection==='practice'){if(!isStaff())return lockedPractice();return practiceUnit(index);}stop();state={id:courseId,index,at:0,word:false,section:kindySection,game:null};active={kindy:true,cat:courseId,title:d.title,section:'vocab',flash:d.words.map(word=>({word}))};route('flashcards')}
function back(){stop();active=null;state=null;route('category')}
const studyShell=(body,title=deck().title)=>'<button class="back" data-kindy-back>‹ '+safe(kindySection==='practice'?'Luyện tập':'Từ vựng')+'</button><section class="kindy-study" data-protected-material><h1>'+safe(title)+'</h1>'+body+'</section>';
function flash(){const d=deck(),w=d.words[state.at],t=++serial;const word=state.word;
 app.innerHTML=studyShell('<div class="kindy-progress" aria-label="Tiến độ"><span style="width:'+((state.at+1)/d.words.length*100)+'%"></span></div><button class="kindy-flash '+(word?'is-word':'')+'" id="kindyFlip" aria-label="Lật thẻ">'+(word?'<strong lang="en">'+safe(w)+'</strong>':'<span class="kindy-pic" id="kindyArt">⏳</span>')+'</button><div class="kindy-nav"><button id="kindyPrev" aria-label="Thẻ trước" '+(state.at?'':'disabled')+'>←</button><span style="align-self:center;font-weight:800;color:#537192">'+(state.at+1)+' / '+d.words.length+'</span><button id="kindyNext" aria-label="Thẻ tiếp theo">→</button></div><button class="kindy-hear" id="kindyHear" aria-label="Nghe phát âm" disabled>🔊</button><div class="kindy-status" id="kindyStatus" aria-live="polite"></div><div class="kindy-credit" id="kindyCredits"></div>');
 app.querySelector('#kindyFlip').onclick=()=>{stop();state.word=!state.word;flash()};app.querySelector('#kindyPrev').onclick=()=>{if(state.at){stop();state.at--;state.word=false;flash()}};app.querySelector('#kindyNext').onclick=()=>{stop();state.at=(state.at+1)%d.words.length;state.word=false;flash()};
 Promise.all([picture(w),native(w)]).then(([p,a])=>{if(serial!==t||current!=='flashcards'||!state)return;const art=app.querySelector('#kindyArt');if(art){if(p.kind==='image'){art.textContent='';art.classList.add('kindy-real-photo');art.style.backgroundImage='url('+JSON.stringify(p.src)+')';art.setAttribute('role','img');art.setAttribute('aria-label','Hình minh họa');}else{art.classList.remove('kindy-real-photo');art.style.backgroundImage='none';art.innerHTML=picHtml(p);}}const hear=app.querySelector('#kindyHear'),status=app.querySelector('#kindyStatus'),credits=app.querySelector('#kindyCredits');if(a.length){hear.disabled=false;hear.onclick=()=>play(a,status);credit(credits,a)}else status.textContent='Chưa có bản thu phù hợp.';if(p.credit){credits.append(document.createTextNode(' · Ảnh: '));asCredit(credits,p.credit)}}).catch(()=>{const st=app.querySelector('#kindyStatus');if(st)st.textContent='Không tải được tài liệu. Hãy thử lại.'});
}
const shuffle=a=>{let b=[...a];for(let i=b.length-1;i>0;i--){let j=Math.floor(Math.random()*(i+1));[b[i],b[j]]=[b[j],b[i]]}return b};
async function shadow(p){if(!p)return null;if(p.kind==='shape'){let c=document.createElement('canvas');c.width=c.height=160;let x=c.getContext('2d');x.fillStyle='#24364e';x.beginPath();if(p.shape==='circle')x.arc(80,80,54,0,Math.PI*2);else if(p.shape==='triangle'){x.moveTo(80,15);x.lineTo(145,143);x.lineTo(15,143);x.closePath()}else if(p.shape==='rectangle')x.rect(13,46,134,68);else x.rect(25,25,110,110);x.fill();return c.toDataURL()}if(p.kind!=='image')return null;
 try{const im=new Image();im.src=p.src;await im.decode();const c=document.createElement('canvas');c.width=c.height=160;const ctx=c.getContext('2d',{willReadFrequently:true});const scale=Math.min(160/im.width,160/im.height),w=im.width*scale,h=im.height*scale;ctx.fillStyle='#fff';ctx.fillRect(0,0,160,160);ctx.drawImage(im,(160-w)/2,(160-h)/2,w,h);const raw=ctx.getImageData(0,0,160,160),d=raw.data,N=160*160,seen=new Uint8Array(N),queue=[];function push(i){if(i<0||i>=N||seen[i])return;const o=i*4,mi=Math.min(d[o],d[o+1],d[o+2]),ma=Math.max(d[o],d[o+1],d[o+2]);if(d[o+3]<35||(mi>190&&ma-mi<35)){seen[i]=1;queue.push(i)}}for(let k=0;k<160;k++){push(k);push(N-160+k);push(k*160);push(k*160+159)}for(let q=0;q<queue.length;q++){const i=queue[q];if(i%160>0)push(i-1);if(i%160<159)push(i+1);push(i-160);push(i+160)}const coverage=1-queue.length/N;if(coverage>.78||coverage<.04)return null;for(let k=0;k<N;k++){const o=k*4;d[o]=36;d[o+1]=54;d[o+2]=78;d[o+3]=seen[k]?0:255}ctx.putImageData(raw,0,0);return c.toDataURL()}catch(_){return null}}
function gameFrame(html){if(state?.assigned){
 const w=state.w;
 app.innerHTML='<section class="kindy-study" data-protected-material><h1>'+safe(gameNames[state.game])+'</h1><p>'+safe(w.unit)+'</p><div class="kindy-status" id="kindyGameStatus" aria-live="polite"></div>'+html+'<button type="button" class="btn yellow kindy-game-submit" id="submit" disabled>'+(w.preview?'Xem kết quả thử':'Nộp bài cho giáo viên')+'</button></section>';
 const b=app.querySelector('#submit');b.onclick=()=>{if(!taskDone()||!eligibleTask(w)||(!w.preview&&!haliIntegrity?.running))return;if(!w.preview&&deadlineExpired(w))return closeExpiredTask();stop();draft.checked[0]=true;submit();};refreshTaskSubmit();return;
 }app.innerHTML=studyShell('<div class="kindy-status" id="kindyGameStatus" aria-live="polite"></div>'+html+'<div class="kindy-nav"><button data-kindy-gameback aria-label="Chọn trò chơi khác">←</button><button data-kindy-repeat aria-label="Chơi lại">↻</button></div>');}
function matchGame(){const r=state.run,m=state.game;gameFrame('<div class="kindy-gameboard" id="kindyBoard"><canvas id="kindyLines"></canvas><div class="kindy-gamecol">'+r.items.map((a,i)=>'<button class="kindy-match" data-kindy-left="'+i+'" aria-label="Chọn hình '+(i+1)+'"><span class="kindy-pic">'+picHtml(a.p)+'</span></button>').join('')+'</div><div class="kindy-gamecol">'+r.right.map((i,j)=>'<button class="kindy-match" data-kindy-right="'+i+'" aria-label="'+(m==='audio'?'Nghe âm thanh ':'Chọn bóng ')+(j+1)+'">'+(m==='audio'?'🔊':'<span class="kindy-pic"><img draggable="false" alt="Bóng hình" src="'+safe(r.items[i].b)+'"></span>')+'</button>').join('')+'</div></div><div class="kindy-credit" id="kindyGameCredit"></div>');
 const board=app.querySelector('#kindyBoard');if(m==='audio')credit(app.querySelector('#kindyGameCredit'),r.items.flatMap(a=>a.a));
 const redraw=()=>{if(!board.isConnected)return;const canvas=app.querySelector('#kindyLines'),rect=board.getBoundingClientRect(),dpr=Math.min(2,window.devicePixelRatio||1);canvas.width=rect.width*dpr;canvas.height=rect.height*dpr;let c=canvas.getContext('2d');c.scale(dpr,dpr);c.lineWidth=4;c.lineCap='round';c.strokeStyle='#45ba7e';for(const i of r.matched){let l=board.querySelector('[data-kindy-left="'+i+'"]').getBoundingClientRect(),rr=board.querySelector('[data-kindy-right="'+i+'"]').getBoundingClientRect();c.beginPath();c.moveTo(l.right-rect.left,l.top+l.height/2-rect.top);c.lineTo(rr.left-rect.left,rr.top+rr.height/2-rect.top);c.stroke()}};
 const drawState=()=>{if(!board.isConnected)return;for(const b of board.querySelectorAll('.kindy-match')){let s=b.hasAttribute('data-kindy-left')?'left':'right',i=+(b.dataset.kindyLeft??b.dataset.kindyRight);b.classList.toggle('matched',r.matched.has(i));b.classList.toggle('selected',r.selected?.side===s&&r.selected.i===i);b.disabled=r.matched.has(i)}redraw()};r.redraw=drawState;
 board.addEventListener('click',e=>{const b=e.target.closest('[data-kindy-left],[data-kindy-right]');if(!b)return;const side=b.hasAttribute('data-kindy-left')?'left':'right',i=+(b.dataset.kindyLeft??b.dataset.kindyRight);if(r.matched.has(i))return;const status=app.querySelector('#kindyGameStatus');if(m==='audio'&&side==='right')play(r.items[i].a,status);if(r.selected&&r.selected.side!==side){if(state.assigned){const target=side==='right'?i:r.selected.i,choice=side==='left'?i:r.selected.i;if(!draft.answers[0][target])draft.answers[0][target]=r.items[choice].w;}if(r.selected.i===i){r.matched.add(i);status.textContent=r.matched.size===r.items.length?'🌟 🎉':'✓';if(r.matched.size===r.items.length)stop()}else status.textContent='↻ Thử lại';r.selected=null}else r.selected={side,i};drawState();if(state.assigned)refreshTaskSubmit()});drawState();if('ResizeObserver'in window){const o=new ResizeObserver(()=>{if(!board.isConnected)o.disconnect();else redraw()});o.observe(board)}}
function memory(){const r=state.run;gameFrame('<div class="kindy-memory" id="kindyMemory">'+r.tiles.map((i,j)=>'<button data-memory="'+j+'" aria-label="Lật thẻ '+(j+1)+'">★</button>').join('')+'</div>');const box=app.querySelector('#kindyMemory'),status=app.querySelector('#kindyGameStatus');
 function draw(){if(!box.isConnected)return;box.querySelectorAll('button').forEach((b,j)=>{const open=r.revealed.includes(j)||r.done.has(j);b.className=(open?'open ':'')+(r.done.has(j)?'done':'');b.disabled=r.done.has(j);b.innerHTML=open?'<span class="kindy-pic">'+picHtml(r.items[r.tiles[j]].p)+'</span>':'★'})}
 box.onclick=e=>{const b=e.target.closest('[data-memory]');if(!b||r.busy)return;const j=+b.dataset.memory;if(r.done.has(j)||r.revealed.includes(j))return;r.revealed.push(j);draw();if(r.revealed.length===2){const[a,b]=r.revealed;if(r.tiles[a]===r.tiles[b]){r.done.add(a);r.done.add(b);if(state.assigned)draft.answers[0][r.tiles[a]]=r.items[r.tiles[a]].w;r.revealed=[];draw();if(state.assigned)refreshTaskSubmit();status.textContent=r.done.size===r.tiles.length?'🌟 🎉':'✓'}else{r.busy=true;setTimeout(()=>{if(!box.isConnected)return;r.revealed=[];r.busy=false;draw()},900)}}};draw()}

const gameNames={audio:'Nghe và nối hình',shadow:'Nối hình với bóng',memory:'Tìm hai hình giống nhau'};
const modes=['audio','shadow','memory'];
const isTask=w=>isKindy(w?.cat)&&modes.includes(w.stations?.[0]?.kindyGame);
const tasks=levels.flatMap(l=>l.decks.flatMap(d=>modes.map(mode=>({id:l.id+'-u'+d.unit+'-'+mode,cat:l.id,unit:'Unit '+d.unit,title:'Unit '+d.unit+' · '+gameNames[mode],section:'unit',stations:[{name:gameNames[mode],kindyGame:mode,questions:d.games[mode].map(w=>({q:gameNames[mode]+': '+w,a:w,type:'fill'}))}]}))));
for(const w of tasks)if(!worksheets.some(x=>x.id===w.id))worksheets.push(w);
const oldAssignmentSource=assignmentSource,oldAssignmentLabel=assignmentSourceLabel;
assignmentSource=function(w){return isTask(w)?'kindyPractice':oldAssignmentSource(w)};
assignmentSourceLabel=function(src){return src==='kindyPractice'?'Luyện tập Kindy':oldAssignmentLabel(src)};
function lockedPractice(){toast('Luyện tập chỉ mở khi giáo viên giao bài. Em vào Bài được giao nhé.');route(window.haliCodeMember?.()?'classInbox':'haliStudentLogin')}
function practiceUnit(index){
 if(!isStaff()||!requireAccess(courseId))return lockedPractice();
 const l=level(courseId),d=l.decks[index],cat=cats.find(c=>c.id===l.id),rows=tasks.filter(w=>w.cat===l.id&&w.unit==='Unit '+d.unit);
 app.innerHTML='<button class="back" data-kindy-section="practice">‹ Luyện tập</button><section class="course-heading"><div><h1>'+safe(d.title)+'</h1><p>'+safe(l.title)+'</p></div></section>'+asAssignmentList(cat,rows);
 // Use only the existing staff assignment flow. Preview is explicitly non-submitting.
 app.querySelectorAll('[data-start]').forEach(b=>{const id=b.dataset.start;delete b.dataset.start;b.dataset.kindyPreview=id;b.textContent='Xem thử →'});
 asWireAssignment(cat,rows);
}
function eligibleTask(w){
 if(!isTask(w))return false;
 if(w.preview)return isStaff()&&can(w.cat);
 const member=window.haliCodeMember?.();return !!(w.assigned&&member&&member.cat===w.cat&&member.classId===w.cid);
}
function denyTask(){stop();state=null;toast('Bài này chỉ dành cho học sinh được giáo viên giao và đăng nhập đúng lớp.');active=null;route(window.haliCodeMember?.()?'classInbox':isStaff()?'library':'haliStudentLogin')}
const baseKindyIntro=intro;
intro=function(){
 if(!isTask(active))return baseKindyIntro();
 if(!eligibleTask(active))return denyTask();
 baseKindyIntro();
 const f=app.querySelector('#begin'),ul=f?.querySelector('ul'),tag=app.querySelector('.intro .tag');
 if(tag)tag.textContent='Luyện tập Kindy · '+numQ(active)+' cặp';
 if(ul)ul.innerHTML='<li>Chạm vào hai hình phù hợp hoặc chạm biểu tượng loa để nghe.</li><li>Em có thể thử lại nếu nối chưa đúng. Chọn hết các cặp rồi bấm Nộp bài.</li>';
};
function previewTask(id){
 const w=tasks.find(x=>x.id===id);if(!w||!isStaff()||!can(w.cat))return;
 active={...w,assigned:true,preview:true,className:'Xem thử giáo viên'};
 draft={attempt:'kindy-preview:'+id,name:'Giáo viên',className:active.className,wid:id,answers:[w.stations[0].questions.map(()=> '')],checked:[false],started:Date.now()};station=0;
 state=null;route('quiz');
}
function taskDone(){
 const r=state?.run;if(!r)return false;return state.game==='memory'?r.done.size===r.tiles.length:r.matched.size===r.items.length;
}
function refreshTaskSubmit(){const b=app.querySelector('#submit');if(b)b.disabled=!taskDone()}
const baseKindyQuiz=quiz;
quiz=function(){
 const w=active;if(!isTask(w))return baseKindyQuiz();
 if(!eligibleTask(w))return denyTask();
 if(!w.preview&&!haliIntegrity?.running)return route('haliLocked');
 if(!w.preview&&deadlineExpired(w))return closeExpiredTask();
 app.classList.toggle('exam-protected',!w.preview);
 if(state?.assigned&&state.w===w&&state.run){return state.game==='memory'?memory():matchGame();}
 stop();state={assigned:true,w,id:w.cat,game:w.stations[0].kindyGame,run:null};loadAssignedGame();
};
async function loadAssignedGame(){
 const st=state,w=active,t=++serial;gameFrame('<div class="kindy-empty">Đang tải hình và âm thanh…</div>');
 try{
  const items=await Promise.all(w.stations[0].questions.map(async q=>{
   const word=q.a,p=await picture(word);if(p.kind==='missing')throw Error('Thiếu hình');
   if(st.game==='audio'){const a=await native(word);if(!a.length)throw Error('Thiếu âm thanh');return {w:word,p,a}}
   if(st.game==='shadow'){const b=await shadow(p);if(!b)throw Error('Thiếu bóng');return {w:word,p,b}}
   return {w:word,p};
  }));
  if(state!==st||active!==w||serial!==t||current!=='quiz')return;
  if(!w.preview&&(!haliIntegrity?.running||deadlineExpired(w)))return deadlineExpired(w)?closeExpiredTask():route('haliLocked');
  st.run={items,matched:new Set(),selected:null,pairs:[],revealed:[],busy:false};
  if(st.game==='memory'){st.run.tiles=shuffle(items.flatMap((_,i)=>[i,i]));st.run.done=new Set();memory();}
  else{st.run.right=shuffle(items.map((_,i)=>i));matchGame();}
 }catch(e){if(state===st&&active===w&&serial===t&&current==='quiz'){gameFrame('<p class="kindy-empty">Chưa tải được dữ liệu trò chơi. Bấm thử lại nhé.</p><button type="button" class="btn light" id="kindyRetry">Thử lại</button>');app.querySelector('#kindyRetry').onclick=loadAssignedGame;}}
}

const oldFlash=flashcards;flashcards=function(){if(!active?.kindy)return oldFlash();if(!state||!requireAccess(state.id))return;if(state.section==='vocab')return flash();return lockedPractice()};
document.addEventListener('click',e=>{const b=e.target.closest('[data-kindy-nav],[data-kindy-section],[data-kindy-deck],[data-kindy-back],[data-kindy-game],[data-kindy-gameback],[data-kindy-repeat],[data-kindy-preview]');if(!b)return;e.preventDefault();e.stopImmediatePropagation();
 if(b.dataset.kindyNav!==undefined)return nav(b.dataset.kindyNav);
 if(b.dataset.kindySection!==undefined)return showSection(b.dataset.kindySection);
 if(b.dataset.kindyDeck!==undefined)return openDeck(+b.dataset.kindyDeck);
 if(b.hasAttribute('data-kindy-back'))return back();
 if(b.dataset.kindyPreview!==undefined)return previewTask(b.dataset.kindyPreview);
 if(b.dataset.kindyGame!==undefined)return lockedPractice();
 if(b.hasAttribute('data-kindy-gameback'))return lockedPractice()
 if(b.hasAttribute('data-kindy-repeat'))return lockedPractice();
},true);
const priorRoute=route;route=function(page){if((current==='flashcards'&&active?.kindy&&page!=='flashcards')||(current==='quiz'&&state?.assigned&&page!=='quiz')){stop();serial++;state=null}return priorRoute(page)};
if(current==='library')library();
})();

