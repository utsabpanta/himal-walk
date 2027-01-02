// Every shader in the app. Positions reach the shaders relative to the eye, in metres.
const COMMON = `
uniform vec3 uSun,uSunC,uTop,uLow,uGlow,uAmb,uEye;uniform float uTime,uEx,uStar,uDet,uMurk;uniform sampler2D uShade;uniform sampler2DShadow uNear;uniform mat4 uNearM;uniform float uNearOn,uWinter;uniform vec4 uFeet;
float under(vec3 p){vec2 q=(p.xz-uFeet.xy);float d=length(q);return 1.-uFeet.w*.62*exp(-d*d*7.)*step(abs(p.y-uFeet.z),.6);}   // the soft dark patch where a person stands
vec3 sky(vec3 d){float h=max(d.y,0.),up=1.-exp(-h*3.6),s=max(dot(d,uSun),0.);float hi=clamp((uEye.y-1500.)/5000.,0.,1.);vec3 c=mix(uLow,uTop*(1.-.38*hi),up);c+=uGlow*(pow(s,6.)*.35*(1.-up*.7)+pow(s,48.)*.45);return c;}
// thinner air higher up: the same distance hides more in the lower valleys
vec3 haze(vec3 c,vec3 p,float y){float d=length(p);vec3 v=p/max(d,.01);float k=exp(-clamp((uEye.y+y)*.5,0.,8000.)/2300.)/11500.*(1.+3.*uMurk)+uMurk*.00075;float f=1.-exp(-d*k);vec3 h=sky(normalize(vec3(v.x,max(v.y,.0)*.5+.02,v.z)));return mix(c,h*vec3(.86,.94,1.02),f*mix(.93,.985,uMurk));}
float ridge(vec3 w){vec2 u=(w.xz+61440.)/122880.;float h=texture(uShade,u).r,c=sin(w.x*.0019+uTime*.019)*sin(w.z*.0023-uTime*.011)+.55*sin(w.x*.0047-w.z*.0031+uTime*.027)+.30*sin(w.x*.0021+w.z*.0083+uTime*.016);return smoothstep(-55.,75.,w.y-h)*mix(1.,.50,smoothstep(.55,1.15,c)*(1.-uMurk));}   // is the sun above the mountains from here?
float nearby(vec3 p){if(uNearOn<.5)return 1.;vec4 q=uNearM*vec4(p,1.);vec3 s=q.xyz*.5+.5;if(s.x<0.||s.y<0.||s.x>1.||s.y>1.||s.z>1.)return 1.;float t=1./float(textureSize(uNear,0).x),a=0.;for(int i=0;i<4;i++)a+=texture(uNear,vec3(s.xy+vec2(float(i&1)-.5,float(i>>1)-.5)*t*1.6,s.z-.0011));a*=.25;float e=max(abs(q.x),abs(q.y));return mix(a,1.,smoothstep(.82,1.,e));}
vec3 tone(vec3 c){c*=uEx;c=(c*(2.51*c+.03))/(c*(2.43*c+.59)+.14);c=pow(clamp(c,0.,1.),vec3(1./2.2));float l=dot(c,vec3(.3,.59,.11));c=mix(vec3(l),c,1.07);return clamp(mix(c,c*c*(3.-2.*c),.22),0.,1.);}
vec3 lit(vec3 a,vec3 n,float sh,float ao){float d=max(dot(n,uSun),0.);vec3 am=uAmb*(.62+.38*n.y)+uLow*.10*(1.-n.y);return a*(uSunC*d*sh+am*ao);}
`;
export const LAND_V = `
layout(location=0) in vec3 aG;layout(location=1) in float aH;layout(location=2) in vec3 aN;layout(location=3) in float aK;
uniform mat4 uPV;uniform vec4 uT;uniform vec3 uOff;uniform vec4 uUV;uniform float uDrop;out vec3 vP;out vec3 vN;out vec2 vUV,vL;out float vK;
void main(){vec3 p=vec3(aG.x*uT.x,aH-aG.z*uDrop,aG.y*uT.x);vL=p.xz;vP=p+uOff;vN=aN;vUV=uUV.xy+p.xz*uUV.zw;vK=aK;gl_Position=uPV*vec4(vP,1.);}`;
export const LAND_F = COMMON + `
in vec3 vP;in vec3 vN;in vec2 vUV,vL;in float vK;uniform sampler2DArray uSat;uniform float uLayer,uIsChunk;uniform sampler2D uNoise,uMask,uGrit;uniform vec4 uMaskT;out vec4 o;
void main(){
 if(uIsChunk<.5){vec2 m=(vP.xz-uMaskT.xy)*uMaskT.z;if(m.x>0.&&m.y>0.&&m.x<1.&&m.y<1.&&texture(uMask,m).r>.5)discard;}
 float d=length(vP);vec3 n=normalize(vN),s=texture(uSat,vec3(vUV,uLayer)).rgb;s*=s;
 float y=vP.y+uEye.y,lum=dot(s,vec3(.3,.5,.2)),snow=smoothstep(.30,.52,min(s.r,min(s.g,s.b)));
 vec4 a=texture(uNoise,vL/120.),b=texture(uNoise,vL/17.1),c=texture(uNoise,vL/3.2);
 if(snow>.02&&d<900.)snow=mix(snow,smoothstep(.30,.62,snow+(b.a-.5)*.55+(c.a-.5)*.35),exp(-d/350.));
 float n1=exp(-d/2600.),n2=exp(-d/420.),n3=exp(-d/60.),steep=smoothstep(.80,.55,n.y+(a.r-.5)*.25);
 // colours a touch richer than the raw photo, which is dull where the sun was low
 vec3 g=mix(vec3(lum),s,1.32);g=max(g,0.)*1.34+.004;
 float mossy=smoothstep(.0,.05,g.g-g.r*.92);
 // sides of cliffs: layered rock where the ground is too steep to hold soil
 float band=texture(uNoise,vec2((vL.x+vL.y)/90.,y/38.)).g;vec3 rock=mix(vec3(.13,.115,.10),vec3(.30,.275,.245),band)*(.55+min(lum,.2)*2.4+.25);if(n2>.03){vec2 rq=vec2(vL.x*.8+vL.y*.8,y);vec4 r1=texture(uNoise,rq/11.),r2=texture(uGrit,rq/vec2(7.,4.2));rock*=mix(1.,(.45+.75*r1.g+.35*(r2.r-.5)+.25*r2.g)*(.72+.28*r2.b),n2);}
 float rk=steep*(1.-snow)*mix(.35,.85,n2);g=mix(g,rock*mix(vec3(1.),g/max(lum*1.34,.01),.25),rk*(.45+.55*n1));
 vec4 f=texture(uNoise,vL/640.);float n0=exp(-d/16000.),w0=mix(1.,.80+.42*f.g,n0*.55*(1.-snow*.6));float w=w0*mix(1.,.62+.76*a.r,n1*.8)*mix(1.,.55+.9*b.r,n2*.85);
 if(uIsChunk>.5||n3>.02){float gr=(1.-steep)*mossy;vec3 dirt=vec3(.17,.135,.095)*(.7+1.2*lum+.35),turf=mix(g*1.25+vec3(.012,.018,.003),vec3(.13,.125,.045),smoothstep(3300.,4000.,y)*.75);float blot=smoothstep(.36,.62,b.a*.65+c.a*.35);vec3 near=mix(dirt,turf,clamp(gr*.55+blot*.6,0.,1.)*(1.-smoothstep(4250.,4700.,y)*.8));near=mix(near,rock,steep*.8);near=mix(near,vec3(.23,.22,.205)*(.8+lum),smoothstep(4300.,4650.,y)*(1.-snow)*.7);g=mix(g,near,n2*.72*(1.-snow));vec4 e4=texture(uGrit,vL/2.3),e5=texture(uGrit,vL.yx/.83);float peb=smoothstep(.62,.80,b.g*.5+c.a*.5+e4.g*.25-.12);w*=mix(1.,.55+.55*c.r+.35*e5.a,n3);w*=mix(1.,.62+.76*mix(e5.r,e5.a,.5),n3);g=mix(g,vec3(.30,.285,.26)*(.45+.75*e4.g)*(.35+1.2*e4.r)*(.45+.55*e4.b),peb*n3*.8*(1.-gr*.6)*mix(.35,1.,smoothstep(3700.,4700.,y)));}
 g*=mix(w,mix(1.,w,.25),snow);if(snow>0.){vec3 sc=vec3(.55,.60,.70)*(.80+.24*lum);sc*=mix(1.,.72+.50*b.r,n2)*mix(1.,.80+.36*c.r,n3)*mix(1.,.86+.24*a.r,n1);g=mix(g,sc,snow*.88);}
 vec2 e=(vec2(texture(uNoise,vL/17.1+vec2(.012,0)).r,texture(uNoise,vL/17.1+vec2(0,.012)).r)-b.r)*n2*1.5+(vec2(texture(uNoise,vL/3.2+vec2(.012,0)).r,texture(uNoise,vL/3.2+vec2(0,.012)).r)-c.r)*n3*1.1+(vec2(texture(uNoise,vL/120.+vec2(.012,0)).r,texture(uNoise,vL/120.+vec2(0,.012)).r)-a.r)*n1*(1.+2.4*steep);
 e+=(vec2(texture(uNoise,vL/640.+vec2(.01,0)).g,texture(uNoise,vL/640.+vec2(0,.01)).g)-f.g)*n0*1.5;n=normalize(n+vec3(-e.x,0.,-e.y)*(1.-snow*.45));
 float sh=ridge(vP+uEye);if(sh>0.&&d<140.)sh*=nearby(vP);
 vec3 q=lit(g,n,sh,mix(1.,.55+.6*b.r,n2*.6*(1.-snow*.7)))*under(vP);if(snow>0.&&d<45.){float gl=texture(uGrit,vL/.37).a;q+=uSunC*sh*snow*pow(gl,40.)*(1.-d/45.)*1.6;}if(snow>0.)q+=uSunC*sh*snow*.05*pow(max(dot(reflect(vP/d,n),uSun),0.),12.);
 o=vec4(tone(haze(q,vP,y)),1.);}`;
