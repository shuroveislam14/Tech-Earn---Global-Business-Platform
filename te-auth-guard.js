/* Tech Earn shared page guard. Public pages must not include this file. */
(function(){
  'use strict';
  var cfg={apiKey:'AIzaSyAt8ybATSlffKj6vDFZ7UsoJdpipFYgywo',authDomain:'techearnglobalbusinessplatform.firebaseapp.com',databaseURL:'https://techearnglobalbusinessplatform-default-rtdb.firebaseio.com',projectId:'techearnglobalbusinessplatform',appId:'1:947483153265:web:a05a1a9f2ea66385249cd0'};
  var login='/login?next='+encodeURIComponent(location.pathname+location.search);
  function load(src){return new Promise(function(resolve,reject){var s=document.createElement('script');s.src=src;s.onload=resolve;s.onerror=reject;document.head.appendChild(s);});}
  function showError(){document.documentElement.innerHTML='<meta name="viewport" content="width=device-width,initial-scale=1"><main style="font:16px sans-serif;max-width:520px;margin:15vh auto;padding:24px;text-align:center"><h2>সংযোগ যাচাই করা যাচ্ছে না</h2><p>Firebase Authentication লোড হয়নি। ইন্টারনেট সংযোগ পরীক্ষা করে আবার চেষ্টা করুন।</p><a href="/login">Login</a></main>';}
  (async function(){
    try{
      if(!window.firebase) await load('https://www.gstatic.com/firebasejs/10.12.2/firebase-app-compat.js');
      if(!window.firebase.auth) await load('https://www.gstatic.com/firebasejs/10.12.2/firebase-auth-compat.js');
      var app=firebase.apps.some(function(x){return x.name==='[DEFAULT]';})?firebase.app():firebase.initializeApp(cfg);
      var auth=app.auth();
      auth.onAuthStateChanged(function(user){
        if(!user){location.replace(login);return;}
        // Keep a legacy marker only for older UI widgets; never use it as the security check.
        try{localStorage.setItem('tn_uid',user.uid);localStorage.setItem('tn_s','1');}catch(e){}
      });
    }catch(e){console.error('Tech Earn auth guard:',e);showError();}
  })();
})();
