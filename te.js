const admin=require('firebase-admin');
function init(){if(!admin.apps.length)admin.initializeApp({credential:admin.credential.cert(JSON.parse(process.env.FIREBASE_SERVICE_ACCOUNT)),databaseURL:'https://techearnglobalbusinessplatform-default-rtdb.firebaseio.com'});return{db:admin.database(),auth:admin.auth()}}
const MIN=100;
const fail=(m,c=400)=>{throw Object.assign(new Error(m),{code:c,show:true})};
const money=v=>{v=Number(v);if(!Number.isInteger(v)||v<1||v>1e6)fail('সঠিক টাকার পরিমাণ দিন');return v};
async function claim(db,code,uid){const r=await db.ref('refcodes/'+code).transaction(v=>v===null?uid:undefined);return r.committed}
async function add(db,uid,n){await db.ref('wallets/'+uid+'/balance').transaction(v=>(v||0)+n)}
module.exports=async(req,res)=>{
 res.setHeader('Cache-Control','no-store');
 try{
  if(req.method!=='POST')fail('POST only',405);
  const {db,auth}=init(),b=req.body||{},get=async p=>(await db.ref(p).get()).val();
  if(b.action==='register'){
   const name=String(b.name||'').trim().slice(0,60),mobile=String(b.mobile||'').replace(/\D/g,'').slice(-11),pass=String(b.password||''),ref=String(b.ref||'').trim().toUpperCase();
   if(!name||!/^01\d{9}$/.test(mobile)||pass.length<6)fail('নাম, সঠিক মোবাইল ও কমপক্ষে ৬ অক্ষরের পাসওয়ার্ড দিন');
   let parent=null;if(ref){if(!/^[A-Z0-9]{4,12}$/.test(ref))fail('রেফার কোড সঠিক নয়');parent=await get('refcodes/'+ref);if(!parent)fail('রেফার কোড পাওয়া যায়নি')}
   let u;try{u=await auth.createUser({email:mobile+'@users.techearn.app',password:pass,displayName:name})}catch(e){fail(e.code==='auth/email-already-exists'?'এই নম্বরে অ্যাকাউন্ট আছে':'অ্যাকাউন্ট তৈরি হয়নি')}
   let code;do{code=require('crypto').randomBytes(3).toString('hex').toUpperCase()}while(!await claim(db,code,u.uid));
   await db.ref('users/'+u.uid).set({name,mobile,email:String(b.email||'').slice(0,100),id:code,ref:parent?ref:'',premium:false,created:Date.now()});
   if(parent)await db.ref('referrals/'+parent+'/'+u.uid).set({name,time:Date.now()});
   return res.json({ok:true});
  }
  let uid;try{uid=(await auth.verifyIdToken(String(req.headers.authorization||'').slice(7),true)).uid}catch(e){fail('আবার লগইন করুন',401)}
  if(b.action==='me'){
   const u=await get('users/'+uid)||{};let code=u.id;
   if(code&&/^[A-Z0-9]{4,12}$/.test(code)){await claim(db,code,uid);if(await get('refcodes/'+code)!==uid)code=''}else code='';
   const all=await db.ref('withdraws').orderByChild('uid').equalTo(uid).limitToLast(20).get();
   return res.json({name:u.name,mobile:u.mobile,code,balance:await get('wallets/'+uid+'/balance')||0,team:Object.values(await get('referrals/'+uid)||{}),withdraws:Object.values(all.val()||{}).reverse(),min:MIN});
  }
  if(b.action==='withdraw'){
   const amount=money(b.amount),method=String(b.method),number=String(b.number||'');
   if(amount<MIN)fail('সর্বনিম্ন '+MIN+' টাকা');
   if(!['bKash','Nagad','Rocket'].includes(method)||!/^01\d{9,10}$/.test(number))fail('মাধ্যম ও নম্বর ঠিক করে দিন');
   let ok=false;const r=await db.ref('wallets/'+uid+'/balance').transaction(v=>{ok=false;if(v===null)return 0;if(v<amount)return;ok=true;return v-amount});
   if(!r.committed||!ok)fail('পর্যাপ্ত ব্যালেন্স নেই');
   try{await db.ref('withdraws').push({uid,amount,method,number,status:'pending',time:Date.now()})}catch(e){await add(db,uid,amount);throw e}
   return res.json({ok:true});
  }
  if(await get('admins/'+uid)!==true)fail('অ্যাডমিন অনুমতি নেই। UID: '+uid,403);
  if(b.action==='admin'){
   const w=(await db.ref('withdraws').orderByChild('status').equalTo('pending').limitToFirst(100).get()).val()||{};
   const users=await get('users')||{},wal=await get('wallets')||{};
   return res.json({withdraws:Object.entries(w).map(([id,x])=>({id,...x,name:(users[x.uid]||{}).name})),users:Object.entries(users).map(([id,x])=>({uid:id,name:x.name,mobile:x.mobile,code:x.id,balance:(wal[id]||{}).balance||0}))});
  }
  if(b.action==='decide'){
   const id=String(b.id);if(!/^[\w-]+$/.test(id))fail('ভুল অনুরোধ');
   const next=b.approve===true?'approved':'rejected';let done=false;
   const r=await db.ref('withdraws/'+id+'/status').transaction(s=>{done=false;if(s===null)return null;if(s!=='pending')return;done=true;return next});
   if(!r.committed||!done)fail('আগেই নিষ্পত্তি হয়েছে');
   if(next==='rejected'){const w=await get('withdraws/'+id);await add(db,w.uid,w.amount)}
   return res.json({ok:true});
  }
  if(b.action==='credit'){
   const n=money(b.amount),to=String(b.uid);if(!/^\w+$/.test(to)||!await get('users/'+to))fail('ইউজার পাওয়া যায়নি');
   await add(db,to,n);await db.ref('ledger').push({uid:to,amount:n,by:uid,time:Date.now()});return res.json({ok:true});
  }
  fail('অজানা অনুরোধ');
 }catch(e){if(!e.show)console.error(e);res.status(e.show?e.code:500).json({error:e.show?e.message:'সার্ভার সমস্যা'})}
};