export const SKY_V = `out vec2 v;void main(){v=vec2(gl_VertexID==1?3.:-1.,gl_VertexID==2?3.:-1.);gl_Position=vec4(v,1.,1.);}`;
export const SKY_F = COMMON + `
in vec2 v;uniform mat4 uInv;uniform vec2 uFov;uniform float uMoon,uCloud;uniform sampler2D uNoise;out vec4 o;
float h3(vec3 p){p=fract(p*.3183+.1);p*=17.;return fract(p.x*p.y*p.z*(p.x+p.y+p.z));}
void main(){vec3 d=normalize((uInv*vec4(v*uFov,-1.,0.)).xyz);vec3 c=sky(d);float s=dot(d,uSun);
 if(uMoon<.5){c+=uSunC*(smoothstep(.99994,.99997,s)*18.+pow(max(s,0.),900.)*.55);}else c+=vec3(.75,.8,.9)*smoothstep(.99993,.99996,s)*1.1*uMoon+uMoon*vec3(.02,.025,.035)*pow(max(s,0.),60.);
 if(uStar>.01&&d.y>0.){vec3 q=d*210.,f=floor(q);float r=h3(f);if(r>.985){float z=length(fract(q)-.5);c+=uStar*vec3(.9,.95,1.)*smoothstep(.32,.0,z)*(r-.985)*60.*(.75+.25*sin(uTime*2.+r*900.));}float mw=exp(-pow(dot(d,normalize(vec3(.75,.35,-.55)))*3.4,2.));c+=uStar*mw*vec3(.020,.022,.030)*(.4+texture(uNoise,d.xz*.9).r*texture(uNoise,d.xz*2.3).a*3.);}
 if(d.y>.02){vec2 p=d.xz/(d.y+.13);float q=texture(uNoise,p*.055+uTime*.0011).r*.6+texture(uNoise,p*vec2(.13,.21)+uTime*.0017).a*.3+texture(uNoise,p*vec2(.45,.7)).r*.14;float k=smoothstep(.60-uCloud*.16,.86-uCloud*.1,q)*smoothstep(.02,.22,d.y)*.72;vec3 w=uSunC*.21+uAmb*.6+uGlow*pow(max(s,0.),5.)*.8;c=mix(c,w,k);}
 if(uMurk>.01)c=mix(c,(uTop+uLow)*.5*(.92+.16*texture(uNoise,d.xz/(max(d.y,0.)+.3)*.12+uTime*.001).r),uMurk*smoothstep(-.02,.25,d.y));
 o=vec4(tone(c),1.);}`;
