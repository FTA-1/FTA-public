/* FTA 21+ guard for standalone public feature pages.
   Uses the same public Supabase client configuration as index.html.
   Server-side RLS and Edge Function checks remain the security boundary. */
(function(){
  var gate=document.getElementById('ftaAgeGuard');
  if(!gate) return;
  var message=gate.querySelector('[data-age-message]');
  function show(text){
    if(message) message.textContent=text;
    gate.style.display='flex';
  }
  function allow(){ gate.remove(); }
  function verify(){
    if(!window.supabase){ show('Account verification is unavailable. Connect to the internet and open the main FTA app.'); return; }
    var sb=window.supabase.createClient('https://vgsacqpxoejjolftqgod.supabase.co','eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InZnc2FjcXB4b2Vqam9sZnRxZ29kIiwicm9sZSI6ImFub24iLCJpYXQiOjE3OTExNDE1NjIsImV4cCI6MjEwNjcxNzU2Mn0.vWUj524y8rWIV0VN3pNlYMztaGlt4s1Nqy4ZJ0-n-7s',{
      auth:{persistSession:true,autoRefreshToken:true}
    });
    sb.auth.getSession().then(async function(r){
      if(!r.data || !r.data.session){
        show('Sign in to Forex Trading Academy and complete the 21+ age assessment before opening this page.');
        return;
      }
      var result=await sb.functions.invoke('verify-age',{body:{}});
      if(result.error || !result.data || result.data.eligible!==true){
        show('This page requires a current 21+ age assessment. Open the main FTA app to complete it.');
        return;
      }
      allow();
    }).catch(function(){
      show('Could not verify your age. Reconnect and try again.');
    });
  }
  if(window.supabase){ verify(); return; }
  var loader=document.createElement('script');
  loader.src='https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2/dist/umd/supabase.js';
  loader.onload=verify;
  loader.onerror=function(){show('Account verification could not load. Connect to the internet and retry.');};
  document.head.appendChild(loader);
})();
