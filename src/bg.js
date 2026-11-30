/* Nền động vẽ bằng WebGL: trời hoàng hôn, hành tinh, núi, mặt nước phản chiếu, cầu thủy tinh,
   bong bóng, đá quý và san hô. Mọi hình đều dựng bằng code, không dùng ảnh ngoài. */

const VS = 'attribute vec2 a;void main(){gl_Position=vec4(a,0.,1.);}';
const FS = `
precision highp float;
uniform vec2 uRes, uPar; uniform float uT, uTh, uPush; uniform vec4 uRip[3];
uniform sampler2D uTree, uCoral;
#define H -0.06
float A;
float h1(float n){return fract(sin(n)*43758.5453);}
float h2(vec2 p){p=fract(p*vec2(123.34,345.45));p+=dot(p,p+34.345);return fract(p.x*p.y);}
float ns(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);
  return mix(mix(h2(i),h2(i+vec2(1,0)),f.x),mix(h2(i+vec2(0,1)),h2(i+vec2(1,1)),f.x),f.y);}
float fbm(vec2 p){float s=0.,a=.5;for(int i=0;i<4;i++){s+=a*ns(p);p=p*2.03+vec2(17.1,9.2);a*=.5;}return s;}
vec3 ramp(float h,vec3 a,vec3 b,vec3 c,vec3 d){
  return h<.3?mix(a,b,h/.3):h<.65?mix(b,c,(h-.3)/.35):mix(c,d,(h-.65)/.35);}
vec3 iri(float t){return .5+.5*cos(6.2831*(t+vec3(0.,.33,.62)));}

vec4 tree(vec2 p,vec2 foot,float s){
  vec2 u=(p-foot)/s+vec2(.5,0.);
  u.x+=sin(uT*.9+foot.x*9.+u.y*2.5)*.014*u.y*u.y;
  float m=step(0.,u.x)*step(u.x,1.)*step(0.,u.y)*step(u.y,1.);
  return texture2D(uTree,clamp(u,0.,1.))*m;}

/* phần cảnh phía trên mặt nước */
vec3 sky(vec2 p){
  float h=clamp((p.y-H)/(.5-H),0.,1.);
  vec3 L=ramp(h,vec3(.98,.81,.74),vec3(.94,.73,.83),vec3(.76,.69,.93),vec3(.62,.71,.93));
  vec3 D=ramp(h,vec3(.76,.40,.47),vec3(.48,.28,.54),vec3(.26,.19,.46),vec3(.12,.10,.28));
  vec3 c=mix(L,D,uTh);
  vec2 q=p-uPar*.12;
  /* mặt trời sát chân trời */
  vec2 sp=q-vec2(-A*.16,H+.05);
  c+=mix(vec3(1.,.80,.56)*.17,vec3(1.,.52,.42)*.46,uTh)*exp(-dot(sp*vec2(1.,1.7),sp*vec2(1.,1.7))*16.);
  /* sao lấp lánh */
  vec2 g=floor(q*95.);float st=h2(g);
  vec2 gf=fract(q*95.)-.5;
  c+=uTh*step(.978,st)*smoothstep(.22,0.,length(gf))*(.45+.55*sin(uT*1.8+st*900.))*smoothstep(.25,.8,h);
  /* hành tinh lớn */
  float R=min(.31,A*.42);vec2 pc=vec2(A*.30,.275)+uPar*.2;vec2 d=(p-pc)/R;float r2=dot(d,d),rl=sqrt(r2);
  vec3 atm=mix(vec3(1.,.92,.97),vec3(.78,.52,.96),uTh);
  c+=atm*mix(.13,.26,uTh)*exp(-max(rl-1.,0.)*5.5)*step(1.,rl);
  if(r2<1.){
    float z=sqrt(1.-r2);vec2 su=vec2(d.x/(.55+z)+uT*.016,d.y*2.1);
    float w=fbm(su*1.5+vec2(0.,uT*.006));float m=fbm(vec2(su.x*1.1+w*1.5,su.y*2.1+w*2.2));
    vec3 pl=mix(mix(vec3(.62,.50,.88),vec3(.96,.80,.91),m),mix(vec3(.26,.15,.46),vec3(.76,.47,.86),m),uTh);
    float li=clamp(dot(vec3(d,z),normalize(vec3(-.62,.42,.62))),0.,1.);
    pl*=mix(mix(.82,.40,uTh),1.12,li);
    pl+=atm*pow(1.-z,3.)*.55;
    c=mix(c,pl,smoothstep(1.,.985,rl)*mix(.86,.94,uTh)*smoothstep(-.1,.32,h+.12));
  }
  /* mây trôi */
  float cl=fbm(vec2(q.x*1.5+uT*.026,q.y*5.2-uT*.005));
  cl=smoothstep(.46,.82,cl);
  c=mix(c,mix(vec3(.99,.92,.95),vec3(.86,.53,.69),uTh),cl*mix(.50,.40,uTh)*(1.-.55*h));
  /* ba lớp núi, lớp xa nhạt dần trong sương */
  for(int i=0;i<3;i++){
    float k=float(i);
    float x=(p.x-uPar.x*(.22+k*.12))*(1.5+k*.7)+k*7.7+2.;
    float e=abs(p.x)/max(A*.5,.25);
    float m=H+(.165-.052*k)*(.22+fbm(vec2(x,k*3.1)))*(.42+.95*e);
    float a=smoothstep(.0022,-.0022,p.y-m);
    vec3 far=mix(vec3(.86,.74,.91),vec3(.47,.30,.56),uTh),near=mix(vec3(.63,.50,.79),vec3(.17,.11,.32),uTh);
    vec3 mc=mix(far,near,k*.5);
    mc+=mix(vec3(.16,.09,.08),vec3(.20,.08,.10),uTh)*smoothstep(.07,0.,m-p.y)*fbm(vec2(x*5.,p.y*24.));
    mc=mix(mc,c,.40*smoothstep(.07,0.,p.y-H)*(1.-k*.28));
    c=mix(c,mc,a);
  }
  /* cây hồng ven hồ */
  float ts=min(.30,A*.40);vec2 to=vec2(uPar.x*.6,0.);
  vec4 t=tree(p,vec2(-A*.335,H-.004)+to,ts);
  vec4 t2=tree(p,vec2(A*.43,H-.003)+to,ts*.82);t=t+t2*(1.-t.a);
  t2=tree(p,vec2(-A*.17,H-.002)+to*.7,ts*.48);t=t+t2*(1.-t.a);
  t.rgb*=mix(vec3(1.),vec3(.66,.50,.76),uTh);
  return c*(1.-t.a)+t.rgb;
}

/* thấu kính cầu: đổi tọa độ lấy mẫu và trả về ánh viền */
vec4 ball(inout vec2 p,vec2 c,float r,float seed){
  vec2 n=(p-c)/r;float d=dot(n,n);
  if(d>=1.)return vec4(0.);
  float z=sqrt(1.-d),f=pow(1.-z,2.4),l=sqrt(d);
  p=c+n*r*(.92+1.75*(1.-z));
  vec3 a=iri(n.x*.35+n.y*.45+seed+uT*.05)*f*mix(.50,.72,uTh)+vec3(1.)*pow(f,2.2)*.4;
  a+=vec3(1.)*smoothstep(.17,.0,length((n-vec2(-.42,.50))*vec2(1.,1.65)))*mix(.70,.42,uTh);
  a+=vec3(1.)*smoothstep(.07,.0,length(n-vec2(-.17,.69)))*mix(.5,.3,uTh);
  a+=mix(vec3(1.,.80,.90),vec3(.98,.62,.88),uTh)*smoothstep(.55,0.,length((n-vec2(.28,-.66))*vec2(.8,1.5)))*.30;
  return vec4(a*smoothstep(1.,.965,l),smoothstep(1.,.965,l));
}
vec2 bigC;float bigR;

vec3 world(vec2 p){
  if(p.y>=H)return sky(p);
  /* mặt nước: soi gương cảnh phía trên, sóng gợn lớn dần về phía người xem */
  float d=H-p.y,per=1./(d+.07);
  vec2 wv=vec2(p.x*per*1.5,per*2.3);
  float n1=ns(wv*2.2+vec2(uT*.28,uT*.75)),n2=ns(wv*4.7-vec2(uT*.4,-uT*1.05));
  float rp=(n1-.5)+.5*(n2-.5);
  vec2 q=vec2(p.x+rp*.055*smoothstep(0.,.25,d),H+abs(d*.92+rp*.085*smoothstep(0.,.16,d)));
  vec4 b=ball(q,bigC,bigR,.1);
  q.y=max(q.y,H+.001);
  vec3 c=sky(q)+b.rgb*.45;
  vec3 tint=mix(vec3(.68,.70,.93),vec3(.36,.26,.60),uTh);
  c=mix(c*mix(.95,.80,uTh),tint,.16+.34*smoothstep(0.,.45,d));
  float gl=smoothstep(.80,.97,ns(vec2(p.x*per*2.4+uT*.2,per*9.+uT*1.1))*.62+ns(vec2(p.x*per*5.5-uT*.3,per*17.-uT*.9))*.46);
  c+=mix(vec3(1.,.97,.95)*.34,vec3(1.,.66,.74)*.34,uTh)*gl*smoothstep(.0,.07,d);
  c+=mix(vec3(1.,.90,.86),vec3(1.,.60,.62),uTh)*.34*exp(-d*70.);
  return c;
}

void main(){
  A=uRes.x/uRes.y;
  vec2 p=(gl_FragCoord.xy-.5*uRes)/uRes.y,p0=p;
  /* gợn sóng lan ra từ điểm chạm */
  float rg=0.;
  for(int i=0;i<3;i++){
    float t=uRip[i].z;if(t<0.||t>2.2)continue;
    vec2 v=p-uRip[i].xy;float l=length(v)+1e-4,w=l-t*.52,e=exp(-w*w*420.)*exp(-t*1.7);
    p-=v/l*e*.042;rg+=e;
  }
  p.x+=uPush*.10*(.35+p.y*p.y*1.6);
  vec3 add=vec3(0.);float ga=0.;
  /* bong bóng bay lên */
  for(int i=0;i<7;i++){
    float k=float(i),s=h1(k*7.3+1.),sp=.013+.014*h1(k*3.1);
    float y=fract(s+uT*sp)*1.34-.67;
    float x=(h1(k*5.7+.3)-.5)*A*1.04+sin(uT*.32+k*2.1)*.035;
    vec4 b=ball(p,vec2(x,y)+uPar*(.6+.6*s),.017+.036*h1(k*11.9),s);
    add+=b.rgb*.92*(1.-ga);ga=max(ga,b.a);
  }
  bigR=min(.235,A*.34);
  bigC=vec2(A*.045+sin(uT*.16)*.012,H+bigR*.80+sin(uT*.42)*.011)+uPar*.42;
  vec4 bb=ball(p,bigC,bigR,.1);
  if(bb.a>0.)add+=bb.rgb;
  vec3 c=world(p)+add;
  /* đá quý xoay lơ lửng */
  for(int i=0;i<15;i++){
    float k=float(i),s=h1(k*2.7+.9),s2=h1(k*9.1+.2);
    vec2 gp=vec2((h1(k*4.9+.6)-.5)*A*1.06+sin(uT*.23+k)*.03,fract(s2-uT*(.006+.009*s))*1.2-.6)+uPar*(.7+s);
    vec2 v=(p0-gp)/(.0085+.0105*s);
    if(dot(v,v)>1.6)continue;
    float an=uT*(.35+s*.5)+k*1.7,ca=cos(an),sa=sin(an);v=mat2(ca,sa,-sa,ca)*v;
    float sq=.5+.36*abs(cos(uT*(.6+s)+k));
    float dm=abs(v.x)/sq+abs(v.y);
    float a=smoothstep(1.,.90,dm);
    float fc=.5+.25*sign(v.x*sin(uT*.8+k))+.22*sign(v.y+v.x*.5);
    vec3 gc=mod(k,3.)<1.5?mix(vec3(.01,.40,.29),vec3(.36,.95,.68),fc):mix(vec3(.72,.42,.16),vec3(1.,.86,.56),fc);
    gc+=smoothstep(.22,0.,abs(dm-.55))*.16;
    c=mix(c,gc,a*.93);
  }
  /* san hô hai góc dưới, gần người xem nhất */
  float cs=min(.43,A*.50);
  for(int i=0;i<2;i++){
    float sd=i==0?-1.:1.;
    vec2 u=vec2((p0.x-sd*A*.5-uPar.x*1.25)*-sd/cs,(p0.y+.5-uPar.y*.7+.014)/cs);
    u.x+=.03;u.x+=sin(uT*.75+u.y*3.4+sd)*.013*u.y;
    if(u.x<0.||u.x>1.||u.y<0.||u.y>1.)continue;
    vec4 t=texture2D(uCoral,vec2((u.x+(i==0?0.:1.))*.5,u.y));
    t.rgb*=mix(vec3(1.),vec3(.80,.62,.80),uTh);
    t.rgb+=t.a*.07*iri(u.x+u.y+uT*.09);
    c=c*(1.-t.a)+t.rgb;
  }
  c+=rg*(.10+.18*iri(rg*.6+uT*.1));
  c*=1.-.16*dot(p0/vec2(max(A,1.),1.),p0/vec2(max(A,1.),1.))*(1.+uTh);
  c+=(h2(gl_FragCoord.xy+fract(uT))-.5)/160.;
  gl_FragColor=vec4(c,1.);
}`;