// trees, bushes and grass: leaf cards. aI = place and size, aJ = turn, colour
export const LEAF_V = `
layout(location=0) in vec3 aP;layout(location=1) in vec3 aN;layout(location=2) in vec4 aU;layout(location=3) in vec4 aI;layout(location=4) in vec4 aJ;
uniform mat4 uPV;uniform vec3 uOff,uEye;uniform float uTime,uFar;uniform vec2 uSway;out vec3 vP,vN,vC;out vec4 vU;out float vF;out vec2 vS;
void main(){vS=vec2(floor(aJ.y)/8.,floor(aJ.z));float c=cos(aJ.x),s=sin(aJ.x);vec3 p=aP*aI.w;p.xz=mat2(c,s,-s,c)*p.xz;vec3 b=aI.xyz+uOff;vec2 wp=aI.xz+uOff.xz+uEye.xz;float gu=.35+1.25*smoothstep(-.35,1.,sin(dot(wp,vec2(.075,.042))-uTime*.85)+.35*sin(uTime*.31));float w=(sin(uTime*1.3+wp.x*.13+wp.y*.17+aP.y*.35)*uSway.x+sin(uTime*3.7+wp.x+aP.x*2.)*uSway.y)*gu+.9*uSway.x*(gu-.35);p.x+=w*aP.y*aU.w;p.z+=w*.6*aP.y*aU.w;vP=p+b;vN=vec3(c*aN.x-s*aN.z,aN.y,s*aN.x+c*aN.z);vU=aU;vC=vec3(fract(aJ.y),fract(aJ.z),aJ.w);vF=length(b.xz);gl_Position=uPV*vec4(vP,1.);}`;
export const LEAF_F = COMMON + `
in vec3 vP,vN,vC;in vec4 vU;in float vF;in vec2 vS;uniform sampler2D uLeaf,uNoise;uniform float uFar;out vec4 o;
void main(){vec4 t=texture(uLeaf,vU.xy);if(t.a<.5)discard;float e=fract(52.9829189*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715))));if(vF>uFar*.84&&e<(vF-uFar*.84)/(uFar*.16))discard;float cl=length(vP);if(cl<1.6&&e>cl-.6)discard;
 float bark=t.b;if(vS.y>.5&&bark<.5&&t.r<.56)discard;vec3 a=mix(vC*(.28+1.15*t.r)*(.35+.80*vU.z),vec3(.085,.068,.052)*(.35+1.1*t.r),bark);vec3 n=normalize(vN);if(vS.x>0.&&bark<.5){float k=smoothstep(.56,.80,t.r*.55+n.y*.38+vS.x*.30+(texture(uNoise,vU.xy*3.+vP.xz*0.).r-.5)*.3)*smoothstep(.1,.5,vS.x);a=mix(a,vec3(.74,.79,.88),k);}float sh=ridge(vP+uEye);if(sh>0.)sh*=mix(1.,nearby(vP+n*.12),.85);vec3 v=normalize(vP);
 float wrap=clamp(dot(n,uSun)*.62+.38,0.,1.);vec3 q=a*(uSunC*wrap*sh+uAmb*(.55+.45*n.y)*(.4+.7*vU.z));q+=a*vec3(1.1,1.15,.4)*uSunC*sh*pow(max(dot(v,uSun),0.),5.)*.55*(1.-bark);
 o=vec4(tone(haze(q,vP,vP.y+uEye.y)),1.);}`;
export const CAST_V = `
layout(location=0) in vec3 aP;layout(location=2) in vec4 aU;layout(location=3) in vec4 aI;layout(location=4) in vec4 aJ;uniform mat4 uPV;uniform vec3 uOff,uEye;uniform float uTime;uniform vec2 uSway;out vec2 vU;
void main(){float c=cos(aJ.x),s=sin(aJ.x);vec3 p=aP*aI.w;p.xz=mat2(c,s,-s,c)*p.xz;vec2 wp=aI.xz+uOff.xz+uEye.xz;float gu=.35+1.25*smoothstep(-.35,1.,sin(dot(wp,vec2(.075,.042))-uTime*.85)+.35*sin(uTime*.31));float w=(sin(uTime*1.3+wp.x*.13+wp.y*.17+aP.y*.35)*uSway.x+sin(uTime*3.7+wp.x+aP.x*2.)*uSway.y)*gu+.9*uSway.x*(gu-.35);p.x+=w*aP.y*aU.w;p.z+=w*.6*aP.y*aU.w;vU=aU.xy;gl_Position=uPV*vec4(p+aI.xyz+uOff,1.);}`;
export const CAST_F = `in vec2 vU;uniform sampler2D uLeaf;void main(){if(texture(uLeaf,vU).a<.5)discard;}`;
// far trees: one flat picture each, always facing you
export const FAR_V = `
layout(location=0) in vec2 aP;layout(location=3) in vec4 aI;layout(location=4) in vec4 aJ;layout(location=5) in float aS;uniform mat4 uPV;uniform vec3 uOff,uRight;uniform vec2 uRange;out vec3 vP,vN,vC;out vec2 vU,vS;out float vF;
void main(){vS=vec2(floor(aJ.y)/8.,floor(aJ.z));vec3 b=aI.xyz+uOff;float d=length(b.xz),k=aI.w*step(uRange.x*.80,d);vec3 r=normalize(vec3(-b.z,0.,b.x));vP=b+r*aP.x*k*5.4+vec3(0,aP.y*k*10.8-.25*k,0);vec3 to=-b/max(length(b),.1);vN=normalize(r*aP.x*1.5+vec3(0,aP.y*.9-.15,0)+to*.75);vU=vec2((aS+aP.x+.5)/6.,aP.y);vC=vec3(fract(aJ.y),fract(aJ.z),aJ.w);vF=d;gl_Position=uPV*vec4(vP,1.);}`;
export const FAR_F = COMMON + `
in vec3 vP,vN,vC;in vec2 vU,vS;in float vF;uniform sampler2D uLeaf;uniform vec2 uRange;out vec4 o;
void main(){vec4 t=texture(uLeaf,vU);if(t.a<.42)discard;float e=fract(52.9829189*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715))));if(vF<uRange.x&&e>(vF-uRange.x*.84)/(uRange.x*.16))discard;if(vF>uRange.y*.8&&e<(vF-uRange.y*.8)/(uRange.y*.2))discard;
 if(vS.y>.5&&t.r<.40&&t.b<.5&&e>.35)discard;vec3 a=mix(vC*(.22+1.15*t.r),vec3(.10,.075,.055),t.b);a=mix(a,vec3(.72,.77,.86),smoothstep(.22,.50,t.r)*smoothstep(.1,.6,vS.x)*.62);float sh=ridge(vP+uEye);vec3 n=normalize(vN);float w=clamp(dot(n,uSun)*.62+.38,0.,1.);vec3 q=a*(uSunC*w*sh+uAmb*(.45+.45*n.y));o=vec4(tone(haze(q,vP,vP.y+uEye.y)),1.);}`;
