(() => {
  const form=document.querySelector('#entry-auth'); if(!form)return;
  const status=document.querySelector('#entry-auth-status');
  if(location.hash==='#conta')document.querySelector('#conta').open=true;
  if(!window.supabase){status.textContent='Não foi possível carregar o acesso à conta.';return;}
  const db=window.supabase.createClient('https://uyboyqtcnehvknxzuzid.supabase.co','sb_publishable_h1s5YxX3aaWzh_SvlcyJsQ_yJpxACD4');
  form.addEventListener('submit',async event=>{event.preventDefault();const email=form.elements.email.value.trim(),password=form.elements.password.value;const signup=event.submitter.value==='signup';status.textContent='Aguarde…';try{const {data,error}=signup?await db.auth.signUp({email,password,options:{emailRedirectTo:'https://maycon-rezende.github.io/terra-media/index.html'}}):await db.auth.signInWithPassword({email,password});if(error)throw error;form.reset();status.textContent=signup&&!data.session?'Confira seu e-mail para confirmar a conta. Depois, retorne aos portões.':'Conta conectada. Digite mellon para abrir os portões.';}catch{status.textContent='Não foi possível acessar a conta. Confira os dados e tente novamente.';}});
  db.auth.getSession().then(({data})=>{if(data.session)status.textContent='Conta conectada. Digite mellon para abrir os portões.';});
})();
