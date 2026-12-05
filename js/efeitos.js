/* ===== Sobre mim: o bloco "Back-end" desce conforme o scroll ===== */
const home=document.getElementById('inicio'),elL=home.querySelector('.left'),elR=home.querySelector('.right'),
  elP=document.getElementById('photo'),about=home.querySelector('.about'),more=document.getElementById('more'),elQ=home.querySelector('.quote');
let goal=0,now=0,loop=0,last=0;
const calm=matchMedia('(prefers-reduced-motion:reduce)'),isM=()=>document.body.classList.contains('m');
const ease=t=>{t=Math.max(0,Math.min(1,t));return t*t*(3-2*t)};
function paintScroll(){
  if(isM()){[elL,elR,elP,about,elQ].forEach(e=>e.removeAttribute('style'));return}
  const H=stage.offsetHeight,drop=(H-212)-(H/2-150),m=ease(now),out=ease(now/.65),inn=ease((now-.45)/.55);
  elL.style.transform=`translateY(${drop*m}px)`;
  elQ.style.opacity=1-ease(now/.35);   /* a descrição some para não repetir o "Sobre mim" */
  elP.style.transform=`translateY(${-130*out}px) scale(${1-.08*out})`;elP.style.opacity=1-out;
  elR.style.transform=`translateY(${-170*out}px)`;elR.style.opacity=1-out;
  about.style.opacity=inn;about.style.transform=`translateY(${70*(1-inn)}px)`;
  about.style.visibility=inn?'visible':'hidden';about.style.pointerEvents=inn>.9?'auto':'none';
  more.style.opacity=1-ease(now*4);more.style.visibility=now>.25?'hidden':'visible';
}
function tick(t){
  const dt=Math.min(.05,(t-last)/1000);last=t;
  now+=(goal-now)*(1-Math.exp(-dt*12));   /* desce devagar, sem tranco */
  if(Math.abs(goal-now)<.001)now=goal;
  paintScroll();loop=now==goal?0:requestAnimationFrame(tick);
}
function scrollTo01(v){
  goal=Math.max(0,Math.min(1,v));
  if(calm.matches){now=goal;paintScroll();return}
  if(!loop){last=performance.now();loop=requestAnimationFrame(tick)}
}
const canScroll=()=>!isM()&&home.classList.contains('on')&&!drawer.classList.contains('on');
addEventListener('wheel',e=>{if(canScroll()&&!e.ctrlKey)scrollTo01(goal+e.deltaY*(e.deltaMode?40:1)/320)},{passive:true});
let ty=null;
addEventListener('touchstart',e=>ty=e.touches[0].clientY,{passive:true});
addEventListener('touchmove',e=>{const y=e.touches[0].clientY;if(canScroll()&&ty!==null)scrollTo01(goal+(ty-y)/260);ty=y},{passive:true});
addEventListener('keydown',e=>{
  if(!canScroll())return;
  if(e.key=='ArrowDown'||e.key=='PageDown')scrollTo01(1);
  if(e.key=='ArrowUp'||e.key=='PageUp')scrollTo01(0);
});
more.onclick=()=>scrollTo01(1);
$('[data-go]').forEach(b=>b.addEventListener('click',()=>{goal=now=0;paintScroll();if(openIndex>=0)openProject(-1)}));
addEventListener('resize',paintScroll);

