#define BACK
// A hand that can hold any sign: its 21 joints come from pose.cjs, the flesh is here.
uniform vec3 J[21];uniform vec3 Arm;uniform vec3 Ax;uniform mat3 Rh;uniform vec4 Fr;/* frame: centre, height; */uniform float Cuff;uniform vec3 Lk;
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
  #ifdef BACK
  if(p.z>-.02){for(int f=0;f<4;f++){vec3 m=J[1+4*f];d=smin(d,length(p-m-vec3(0,-.01,.072))-.062,.07);d=smin(d,cone(p,m+vec3(0,-.06,.118),vec3(mix(-.10,.10,float(f)/3.),.12,.120),.018,.010),.055);
    vec3 b=J[2+4*f],u=normalize(J[3+4*f]-J[1+4*f]),e=p-b;float s0=dot(e,u);d+=.006*(exp(-(s0-.02)*(s0-.02)/.00010)+exp(-(s0+.022)*(s0+.022)/.00010))*smoothstep(.0,.06,e.z)*step(length(e),.2);}}
  #endif
  // the thumb, and the web between it and the hand
  float t=cone(p,J[17],J[18],RA[16],RA[17]);t=smin(t,cone(p,J[18],J[19],RA[17],RA[18]),.02);vec3 dc=normalize(J[20]-J[19]);float t3=cone(p,J[19],J[20],RA[18]*.98,RA[19]);vec3 tp=normalize(Ax-dc*dot(Ax,dc)+1e-4);t3=smin(t3,length(p-mix(J[19],J[20],.55)-tp*.02)-RA[19]*1.12,.05);t=smin(t,t3,.02);
  {vec3 u=normalize(normalize(J[19]-J[18])+dc);vec3 q=p-J[19];float s=dot(q,u);float in_=smoothstep(-.02,.06,dot(q,tp));t+=.0055*exp(-s*s/.00013)*in_;
   vec3 nn=-tp,nc=mix(J[19],J[20],.78)+nn*RA[19]*.86;vec3 e=p-nc;float al=dot(e,dc),up=dot(e,nn),si=length(e-dc*al-nn*up);float w=RA[19]*.72,ln=RA[19]*.98;float nb=max(length(vec2(si/w,al/ln))-1.,-.6)*w;if(nb<.03&&up>-.06)t+=.008*exp(-nb*nb/.00006);}
  d=smin(d,t,.055);
  d=smin(d,cone(p,mix(J[17],J[18],.45),mix(J[1],vec3(-.2,.5,0),.45),.060,.070),.10);
  // wrist and forearm: two bones, wider than deep
  vec3 ad=normalize(Arm);vec3 sx=normalize(cross(ad,vec3(0,0,1)));sx*=sign(dot(sx,vec3(1,0,0))+.0001);
  float w=cone(p,-sx*.10+vec3(0,.02,.01),ad*2.6-sx*.15,.128,.235);w=smin(w,cone(p,sx*.10+vec3(0,.02,.01),ad*2.6+sx*.15,.122,.225),.13);
  // the two cords inside the wrist
  w=smin(w,cone(p,vec3(-.02,.05,-.100),ad*.65+vec3(-.01,0,-.10),.020,.012),.06);
  {float s=dot(p,ad);w+=.005*exp(-(s-.03)*(s-.03)/.00012)*step(p.z,0.);}
  d=smin(d,w,.10);return d;}

// somebody seen from behind, one arm up: x right, y up, z towards the light they look into. Ten centimetres to one.
uniform vec3 Sh,El,Wr;uniform int Kind;uniform float Cf;/* how far down the forearm the sleeve comes */uniform vec4 Wear;/* tone of the cloth, its ink, tone of the hair or scarf, its ink */
float torso(vec3 p){float b=cone(vec3(abs(p.x),p.yz),vec3(.45,-.20,.05),vec3(1.62,-.42,.0),.66,.56);b=smin(b,ell(p,vec3(0,-2.0,.15),vec3(1.92,2.6,1.10)),.55);b=smin(b,box(p-vec3(0,-4.2,.15),vec3(1.72,2.8,.98),.75),.6);b=smin(b,cone(vec3(abs(p.x),p.yz),vec3(.16,.95,.05),vec3(1.05,.10,.0),.36,.34),.36);
  b=smin(b,cone(p,vec3(0,.05,.03),vec3(0,.50,.05),.78,.585),.22);
  if(Kind==0){float hd=ell(p,vec3(0,.02,-.50),vec3(1.02,.62,.52));hd=smax(hd,-ell(p,vec3(0,.62,-.34),vec3(.66,.42,.46)),.10);b=smin(b,hd,.12);}
  // the arm that rests
  {float ra=cone(p,vec3(1.66,-.50,.0),vec3(2.12,-2.55,.05),.60,.50);ra=smin(ra,cone(p,vec3(2.12,-2.55,.05),vec3(1.75,-5.0,.75),.50,.42),.15);ra+=.018*sin(p.y*5.+2.*p.x);b=smin(b,ra,.10);}
  // shoulder blades and the fall of the cloth
  b+=.05*exp(-p.x*p.x*9.)*smoothstep(.3,-1.,p.y)*step(p.z,.2);b+=.022*sin(p.x*3.2+p.y*1.1+1.4*sin(p.y*1.3))*smoothstep(-.4,-2.2,p.y);return b;}
