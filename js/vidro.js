const FAIXA=new Image();
FAIXA.src='data:image/webp;base64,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';
/* ===== Vidro líquido (WebGL): uma lente que desliza e refrata o que está embaixo ===== */
const VS='attribute vec2 a;void main(){gl_Position=vec4(a,0.,1.);}';
const FS=`precision highp float;
uniform sampler2D tex;uniform vec2 res,pos,half_;uniform float dpr,press,power;
float sd(vec2 p){float r=min(half_.y,half_.x);vec2 q=abs(p)-half_+r;return length(max(q,0.))+min(max(q.x,q.y),0.)-r;}
vec4 T(vec2 p){return texture2D(tex,p/res);}
vec3 tintAt(float x){float b=smoothstep(-.05,.9,-x),o=smoothstep(-.05,.9,x);return vec3(0.,.52,1.)*b+vec3(1.,.48,0.)*o;}
void main(){
  vec2 p=vec2(gl_FragCoord.x,res.y-gl_FragCoord.y), c=p-pos;
  float d=sd(c), aa=1.-smoothstep(-.8*dpr,.8*dpr,d);
  float x=c.x/half_.x;
  /* sombra colorida: azul na esquerda, laranja na direita */
  float sh=exp(-max(sd(c-vec2(0.,4.*dpr)),0.)/(5.5*dpr))*(1.-aa);
  if(aa<=0.){float al=.5*sh*(1.+.3*press);gl_FragColor=vec4(tintAt(x)*al,al);return;}
  vec2 e=vec2(1.,0.);
  vec2 n=normalize(vec2(sd(c+e.xy)-sd(c-e.xy),sd(c+e.yx)-sd(c-e.yx))+1e-5);
  float bevel=min(half_.y,half_.x)*.62, t=clamp(1.+d/bevel,0.,1.);       /* t: 0 no miolo, 1 na borda */
  float bend=pow(t,2.6)*bevel*(.85+.4*press)*power;
  vec2 q=pos+c/(1.+(.03+.08*press)*power);
  vec2 o=-n*bend;
  vec3 col=vec3(T(q+o*1.04).r,T(q+o).g,T(q+o*.96).b);                     /* dispersão leve, como numa bolha */
  vec3 tint=tintAt(x);
  float vy=clamp(c.y/half_.y*.5+.5,0.,1.);
  col=col*1.05+vec3(.06+.04*press)*mix(1.,.5,vy);                         /* miolo quase transparente */
  col=mix(col,tint,pow(t,2.2)*length(tint)*.62);                          /* cor que sobe pela borda */
  vec2 L=normalize(vec2(-.55,-.83));
  float k=dot(n,L), kp=max(k,0.), kn=max(-k,0.);
  col+=(pow(kp,2.)*.16+pow(kn,2.)*.10)*pow(t,2.2)*mix(vec3(1.),tint+.25,.5);
  col*=1.-.14*pow(t,4.)*(1.-kp)*(1.-kn);
  float line=smoothstep(-2.4*dpr,.7*dpr,d);                               /* fio de luz na borda */
  float rim=.22+pow(kp,1.7)*.95+pow(kn,1.7)*.62;
  col+=line*rim*mix(vec3(1.),tint+.3,length(tint)*.5)*(1.+.25*press);
  /* reflexos de bolha: ponto de luz no alto-esquerdo e brilho fraco embaixo-direito */
  vec2 g1=(c-vec2(-.50*half_.x,-.46*half_.y))/vec2(half_.x*.20,half_.y*.15);
  vec2 g2=(c-vec2(.50*half_.x,.50*half_.y))/vec2(half_.x*.16,half_.y*.10);
  col+=exp(-dot(g1,g1))*.55+exp(-dot(g2,g2))*.2;
  float a=aa;
  gl_FragColor=vec4(clamp(col,0.,1.)*aa,a);
}`;