// houses: one box and one roof, with doors and windows painted by the shader from the real length and width
export const HOUSE_V = `
layout(location=0) in vec3 aP;layout(location=1) in vec3 aN;layout(location=2) in float aR;layout(location=3) in vec4 aI;layout(location=4) in vec4 aJ;layout(location=5) in vec4 aK;uniform mat4 uPV;uniform vec3 uOff;out vec3 vP,vN,vL,vD;flat out vec4 vK;out float vR;
void main(){vec3 d=vec3(aJ.x,aJ.z,aJ.y);float o=aR>.5?1.+.9/max(d.x,2.):1.;vec3 p=aP*vec3(d.x*(aR>.5?1.+1./d.x:1.),1.,d.z*(aR>.5?1.+1./d.z:1.));p.y=aR>.5?d.y+aP.y*aJ.w-(1.-aP.y)*.12:aP.y*(d.y+2.)-2.;vL=p;vD=d;vec3 n=aN;if(aR>.5&&abs(aN.y)>.1)n=normalize(vec3(aN.x*aJ.w/d.x*2.,1.,0.));float c=cos(aI.w),s=sin(aI.w);vP=vec3(c*p.x-s*p.z,p.y,s*p.x+c*p.z)+aI.xyz+uOff;vN=vec3(c*n.x-s*n.z,n.y,s*n.x+c*n.z);vK=aK;vR=aR;gl_Position=uPV*vec4(vP,1.);}`;
export const HOUSE_F = COMMON + `
in vec3 vP,vN,vL,vD;flat in vec4 vK;in float vR;uniform sampler2D uNoise,uGrit;out vec4 o;
float box(vec2 p,vec2 h){vec2 q=abs(p)-h;return max(q.x,q.y);}
void main(){vec3 n=normalize(vN),a;float hi=vK.x,seed=vK.y,glow=0.,d=length(vP);bool side=abs(vL.x)>vD.x*.5-.02&&vR<.5;float along=side?vL.z:vL.x,len=side?vD.z:vD.x,y=vL.y;
 vec4 t=texture(uNoise,vec2(along,y)/3.1+seed),u=texture(uNoise,vec2(along*.55,y*2.1)/2.3+seed);
 if(vR>.5&&n.y>.05){float k=vK.z;vec3 slate=vec3(.17,.18,.19),tin=vec3(.10,.24,.42),rust=vec3(.30,.13,.08),wood=vec3(.24,.19,.145),flat_=vec3(.34,.30,.24);a=k<.5?slate:k<1.5?tin:k<2.5?rust:k<3.5?wood:flat_;float r=k<.5||k>2.5?.62+.7*texture(uNoise,vL.xz/2.2+seed).r:.8+.25*step(.5,fract(vL.z*2.2))+.2*t.r;a*=r;a=mix(a,vec3(.78,.83,.91)*(.85+.2*t.r),smoothstep(.12,.45,vK.w+(u.a-.5)*.35));}
 else{vec4 st=texture(uGrit,vec2(along/3.4,y/1.55)+seed),s2=texture(uGrit,vec2(y,along)/1.1+seed);float nr=exp(-d/90.);vec3 stone=mix(vec3(.235,.215,.19),vec3(.13,.118,.105)+vec3(.25,.232,.205)*st.g,nr)*mix(1.,(.50+.62*st.r+.30*(s2.a-.5))*(.28+.72*smoothstep(0.,.45,st.b)),nr)*(.78+.42*t.r),lime=vec3(.60,.565,.49)*(.74+.30*t.r+.14*s2.a*nr)*(1.-.35*smoothstep(1.1,.0,y+t.a*.8)),ochre=vec3(.44,.20,.085)*(.8+.35*t.r);a=hi>.5?mix(stone,lime,step(.72,seed)*.85):seed<.38?stone:(y<1.05+.06*t.r?ochre:lime);
  if(vR<.5){float fl=2.45,f=floor(y/fl),yy=y-f*fl,nn=max(1.,floor(len/2.7)),cell=len/nn,x=mod(along+len*.5,cell)-cell*.5,id=floor((along+len*.5)/cell);bool door=!side&&f<.5&&id==floor(nn*.5);float wn=y<0.?1.:door?box(vec2(x,yy-.95),vec2(.45,.95)):box(vec2(x,yy-1.35),vec2(.36,.46));
   if(wn<.13&&d<400.&&y>0.){vec3 fr=hi>.5?vec3(.07,.055,.05):vec3(.10,.20,.30);a=mix(a,wn<0.?(door?vec3(.16,.085,.05):vec3(.035,.045,.055)):fr,smoothstep(.13,.10,wn));if(!door&&wn<0.){float lit_=step(.35,fract(sin(dot(vec2(id+f*7.,seed*91.),vec2(12.9,78.2)))*43758.5));glow=lit_*smoothstep(.02,-.02,uSunC.g-.5);a=mix(a,fr,step(abs(x),.03));}}
   if(hi>.5&&abs(yy-fl+.12)<.10&&y>1.)a=vec3(.20,.10,.06);}}
 float sh=ridge(vP+uEye);if(sh>0.&&d<140.)sh*=nearby(vP+n*.08);vec3 q=lit(a,n,sh,vR>.5&&n.y<.05?.7:.62+.38*smoothstep(-.4,2.,y))+glow*vec3(1.15,.62,.22)*.8;o=vec4(tone(haze(q,vP,vP.y+uEye.y)),1.);}`;
