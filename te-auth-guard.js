/* Signed-in users only. Real data protection is in database.rules.json and api/te.js. */
(function(){
  var root=document.documentElement;root.style.visibility='hidden';
  var login='/login?next='+encodeURIComponent(location.pathname+location.search);
  if(!window.firebase||!firebase.auth){root.style.visibility='';document.addEventListener('DOMContentLoaded',function(){document.body.textContent='সংযোগ যাচাই করা যায়নি। ইন্টারনেট দেখে পেজটি রিফ্রেশ করুন।'});window.stop&&setTimeout(window.stop,0);return}
  if(!firebase.apps.length)firebase.initializeApp({apiKey:'AIzaSyAt8ybATSlffKj6vDFZ7UsoJdpipFYgywo',authDomain:'techearnglobalbusinessplatform.firebaseapp.com',databaseURL:'https://techearnglobalbusinessplatform-default-rtdb.firebaseio.com',projectId:'techearnglobalbusinessplatform',appId:'1:947483153265:web:a05a1a9f2ea66385249cd0'});
  firebase.auth().onAuthStateChanged(function(u){
    if(!u||u.isAnonymous||!u.email){root.style.visibility='hidden';try{localStorage.setItem('tn_s','0')}catch(e){}location.replace(login);return}
    var s=document.createElement('style');s.textContent='#dw a[href="login.html"],#dw a[href="register.html"]{display:none}';root.appendChild(s);
    root.style.visibility='';
  });
  addEventListener('pageshow',function(e){if(e.persisted)location.reload()});
})();
