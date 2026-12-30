// a quad that has lost a rotor and keeps flying, turning about itself, over the clouds
const float AR=1.42;
float blade(vec3 p,float a){p.xz=rot(a)*p.xz;float d=1e3;for(int i=0;i<3;i++){vec3 q=p;q.xz=rot(float(i)*2.0944)*q.xz;float x=clamp(q.x,.0,.62);float w=.030+.075*sin(PI*pow(x/.62,.75));q.yz=rot(.38-.3*x)*q.yz;float b=max(max(abs(q.z+.02*x)-w,abs(q.y)-.010),max(-q.x,q.x-.62));d=min(d,b*.7);}return min(d,cyl(p,.055,.035,.01));}
vec3 body(vec3 p){p.y-=.05*sin(6.2832*T);p.xy=rot(.20)*p.xy;p.yz=rot(-.16)*p.yz;p.xz=rot(.62+6.2832*T)*p.xz;return p;}
float map(vec3 w,out float id){vec3 p=body(w);float d=1e3;id=0.;float e;
  e=box(p,vec3(.36,.022,.13),.02);if(e<d){d=e;id=1.;}e=box(p-vec3(0,.20,0),vec3(.38,.016,.12),.02);if(e<d){d=e;id=1.;}
  vec3 k=vec3(abs(p.x)-.30,p.y-.10,abs(p.z)-.09);e=cyl(k,.014,.10,.002);if(e<d){d=e;id=2.;}
  e=box(p-vec3(-.02,.10,0),vec3(.17,.055,.10),.01);if(e<d){d=e;id=3.;}
  e=box(p-vec3(.0,.315,0),vec3(.30,.095,.125),.03);if(e<d){d=e;id=4.;}e=box(p-vec3(-.02,.315,0),vec3(.075,.105,.135),.02);if(e<d){d=e;id=1.;}
  vec3 c=p-vec3(-.43,.13,0);c.xy=rot(-.4)*c.xy;e=box(c,vec3(.055,.065,.065),.012);if(e<d){d=e;id=1.;}e=length(c-vec3(-.075,0,0))-.040;if(e<d){d=e;id=5.;}
  e=min(cap(p,vec3(.36,.22,.05),vec3(.56,.52,.16),.011),cap(p,vec3(.36,.22,-.05),vec3(.56,.52,-.16),.011));if(e<d){d=e;id=1.;}
  // four arms, four motors, three propellers
  for(int i=0;i<4;i++){float a=.7854+1.5708*float(i);vec3 m=vec3(cos(a),0,sin(a))*AR*.80;vec3 q=p;vec2 dir=vec2(cos(a),sin(a));float al=dot(q.xz,dir),ac=dot(q.xz,vec2(-dir.y,dir.x));e=box(vec3(al-.56,q.y,ac),vec3(.60,.026,mix(.075,.055,clamp(al,0.,1.))),.012);if(e<d){d=e;id=1.;}
    e=cyl(q-m-vec3(0,.085,0),.105,.075,.012);if(e<d){d=e;id=2.;}}
  return d;}
