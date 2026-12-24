const $=id=>document.getElementById(id),say=t=>$('msg').textContent=t;
const app=firebase.initializeApp(TE_CONFIG,'teAdmin'),db=app.database();
let data={},uid='';
TE_ITEMS.forEach(i=>$('sel').add(new Option(i.group+' › '+i.name,i.id)));
function show(){const i=TE_ITEMS.find(x=>x.id===$('sel').value),x=(data.features||{})[i.id]||{};
 $('enabled').checked=x.enabled!==false;$('name').value=x.name||i.name;$('icon').value=x.icon||i.icon;$('desc').value=x.desc||'';$('content').value=x.content||'';}
$('sel').onchange=show;show();
app.auth().signInAnonymously().then(c=>{uid=c.user.uid;say('প্রস্তুত। আপনার ডিভাইস UID: '+uid);
 db.ref('site').once('value').then(s=>{data=s.val()||{};$('notice').value=data.notice||'';show()})
 .catch(e=>say('ডেটা পড়া যায়নি: '+e.message))})
.catch(e=>say('সংযোগ হয়নি। Firebase-এ Anonymous sign-in চালু করুন। ('+e.code+')'));
function save(path,val){if(!uid)return say('এখনো সংযোগ হয়নি।');say('সেভ হচ্ছে…');
 db.ref(path).set(val).then(()=>{say('সেভ হয়েছে।');return db.ref('site').once('value').then(s=>data=s.val()||{})})
 .catch(()=>say('অনুমতি নেই। Firebase Database-এ admins/'+uid+' = true যোগ করুন।'));}
$('saveN').onclick=()=>save('site/notice',$('notice').value.trim());
$('save').onclick=()=>save('site/features/'+$('sel').value,{enabled:$('enabled').checked,name:$('name').value.trim(),icon:$('icon').value.trim(),desc:$('desc').value.trim(),content:$('content').value});
