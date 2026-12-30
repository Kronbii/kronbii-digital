// out in the world, with the phone up: three quests ahead, each at the end of its road
//#include kit
//#include people
float road(float z){return -.35+1.9*sin(z*.20+.35)*smoothstep(-2.,7.,z);}
float hill(vec2 q){float h=1.5*smoothstep(3.,17.,q.y)*(.55+.9*n2(q*.16+vec2(3.,1.)))+.9*n2(q*.30+7.)*smoothstep(1.5,8.,abs(q.x-road(q.y)))*smoothstep(0.,6.,q.y);return h+.02*f2(q*2.);}
vec3 pin(int i){vec2 q=i==0?vec2(road(5.4)+.85,5.4):i==1?vec2(road(10.)-2.3,10.):vec2(road(17.)+3.4,17.);return vec3(q.x,hill(q)+.10*(.5+.5*sin(6.2832*(T+float(i)*.33))),q.y);}
float map(vec3 p,out float id){float d=(p.y-hill(p.xz))*.62;id=1.;
  for(int i=0;i<3;i++){vec3 c=pin(i);float k=i==0?.92:i==1?1.12:1.40;vec3 q=(p-c)/k;float b=length(q-vec3(0,1.0,0))-1.1;if(b>.4){put(d,id,(b)*k,0.);continue;}vec3 u=q-vec3(0,1.32,0);u.xz=rot(-.25)*u.xz;float e=smin(length(u*vec3(1,1,1.35))-.44,cone(q*vec3(1,1,1.2),vec3(0,.02,0),vec3(0,1.06,0),.012,.31),.10);e=max(e,-(length(u.xy)-.185))*.72;put(d,id,e*k,2.+float(i));}
  vec3 u=p-vec3(-.98,hill(vec2(-.98,-.6)),-.6);u.xz=rot(-PI*.5-.22)*u.xz;float k;float b=box(u-vec3(-.1,.9,0),vec3(.62,.95,.42),0.);if(b<.2){float e=person(u,vec2(.10,.08),vec2(-.12,.06),vec2(1.26,.50),vec2(.10,.25),.02,k);put(d,id,e*.9,30.+k);put(d,id,box(u-vec3(-.60,1.50,.19),vec3(.010,.150,.075),.010),6.);put(d,id,box(u-vec3(.17,1.22,0),vec3(.085,.22,.145),.07),7.);}else put(d,id,b+.1,0.);
  return d;}
//#include look
vec3 scene(vec2 p){vec3 o=vec3(-1.05,1.95,-4.6);vec3 d=ray(p,o,vec3(.12,1.72,2.),1.42);vec3 L=normalize(vec3(.70,.42,.10));float t=march(o,d,42.);
  if(t<0.){float y=p.y;float sn=length(p-vec2(.50,.235))-.092;float far=.115+.11*(rid(vec2(p.x*1.5+6.,3.))-.5);if(y<far){float a=rid(vec2(p.x*7.+y*7.,y*7.)),b=rid(vec2(p.x*7.+.05+y*7.,y*7.));return ink(.60+.13*(b-a)*7.,0.,.3);}if(sn<0.)return OL[8];return ink(.70+.11*exp(-max(sn,0.)*6.)+.06*smoothstep(.5,.1,y),0.,.42);}
  vec3 q=o+d*t;float id;map(q,id);vec3 n=nor(q);float l=lit(q,n,L,12.),a=occ(q,n,.12),far=smoothstep(9.,34.,t),s=max(dot(n,normalize(vec3(-.5,.4,-.7))),0.);
  if(id==1.){float r=abs(q.x-road(q.z));float w=.42+.05*(f2(q.xz*1.7)-.5);if(r<w&&q.z>-4.)return ink(mix(.46+.40*l,.66,far*.7),1.,.35);float g=step(.60,n2(vec2(q.x*20.,q.z*7.))*.6+n2(vec2(q.x*60.,q.z*14.))*.4);return ink(mix(.13+.42*l+.09*g*(1.-far),.46,far*.8),0.,.38);}
  if(id>30.){float k=id-30.;return k<1.5?ink(.40+.44*l+.14*s,1.,.3):k<2.5?ink(.05+.2*l+.05*s,0.,.3):k<3.5?ink(.44+.42*l+.14*s,0.,.3):k<4.5?ink(.09+.26*l+.08*s,0.,.3):ink(.40+.4*l,1.,.3);}
  if(id==6.)return ink(n.x*n.x+n.z*n.z>.5?.16+.2*l:.3,0.,.3);if(id==7.)return ink(.26+.38*l+.14*s,1.,.3);
  float v=.44+.36*l+.16*s*a;return id==3.?ink(v+.10,0.,.3):ink(v,1.,.3);}