/* ---------- hai họa tiết vẽ sẵn bằng Canvas 2D ---------- */
const seeded = s => () => { s = s + 0x6D2B79F5 | 0; let t = Math.imul(s ^ s >>> 15, 1 | s); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; };
function cv(w, h) { const c = document.createElement('canvas'); c.width = w; c.height = h; const x = c.getContext('2d'); x.lineCap = x.lineJoin = 'round'; return [c, x]; }

function drawTree() {
  const [c, x] = cv(512, 512), r = seeded(21), tips = [];
  const br = (px, py, a, l, w, n) => {
    const ex = px + Math.cos(a) * l, ey = py - Math.sin(a) * l;
    const g = x.createLinearGradient(px - w, 0, px + w, 0); g.addColorStop(0, '#5d3f66'); g.addColorStop(.6, '#8a6180'); g.addColorStop(1, '#4b3157');
    x.strokeStyle = g; x.lineWidth = w; x.beginPath(); x.moveTo(px, py);
    x.quadraticCurveTo((px + ex) / 2 + (r() - .5) * l * .3, (py + ey) / 2, ex, ey); x.stroke();
    if (n < 4) tips.push([ex, ey]);
    if (!n) return;
    const k = n > 3 ? 3 : 2; for (let i = 0; i < k; i++) br(ex, ey, a + (i - (k - 1) / 2) * .52 + (r() - .5) * .34, l * (.60 + r() * .13), w * .62, n - 1);
  };
  br(256, 511, Math.PI / 2, 122, 20, 5);
  const dot = (tx, ty, rad, hue, li, al) => { x.fillStyle = `hsla(${hue},74%,${li}%,${al})`; x.beginPath(); x.arc(tx, ty, rad, 0, 7); x.fill(); };
  for (let pass = 0; pass < 3; pass++) tips.forEach(([tx, ty]) => {
    for (let i = 0; i < 12; i++) { const an = r() * 6.28, d = Math.sqrt(r()) * 33; dot(tx + Math.cos(an) * d, Math.max(8, ty + Math.sin(an) * d * .72 - pass * 5), 2 + r() * 5, 332 + r() * 22, 62 + pass * 9 + r() * 8, .62); }
  });
  return c;
}

