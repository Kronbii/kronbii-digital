// Somebody who signs, seen from the front, in one piece from the shoulders to the fingertips. Ten centimetres to one. The hand is hand.glsl's.
uniform vec3 J0[21],J1[21],Ar0,Ar1,Ax0,Ax1,E0,E1,W0,W1;uniform mat3 R0,R1;uniform vec4 Fr;uniform vec3 Lk;
/* the hand that is being drawn: the right one is drawn in a mirror */
vec3 J[21],Arm,Ax;
/* five flat inks, cut with a hard edge and only a little grain along it */
vec3 cut(float v,float warm,float spray){const vec3 o[5]=vec3[](OL[1],OL[2],OL[3],OL[5],OL[6]);const vec3 a[5]=vec3[](AM[1],AM[2],AM[4],AM[5],AM[6]);float x=clamp(v,0.,.999)*5.-.5;float i=floor(x),f=x-i;float w=.085;float s=smoothstep(.5-w,.5+w,f);int k=clamp(int(i+step(GR,s*1.02-.01)),0,4);return mix(o[k],a[k],step(.5,warm));}
float cone(vec3 p,vec3 a,vec3 b,float ra,float rb){vec3 pa=p-a,ba=b-a;float h=clamp(dot(pa,ba)/dot(ba,ba),0.,1.);return length(pa-ba*h)-mix(ra,rb,h);}
float ell(vec3 p,vec3 c,vec3 r){p-=c;float k0=length(p/r),k1=length(p/(r*r));return k0*(k0-1.)/k1;}
float smax(float a,float b,float k){return -smin(-a,-b,k);}
const float RA[20]=float[](.124,.108,.097,.076,/**/.126,.112,.100,.078,/**/.120,.106,.095,.074,/**/.103,.090,.082,.064,/**/.150,.112,.108,.084);
/* one finger: three bones, flesh between them, the creases on the inside, the nail on the outside */
float finger(vec3 p,int o,int r,vec3 pal){vec3 a=J[o],b=J[o+1],c=J[o+2],e=J[o+3];
  float g=cone(p,a,b,RA[r],RA[r+1]);
  
  float g2=cone(p,b,c,RA[r+1]*.99,RA[r+2]);g=smin(g,g2,.012);
  float g3=cone(p,c,e,RA[r+2]*.98,RA[r+3]);vec3 dc=normalize(e-c);vec3 pc=normalize(pal-dc*dot(pal,dc)+1e-4);g3=smin(g3,length(p-mix(c,e,.62)-pc*.010)-RA[r+3]*1.03,.03);g=smin(g,g3,.012);
  /* creases */
  for(int k=0;k<2;k++){vec3 q=k==0?b:c,u=normalize(k==0?normalize(b-a)+normalize(c-b):normalize(c-b)+normalize(e-c));vec3 d=p-q;float s=dot(d,u);vec3 pr=normalize(pal-u*dot(pal,u)+1e-4);float in_=smoothstep(-.02,.06,dot(d,pr));g+=(k==0?.0062:.005)*exp(-s*s/.00013)*in_*smoothstep(1.35,.35,acos(clamp(dot(normalize(b-a),normalize(c-b)),-1.,1.)));}
  /* nail */
  vec3 nn=-pc;vec3 nc=mix(c,e,.80)+nn*RA[r+3]*.86;vec3 d=p-nc;float al=dot(d,dc),up=dot(d,nn),si=length(d-dc*al-nn*up);float w=RA[r+3]*.66,ln=RA[r+3]*.95;float nb=max(length(vec2(si/w,al/ln))-1.,-.6)*w;
  if(nb<.03&&up>-.06){g+=.007*exp(-nb*nb/.00005);}
  return g;}
