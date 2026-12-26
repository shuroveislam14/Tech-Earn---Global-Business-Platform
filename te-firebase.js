(function(){
  'use strict';
  var config={apiKey:'AIzaSyAt8ybATSlffKj6vDFZ7UsoJdpipFYgywo',authDomain:'techearnglobalbusinessplatform.firebaseapp.com',databaseURL:'https://techearnglobalbusinessplatform-default-rtdb.firebaseio.com',projectId:'techearnglobalbusinessplatform',storageBucket:'techearnglobalbusinessplatform.firebasestorage.app',messagingSenderId:'947483153265',appId:'1:947483153265:web:a05a1a9f2ea66385249cd0'};
  if(!window.firebase)throw new Error('Firebase SDK unavailable');
  if(!firebase.apps.length)firebase.initializeApp(config);
  window.TE_FIREBASE={config:config,auth:firebase.auth(),db:firebase.database(),
    api:async function(body){var u=firebase.auth().currentUser,headers={'Content-Type':'application/json'};if(u)headers.Authorization='Bearer '+await u.getIdToken();var r=await fetch('/api/te',{method:'POST',headers:headers,body:JSON.stringify(body),cache:'no-store'});var d=await r.json().catch(function(){return{error:'Server response পাওয়া যায়নি'}});if(!r.ok||d.error)throw new Error(d.error||'অনুরোধ সম্পন্ন হয়নি');return d;},
    mobileEmail:function(m){return String(m).replace(/\D/g,'').slice(-11)+'@users.techearn.app'}
  };
})();
