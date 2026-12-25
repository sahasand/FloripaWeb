/* The island: raw WebGL2, no library. Units are km (x east, z south, y up, heights x EX).
   Modes: praia (day, umbrellas and wind), ficar (dusk, houses), segredo (night, lights and the witch). */
window.Ilha = (() => {
  'use strict';
  const EX = 3.1, TAU = Math.PI * 2, V = window.Vento;
  const hex = h => [1, 3, 5].map(i => parseInt(h.substr(i, 2), 16) / 255);
  const mix = (a, b, t) => a + (b - a) * t, clamp = (x, a, b) => Math.min(b, Math.max(a, x));
  const sub = (a, b) => [a[0] - b[0], a[1] - b[1], a[2] - b[2]], cross = (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]];
  const norm = a => { const l = Math.hypot(...a) || 1; return a.map(v => v / l); }, dot = (a, b) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2];
  const mul = (a, b) => { const o = new Float32Array(16); for (let c = 0; c < 4; c++) for (let r = 0; r < 4; r++) { let s = 0; for (let k = 0; k < 4; k++) s += a[k * 4 + r] * b[c * 4 + k]; o[c * 4 + r] = s; } return o; };

  // colors per mode: day, dusk, night
  const COR = {
    ceu: ['#FFD23F', '#FF7A59', '#1A1450'], fundo: ['#0784AC', '#3B2C86', '#0E0B3B'], medio: ['#0FA3B8', '#6A3D9A', '#161653'],
    raso: ['#2FC5BE', '#B4508F', '#1F2F73'], beira: ['#8DEBD2', '#FF9A86', '#3B6BA0'], espuma: ['#FFFFFF', '#FFE2C4', '#A9D8FF'],
    mata1: ['#8CCB3F', '#6E4A86', '#2A2C6B'], mata2: ['#33A852', '#4A3478', '#1C1F57'], mata3: ['#0E7A50', '#33245F', '#121443'],
    areia: ['#FFE59A', '#FFB58A', '#6D6BB0'], cidade: ['#FFD8BF', '#8A5590', '#33306F'], longe: ['#6DBB8A', '#8C4A86', '#241F5E']
  };
  const NOMES = Object.keys(COR);

  const COMUM = `#version 300 es
precision highp float;precision highp sampler2D;
uniform mat4 uVP;uniform float uT,uNoite;uniform vec2 uVento;uniform float uForca;uniform vec3 uOlho;
uniform vec3 ${NOMES.map(n => 'c_' + n).join(',')};
const vec2 KM=vec2(__KX__,__KZ__);const vec2 O0=vec2(__U0__,__V0__);const float EX=${EX};
vec2 uvDe(vec2 p){return p/KM+O0;}
float hash(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}
float ruido(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(hash(i),hash(i+vec2(1,0)),f.x),mix(hash(i+vec2(0,1)),hash(i+vec2(1,1)),f.x),f.y);}
uniform vec4 uNev;
float nevoa(vec2 p){return smoothstep(uNev.z,uNev.w,dot(p,uNev.xy));}
float borda(vec2 uv){vec2 b=min(uv,1.-uv)*KM;return smoothstep(.2,4.2,min(b.x,b.y));}
`;
  const SH = {
    terra: [`in vec2 aP;uniform sampler2D uA;out vec2 vP;out float vH;
void main(){vec2 uv=aP;float h=textureLod(uA,uv,0.).r;vP=(uv-O0)*KM;vH=h;gl_Position=uVP*vec4(vP.x,h*EX+.015,vP.y,1.);}`,
      `in vec2 vP;in float vH;uniform sampler2D uA,uB;out vec4 o;
void main(){vec2 uv=uvDe(vP);vec4 a=texture(uA,uv);if(a.g<0.)discard;vec4 b=texture(uB,uv);
vec2 e=vec2(.085)/KM;float hx=texture(uA,uv+vec2(e.x,0)).r-texture(uA,uv-vec2(e.x,0)).r,hz=texture(uA,uv+vec2(0,e.y)).r-texture(uA,uv-vec2(0,e.y)).r;
vec3 n=normalize(vec3(-hx/.17*2.6,1.,-hz/.17*2.6));float l=dot(n,normalize(vec3(.55,.62,.42)));float q=l+(ruido(vP*5.)-.5)*.10;
float w=fwidth(q)*.7+.012;vec3 c=mix(c_mata3,c_mata2,smoothstep(.40-w,.40+w,q));c=mix(c,c_mata1,smoothstep(.70-w,.70+w,q)*(1.-smoothstep(.0,.35,vH)*.35));
float cv=a.r*1000./45.,fw=fwidth(cv);c=mix(c,c*.86,(1.-smoothstep(fw*.6,fw*1.5,abs(fract(cv-.5)-.5)))*step(.35,cv)*(1.-smoothstep(.35,.6,fw)));
c=mix(c,c_cidade*(.86+.16*step(.62,l)),smoothstep(.25,.75,b.g)*.88);
c=mix(c,c_areia,smoothstep(.22,.5,b.r));c=mix(c,c_areia,1.-smoothstep(.035,.075,a.g));
float ag=a.a,fa=fwidth(ag)+.004;c=mix(c,c_areia,smoothstep(-.09-fa,-.05,ag)*.75);c=mix(c,mix(c_raso,c_medio,smoothstep(.1,.75,ag)),smoothstep(-fa,fa,ag));
float cont=1.-a.b;c=mix(c,mix(c_longe,c_longe*.86,1.-smoothstep(.45,.55,q)),cont*.72);
c=mix(c_fundo,c,borda(uv));c=mix(c,c_ceu,nevoa(vP));o=vec4(c,1.);}`],
    mar: [`in vec2 aP;out vec2 vP;void main(){vP=aP*150.;gl_Position=uVP*vec4(vP.x,0.,vP.y,1.);}`,
      `in vec2 vP;uniform sampler2D uA,uS;uniform vec2 uLua;out vec4 o;
void main(){vec2 uv=uvDe(vP);vec2 k=step(vec2(0),uv)*step(uv,vec2(1));float dentro=k.x*k.y;float d=dentro>0.?-texture(uA,clamp(uv,.001,.999)).g:2.;
vec2 bd=min(uv,1.-uv);d=mix(2.,d,borda(uv));
float ex=texture(uS,clamp(uv,.001,.999)).r;ex=mix(1.,ex,smoothstep(0.,.05,min(bd.x,bd.y)));
float wo=(ruido(vP*1.1+uT*.07)-.5)*.22+(ruido(vP*3.1-uT*.05)-.5)*.07;float f=fwidth(d)+.008;
vec3 c=c_fundo;float g=d+wo;c=mix(c,c_medio,1.-smoothstep(1.52-f,1.52+f,g));c=mix(c,c_raso,1.-smoothstep(.80-f,.80+f,g));c=mix(c,c_beira,1.-smoothstep(.24-f,.24+f,g));
float dia=1.-uNoite;float calmo=(1.-ex)*smoothstep(.12,.5,uForca);
c=mix(c,mix(c,c_beira,.55),calmo*mix(.35,1.,1.-smoothstep(.5,1.9,d)));
float on=.045+.03*sin(uT*.9+ruido(vP*.8)*7.);float fe=smoothstep(on+f,on-f*.2,abs(d-.10-on))*step(.0,d);c=mix(c,c_espuma,fe*(.35+.5*ex)*smoothstep(.62,.3,d));
vec2 pe=vec2(-uVento.y,uVento.x);vec2 q=vec2(dot(vP,uVento)-uT*(.35+uForca*1.3),dot(vP,pe));
float px=fwidth(q.x)+fwidth(q.y);float carn=0.;for(int i=0;i<2;i++){vec2 s=vec2(1.7,1.9)*(1.+float(i)*.6);vec2 z=q/s+float(i)*7.3;z.y+=.5*mod(floor(z.x),2.);vec2 id=floor(z),t=fract(z)-.5;float r=hash(id+float(i)*31.);
float vida=sin(uT*(.7+r)+r*40.);float x=(t.x+(r-.5)*.4+t.y*t.y*2.1-.12)*s.x,y=abs(t.y)*s.y;float c1=smoothstep(.05+px*.45,.0,abs(x))*smoothstep(.62,.3,y);carn+=c1*step(r,uForca*.95*ex)*smoothstep(.1,.7,vida);}
c=mix(c,c_espuma,min(carn,1.)*mix(.72,.3,uNoite)*smoothstep(.1,.3,d));
vec2 fr=normalize(uOlho.xz-uLua),la=vec2(-fr.y,fr.x);vec2 L=vP-uLua;float ao=dot(L,la),af=dot(L,fr);float lua=exp(-ao*ao/(14.+af*af*.05))*exp(-af*af/260.)*smoothstep(.12,.45,uNoite);
float ri=ruido(vec2(ao*.85+uT*.2,af*5.5+uT*.5))*.62+ruido(vec2(ao*2.1-uT*.3,af*11.))*.38;c+=mix(vec3(1.,.46,.26),vec3(.62,.72,.95),smoothstep(.5,.95,uNoite))*lua*(smoothstep(.60,.70,ri)*.85+.10)*smoothstep(.1,.5,d);
c=mix(c,c_ceu,nevoa(vP));o=vec4(c,1.);}`],
    abrigo: [`in vec2 aP;out vec2 vU;void main(){vU=aP*.5+.5;gl_Position=vec4(aP,0,1);}`,
      `in vec2 vU;uniform sampler2D uA;out vec4 o;void main(){vec2 p=(vU-O0)*KM;float a=0.,t=0.,n=0.;for(int i=1;i<=44;i++){float d=float(i)*.095;vec2 u=uvDe(p-uVento*d);vec4 m=texture(uA,clamp(u,.001,.999));a=max(a,(m.r-.003)/d);if(d<1.6){n+=1.;t+=step(.02,m.g);}}
float mo=smoothstep(.044,.122,a),te=smoothstep(.4,.8,t/n);o=vec4(1.-max(mo*.95,te*.6),0,0,1);}`],
    item: [`in vec3 aP;in vec3 aX;in vec3 iP;in vec4 iE;in vec3 iC;in vec2 iF;uniform float uTipo,uGiro;out vec3 vC;out float vA,vL;flat out float vK;
// aX: s, ang, part. iE: open, scale, phase, alive. iF: chosen, seen
void main(){vec3 p;float o=iE.x,s=aX.x,a=aX.y;vK=aX.z;vA=iE.w;vL=0.;vec3 n=vec3(0,1,0);
if(uTipo<.5){float top=1.32;
 if(aX.z<1.5){float g=s*1.28;float rO=sin(g)/.958,yO=top-.50*(1.-cos(g))/.713;float cr=abs(sin(a*4.));yO-=smoothstep(.8,1.,s)*.07*cr;float rF=.17*sin(min(s*2.3,2.55)),yF=top-1.02*s;float r=mix(rF,rO,o);p=vec3(cos(a)*r,mix(yF,yO,o),sin(a)*r);n=normalize(vec3(cos(a)*mix(1.,s*1.1,o),mix(.15,1.,o),sin(a)*mix(1.,s*1.1,o)));}
 else{p=vec3(aP.x*.036,aP.y*(top+.13),aP.z*.036);n=normalize(vec3(aP.x,0,aP.z)+1e-4);}
 float bal=uForca*(.06+.30*(1.-o))*(1.+.35*sin(uT*(2.4+uForca*4.)+iE.z));p.xz+=uVento*p.y*bal;p.y-=.05;
}else{float c=cos(uGiro),z=sin(uGiro);p=aP;p=vec3(c*p.x+z*p.z,p.y,-z*p.x+c*p.z);n=vec3(c*aX.x+z*aX.y,0.,-z*aX.x+c*aX.y);n=normalize(vec3(n.x,abs(aX.x)+abs(aX.y)<.5?1.:n.y+.2,n.z));}
if(uTipo>.5){vec2 fz=vec2(sin(uGiro),cos(uGiro));float h=p.y,k=dot(p.xz,fz);p.xz+=fz*(k*-.18-h*.62);p.y=h*.92+k*.42+.2;}
p*=iE.y;vL=dot(n,normalize(vec3(.55,.75,.42)));
vec3 cor=iC;if(uTipo<.5){vC=aX.z<.5?cor:aX.z<1.5?vec3(1):vec3(.98,.96,.9);}else{vC=aX.z<.5?cor:aX.z<1.5?vec3(.93,.36,.20):aX.z<2.5?mix(vec3(.16,.13,.38),vec3(1.,.86,.36),o):vec3(1.);}
gl_Position=uVP*vec4(iP+p,1.);}`,
      `in vec3 vC;in float vA,vL;flat in float vK;uniform float uTipo;out vec4 o;void main(){float l=vL;vec3 c=vC;
if(uTipo<.5){c*=gl_FrontFacing||vK>1.5?mix(.80,1.03,smoothstep(.25,.62,l)):.62;c=mix(mix(vec3(.60,.78,.80),c,.35),c,vA);}
else{float lit=vK>1.5&&vK<2.5?1.:mix(.55,1.05,smoothstep(.1,.7,l));vec3 am=mix(vec3(1),vec3(.80,.62,.86),uNoite);c=vK>1.5&&vK<2.5?c:c*lit*am;c=mix(mix(c,vec3(.30,.20,.48),.72),c,vA);}
o=vec4(c,1.);}`],
    sombra: [`in vec2 aP;in vec3 iP;in vec4 iE;uniform float uTipo;out vec2 vQ;out float vA;void main(){vQ=aP;float r=uTipo<.5?mix(.26,.98,iE.x):.72;vA=.30*mix(.6,1.,iE.w);vec2 d=aP*r*iE.y+vec2(-.42,-.30)*iE.y*.8;gl_Position=uVP*vec4(iP.x+d.x,iP.y+.03,iP.z+d.y,1.);gl_Position.z-=.0006*gl_Position.w;}`,
      `in vec2 vQ;in float vA;out vec4 o;void main(){float a=(1.-smoothstep(.72,1.,length(vQ)))*vA;o=vec4(vec3(.02,.12,.22)*a,a);}`],
    luz: [`in vec3 aP;in vec2 aR;uniform float uPx,uQtd;out vec3 vC;out float vN;void main(){gl_Position=uVP*vec4(aP,1.);float r=aR.x;vN=uNoite;
vec3 dia=r<.34?vec3(1.):r<.68?vec3(.93,.42,.27):r<.86?vec3(1.,.93,.80):vec3(.35,.62,.72);vec3 nt=mix(vec3(1.,.52,.16),vec3(1.,.80,.46),r)*.72;vC=mix(dia,nt,uNoite);
float cint=mix(1.,.72+.28*sin(uT*(1.+r*2.)+r*60.),uNoite);vC*=mix(1.,cint*aR.y,uNoite);gl_PointSize=uPx*mix(.92,1.55,uNoite)*(.7+.5*r)/gl_Position.w;if(r>uQtd)gl_Position=vec4(2,2,2,1);float nv=nevoa(aP.xz);if(nv>.55&&uNoite<.5)gl_Position=vec4(2,2,2,1);vC*=1.-nv*.8*uNoite;}`,
      `in vec3 vC;in float vN;out vec4 o;void main(){vec2 q=gl_PointCoord-.5;float d=length(q);float n=smoothstep(.5,.0,d);n=n*n*1.35;float dq=step(max(abs(q.x),abs(q.y)),.40);float a=mix(dq,n,vN);if(a<.01)discard;o=vec4(vC*a,a*(1.-vN));}`],
    fita: [`in vec3 aP;in vec4 aC;out vec4 vC;void main(){vC=aC;gl_Position=uVP*vec4(aP,1.);}`, `in vec4 vC;out vec4 o;void main(){o=vec4(vC.rgb*vC.a,vC.a);}`],
    orbe: [`in vec3 iP;in vec4 iE;in vec3 iC;in vec2 iF;uniform float uPx;out vec3 vC;out vec3 vE;void main(){vec3 p=iP;p.y+=.55+.16*sin(uT*1.3+iE.z);gl_Position=uVP*vec4(p,1.);vC=iC;vE=vec3(iE.w,iF.x,iE.z);gl_PointSize=uPx*iE.y*(1.+.35*iF.x)*(.94+.06*sin(uT*2.+iE.z))/gl_Position.w;}`,
      `in vec3 vC;in vec3 vE;out vec4 o;void main(){vec2 q=gl_PointCoord-.5;float d=length(q)*2.;float nuc=smoothstep(.26,.18,d),halo=pow(max(0.,1.-d),2.2);float an=smoothstep(.05,.0,abs(d-.52-.05*sin(uT*3.)))*vE.y;vec3 c=mix(vC,vec3(1.),nuc*.85);float a=nuc+halo*.75+an;a*=mix(.35,1.,vE.x);if(a<.01)discard;o=vec4(c*a,nuc*.9);}`],
    placa: [`in vec2 aP;uniform vec3 uC,uR,uU;uniform vec4 uUV;out vec2 vU;void main(){vU=mix(uUV.xy,uUV.zw,vec2(aP.x*.5+.5,.5-aP.y*.5));gl_Position=uVP*vec4(uC+uR*aP.x+uU*aP.y,1.);}`,
      `in vec2 vU;uniform sampler2D uTx;uniform float uAl;out vec4 o;void main(){o=texture(uTx,vU)*uAl;}`]
  };

  function criar(canvas, op = {}) {
    const gl = canvas.getContext('webgl2', { antialias: true, alpha: false, powerPreference: 'high-performance' });
    if (!gl || !gl.getExtension('EXT_color_buffer_float') && !gl) return null;
    const leve = op.leve, parado = op.parado, G = op.grade;
    const pre = COMUM.replace('__KX__', G.KX.toFixed(5)).replace('__KZ__', G.KZ.toFixed(5)).replace('__U0__', G.U0.toFixed(6)).replace('__V0__', G.V0.toFixed(6));
    const P = {};
    for (const k in SH) {
      const p = gl.createProgram();
      SH[k].forEach((s, i) => { const o = gl.createShader(i ? gl.FRAGMENT_SHADER : gl.VERTEX_SHADER); gl.shaderSource(o, pre + s); gl.compileShader(o); if (!gl.getShaderParameter(o, gl.COMPILE_STATUS)) throw new Error(k + (i ? ' fs ' : ' vs ') + gl.getShaderInfoLog(o)); gl.attachShader(p, o); });
      ['aP', 'aX', 'iP', 'iE', 'iC', 'iF', 'aR', 'aC'].forEach((n, i) => gl.bindAttribLocation(p, i, n));
      gl.linkProgram(p); if (!gl.getProgramParameter(p, gl.LINK_STATUS)) throw new Error(k + gl.getProgramInfoLog(p));
      const u = {}; for (let i = 0; i < gl.getProgramParameter(p, gl.ACTIVE_UNIFORMS); i++) { const a = gl.getActiveUniform(p, i); u[a.name] = gl.getUniformLocation(p, a.name); }
      P[k] = { p, u };
    }
    const AT = { aP: 0, aX: 1, iP: 2, iE: 3, iC: 4, iF: 5, aR: 6, aC: 7 };
    const buf = (d, alvo = gl.ARRAY_BUFFER, uso = gl.STATIC_DRAW) => { const b = gl.createBuffer(); gl.bindBuffer(alvo, b); gl.bufferData(alvo, d, uso); return b; };
    const attr = (b, n, t, st = 0, of = 0, div = 0) => { gl.bindBuffer(gl.ARRAY_BUFFER, b); gl.enableVertexAttribArray(AT[n]); gl.vertexAttribPointer(AT[n], t, gl.FLOAT, false, st, of); if (div) gl.vertexAttribDivisor(AT[n], div); };
    const vao = f => { const v = gl.createVertexArray(); gl.bindVertexArray(v); f(); gl.bindVertexArray(null); return v; };
    const tex = (w, h, i, f, t, d, fl = gl.LINEAR) => { const x = gl.createTexture(); gl.bindTexture(gl.TEXTURE_2D, x); gl.texImage2D(gl.TEXTURE_2D, 0, i, w, h, 0, f, t, d); for (const [a, b] of [[gl.TEXTURE_MIN_FILTER, fl], [gl.TEXTURE_MAG_FILTER, fl], [gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE], [gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE]]) gl.texParameteri(gl.TEXTURE_2D, a, b); return x; };

    // map textures
    const n = G.w * G.h, fa = new Float32Array(n * 4), fb = new Uint8Array(n * 4);
    for (let k = 0; k < n; k++) { fa[k * 4] = G.alt[k]; fa[k * 4 + 1] = G.costa[k]; fa[k * 4 + 2] = G.ilha[k]; fa[k * 4 + 3] = G.agua[k]; fb[k * 4] = G.areia[k] * 255; fb[k * 4 + 1] = G.urbano[k] * 255; fb[k * 4 + 3] = 255; }
    const tA = tex(G.w, G.h, gl.RGBA16F, gl.RGBA, gl.FLOAT, fa), tB = tex(G.w, G.h, gl.RGBA8, gl.RGBA, gl.UNSIGNED_BYTE, fb);
    const SW = 320, SHh = 504, tS = tex(SW, SHh, gl.RGBA8, gl.RGBA, gl.UNSIGNED_BYTE, null), fS = gl.createFramebuffer();
    gl.bindFramebuffer(gl.FRAMEBUFFER, fS); gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.COLOR_ATTACHMENT0, gl.TEXTURE_2D, tS, 0); gl.bindFramebuffer(gl.FRAMEBUFFER, null);

    // meshes
    const nx = leve ? 200 : 300, nz = Math.round(nx * 1.573), gp = new Float32Array((nx + 1) * (nz + 1) * 2), gi = new Uint32Array(nx * nz * 6);
    for (let j = 0, k = 0; j <= nz; j++) for (let i = 0; i <= nx; i++) { gp[k++] = i / nx; gp[k++] = j / nz; }
    for (let j = 0, k = 0; j < nz; j++) for (let i = 0; i < nx; i++) { const a = j * (nx + 1) + i, b = a + 1, c = a + nx + 1, d = c + 1; gi.set([a, c, b, b, c, d], k); k += 6; }
    const vTerra = vao(() => { attr(buf(gp), 'aP', 2); buf(gi, gl.ELEMENT_ARRAY_BUFFER); });
    const quad = buf(new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1])), vQuad = vao(() => attr(quad, 'aP', 2));

    const guarda = []; { // umbrella: 8 gores, then the pole
      const A = 5, Sg = 7; const v = (s, a, g) => guarda.push(0, 0, 0, s, a, g);
      for (let g = 0; g < 8; g++) for (let i = 0; i < A; i++) for (let j = 0; j < Sg; j++) { const a0 = (g + i / A) / 8 * TAU, a1 = (g + (i + 1) / A) / 8 * TAU, s0 = j / Sg, s1 = (j + 1) / Sg, c = g % 2; v(s0, a0, c); v(s0, a1, c); v(s1, a0, c); v(s1, a0, c); v(s0, a1, c); v(s1, a1, c); }
      for (let i = 0; i < 6; i++) { const a = i / 6 * TAU, b = (i + 1) / 6 * TAU, p = [[a, 0], [b, 0], [a, 1], [a, 1], [b, 0], [b, 1]]; for (const [t, y] of p) guarda.push(Math.cos(t), y, Math.sin(t), 0, 0, 2); }
    }
    const casa = []; { // little Azorean house, always facing the camera
      const f = (p, nn, c) => { for (const i of [0, 1, 2, 0, 2, 3]) if (p[i]) casa.push(...p[i], nn[0], nn[1], c); }, X = .78, Z = .5, Y = .72, T = 1.24, B = .13;
      f([[-X, 0, Z], [X, 0, Z], [X, Y, Z], [-X, Y, Z]], [0, 1], 0); f([[X, 0, Z], [X, 0, -Z], [X, Y, -Z], [X, Y, Z]], [1, 0], 0); f([[-X, 0, -Z], [-X, 0, Z], [-X, Y, Z], [-X, Y, -Z]], [-1, 0], 0);
      for (const s of [1, -1]) casa.push(s * X, Y, Z, s, 0, 0, s * X, Y, -Z, s, 0, 0, s * X, T, 0, s, 0, 0);
      f([[-X - B, Y - .07, Z + B], [X + B, Y - .07, Z + B], [X + B, T, 0], [-X - B, T, 0]], [0, .4], 1); f([[-X - B, T, 0], [X + B, T, 0], [X + B, Y - .07, -Z - B], [-X - B, Y - .07, -Z - B]], [0, 0], 1);
      const j = (x, y, w, h, c, e = .012) => f([[x - w, y, Z + e], [x + w, y, Z + e], [x + w, y + h, Z + e], [x - w, y + h, Z + e]], [0, 1], c);
      j(-.46, .2, .19, .4, 3); j(.46, .2, .19, .4, 3); j(0, 0, .17, .56, 3); j(-.46, .24, .145, .32, 2, .02); j(.46, .24, .145, .32, 2, .02); j(0, 0, .125, .51, 2, .02);
    }
    const grupos = {};
    function grupo(tipo, itens) {
      const N0 = itens.length, d = new Float32Array(N0 * 12), b = buf(d, gl.ARRAY_BUFFER, gl.DYNAMIC_DRAW), st = 48;
      const inst = () => { attr(b, 'iP', 3, st, 0, 1); attr(b, 'iE', 4, st, 12, 1); attr(b, 'iC', 3, st, 28, 1); attr(b, 'iF', 2, st, 40, 1); };
      const m = tipo === 'praia' ? guarda : casa, mb = buf(new Float32Array(m));
      const g = { tipo, itens, d, b, nv: m.length / 6, v: vao(() => { attr(mb, 'aP', 3, 24, 0); attr(mb, 'aX', 3, 24, 12); inst(); }), vs: vao(() => { attr(quad, 'aP', 2); inst(); }),
        vo: vao(() => { attr(b, 'iP', 3, st, 0); attr(b, 'iE', 4, st, 12); attr(b, 'iC', 3, st, 28); attr(b, 'iF', 2, st, 40); }) };
      itens.forEach((it, i) => { it.i = i; it.y = Math.max(0, V.altura(it.x, it.z)) * EX; it.a = { o: tipo === 'praia' ? 0 : 1, s: 0, v: 1, e: 0 }; it.t = { o: 1, v: 1 }; it.fase = i * 2.4; it.rgb = hex(it.cor); it.atraso = 0; });
      grupos[tipo] = g; return g;
    }

    // city lights and roofs, from real streets
    const bruto = Uint8Array.from(atob(window.MAPA.luzes), c => c.charCodeAt(0)), lu = new Uint16Array(bruto.buffer), nl = lu.length / 2, lv = new Float32Array(nl * 5);
    for (let i = 0; i < nl; i++) { const x = (lu[i * 2] / 65535 - G.U0) * G.KX, z = (lu[i * 2 + 1] / 65535 - G.V0) * G.KZ; lv.set([x, V.altura(x, z) * EX + .05, z, (i * .618034) % 1, i < window.MAPA.nIlha ? 1 : .55], i * 5); }
    const lb = buf(lv), vLuz = vao(() => { attr(lb, 'aP', 3, 20, 0); attr(lb, 'aR', 2, 20, 12); });

    // ribbons: wind, kite and string
    const FM = 22000, fd = new Float32Array(FM * 7); let fn = 0; const fbuf = buf(fd, gl.ARRAY_BUFFER, gl.DYNAMIC_DRAW), vFita = vao(() => { attr(fbuf, 'aP', 3, 28, 0); attr(fbuf, 'aC', 4, 28, 12); });
    const pv = (p, c, a) => { if (fn >= FM) return; fd.set([p[0], p[1], p[2], c[0], c[1], c[2], a], fn * 7); fn++; };
    const tri = (a, b, c, cor, al = 1) => { pv(a, cor, al); pv(b, cor, al); pv(c, cor, al); };
    function fita(pts, larg, cor, alfa, olho) { // camera-facing strip
      let pa, pb, aa; for (let i = 0; i < pts.length; i++) { const a = pts[Math.max(0, i - 1)], b = pts[Math.min(pts.length - 1, i + 1)], s = norm(cross(sub(b, a), sub(olho, pts[i]))), t = i / (pts.length - 1), w = typeof larg === 'function' ? larg(t) : larg, al = typeof alfa === 'function' ? alfa(t) : alfa, p = pts[i], q1 = [p[0] + s[0] * w, p[1] + s[1] * w, p[2] + s[2] * w], q2 = [p[0] - s[0] * w, p[1] - s[1] * w, p[2] - s[2] * w];
        if (i) { pv(pa, cor, aa); pv(pb, cor, aa); pv(q1, cor, al); pv(q1, cor, al); pv(pb, cor, aa); pv(q2, cor, al); } pa = q1; pb = q2; aa = al; }
    }
    // textures drawn on a canvas: compass letters and the witch
    const desenho = (w, h, f) => { const c = document.createElement('canvas'); c.width = w; c.height = h; f(c.getContext('2d')); const t = gl.createTexture(); gl.bindTexture(gl.TEXTURE_2D, t); gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL, true); gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, c); gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL, false); gl.generateMipmap(gl.TEXTURE_2D); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR_MIPMAP_LINEAR); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE); return t; };
    let tLetras = null; const letras = l => { tLetras = desenho(512, 128, x => { x.fillStyle = '#fff'; x.font = '104px "Bagel Fat One", sans-serif'; x.textAlign = 'center'; x.textBaseline = 'middle'; [...l].forEach((c, i) => x.fillText(c, 64 + i * 128, 68)); }); };
    const tBruxa = desenho(512, 384, x => {
      const p = (c, d) => { x.fillStyle = c; x.fill(new Path2D(d)); }, L1 = (c, w, d) => { x.strokeStyle = c; x.lineWidth = w; x.lineCap = 'round'; x.stroke(new Path2D(d)); };
      L1('#F2B36B', 11, 'M96 292 L438 236'); p('#FFC93C', 'M112 270 C70 262 30 268 8 292 C28 296 20 306 6 318 C32 318 34 330 20 346 C62 344 100 322 122 306 Z'); L1('#B9762E', 6, 'M112 268 L120 308');
      p('#FF4FA0', 'M150 176 C116 160 84 170 46 150 C64 178 58 188 40 200 C84 210 118 206 158 204 Z');
      p('#0B0730', 'M160 262 C150 210 176 160 226 152 C262 148 282 172 288 204 L330 214 L336 230 L280 232 C286 248 290 262 312 268 L352 276 L356 300 L316 298 C276 296 250 282 236 268 C206 276 180 276 160 262 Z');
      p('#FF4FA0', 'M170 166 C190 144 226 136 250 146 L254 164 C226 158 200 164 178 184 Z');
      p('#F7C9A3', 'M232 108 C262 98 288 108 290 126 L306 134 L290 140 C288 158 262 162 246 150 C232 140 226 124 232 108 Z'); p('#0B0730', 'M276 118 a5 5 0 1 0 .1 0');
      p('#FF7A2F', 'M232 104 C206 112 196 138 170 142 C190 156 224 156 244 146 C234 136 236 118 246 108 Z');
      p('#0B0730', 'M196 112 C232 84 282 82 318 104 C300 100 284 98 272 98 C262 62 236 30 192 20 C210 44 212 72 214 98 C206 102 200 106 196 112 Z'); p('#FFC93C', 'M214 92 C234 82 254 80 271 88 L273 99 C254 92 234 94 214 104 Z');
    });

    const E = { modo: 'praia', noite: 0, noiteA: 0, de: 45, kmh: 18, deA: 45, kmhA: 18, larg: 1, alt: 1, off: [0, 0], offA: [0, 0], sel: null, giro: 0, letras: 'NLSO', base: null, livre: 0 };
    const cam = { az: 95, inc: 44, dist: 90, alvo: [0, 0, 0] }, alvo = { az: 95, inc: 44, dist: 90, alvo: [0, 0, 0] };
    let VP = new Float32Array(16), olho = [0, 0, 0], dir = [1, 0, 0], cima = [0, 1, 0], ini = 0, sujo = true;
    const FOV = 21 * Math.PI / 180;
    function camera(c, off) {
      const a = c.az * Math.PI / 180, i = c.inc * Math.PI / 180, o = [c.alvo[0] + Math.sin(a) * Math.cos(i) * c.dist, c.alvo[1] + Math.sin(i) * c.dist, c.alvo[2] - Math.cos(a) * Math.cos(i) * c.dist];
      const f = norm(sub(c.alvo, o)), s = norm(cross(f, [0, 1, 0])), u = cross(s, f), asp = E.larg / E.alt, t = 1 / Math.tan(FOV / 2), nr = 2, fr = 420;
      const v = new Float32Array([s[0], u[0], -f[0], 0, s[1], u[1], -f[1], 0, s[2], u[2], -f[2], 0, -dot(s, o), -dot(u, o), dot(f, o), 1]);
      const p = new Float32Array([t / asp, 0, 0, 0, 0, t, 0, 0, -off[0], -off[1], (fr + nr) / (nr - fr), -1, 0, 0, 2 * fr * nr / (nr - fr), 0]);
      return { m: mul(p, v), o, s, u };
    }
    const proj = (m, p) => { const w = m[3] * p[0] + m[7] * p[1] + m[11] * p[2] + m[15]; return [(m[0] * p[0] + m[4] * p[1] + m[8] * p[2] + m[12]) / w, (m[1] * p[0] + m[5] * p[1] + m[9] * p[2] + m[13]) / w, w]; };
    // fit the whole island in the free part of the screen (margins in px)
    const CANTOS = [[7.2, 0, -25.5], [11.6, 0, -19], [5, 0, -4], [2.5, 0, 12], [2.6, 0, 19.2], [-7, 0, 25], [-8.4, 0, 20], [-8, 0, 0], [-7.5, 0, -9], [-6, 0, -17.5]];
    function enquadrar(mg) {
      E.mg = mg; const paisagem = E.larg / E.alt > 1.02; const c = { az: (paisagem ? 98 : 176) + E.giro, inc: paisagem ? 43 : 60, alvo: [.4, 0, -.2], dist: 60 };
      const cx = (mg.l + (E.larg - mg.l - mg.r) / 2) / E.larg * 2 - 1, cy = 1 - (mg.t + (E.alt - mg.t - mg.b) / 2) / E.alt * 2, mw = (E.larg - mg.l - mg.r) / E.larg, mh = (E.alt - mg.t - mg.b) / E.alt;
      let a = 30, b = 330, k = [0, 0];
      for (let i = 0; i < 22; i++) { c.dist = (a + b) / 2; const m = camera(c, [0, 0]).m; let x0 = 9, x1 = -9, y0 = 9, y1 = -9; for (const q of CANTOS) { const r = proj(m, q); x0 = Math.min(x0, r[0]); x1 = Math.max(x1, r[0]); y0 = Math.min(y0, r[1]); y1 = Math.max(y1, r[1]); } if ((x1 - x0) / 2 > mw || (y1 - y0) / 2 > mh) a = c.dist; else b = c.dist; k = [(x0 + x1) / 2, (y0 + y1) / 2]; }
      c.dist = b; E.base = { ...c, off: [cx - k[0], cy - k[1]] }; if (!E.sel) irBase();
    }
    function irBase() { const b = E.base; if (!b) return; alvo.az = b.az; alvo.inc = b.inc; alvo.dist = b.dist; alvo.alvo = b.alvo.slice(); E.off = b.off.slice(); sujo = true; }
    function focar(it) {
      const mg = E.mg, paisagem = E.larg / E.alt > 1.02, lado = it.olha == null ? (paisagem ? 100 : 170) : it.olha; let d = ((lado - alvo.az + 540) % 360) - 180; d = clamp(d, -95, 95);
      alvo.az += d * .8; alvo.inc = it.grupo === 'praia' ? 30 : 36; alvo.dist = 34; alvo.alvo = [it.x, it.y * .6 + .5, it.z];
      E.off = [(mg.l - mg.r) / E.larg, (mg.b - mg.t) / E.alt]; sujo = true;
    }

    // wind streaks
    const NF = leve ? 46 : 84, K = 20, riscos = []; let sem = 7; const rnd = () => (sem = (sem * 16807) % 2147483647) / 2147483647;
    function nascer(r, ja) { r.x = (rnd() * 2 - 1) * 17 + 1; r.z = (rnd() * 2 - 1) * 29; const v = ventoXZ(); r.x -= v[0] * 5; r.z -= v[1] * 5; r.vida = 0; r.dura = 2.2 + rnd() * 2.4; if (ja) r.vida = rnd() * r.dura; r.h = .35 + rnd() * .7; r.pts = []; }
    const ventoXZ = () => { const a = E.deA * Math.PI / 180; return [-Math.sin(a), Math.cos(a)]; };
    for (let i = 0; i < NF; i++) { const r = {}; nascer(r, 1); riscos.push(r); }
    function soprar(dt) {
      const v = ventoXZ(), vel = 1.6 + E.kmhA * .24;
      for (const r of riscos) {
        r.vida += dt; if (r.vida > r.dura) { nascer(r); continue; }
        const e = .5, gx = (V.altura(r.x + e, r.z) - V.altura(r.x - e, r.z)) * 2.4, gz = (V.altura(r.x, r.z + e) - V.altura(r.x, r.z - e)) * 2.4, sobe = clamp(gx * v[0] + gz * v[1], -.6, .9);
        let dx = v[0] - gx * sobe * 1.7, dz = v[1] - gz * sobe * 1.7; const m = Math.hypot(dx, dz) || 1; r.x += dx / m * vel * dt; r.z += dz / m * vel * dt;
        const y = Math.max(0, V.altura(r.x, r.z)) * EX + r.h; r.y = r.y == null || !r.pts.length ? y : mix(r.y, y, 1 - Math.exp(-dt * 6)); const u = r.pts[r.pts.length - 2]; if (u && Math.hypot(u[0] - r.x, u[2] - r.z) < .3) r.pts[r.pts.length - 1] = [r.x, r.y, r.z]; else r.pts.push([r.x, r.y, r.z]); if (r.pts.length > K) r.pts.shift();
      }
    }
    // the kite flies downwind; it is also the handle that turns the wind
    const pip = { p: [0, 0, 0], k: 1 };
    function pandorga(t) {
      if (E.semPipa) return; const v = ventoXZ(), r = E.larg / E.alt > 1.02 ? [14.5, 23] : [12.5, 25.5], q0 = 1 / Math.hypot(v[0] / r[0], v[1] / r[1]), f = .4 + E.kmhA / 30;
      // never behind the headline (E.tampa = its box in px): come closer to the island instead
      let k = 1; if (E.tampa) for (; k > .5; k -= .02) { const s = tela([v[0] * q0 * k + .4, 4.4, v[1] * q0 * k]); if (s[0] > E.tampa.x || s[1] > E.tampa.y) break; } pip.k += (k - pip.k) * (parado ? 1 : .12); const q = q0 * pip.k;
      const c = pip.p = [v[0] * q + .4 + Math.sin(t * 1.1) * .35 * f, 4.4 + Math.sin(t * 1.7) * .35 * f, v[1] * q + Math.cos(t * .9) * .35 * f];
      const esc = clamp(cam.dist / 62, .55, 2.1) * (E.larg / E.alt > 1.02 ? 1.5 : 1.75), g = Math.sin(t * 2.3) * .16 * f, cs = Math.cos(g), sn = Math.sin(g), up = norm([cima[0] * .85 - v[0] * .3, cima[1] * .85 + .3, cima[2] * .85 - v[1] * .3]);
      const R = [0, 1, 2].map(i => (dir[i] * cs + up[i] * sn) * esc), U = [0, 1, 2].map(i => (up[i] * cs - dir[i] * sn) * esc), at = (a, b) => [0, 1, 2].map(i => c[i] + R[i] * a + U[i] * b);
      const chao = [.5, V.altura(.5, 1.5) * EX, 1.5], li = []; for (let i = 0; i <= 18; i++) { const s = i / 18; li.push([mix(c[0], chao[0], s), mix(c[1], chao[1], s) - Math.sin(s * Math.PI) * 1.1 + (s < 1 ? 0 : 0), mix(c[2], chao[2], s)]); } fita(li, .022 * esc, [1, 1, 1], .8, olho);
      const ra = []; for (let i = 0; i <= 16; i++) { const s = i / 16, b = at(Math.sin(t * 4.2 - s * 7) * .22 * s * (1 + f), -.95 - s * 2.0); ra.push([b[0] + v[0] * s * 1.6 * f, b[1], b[2] + v[1] * s * 1.6 * f]); } fita(ra, .045 * esc, [1, .31, .63], 1, olho);
      for (const i of [5, 10, 15]) { const p = ra[i], s = .22; tri(p, [0, 1, 2].map(k => p[k] + R[k] * s + U[k] * s * .6), [0, 1, 2].map(k => p[k] + R[k] * s - U[k] * s * .6), i === 10 ? [1, 1, 1] : [1, .82, .25]); tri(p, [0, 1, 2].map(k => p[k] - R[k] * s + U[k] * s * .6), [0, 1, 2].map(k => p[k] - R[k] * s - U[k] * s * .6), i === 10 ? [1, 1, 1] : [1, .82, .25]); }
      const T = at(0, 1), Bx = at(0, -.95), Le = at(-.78, .22), Ri = at(.78, .22), C = at(0, .22), b1 = [.04, .2, .29]; const bo = 1.12; tri(at(0, bo), at(-.78 * bo, .22), at(0, -.95 * bo), b1); tri(at(0, bo), at(.78 * bo, .22), at(0, -.95 * bo), b1);
      tri(T, Le, C, [1, .29, .17]); tri(T, C, Ri, [1, 1, 1]); tri(Le, Bx, C, [1, 1, 1]); tri(C, Bx, Ri, [1, .31, .63]);
    }
    const bruxa = { x: -4, y: 7, z: -14, ang: 0, alvo: null, lado: 1, p: [] };
    function voar(dt, t) {
      let a; if (bruxa.alvo) a = [bruxa.alvo.x, bruxa.alvo.y + 2.4, bruxa.alvo.z]; else { bruxa.ang += dt * .22; a = [2 + Math.cos(bruxa.ang) * 9, 5.6 + Math.sin(t * .8) * .8, Math.sin(bruxa.ang) * 19]; }
      const k = 1 - Math.exp(-dt * (bruxa.alvo ? 2.6 : 1.1)), dx = (a[0] - bruxa.x) * k, dy = (a[1] - bruxa.y) * k, dz = (a[2] - bruxa.z) * k; bruxa.x += dx; bruxa.y += dy; bruxa.z += dz;
      const lat = dx * dir[0] + dz * dir[2]; if (Math.abs(lat) > .004) bruxa.lado = mix(bruxa.lado, lat > 0 ? 1 : -1, .12);
      bruxa.p.push([bruxa.x - dir[0] * bruxa.lado * 1.1, bruxa.y - .4, bruxa.z - dir[2] * bruxa.lado * 1.1]); if (bruxa.p.length > 46) bruxa.p.shift();
    }

    let px = 1, ultT = 0, lento = 0, quadros = 0, rodando = false, visivel = true, aoQuadro = null;
    function tamanho() {
      const r = canvas.getBoundingClientRect(); E.larg = Math.max(1, r.width); E.alt = Math.max(1, r.height); px = Math.min(devicePixelRatio || 1, leve ? 1.75 : 2) * (E.q || 1);
      const w = Math.round(E.larg * px), h = Math.round(E.alt * px); if (canvas.width !== w || canvas.height !== h) { canvas.width = w; canvas.height = h; } sujo = true;
    }
    const usar = (k, t) => { const { p, u } = P[k]; gl.useProgram(p); gl.uniformMatrix4fv(u.uVP, false, VP); const v = ventoXZ(); gl.uniform1f(u.uT, t); gl.uniform1f(u.uNoite, E.noiteA); gl.uniform2f(u.uVento, v[0], v[1]); gl.uniform1f(u.uForca, clamp(E.kmhA / 32, 0, 1.15)); gl.uniform3f(u.uOlho, ...olho); if (u.uNev) { const f = norm([olho[0] - cam.alvo[0], 0, olho[2] - cam.alvo[2]]), o = clamp(f[0], 0, 1), a = mix(26, 9.5, o * o); gl.uniform4f(u.uNev, -f[0], -f[2], a, a + mix(11, 9, o)); } for (const c of NOMES) { const l = u['c_' + c]; if (l) gl.uniform3fv(l, corAgora[c]); } return u; };
    const liga = (u, un, t) => { gl.activeTexture(gl.TEXTURE0 + un); gl.bindTexture(gl.TEXTURE_2D, t); gl.uniform1i(u, un); };
    const corAgora = {}; const paleta = Object.fromEntries(NOMES.map(k => [k, COR[k].map(hex)]));
    function cores() { const f = E.noiteA * 2, i = f < 1 ? 0 : 1, t = f - i; for (const k of NOMES) corAgora[k] = [0, 1, 2].map(c => mix(paleta[k][i][c], paleta[k][i + 1][c], t)); }
    let angS = 1e9;
    function quadro(ms, forca) {
      const t = ms / 1000; let dt = Math.min(.05, Math.max(.001, t - ultT)); ultT = t; if (!ini) ini = t; const s = parado ? 1 : 1 - Math.exp(-dt * 3.1), rap = parado ? 1 : 1 - Math.exp(-dt * 7);
      for (const k of ['inc', 'dist']) cam[k] = mix(cam[k], alvo[k], s); cam.az = mix(cam.az, alvo.az, s); cam.alvo = cam.alvo.map((v, i) => mix(v, alvo.alvo[i], s)); E.offA = E.offA.map((v, i) => mix(v, E.off[i], s));
      E.noiteA = mix(E.noiteA, E.noite, parado ? 1 : 1 - Math.exp(-dt * 2.4)); E.deA += (((E.de - E.deA + 540) % 360) - 180) * rap; E.kmhA = mix(E.kmhA, E.kmh, rap); cores();
      const c = camera(cam, E.offA); VP = c.m; olho = c.o; dir = c.s; cima = c.u;
      if (Math.abs(E.deA - angS) > .25) { angS = E.deA; gl.bindFramebuffer(gl.FRAMEBUFFER, fS); gl.viewport(0, 0, SW, SHh); gl.disable(gl.DEPTH_TEST); gl.disable(gl.BLEND); const u = usar('abrigo', t); liga(u.uA, 0, tA); gl.bindVertexArray(vQuad); gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4); gl.bindFramebuffer(gl.FRAMEBUFFER, null); }
      gl.viewport(0, 0, canvas.width, canvas.height); gl.clearColor(...corAgora.ceu, 1); gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT); gl.enable(gl.DEPTH_TEST); gl.depthFunc(gl.LEQUAL); gl.disable(gl.BLEND); gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA);
      let u = usar('mar', t); liga(u.uA, 0, tA); liga(u.uS, 1, tS); gl.uniform2f(u.uLua, 15, -3); gl.bindVertexArray(vQuad); gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
      u = usar('terra', t); liga(u.uA, 0, tA); liga(u.uB, 1, tB); gl.bindVertexArray(vTerra); gl.drawElements(gl.TRIANGLES, gi.length, gl.UNSIGNED_INT, 0);
      gl.enable(gl.BLEND); const perto = canvas.height / Math.tan(FOV / 2) / 2;
      if (tLetras) { u = usar('placa', t); liga(u.uTx, 0, tLetras); gl.uniform1f(u.uAl, .92 * (1 - E.noiteA) * (E.sel ? 0 : 1)); const hz = norm([dir[0], 0, dir[2]]), fr = [hz[2], 0, -hz[0]], e = clamp(cam.dist / 52, .8, 2.4), pai = E.larg / E.alt > 1.02; gl.bindVertexArray(vQuad); [[1.5, -29], [16.5, -5], [-4.5, 30.2], [-11.6, 5]].forEach((p, i) => { if (!pai && (i === 0 || i === 2)) p = [i ? -3 : 3, i ? 28.6 : -28.4]; gl.uniform3f(u.uC, p[0], .02, p[1]); gl.uniform3f(u.uR, hz[0] * e, 0, hz[2] * e); gl.uniform3f(u.uU, fr[0] * e, 0, fr[2] * e); gl.uniform4f(u.uUV, i / 4, 0, (i + 1) / 4, 1); gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4); }); }
      gl.depthMask(false); u = usar('luz', t); gl.uniform1f(u.uPx, perto * .165); gl.uniform1f(u.uQtd, cam.dist > 75 ? .75 : 1); gl.bindVertexArray(vLuz); gl.drawArrays(gl.POINTS, 0, nl); gl.depthMask(true);
      // pins
      for (const k in grupos) {
        const g = grupos[k], on = E.modo === k, escBase = clamp(cam.dist / 74, .42, 2) * (k === 'praia' ? (E.larg < 700 ? 1.18 : 1.0) : k === 'ficar' ? (E.larg < 700 ? 1.25 : 1.08) : 1); let algum = false;
        for (const it of g.itens) {
          const a = it.a, z = t - ini > it.atraso || parado, eu = E.sel === it, al = on && z ? (it.t.v ? 1 : .5) * (eu ? 1.25 : it.sobre ? 1.18 : 1) : 0, vm = parado ? 1 : 1 - Math.exp(-dt * 6);
          if (parado) { a.s = al; a.vs = 0; } else { a.vs = (a.vs || 0) + ((al - a.s) * 170 - (a.vs || 0) * 17) * dt; a.s += a.vs * dt; } a.o = mix(a.o, z ? it.t.v ? it.t.o : 0 : 0, vm); a.v = mix(a.v, it.t.v, vm); a.e = mix(a.e, eu ? 1 : 0, vm);
          if (a.s > .01) algum = true; const cor = k === 'segredo' && it.visto && !eu ? [1, .35, .66] : it.rgb;
          g.d.set([it.x, it.y, it.z, a.o, Math.max(0, a.s) * escBase, it.fase, a.v, ...cor, a.e, it.visto ? 1 : 0], it.i * 12);
        }
        if (!algum) continue; gl.bindBuffer(gl.ARRAY_BUFFER, g.b); gl.bufferSubData(gl.ARRAY_BUFFER, 0, g.d);
        if (k === 'segredo') { gl.depthMask(false); gl.disable(gl.DEPTH_TEST); u = usar('orbe', t); gl.uniform1f(u.uPx, perto * 2.5); gl.bindVertexArray(g.vo); gl.drawArrays(gl.POINTS, 0, g.itens.length); gl.enable(gl.DEPTH_TEST); gl.depthMask(true); continue; }
        gl.depthMask(false); u = usar('sombra', t); gl.uniform1f(u.uTipo, k === 'praia' ? 0 : 1); gl.bindVertexArray(g.vs); gl.drawArraysInstanced(gl.TRIANGLE_STRIP, 0, 4, g.itens.length); gl.depthMask(true);
        u = usar('item', t); gl.uniform1f(u.uTipo, k === 'praia' ? 0 : 1); gl.uniform1f(u.uGiro, Math.PI - cam.az * Math.PI / 180); gl.bindVertexArray(g.v); gl.drawArraysInstanced(gl.TRIANGLES, 0, g.nv, g.itens.length);
      }
      fn = 0; const dia = clamp(1 - E.noiteA * 2.6, 0, 1);
      if (dia > .02) { if (!parado) soprar(dt); else if (!riscos[0].pts.length) for (let i = 0; i < 50; i++) soprar(.05); const esp = clamp(cam.dist / 80, .4, 1.6) * .062; for (const r of riscos) if (r.pts.length > 2) { const v = Math.sin(Math.min(1, r.vida / r.dura) * Math.PI); fita(r.pts, q => esp * (.25 + .75 * q), [1, 1, 1], q => q * v * .85 * dia, olho); } if (!E.sel && dia > .5) pandorga(t); }
      if (E.noiteA > .75 && E.modo === 'segredo') { if (!parado) voar(dt, t); if (bruxa.p.length > 3) fita(bruxa.p, q => .13 * q, [1, .79, .24], q => q * q * .7, olho); }
      if (fn) { gl.bindBuffer(gl.ARRAY_BUFFER, fbuf); gl.bufferSubData(gl.ARRAY_BUFFER, 0, fd, 0, fn * 7); usar('fita', t); gl.depthMask(false); gl.bindVertexArray(vFita); gl.drawArrays(gl.TRIANGLES, 0, fn); gl.depthMask(true); }
      if (E.noiteA > .75 && E.modo === 'segredo') { gl.disable(gl.DEPTH_TEST); u = usar('placa', t); liga(u.uTx, 0, tBruxa); const e = clamp(cam.dist / 40, .75, 2.5) * 1.25, sg = bruxa.lado; gl.uniform1f(u.uAl, clamp((E.noiteA - .75) * 5, 0, 1)); gl.uniform3f(u.uC, bruxa.x, bruxa.y, bruxa.z); gl.uniform3f(u.uR, dir[0] * e * sg, dir[1] * e * sg, dir[2] * e * sg); gl.uniform3f(u.uU, cima[0] * e * .75, cima[1] * e * .75, cima[2] * e * .75); gl.uniform4f(u.uUV, 0, 0, 1, 1); gl.bindVertexArray(vQuad); gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4); gl.enable(gl.DEPTH_TEST); }
      if (aoQuadro) aoQuadro(t);
      if (!forca && !parado) { quadros++; if (quadros > 40) { lento = mix(lento, dt, .08); if (lento > .03 && (E.q || 1) > .55) { E.q = (E.q || 1) * .8; lento = .016; quadros = 0; tamanho(); } } }
    }
    function volta(ms) { if (!rodando) return; if (!parado || sujo) { sujo = false; quadro(ms); } requestAnimationFrame(volta); }
    const tocar = () => { const q = visivel && !document.hidden; if (q && !rodando) { rodando = true; ultT = performance.now() / 1000; requestAnimationFrame(volta); } else if (!q) rodando = false; };
    new IntersectionObserver(e => { visivel = e[0].isIntersecting; tocar(); }).observe(canvas); document.addEventListener('visibilitychange', tocar);
    gl.canvas.addEventListener('webglcontextlost', e => { e.preventDefault(); rodando = false; op.aoPerder && op.aoPerder(); });

    const tela = p => { const r = proj(VP, p); return [(r[0] * .5 + .5) * E.larg, (.5 - r[1] * .5) * E.alt, r[2]]; };
    return {
      E, cam, grupos, grupo, letras, tamanho, enquadrar, tocar, tela, bruxa, quadro,
      aoQuadro: f => { aoQuadro = f; }, suja: () => { sujo = true; },
      modo(m) { E.modo = m; E.noite = m === 'praia' ? 0 : m === 'ficar' ? .5 : 1; sujo = true; },
      vento(de, kmh) { E.de = ((de % 360) + 360) % 360; E.kmh = kmh; sujo = true; },
      escolher(it) { E.sel = it; if (it) focar(it); else irBase(); sujo = true; },
      girar(g) { E.giro = clamp(g, -62, 62); if (E.mg) enquadrar(E.mg); },
      topo: it => tela([it.x, it.y + (it.grupo === 'segredo' ? .6 : 1.1) * clamp(cam.dist / 74, .42, 2), it.z]), pe: it => tela([it.x, it.y, it.z]), pipa: () => tela(pip.p), lado: () => { const v = ventoXZ(); return v[0] * dir[0] + v[1] * dir[2]; },
      // screen point to ground, used while the kite is dragged
      chao(sx, sy, y = 0) {
        const nxd = sx / E.larg * 2 - 1 - E.offA[0], nyd = 1 - sy / E.alt * 2 - E.offA[1], t = Math.tan(FOV / 2), f = norm(sub(cam.alvo, olho)), d = [0, 1, 2].map(i => f[i] + dir[i] * nxd * t * E.larg / E.alt + cima[i] * nyd * t), k = (y - olho[1]) / d[1];
        return [olho[0] + d[0] * k, olho[2] + d[2] * k];
      }
    };
  }
  return { criar };
})();