float arm(vec3 p){vec3 u=normalize(El-Sh);float r=cone(p,Sh,El,.60,.50);r=smin(r,cone(p,El,mix(El,Wr,Cf),.50,.385),.12);float t=dot(p-El,normalize(Wr-El));r+=.022*sin(t*8.+1.5*sin(p.x*4.))*smoothstep(1.4,.2,abs(t))+.02*sin(dot(p-Sh,u)*6.+2.*p.x);
  vec3 f=normalize(Wr-El);vec3 c=mix(El,Wr,Cf);float s=dot(p-c,f);r=smax(r,s,.03);float cf=length(vec2(length(p-c-f*s)-.395,max(abs(s+.07)-.08,0.)))-.03;return min(r,cf);}
float skull(vec3 p){vec3 h=p-vec3(0,2.15,.12);float d=ell(h,vec3(0,.12,-.05),vec3(.80,.98,.96));d=smin(d,ell(h,vec3(0,-.45,.22),vec3(.60,.66,.66)),.3);d=smin(d,cone(p,vec3(0,.66,.10),vec3(0,1.6,.05),.47,.45),.16);vec3 e=vec3(abs(h.x)-.81,h.y+.12,h.z-.02);float ear=ell(e,vec3(0),vec3(.10,.27,.17));return smin(d,ear,.05);}
float locks(vec3 p){vec3 h=p-vec3(0,2.15,.12);float an=atan(h.x,-h.z);
  if(Kind==0){float d=ell(h,vec3(0,.19,-.06),vec3(.875,1.04,1.03));d=smax(d,-(h.y+.44+.30*smoothstep(.45,.85,abs(h.x))*1.2),.10);d=smax(d,-(length(vec2(h.y+.16,h.z-.05)*vec2(.8,1.))-.27+step(abs(h.x),.55)*9.),.05);return d+.010*sin(an*38.+h.y*5.);}
  if(Kind==1){float d=ell(h,vec3(0,.10,-.04),vec3(.98,1.13,1.12));float nk=cone(p,vec3(0,1.75,-.06),vec3(0,.55,-.06),.84,.80);d=smin(d,nk,.30);d=smin(d,cone(vec3(abs(p.x),p.yz),vec3(.20,.55,-.04),vec3(.98,.10,.0),.60,.44),.30);d=smin(d,ell(p,vec3(0,-.05,-.12),vec3(1.02,.95,.70)),.30);d+=.030*sin(h.y*5.2+2.2*sin(an*1.6+.4)+h.x*1.6)*smoothstep(-.1,-1.,h.y);return d;}
  if(Kind==2){float d=ell(h,vec3(0,.16,-.08),vec3(.93,1.08,1.08));float w=1.+.10*sin(p.y*1.8+1.);d=smin(d,box(p-vec3(.0,.85,-.42),vec3(.90*w,1.55,.40),.38),.30);return d+.020*sin(p.x*17.+1.2*sin(p.y*2.3))+.012*sin(p.x*39.+2.*sin(p.y*1.7));}
  if(Kind==3){float d=ell(h,vec3(0,.16,-.06),vec3(.86,1.03,1.02));d=smax(d,-(h.y+.56-.5*h.z),.10);float b=ell(h,vec3(.02,1.02,-.55),vec3(.46,.42,.42));b+=.018*sin(length(h.xy-vec2(.02,1.02))*26.+an*2.);d+=.012*sin(atan(h.x,h.y-1.1)*34.);return smin(d,b,.07);}
  float d=ell(h,vec3(0,.26,-.10),vec3(1.10,1.16,1.18));d=smax(d,-(h.y+.66),.16);vec3 q=p*3.4;d+=.13*(.5-n3(q))+.07*(.5-n3(q*2.1));return d*.8;}