export const HOUSECAST_V = HOUSE_V.replace(/out vec3 vP,vN,vL,vD;flat out vec4 vK;out float vR;/, 'vec3 vP,vN,vL,vD;vec4 vK;float vR;');
export const NONE_F = `void main(){}`;
// anything built by hand from coloured triangles: bridges, stones, flags, animals
export const PLAIN_V = `
layout(location=0) in vec3 aP;layout(location=1) in vec3 aN;layout(location=2) in vec4 aC;uniform mat4 uPV;uniform vec3 uOff;uniform float uTime;out vec3 vP,vN,vC;out float vS;
void main(){vec3 p=aP;float fl=step(.5,aC.a);if(aC.a>.9){float gu=.5+.8*smoothstep(-.3,1.,sin(dot(aP.xz+uOff.xz,vec2(.075,.042))-uTime*.85)),w=sin(uTime*7.1+aP.x*2.3+aP.z*1.9);p+=vec3(.10+.07*w,.05+.05*abs(w),.12+.09*w)*gu;}vP=p+uOff;vN=aN;vC=aC.rgb*aC.rgb;vS=fl;gl_Position=uPV*vec4(vP,1.);}`;
export const PLAIN_F = COMMON + `
in vec3 vP,vN,vC;in float vS;out vec4 o;
void main(){vec3 n=normalize(gl_FrontFacing?vN:-vN);float sh=ridge(vP+uEye);if(sh>0.)sh*=nearby(vP+n*.05);vec3 q=vS>.5?vC*(uSunC*(.35+.4*abs(dot(n,uSun)))*sh+uAmb*.9):lit(vC,n,sh,1.);o=vec4(tone(haze(q,vP,vP.y+uEye.y)),1.);}`;
export const PLAINCAST_V = `layout(location=0) in vec3 aP;uniform mat4 uPV;uniform vec3 uOff;void main(){gl_Position=uPV*vec4(aP+uOff,1.);}`;
export const ROCK_V = `
layout(location=0) in vec3 aP;layout(location=1) in vec3 aN;layout(location=3) in vec4 aI;layout(location=4) in vec4 aJ;uniform mat4 uPV;uniform vec3 uOff;out vec3 vP,vN,vC,vL;
void main(){float c=cos(aJ.x),s=sin(aJ.x);vec3 q=vec3(1.,aJ.y,aJ.z),p=aP*q*aI.w;vN=normalize(aN/q);vL=p+aI.xyz*.1;p.xz=mat2(c,s,-s,c)*p.xz;vN.xz=mat2(c,s,-s,c)*vN.xz;vP=p+aI.xyz+uOff;float sn=floor(aJ.w/2.);vC=vec3(aJ.w-sn*2.,sn/8.,0.);gl_Position=uPV*vec4(vP,1.);}`;
export const ROCK_F = COMMON + `
in vec3 vP,vN,vC,vL;uniform sampler2D uNoise,uGrit;out vec4 o;
void main(){vec3 n=normalize(vN);vec4 t=texture(uNoise,vec2(vL.x+vL.z*.6,vL.y+vL.z*.3)/1.9),u=texture(uNoise,vL.xz/.7);vec4 w=texture(uGrit,vec2(vL.x+vL.z*.5,vL.y)/3.);vec3 a=vec3(.30,.285,.265)*vC.x*(.40+.75*t.r)*(.55+.9*mix(w.a,u.b,.5))*(.7+.45*t.g);a=mix(a,vec3(.25,.27,.17)*.6,smoothstep(.55,.75,t.a)*smoothstep(.2,.8,n.y)*.5);n=normalize(n+(vec3(t.g,t.r,u.g)-.5)*.5);a=mix(a,vec3(.78,.83,.92),smoothstep(.30,.62,n.y+(t.a-.5)*.4)*smoothstep(.12,.5,vC.y));float sh=ridge(vP+uEye);if(sh>0.)sh*=nearby(vP+n*.1);o=vec4(tone(haze(lit(a,n,sh,.6+.4*n.y),vP,vP.y+uEye.y)),1.);}`;
// the path. aU = metres along, across (-1..1), half width, kind (0 path, 1 road)
export const PATH_V = `
layout(location=0) in vec3 aP;layout(location=1) in vec3 aN;layout(location=2) in vec4 aU;layout(location=5) in float aS;layout(location=6) in vec4 aC;layout(location=7) in vec4 aM;uniform mat4 uPV;uniform vec3 uOff;out vec3 vP,vN;out vec4 vU,vC,vM;out float vS;
void main(){vP=aP+uOff;vN=aN;vU=aU;vS=aS;vC=aC;vM=aM;gl_Position=uPV*vec4(vP,1.);gl_Position.z-=.00002*gl_Position.w+.004;}`;
export const PATH_F = COMMON + `
in vec3 vP,vN;in vec4 vU,vC,vM;in float vS;uniform sampler2D uNoise,uGrit;uniform float uBold,uIce;uniform vec3 uTintP;out vec4 o;
// boot prints: one after the other, left and right, more than one line of them
float print1(vec2 q,float o){float s=q.y/.66+o,i=floor(s),lr=mod(i,2.)*2.-1.;vec2 r=fract(sin(vec2(i*12.9+o*7.,i*78.2+o*3.))*43758.5)-.5;vec2 c=vec2(q.x-lr*.13-r.x*.16-(o-.5)*.28,(fract(s)-.5)*.66-r.y*.12);c.x*=1.+.5*c.y;float d=length(c/vec2(.058,.155));return smoothstep(1.12,.82,d);}
// vC: the colour of this ground, and 1 on stone steps. vM: loose stones, laid stones, leaves (+) or grass (-), how rocky
void main(){vec2 q=vec2(vU.y*vU.z,vU.x);float d=length(vP),y=vP.y+uEye.y,up=step(.5,vC.a);vec4 a=texture(uNoise,q/5.3),b=texture(uNoise,q/1.37),c=texture(uNoise,q/.47);float side=abs(vU.y),near=exp(-d/38.),leaf=max(vM.z,0.),turf=max(-vM.z,0.);
 float edge=side+((a.r-.5)*.62*exp(-d/70.)+(b.r-.5)*.34*exp(-d/25.))*(1.-.75*up),al=uBold>.5?1.:1.-smoothstep(.62-.10*leaf,.90+.06*up,edge+.16*smoothstep(.3,.8,vS)*(.4+a.a)+.12*turf*(c.r-.3));if(al<.02)discard;
 vec3 g0=vC.rgb*(.80+.34*a.r+.18*b.r);vec4 g1=texture(uGrit,q/1.5),g2=texture(uGrit,q.yx/.71);g0=mix(g0,g0*vec3(.96,.98,1.04),smoothstep(3900.,4700.,y)*.8);
 // trodden ground: finer and paler where the feet go, clods and grit at the sides
 float tread=smoothstep(.55,.10,abs(side-.10)+(b.a-.5)*.3)*(1.-vU.w);g0*=1.+.16*tread*(1.-vM.y);vec4 g3=texture(uGrit,q*1.9);float fine=exp(-d/9.);g0*=mix(1.,.62+.42*c.r+.26*g2.a,near);g0*=1.+fine*((g3.g-.5)*.34+(texture(uNoise,q*4.3).r-.5)*.5);
 // bare rock: broad tilted faces with cracks
 if(vM.w>.05){vec4 r1=texture(uNoise,q/vec2(3.1,2.3)+.37),r2=texture(uNoise,q.yx/.9+.11);vec3 rk=vec3(.30,.288,.268)*(.45+.55*r1.r+.25*r2.b)*(1.-.55*smoothstep(.74,.95,r1.g)*near);g0=mix(g0,rk,smoothstep(1.02-vM.w,1.25-vM.w*.9,r1.a*.6+.45*r1.r+.1));}
 // loose stones, as many as this ground has
 float th=mix(1.02,.26,vM.x),pb=smoothstep(th,th+.14,a.g*.38+b.a*.34+g1.g*.34+.10*smoothstep(.35,.95,side));g0=mix(g0,mix(vec3(.27,.25,.22),vec3(.34,.325,.30),g1.r)*(.50+.62*g1.g)*(.45+.9*g1.r)*(.45+.55*g1.b),pb*near*.85*smoothstep(.12,.45,g1.b+.25*(1.-g1.g)));
 {float bt=smoothstep(.80-.34*vM.x,.90-.30*vM.x,texture(uNoise,q/3.7+.53).a*.55+texture(uNoise,q.yx/2.1+.17).b*.45+.06*side);vec4 g4=texture(uGrit,q/4.6+.31);g0=mix(g0,vec3(.325,.31,.285)*(.35+.8*g4.g)*(.55+.7*g4.r)*(.8+.4*c.r),bt*smoothstep(.15,.5,g4.b)*near*step(.25,vM.x)*.9);}
 // leaves and roots in the forest, grass creeping in from the sides and down the middle
 if(leaf>.02){float l=smoothstep(.60,.72,c.a*.45+c.r*.35+b.r*.35-.10+.14*side);g0=mix(g0,mix(vec3(.20,.105,.045),vec3(.27,.185,.07),g2.g)*(.55+.7*g2.r),l*leaf*near*.8);float rt=smoothstep(.80,.93,texture(uNoise,vec2(q.x*.35,q.y)/2.6+.2).g)*smoothstep(.2,.5,a.b);g0=mix(g0,vec3(.13,.092,.062)*(.6+.8*c.r),rt*leaf*near*.8);}
 if(turf>.02){float t=smoothstep(.52,.78,side*.75+(b.r-.5)*.8+.35*(c.r-.5)+.16)+.45*turf*smoothstep(.22,.05,abs(side-.02)+(b.a-.5)*.25);g0=mix(g0,(y>3600.?vec3(.20,.165,.075):vec3(.115,.135,.045))*(.55+.7*c.r+.3*g2.a),clamp(t,0.,1.)*turf*.85*near);}
 // laid stones: uneven flags with earth between them, whole on steps
 float lay=max(up,smoothstep(1.05-vM.y,1.25-vM.y,a.a*.7+.35*b.r+.1))*exp(-d/75.);if(lay>.01){float row=up>.5?floor(y/.17+.01):floor(q.y*1.35+(a.r-.5)*.5),off=fract(sin(row*91.7)*437.5);vec2 f;float id;if(up>.5){float n=2.+floor(off*2.2),u=(vU.y*.5+.5)*n+off*.6;id=floor(u)+row*7.;f=vec2(abs(fract(u)-.5),0.);}else{float u=q.x*(1.5+.9*off)+off+(b.r-.5)*.12;id=floor(u)+row*7.;f=vec2(abs(fract(u)-.5),abs(fract(q.y*1.35+(a.r-.5)*.5)-.5));}float r=fract(sin(id*12.98)*43758.5),k=smoothstep(.495,.465,max(f.x,f.y)+(c.r-.5)*.035);vec3 sl=mix(vec3(.215,.208,.195),vec3(.30,.275,.24),r)*(.62+.34*c.r+.30*g2.a+.22*b.r)*(1.+.35*(g3.g-.5)*fine);g0=mix(g0,mix(g0*(up>.5?.62:.5),sl,k),lay*(up>.5?1.:1.-.8*smoothstep(.60,.80,b.a*.55+c.g*.45+.10*side-.03)));}
 if(vU.w>.5){float ru=smoothstep(.18,.0,abs(side-.46));g0*=1.-.24*ru;g0=mix(g0,vec3(.15,.155,.06)*(.6+.7*c.r),smoothstep(.16,.04,side+(b.r-.5)*.2)*.45*near*turf*4.);}
 vec3 n=normalize(vN+vec3(a.r-.5,0.,b.r-.5)*(.35+.9*vM.w)*exp(-d/40.));float ri=0.;if(up>.5&&d<90.){vec3 fn=normalize(cross(dFdx(vP),dFdy(vP)));if(dot(fn,vP)>0.)fn=-fn;ri=1.-smoothstep(.3,.7,abs(fn.y));n=normalize(fn+vec3(c.r-.5,0.,c.a-.5)*.16);g0*=1.-.24*ri;}
 if(up>.5)g0=mix(g0,vC.rgb*(.7+.5*b.r),(1.-ri)*smoothstep(.50,.78,a.a*.5+c.r*.25+.35*side+.05)*.75);float sh=ridge(vP+uEye);if(sh>0.&&d<140.)sh*=nearby(vP);vec3 z=lit(g0,n,sh,(.75+.4*b.r)*(1.-.10*ri));z*=under(vP);
 if(vS>.02||uIce>.01){float wn=smoothstep(.22,.58,vS+(a.a-.5)*.55+(b.a-.5)*.22+.10*side)*(1.-.8*ri);
  if(wn>0.){float f0=0.,f1=0.;if(d<26.){f0=max(print1(q,0.),max(print1(q*vec2(1,.97)+vec2(.1,.2),.37),print1(q*vec2(-1,1.03),.71)));f1=max(print1(q+vec2(.012,.026),0.),max(print1((q+vec2(.012,.026))*vec2(1,.97)+vec2(.1,.2),.37),print1((q+vec2(.012,.026))*vec2(-1,1.03),.71)));float fd=1.-d/26.;f0*=fd;f1*=fd;}
   vec3 sc=vec3(.54,.59,.68)*(.78+.26*b.r+.14*g2.a*near);sc=mix(sc,sc*vec3(.82,.80,.76),(1.-side)*.45);sc*=1.-.48*f0;sc+=(f1-f0)*.26;vec3 w=lit(sc,normalize(vN+vec3(a.r-.5,0.,b.r-.5)*.35),sh,.85-.25*f0)*under(vP);z=mix(z,w,wn);}
  float ic=uIce*max(smoothstep(.10,.40,vS),.85*smoothstep(2500.,3300.,vP.y+uEye.y))*smoothstep(.60,.68,a.a*.40+texture(uNoise,vec2(q.x*.4,q.y)/11.3).r*.50+b.r*.16+.03*vS)*smoothstep(1.02,.62,side+(b.r-.5)*.5);if(ic>.0){vec3 v=vP/d,ni=normalize(vN+vec3(c.r-.5,0.,c.a-.5)*.10+vec3(b.r-.5,0.,a.r-.5)*.08);float cr=smoothstep(.10,.0,g1.b)*.5;vec3 deep=mix(vec3(.17,.22,.25),vec3(.42,.52,.58),b.r*.7+.2*c.r)+cr*.22;float fr=.06+.70*pow(1.-max(dot(-v,ni),0.),3.);vec3 w=deep*(uSunC*max(uSun.y,.1)*sh*.9+uAmb*.95);w=mix(w,sky(reflect(v,ni)*vec3(1,1,1)),fr);w+=uSunC*sh*pow(max(dot(reflect(v,ni),uSun),0.),220.)*2.2;z=mix(z,w*under(vP),ic*.92);}}
 if(uBold>.5)z=uTintP;o=vec4(tone(haze(z,vP,y)),al);}`;
