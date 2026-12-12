let data=[],cat='Todos',hlsInstance=null;
const grid=document.querySelector('#grid'),filters=document.querySelector('#filters'),search=document.querySelector('#search'),modal=document.querySelector('#modal'),playerFrame=document.querySelector('#playerFrame'),playerVideo=document.querySelector('#playerVideo'),msg=document.querySelector('#msg'),openOriginal=document.querySelector('#openOriginal');
async function init(){
  try{
    const r=await fetch('./channels.json',{cache:'no-store'});
    if(!r.ok) throw new Error('HTTP '+r.status);
    const payload=await r.json();
    data=Array.isArray(payload)?payload:(payload.channels||[]);
    if(!Array.isArray(data)) throw new Error('Formato inválido: falta channels no JSON.');
    document.querySelector('#count').textContent=data.length+' canais';
    drawFilters();draw();
  }catch(e){
    document.querySelector('#count').textContent='Erro';
    grid.textContent='Não foi possível carregar channels.json: '+e.message;
  }
}
function drawFilters(){
  filters.innerHTML='';
  ['Todos',...new Set(data.map(x=>x.category||'Outros'))].forEach(c=>{
    let b=document.createElement('button');b.className='filter'+(c===cat?' active':'');b.textContent=c;
    b.onclick=()=>{cat=c;drawFilters();draw()};filters.append(b)
  })
}
function draw(){
  let q=search.value.toLocaleLowerCase('pt-PT');
  let items=data.filter(x=>(cat==='Todos'||(x.category||'Outros')===cat)&&(`${x.name||x.nome||''} ${x.category||x.categoria||''}`).toLocaleLowerCase('pt-PT').includes(q));
  grid.innerHTML='';
  if(!items.length){grid.textContent='Não existem canais nesta categoria/pesquisa.';return;}
  items.forEach(c=>{
    let b=document.createElement('button');b.className='channel';
    const name=String(c.name||c.nome||'Canal'),logo=String(c.logo||c.image||'');
    if(logo){let im=document.createElement('img');im.className='logo';im.src=logo;im.alt=name;im.onerror=()=>im.replaceWith(placeholder(name));b.append(im)}
    else b.append(placeholder(name));
    let h=document.createElement('h3');h.textContent=name;let s=document.createElement('small');s.textContent=c.category||c.categoria||'Outros';b.append(h,s);
    b.onclick=()=>play(c);grid.append(b)
  })
}
function placeholder(n){let d=document.createElement('div');d.className='placeholder';d.textContent=n.split(/\s+/).slice(0,2).map(x=>x[0]||'').join('').toUpperCase();return d}
function resetPlayers(){
  if(hlsInstance){try{hlsInstance.destroy()}catch(e){}hlsInstance=null}
  playerVideo.pause();playerVideo.removeAttribute('src');playerVideo.load();
  playerVideo.style.display='none';
  playerFrame.src='about:blank';playerFrame.style.display='none';
  if(openOriginal){openOriginal.hidden=true;openOriginal.removeAttribute('href');}
}
function play(c){
  const name=String(c.name||c.nome||'Canal');
  const stream=String(c.stream||c.url||c.link||'').trim();
  document.querySelector('#playerTitle').textContent=name;
  msg.textContent='';
  if(!stream){msg.textContent='Este canal não tem endereço configurado no campo stream.';return}
  modal.classList.add('open');
  resetPlayers();
  // Liga o áudio por defeito. O utilizador pode ajustar o volume nos controlos do vídeo.
  playerVideo.muted=false;playerVideo.defaultMuted=false;playerVideo.volume=1;
  const isHls=/\.m3u8(?:$|[?#])/i.test(stream);
  const isMp4=/\.(mp4|webm|ogg)(?:$|[?#])/i.test(stream);
  if(isHls||isMp4){
    playerVideo.style.display='block';
    if(isHls && playerVideo.canPlayType('application/vnd.apple.mpegurl')){
      playerVideo.src=stream;
    }else if(isHls && window.Hls && Hls.isSupported()){
      hlsInstance=new Hls({enableWorker:true});
      hlsInstance.loadSource(stream);
      hlsInstance.attachMedia(playerVideo);
      hlsInstance.on(Hls.Events.ERROR,(event,info)=>{
        if(info.fatal) msg.textContent='Não foi possível reproduzir esta transmissão. Verifica o endereço, o acesso CORS e se o servidor fornece áudio.';
      });
    }else{
      playerVideo.src=stream;
    }
    const startPlayback=()=>{
      playerVideo.muted=false;playerVideo.volume=1;
      const p=playerVideo.play();
      if(p&&typeof p.catch==='function')p.catch(()=>{msg.textContent='Carrega em Reproduzir no vídeo. Se continuar sem som, verifica o volume do leitor e se a transmissão inclui uma faixa de áudio.'});
    };
    if(isHls && hlsInstance){
      playerVideo.addEventListener('canplay',startPlayback,{once:true});
    }else{
      playerVideo.addEventListener('canplay',startPlayback,{once:true});
    }
    msg.textContent='Leitor direto: som ativado por defeito. Usa os controlos do vídeo para ajustar o volume.';
  }else{
    // Páginas PHP/players externos continuam incorporados sem tentar alterar o seu conteúdo.
    playerFrame.style.display='block';
    playerFrame.src=stream;
    if(openOriginal){openOriginal.href=stream;openOriginal.hidden=false;}
    msg.textContent='Este canal usa um leitor externo. No vídeo, toca em “CLICK HERE TO UNMUTE” ou no ícone do altifalante. Se o botão não responder dentro do site, usa “Abrir leitor original com som”. O site não consegue retirar o modo silencioso de um leitor alojado noutro domínio.';
  }
}
function close(){
  modal.classList.remove('open');
  resetPlayers();
  msg.textContent='';
}
search.addEventListener('input',draw);
document.querySelector('#close').onclick=close;
modal.addEventListener('click',e=>{if(e.target===modal)close()});
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&modal.classList.contains('open'))close()});
document.querySelector('#menuBtn').onclick=()=>document.querySelector('#nav').classList.toggle('open');
document.querySelector('#year').textContent=new Date().getFullYear();
init();
