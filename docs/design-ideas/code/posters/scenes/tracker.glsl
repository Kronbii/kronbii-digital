// two axes and four eyes: it turns to the light
//#include kit
vec3 lamp(){return vec3(1.30*sin(6.2832*T+.6)+.15,1.98+.14*cos(12.5664*T),-1.30);}
const vec3 HD=vec3(0,1.16,0);
vec2 aim(){vec3 v=lamp()-HD;return vec2(atan(v.x,-v.z),atan(v.y,length(v.xz)));}
float map(vec3 p,out float id){float d=p.y;id=1.;vec2 a=aim();
  put(d,id,box(p-vec3(0,.10,0),vec3(.62,.10,.46),.03),2.);put(d,id,cyl(p-vec3(0,.24,0),.27,.045,.01),3.);
  vec3 q=p;q.xz=rot(-a.x)*q.xz;                                   // pan: it looks along -z
  put(d,id,cyl(q-vec3(0,.33,0),.21,.05,.01),4.);put(d,id,box(q-vec3(0,.40,0),vec3(.36,.022,.13),.01),4.);
  vec3 k=vec3(abs(q.x)-.36,q.y,q.z);put(d,id,box(k-vec3(0,.80,0),vec3(.024,.42,.115),.01),4.);put(d,id,cyl(k.yxz-vec3(1.16,.02,0),.065,.045,.006),3.);
  put(d,id,box(q-vec3(.22,.55,.02),vec3(.10,.115,.085),.01),5.);
  vec3 h=q-HD;h.yz=rot(-a.y)*h.yz;                                // tilt
  put(d,id,box(h-vec3(0,0,-.02),vec3(.285,.225,.030),.012),6.);put(d,id,box(h-vec3(0,0,.055),vec3(.12,.12,.05),.01),5.);
  put(d,id,box(h-vec3(0,0,-.16),vec3(.255,.010,.13),.003),4.);put(d,id,box(h-vec3(0,0,-.16),vec3(.010,.195,.13),.003),4.);
  vec3 e=vec3(abs(h.x)-.13,abs(h.y)-.105,h.z+.065);put(d,id,length(e*vec3(1,1,1.2))-.046,7.);
  // its wires
  vec3 pr=vec3(.30,.22,.30);for(int i=1;i<=7;i++){float t=float(i)/7.,u=1.-t;vec3 z=u*u*vec3(.30,.20,.30)+2.*u*t*vec3(.62,.85,.62)+t*t*(HD+vec3(.10,-.02,.16));put(d,id,cap(p,pr,z,.013),5.);pr=z;}
  put(d,id,box(p-vec3(-1.02,.045,.35),vec3(.30,.03,.21),.01),6.);put(d,id,box(p-vec3(-1.02,.09,.35),vec3(.09,.022,.09),.004),5.);put(d,id,box(p-vec3(-1.26,.095,.35),vec3(.06,.03,.07),.005),4.);
  put(d,id,3.2-p.z,8.);return d;}
//#include look
vec3 scene(vec2 p){vec3 o=vec3(-1.75,1.72,-5.0),lp=lamp();vec3 d=ray(p,o,vec3(.22,1.02,0),2.02);float t=march(o,d,16.);if(t<0.)return OL[1];
  // the lamp itself, and its glow
  float al=dot(lp-o,d);float near=length(o+d*al-lp);if(near<.185&&al<t)return near<.150?OL[8]:AM[7];float glow=.34*exp(-near*2.3)+.22*exp(-near*7.);
  vec3 q=o+d*t;float id;map(q,id);vec3 n=nor(q);vec3 v=lp-q;float D=length(v);v/=D;float l=max(dot(n,v),0.)*min(1.2,5.2/(D*D));{float tt=.02;bool hit=false;for(int i=0;i<70;i++){float s=map(q+n*.012+v*tt);if(s<.001){hit=true;break;}tt+=s*.9;if(tt>D-.2)break;}if(hit)l*=.05;}float a=occ(q,n,.12),s=max(dot(n,normalize(vec3(-.8,.3,-.5))),0.);
  if(id==8.)return ink(.12+.30*l+glow,glow>.16?1.:0.,.45);if(id==1.)return ink(.12+.62*l+.6*glow,0.,.44);
  if(id==7.)return ink(.40+.55*l,1.,.25);if(id==6.)return ink(.34+.52*l+.24*s*a,0.,.3);if(id==2.)return ink(.26+.55*l+.14*s*a,1.,.3);if(id==3.)return ink(.20+.6*l+.22*s*a,0.,.28);if(id==5.)return ink(.05+.40*l+.10*s*a,0.,.28);
  return ink(.20+.52*l+.34*s*a,0.,.3);}
