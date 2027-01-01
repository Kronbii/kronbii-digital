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
float sleeve(vec3 p){vec3 ad=normalize(Arm);float s=dot(p,ad);vec3 q=p-ad*s;float r=length(q*vec3(1,1,1.12));float an=atan(q.z,q.x);float u=s-Cuff;float fold=.020*sin(u*13.+1.6*sin(an+.6)+.9*sin(an*2.+u*3.))+.010*sin(u*27.+2.2*sin(an*1.+2.));float R0=.345+.085*u+fold*smoothstep(.12,.34,u);float d=max(r-R0,Cuff-s);d=smax(d,-(r-R0+.045),.02)*.8;/* the hem */float h=length(vec2(r-R0,max(abs(s-Cuff-.05)-.05,0.)))-.014;return min(d,h*.8);}
float map(vec3 p,out float id){p=Rh*p;float a=flesh(p)*.8,b=Cuff<9.?sleeve(p):1e3;id=a<b?2.:3.;return min(a,b);}
float map(vec3 p){float i;return map(p,i);}
vec3 nor(vec3 p){vec2 e=vec2(.0016,0);return normalize(vec3(map(p+e.xyy)-map(p-e.xyy),map(p+e.yxy)-map(p-e.yxy),map(p+e.yyx)-map(p-e.yyx)));}
float march(vec3 o,vec3 d,float far){float t=.008;for(int i=0;i<170;i++){float s=map(o+d*t);if(s<.0009)return t;t+=s*.85;if(t>far)break;}return -1.;}
float soft(vec3 o,vec3 d){float r=1.,t=.03;for(int i=0;i<46;i++){float s=map(o+d*t);r=min(r,11.*s/t);if(r<.002)return 0.;t+=clamp(s,.012,.12);if(t>2.6)break;}return smoothstep(0.,1.,r);}
float occ(vec3 q,vec3 n){float a=0.,w=1.;for(int i=1;i<=4;i++){float h=.045*float(i)*float(i)*.5;a+=w*(h-map(q+n*h))/h;w*=.62;}return clamp(1.-a*.52,0.,1.);}
vec4 shade(vec2 p){vec3 o=vec3(Fr.x+p.x*Fr.z,Fr.y+p.y*Fr.z,-6.);/* a long lens */vec3 f=vec3(Fr.xy,0.);vec3 d=normalize(vec3(p.x*Fr.z*.10,p.y*Fr.z*.10,1.));
  float t=march(o,d,14.);if(t<0.)return vec4(0);vec3 q=o+d*t;float id;map(q,id);vec3 n=nor(q);vec3 L=normalize(Lk);float a=occ(q,n);float l=max(dot(n,L),0.);l*=l>0.?soft(q+n*.012,L):0.;
  float sky=.5+.5*n.y,rim=pow(clamp(1.+dot(n,d),0.,1.),2.6)*max(dot(n,normalize(vec3(.85,.35,.45))),0.);float sss=.10*smoothstep(-.35,.35,dot(n,L));
  if(id==2.)return vec4(cut(.13+.60*l+(.11*sky+sss)*a+.55*rim*a-.07*(1.-a),1.,Fr.w),1);
  return vec4(cut(.07+.36*l+.08*sky*a+.30*rim*a,0.,Fr.w),1);}
void main(){vec4 c=vec4(0);int A=int(AA);for(int i=0;i<A;i++)for(int j=0;j<A;j++){vec2 f=gl_FragCoord.xy+(vec2(i,j)+.5)/AA-.5;vec2 p=(f-.5*R)/R.y;GP=p*view.w;GR=h1(floor(GP*1.15)+.5)*.75+h1(floor(GP*.6)+3.7)*.25;vec4 k=shade(p);c+=vec4(k.rgb*k.a,k.a);}c/=float(A*A);O=c;}
