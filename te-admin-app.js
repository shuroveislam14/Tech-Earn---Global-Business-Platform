firebase.auth().setPersistence(firebase.auth.Auth.Persistence.SESSION);
let D={users:[],withdraws:[]};const say=t=>$('msg').textContent=t;
function card(box,text){const c=document.createElement('div');c.className='c';line(c,text);box.appendChild(c);return c}
function btn(c,t,fn){const b=document.createElement('button');b.textContent=t;b.onclick=async()=>{b.disabled=true;try{await fn();await load()}catch(e){say(e.message)}b.disabled=false};c.appendChild(b)}
function users(){$('us').textContent='';const q=$('q').value.toLowerCase();D.users.filter(u=>[u.name,u.mobile,u.code].join(' ').toLowerCase().includes(q)).slice(0,50).forEach(u=>{const c=card($('us'),u.name+' · '+u.mobile+' · '+u.code+' · ৳'+u.balance);btn(c,'ব্যালেন্স যোগ',async()=>{const n=prompt(u.name+': কত টাকা যোগ করবেন?');if(n)await api({action:'credit',uid:u.uid,amount:n})})})}
async function load(){D=await api({action:'admin'});$('panel').hidden=false;$('in').hidden=true;say('');$('wd').textContent='';
 D.withdraws.forEach(w=>{const c=card($('wd'),(w.name||'')+' · ৳'+w.amount+' · '+w.method+' · '+w.number);[[true,'অনুমোদন'],[false,'বাতিল']].forEach(([a,t])=>btn(c,t,async()=>{if(confirm(t+' করবেন?'))await api({action:'decide',id:w.id,approve:a})}))});if(!D.withdraws.length)$('wd').textContent='কোনো অনুরোধ নেই';users()}
$('go').onclick=()=>firebase.auth().signInWithEmailAndPassword($('em').value.trim(),$('pw').value).catch(()=>say('ইমেইল বা পাসওয়ার্ড ভুল'));
$('rf').onclick=()=>load().catch(e=>say(e.message));$('q').oninput=users;$('out').onclick=()=>firebase.auth().signOut().then(()=>location.reload());
firebase.auth().onAuthStateChanged(u=>{if(u)load().catch(e=>say(e.message))});