// the course's test rig: a beam with a rotor at each end, learning to stay level
//#include kit
float ang(){return .20*sin(6.2832*T+.5);}
vec3 beam(vec3 p){p-=vec3(0,1.72,0);p.xy=rot(ang())*p.xy;return p;}
float map(vec3 p,out float id){float d=p.y+.12;id=1.;put(d,id,box(p-vec3(0,0,0),vec3(1.55,.085,.62),.02),2.);
  vec3 k=vec3(p.x,p.y,abs(p.z)-.20);put(d,id,box(k-vec3(0,.98,0),vec3(.16,.92,.055),.012),2.);
  put(d,id,box(vec3(abs(p.x)-1.12,p.y-.45,p.z),vec3(.085,.40,.085),.012),2.);put(d,id,cyl(vec3(abs(p.x)-1.12,p.y-.90,p.z),.085,.055,.03),3.);
  put(d,id,cyl((p-vec3(0,1.72,0)).xzy,.050,.33,.006),4.);
  vec3 b=beam(p);put(d,id,box(b,vec3(1.62,.036,.055),.008),5.);put(d,id,box(b-vec3(0,.0,0),vec3(.20,.09,.13),.02),6.);put(d,id,box(b-vec3(.02,.115,0),vec3(.12,.02,.09),.005),3.);
  for(int i=0;i<2;i++){float s=i==0?-1.:1.;vec3 q=b-vec3(s*1.55,0,0);put(d,id,box(q-vec3(0,-.06,0),vec3(.10,.05,.08),.01),6.);put(d,id,cyl(q-vec3(0,.11,0),.085,.075,.012),4.);
    float r=length(q.xz);put(d,id,max(abs(r-.70)-.014,abs(q.y-.21)-.060)*.9,5.);vec2 u=q.xz;float sp=min(abs(u.x),abs(u.y))-.010;put(d,id,max(max(sp,abs(q.y-.155)-.012),r-.70),5.);put(d,id,cyl(q-vec3(0,.215,0),.045,.04,.01),4.);}
  // the wire down, and the switch that stops it all
  vec3 pr=vec3(.10,1.70,-.16);for(int i=1;i<=10;i++){float t=float(i)/10.,u=1.-t;vec3 z=u*u*u*vec3(.10,1.70,-.16)+3.*u*u*t*vec3(.40,1.25,-.42)+3.*u*t*t*vec3(.05,.30,-.44)+t*t*t*vec3(-.62,.11,-.36);put(d,id,cap(p,pr,z,.019),7.);pr=z;}
  pr=vec3(-.62,.11,-.36);for(int i=1;i<=6;i++){float t=float(i)/6.;vec3 z=mix(vec3(-.62,.11,-.36),vec3(-1.62,-.02,-.98),t)+vec3(0,.05*sin(t*PI),-.12*sin(t*PI));put(d,id,cap(p,pr,z,.019),7.);pr=z;}
  put(d,id,box(p-vec3(-1.78,.06,-1.05),vec3(.20,.17,.17),.03),8.);put(d,id,cyl(p-vec3(-1.78,.27,-1.05),.105,.045,.03),7.);
  put(d,id,box(p-vec3(.62,.115,-.18),vec3(.20,.025,.12),.006),6.);put(d,id,3.4-p.z,9.);return d;}
//#include look
vec3 scene(vec2 p){vec3 o=vec3(-2.3,2.15,-6.2);vec3 d=ray(p,o,vec3(-.02,1.02,0),1.72);vec3 L=normalize(vec3(-.62,.62,-.46));float t=march(o,d,18.);if(t<0.)return OL[1];
  float td=1e3,sh=0.;{vec3 O2=beam(o),D2=beam(o+d)-O2;float tt=(.215-O2.y)/D2.y;for(int i=0;i<2;i++){vec3 q=O2+D2*tt-vec3(i==0?-1.55:1.55,.215,0);float r=length(q.xz);if(tt>0.&&r<.665){td=tt;float an=atan(q.z,q.x)+(i==0?1.:-1.)*6.2832*T*2.;sh=(.30+.70*pow(abs(sin(an+r*1.6)),3.))*smoothstep(.05,.2,r);}}}
  vec3 q=o+d*t;float id;map(q,id);vec3 n=nor(q);float l=lit(q,n,L,7.),a=occ(q,n,.12),s=max(dot(n,normalize(vec3(.8,.2,-.5))),0.);vec3 c;
  if(id==9.){vec2 w=q.xy-vec2(-.55,2.35);w.x-=w.y*.30;vec2 e=abs(w)-vec2(1.55,1.05);float in_=step(max(e.x,e.y),0.)*step(.045,abs(abs(w.x)-.52))*step(.045,abs(w.y));c=ink(.30+.30*in_+.04*(f2(q.xy)-.5),0.,.42);}
  else if(id==1.)c=ink(.18+.36*l,0.,.45);else if(id==2.){float g=f2(vec2(q.x*2.2+q.z*9.,q.y*2.2)*vec2(2.,2.));c=ink(.32+.44*l+.10*(g-.5)+.10*s*a,1.,.3);}
  else if(id==7.)c=ink(.34+.40*l,1.,.28);else if(id==8.)c=ink(.44+.40*l+.1*s,0.,.3);else if(id==6.)c=ink(.22+.44*l+.14*s*a,0.,.3);else if(id==4.)c=ink(.24+.50*l+.22*s*a,0.,.28);else c=ink(.05+.36*l+.12*s*a,0.,.28);
  if(td<t&&GR<.44*sh)c=ink(id==9.?.16:.62,0.,.3);return c;}
