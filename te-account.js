const TE_CONFIG={apiKey:"AIzaSyAt8ybATSlffKj6vDFZ7UsoJdpipFYgywo",authDomain:"techearnglobalbusinessplatform.firebaseapp.com",databaseURL:"https://techearnglobalbusinessplatform-default-rtdb.firebaseio.com",projectId:"techearnglobalbusinessplatform",appId:"1:947483153265:web:a05a1a9f2ea66385249cd0"};
if(!firebase.apps.length)firebase.initializeApp(TE_CONFIG);
const $=i=>document.getElementById(i);
async function api(body){const u=firebase.auth().currentUser,h={'Content-Type':'application/json'};if(u)h.Authorization='Bearer '+await u.getIdToken();const r=await fetch('/api/te',{method:'POST',headers:h,body:JSON.stringify(body)}),d=await r.json().catch(()=>({error:'সার্ভার পাওয়া যায়নি'}));if(!r.ok||d.error)throw Error(d.error||'সমস্যা হয়েছে');return d}
function line(box,text){const p=document.createElement('p');p.textContent=text;box.appendChild(p);return p}
const box=$('acct');
if(box){const kind=box.dataset.kind;
 async function load(){try{const d=await api({action:'me'});box.textContent='';
  if(kind==='profile'){line(box,d.name||'');line(box,d.mobile||'');line(box,'রেফার কোড: '+(d.code||'—'))}
  if(kind==='wallet'||kind==='withdraw')line(box,'ব্যালেন্স: ৳'+d.balance).className='big';
  if(kind==='wallet'){box.insertAdjacentHTML('beforeend','<p><a href="withdraw.html">উইথড্র করুন →</a></p>')}
  if(kind==='referral'){const link=location.origin+'/register.html?ref='+d.code;line(box,'আপনার কোড: '+d.code).className='big';line(box,link);const b=document.createElement('button');b.className='bg';b.textContent='লিংক কপি';b.onclick=()=>navigator.clipboard.writeText(link).then(()=>b.textContent='কপি হয়েছে');box.appendChild(b);line(box,'মোট রেফার: '+d.team.length);d.team.forEach(m=>line(box,m.name))}
  if(kind==='withdraw'){box.insertAdjacentHTML('beforeend','<input class="in" id="amt" type="number" placeholder="টাকার পরিমাণ (সর্বনিম্ন '+Number(d.min)+')"><select class="in" id="mt"><option>bKash</option><option>Nagad</option><option>Rocket</option></select><input class="in" id="no" type="tel" placeholder="অ্যাকাউন্ট নম্বর"><button class="bg" id="send">অনুরোধ পাঠান</button><p id="msg"></p>');
   $('send').onclick=async e=>{e.target.disabled=true;try{await api({action:'withdraw',amount:$('amt').value,method:$('mt').value,number:$('no').value.trim()});load()}catch(x){$('msg').textContent=x.message;e.target.disabled=false}};
   d.withdraws.forEach(w=>line(box,'৳'+w.amount+' · '+w.method+' · '+({pending:'অপেক্ষমাণ',approved:'অনুমোদিত',rejected:'বাতিল (ফেরত)'})[w.status]))}
 }catch(e){box.textContent=e.message}}
 firebase.auth().onAuthStateChanged(u=>{if(u)load();else box.innerHTML='<a href="login.html?logout=1">আগে লগইন করুন</a>'})}
