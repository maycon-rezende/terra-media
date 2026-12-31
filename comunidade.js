(() => {
  const host = document.querySelector('#comunidade-rpg');
  if (!host) return;
  const status = host.querySelector('[role=status]');
  if (!window.supabase) { status.textContent = 'Não foi possível carregar a comunidade. Tente novamente mais tarde.'; return; }
  const db = window.supabase.createClient('https://uyboyqtcnehvknxzuzid.supabase.co', 'sb_publishable_h1s5YxX3aaWzh_SvlcyJsQ_yJpxACD4');
  const loginPrompt = host.querySelector('#community-login-prompt');
  const editor = host.querySelector('#community-editor');
  const list = host.querySelector('#community-list');
  const filter = host.querySelector('#community-search');
  let user = null, records = [], editing = null;
  const fields = ['nome','jogador','povo','origem','classe','sistema','campanha','aparencia','historia','habilidades','equipamentos','feitos'];
  const required = ['nome','jogador','origem','sistema','historia','feitos'];
  const message = text => { status.textContent = text; };
  const make = (tag, text, className) => { const node = document.createElement(tag); node.textContent = text; if (className) node.className = className; return node; };
  function render() {
    const term = filter.value.normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase().trim();
    const matching = records.filter(item => fields.map(field=>item[field]).join(' ').normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase().includes(term));
    list.replaceChildren();
    if (!matching.length) list.append(make('p', term ? 'Nenhum personagem encontrado.' : 'Ainda não há personagens publicados.'));
    matching.forEach(item => {
      const card = make('article','', 'community-card');
      card.append(make('h3',item.nome),make('p',[item.povo,item.origem,item.classe,item.sistema].filter(Boolean).join(' · '), 'community-meta'),make('p',`Criado por ${item.jogador}`));
      const story=make('details','');story.append(make('summary','Ver ficha completa'));for(const [key,label] of [['campanha','Campanha'],['aparencia','Aparência'],['historia','História'],['habilidades','Habilidades'],['equipamentos','Equipamentos'],['feitos','Feitos']])if(item[key])story.append(make('h4',label),make('p',item[key]));card.append(story);
      const exportButton=make('button','Exportar ficha JSON');exportButton.type='button';exportButton.addEventListener('click',()=>{const data=Object.fromEntries(fields.map(name=>[name,item[name]||'']));const url=URL.createObjectURL(new Blob([JSON.stringify(data,null,2)],{type:'application/json'}));const link=document.createElement('a');link.href=url;link.download='ficha-personagem.json';link.click();setTimeout(()=>URL.revokeObjectURL(url),1000);});card.append(exportButton);
      if(user && user.id===item.owner_id){const edit=make('button','Editar');edit.type='button';edit.addEventListener('click',()=>{editing=item.id;for(const name of fields) editor.elements[name].value=item[name]||'';editor.querySelector('button[type=submit]').textContent='Salvar alterações';editor.scrollIntoView({behavior:'smooth'});editor.elements.nome.focus();});const remove=make('button','Excluir');remove.type='button';remove.addEventListener('click',async()=>{if(!confirm('Excluir este personagem permanentemente?'))return;const {data,error}=await db.from('personagens_fanfic').delete().eq('id',item.id).select('id');if(error||!data.length){message('Não foi possível excluir. Tente novamente.');return;}message('Personagem excluído.');await load();});card.append(edit,remove);}
      list.append(card);
    });
  }
  async function load(){const {data,error}=await db.from('personagens_fanfic').select('*').order('criado_em',{ascending:false}).limit(100);if(error){message('Não foi possível carregar os personagens. Tente novamente.');return;}records=data;render();}
  function session(current){user=current?.user||null;loginPrompt.hidden=!!user;editor.hidden=!user;host.querySelector('#community-signout').hidden=!user;host.querySelector('#community-session').textContent=user?'Você entrou na sua conta. Seus personagens são públicos.':'';render();}
  const importer=host.querySelector('#character-import');
  importer.addEventListener('change',async()=>{const result=host.querySelector('#import-status');const file=importer.files[0];if(!file)return;if(file.size>100000){result.textContent='O arquivo deve ter até 100 KB.';importer.value='';return;}try{const obj=JSON.parse(await file.text());if(!obj||typeof obj!=='object'||Array.isArray(obj))throw Error();let count=0;for(const name of fields){if(typeof obj[name]==='string'){editor.elements[name].value=obj[name].slice(0,editor.elements[name].maxLength);count++;}}if(!count)throw Error();result.textContent='Ficha importada. Confira e complete os campos antes de publicar.';}catch{result.textContent='Arquivo inválido. Use um JSON com campos da ficha do portal.';}importer.value='';});
  host.querySelector('#community-signout').addEventListener('click',async()=>{await db.auth.signOut();editing=null;editor.reset();session(null);message('Você saiu da conta.');});
  host.querySelector('#community-cancel').addEventListener('click',()=>{editing=null;editor.reset();editor.querySelector('button[type=submit]').textContent='Publicar personagem';});
  editor.addEventListener('submit',async e=>{e.preventDefault();const payload={};for(const name of fields)payload[name]=editor.elements[name].value.trim();if(required.some(name=>!payload[name])){message('Preencha os campos obrigatórios.');return;}message('Salvando…');const {data,error}=editing?await db.from('personagens_fanfic').update(payload).eq('id',editing).select('id'):await db.from('personagens_fanfic').insert(payload).select('id');if(error||!data.length){message('Não foi possível salvar. Confira os campos e tente novamente.');return;}editing=null;editor.reset();editor.querySelector('button[type=submit]').textContent='Publicar personagem';message('Personagem publicado!');await load();});
  filter.addEventListener('input',render);db.auth.onAuthStateChange((_event,current)=>session(current));db.auth.getSession().then(({data})=>session(data.session));load();
})();