export const WATER_V = `
layout(location=0) in vec3 aP;layout(location=2) in vec4 aU;uniform mat4 uPV;uniform vec3 uOff;out vec3 vP;out vec4 vU;void main(){vP=aP+uOff;vU=aU;gl_Position=uPV*vec4(vP,1.);}`;
export const WATER_F = COMMON + `
in vec3 vP;in vec4 vU;uniform sampler2D uNoise;out vec4 o;
void main(){float d=length(vP),y=vP.y+uEye.y,k=exp(-d/500.),fall=vU.w;bool lake=vU.z<=0.;vec2 q=lake?(vP+uEye).xz*1.7:vec2(vU.y*vU.z,vU.x),fl=lake?vec2(uTime*.35,uTime*.2):vec2(0,-uTime*(1.2+fall*5.));vec4 a=texture(uNoise,(q+fl)/9.),b=texture(uNoise,(q*vec2(1.,.6)+fl*1.4)/3.1),c=texture(uNoise,(q-fl*.0)/14.);float calm=1.;if(lake){vec2 r2=vec2(q.x*.8-q.y*.6,q.x*.6+q.y*.8);a=mix(a,texture(uNoise,(r2-fl*.7)/31.),.5);b=mix(b,texture(uNoise,(r2*1.3+fl)/7.7),.5);calm=.03+.24*exp(-d/170.)*(.45+texture(uNoise,(vP+uEye).xz/730.).r);}vec3 n=normalize(vec3(((a.r-.5)*.7+(b.r-.5)*.6)*calm,1.6,((a.a-.5)*.7+(b.a-.5)*.6)*calm));vec3 v=vP/d;
 float fr=.03+.42*pow(1.-max(dot(-v,n),0.),4.);vec3 deep=mix(vec3(.05,.13,.135),vec3(.16,.30,.30),a.r*.6+.2);if(lake&&vU.w>0.)deep=vec3(vU.y,-vU.z,vU.w)*(.94+.12*a.r);float sh=ridge(vP+uEye);vec3 w=deep*(uSunC*max(uSun.y,0.)*sh*.8+uAmb*.9);w=mix(w,sky(reflect(v,n)*vec3(1,1,1)),fr);w+=uSunC*sh*pow(max(dot(reflect(v,n),uSun),0.),90.)*.8*k;
 float foam=smoothstep(.66-fall*.26,.88-fall*.16,a.r*.55+b.r*.45+.10*smoothstep(.5,1.,abs(vU.y))+fall*.12)*(.45+.55*k);if(!lake)w=mix(w,vec3(.80,.84,.86)*(uSunC*.55*max(uSun.y,.1)*sh+uAmb*.95),foam*.72);if(uWinter>.5&&vU.z>0.){float fz=smoothstep(2700.,3900.,y),e=smoothstep(1.05-fz*.85,1.25-fz*.85,abs(vU.y)+(c.r-.5)*.7+(a.a-.5)*.3);w=mix(w,(uSunC*max(uSun.y,.1)*sh*.75+uAmb*.9)*mix(vec3(.52,.62,.68),vec3(.78,.83,.90),b.r),e);}if(abs(vU.y)+(c.r-.5)*.5>.96&&vU.z>0.)discard;o=vec4(tone(haze(w,vP,y)),1.);}`;
