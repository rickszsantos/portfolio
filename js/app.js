/* Textos (português e inglês), menu, idioma e ajuste de tela */
const T={
pt:{off:"O formulário ainda não está conectado. Use o e-mail.",fail:"Não foi possível enviar. Confira sua conexão ou use o e-mail.",sent:"Mensagem enviada.",sending:"Enviando...",send:"Enviar mensagem",fmsg:"Mensagem",fmail:"Seu e-mail",fname:"Nome",lf:"Linguagens e frameworks",code:"Ver no GitHub",ingles:"Inglês técnico (leitura)",sem:"5º semestre, conclusão em 2027",fatec:"ADS na FATEC Cruzeiro",poo:"Orientação a objetos",down:"Baixar currículo",h1:"Formação",h2:"Experiência em projetos",h4:"Objetivo profissional",cvf:"Análise e Desenvolvimento de Sistemas, FATEC Cruzeiro\n5º semestre, conclusão prevista em 2027\n\nJava Avançado (Udemy)\nC# Avançado (Udemy)\nAPIs REST com Java (FATEC Cruzeiro)",cve:"AirGuard: monitoramento IoT da qualidade do ar com ESP32, Node.js, WebSocket e Chart.js.\n\nNívelDev: plataforma para aprender a programar com correção automática, usando Node.js, Express, PostgreSQL e Docker.\n\nStudyFlow: aplicação desktop de apoio a vestibulandos em C#, .NET e Windows Forms.",cvo:"Busco uma oportunidade na área de tecnologia para aplicar meus conhecimentos, contribuir com o desenvolvimento de soluções e ampliar minha experiência profissional. Tenho interesse em novos desafios que me permitam evoluir tecnicamente e colaborar com a equipe.",more:"Role para saber mais",about:"Sobre mim",bio:"Meu nome é Carlos Henrique, sou estudante do 5º semestre de Análise e Desenvolvimento de Sistemas na FATEC Cruzeiro e desenvolvedor back-end em formação.\n\nTenho direcionado meus estudos ao desenvolvimento de APIs e sistemas, buscando aprimorar meus conhecimentos em arquitetura de software, lógica de programação e bancos de dados.\n\nGosto de transformar ideias em soluções funcionais e colocar meus conhecimentos em prática por meio de projetos pessoais e acadêmicos. Estou sempre em busca de novos desafios e oportunidades para evoluir como desenvolvedor.",s1:"Linguagens e frameworks",s2:"Ferramentas",s3:"Padrões e práticas",s4:"Mais informações",open:"Ver projeto",close:"Ver os três",novideo:"Seu vídeo aparece aqui",n0:"Início",n1:"Projetos",n2:"Currículo",n3:"Contato",dev:"Desenvolvedor",quote:"Desenvolvedor em formação, focado na construção de APIs e sistemas escaláveis, sempre buscando aprimorar minhas habilidades e evoluir como profissional.",tags:"Estudante • Desenvolvedor • Apaixonado por Tecnologia",
p1:"Em breve, meus principais projetos.",c1:"Projeto 1\nDescrição e tecnologias",c2:"Projeto 2\nDescrição e tecnologias",c3:"Projeto 3\nDescrição e tecnologias",
p2:"Formação, habilidades e experiência.",e1:"Formação\nSeu curso e instituição",e2:"Habilidades\nSuas linguagens e ferramentas",e3:"Experiência\nSuas atividades",p3:"Vamos conversar?"},
en:{off:"The form is not connected yet. Use email.",fail:"The message could not be sent. Check your connection or use email.",sent:"Message sent.",sending:"Sending...",send:"Send message",fmsg:"Message",fmail:"Your email",fname:"Name",lf:"Languages and frameworks",code:"View on GitHub",ingles:"Technical English (reading)",sem:"5th semester, graduating in 2027",fatec:"Systems Analysis at FATEC Cruzeiro",poo:"Object-oriented programming",down:"Download resume",h1:"Education",h2:"Project experience",h4:"Career objective",cvf:"Systems Analysis and Development, FATEC Cruzeiro\n5th semester, expected graduation 2027\n\nAdvanced Java (Udemy)\nAdvanced C# (Udemy)\nREST APIs with Java (FATEC Cruzeiro)",cve:"AirGuard: IoT air quality monitoring with ESP32, Node.js, WebSocket and Chart.js.\n\nNívelDev: learn-to-code platform with automatic grading, using Node.js, Express, PostgreSQL and Docker.\n\nStudyFlow: desktop app for university entrance exam students, built with C#, .NET and Windows Forms.",cvo:"I am looking for an opportunity in technology to apply my knowledge, help build solutions and expand my professional experience. I am interested in new challenges that let me grow technically and collaborate with the team.",more:"Scroll to learn more",about:"About me",bio:"My name is Carlos Henrique. I am a 5th semester Systems Analysis and Development student at FATEC Cruzeiro and a back-end developer in training.\n\nI have been focusing my studies on API and system development, deepening my knowledge of software architecture, programming logic and databases.\n\nI enjoy turning ideas into working solutions and putting my knowledge into practice through personal and academic projects. I am always looking for new challenges and opportunities to grow as a developer.",s1:"Languages and frameworks",s2:"Tools",s3:"Patterns and practices",s4:"More about me",open:"View project",close:"See all three",novideo:"Your video goes here",n0:"Home",n1:"Projects",n2:"Resume",n3:"Contact",dev:"Back-end",quote:"Developer in training, focused on building APIs and scalable systems, always working to sharpen my skills and grow as a professional.",tags:"Student • Developer • Passionate about Technology",
p1:"My main projects, coming soon.",c1:"Project 1\nDescription and stack",c2:"Project 2\nDescription and stack",c3:"Project 3\nDescription and stack",
p2:"Education, skills and experience.",e1:"Education\nYour course and school",e2:"Skills\nYour languages and tools",e3:"Experience\nYour activities",p3:"Let's talk?"}};
const $=s=>document.querySelectorAll(s),stage=document.getElementById('stage'),drawer=document.getElementById('drawer');
let cur='pt';
function lang(l){
  cur=l;
  $('[data-t]').forEach(e=>{e.innerText=T[l][e.dataset.t]});
  document.querySelector('.back').innerHTML=l=='pt'?'Back-<span class="blue">end</span>':'Devel<span class="blue">oper</span>';
  $('[data-lang]').forEach(b=>b.setAttribute('aria-pressed',b.dataset.lang==l));
  document.documentElement.lang=l=='pt'?'pt-BR':'en';
  const en=l=='en';document.title=en?'Henrique Santos | Portfolio':'Henrique Santos | Portfólio';
  document.getElementById('photo').alt=en?'Henrique Santos lit in blue and orange':'Henrique Santos iluminado em azul e laranja';
  document.querySelector('.x').setAttribute('aria-label',en?'Close':'Fechar');
  document.querySelector('[data-lang=pt]').setAttribute('aria-label',en?'Portuguese':'Português');
  document.querySelector('[data-lang=en]').setAttribute('aria-label','English');
  document.getElementById('burger').setAttribute('aria-label','Menu');
  glassLayout();
  if(window.ready)renderProjects();
}
$('[data-lang]').forEach(b=>b.onclick=()=>{const old=lenses.map(L=>[L.x,L.w]);lang(b.dataset.lang);lenses.forEach((L,i)=>{[L.x,L.w]=old[i];L.move()})});
$('[data-go]').forEach(b=>b.onclick=()=>{
  $('.page').forEach(p=>p.classList.toggle('on',p.id==b.dataset.go));
  $('nav button').forEach(n=>n.dataset.go==b.dataset.go?n.setAttribute('aria-current','page'):n.removeAttribute('aria-current'));
  drawer.classList.remove('on');
  glassMove();
});
document.getElementById('burger').onclick=()=>drawer.classList.add('on');
drawer.querySelector('.x').onclick=()=>drawer.classList.remove('on');
addEventListener('keydown',e=>e.key=='Escape'&&drawer.classList.remove('on'));
function chrome(){
  const w=stage.offsetWidth,h=stage.offsetHeight,c=w/2-400,L=15,R=w-14,T=89.5,B=h-26,r=32;
  const tab=`C${c+30} ${T} ${c+33} 76 ${c+44} 52S${c+63} 22 ${c+90} 22H${c+722}C${c+748} 22 ${c+757} 33 ${c+768} 56S${c+780} ${T} ${c+802} ${T}`;
  document.getElementById('edge').setAttribute('d',`M${L+r} ${T}H${c}${tab}H${R-r}A${r} ${r} 0 0 1 ${R} ${T+r}V${B-r}A${r} ${r} 0 0 1 ${R-r} ${B}H${L+r}A${r} ${r} 0 0 1 ${L} ${B-r}V${T+r}A${r} ${r} 0 0 1 ${L+r} ${T}Z`);
  document.getElementById('tabfill').setAttribute('d',`M${c} ${T}${tab}Z`);
  document.getElementById('l').setAttribute('x2',w);
}
function fit(){
  const w=innerWidth,h=innerHeight,m=w<760||w/h<1.1;
  document.body.classList.toggle('m',m);
  document.documentElement.style.height=m?'auto':'';
  document.documentElement.style.overflow=document.body.style.overflow=m?'auto':'hidden';
  if(m){stage.style.cssText='';return}
  const s=Math.min(w/1600,h/900);
  stage.style.cssText=`width:${w/s}px;height:${h/s}px;transform:scale(${s})`;
  chrome();
}