const lenses=[];
function makeLens(host,pad,paint,target){
  const cv=document.createElement('canvas');cv.className='glass';cv.setAttribute('aria-hidden','true');
  const gl=cv.getContext('webgl',{premultipliedAlpha:true});if(!gl)return null;
  const sh=(t,s)=>{const o=gl.createShader(t);gl.shaderSource(o,s);gl.compileShader(o);return o};
  const pr=gl.createProgram();gl.attachShader(pr,sh(35633,VS));gl.attachShader(pr,sh(35632,FS));gl.linkProgram(pr);
  if(!gl.getProgramParameter(pr,gl.LINK_STATUS))return null;
  gl.useProgram(pr);gl.bindBuffer(34962,gl.createBuffer());
  gl.bufferData(34962,new Float32Array([-1,-1,3,-1,-1,3]),35044);
  const a=gl.getAttribLocation(pr,'a');gl.enableVertexAttribArray(a);gl.vertexAttribPointer(a,2,5126,false,0,0);
  gl.bindTexture(3553,gl.createTexture());
  for(const[k,v]of[[10241,9729],[10240,9729],[10242,33071],[10243,33071]])gl.texParameteri(3553,k,v);
  const U={};for(const n of['res','pos','half_','dpr','press','power'])U[n]=gl.getUniformLocation(pr,n);
  host.parentNode.appendChild(cv);

  const src=document.createElement('canvas'),ctx=src.getContext('2d');
  const L={x:0,y:0,w:0,h:0,vx:0,vw:0,press:0,down:false,raf:0,dpr:1,ready:false};
  L.repaint=()=>{    /* só redesenha o texto que a lente enxerga */
    ctx.clearRect(0,0,src.width,src.height);
    paint(ctx,src.width/L.dpr,src.height/L.dpr,host.offsetLeft-pad,host.offsetTop-pad);
    gl.texImage2D(3553,0,6408,6408,5121,src);
  };
  L.layout=()=>{
    const W=host.offsetWidth+pad*2,H=host.offsetHeight+pad*2;
    const scale=host.getBoundingClientRect().width/host.offsetWidth||1;
    L.dpr=Math.min(2.5,Math.max(2,(devicePixelRatio||1)*scale));  /* supersample: texto nítido */
    Object.assign(cv.style,{left:host.offsetLeft-pad+'px',top:host.offsetTop-pad+'px',width:W+'px',height:H+'px'});
    cv.width=src.width=Math.round(W*L.dpr);cv.height=src.height=Math.round(H*L.dpr);
    ctx.setTransform(L.dpr,0,0,L.dpr,0,0);
    paint(ctx,W,H,host.offsetLeft-pad,host.offsetTop-pad);
    gl.viewport(0,0,cv.width,cv.height);
    gl.pixelStorei(37441,true);gl.texImage2D(3553,0,6408,6408,5121,src);
    const g=target();L.x=g.x+pad;L.y=g.y+pad;L.w=g.w;L.h=g.h;L.vx=L.vw=0;L.ready=true;draw();
  };
  function draw(){
    const k=L.dpr,v=Math.min(Math.abs(L.vx)/1400,1);   /* estica conforme a velocidade */
    gl.uniform2f(U.res,cv.width,cv.height);gl.uniform2f(U.pos,L.x*k,L.y*k);
    gl.uniform2f(U.half_,(L.w/2)*(1+.24*v+.05*L.press)*k,(L.h/2)*(1-.15*v+.085*L.press)*k);
    gl.uniform1f(U.dpr,k);gl.uniform1f(U.power,document.body.classList.contains('m')?.28:1);gl.uniform1f(U.press,Math.min(1,L.press+v));
    gl.drawArrays(4,0,3);
  }
  L.move=()=>{
    if(!L.ready)return;
    if(matchMedia('(prefers-reduced-motion:reduce)').matches){L.layout();return}
    cancelAnimationFrame(L.raf);let last=performance.now();
    const step=now=>{
      const dt=Math.min(.032,(now-last)/1000||.016);last=now;
      const g=target(),tx=g.x+pad,tw=g.w;
      L.vx+=((tx-L.x)*620-L.vx*34)*dt;L.x+=L.vx*dt;
      L.vw+=((tw-L.w)*620-L.vw*37)*dt;L.w+=L.vw*dt;
      L.press+=((L.down?1:0)-L.press)*Math.min(1,dt*16);
      L.y=g.y+pad;L.h=g.h;draw();
      if(L.down||Math.abs(tx-L.x)+Math.abs(L.vx)/60+Math.abs(tw-L.w)+L.press>.15)L.raf=requestAnimationFrame(step);
      else{L.x=tx;L.w=tw;L.vx=L.press=0;draw()}
    };
    L.raf=requestAnimationFrame(step);
  };
  host.addEventListener('pointerdown',()=>{L.down=true;L.move()});
  addEventListener('pointerup',()=>{if(L.down){L.down=false;L.move()}});
  addEventListener('pointercancel',()=>{L.down=false;L.move()});
  lenses.push(L);return L;
}

