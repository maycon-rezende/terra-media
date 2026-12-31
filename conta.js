(() => {
  const form=document.querySelector('#entry-auth'); if(!form)return;
  const status=document.querySelector('#entry-auth-status');
  if(location.hash==='#conta')document.querySelector('#conta').open=true;
  if(!window.supabase){status.textContent='Não foi possível carregar o acesso à conta.';return;}
  const db=window.supabase.createClient('https://uyboyqtcnehvknxzuzid.supabase.co','sb_publishable_h1s5YxX3aaWzh_SvlcyJsQ_yJpxACD4');
  const googleButton=document.querySelector('#entry-google');
  googleButton.addEventListener('click',async()=>{googleButton.disabled=true;status.textContent='Abrindo o acesso com Google…';try{const {error}=await db.auth.signInWithOAuth({provider:'google',options:{redirectTo:'https://maycon-rezende.github.io/terra-media/index.html#conta'}});if(error)throw error;}catch{googleButton.disabled=false;status.textContent='Não foi possível iniciar o acesso com Google. Tente novamente.';}});
  fetch('https://uyboyqtcnehvknxzuzid.supabase.co/auth/v1/settings',{headers:{apikey:'sb_publishable_h1s5YxX3aaWzh_SvlcyJsQ_yJpxACD4'}}).then(response=>response.ok?response.json():null).then(settings=>{if(settings?.external?.google)googleButton.hidden=false;}).catch(()=>{});
  form.addEventListener('submit',async event=>{event.preventDefault();const email=form.elements.email.value.trim(),password=form.elements.password.value;const signup=event.submitter.value==='signup';status.textContent='Aguarde…';try{const {data,error}=signup?await db.auth.signUp({email,password,options:{emailRedirectTo:'https://maycon-rezende.github.io/terra-media/index.html'}}):await db.auth.signInWithPassword({email,password});if(error)throw error;form.reset();status.textContent=signup&&!data.session?'Confira seu e-mail para confirmar a conta. Depois, retorne aos portões.':'Conta conectada. Digite mellon para abrir os portões.';}catch{status.textContent='Não foi possível acessar a conta. Confira os dados e tente novamente.';}});
  const passwordForm=document.querySelector('#entry-password');
  const showSession=session=>{passwordForm.hidden=!session;if(session){document.querySelector('#conta').open=true;status.textContent='Conta conectada. Digite mellon para abrir os portões.';}};
  db.auth.onAuthStateChange((_event,session)=>showSession(session));
  db.auth.getSession().then(({data})=>showSession(data.session));
  passwordForm.addEventListener('submit',async event=>{event.preventDefault();const a=passwordForm.elements.novaSenha.value,b=passwordForm.elements.confirmarSenha.value;if(a!==b){status.textContent='As senhas não coincidem.';return;}try{const {error}=await db.auth.updateUser({password:a});if(error)throw error;passwordForm.reset();status.textContent='Senha atualizada. Guarde sua senha para entrar novamente.';}catch{status.textContent='Não foi possível atualizar a senha. Tente novamente.';}});
})();