// a person: skin, cloth and pack, moved by sixteen bones
export const BODY_V = `
layout(location=0) in vec3 aP;layout(location=1) in vec3 aN;layout(location=2) in vec3 aB;layout(location=3) in vec2 aM;uniform mat4 uPV;uniform vec3 uOff;uniform vec2 uDir;uniform mat4 uB[16];out vec3 vP,vN,vR;out vec2 vM;
void main(){int i=int(aB.x+.5),j=int(aB.y+.5);vec4 p=mix(uB[i]*vec4(aP,1.),uB[j]*vec4(aP,1.),aB.z);vec3 n=mix(mat3(uB[i])*aN,mat3(uB[j])*aN,aB.z);vec3 r=vec3(uDir.y,0.,uDir.x),f=vec3(uDir.x,0.,-uDir.y);vP=r*p.x+vec3(0.,p.y,0.)+f*p.z+uOff;vN=r*n.x+vec3(0.,n.y,0.)+f*n.z;vR=aP;vM=aM;gl_Position=uPV*vec4(vP,1.);}`;
export const BODY_F = COMMON + `
in vec3 vP,vN,vR;in vec2 vM;uniform vec3 uPal[10];uniform float uSnowy;uniform sampler2D uNoise,uGrit;out vec4 o;
void main(){int m=int(vM.x+.5);vec3 a=uPal[min(m,9)],n=normalize(vN);vec2 w=vec2(atan(vR.x,vR.z+.001)*.16+vR.x*.5,vR.y);vec4 t=texture(uNoise,w*vec2(1.7,1.1)),k=texture(uNoise,w*9.);float sp=0.,gl=20.,rim=.25,ao=vM.y;
 if(m==0){float y=vR.y/.058,q=fract(y+t.r*.12);n=normalize(n+vec3(0.,(q-.5)*.85,0.)+(t.rag-.5)*.30);ao*=.70+.30*smoothstep(0.,.16,min(q,1.-q));a*=.86+.28*t.r;sp=.10;if(abs(vR.x)<.007&&vR.z>0.&&vR.y<1.46)a*=.35;}
 else if(m==1){vec4 f=texture(uNoise,vec2(w.x*1.6,vR.y*1.9+t.r*.2));n=normalize(n+(f.rag-.5)*vec3(.75,.35,.75));a*=.72+.40*f.r+.12*k.b;ao*=.80+.2*f.g;}
 else if(m==2){a*=.62+.6*k.r;n=normalize(n+(k.rag-.5)*.5);sp=.06;}
 else if(m==3){a*=.90+.16*t.r;rim=.45;}
 else if(m==4){float s=smoothstep(.0,.012,abs(fract(vR.y*4.6+.2)-.5)*.2);n=normalize(n+(t.rag-.5)*.42+vec3(0.,(fract(vR.y*4.6+.2)-.5)*.35,0.));a*=(.74+.36*t.r)*(.72+.28*s);sp=.07;}
 else if(m==5){a*=.82+.24*texture(uGrit,w*2.4).r;n=normalize(n+(k.rag-.5)*.35);}
 else if(m==6){sp=.9;gl=60.;}else if(m==7){a*=.75+.5*k.b;sp=.16;gl=34.;}else if(m==9)a*=.6+.8*texture(uNoise,vec2(vR.x*22.,vR.y*2.)).r;
 else if(m==10){float i=mod(floor(vR.y*26.),7.);a=i<1.?vec3(.42,.045,.05):i<2.?vec3(.62,.36,.05):i<3.?vec3(.05,.14,.30):i<4.?vec3(.55,.50,.42):i<5.?vec3(.05,.20,.10):i<6.?vec3(.35,.05,.16):vec3(.04,.05,.12);a*=.75+.45*k.r;}
 if(uSnowy>0.)a=mix(a,vec3(.80,.85,.93),uSnowy*smoothstep(.55,.9,n.y+(k.r-.5)*.6)*step(1.2,vR.y)*.8);
 float sh=ridge(vP+uEye);if(sh>0.)sh*=nearby(vP+n*.035+uSun*.02);vec3 v=normalize(vP);float d=clamp(dot(n,uSun)*.86+.14,0.,1.);vec3 q=a*(uSunC*d*sh+(uAmb*(.60+.40*n.y)+uLow*.12*(1.-n.y))*ao);q+=a*rim*(uAmb*.6+uSunC*sh*.25)*pow(1.-max(dot(-v,n),0.),3.)*ao;q+=uSunC*sh*sp*pow(max(dot(reflect(v,n),uSun),0.),gl);o=vec4(tone(haze(q,vP,vP.y+uEye.y)),1.);}`;