vec3 palm_n(int o){/* towards the palm, for a finger: out of the plane it bends in */return normalize(vec3(0,0,-1));}
float crease(vec2 p,vec2 a,vec2 b,vec2 c){/* a soft line through three points */float d=1e3;vec2 l=a;for(int i=1;i<=9;i++){float t=float(i)/9.;vec2 q=mix(mix(a,b,t),mix(b,c,t),t);vec2 pa=p-l,ba=q-l;d=min(d,length(pa-ba*clamp(dot(pa,ba)/dot(ba,ba),0.,1.)));l=q;}return d;}
float flesh(vec3 p){
  // the palm: four bones of the hand under one skin
  float d=1e3;for(int f=0;f<4;f++){int o=1+4*f;vec3 m=J[o];vec3 w=vec3(mix(-.13,.13,float(f)/3.),.06,.01);float g=cone(p,w,m+vec3(0,-.02,.012),.150,RA[f*4]*1.06);d=smin(d,g,.085);}
  d=smin(d,box(p-vec3(-.01,.50,.02),vec3(.34,.38,.115),.10),.09);
  // heel of the little finger, ball of the thumb
  d=smin(d,cone(p,vec3(.17,.14,-.055),vec3(.265,.52,-.045),.135,.105),.07);
  d=smin(d,ell(p,mix(vec3(-.20,.27,-.10),J[17],.16),vec3(.175,.27,.125)),.07);
  // the pads under the fingers
  for(int f=0;f<3;f++){vec3 m=mix(J[1+4*f],J[5+4*f],.5);d=smin(d,length(p-m-vec3(0,.03,-.070))-.060,.09);}
  d=smax(d,-(length(p-vec3(.0,.47,-.46))-.305),.10);
  // the lines of the palm
  if(p.z<.02){float c=crease(p.xy,vec2(-.335,.70),vec2(-.03,.66),vec2(-.03,.13));c=min(c,crease(p.xy,vec2(-.33,.66),vec2(-.02,.62),vec2(.27,.36)));c=min(c,crease(p.xy,vec2(.36,.62),vec2(.02,.60),vec2(-.07,.84)));d+=.013*exp(-c*c/.00018);}
  for(int f=0;f<4;f++){int o=1+4*f;float g=finger(p,o,f*4,J[0]*0.+vec3(0,0,-1));d=smin(d,g,.048);}
  // the thumb, and the web between it and the hand
  float t=cone(p,J[17],J[18],RA[16],RA[17]);t=smin(t,cone(p,J[18],J[19],RA[17],RA[18]),.02);vec3 dc=normalize(J[20]-J[19]);float t3=cone(p,J[19],J[20],RA[18]*.98,RA[19]);vec3 tp=normalize(Ax-dc*dot(Ax,dc)+1e-4);t3=smin(t3,length(p-mix(J[19],J[20],.55)-tp*.02)-RA[19]*1.12,.05);t=smin(t,t3,.02);
  {vec3 u=normalize(normalize(J[19]-J[18])+dc);vec3 q=p-J[19];float s=dot(q,u);float in_=smoothstep(-.02,.06,dot(q,tp));t+=.0055*exp(-s*s/.00013)*in_;
   vec3 nn=-tp,nc=mix(J[19],J[20],.78)+nn*RA[19]*.86;vec3 e=p-nc;float al=dot(e,dc),up=dot(e,nn),si=length(e-dc*al-nn*up);float w=RA[19]*.72,ln=RA[19]*.98;float nb=max(length(vec2(si/w,al/ln))-1.,-.6)*w;if(nb<.03&&up>-.06)t+=.008*exp(-nb*nb/.00006);}
  d=smin(d,t,.055);
  d=smin(d,cone(p,mix(J[17],J[18],.45),mix(J[1],vec3(-.2,.5,0),.45),.060,.070),.10);
  // wrist and forearm: two bones, wider than deep
  float La=length(Arm);vec3 ad=Arm/La;vec3 sx=normalize(cross(ad,vec3(0,0,1)));sx*=sign(dot(sx,vec3(1,0,0))+.0001);
  float w=cone(p,-sx*.10+vec3(0,.02,.01),ad*La-sx*.15,.128,.235);w=smin(w,cone(p,sx*.10+vec3(0,.02,.01),ad*La+sx*.15,.122,.225),.13);
  // the two cords inside the wrist
  w=smin(w,cone(p,vec3(-.02,.05,-.100),ad*.65+vec3(-.01,0,-.10),.020,.012),.06);
  {float s=dot(p,ad);w+=.005*exp(-(s-.03)*(s-.03)/.00012)*step(p.z,0.);}
  d=smin(d,w,.10);return d;}

