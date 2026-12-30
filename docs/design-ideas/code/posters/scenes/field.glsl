// the landmine rover in the field: it clears its own way, and marks it behind
//#include rover
const vec3 S=vec3(.80,.42,-.10);
float lane(float z){return .55*sin(z*.16+.4)-.55*sin(.4);}
float ground(vec2 q){float off=abs(q.x-lane(q.y));float in_=smoothstep(1.35,1.05,off)*step(0.,q.y+1.6);return .10*(f2(q*.7)-.5)*(1.-in_)-.05*in_;}
vec3 local(vec3 p){vec3 q=p-vec3(-.15,-.03,.2);q.xz=rot(.72)*q.xz;return q;}
float map(vec3 p,out float id){float d=1e3;id=0.;
  put(d,id,(p.y-ground(p.xz))*.7,1.);
  vec3 q=local(p);float b=box(q-vec3(-.25,1.05,0),vec3(1.95,1.35,1.55),0.);if(b<.3)rover(q,d,id,0.,.30*sin(6.2832*T));else put(d,id,b+.12,0.);
  // the pegs beside the cleared way, a pennant on each
  if(p.z<3.6)put(d,id,4.0-p.z,0.);else{float c=clamp(floor((p.z-1.6)/3.2+.5),1.,13.);for(int k=0;k<2;k++){float z=1.6+3.2*c;float s=k==0?-1.:1.;vec3 u=p-vec3(lane(z)+s*1.42,-.05,z);put(d,id,cyl(u-vec3(0,.52,0),.016+.0008*z,.52,.002),6.);
    float wv=.05*sin(u.x*9.-6.2832*T*2.+c);put(d,id,max(max(abs(u.z-wv*min(1.,u.x*3.))-.010-.0010*z,abs(u.y-.90)-.13*(1.-u.x/.42)),max(-u.x,u.x-.42))*.7,8.);}}
  // what it is reaching for
  put(d,id,cyl(q-vec3(-1.62,.03,-.42),.17,.05,.02),7.);
  return d;}
float map(vec3 p){float i;return map(p,i);}
vec3 nor(vec3 p){vec2 e=vec2(.0015,0);return normalize(vec3(map(p+e.xyy)-map(p-e.xyy),map(p+e.yxy)-map(p-e.yxy),map(p+e.yyx)-map(p-e.yyx)));}
float march(vec3 o,vec3 d,float far){float t=.01;for(int i=0;i<220;i++){float s=map(o+d*t);if(s<.0008*(1.+t*.3))return t;t+=s*.85;if(t>far)break;}return -1.;}
float ridge_(float x,float k,float s){return rid(vec2(x*k+s,s));}
vec3 scene(vec2 p){
  vec3 o=vec3(-2.75,1.75,-5.9),to=vec3(.35,.92,1.2),f=normalize(to-o),rt=normalize(cross(vec3(0,1,0),f)),u=cross(f,rt);vec3 d=normalize(rt*p.x+u*(p.y-.03)+f*1.55);float t=march(o,d,60.);vec3 L=normalize(S);
  if(t<0.){float hz=(dot(f,vec3(0,1,0))*-1.55)/u.y+.03;float y=p.y-hz;
    float sn=length(p-vec2(.52,hz+.135))-.085;float far=.115+.10*(ridge_(p.x,1.3,4.2)-.5),mid=.055+.07*(ridge_(p.x,2.1,9.4)-.5),near=.020+.03*(ridge_(p.x,3.4,2.2)-.5);
    if(y<near)return ink(.24+.08*(rid(vec2(p.x*12.,p.y*20.))-.5),0.,.35);
    if(y<mid){float a=rid(vec2(p.x*9.+y*6.,p.y*9.)),b=rid(vec2(p.x*9.+.05+y*6.,p.y*9.));float l=(b-a)*7.;return ink(.40+.13*l,l>.0?1.:0.,.32);}
    if(y<far){float a=rid(vec2(p.x*7.+y*7.,p.y*7.)),b=rid(vec2(p.x*7.+.05+y*7.,p.y*7.));float l=(b-a)*7.;return ink(.62+.14*l,0.,.3);}
    if(sn<0.)return OL[8];return ink(.68+.10*smoothstep(.45,0.,y)+.12*exp(-max(sn,0.)*7.),0.,.42);}
  vec3 q=o+d*t;float id;map(q,id);vec3 n=nor(q);float l=max(dot(n,L),0.);if(march(q+n*.012,L,14.)>0.)l=0.;float haze=smoothstep(8.,46.,t);float ao=clamp(map(q+n*.10)/.10,0.,1.);float side=max(dot(n,normalize(vec3(-.7,.5,-.6))),0.);
  if(id==1.){float off=abs(q.x-lane(q.z));float way=smoothstep(1.22,1.12,off+.10*(f2(q.xz*3.)-.5))*step(.1,q.z+.05*f2(q.xz*5.));
    // stubble: short strokes, thinner with distance; the cleared way is smooth, with the belts' prints
    float gr=step(.60,n2(vec2(q.x*24.,q.z*6.))*.6+n2(vec2(q.x*70.,q.z*13.))*.4);float v=.17+.42*l*(.7+.3*f2(q.xz*1.3));if(way>.5){float ct=min(abs(q.x-lane(q.z)-.62),abs(q.x-lane(q.z)+.62));v=.36+.52*l-.10*step(ct,.17)*step(.45,fract(q.z*5.));return ink(mix(v,.60,haze*.6),1.,.38);}
    v+=.13*gr*(1.-haze)*(.4+l);return ink(mix(v,.42,haze*.7),0.,.36);}
  float a=.10+.66*l+.17*side*ao;
  if(id==8.)return ink(.42+.36*l+.10*side,1.,.25);if(id==6.)return ink(.10+.5*l,0.,.2);
  if(id==5.)return ink(.20+.56*l+.20*side*ao,1.,.26);if(id==7.)return ink(.10+.42*l,0.,.3);
  if(id==3.){vec3 r=reflect(d,n);return ink(.18+.55*l+.26*side*ao+.16*smoothstep(.2,.9,r.y)*ao,0.,.24);}
  return ink(.05+.40*l+.24*side*ao,0.,.28);}