export const BODYCAST_V = BODY_V.replace('out vec3 vP,vN,vR;out vec2 vM;', 'vec3 vP,vN,vR;vec2 vM;');
// the route drawn as a line of steady width, a little nearer than the ground so the ground does not swallow it
export const LINE_V = `
layout(location=0) in vec3 aP;layout(location=1) in vec3 aT;layout(location=2) in vec2 aS;uniform mat4 uPV;uniform vec3 uOff;uniform vec2 uPx;uniform float uWide;out float vE,vD;
void main(){vec3 p=aP+uOff;float l=length(p);p*=1.-min(.014,20./max(l,1.)+.006);vec4 c=uPV*vec4(p,1.),e=uPV*vec4(p+aT*max(4.,l*.004),1.);vec2 d=normalize((e.xy/max(e.w,.01)-c.xy/max(c.w,.01))*uPx.yx+vec2(1e-6,0.));vec2 n=vec2(-d.y,d.x);gl_Position=c;gl_Position.xy+=n*aS.x*uWide*uPx*c.w;vE=aS.x;vD=aS.y;}`;
export const LINE_F = `in float vE,vD;uniform float uDone,uSee;out vec4 o;
void main(){float a=abs(vE),w=fwidth(a);vec3 c=vD<uDone?vec3(.949,.647,.086):vec3(1.,.953,.863);c=mix(c,vec3(.29,.063,.106),smoothstep(.56-w,.56+w,a));o=vec4(c,uSee*(1.-smoothstep(1.-2.*w,1.,a)));}`;
// falling snow: a box of flakes that goes along with you
export const FLAKE_V = `uniform mat4 uPV;uniform vec3 uShift;uniform float uTime,uSize;out float vA;
float h(float n){return fract(sin(n)*43758.5453);}
void main(){float i=float(gl_VertexID);vec3 r=vec3(h(i*1.31+.7),h(i*2.17+3.1),h(i*3.73+5.9));float sp=.8+.5*h(i*5.1);vec3 p=r*34.+vec3(uTime*.75+sin(uTime*.9+i)*.35,-uTime*sp*1.15,uTime*.3+cos(uTime*.7+i*1.7)*.35)-uShift;p=mod(p,34.)-17.;float d=length(p);vA=smoothstep(17.,10.,d)*smoothstep(.5,1.4,d);gl_Position=uPV*vec4(p,1.);gl_PointSize=clamp(uSize*(.020+.022*h(i*7.7))/gl_Position.w,1.6,uSize*.018);}`;
export const FLAKE_F = COMMON + `in float vA;out vec4 o;void main(){vec2 q=gl_PointCoord-.5;float a=smoothstep(.5,.1,length(q))*vA;if(a<.02)discard;o=vec4(tone(uAmb*1.9+uSunC*.30),a*.85);}`;
// breath, dust and kicked-up snow
export const PUFF_V = `layout(location=0) in vec4 aP;layout(location=1) in vec4 aC;uniform mat4 uPV;uniform vec3 uOff;uniform float uSize;out vec4 vC;out vec3 vP;void main(){vP=aP.xyz+uOff;vC=aC;gl_Position=uPV*vec4(vP,1.);gl_PointSize=clamp(aP.w*uSize/gl_Position.w,1.,240.);}`;
export const PUFF_F = COMMON + `in vec4 vC;in vec3 vP;out vec4 o;void main(){vec2 q=gl_PointCoord-.5;float a=exp(-dot(q,q)*14.)-.03;if(a<.01)discard;float sh=ridge(vP+uEye);o=vec4(tone(vC.rgb*(uSunC*.55*sh+uAmb)),a*vC.a);}`;
export { COMMON };
