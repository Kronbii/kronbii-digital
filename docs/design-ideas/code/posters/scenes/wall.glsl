// seeing a person through a wall: four small boards, and the waves that come back
//#include people
const vec3 BD=vec3(-1.62,.98,-2.0);
float walk(vec3 p){float a=12.5664*T+.9;float s=sin(a);return person(p,vec2(.46*s,.18+.42*max(0.,cos(a))),vec2(-.46*s,.18+.42*max(0.,-cos(a))),vec2(-.42*s,.35),vec2(.42*s,.35),.05);}
float room(vec3 p,out float id){float d=p.y;id=1.;float w=p.z>-10.?-p.z:1e3; // the wall stands at z = 0, its face to us
  float dr=box(p-vec3(1.78,1.02,.02),vec3(.46,1.03,.045),.01);float fr=max(box(p-vec3(1.78,1.05,0),vec3(.56,1.13,.06),.01),-box(p-vec3(1.78,1.02,0),vec3(.47,1.05,.3),.0));
  if(w<d){d=w;id=2.;}if(dr<d){d=dr;id=3.;}if(fr<d){d=fr;id=4.;}float kn=length(p-vec3(1.42,1.0,-.09))-.035;if(kn<d){d=kn;id=4.;}
  float sk=box(p-vec3(0,.055,-.02),vec3(9.,.055,.03),.005);sk=max(sk,-box(p-vec3(1.78,0,0),vec3(.56,1.,.3),0.));if(sk<d){d=sk;id=4.;}
  // the stand and its four boards
  vec3 q=p-BD;float st=min(cyl(q+vec3(0,.52,0),.016,.50,.004),cap(q,vec3(0,-.98,0),vec3(-.22,-1.02,.12),.013));st=min(st,min(cap(q,vec3(0,-.98,0),vec3(.22,-1.02,.12),.013),cap(q,vec3(0,-.98,0),vec3(0,-1.02,-.25),.013)));
  q.xz=rot(.62)*q.xz;st=min(st,box(q,vec3(.34,.016,.02),.004));if(st<d){d=st;id=5.;}
  for(int i=0;i<4;i++){vec3 u=q-vec3(-.27+.18*float(i),.085,0);float b=box(u,vec3(.062,.082,.008),.004);b=min(b,cyl(u-vec3(.038,.15,0),.007,.085,.002));if(b<d){d=b;id=6.;}}
  return d;}
float room(vec3 p){float i;return room(p,i);}
vec3 rn(vec3 p){vec2 e=vec2(.0015,0);return normalize(vec3(room(p+e.xyy)-room(p-e.xyy),room(p+e.yxy)-room(p-e.yxy),room(p+e.yyx)-room(p-e.yyx)));}
vec3 pn(vec3 p){vec2 e=vec2(.002,0);return normalize(vec3(walk(p+e.xyy)-walk(p-e.xyy),walk(p+e.yxy)-walk(p-e.yxy),walk(p+e.yyx)-walk(p-e.yyx)));}
float cast_(vec3 o,vec3 d,float far){float t=.01;for(int i=0;i<150;i++){float s=room(o+d*t);if(s<.0008)return t;t+=s*.85;if(t>far)break;}return -1.;}
vec3 scene(vec2 p){
  vec3 o=vec3(.35,1.72,-6.4),to=vec3(.02,1.02,0),f=normalize(to-o),r=normalize(cross(vec3(0,1,0),f)),u=cross(f,r);vec3 d=normalize(r*p.x+u*p.y+f*1.72);
  float t=cast_(o,d,20.);if(t<0.)return OL[1];vec3 q=o+d*t;float id;room(q,id);vec3 n=rn(q);
  vec3 S=normalize(vec3(-.45,.75,-.55));float l=max(dot(n,S),0.);float sh=cast_(q+n*.01,S,6.);if(sh>0.)l*=.25;
  // the waves on whatever they reach, even circles about the boards
  float D=length(q-BD);float w=fract(D*3.1-T*2.);float line=smoothstep(.10,.03,abs(w-.5))*smoothstep(5.6,1.2,D)*step(.5,D);
  if(id==5.)return ink(.10+.35*l,0.,.3);if(id==6.)return ink(.30+.5*l,1.,.3);
  // where they pass the wall, the person behind it
  if(id==2.){float t2=t;bool hit=false;vec3 z;for(int i=0;i<120;i++){z=(o+d*t2-vec3(-.02,-.03,.62))/1.10;float s=walk(z);if(s<.002){hit=true;break;}t2+=s*.95;if(t2>14.)break;}
    float lens=smoothstep(1.62,1.05,length((q.xy-vec2(-.02,.95))*vec2(1.15,1.)));
    if(hit){vec3 m=pn(z);float v=.20+.34*max(dot(m,normalize(vec3(-.75,.45,-.5))),0.);float band=smoothstep(.72,.30,abs(w-.5)*2.);return ink(v+.36*band,1.,.34);}
    float g=.20+.075*l+.030*(f2(q.xy*vec2(1.4,2.6))-.5);g+=.10*lens*smoothstep(1.,0.,length(q.xy-vec2(-.02,.95))/1.9);if(line>.35)return ink(.58+.16*smoothstep(3.6,1.6,D),0.,.3);return ink(g,0.,.42);}
  if(id==1.){vec2 b=q.xz;float pl=step(.985,fract(b.y*2.6))+step(.992,fract(b.x*.55+floor(b.y*2.6)*.37));float v=.13+.10*l-.04*pl;
    // the ring of light it stands in
    if(line>.35)return ink(.44+.12*smoothstep(3.,1.,D),0.,.3);return ink(v,0.,.4);}
  if(id==3.){vec2 e=abs(q.xy-vec2(1.78,1.42))-vec2(.30,.36),e2=abs(q.xy-vec2(1.78,.48))-vec2(.30,.30);float pn_=min(abs(max(e.x,e.y)),abs(max(e2.x,e2.y)));return ink(.33+.12*l-.10*step(pn_,.012)+(line>.35?.18:0.),0.,.36);}
  return ink(.30+.22*l+(line>.35?.15:0.),0.,.3);}