function drawCoral() {
  const [c, x] = cv(1024, 512);
  const cluster = (ox, seed, pal) => {
    const r = seeded(seed); x.save(); x.beginPath(); x.rect(ox, 0, 512, 512); x.clip();
    const branch = (px, py, a, l, w, n, col) => {
      const segs = [];
      const go = (qx, qy, b, m, v, k) => {
        const ex = qx + Math.cos(b) * m, ey = qy - Math.sin(b) * m, mx = (qx + ex) / 2 + (r() - .5) * m * .35, my = (qy + ey) / 2;
        segs.push([qx, qy, mx, my, ex, ey, v]); if (!k) return;
        const kids = r() > .72 ? 3 : 2; for (let i = 0; i < kids; i++) go(ex, ey, b + (i - (kids - 1) / 2) * .66 + (r() - .5) * .34, m * (.72 + r() * .16), v * .74, k - 1);
      };
      go(px, py, a, l, w, n);
      [[col[0], 1, 0], [col[1], .68, -.10], [col[2], .26, -.22]].forEach(([st, k, off]) => segs.forEach(s => {
        x.strokeStyle = st; x.lineWidth = s[6] * k; const o = s[6] * off; x.beginPath(); x.moveTo(s[0] + o, s[1] + o); x.quadraticCurveTo(s[2] + o, s[3] + o, s[4] + o, s[5] + o); x.stroke();
      }));
      segs.forEach(s => { if (s[6] < w * .5) { x.fillStyle = col[2]; x.beginPath(); x.arc(s[4] - 1, s[5] - 1, s[6] * .34, 0, 7); x.fill(); } });
    };
    const urchin = (px, py, R, col) => {
      for (let i = 0; i < 150; i++) {
        const a = r() * Math.PI * 2, l = R * (.72 + r() * .5), g = x.createLinearGradient(px, py, px + Math.cos(a) * l, py + Math.sin(a) * l);
        g.addColorStop(0, col[0]); g.addColorStop(.6, col[1]); g.addColorStop(1, col[2]); x.strokeStyle = g; x.lineWidth = 2 + r() * 2.6;
        x.beginPath(); x.moveTo(px, py); x.lineTo(px + Math.cos(a) * l, py + Math.sin(a) * l); x.stroke();
      }
    };
    const gold = ['#8d4a2c', '#dc9257', '#ffe3ab'], rose = ['#8f3a64', '#e57c9d', '#ffd3dc'], lil = ['#5c3d92', '#a583e0', '#eadcff'];
    const order = pal ? [gold, rose, lil] : [rose, gold, lil];
    branch(ox + 190, 512, 1.50, 98, 23, 5, order[2]);
    branch(ox + 66, 512, 1.46, 116, 27, 5, order[0]);
    branch(ox + 296, 512, 1.34, 62, 18, 4, order[1]);
    urchin(ox + 128, 498, 68, order[1]); urchin(ox + 236, 508, 50, order[0]); urchin(ox + 20, 504, 74, order[2]); urchin(ox + 356, 516, 42, order[2]);
    x.restore();
  };
  cluster(0, 5, true); cluster(512, 12, false);
  return c;
}