float map(vec3 p,out float id){float d=1e3;id=0.;float b=torso(p)*.85;if(b<d){d=b;id=4.;}
  vec3 h=p-vec3(0,2.05,0);float hb=length(h*vec3(1,.62,1))-1.45;if(hb<.3){float s=skull(p)*.85,l=locks(p)*.72;if(s<d){d=s;id=2.;}if(l<d){d=l;id=5.;}float c=length(vec2(length((p-vec3(0,.60,.02)).xz*vec2(1.,1.05))-.57,p.y-.58+.12*p.z))-.075;if(Kind!=1&&c*.9<d){d=c*.9;id=4.;}}else d=min(d,hb+.1);
  float a=arm(p)*.85;/* the cloth goes over from the back into the sleeve */{float la=cone(p,mix(Sh,El,.42)+vec3(.05,-.05,0),vec3(-1.25,-2.1,.05),.40,.62)*.85;a=smin(a,la,.55);}if(a<d+.3){float m=id==4.?smin(d,a,.60):min(d,a);if(id==4.||a<d)id=4.;d=m;}
  vec3 q=Rh*(p-Wr);float g=min(length(q-vec3(0,.7,0))-1.75,cone(p,Wr,El,.45,.45));if(g<.3){float f=flesh(q)*.8;if(f<d){d=f;id=3.;}if(Kind==4){vec3 fd=normalize(Wr-El);vec3 wq=p-Wr+fd*.42;float ws=dot(wq,fd);float wr=length((wq-fd*ws)*vec3(1.,1.,1.15))-.262;float w=max(abs(wr)-.035,abs(ws)-.085);if(w*.8<d){d=w*.8;id=6.;}}}else d=min(d,g+.1);return d;}
float map(vec3 p){float i;return map(p,i);}
vec3 nor(vec3 p){vec2 e=vec2(.0024,0);return normalize(vec3(map(p+e.xyy)-map(p-e.xyy),map(p+e.yxy)-map(p-e.yxy),map(p+e.yyx)-map(p-e.yyx)));}
float march(vec3 o,vec3 d,float far){float t=.02;for(int i=0;i<190;i++){float s=map(o+d*t);if(s<.0014)return t;t+=s*.9;if(t>far)break;}return -1.;}
float soft(vec3 o,vec3 d){float r=1.,t=.06;for(int i=0;i<44;i++){float s=map(o+d*t);r=min(r,9.*s/t);if(r<.002)return 0.;t+=clamp(s,.03,.4);if(t>6.)break;}return smoothstep(0.,1.,r);}
float occ(vec3 q,vec3 n){float a=0.,w=1.;for(int i=1;i<=4;i++){float h=.06*float(i)*float(i)*.6;a+=w*(h-map(q+n*h))/h;w*=.6;}return clamp(1.-a*.5,0.,1.);}
vec4 shade(vec2 p){vec3 o=vec3(Fr.x+p.x*Fr.z,Fr.y+p.y*Fr.z,-12.);vec3 d=normalize(vec3(p*Fr.z*.05,1.));float t=march(o,d,22.);if(t<0.)return vec4(0);vec3 q=o+d*t;float id;map(q,id);vec3 n=nor(q);vec3 L=normalize(Lk);float a=occ(q,n),l=max(dot(n,L),0.);if(l>0.)l*=soft(q+n*.03,L);float sky=.5+.5*n.y;
  float edge=pow(clamp(1.+dot(n,d),0.,1.),2.2);float rim=edge*clamp(.35+.8*n.y+.25*abs(n.x),0.,1.);/* the light they look into comes round them */
  if(id==3.||id==2.){float g=id==3.?1.:.62;return vec4(cut((.12+.56*l+.12*sky*a-.06*(1.-a))*g+.42*rim*a,1.,Fr.w),1);}
  if(id==6.)return vec4(cut(.62+.3*l,0.,Fr.w),1);
  if(Kind==3&&id==4.){float y=q.y*1.15+.10*sin(q.x*1.3+1.);if(q.x<-1.75){vec3 f=normalize(Wr-El);y=dot(q-El,f)*1.15;}if(fract(y)<.42)return vec4(cut(.66*(.42+.85*l+.3*sky*a)+.25*rim*a,0.,Fr.w),1);}
  if(id==5.)return vec4(cut(Wear.z*(.42+1.25*l+.35*sky*a)+.34*rim*a,Wear.w,Fr.w),1);
  return vec4(cut(Wear.x*(.42+1.25*l+.35*sky*a)+.34*rim*a,Wear.y,Fr.w),1);}
void main(){vec4 c=vec4(0);int A=int(AA);for(int i=0;i<A;i++)for(int j=0;j<A;j++){vec2 f=gl_FragCoord.xy+(vec2(i,j)+.5)/AA-.5;vec2 p=(f-.5*R)/R.y;GP=p*view.w;GR=h1(floor(GP*1.15)+.5)*.75+h1(floor(GP*.6)+3.7)*.25;vec4 k=shade(p);c+=vec4(k.rgb*k.a,k.a);}c/=float(A*A);O=c;}
