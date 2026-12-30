// a motion sensor, its three axes, over the ground they measure
//#include kit
vec3 turn(vec3 p){p-=vec3(-.05,1.02+.05*sin(6.2832*T),0);p.xy=rot(.20+.20*sin(6.2832*T))*p.xy;p.yz=rot(-.16+.18*cos(6.2832*T))*p.yz;p.xz=rot(.62)*p.xz;return p;}
float arrow(vec3 p,vec3 d,float l){vec3 e=d*l;float s=cone(p,d*.35,e,.020,.020);vec3 q=p-e;float h=dot(q,d);float r=length(q-d*h);float c=max(r-.072*(1.-h/.22),max(-h,h-.22))*.85;return min(s,c);}
float map(vec3 p,out float id){float d=p.y;id=1.;vec3 q=turn(p);
  float b=box(q,vec3(.52,.085,.52),.05);b=max(b,-(abs(length(q.xz)-.30)-.006-step(q.y,.05)));put(d,id,b,2.);
  put(d,id,box(q+vec3(0,.135,0),vec3(.60,.055,.60),.03),3.);put(d,id,box(q+vec3(0,.225,0),vec3(.50,.04,.50),.02),2.);
  put(d,id,box(q-vec3(.0,-.13,-.62),vec3(.17,.045,.05),.01),4.);vec3 k=vec3(abs(q.x)-.50,q.y+.075,abs(q.z)-.50);put(d,id,cyl(k,.045,.012,.004),4.);
  put(d,id,cyl(q-vec3(0,.075,0),.075,.018,.006),4.);
  put(d,id,arrow(q,vec3(1,0,0),1.32),5.);put(d,id,arrow(q,vec3(0,0,-1),1.32),6.);put(d,id,arrow(q,vec3(0,1,0),.92),7.);return d;}
//#include look
vec3 scene(vec2 p){vec3 o=vec3(-1.2,2.75,-4.6);vec3 d=ray(p,o,vec3(.10,.98,0),1.66);float t=march(o,d,30.);vec3 L=normalize(vec3(-.55,.78,-.35));if(t<0.)return ink(.16,0.,.4);
  vec3 q=o+d*t;float id;map(q,id);vec3 n=nor(q);float l=lit(q,n,L,6.),a=occ(q,n,.12),s=max(dot(n,normalize(vec3(.6,.3,-.7))),0.);
  if(id==1.){vec2 g=q.xz*.30+vec2(2.3,5.1);float h=.62*n2(g)+.26*n2(g*2.1+4.)+.12*n2(g*4.3+9.);float c=abs(fract(h*19.)-.5);float w=fwidth(h*19.);float ln=1.-smoothstep(.0,1.3*w+.02,.5-c);float far=smoothstep(4.,16.,length(q.xz));float v=mix(.19+.17*l,.13,far);if(ln>.5)return ink(mix(.46+.14*l,.18,far),0.,.3);return ink(v,0.,.42);}
  if(id==5.)return ink(.42+.42*l+.12*s,1.,.28);if(id==6.)return ink(.60+.34*l,0.,.28);if(id==7.)return ink(.24+.34*l+.10*s,1.,.28);
  if(id==3.)return ink(.10+.30*l+.14*s*a,0.,.3);if(id==4.)return ink(.34+.50*l+.12*s,0.,.28);return ink(.16+.44*l+.18*s*a,0.,.32);}