float map(vec3 p){float i;return map(p,i);}
// the one that came off, falling and turning
vec3 lost(vec3 w){vec3 p=w-vec3(1.42,-1.02-.08*sin(6.2832*T),-.2);p.xy=rot(.95)*p.xy;p.yz=rot(.55)*p.yz;return p;}
float gone(vec3 w){return blade(lost(w)/1.02,-6.2832*T/3.)*1.02;}
vec3 nr(vec3 p){vec2 e=vec2(.0014,0);return normalize(vec3(map(p+e.xyy)-map(p-e.xyy),map(p+e.yxy)-map(p-e.yxy),map(p+e.yyx)-map(p-e.yyx)));}
vec3 ng(vec3 p){vec2 e=vec2(.002,0);return normalize(vec3(gone(p+e.xyy)-gone(p-e.xyy),gone(p+e.yxy)-gone(p-e.yxy),gone(p+e.yyx)-gone(p-e.yyx)));}
float cst(vec3 o,vec3 d,float far){float t=.01;for(int i=0;i<150;i++){float s=map(o+d*t);if(s<.0008)return t;t+=s*.85;if(t>far)break;}return -1.;}
float bank(vec2 p,float y,float k,float s){float x=p.x*k+s;float h=0.;for(int i=0;i<9;i++){float c=(floor(x*4.)+float(i)-4.)/4.;float r=.085+.17*h1(vec2(floor(c*4.+.5),s));h=max(h,sqrt(max(0.,r*r-(x-c)*(x-c))));}return y+max(h,.075)/k-p.y;}
vec3 scene(vec2 p){
  vec3 o=vec3(0,1.15,-6.2),to=vec3(.06,-.08,0),f=normalize(to-o),r=normalize(cross(vec3(0,1,0),f)),u=cross(f,r);vec3 d=normalize(r*p.x+u*p.y+f*2.05);vec3 S=normalize(vec3(-.62,.62,-.45));
  // propellers at speed: a thin disc with a turning sheen
  float td=1e3,sheen=0.;for(int i=0;i<4;i++){if(i==3)continue;float a=.7854+1.5708*float(i);vec3 c=vec3(cos(a),0,sin(a))*AR*.80+vec3(0,.185,0);vec3 O2=body(o),D2=body(o+d)-O2;float t=(c.y-O2.y)/D2.y;vec3 q=O2+D2*t-c;float R0=length(q.xz);if(t>0.&&R0<.64&&t<td){td=t;float an=atan(q.z,q.x)+6.2832*T*2.*(i==1?-1.:1.);sheen=(.35+.65*pow(abs(sin(an*1.5+R0*1.3)),3.))*smoothstep(.05,.2,R0);if(R0>.615)sheen=1.;}}
  float t=cst(o,d,12.);vec3 c;
  float tg=.01;bool hg=false;for(int i=0;i<120;i++){float s=gone(o+d*tg);if(s<.001){hg=true;break;}tg+=s*.7;if(tg>10.)break;}
  if(hg&&(t<0.||tg<t)){vec3 n=ng(o+d*tg);if(dot(n,d)>0.)n=-n;return ink(.44+.42*max(dot(n,S),0.),1.,.28);}
  if(t>0.){vec3 q=o+d*t;float id;map(q,id);vec3 n=nr(q);float l=max(dot(n,S),0.)*(cst(q+n*.01,S,4.)>0.?.18:1.);vec3 rf=reflect(d,n);
    float v=id==1.?.055+.24*l+.05*max(n.y,0.):id==2.?.16+.46*l+.30*smoothstep(.55,.95,dot(rf,S)):id==3.?.26+.42*l:id==4.?.34+.44*l:.80*smoothstep(.6,.95,dot(rf,S))+.05;
    c=ink(v,id==4.?1.:0.,.28);if(td<t&&sheen>.55)c=mix(c,ink(.62,0.,.3),step(GR,.42*sheen));return c;}
  // the sky, its sun, and clouds in three banks
  float sn=length(p-vec2(-.47,.23))-.115;float v=.60+.17*smoothstep(.5,-.35,p.y)+.10*exp(-max(sn,0.)*6.);
  if(sn<0.)c=OL[8];else c=ink(v,0.,.42);
  float b1=bank(p,-.245,1.15,3.7),b2=bank(p,-.335,.92,9.1),b3=bank(p,-.440,.75,15.3);
  if(b3>0.)c=ink(.93-.55*smoothstep(0.,.17,b3),0.,.45);else if(b2>0.)c=ink(.88-.48*smoothstep(0.,.17,b2),0.,.45);else if(b1>0.)c=ink(.82-.34*smoothstep(0.,.17,b1),0.,.45);
  if(td<1e3&&step(GR,sheen*.50)>.5)c=ink(.30,0.,.3);
  return c;}
