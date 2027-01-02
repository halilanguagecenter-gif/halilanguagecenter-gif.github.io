(function(){
 globalThis.TeacherWorksV1.install({
 root:'classes',services:()=>({F:api,db}),
 identity:()=>isStaff()&&auth?.currentUser?.uid?'staff:'+auth.currentUser.uid:window.haliCodeMember?.()?'student:'+auth.currentUser.uid+':'+window.haliCodeMember().classId+':'+window.haliCodeMember().studentId:'',
 staff:()=>isStaff(),classes:()=>cloud.classes,selected:()=>cloud.classId,
 roster:async cid=>(await api.getDocsFromServer(api.collection(db,'classes',cid,'students'))).docs.map(d=>({id:d.id,name:d.data().name})),
 student:()=>{const p=window.haliCodeMember?.();return p?{cid:p.classId,sid:p.studentId,name:p.name,className:p.className}:null},
 examRunning:()=>haliExamActive()||current==='quiz',
 mount:()=>isStaff()&&['library','category','builder','classes','classDetail','dashboard'].includes(current)?app:window.haliCodeMember?.()&&current==='classInbox'?app:null
 });
})();
