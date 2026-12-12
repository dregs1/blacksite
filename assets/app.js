let data=[],cat='Todos';
const grid=document.querySelector('#grid'),filters=document.querySelector('#filters'),search=document.querySelector('#search'),modal=document.querySelector('#modal'),playerFrame=document.querySelector('#playerFrame');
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
function play(c){
  const name=String(c.name||c.nome||'Canal');
  const stream=String(c.stream||c.url||c.link||'').trim();
  document.querySelector('#playerTitle').textContent=name;
  document.querySelector('#msg').textContent='';
  if(!stream){document.querySelector('#msg').textContent='Este canal não tem endereço configurado no campo stream.';return}
  // Incorpora a página PHP original. Não extrai nem contorna o leitor/stream do fornecedor.
  modal.classList.add('open');
  playerFrame.src='about:blank';
  requestAnimationFrame(()=>{playerFrame.src=stream});
  document.querySelector('#msg').textContent='A carregar o leitor original. Se o fornecedor bloquear a incorporação, abre o endereço numa nova página ou pede-lhe um link oficial incorporável.';
}
function close(){
  modal.classList.remove('open');
  playerFrame.src='about:blank';
  document.querySelector('#msg').textContent='';
}
search.addEventListener('input',draw);
document.querySelector('#close').onclick=close;
modal.addEventListener('click',e=>{if(e.target===modal)close()});
document.querySelector('#menuBtn').onclick=()=>document.querySelector('#nav').classList.toggle('open');
document.querySelector('#year').textContent=new Date().getFullYear();
init();
