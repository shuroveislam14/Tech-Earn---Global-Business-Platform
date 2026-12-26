/* Tech Earn v10 authentication guard. Must load in <head> after Firebase compat app/auth SDK. */
(function(){
  'use strict';
  var root=document.documentElement;
  root.style.visibility='hidden';
  var next=location.pathname+location.search+location.hash;
  var login='/login?next='+encodeURIComponent(next);
  var cfg={apiKey:'AIzaSyAt8ybATSlffKj6vDFZ7UsoJdpipFYgywo',authDomain:'techearnglobalbusinessplatform.firebaseapp.com',databaseURL:'https://techearnglobalbusinessplatform-default-rtdb.firebaseio.com',projectId:'techearnglobalbusinessplatform',appId:'1:947483153265:web:a05a1a9f2ea66385249cd0'};
  function deny(){try{localStorage.removeItem('tn_s')}catch(e){}location.replace(login)}
  try{
    if(!window.firebase||!firebase.auth){document.addEventListener('DOMContentLoaded',function(){document.body.textContent='নিরাপদ লগইন যাচাই করা যায়নি। পেজটি রিফ্রেশ করুন।';root.style.visibility='visible'});return}
    if(!firebase.apps.length)firebase.initializeApp(cfg);
    firebase.auth().onAuthStateChanged(async function(user){
      if(!user||user.isAnonymous||!user.email){deny();return}
      try{
        var token=await user.getIdToken();
        var r=await fetch('/api/te',{method:'POST',headers:{'Content-Type':'application/json','Authorization':'Bearer '+token},body:JSON.stringify({action:'me'}) ,cache:'no-store'});
        var d=await r.json();
        if(!r.ok||d.error||!d.uid||d.status==='blocked'){await firebase.auth().signOut();deny();return}
        try{localStorage.setItem('tn_uid',user.uid);localStorage.setItem('tn_s','1')}catch(e){}
        root.style.visibility='';
      }catch(e){document.addEventListener('DOMContentLoaded',function(){document.body.innerHTML='<main style="max-width:520px;margin:12vh auto;padding:24px;font:16px sans-serif;background:#fff;border:1px solid #ddd;border-radius:16px;color:#18352e"><h2>নিরাপদ সংযোগ যাচাই করা যায়নি</h2><p>ইন্টারনেট বা সার্ভার সংযোগ পরীক্ষা করে আবার চেষ্টা করুন। যাচাই সম্পন্ন না হওয়া পর্যন্ত ব্যক্তিগত পেজ বন্ধ থাকবে।</p><button onclick="location.reload()">আবার চেষ্টা করুন</button> <a href="/login">লগইন</a></main>';root.style.visibility='visible'})}
    });
    addEventListener('pageshow',function(e){if(e.persisted)location.reload()});
  }catch(e){root.style.visibility='';console.error('Tech Earn auth guard',e)}
})();
