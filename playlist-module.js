/* NEXO MUSIC · playlists e pastas locais */
(() => {
  'use strict';
  const DB='nexo-music-library-v1', STORE='playlists';
  const $=id=>document.getElementById(id);
  let lists=[];
  const uid=()=>crypto.randomUUID?crypto.randomUUID():'pl-'+Date.now()+'-'+Math.random().toString(16).slice(2);
  const esc=v=>String(v??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  function open(){return new Promise((ok,no)=>{const r=indexedDB.open(DB,2);r.onupgradeneeded=()=>{if(!r.result.objectStoreNames.contains('items'))r.result.createObjectStore('items',{keyPath:'id'});if(!r.result.objectStoreNames.contains(STORE))r.result.createObjectStore(STORE,{keyPath:'id'});};r.onsuccess=()=>ok(r.result);r.onerror=()=>no(r.error);});}
  async function all(){const d=await open();return new Promise((ok,no)=>{const q=d.transaction(STORE).objectStore(STORE).getAll();q.onsuccess=()=>{d.close();ok(q.result||[]);};q.onerror=()=>{d.close();no(q.error);};});}
  async function put(x){const d=await open();return new Promise((ok,no)=>{const q=d.transaction(STORE,'readwrite').objectStore(STORE).put(x);q.onsuccess=()=>{d.close();ok();};q.onerror=()=>{d.close();no(q.error);};});}
  async function del(id){const d=await open();return new Promise((ok,no)=>{const q=d.transaction(STORE,'readwrite').objectStore(STORE).delete(id);q.onsuccess=()=>{d.close();ok();};q.onerror=()=>{d.close();no(q.error);};});}
  function items(){return window.NEXO_LIBRARY?window.NEXO_LIBRARY():[];}
  function render(){
    const box=$('playlistList'),ps=$('playlistSelect'),ts=$('playlistTrack');if(!box||!ps||!ts)return;
    const songs=items();
    ps.innerHTML=lists.length?lists.map(p=>`<option value="${p.id}">${esc(p.name)}</option>`).join(''):'<option value="">Crie uma playlist primeiro</option>';
    ts.innerHTML=songs.length?songs.map(i=>`<option value="${i.id}">${esc(i.name)}</option>`).join(''):'<option value="">Nenhuma música salva</option>';
    if(!lists.length){box.innerHTML='<div class="playlist-empty">Crie sua primeira playlist para separar seus sons por projeto, álbum ou estilo.</div>';return;}
    box.innerHTML=lists.slice().sort((a,b)=>a.created-b.created).map(p=>{
      const tracks=(p.trackIds||[]).map(id=>songs.find(i=>i.id===id)).filter(Boolean);
      return `<article class="playlist-item"><div class="playlist-head"><div><b>📁 ${esc(p.name)}</b><span class="mut"> · ${tracks.length} faixa(s)</span></div><div class="playlist-actions"><button data-play="${p.id}" class="cy" aria-label="Abrir a primeira faixa de ${esc(p.name)}">▶ Abrir primeira</button><button data-rename="${p.id}">Renomear</button><button data-remove="${p.id}" class="danger">Excluir</button></div></div><div class="playlist-tracks">${tracks.length?tracks.map((i,n)=>`<div class="playlist-track"><span>${n+1}. ${esc(i.name)}</span><div><button data-open="${p.id}:${i.id}" class="cy" aria-label="Abrir ${esc(i.name)}">▶</button><button data-up="${p.id}:${i.id}" aria-label="Mover ${esc(i.name)} para cima">↑</button><button data-down="${p.id}:${i.id}" aria-label="Mover ${esc(i.name)} para baixo">↓</button><button data-post="${p.id}:${i.id}" class="ok">Postar</button><button data-unlink="${p.id}:${i.id}" aria-label="Remover ${esc(i.name)} da playlist">×</button></div></div>`).join(''):'<span class="mut">Nenhuma faixa ainda.</span>'}</div></article>`;
    }).join('');
    bind();
  }
  async function add(){const pid=$('playlistSelect').value,tid=$('playlistTrack').value,p=lists.find(x=>x.id===pid);if(!p||!tid){set('Escolha uma playlist e uma música.','err');return;}p.trackIds=p.trackIds||[];if(!p.trackIds.includes(tid)){p.trackIds.push(tid);await put(p);render();set('Música adicionada à playlist.','ok');}else set('Essa música já está nessa playlist.','');}
  async function create(){const name=($('playlistName').value||'').trim();if(!name){set('Digite um nome para a playlist.','err');return;}const p={id:uid(),name,trackIds:[],created:Date.now()};await put(p);lists.push(p);$('playlistName').value='';render();set('Playlist criada.','ok');}
  function set(msg,kind=''){const el=$('playlistStatus');if(el){el.textContent=msg;el.className='drive-status '+kind;}}
  async function move(pid,tid,dir){const p=lists.find(x=>x.id===pid);if(!p)return;const i=p.trackIds.indexOf(tid),j=i+dir;if(i<0||j<0||j>=p.trackIds.length)return;[p.trackIds[i],p.trackIds[j]]=[p.trackIds[j],p.trackIds[i]];await put(p);render();}
  function openTrack(tid){const i=items().find(x=>x.id===tid);if(i?.blob){window.__nexoLastExport={blob:i.blob,name:i.name};document.querySelector('[data-tab="tabMix"]')?.click();set(`Faixa “${i.name}” aberta no estúdio. Escolha WAV, MP3 ou vídeo social.`,'ok');}else set('Essa faixa é apenas um link. Importe o arquivo para abrir no estúdio.','err');}
  function bind(){
    document.querySelectorAll('[data-remove]').forEach(b=>b.onclick=async()=>{if(confirm('Excluir esta playlist? Os arquivos não serão apagados.')){await del(b.dataset.remove);lists=lists.filter(x=>x.id!==b.dataset.remove);render();}});
    document.querySelectorAll('[data-rename]').forEach(b=>b.onclick=async()=>{const p=lists.find(x=>x.id===b.dataset.rename),n=prompt('Novo nome da playlist:',p.name);if(n&&n.trim()){p.name=n.trim();await put(p);render();}});
    document.querySelectorAll('[data-unlink]').forEach(b=>b.onclick=async()=>{const [pid,tid]=b.dataset.unlink.split(':');const p=lists.find(x=>x.id===pid);if(!p)return;p.trackIds=p.trackIds.filter(x=>x!==tid);await put(p);render();});
    document.querySelectorAll('[data-up]').forEach(b=>{const [p,t]=b.dataset.up.split(':');b.onclick=()=>move(p,t,-1);});
    document.querySelectorAll('[data-down]').forEach(b=>{const [p,t]=b.dataset.down.split(':');b.onclick=()=>move(p,t,1);});
    document.querySelectorAll('[data-open]').forEach(b=>b.onclick=()=>openTrack(b.dataset.open.split(':')[1]));
    document.querySelectorAll('[data-post]').forEach(b=>b.onclick=()=>{const tid=b.dataset.post.split(':')[1],i=items().find(x=>x.id===tid);if(i?.blob&&window.NEXO_SOCIAL?.prepare)window.NEXO_SOCIAL.prepare(i.blob,i.name);else set('Essa faixa é apenas um link. Importe o arquivo para postar.','err');});
    document.querySelectorAll('[data-play]').forEach(b=>b.onclick=()=>{const p=lists.find(x=>x.id===b.dataset.play);openTrack(p?.trackIds?.[0]);});
  }
  function init(){const c=$('btnCreatePlaylist');if(c)c.onclick=create;const a=$('btnAddPlaylistTrack');if(a)a.onclick=add;all().then(x=>{lists=x;render();}).catch(()=>set('Não foi possível abrir as playlists locais.','err'));}
  window.NEXO_PLAYLISTS={render};window.addEventListener('DOMContentLoaded',init);
})();