/* ---------- khởi tạo ---------- */
export function initBackground(host, opt) {
  const canvas = document.createElement('canvas'); canvas.id = 'bgc'; canvas.setAttribute('aria-hidden', 'true');
  const none = { push() { }, ripple() { }, theme() { }, refresh() { }, scroll() { }, pointer() { }, ok: false };
  const gl = canvas.getContext('webgl', { antialias: false, alpha: false, depth: false, stencil: false, powerPreference: 'low-power' });
  if (!gl) return none;
  const st = { par: [0, 0], ptr: [0, 0], scr: 0, push: 0, pushT: 0, th: opt.dark() ? 1 : 0, rip: [], ri: 0, scale: 1, slow: 0, T: 40, last: 0, acc: 0, lost: false };
  let U = null;

  function setup() {
    const sh = (t, s) => { const o = gl.createShader(t); gl.shaderSource(o, s); gl.compileShader(o); return o; };
    const pr = gl.createProgram(), v = sh(gl.VERTEX_SHADER, VS), f = sh(gl.FRAGMENT_SHADER, FS);
    gl.attachShader(pr, v); gl.attachShader(pr, f); gl.linkProgram(pr);
    if (!gl.getProgramParameter(pr, gl.LINK_STATUS)) { if (!gl.isContextLost()) console.warn('Nền động không chạy được:', gl.getShaderInfoLog(f) || gl.getProgramInfoLog(pr)); return false; }
    gl.useProgram(pr);
    gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer()); gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
    const a = gl.getAttribLocation(pr, 'a'); gl.enableVertexAttribArray(a); gl.vertexAttribPointer(a, 2, gl.FLOAT, false, 0, 0);
    gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL, true); gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL, true);
    [drawTree(), drawCoral()].forEach((c, i) => {
      gl.activeTexture(gl.TEXTURE0 + i); gl.bindTexture(gl.TEXTURE_2D, gl.createTexture());
      gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, c);
      for (const [k, val] of [['MIN_FILTER', 'LINEAR'], ['MAG_FILTER', 'LINEAR'], ['WRAP_S', 'CLAMP_TO_EDGE'], ['WRAP_T', 'CLAMP_TO_EDGE']]) gl.texParameteri(gl.TEXTURE_2D, gl['TEXTURE_' + k], gl[val]);
    });
    U = {}; for (const k of ['uRes', 'uPar', 'uT', 'uTh', 'uPush', 'uRip', 'uTree', 'uCoral']) U[k] = gl.getUniformLocation(pr, k);
    gl.uniform1i(U.uTree, 0); gl.uniform1i(U.uCoral, 1);
    return true;
  }
  function size() {
    const w = innerWidth, h = innerHeight; if (!w || !h) return;
    const budget = opt.hq() ? 900000 : 330000;
    const k = Math.min(opt.hq() ? Math.min(devicePixelRatio || 1, 1.6) : 1, Math.sqrt(budget / (w * h))) * st.scale;
    const W = Math.max(2, Math.round(w * k)), Hh = Math.max(2, Math.round(h * k));
    if (canvas.width !== W || canvas.height !== Hh) { canvas.width = W; canvas.height = Hh; gl.viewport(0, 0, W, Hh); }
  }
  function draw() {
    if (st.lost || !U) return;
    const rip = new Float32Array(12); for (let i = 0; i < 3; i++) { const r = st.rip[i]; rip.set(r ? [r[0], r[1], st.T - r[2], 0] : [0, 0, -1, 0], i * 4); }
    gl.uniform2f(U.uRes, canvas.width, canvas.height); gl.uniform2f(U.uPar, st.par[0], st.par[1]);
    gl.uniform1f(U.uT, st.T); gl.uniform1f(U.uTh, st.th); gl.uniform1f(U.uPush, st.push); gl.uniform4fv(U.uRip, rip);
    gl.drawArrays(gl.TRIANGLES, 0, 3);
  }
  function loop(now) {
    requestAnimationFrame(loop);
    const raw = now - st.last;
    if (document.hidden || !opt.motion()) { st.last = now; return; }
    /* nền giới hạn 30 hình/giây; nhường máy cho mô hình 3D khi đang mở câu hỏi */
    const step = opt.busy() ? 46 : 31;
    if (raw < step) return;
    st.last = now;
    const dt = Math.min(.1, raw / 1000); st.T += dt;
    /* máy yếu thì tự giảm độ nét của nền */
    if (raw < 400) { st.slow = st.slow * .94 + (raw > step + 22 ? 1 : 0) * .06; if (st.slow > .6 && st.scale > .5) { st.scale -= .14; st.slow = 0; size(); } }
    const e = 1 - Math.exp(-dt * 4.5), tx = st.ptr[0] * -.024, ty = st.ptr[1] * -.013 + st.scr;
    st.par[0] += (tx + st.pushT * .055 - st.par[0]) * e; st.par[1] += (ty - st.par[1]) * e;
    st.push += (st.pushT - st.push) * (1 - Math.exp(-dt * 9)); if (!st.held) st.pushT *= Math.exp(-dt * 5);
    st.th += ((opt.dark() ? 1 : 0) - st.th) * (1 - Math.exp(-dt * 3));
    draw();
  }
  const still = () => { st.th = opt.dark() ? 1 : 0; st.push = st.pushT = 0; st.rip = []; draw(); };

  canvas.addEventListener('webglcontextlost', e => { e.preventDefault(); st.lost = true; canvas.style.opacity = 0; });
  canvas.addEventListener('webglcontextrestored', () => { st.lost = !setup(); if (!st.lost) { size(); draw(); canvas.style.opacity = 1; } });
  if (!setup()) return none;
  host.appendChild(canvas); size(); still(); canvas.style.opacity = 1;
  addEventListener('resize', () => { size(); draw(); });
  requestAnimationFrame(loop);

  return {
    ok: true,
    /* v: -1…1; held = ngón tay còn giữ */
    push(v, held = false) { st.pushT = Math.max(-1.2, Math.min(1.2, v)); st.held = held; },
    ripple(cx, cy) { if (!opt.motion()) return; st.rip[st.ri++ % 3] = [(cx - innerWidth / 2) / innerHeight, (innerHeight / 2 - cy) / innerHeight, st.T]; },
    pointer(cx, cy) { st.ptr = [cx / innerWidth * 2 - 1, 1 - cy / innerHeight * 2]; },
    scroll(y) { st.scr = Math.min(.05, y / innerHeight * .03); },
    theme() { if (!opt.motion()) still(); },
    refresh() { st.scale = 1; st.slow = 0; size(); if (!opt.motion()) still(); else draw(); }
  };
}