/* ===== Projetos ===== */
const deck=document.querySelector('.deck');
let openIndex=-1;
const esc=s=>s.replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;');
function markdown(src){
  const inline=s=>esc(s).replace(/`([^`]+)`/g,'<code>$1</code>').replace(/\*\*([^*]+)\*\*/g,'<strong>$1</strong>')
    .replace(/\[([^\]]+)\]\((https?:[^)\s]+)\)/g,'<a href="$2" target="_blank" rel="noopener"><u>$1</u></a>');
  let out='',list=false,code=null;
  const end=()=>{if(list){out+='</ul>';list=false}};
  for(const line of src.trim().split('\n')){
    if(line.trim().startsWith('```')){end();if(code===null)code=[];else{out+=`<pre><code>${esc(code.join('\n'))}</code></pre>`;code=null}continue}
    if(code!==null){code.push(line);continue}
    const h=line.match(/^\s*(#{1,3})\s+(.*)/),li=line.match(/^\s*[-*]\s+(.*)/);
    if(li){if(!list){out+='<ul>';list=true}out+=`<li>${inline(li[1])}</li>`;continue}
    end();
    if(h)out+=`<h${h[1].length}>${inline(h[2])}</h${h[1].length}>`;
    else if(line.trim())out+=`<p>${inline(line.trim())}</p>`;
  }
  end();return out;
}
const YT=/(?:youtu\.be\/|v=|embed\/)([\w-]{11})/;
/* Vídeo do projeto aberto: começa tocando sozinho (YouTube com autoplay) */
function videoHTML(p){
  const url=p.video,y=url.match(YT);
  if(y)return`<iframe src="https://www.youtube-nocookie.com/embed/${y[1]}?autoplay=1&rel=0&playsinline=1" allow="autoplay; encrypted-media; picture-in-picture; fullscreen" allowfullscreen title="Vídeo"></iframe>`;
  if(url)return`<video src="${esc(url)}"${p.poster?` poster="${esc(p.poster)}"`:''} controls autoplay playsinline preload="auto"></video>`;
  return`<p></p>`;
}
/* Capa do cartão (quando está fechado ou pequeno): imagem do primeiro quadro do vídeo */
function capaHTML(p){
  const y=p.video.match(YT),src=p.poster||(y?`https://i.ytimg.com/vi/${y[1]}/hqdefault.jpg`:'');
  if(src)return`<img class="poster" src="${esc(src)}" alt="" decoding="async">`;
  if(p.video)return`<video class="poster" src="${esc(p.video)}#t=0.1" muted playsinline preload="metadata" tabindex="-1"></video>`;
  return'';
}
function renderProjects(){
  const t=T[cur];let side=0;
  deck.classList.toggle('open',openIndex>=0);
  PROJETOS.forEach((p,i)=>{
    const el=deck.children[i],sel=i==openIndex,d=p[cur],det=el.querySelector('.detail');
    el.classList.toggle('sel',sel);el.classList.toggle('low',openIndex>=0&&!sel&&side++==1);
    el.querySelector('.cover').innerHTML=`<strong>${esc(d.titulo)}</strong><span>${esc(d.resumo)}</span><em>${t.open}</em>`;
    if(!sel){det.innerHTML='';return}
    if(!det.firstChild){   /* monta uma vez ao abrir: trocar o idioma não reinicia o vídeo */
      det.innerHTML=`<header><h2></h2>${p.repo?`<a class="repo" href="${p.repo}" target="_blank" rel="noopener"></a>`:''}<button class="back-btn"></button></header>
        <div class="video">${videoHTML(p)}</div>
        <div class="readme" tabindex="0"></div>`;
      det.querySelector('.back-btn').onclick=()=>openProject(-1);
      const v=det.querySelector('video');   /* o clique do usuário libera o som; se o navegador recusar, toca sem som */
      if(v){const r=v.play();if(r)r.catch(()=>{v.muted=true;v.play().catch(()=>{})})}
    }
    if(det.dataset.l!==cur){det.dataset.l=cur;det.querySelector('.readme').innerHTML=markdown((cur=='en'?READMES_EN:READMES)[i])}
    det.querySelector('h2').textContent=d.titulo;
    const rp=det.querySelector('.repo');if(rp)rp.textContent=t.code;
    det.querySelector('.back-btn').textContent=t.close;
    const nv=det.querySelector('.video p');if(nv)nv.textContent=t.novideo;
  });
}
function openProject(i){openIndex=i;renderProjects()}
PROJETOS.forEach((p,i)=>{
  const a=document.createElement('article');a.className='proj';a.style.setProperty('--i',i);
  a.innerHTML=capaHTML(p)+'<button class="cover"></button><div class="detail"></div>';
  a.querySelector('.cover').onclick=()=>{openProject(i);if(isM())setTimeout(()=>a.scrollIntoView({block:'start'}),30)};
  deck.appendChild(a);
});
addEventListener('keydown',e=>{if(e.key=='Escape'&&openIndex>=0)openProject(-1)});

/* ===== Formulário de contato ===== */
document.getElementById('form').addEventListener('submit',async e=>{
  e.preventDefault();
  const form=e.target,status=document.getElementById('status'),btn=form.querySelector('button'),g=GOOGLE_FORM;
  const say=k=>{status.dataset.t=k;status.textContent=T[cur][k]};
  if(!g.link||!g.nome||!g.email||!g.mensagem){say('off');return}
  const body=new URLSearchParams();
  for(const k of ['nome','email','mensagem'])body.append(g[k],form.elements[k].value);
  btn.disabled=true;say('sending');
  try{await fetch(g.link,{method:'POST',mode:'no-cors',body});form.reset();say('sent')}
  catch{say('fail')}
  btn.disabled=false;
});
