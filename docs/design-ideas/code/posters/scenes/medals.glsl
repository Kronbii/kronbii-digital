// the cups on the shelf of the lab, under one light
float prof(float y){ // the cup, turned on a lathe: how wide it is at each height
  const float Y[22]=float[](.0,.03,.06,.10,.15,.20,.24,.27,.30,.36,.46,.58,.70,.80,.86,.885,.92,.97,1.02,1.07,1.10,1.14);
  const float X[22]=float[](.20,.205,.17,.095,.060,.055,.085,.060,.070,.155,.255,.310,.330,.325,.315,.345,.345,.25,.16,.115,.15,.06);
  for(int i=0;i<21;i++)if(y<Y[i+1]){float t=(y-Y[i])/(Y[i+1]-Y[i]);t=t*t*(3.-2.*t);return mix(X[i],X[i+1],t);}return .03;}
float cup(vec3 p,out float id){
  float ba=box(p-vec3(0,-.13,0),vec3(.25,.115,.25),.012);ba=min(ba,box(p-vec3(0,-.235,0),vec3(.285,.02,.285),.008));
  float r=length(p.xz);float d=max(r-prof(clamp(p.y,0.,1.14)),max(-p.y,p.y-1.14))*.55;
  // fluted below, a wreath of leaves round the middle
  float a=atan(p.z,p.x);if(p.y>.30&&p.y<.56)d-=.007*abs(sin(a*9.))*smoothstep(.30,.36,p.y)*smoothstep(.56,.50,p.y);
  if(p.y>.58&&p.y<.80){float q=abs(fract(a*14./6.2832+(p.y-.69)*3.2*sign(p.y-.69))-.5);d-=.013*smoothstep(.5,.1,q+abs(p.y-.69)*3.);}
  d=min(d,length(p-vec3(0,1.17,0))-.052);d=min(d,cap(p,vec3(0,1.2,0),vec3(0,1.25,0),.017)*.9);
  // two handles
  vec3 h=vec3(abs(p.x),p.yz);float k=1.;vec3 A=vec3(.31,.86,0),B=vec3(.50,.96,0),C=vec3(.52,.70,0),D=vec3(.36,.56,0),E=vec3(.24,.45,0);
  vec3 pr=A;for(int i=1;i<=14;i++){float t=float(i)/14.;float u=1.-t;vec3 q=u*u*u*u*A+4.*u*u*u*t*B+6.*u*u*t*t*(C+vec3(.08,.05,0))+4.*u*t*t*t*D+t*t*t*t*E;k=min(k,cap(h,pr,q,.020+.008*sin(t*PI)));pr=q;}
  d=smin(d,k*.9,.015);d=min(d,length(h-vec3(.455,.925,0))-.034);
  id=ba<d?1.:2.;return min(ba,d);}
const float SX[5]=float[](.0,-1.02,1.02,-2.02,2.02);const float SK[5]=float[](1.24,1.02,1.04,.90,.88);
float map(vec3 p,out float id){float d=1e3;id=0.;float j;
  for(int i=0;i<5;i++){vec3 q=(p-vec3(SX[i],0,i==0?-.28:i<3?.10:.42))/SK[i];q.y-=.255;float b=box(q-vec3(0,.55,0),vec3(.60,.92,.32),.0);if(b>.25){d=min(d,(b+.1)*SK[i]);continue;}q.xz=rot(.12*float(i))*q.xz;float e=cup(q,j)*SK[i];if(e<d){d=e;id=j;}}
  float sf=box(p-vec3(0,-.055,.2),vec3(4.6,.05,.95),.01);if(sf<d){d=sf;id=3.;}
  return d;}
float map(vec3 p){float i;return map(p,i);}
vec3 nor(vec3 p){vec2 e=vec2(.0012,0);return normalize(vec3(map(p+e.xyy)-map(p-e.xyy),map(p+e.yxy)-map(p-e.yxy),map(p+e.yyx)-map(p-e.yyx)));}
float march(vec3 o,vec3 d,float far){float t=.01;for(int i=0;i<200;i++){float s=map(o+d*t);if(s<.0007)return t;t+=s*.8;if(t>far)break;}return -1.;}
// what the metal sees: a tall window at the left, a dark room, the pale wall behind us
float room(vec3 r){float v=.30+.16*r.y;float w=smoothstep(.02,.0,abs(r.x+.62)-.17)*smoothstep(-.35,-.25,r.y);v=mix(v,1.,w);
  v=mix(v,.86,smoothstep(.02,.0,abs(r.x-.80)-.055)*smoothstep(-.4,-.3,r.y));v=mix(v,.10,smoothstep(-.04,-.14,r.y)*smoothstep(.75,.55,abs(r.x)));v=mix(v,.58,smoothstep(-.52,-.62,r.y));v=mix(v,.72,smoothstep(.72,.82,r.y));return v;}
vec3 scene(vec2 p){
  vec3 o=vec3(0,1.02,-6.2),d=normalize(vec3(p.x,p.y-.135,1.86));float t=march(o,d,12.);
  vec3 S=normalize(vec3(-.62,.62,-.48));
  if(t>0.){vec3 q=o+d*t;float id;map(q,id);vec3 n=nor(q);float sh=march(q+n*.01,S,5.)>0.?.0:1.;float l=max(dot(n,S),0.)*sh;
    if(id>2.5)return ink(n.y>.5?.10+.32*sh:.07,0.,.34);
    if(id<1.5)return ink(.05+.24*l+.05*max(n.y,0.),0.,.25);
    vec3 r=reflect(d,n);float v=room(r);float rt=march(q+n*.012,r,1.6);if(rt>0.)v=mix(v,.16,.72);
    v=v*(.80+.20*sh)+.16*l;return ink(v,1.,.26);}
  vec3 wq=o+d*((1.55-o.z)/d.z);if(wq.y<-.10)return ink(.075+.05*smoothstep(-.9,-.1,wq.y),0.,.35);
  // the wall: light falling from the upper left, and very quiet rays
  vec2 c=p-vec2(0.,-.03);float a=atan(c.y,c.x);float rays=step(.5,fract(a/6.2832*36.));
  float v=.64-.30*smoothstep(-.35,1.05,length((p-vec2(-.55,.48))*vec2(.8,1.)))+.036*rays*smoothstep(.12,.5,length(c));
  // the cups' shadows on it
  vec3 w=o+d*((1.55-o.z)/d.z);if(march(w,S,7.)>0.)v-=.20;
  return ink(v,0.,.42);}
