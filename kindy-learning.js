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

.kindy-gameboard .kindy-match{touch-action:none;user-select:none;-webkit-user-select:none}
@media(max-width:480px){.kindy-gameboard .kindy-match{height:clamp(70px,18vw,100px);min-height:70px}.kindy-gameboard .kindy-gamecol{gap:7px}}
.kindy-round-progress{font-weight:850;text-align:center;color:#537192;padding:6px}
.kindy-round-board{max-width:560px;margin:auto;display:grid;gap:12px;justify-items:center}
.kindy-round-audio{height:66px;width:min(100%,250px);border:2px solid #e6ae35;background:#ffd95c;border-radius:18px;font-size:34px;cursor:pointer}
.kindy-round-options{width:100%;display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:10px}
.kindy-round-choice,.kindy-bin,.kindy-round-reference{position:relative;width:100%;height:clamp(105px,25vw,148px);border:2px solid #c6e1f3;background:#fff;border-radius:18px;display:grid;place-items:center;padding:9px;box-sizing:border-box;overflow:hidden}
.kindy-round-choice,.kindy-bin{touch-action:none;user-select:none;-webkit-user-select:none;cursor:pointer}
.kindy-round-choice:disabled{opacity:.6;cursor:default}
.kindy-round-choice .kindy-pic,.kindy-round-reference .kindy-pic{position:relative;width:100%;height:100%;min-width:0;min-height:0}
.kindy-round-choice .kindy-pic>img,.kindy-round-reference .kindy-pic>img{position:absolute;inset:0;width:100%;height:100%;object-fit:contain;object-position:center}
.kindy-round-choice .kindy-count,.kindy-round-reference .kindy-count{max-width:100%;max-height:100%;gap:2px}
.kindy-round-choice .kindy-count img,.kindy-round-reference .kindy-count img{position:static!important;width:100%;height:auto;max-height:32px;object-fit:contain}
.kindy-round-reference,.kindy-sort-source{width:min(100%,175px);border-color:#f1bb4c;background:#fff9e7}
.kindy-round-arrow{font-size:28px;line-height:1;color:#377498;font-weight:900}
.kindy-bin{font-size:clamp(44px,11vw,72px);background:#eaf6fc;border:2px dashed #78bde0}
.kindy-bin.kindy-drop-hover{background:#e5fbe7;border-color:#37a86b;transform:scale(1.025)}
.kindy-drop-zone{height:96px;max-width:260px}.kindy-drop-zone>.kindy-pic{position:relative;width:100%;height:100%;min-width:0;min-height:0}.kindy-drop-zone>.kindy-pic>img{position:absolute;inset:0;width:100%;height:100%;object-fit:contain;object-position:center}
.kindy-drag-ghost{position:fixed!important;width:92px!important;height:92px!important;z-index:20000!important;pointer-events:none!important;transform:translate(-50%,-50%);opacity:.88;box-shadow:0 7px 22px #132b4355}
.kindy-success{text-align:center;font-size:clamp(40px,10vw,80px);padding:25px}
.kindy-numeral{font-size:clamp(36px,10vw,62px);font-weight:900;color:#1d5c97}
.kindy-match .kindy-count img{position:static!important;width:100%;height:auto;max-height:44px;object-fit:contain}.kindy-match .kindy-count{grid-template-columns:repeat(3,minmax(0,1fr));width:min(100%,180px);place-items:center;justify-content:center}.kindy-match .kindy-count>*{max-width:44px}@media(max-width:480px){.kindy-match .kindy-count img{max-height:26px}.kindy-match .kindy-count{max-width:98px;gap:2px}}
.kindy-match .kindy-count{max-width:100%;max-height:100%}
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
const oldGroups=courseGroups;courseGroups=function(){const q=camNormalized(query.trim()),matches=l=>!q||camNormalized(l.title+' '+l.decks.map(d=>d.title+' '+d.words.join(' ')).join(' ')+' Kindy Tiếng Anh mầm non').includes(q);if(selectedCourse==='all'){const h=oldGroups();if(!levels.some(matches))return h;return h.includes('cam-root-grid')?h.replace(/<\/div>\s*$/,rootCard()+'</div>'):'<div class="cam-root-grid">'+rootCard()+'</div>'}if(selectedCourse==='kindy')return '<div class="cam-root-grid">'+levels.filter(matches).map(levelCard).join('')+'</div>';if(isKindy(selectedCourse))return '<div class="kindy-folders"><button class="kindy-folder" data-kindy-section="vocab"><span aria-hidden="true">🖼️</span><strong>Từ vựng</strong><small>Flashcards · Nghe phát âm</small></button><button class="kindy-folder" data-kindy-section="practice"><span aria-hidden="true">🧩</span><strong>Luyện tập</strong><small>'+(isStaff()?'6 hoạt động theo chủ đề mỗi Unit':'🔒 Chỉ làm bài giáo viên giao')+'</small></button></div>';return oldGroups()};
const oldTabs=gradeTabs;gradeTabs=function(){let h=oldTabs();if(isKindyRoot())h=h.replace('class="class-tab active" data-select-course="all" aria-pressed="true"','class="class-tab " data-select-course="all" aria-pressed="false"');const btn='<button type="button" class="class-tab '+(isKindyRoot()?'active':'')+'" data-kindy-nav="kindy" aria-pressed="'+isKindyRoot()+'">Kindy</button>';h=h.replace('</div>',btn+'</div>');if(isKindy(selectedCourse))h+='<nav class="cam-breadcrumb"><button class="cam-crumb-button" data-kindy-nav="kindy">Kindy</button><span>/</span><span aria-current="page">'+safe(level(selectedCourse).title)+'</span></nav>';return h};
const oldLibrary=library;library=function(){oldLibrary();if(isKindyRoot()){const h=app.querySelector('.library-searchbar h2'),p=app.querySelector('.library-searchbar p'),input=app.querySelector('#search');if(h)h.textContent=isKindy(selectedCourse)?level(selectedCourse).title:'Kindy · Tiếng Anh mầm non';if(p)p.textContent=isKindy(selectedCourse)?'Chọn Từ vựng hoặc Luyện tập.':'Chọn giáo trình.';if(input)input.placeholder='Tìm giáo trình, Unit...'}};
function nav(id){if(id!=='kindy'&&!isKindy(id))return;stop();state=null;active=null;selectedCourse=id;if(isKindy(id))courseId=id;query='';selectedMode='vocab';route('library')}
function showSection(mode){if(!requireAccess(courseId))return;if(mode==='practice'&&!isStaff())return lockedPractice();state=null;active=null;kindySection=mode;selectedMode='vocab';route('category')}
function sectionHTML(){const l=level(courseId);if(!l)return;if(!requireAccess(courseId))return;if(kindySection==='practice'&&!isStaff())return lockedPractice();app.innerHTML='<button class="back" data-kindy-nav="'+l.id+'">‹ '+safe(l.title)+'</button><section class="course-heading" style="--tint:#fff0c5;--accent:#805324"><span class="course-symbol">'+(l.id==='kindy1'?'1':'2')+'</span><div><h1>'+safe(kindySection==='vocab'?'Từ vựng':'Luyện tập')+'</h1><p>'+safe(l.title)+'</p></div></section><div class="kindy-decks" data-protected-material>'+l.decks.map((d,i)=>'<button class="kindy-deck" data-kindy-deck="'+i+'"><span aria-hidden="true">'+(kindySection==='vocab'?'🖼️':'🧩')+'</span><strong>'+safe(d.title)+'</strong><small>'+d.words.length+' từ'+(kindySection==='practice'?' · 6 trò chơi':'')+'</small></button>').join('')+'</div>'}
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
 app.innerHTML='<section class="kindy-study" data-protected-material><h1>'+safe(taskTitle(w))+'</h1><p>'+safe(w.unit)+'</p><div class="kindy-status" id="kindyGameStatus" aria-live="polite"></div>'+html+'<button type="button" class="btn yellow kindy-game-submit" id="submit" disabled>'+(w.preview?'Xem kết quả thử':'Nộp bài cho giáo viên')+'</button></section>';
 const b=app.querySelector('#submit');b.onclick=()=>{if(!taskDone()||!eligibleTask(w)||(!w.preview&&!haliIntegrity?.running))return;if(!w.preview&&deadlineExpired(w))return closeExpiredTask();stop();draft.checked[0]=true;submit();};refreshTaskSubmit();return;
 }app.innerHTML=studyShell('<div class="kindy-status" id="kindyGameStatus" aria-live="polite"></div>'+html+'<div class="kindy-nav"><button data-kindy-gameback aria-label="Chọn trò chơi khác">←</button><button data-kindy-repeat aria-label="Chơi lại">↻</button></div>');}
function matchGame(){const r=state.run,m=state.game;gameFrame('<div class="kindy-gameboard" id="kindyBoard"><canvas id="kindyLines"></canvas><div class="kindy-gamecol">'+r.items.map((a,i)=>'<button class="kindy-match" data-kindy-left="'+i+'" aria-label="Chọn hình '+(i+1)+'">'+(m==='count'?'<strong class="kindy-numeral">'+(countInfo(a.w)?.n??nums.indexOf(a.w))+'</strong>':'<span class="kindy-pic">'+picHtml(a.p)+'</span>')+'</button>').join('')+'</div><div class="kindy-gamecol">'+r.right.map((i,j)=>'<button class="kindy-match" data-kindy-right="'+i+'" aria-label="'+(m==='audio'?'Nghe âm thanh ':m==='count'?'Chọn nhóm số lượng ':'Chọn bóng ')+(j+1)+'">'+(m==='audio'?'🔊':m==='count'?'<span class="kindy-pic">'+picHtml(r.items[i].p)+'</span>':'<span class="kindy-pic"><img draggable="false" alt="Bóng hình" src="'+safe(r.items[i].b)+'"></span>')+'</button>').join('')+'</div></div><div class="kindy-credit" id="kindyGameCredit"></div>');
 const board=app.querySelector('#kindyBoard');let trace=null;if(m==='audio')credit(app.querySelector('#kindyGameCredit'),r.items.flatMap(a=>a.a));
 const redraw=()=>{if(!board.isConnected)return;const canvas=app.querySelector('#kindyLines'),rect=board.getBoundingClientRect(),dpr=Math.min(2,window.devicePixelRatio||1);canvas.width=rect.width*dpr;canvas.height=rect.height*dpr;let c=canvas.getContext('2d');c.scale(dpr,dpr);c.lineWidth=4;c.lineCap='round';c.strokeStyle='#45ba7e';for(const i of r.matched){let l=board.querySelector('[data-kindy-left="'+i+'"]').getBoundingClientRect(),rr=board.querySelector('[data-kindy-right="'+i+'"]').getBoundingClientRect();c.beginPath();c.moveTo(l.right-rect.left,l.top+l.height/2-rect.top);c.lineTo(rr.left-rect.left,rr.top+rr.height/2-rect.top);c.stroke()}if(trace){c.strokeStyle='#f2a928';c.beginPath();c.moveTo(trace.x-rect.left,trace.y-rect.top);c.lineTo(trace.tx-rect.left,trace.ty-rect.top);c.stroke()}};
 const drawState=()=>{if(!board.isConnected)return;for(const b of board.querySelectorAll('.kindy-match')){let s=b.hasAttribute('data-kindy-left')?'left':'right',i=+(b.dataset.kindyLeft??b.dataset.kindyRight);b.classList.toggle('matched',r.matched.has(i));b.classList.toggle('selected',r.selected?.side===s&&r.selected.i===i);b.disabled=r.matched.has(i)}redraw()};r.redraw=drawState;
 const sel='[data-kindy-left],[data-kindy-right]';
 const sideOf=b=>b.hasAttribute('data-kindy-left')?'left':'right',indexOf=b=>+(b.dataset.kindyLeft??b.dataset.kindyRight);
 const pick=b=>{const side=sideOf(b),i=indexOf(b);if(r.matched.has(i))return;const status=app.querySelector('#kindyGameStatus');if(m==='audio'&&side==='right')play(r.items[i].a,null);if(r.selected&&r.selected.side!==side){if(state.assigned){const target=side==='right'?i:r.selected.i,choice=side==='left'?i:r.selected.i;if(!draft.answers[0][target])draft.answers[0][target]=r.items[choice].w;}if(r.selected.i===i){r.matched.add(i);status.textContent=r.matched.size===r.items.length?'🌟 🎉':'✓';if(r.matched.size===r.items.length)stop()}else status.textContent='↻ Thử lại';r.selected=null}else r.selected={side,i};drawState();if(state.assigned)refreshTaskSubmit()};
 board.addEventListener('click',e=>{const b=e.target.closest(sel);if(b)pick(b)});
 wireKindyDrag(board,sel,sel,(source,target)=>{if(target.disabled||sideOf(source)===sideOf(target))return;r.selected={side:sideOf(source),i:indexOf(source)};pick(target);},
 null,
 (source,e)=>{if(!trace&&m==='audio'&&sideOf(source)==='right')play(r.items[indexOf(source)].a,null);const b=source.getBoundingClientRect();trace={x:sideOf(source)==='left'?b.right:b.left,y:b.top+b.height/2,tx:e.clientX,ty:e.clientY};redraw()},
 ()=>{trace=null;redraw()});
 drawState();if('ResizeObserver'in window){const o=new ResizeObserver(()=>{if(!board.isConnected)o.disconnect();else redraw()});o.observe(board)}}
function memory(){const r=state.run;gameFrame('<div class="kindy-memory" id="kindyMemory">'+r.tiles.map((i,j)=>'<button data-memory="'+j+'" aria-label="Lật thẻ '+(j+1)+'">★</button>').join('')+'</div>');const box=app.querySelector('#kindyMemory'),status=app.querySelector('#kindyGameStatus');
 function draw(){if(!box.isConnected)return;box.querySelectorAll('button').forEach((b,j)=>{const open=r.revealed.includes(j)||r.done.has(j);b.className=(open?'open ':'')+(r.done.has(j)?'done':'');b.disabled=r.done.has(j);b.innerHTML=open?'<span class="kindy-pic">'+picHtml(r.items[r.tiles[j]].p)+'</span>':'★'})}
 box.onclick=e=>{const b=e.target.closest('[data-memory]');if(!b||r.busy)return;const j=+b.dataset.memory;if(r.done.has(j)||r.revealed.includes(j))return;r.revealed.push(j);draw();if(r.revealed.length===2){const[a,b]=r.revealed;if(r.tiles[a]===r.tiles[b]){r.done.add(a);r.done.add(b);if(state.assigned)draft.answers[0][r.tiles[a]]=r.items[r.tiles[a]].w;r.revealed=[];draw();if(state.assigned)refreshTaskSubmit();status.textContent=r.done.size===r.tiles.length?'🌟 🎉':'✓'}else{r.busy=true;setTimeout(()=>{if(!box.isConnected)return;r.revealed=[];r.busy=false;draw()},900)}}};draw()}

// Six activities per deck: keep each original ID, and add three new IDs.
// For classification, the category icons are visual prompts; answers retain text for the teacher report.
const plans={
 kindy1:{
  1:[['count','Nối số với số lượng','one,two,three,four,five'],['basket','Nghe và bỏ đồ vào cặp','pencil,book,apple','🎒'],['sort','Đồ dùng hay con vật?','pencil|School,book|School,bag|School,ant|Animals,alligator|Animals','School:🎒,Animals:🐾']],
  2:[['listenpick','Nghe và chọn màu','red,blue,green,yellow,pink,orange'],['sort','Đồ dùng học tập hay con vật?','crayon|School,pen|School,book|School,bat|Animals,bird|Animals','School:🎒,Animals:🐾'],['same','Tìm màu giống mẫu','red,blue,green,yellow,pink,orange']],
  3:[['listenpick','Nghe và tìm thành viên gia đình','dad,mom,sister,brother,boy,girl'],['same','Tìm đúng người như hình mẫu','dad,mom,sister,brother,boy,girl'],['sort','Nam hay nữ trong gia đình?','dad|Male,brother|Male,boy|Male,mom|Female,sister|Female,girl|Female','Male:👦,Female:👧']],
  4:[['basket','Nghe và cất đồ chơi vào hộp','ball,car,doll,puzzle,kite,teddy','🧸'],['sort','Đồ chơi hay con vật?','ball|Toys,car|Toys,kite|Toys,dog|Animals,duck|Animals,dolphin|Animals','Toys:🧸,Animals:🐾'],['listenpick','Nghe và chọn màu của Unit','brown,purple,black,white']],
  5:[['count','Nối số với nhóm đồ vật','one,two,three,four,five'],['listenpick','Nghe và chọn số lượng','six,seven,eight,nine,ten'],['basket','Nghe và lấy đúng số lượng','six,seven,eight,nine,ten','🧺']],
  6:[['listenpick','Nghe và tìm thú cưng','dog,cat,bird,rabbit,fish,hamster'],['same','Tìm thú cưng giống mẫu','dog,cat,bird,rabbit,fish,hamster'],['basket','Đưa đúng thú cưng về nhà','dog,cat,bird,rabbit,fish,hamster','🏠']],
  7:[['basket','Nghe và cho đồ ăn vào giỏ','pasta,salad,rice,cake,pizza,chicken','🧺'],['sort','Đồ ăn hay đồ uống?','pasta|Food,salad|Food,rice|Food,cake|Food,pizza|Food,water|Drink','Food:🍽️,Drink:🥤'],['listenpick','Nghe và chọn món ăn','cookie,pancake,soup,pizza,chicken,water']],
  8:[['basket','Nghe và cất quần áo vào giỏ','T-shirt,trousers,dress,shoes,skirt,jacket','🧺'],['sort','Quần áo hay đồ vật khác?','T-shirt|Clothes,trousers|Clothes,dress|Clothes,hat|Clothes,gift|Other,guitar|Other','Clothes:👕,Other:🎁'],['listenpick','Nghe và tìm trang phục','T-shirt,trousers,dress,shoes,shorts,hat']],
  9:[['listenpick','Nghe và tìm đồ chơi ở công viên','slide,roundabout,seesaw,swing'],['sort','Đồ chơi ở công viên hay thiên nhiên?','slide|Play,swing|Play,seesaw|Play,tree|Nature,pond|Nature','Play:🛝,Nature:🌳'],['basket','Nghe và tìm đúng hình ở công viên','park,tree,pond,sandbox,slide,swing','🌳']]
 },
 kindy2:{
  1:[['basket','Nghe và xếp đồ dùng vào cặp','paper,pencil case,rubber,board,computer,desk','🎒'],['sort','Đồ dùng ở lớp hay con vật?','board|School,paper|School,computer|School,desk|School,jellyfish|Animals','School:🎒,Animals:🐾'],['listenpick','Nghe và tìm đúng đồ dùng','board,paper,computer,desk,pencil case,rubber']],
  2:[['listenpick','Nghe và chỉ bộ phận trên mặt','eye,ear,mouth,nose,teeth'],['sort','Bộ phận trên mặt hay cơ thể?','eye|Face,ear|Face,nose|Face,mouth|Face,arms|Body,legs|Body,hands|Body,feet|Body','Face:🙂,Body:🧍'],['same','Tìm đúng thành viên trong gia đình','father,mother,brother,sister,grandpa,grandma']],
  3:[['basket','Nghe và cất đồ chơi vào hộp','ball,kite,rope,teddy bear,doll,plane','🧸'],['sort','Đồ chơi hay đồ trong phòng?','ball|Toys,kite|Toys,rope|Toys,doll|Toys,bookcase|Room,lamp|Room,window|Room,door|Room','Toys:🧸,Room:🛏️'],['listenpick','Nghe và tìm đồ trong phòng','bookcase,lamp,mat,window,door']],
  4:[['sort','Con vật trong nông trại hay hoang dã?','cow|Farm,horse|Farm,sheep|Farm,duck|Farm,tiger|Wild,elephant|Wild,rhino|Wild,crocodile|Wild','Farm:🚜,Wild:🌴'],['listenpick','Nghe và tìm con vật','rhino,tiger,elephant,snake,spider,crocodile'],['same','Tìm con vật giống mẫu','cow,horse,sheep,duck,goose,rabbit']],
  5:[['basket','Nghe và kéo đúng trái cây vào giỏ','peach,pineapple,watermelon,banana,apple','🧺'],['sort','Phân loại trái cây và rau củ','peach|Fruit,pineapple|Fruit,watermelon|Fruit,banana|Fruit,apple|Fruit,carrot|Vegetables,potato|Vegetables','Fruit:🍎,Vegetables:🥕'],['listenpick','Nghe và chọn món ăn','tomato,carrot,potato,sausage,cake,ice-cream']],
  6:[['listenpick','Nghe và tìm địa điểm trong thành phố','bus stop,park,school,supermarket,zoo'],['sort','Địa điểm hay đồ chơi ở công viên?','school|Places,supermarket|Places,zoo|Places,slide|Play,swing|Play,seesaw|Play','Places:🏙️,Play:🛝'],['basket','Nghe và chọn đúng địa điểm','bus stop,park,school,supermarket,zoo','🏙️']],
  7:[['shape','Nối hình khối với bóng','circle,square,triangle,rectangle'],['sort','Phương tiện hay nghề nghiệp?','teacher|Jobs,doctor|Jobs,farmer|Jobs,builder|Jobs,boat|Vehicles,train|Vehicles,car|Vehicles,bus|Vehicles','Jobs:👩‍🏫,Vehicles:🚌'],['listenpick','Nghe và tìm nghề nghiệp','teacher,farmer,doctor,police officer,vet,fire fighter']],
  8:[['listenpick','Nghe và chọn thời tiết','hot,cold,rainy,sunny,windy,snowy'],['basket','Nghe và kéo hình thời tiết vào bảng','rainy,sunny,windy,snowy,cloudy','🌤️'],['same','Tìm hình thời tiết giống mẫu','rainy,sunny,windy,snowy,cloudy,clear']],
  9:[['sort','Thiên nhiên hay trang phục?','tree|Nature,grass|Nature,flower|Nature,frog|Nature,hat|Clothes,belt|Clothes,boots|Clothes,shirt|Clothes','Nature:🌳,Clothes:👕'],['listenpick','Nghe và tìm hình ở miền quê','tree,grass,leaves,frog,bee,flower'],['basket','Nghe và đặt đúng hình vào giỏ','biscuit,crisp,salad,sweets','🧺']]
 }
};

// Pointer-based dragging works for a mouse, touch, and pen; standard button taps remain available.
function wireKindyDrag(board,sourceSelector,targetSelector,onDrop,onStart,onMove,onEnd){
 let drag=null,suppressUntil=0;
 const near=(e,sel)=>document.elementFromPoint(e.clientX,e.clientY)?.closest(sel);
 function finish(e,cancel=false){if(!drag||e.pointerId!==drag.id)return;const d=drag;drag=null;
  if(d.moved){suppressUntil=Date.now()+450;if(!cancel&&board.isConnected){const target=near(e,targetSelector);if(target&&board.contains(target)&&target!==d.source)onDrop(d.source,target)}}
  if(board.hasPointerCapture?.(e.pointerId))try{board.releasePointerCapture(e.pointerId)}catch(_){}
  onEnd?.(); 
 }
 board.addEventListener('pointerdown',e=>{
  const b=e.target.closest(sourceSelector);if(!b||b.disabled||drag||e.button!==0)return;
  drag={source:b,id:e.pointerId,x:e.clientX,y:e.clientY,moved:false};onStart?.(b,e);
 });
 board.addEventListener('pointermove',e=>{
  if(!drag||e.pointerId!==drag.id)return;
  if(!drag.moved&&Math.hypot(e.clientX-drag.x,e.clientY-drag.y)<7)return;
  if(!drag.moved){drag.moved=true;try{board.setPointerCapture(e.pointerId)}catch(_){}}
  e.preventDefault();onMove?.(drag.source,e,near(e,targetSelector));
 },{passive:false});
 board.addEventListener('pointerup',e=>finish(e));board.addEventListener('pointercancel',e=>finish(e,true));
 board.addEventListener('lostpointercapture',e=>finish(e,true));
 board.addEventListener('click',e=>{if(Date.now()<suppressUntil){e.preventDefault();e.stopImmediatePropagation()}},true);
}
function taskPlan(w){
 const u=String(w?.unit||'').match(/\d+/)?.[0];return plans[w?.cat]?.[u]?.find(p=>p[0]===w?.stations?.[0]?.kindyGame);
}
function taskTitle(w){return taskPlan(w)?.[1]||gameNames[w?.stations?.[0]?.kindyGame]||'Luyện tập Kindy'}
function getBins(w){const plan=taskPlan(w);return (plan?.[3]||'').split(',').map(p=>p.split(':')).filter(p=>p.length===2)}
const roundModes=['listenpick','basket','sort','same'];
function roundGame(){
 const st=state,r=st.run,m=st.game,w=st.w;
 const next=r.items.findIndex((_,i)=>!r.matched.has(i));
 const done=next<0;const n=r.items.length;
 if(done){gameFrame('<div class="kindy-success" aria-label="Hoàn thành">🌟 🎉 🌟</div><div class="kindy-round-progress">'+n+' / '+n+'</div>');return}
 const entry=r.items[next],sort=m==='sort',listen=m==='listenpick'||m==='basket',basket=m==='basket';
 const binList=sort?getBins(w):[];
 const opts=sort?[]:(r.options[next]||(r.options[next]=shuffle([next,...shuffle(r.items.map((_,i)=>i).filter(i=>i!==next)).slice(0,Math.min(3,n-1))])));
 const art=a=>'<span class="kindy-pic">'+picHtml(a.p)+'</span>';
 let html='<div class="kindy-round-progress" aria-label="Tiến độ">'+(next+1)+' / '+n+'</div><div id="kindyRoundBoard" class="kindy-round-board">';
 if(listen)html+='<button type="button" class="kindy-round-audio" aria-label="Nghe từ" id="kindyRoundHear">🔊</button>';
 if(m==='same')html+='<div class="kindy-round-reference" aria-label="Hình mẫu">'+art(entry)+'</div><div class="kindy-round-arrow" aria-hidden="true">↓</div>';
 if(sort){
  html+='<button type="button" class="kindy-round-choice kindy-sort-source" data-kindy-sort-source aria-label="Hình cần phân loại">'+art(entry)+'</button><div class="kindy-round-arrow" aria-hidden="true">↓</div>';
  html+='<div class="kindy-round-options">'+binList.map(([label,icon],i)=>'<button type="button" class="kindy-bin" data-kindy-bin="'+i+'" aria-label="'+safe(label)+'">'+safe(icon)+'</button>').join('')+'</div>';
 }else {
  html+='<div class="kindy-round-options">'+opts.map((i,j)=>'<button type="button" class="kindy-round-choice" data-kindy-option="'+i+'" aria-label="Chọn hình '+(j+1)+'"'+(listen&&!r.heard?' disabled':'')+'>'+art(r.items[i])+'</button>').join('')+'</div>';
  if(basket)html+='<div class="kindy-round-arrow" aria-hidden="true">↓</div><div class="kindy-bin kindy-drop-zone" data-kindy-basket aria-label="Thả vào đây">'+safe(taskPlan(w)?.[3]||'🧺')+'</div>';
 }
 html+='</div><div class="kindy-credit" id="kindyGameCredit"></div>';
 gameFrame(html);
 const board=app.querySelector('#kindyRoundBoard'),status=app.querySelector('#kindyGameStatus');
 const hear=app.querySelector('#kindyRoundHear');if(hear){hear.onclick=()=>{r.heard=true;for(const b of board.querySelectorAll('[data-kindy-option]'))b.disabled=false;play(entry.a,status)};credit(app.querySelector('#kindyGameCredit'),entry.a);}
 let busy=false;
 function choose(i){
  if(busy||!board.isConnected||state!==st||(listen&&!r.heard))return;
  const answer=sort?binList[i]?.[0]:r.items[i]?.w;if(!answer)return;
  const right=sort?answer===entry.answer:i===next;
  if(state.assigned&&!draft.answers[0][next])draft.answers[0][next]=answer;
  if(!right){status.textContent='↻';return}
  r.matched.add(next);busy=true;stop();status.textContent='✓ 🌟';
  if(basket){const target=board.querySelector('[data-kindy-basket]');if(target){target.innerHTML=art(entry);target.classList.add('kindy-drop-hover');}}r.heard=false;refreshTaskSubmit();
  board.querySelectorAll('button').forEach(b=>b.disabled=true);
  setTimeout(()=>{if(board.isConnected&&state===st)roundGame()},450);
 }
 board.addEventListener('click',e=>{const a=e.target.closest('[data-kindy-option],[data-kindy-bin]');if(a)choose(+(a.dataset.kindyOption??a.dataset.kindyBin))});
 if(sort||basket){
  let ghost;
  const clearDrag=()=>{ghost?.remove();ghost=null;board.querySelectorAll('.kindy-drop-hover').forEach(b=>b.classList.remove('kindy-drop-hover'))};
  wireKindyDrag(board,sort?'[data-kindy-sort-source]':'[data-kindy-option]',sort?'[data-kindy-bin]':'[data-kindy-basket]',
   (source,target)=>choose(sort?+target.dataset.kindyBin:+source.dataset.kindyOption),null,(source,e,hover)=>{
    if(!ghost){ghost=source.cloneNode(true);ghost.removeAttribute('disabled');ghost.classList.add('kindy-drag-ghost');ghost.setAttribute('aria-hidden','true');document.body.append(ghost)}
    ghost.style.left=e.clientX+'px';ghost.style.top=e.clientY+'px';
    board.querySelectorAll('.kindy-drop-hover').forEach(b=>b.classList.remove('kindy-drop-hover'));if(hover&&board.contains(hover))hover.classList.add('kindy-drop-hover');
   },clearDrag);
 }
}
function displayGame(){return state.game==='memory'?memory():roundModes.includes(state.game)?roundGame():matchGame();}

const gameNames={audio:'Nghe và nối hình',shadow:'Nối hình với bóng',memory:'Tìm hai hình giống nhau',count:'Nối số với số lượng',shape:'Nối hình khối với bóng',listenpick:'Nghe và chọn hình',basket:'Nghe và kéo hình',sort:'Phân loại hình',same:'Tìm hình giống mẫu'};
const oldModes=['audio','shadow','memory'],modes=Object.keys(gameNames);
const isTask=w=>isKindy(w?.cat)&&modes.includes(w.stations?.[0]?.kindyGame);
const tasks=levels.flatMap(l=>l.decks.flatMap(d=>oldModes.map(mode=>({id:l.id+'-u'+d.unit+'-'+mode,cat:l.id,unit:'Unit '+d.unit,title:'Unit '+d.unit+' · '+gameNames[mode],section:'unit',stations:[{name:gameNames[mode],kindyGame:mode,questions:d.games[mode].map(w=>({q:gameNames[mode]+': '+w,a:w,type:'fill'}))}]}))));
for(const l of levels)for(const d of l.decks)for(const [mode,title,raw] of plans[l.id]?.[d.unit]||[]){
 const questions=raw.split(',').map(x=>{const [word,bin]=x.split('|');return {q:mode==='sort'?word:gameNames[mode]+': '+word,a:bin||word,type:'fill'};});
 tasks.push({id:l.id+'-u'+d.unit+'-'+mode,cat:l.id,unit:'Unit '+d.unit,title:'Unit '+d.unit+' · '+title,section:'unit',stations:[{name:title,kindyGame:mode,questions}]});
}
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
 if(tag)tag.textContent='Luyện tập Kindy · '+numQ(active)+' lượt';
 if(ul)ul.innerHTML='<li>Kéo để nối hoặc chạm vào hình phù hợp. Nếu có loa, hãy chạm loa để nghe.</li><li>Em có thể thử lại. Hoàn thành tất cả lượt rồi bấm Nộp bài.</li>';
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
 if(state?.assigned&&state.w===w&&state.run){return displayGame();}
 stop();state={assigned:true,w,id:w.cat,game:w.stations[0].kindyGame,run:null};loadAssignedGame();
};
async function loadAssignedGame(){
 const st=state,w=active,t=++serial;gameFrame('<div class="kindy-empty">Đang tải hình và âm thanh…</div>');
 try{
  const items=await Promise.all(w.stations[0].questions.map(async q=>{
   const word=st.game==='sort'?q.q:q.a,p=st.game==='count'?{kind:'many',n:countInfo(word)?.n??nums.indexOf(word),pic:await picture('apple')}:await picture(word);if(p.kind==='missing'||(p.kind==='many'&&p.pic?.kind==='missing'))throw Error('Thiếu hình');
   if(['audio','listenpick','basket'].includes(st.game)){const a=await native(word);if(!a.length)throw Error('Thiếu âm thanh');return {w:word,p,a}}
   if(st.game==='shadow'||st.game==='shape'){const b=await shadow(p);if(!b)throw Error('Thiếu bóng');return {w:word,p,b}}
   return {w:word,p,answer:q.a};
  }));
  if(state!==st||active!==w||serial!==t||current!=='quiz')return;
  if(!w.preview&&(!haliIntegrity?.running||deadlineExpired(w)))return deadlineExpired(w)?closeExpiredTask():route('haliLocked');
  st.run={items,matched:new Set(),selected:null,pairs:[],revealed:[],busy:false,options:{},heard:false};
  if(st.game==='memory'){st.run.tiles=shuffle(items.flatMap((_,i)=>[i,i]));st.run.done=new Set();memory();}
  else{st.run.right=shuffle(items.map((_,i)=>i));displayGame();}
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