const float BIG=1.16;/* the hands a little larger than life: they are what this is about */
const vec3 SH=vec3(1.62,-.42,.0);
float arm(vec3 p,vec3 E,vec3 W,mat3 M,out float id){
  float up=cone(p,SH,E,.44,.335);float t=clamp(dot(p-SH,E-SH)/dot(E-SH,E-SH),0.,1.3);
  float d=up;vec3 q=M*(p-W)/BIG;float g=min(length(q-vec3(0,.7,0))-1.75,cone(p,W,E,.55,.55)/BIG)*BIG;
  if(g<.35){float f=flesh(q)*BIG;d=smin(d,f,.16);/* the elbow, and the muscle under it */vec3 f1=mix(E,W,.26);d=smin(d,ell(p,f1,vec3(.37)),.20);}else d=min(d,g+.1);
  id=3.;/* the short sleeve */
  vec3 a=normalize(E-SH);float s=dot(p-SH,a);float r=length(p-SH-a*s);float sl=max(cone(p,SH,SH+a*1.7,.555,.60)-.020*sin(s*6.+p.x*3.),s-1.34);float hem=length(vec2(r-.555,max(abs(s-1.29)-.05,0.)))-.05;sl=min(smax(sl,-(r-.50+step(s,1.1)*9.),.03),hem);
  if(sl<d){d=sl;id=4.;}return d;}
float map(vec3 p,out float id){float d=1e3;id=4.;
  // the shirt
  vec3 m=vec3(abs(p.x),p.yz);float b=cone(m,vec3(.40,-.14,.05),vec3(1.46,-.44,.0),.50,.50);b=smin(b,ell(p,vec3(0,-1.7,.05),vec3(1.62,2.2,1.00)),.45);b=smin(b,box(p-vec3(0,-3.5,.05),vec3(1.32,1.55,.72),.55),.5);b=smin(b,cone(m,vec3(.10,.55,.05),vec3(.95,.02,.02),.34,.34),.25);
  b+=.030*sin(p.x*2.6+p.y*1.4+1.5*sin(p.y*1.2))*smoothstep(-.6,-2.6,p.y);b=smax(b,-(p.y+4.95+.10*sin(p.x*1.7+.6)),.06);d=b;
  // arms and hands
  float i;if(length(p-vec3(1.9,-1.2,-.9))<3.9||true){J=J0;Arm=Ar0;Ax=Ax0;float a=arm(p,E0,W0,R0,i);if(i==4.){d=smin(d,a,.22);if(a<d+.01)id=4.;}else if(a<d){d=a;id=3.;}
    J=J1;Arm=Ar1;Ax=Ax1;vec3 q=p*vec3(-1,1,1);a=arm(q,E1,W1,R1,i);if(i==4.){float k=smin(d,a,.22);if(id==4.||a<d)id=4.;d=k;}else if(a<d){d=a;id=3.;}}
  // neck, head, hair
  {vec3 h=p-vec3(.03,1.90,-.12);h.xy=rot(.06)*h.xy;h.xz=rot(.30)*h.xz;float k=cone(p,vec3(0,.30,.12),vec3(.02,1.45,.0),.44,.42);k=smin(k,ell(h,vec3(0,.10,.06),vec3(.74,.93,.88)),.16);k=smin(k,ell(h,vec3(0,-.42,-.20),vec3(.50,.52,.56)),.22);k=smin(k,ell(h,vec3(0,-.10,-.86),vec3(.11,.22,.15)),.08);k=smin(k,ell(vec3(abs(h.x)-.75,h.y+.08,h.z-.08),vec3(0),vec3(.09,.24,.15)),.05);if(k<d){d=k;id=2.;}
    float c=ell(h,vec3(0,.26,.14),vec3(.87,.98,1.00));c+=.03*sin(h.x*9.+2.*sin(h.y*4.));c=smax(c,-dot(h-vec3(0,.48,-.42),normalize(vec3(.10,.72,.69))),.08);c=smax(c,-(h.y+.62),.10);if(c*.9<d){d=c*.9;id=5.;}}
  // trousers and shoes
  {float l=box(p-vec3(0,-5.0,.05),vec3(1.08,.70,.62),.48);vec3 a=vec3(p.x+.02,p.y,p.z);float s=sign(a.x);vec3 k=vec3(abs(a.x),a.yz);vec3 kn=s>0.?vec3(.82,-9.5,-.20):vec3(.70,-9.5,-.05),an=s>0.?vec3(1.02,-13.7,-.05):vec3(.74,-13.7,.10);l=smin(l,cone(k,vec3(.60,-5.3,.05),kn,.74,.54),.20);l=smin(l,cone(k,kn,an,.54,.44),.20);l+=.02*sin(p.y*3.+p.x*2.)*smoothstep(-11.5,-13.5,p.y);if(l<d){d=l;id=7.;}
    vec3 f=k-an-vec3(s>0.?.12:.05,-.42,-.38);f.xz=rot(s>0.?-.42:-.16)*f.xz;float sh=smax(ell(f,vec3(0),vec3(.46,.44,.98)),-(p.y+14.35),.05);if(sh<d){d=sh;id=8.;}}
  return d;}