const navEl=document.querySelector('nav');
function svgPaint(ctx,svg,x,y,size,stroke){
  const k=size/24;ctx.save();ctx.translate(x,y);ctx.scale(k,k);
  ctx.strokeStyle=stroke;ctx.lineWidth=1.8;ctx.lineCap=ctx.lineJoin='round';
  svg.querySelectorAll('path').forEach(p=>ctx.stroke(new Path2D(p.getAttribute('d'))));ctx.restore();
}
function backdrop(ctx,W,H,left,top){
  const bg=FAIXA,m=document.body.classList.contains('m');
  ctx.fillStyle='#060912';ctx.fillRect(0,0,W,H);
  if(!m&&bg.complete&&bg.naturalWidth){ctx.drawImage(bg,-left,-top,stage.offsetWidth,stage.offsetHeight/9)}
}
function paintNav(ctx,W,H,left,top){
  backdrop(ctx,W,H,left,top);
  const pad=18;
  navEl.querySelectorAll('button').forEach(b=>{
    const on=b.hasAttribute('aria-current'),svg=b.querySelector('svg'),sp=b.querySelector('span'),st=getComputedStyle(b);
    const s=svg.clientWidth||28;
    const at=el=>({x:b.offsetLeft+el.offsetLeft+pad,y:b.offsetTop+el.offsetTop+pad});
    const ix=b.offsetLeft+pad+(b.offsetWidth-s)/2;
    const col=st.flexDirection==='column';
    const gap=parseFloat(st.columnGap)||0, tw=sp.offsetWidth;
    const x0=col?ix:b.offsetLeft+pad+(b.offsetWidth-s-gap-tw)/2;
    const y0=col?b.offsetTop+pad+(b.offsetHeight-s-sp.offsetHeight-gap)/2:b.offsetTop+pad+(b.offsetHeight-s)/2;
    svgPaint(ctx,svg,x0,y0,s,on?'#4aa8ff':'#e4e4ea');
    ctx.fillStyle=on?'#fff':'#dcdce2';ctx.font=`${on?600:400} ${st.fontSize} Inter,sans-serif`;
    ctx.textBaseline='middle';ctx.textAlign='center';
    if(col)ctx.fillText(sp.textContent,b.offsetLeft+pad+b.offsetWidth/2,y0+s+gap+sp.offsetHeight/2);
    else ctx.fillText(sp.textContent,x0+s+gap+tw/2,b.offsetTop+pad+b.offsetHeight/2+1);
  });
}
function glassInit(){
  const n=makeLens(navEl,18,paintNav,()=>{const b=navEl.querySelector('[aria-current]');
    return{x:b.offsetLeft+b.offsetWidth/2,y:b.offsetTop+b.offsetHeight/2,w:b.offsetWidth+(document.body.classList.contains('m')?0:4),h:b.offsetHeight-(document.body.classList.contains('m')?0:5)}});
  if(!n)return;
  document.documentElement.classList.add('gl');
  FAIXA.addEventListener('load',glassLayout);
  document.fonts.ready.then(glassLayout);glassLayout();
}
/* repinta o que a lente enxerga */
function glassLayout(){lenses.forEach(L=>L.layout())}
function glassMove(){lenses.forEach(L=>{L.repaint();L.move()})}
