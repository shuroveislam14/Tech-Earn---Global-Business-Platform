(function(){
var T=window.TN,$=T.$=function(i){return document.getElementById(i)};
var E=T.esc=function(s){return String(s==null?'':s).replace(/[&<>"']/g,function(c){return{'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]})};
T.toast=function(m){var t=$('ts');if(!t){t=document.createElement('div');t.id='ts';t.className='toast';document.body.appendChild(t)}t.textContent=m;t.style.display='block';clearTimeout(t._t);t._t=setTimeout(function(){t.style.display='none'},2300)};
/* [slug, name, icon, built] */
T.REG=[['Work & Services',[['physical-products','Physical Products','🛍️'],['digital-products','Digital Products','📦'],['mobile-recharge','Mobile Recharge','📱'],['telecom-offers','Telecom Offers','🎁'],['flexiswap','FlexiSwap','🔄'],['bill-pay','Bill Pay','🧾'],['micro-job','Micro Job','💼',1],['job-post','Job Post','📢'],['smm-work','SMM Work','📣'],['live-courses','Live Courses','🎓'],['course-sell','Course Sell','🎬']]],
['Rewards & Perks',[['iq-test','IQ Test','💡'],['smart-task','Smart Task','📲'],['welcome-bonus','Welcome Bonus','🎉'],['team-bonus','Team Bonus','👥'],['leadership-rank','Leadership Rank','🏆'],['coupons','Coupons','🎟️']]],
['Target Bonus',[['daily-target','Daily Target','🎯'],['milestone-target','Milestone Target','📊'],['special-target','Special Target','💰']]],
['Social & Community',[['blood-donation','Blood Donation','🩸'],['fund-raising','Fund Raising','🪙'],['feedback','Feedback','💬'],['experience','Experience','💡'],['special-work','Special Work','⚙️'],['warning','Warning','⚠️'],['meetings','Meetings','🎬']]],
['Executive Team',[['management','Management','📈'],['training-dev','Training & Dev','🖥️'],['support-mentor','Support & Mentor','🎧'],['media-creative','Media & Creative','📣'],['super-active','Super Active','📡']]]];
T.url=function(slug){return slug==='physical-products'?'/app/shop.html':'/projects/'+slug+'.html'};
T.find=function(slug){var r=null;T.REG.forEach(function(g){g[1].forEach(function(p){if(p[0]===slug)r=p})});return r};
/* admin-controlled status: projects/{slug}/status = Active | Coming Soon | Maintenance | Disabled */
T.projects=function(){return T.db.ref('projects').once('value').then(function(s){return s.val()||{}})};
T.st=function(P,slug){var x=P[slug];if(x&&x.status)return x.status;var f=T.find(slug);return f&&f[3]?'Active':'Coming Soon'};
T.bn={'Active':'চালু','Coming Soon':'শীঘ্রই','Maintenance':'মেইনটেন্যান্স','Disabled':'বন্ধ'};
/* referral capture */
try{var q=new URLSearchParams(location.search).get('ref');if(q)localStorage.setItem('tn_ref',q.toUpperCase().slice(0,16))}catch(e){}
function id6(){return Math.random().toString(16).slice(2,8).toUpperCase()}
var M={'auth/invalid-email':'ইমেইল সঠিক নয়','auth/email-already-in-use':'এই ইমেইলে আগেই অ্যাকাউন্ট আছে','auth/weak-password':'পাসওয়ার্ড কমপক্ষে ৬ অক্ষর','auth/wrong-password':'মোবাইল/ইমেইল বা পাসওয়ার্ড ভুল','auth/invalid-credential':'মোবাইল/ইমেইল বা পাসওয়ার্ড ভুল','auth/user-not-found':'এই মোবাইল/ইমেইলে অ্যাকাউন্ট নেই','auth/too-many-requests':'অনেকবার চেষ্টা হয়েছে, পরে চেষ্টা করুন','auth/network-request-failed':'ইন্টারনেট সংযোগ নেই','auth/unauthorized-domain':'Firebase → Authentication → Settings → Authorized domains-এ ডোমেইন যোগ করুন','auth/operation-not-allowed':'Firebase-এ Email/Password চালু করুন','dup':'এই মোবাইল নম্বর আগেই নিবন্ধিত','noref':'রেফার আইডি ভুল, সঠিক আইডি দিন বা ঘরটি ফাঁকা রাখুন','noprofile':'এই অ্যাকাউন্টের প্রোফাইল পাওয়া যায়নি, আবার রেজিস্টার করুন বা সাপোর্টে জানান'};
T.err=function(e){var c=e&&e.code||'';return M[c]||(/permission_denied/i.test(e&&e.message||'')?'ডেটাবেস Rules সেট করা হয়নি':'ত্রুটি: '+(c||(e&&e.message)||'অজানা'))};
var mob=function(s){return String(s||'').replace(/[\s\-+]/g,'').replace(/^88/,'')};
var nextUrl=function(){var n=new URLSearchParams(location.search).get('next');return n&&n.charAt(0)==='/'&&n.charAt(1)!=='/'?n:'/app/home.html'};
var busy=false;
function msg(m,ok){var e=$('msg');if(e){e.textContent=m||'';e.style.color=ok?'#067d4f':'#c62828'}if(m)T.toast(m)}
function lock(on){busy=on;window._busy=on?1:0;var b=$('sb');if(b){b.disabled=on;b.style.opacity=on?.6:1}}
function hint(){return setTimeout(function(){msg('নেট ধীর, অপেক্ষা করুন… পেজ বন্ধ করবেন না',1)},8000)}
function uniq(n){var id=id6();return T.db.ref('idIndex/'+id).once('value').then(function(s){return s.exists()&&n<6?uniq(n+1):id})}
T.register=function(){if(busy)return;var v=function(i){return $(i).value.trim()},n=v('rn'),m=mob(v('rm')),e=v('re'),p=$('rp').value,r=v('rr').toUpperCase();
if(!n||!m||!e)return msg('সব তথ্য পূরণ করুন');if(!/^01\d{9}$/.test(m))return msg('সঠিক মোবাইল নম্বর দিন (১১ ডিজিট, 01 দিয়ে শুরু)');if(p.length<6)return msg('পাসওয়ার্ড কমপক্ষে ৬ অক্ষর');if(p!==$('rc').value)return msg('পাসওয়ার্ড মিলছে না');if(!$('ra').checked)return msg('শর্তাবলীতে একমত হন');
lock(true);msg('অপেক্ষা করুন…',1);var h=hint(),refUid='',user=null,prof;
(r?T.db.ref('idIndex/'+r).once('value').then(function(s){if(!s.exists())throw{code:'noref'};refUid=s.val()}):Promise.resolve())
.then(function(){return T.db.ref('phoneIndex/'+m).once('value')}).then(function(s){if(s.exists())throw{code:'dup'};return uniq(0)})
.then(function(id){prof={name:n,mobile:m,email:e,ref:r,id:id,premium:false,created:T.TS};return T.auth.createUserWithEmailAndPassword(e,p)})
.then(function(c){user=c.user;var u={};u['users/'+user.uid]=prof;u['phoneIndex/'+m]={email:e,uid:user.uid};u['idIndex/'+prof.id]=user.uid;if(refUid)u['referrals/'+refUid+'/'+user.uid]={name:n,at:T.TS};return T.db.ref().update(u)})
.then(function(){clearTimeout(h);try{localStorage.removeItem('tn_ref')}catch(x){}msg('রেজিস্ট্রেশন সফল!',1);location.href='/app/home.html'})
.catch(function(x){clearTimeout(h);if(user)user.delete().catch(function(){});lock(false);msg(T.err(x))})};
T.login=function(){if(busy)return;var id=$('lm').value.trim(),p=$('lp').value;if(!id||!p)return msg('মোবাইল/ইমেইল ও পাসওয়ার্ড দিন');lock(true);msg('অপেক্ষা করুন…',1);var h=hint();
var em=id.indexOf('@')>0?Promise.resolve(id):T.db.ref('phoneIndex/'+mob(id)).once('value').then(function(s){if(!s.exists())throw{code:'auth/user-not-found'};return s.val().email});
em.then(function(e){return T.auth.signInWithEmailAndPassword(e,p)}).then(function(c){return T.db.ref('users/'+c.user.uid).once('value').then(function(s){if(!s.exists()){return T.auth.signOut().then(function(){throw{code:'noprofile'}})}})})
.then(function(){clearTimeout(h);location.href=nextUrl()}).catch(function(x){clearTimeout(h);lock(false);msg(T.err(x))})};
T.forgot=function(){if(busy)return;var e=$('fe').value.trim();if(e.indexOf('@')<1)return msg('রেজিস্ট্রেশনের ইমেইল দিন');lock(true);msg('অপেক্ষা করুন…',1);
T.auth.sendPasswordResetEmail(e).then(function(){lock(false);msg('রিসেট লিংক ইমেইলে পাঠানো হয়েছে (Spam ফোল্ডারও দেখুন)',1)}).catch(function(x){lock(false);msg(T.err(x))})};
T.logout=function(){T.auth.signOut().then(function(){location.href='/login.html'})};
T.eye=function(i){var e=$(i);e.type=e.type==='password'?'text':'password'};
/* auth guard: loads profile + wallet, then calls cb(ctx) */
T.need=function(cb){T.auth.onAuthStateChanged(function(u){if(!u){location.replace('/login.html?next='+encodeURIComponent(location.pathname));return}
Promise.all([T.db.ref('users/'+u.uid).once('value'),T.db.ref('wallets/'+u.uid).once('value')]).then(function(r){var P=r[0].val();if(!P){$('root').innerHTML='<div class="er"><h3>প্রোফাইল পাওয়া যায়নি</h3><p class="mu">আপনার অ্যাকাউন্ট সম্পূর্ণ তৈরি হয়নি।</p><button class="pb bl" style="width:200px;margin:auto" onclick="TN.logout()">লগআউট</button></div>';return}if(P.status==='blocked'){$('root').innerHTML='<div class="er"><h3>অ্যাকাউন্ট ব্লক করা আছে</h3><p class="mu">সাপোর্টে যোগাযোগ করুন।</p></div>';T.auth.signOut();return}var W=r[1].val()||{};cb({uid:u.uid,u:P,main:+W.main||0,credit:+W.credit||0})}).catch(function(x){T.fail(x)})})};
var NAV=[['/app/home.html','🏠','Home'],['/app/shop.html','🛒','Shop'],['/app/wallet.html','👛','Wallet'],['/app/learn.html','📖','Learn'],['/app/team.html','👥','Team']];
T.page=function(title,html,nav){var back=nav?'<a class="hb" style="display:flex;align-items:center;justify-content:center" href="/app/profile.html">👤</a>':'<button class="hb" onclick="history.length>1?history.back():location.href=\'/app/home.html\'">←</button>';
$('root').innerHTML='<div class="w"><div class="hd">'+back+'<h1>'+E(title)+'</h1><button class="hb" onclick="TN.logout()" title="লগআউট">⎋</button></div><div class="pg">'+html+'</div></div><div class="nv">'+NAV.map(function(n){var on=location.pathname===n[0];return'<a class="'+(on?'on':'')+'" href="'+n[0]+'">'+n[1]+(on?' '+n[2]:'')+'</a>'}).join('')+'</div>';document.title=title+' — Tech Earn'};
})();
(function(){var T=window.TN;
T.fail=function(x){var r=document.getElementById('root');if(!r)return;r.innerHTML='<div class="er"><div style="font-size:42px">📡</div><h3>লোড করা যায়নি</h3><p class="mu">'+T.esc(navigator.onLine===false?'ইন্টারনেট সংযোগ নেই':T.err(x||{}))+'</p><button class="pb bl" style="width:200px;margin:auto" onclick="location.reload()">আবার চেষ্টা করুন</button></div>'};
window.addEventListener('unhandledrejection',function(e){var r=document.getElementById('root');if(r&&r.querySelector('.ld'))T.fail(e.reason)});
window.addEventListener('offline',function(){T.toast('ইন্টারনেট সংযোগ নেই')});
setTimeout(function(){var r=document.getElementById('root');if(r&&r.querySelector('.ld')){var p=document.createElement('p');p.className='mu';p.textContent='নেট ধীর, একটু অপেক্ষা করুন…';r.querySelector('.ld').appendChild(p)}},6000);
if('serviceWorker' in navigator)window.addEventListener('load',function(){navigator.serviceWorker.register('/sw.js').catch(function(){})});
})();