float map(vec3 p){float i;return map(p,i);}
vec3 nor(vec3 p){vec2 e=vec2(.0030,0);return normalize(vec3(map(p+e.xyy)-map(p-e.xyy),map(p+e.yxy)-map(p-e.yxy),map(p+e.yyx)-map(p-e.yyx)));}
float march(vec3 o,vec3 d,float far){float t=.02;for(int i=0;i<150;i++){float s=map(o+d*t);if(s<.002)return t;t+=s*.72;if(t>far)break;}return -1.;}
float soft(vec3 o,vec3 d){float r=1.,t=.08;for(int i=0;i<30;i++){float s=map(o+d*t);r=min(r,8.*s/t);if(r<.002)return 0.;t+=clamp(s,.05,.5);if(t>5.)break;}return smoothstep(0.,1.,r);}
vec4 shade(vec2 p){vec3 o=vec3(Fr.x+p.x*Fr.z,Fr.y+p.y*Fr.z,-14.);vec3 d=normalize(vec3(p*Fr.z*.03,1.));float t=march(o,d,22.);if(t<0.)return vec4(0);vec3 q=o+d*t;float id;map(q,id);vec3 n=nor(q);vec3 L=normalize(Lk);float l=max(dot(n,L),0.);if(l>0.)l*=soft(q+n*.04,L);float sky=.5+.5*n.y;
  if(id==3.||id==2.)return vec4(cut(.15+.62*l+.12*sky,1.,Fr.w),1);
  if(id==5.)return vec4(cut(.05+.22*l,1.,Fr.w),1);if(id==7.)return vec4(cut(.03+.15*l,1.,Fr.w),1);if(id==8.)return vec4(OL[0],1);
  return vec4(cut(.10+.34*l+.05*sky,0.,Fr.w),1);}
void main(){vec4 c=vec4(0);int A=int(AA);for(int i=0;i<A;i++)for(int j=0;j<A;j++){vec2 f=gl_FragCoord.xy+(vec2(i,j)+.5)/AA-.5;vec2 p=(f-.5*R)/R.y;GP=p*view.w;GR=h1(floor(GP*1.15)+.5)*.75+h1(floor(GP*.6)+3.7)*.25;vec4 k=shade(p);c+=vec4(k.rgb*k.a,k.a);}c/=float(A*A);O=c;}
