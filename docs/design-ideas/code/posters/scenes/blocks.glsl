// a child builds, someone sits by, and a small camera reads the face
//#include kit
//#include people
vec3 cp(vec3 p){p-=vec3(.62,-.28,.05);return p/.70;}
float sw(){return .5-.5*cos(6.2832*T);}
float map(vec3 p,out float id){float d=p.y;id=1.;float k;
  put(d,id,min(box(p-vec3(-.12,.44,0),vec3(.62,.028,.50),.02),min(cyl(vec3(abs(p.x+.12)-.50,p.y-.21,abs(p.z)-.38),.026,.21,.004),1e3)),2.);
  // the child on a stool, reaching out with a block
  vec3 c=cp(p);float b=box(c-vec3(-.15,1.0,0),vec3(.85,.85,.45),0.);float rA=1.02+.20*sw();if(b<.2){float e=person(c,vec2(1.46,1.44),vec2(1.40,1.36),vec2(rA,.42),vec2(.62,.95),-.10,k);put(d,id,e*.70*.9,30.+k);}else put(d,id,(b+.1)*.7,0.);
  put(d,id,box(p-vec3(.66,.24,.05),vec3(.17,.22,.17),.03),3.);
  // the grown-up, on the other side, leaning in
  vec3 g=p-vec3(-1.18,-.33,.26);g.x=-g.x;b=box(g-vec3(-.15,1.0,0),vec3(.85,.85,.45),0.);if(b<.2){float e=person(g,vec2(1.44,1.42),vec2(1.40,1.38),vec2(.55,1.10),vec2(.40,1.25),-.20,k);put(d,id,e*.9,40.+k);}else put(d,id,b+.1,0.);put(d,id,box(p-vec3(-1.24,.28,.26),vec3(.22,.26,.22),.03),3.);
  // what they have built, and the block on its way
  put(d,id,box(p-vec3(-.16,.545,-.05),vec3(.075,.075,.075),.012),4.);vec3 q=p-vec3(-.17,.695,-.045);q.xz=rot(.25)*q.xz;put(d,id,box(q,vec3(.075,.075,.075),.012),5.);q=p-vec3(-.155,.845,-.05);q.xz=rot(-.16)*q.xz;put(d,id,box(q,vec3(.075,.075,.075),.012),6.);
  q=p-vec3(-.165,.995,-.045);q.xz=rot(.32)*q.xz;put(d,id,box(q,vec3(.075,.075,.075),.012),4.);
  put(d,id,box(p-vec3(.16,.545,.26),vec3(.075,.075,.075),.012),6.);q=p-vec3(.20,.545,-.30);q.xz=rot(.5)*q.xz;put(d,id,box(q,vec3(.075,.075,.075),.012),5.);q=p-vec3(-.48,.545,-.24);q.xz=rot(-.4)*q.xz;put(d,id,box(q,vec3(.075,.075,.075),.012),4.);
  // the camera on the table
  put(d,id,cyl(p-vec3(-.44,.49,.20),.055,.012,.004),7.);put(d,id,cyl(p-vec3(-.44,.60,.20),.012,.11,.002),7.);q=p-vec3(-.44,.735,.20);q.xy=rot(-.18)*q.xy;put(d,id,box(q,vec3(.035,.045,.060),.014),7.);put(d,id,max(length(q.yz)-.028,abs(q.x-.040)-.012),8.);
  put(d,id,2.1-p.z,9.);return d;}
//#include look
vec3 scene(vec2 p){vec3 o=vec3(.35,1.30,-4.3),to=vec3(-.16,.74,0);float f=2.0;vec3 d=ray(p,o,to,f);vec3 L=normalize(vec3(-.55,.62,-.50));
  // the frame that has found the face
  {vec3 hd=vec3(.62,-.28,.05)+.70*vec3(-.005,1.590,0.);vec3 w=normalize(to-o),r=normalize(cross(vec3(0,1,0),w)),u=cross(w,r);vec3 v=hd-o;vec2 c=vec2(dot(v,r),dot(v,u))/dot(v,w)*f;vec2 h=vec2(.070,.078),e=abs(p-c)-h;float eg=abs(max(e.x,e.y));vec2 cr=-e;if(eg<.0030&&max(cr.x,cr.y)<.040&&max(cr.x,0.)<.034+step(cr.x,.0032)*1.&&(cr.x<.030||cr.y<.030)&&(cr.x>.0-.004)&&(cr.y>-.004)&&((abs(e.y)<.0032&&cr.x<.030)||(abs(e.x)<.0032&&cr.y<.030)))return OL[8];}
  float t=march(o,d,12.);if(t<0.)return OL[1];vec3 q=o+d*t;float id;map(q,id);vec3 n=nor(q);float l=lit(q,n,L,6.),a=occ(q,n,.12),s=max(dot(n,normalize(vec3(.75,.25,-.5))),0.);
  if(id==9.){vec2 w=q.xy-vec2(-.05,1.50);w.x-=w.y*.32;vec2 e=abs(w)-vec2(1.05,.74);float in_=step(max(e.x,e.y),0.)*step(.034,abs(w.x))*step(.034,abs(w.y+.02));return ink(.40+.28*in_+.04*(f2(q.xy*2.)-.5),0.,.42);}
  if(id==1.){float r=length((q.xz-vec2(-.15,-.1))*vec2(.62,1.));float rg=step(r,1.12)*step(.05,abs(r-1.02));return ink(.22+.32*l+.13*rg,rg*step(1.02,r)*0.,.42);}
  if(id>30.){float k=mod(id,10.);bool ch=id<40.;float w=l+.28*s*a;return k<1.5?ink(.46+.40*w,1.,.3):k<2.5?ink(.05+.20*w,0.,.3):k<3.5?(ch?ink(.34+.42*w,1.,.3):ink(.44+.42*w,0.,.3)):k<4.5?ink((ch?.26:.10)+.30*w,0.,.3):ink(.5+.4*w,0.,.3);}
  if(id==2.){float g=f2(vec2(q.x*3.,q.z*20.));return ink(.36+.42*l+.08*(g-.5)+.08*s*a,1.,.32);}if(id==3.)return ink(.12+.34*l+.10*s*a,0.,.3);if(id==4.)return ink(.44+.42*l+.12*s,1.,.28);if(id==5.)return ink(.62+.34*l+.06*s,0.,.28);if(id==6.)return ink(.16+.34*l+.12*s,0.,.28);if(id==8.)return OL[8];return ink(.06+.34*l+.14*s,0.,.28);}
