(function(){
if(!window.firebase)return;
const app=firebase.initializeApp(TE_CONFIG,'teSite');
app.database().ref('site').on('value',s=>{
  const d=s.val()||{},f=d.features||{};
  const n=document.querySelector('[data-notice]'); if(n&&d.notice)n.textContent=d.notice;
  document.querySelectorAll('[data-f]').forEach(el=>{
    const x=f[el.dataset.f]; if(!x)return;
    const put=(q,v)=>{const t=el.querySelector(q); if(t&&v)t.textContent=v};
    if(el.classList.contains('tile')){el.hidden=x.enabled===false;put('span',x.name);put('i',x.icon);return}
    put('h1',x.name);put('.big',x.icon);put('.desc',x.desc);
    put('.content',x.enabled===false?'এই সেবাটি এখন বন্ধ আছে।':x.content);
  });
},e=>console.warn('site data:',e.message));
})();
