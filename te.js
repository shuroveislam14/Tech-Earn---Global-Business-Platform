'use strict';
const admin=require('firebase-admin');
const crypto=require('crypto');
const DB_URL='https://techearnglobalbusinessplatform-default-rtdb.firebaseio.com';
function init(){
  if(!admin.apps.length){
    const raw=process.env.FIREBASE_SERVICE_ACCOUNT;
    if(!raw)throw new Error('FIREBASE_SERVICE_ACCOUNT is not configured');
    admin.initializeApp({credential:admin.credential.cert(JSON.parse(raw)),databaseURL:DB_URL});
  }
  return {db:admin.database(),auth:admin.auth()};
}
const fail=(m,c=400)=>{throw Object.assign(new Error(m),{status:c,public:true})};
const clean=s=>String(s||'').trim();
const mobileEmail=m=>m+'@users.techearn.app';
const money=v=>{const n=Number(v);if(!Number.isFinite(n)||!Number.isInteger(n)||n<1||n>1000000)fail('সঠিক টাকার পরিমাণ দিন');return n};
const code=()=>crypto.randomBytes(5).toString('hex').toUpperCase();
async function uniqueCode(db,uid){
  for(let i=0;i<12;i++){const c=code();const r=await db.ref('refcodes/'+c).transaction(v=>v===null?uid:undefined);if(r.committed)return c;}
  fail('ইউনিক রেফার কোড তৈরি করা যায়নি',500);
}
async function userAuth(auth,req){
  const h=String(req.headers.authorization||'');if(!h.startsWith('Bearer '))fail('লগইন করুন',401);
  try{return await auth.verifyIdToken(h.slice(7),true)}catch(e){fail('সেশন যাচাই করা যায়নি; আবার লগইন করুন',401)}
}
async function adminAuth(auth,req){const t=await userAuth(auth,req);if(t.admin!==true&&t.role!=='admin')fail('Admin অনুমতি নেই',403);return t;}
async function ensureProfile(db,decoded){
  const ref=db.ref('users/'+decoded.uid),snap=await ref.get(),u=snap.val();
  if(!u)fail('এই অ্যাকাউন্টের User Profile নেই। Support-এর সঙ্গে যোগাযোগ করুন।',403);
  if(u.status==='blocked'||u.status==='suspended')fail('আপনার অ্যাকাউন্ট সাময়িকভাবে বন্ধ',403);
  return u;
}
async function addBalance(db,uid,n,meta){
  const r=await db.ref('wallets/'+uid+'/balance').transaction(v=>(Number(v)||0)+n);
  if(!r.committed)fail('Wallet আপডেট করা যায়নি',500);
  await db.ref('ledger/'+uid).push({amount:n,...meta,time:Date.now()});
}
module.exports=async(req,res)=>{
  res.setHeader('Cache-Control','no-store, max-age=0');
  res.setHeader('X-Content-Type-Options','nosniff');
  try{
    if(req.method!=='POST')fail('POST only',405);
    const {db,auth}=init(),b=req.body||{},get=async p=>(await db.ref(p).get()).val();

    if(b.action==='adminBootstrap'){
      const supplied=String(req.headers['x-admin-device-key']||b.deviceKey||'');
      const expected=String(process.env.ADMIN_DEVICE_KEY||'');
      if(!expected||!supplied||Buffer.byteLength(supplied)!==Buffer.byteLength(expected)||!crypto.timingSafeEqual(Buffer.from(supplied),Buffer.from(expected)))fail('Admin device authorization failed',401);
      const token=await auth.createCustomToken('tech-earn-admin-device',{admin:true,role:'admin'});
      return res.json({customToken:token});
    }

    if(b.action==='registerComplete'){
      const d=await userAuth(auth,req);
      const name=clean(b.name).slice(0,60),mobile=clean(b.mobile).replace(/\D/g,'').slice(-11),email=clean(b.email).slice(0,120),ref=clean(b.ref).toUpperCase();
      if(!name||!/^01\d{9}$/.test(mobile))fail('নাম ও সঠিক মোবাইল নম্বর দিন');
      if(d.email!==mobileEmail(mobile))fail('মোবাইল নম্বর ও Authentication account মিলছে না',403);
      const existing=await get('users/'+d.uid);if(existing)return res.json({ok:true,existing:true,profile:existing});
      let parentUid=null,parentCode='';
      if(ref){if(!/^[A-F0-9]{6,12}$/.test(ref))fail('রেফার কোড সঠিক নয়');parentUid=await get('refcodes/'+ref);if(!parentUid)fail('রেফার কোড পাওয়া যায়নি');if(parentUid===d.uid)fail('নিজের রেফারেল কোড ব্যবহার করা যাবে না');parentCode=ref;}
      const myCode=await uniqueCode(db,d.uid),now=Date.now();
      const profile={uid:d.uid,name,mobile,email,referralCode:myCode,uplineUid:parentUid,uplineCode:parentCode,status:'active',premium:false,createdAt:now,updatedAt:now,version:10};
      const auditId=db.ref('auditLog').push().key,updates={};
      updates['users/'+d.uid]=profile;
      updates['wallets/'+d.uid]={balance:0,currency:'BDT',updatedAt:now};
      updates['userIndex/'+d.uid]={name,mobile,referralCode:myCode,createdAt:now};
      updates['auditLog/'+auditId]={actor:d.uid,action:'user.register',target:d.uid,time:now};
      if(parentUid)updates['referrals/'+parentUid+'/'+d.uid]={uid:d.uid,name,mobile,code:myCode,joinedAt:now,status:'active'};
      try{await db.ref().update(updates);}catch(e){await db.ref('refcodes/'+myCode).transaction(v=>v===d.uid?null:v);throw e;}
      await Promise.all([db.ref('public/stats/members').transaction(v=>(Number(v)||0)+1),db.ref('public/stats/activeMembers').transaction(v=>(Number(v)||0)+1)]).catch(e=>console.error('Stats update skipped:',e.message));
      return res.json({ok:true,profile});
    }

    const decoded=await userAuth(auth,req);
    if(b.action==='me'){
      const u=await ensureProfile(db,decoded),wallet=await get('wallets/'+decoded.uid)||{},team=await get('referrals/'+decoded.uid)||{};
      const upline=u.uplineUid?await get('users/'+u.uplineUid):null;
      const downline=[],queue=Object.values(team).map(x=>({uid:x.uid,level:1,record:x}));
      while(queue.length&&downline.length<500){const batch=queue.splice(0,Math.min(queue.length,50));for(const item of batch){downline.push({...item.record,level:item.level});if(downline.length>=500)break;}const next=await Promise.all(batch.map(x=>get('referrals/'+x.uid)));next.forEach((children,i)=>Object.values(children||{}).forEach(child=>{if(queue.length+downline.length<500)queue.push({uid:child.uid,level:batch[i].level+1,record:child});}));}
      const wd=await db.ref('withdraws').orderByChild('uid').equalTo(decoded.uid).limitToLast(30).get();
      return res.json({uid:decoded.uid,name:u.name,mobile:u.mobile,email:u.email,code:u.referralCode||'',uplineUid:u.uplineUid||null,upline:upline?{uid:u.uplineUid,name:upline.name,code:upline.referralCode}:null,status:u.status||'active',premium:!!u.premium,balance:Number(wallet.balance)||0,currency:wallet.currency||'BDT',team:Object.values(team),downline:downline,downlineCount:downline.length,withdraws:Object.values(wd.val()||{}).reverse(),min:100});
    }
    if(b.action==='withdraw'){
      const u=await ensureProfile(db,decoded),amount=money(b.amount),method=clean(b.method),number=clean(b.number).replace(/\s/g,'');
      const settings=await get('site/withdrawal')||{},minimum=Number(settings.minimum)||100;
      if(amount<minimum)fail('সর্বনিম্ন '+minimum+' টাকা');
      if(!['bKash','Nagad','Rocket'].includes(method)||!/^01\d{9}$/.test(number))fail('পেমেন্ট মাধ্যম বা নম্বর সঠিক নয়');
      let ok=false;const r=await db.ref('wallets/'+decoded.uid+'/balance').transaction(v=>{ok=false;v=Number(v)||0;if(v<amount)return;ok=true;return v-amount});
      if(!r.committed||!ok)fail('পর্যাপ্ত ব্যালেন্স নেই');
      const id=db.ref('withdraws').push().key;
      try{await db.ref('withdraws/'+id).set({uid:decoded.uid,name:u.name,amount,method,number,status:'pending',time:Date.now()});await db.ref('ledger/'+decoded.uid).push({type:'withdraw_request',amount:-amount,ref:id,time:Date.now()});}
      catch(e){await db.ref('wallets/'+decoded.uid+'/balance').transaction(v=>(Number(v)||0)+amount);throw e}
      return res.json({ok:true,id});
    }

    const adm=await adminAuth(auth,req);
    if(b.action==='adminOverview'){
      const [users,withdraws,site,submissions]=await Promise.all([get('users'),get('withdraws'),get('site'),get('submissions')]);
      const list=Object.entries(users||{}).map(([uid,u])=>({uid,name:u.name,mobile:u.mobile,code:u.referralCode,status:u.status,premium:!!u.premium,createdAt:u.createdAt}));
      const pending=Object.entries(withdraws||{}).filter(([,w])=>w.status==='pending').map(([id,w])=>({id,...w}));
      const pendingSubmissions=[];Object.entries(submissions||{}).forEach(([uid,items])=>Object.entries(items||{}).forEach(([id,item])=>{if(item.status==='pending')pendingSubmissions.push({uid,id,...item});}));
      return res.json({users:list,pendingWithdrawals:pending,pendingSubmissions:pendingSubmissions.slice(0,100),site:site||{},version:10});
    }
    if(b.action==='adminSaveSite'){
      const site=b.site;if(!site||typeof site!=='object'||Array.isArray(site))fail('সঠিক Site Settings দিন');
      const now=Date.now();await db.ref('site').update({...site,updatedAt:now,updatedBy:adm.uid});
      await db.ref('appMeta').update({version:10,updatedAt:now,changeNote:clean(b.changeNote).slice(0,240)||'Admin settings updated'});
      await db.ref('auditLog').push({actor:adm.uid,action:'site.update',time:now});
      return res.json({ok:true,updatedAt:now});
    }
    if(b.action==='adminSetUserStatus'){
      const uid=clean(b.uid),status=clean(b.status);if(!uid||!['active','blocked','suspended'].includes(status))fail('সঠিক User Status দিন');
      await db.ref('users/'+uid+'/status').set(status);await db.ref('users/'+uid+'/updatedAt').set(Date.now());
      await db.ref('auditLog').push({actor:adm.uid,action:'user.status',target:uid,status,time:Date.now()});return res.json({ok:true});
    }
    if(b.action==='adminCredit'){
      const uid=clean(b.uid),amount=money(b.amount);if(!await get('users/'+uid))fail('ইউজার পাওয়া যায়নি');
      await addBalance(db,uid,amount,{type:'admin_credit',by:adm.uid});await db.ref('auditLog').push({actor:adm.uid,action:'wallet.credit',target:uid,amount,time:Date.now()});return res.json({ok:true});
    }
    if(b.action==='adminDecideSubmission'){
      const uid=clean(b.uid),id=clean(b.id),status=b.approve===true?'approved':'rejected';
      const ref=db.ref('submissions/'+uid+'/'+id+'/status');let done=false;
      const r=await ref.transaction(v=>{done=false;if(v!=='pending')return;done=true;return status;});
      if(!r.committed||!done)fail('এই Submission আগে নিষ্পত্তি হয়েছে');
      await db.ref('auditLog').push({actor:adm.uid,action:'submission.decide',target:uid+'/'+id,status,time:Date.now()});return res.json({ok:true});
    }
    if(b.action==='adminDecideWithdraw'){
      const id=clean(b.id),approve=b.approve===true;let done=false;
      const r=await db.ref('withdraws/'+id+'/status').transaction(s=>{done=false;if(s!=='pending')return;done=true;return approve?'approved':'rejected'});
      if(!r.committed||!done)fail('অনুরোধটি আগে নিষ্পত্তি হয়েছে');
      const w=await get('withdraws/'+id);if(!approve)await addBalance(db,w.uid,Number(w.amount),{type:'withdraw_refund',ref:id,by:adm.uid});
      await db.ref('auditLog').push({actor:adm.uid,action:'withdraw.decide',target:id,approved:approve,time:Date.now()});return res.json({ok:true});
    }
    fail('অজানা অনুরোধ');
  }catch(e){if(!e.public)console.error('Tech Earn API:',e);res.status(e.status||500).json({error:e.public?e.message:'সার্ভার সমস্যা। Vercel Environment Variables ও Firebase সংযোগ পরীক্ষা করুন।'});}
};
