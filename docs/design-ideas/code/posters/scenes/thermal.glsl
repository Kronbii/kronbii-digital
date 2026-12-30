// a street at night, seen by its heat: coarse as the sensor gives it, and sharp
//#include people
void put(inout float d,inout float id,float e,float k){if(e<d){d=e;id=k;}}
void car(vec3 p,inout float d,inout float id,float van){ // its front towards us (-z)
  float w=.86;float b=box(p-vec3(0,.62,0),vec3(w,.36,2.05),.16);vec3 c=p-vec3(0,van>.5?1.28:1.13,van>.5?.35:.25);c.x*=1.+.28*max(c.y+.3,0.);float cb=box(c,vec3(.74,van>.5?.56:.40,van>.5?1.62:1.05),.16);b=smin(b,cb,.06);put(d,id,b,2.);
  vec3 k=vec3(abs(p.x)-.80,p.y-.33,abs(p.z)-1.25);float wh=max(length(k.yz)-.33,abs(k.x)-.12);put(d,id,wh,3.);
  put(d,id,box(p-vec3(0,.50,-2.05),vec3(.46,.13,.04),.02),4.);put(d,id,box(vec3(abs(p.x)-.62,p.y-.70,p.z+2.02),vec3(.15,.075,.06),.03),5.);}
float map(vec3 p,out float id){float d=p.y;id=1.;put(d,id,max(box(p-vec3(5.2,.0,10.),vec3(2.4,.13,40.),.03),0.*p.x),6.);put(d,id,box(p-vec3(-6.4,.0,10.),vec3(2.4,.13,40.),.03),6.);
  car(p-vec3(-.75+.0,0,.6),d,id,1.);car(p-vec3(-3.05,0,6.6),d,id,0.);car(p-vec3(-2.6,0,13.6),d,id,0.);car(p-vec3(1.55,0,16.),d,id,0.);
  // along the street
  float bl=box(p-vec3(9.6,3.4,16.),vec3(2.6,3.4,14.),.02);put(d,id,bl,7.);put(d,id,box(p-vec3(-10.4,2.6,20.),vec3(2.8,2.6,15.),.02),7.);
  put(d,id,cyl(p-vec3(3.55,2.3,3.2),.055,2.3,.01),8.);put(d,id,box(p-vec3(3.1,4.45,3.2),vec3(.55,.05,.07),.02),8.);put(d,id,box(p-vec3(2.62,4.30,3.2),vec3(.16,.28,.13),.03),9.);
  float s=.32*sin(6.2832*T);vec3 a=p-vec3(4.35,.13,4.1);a.xz=rot(1.9)*a.xz;float pr=1e3;if(length(a-vec3(0,.9,0))<1.15)pr=person(a,vec2(s,.2),vec2(-s,.2),vec2(-s,.3),vec2(s,.3),.03);else pr=length(a-vec3(0,.9,0))-1.0;put(d,id,pr,10.);
  a=p-vec3(4.95,.13,4.5);a.xz=rot(1.9)*a.xz;if(length(a-vec3(0,.9,0))<1.15)pr=person(a/.97,vec2(-s,.2),vec2(s,.2),vec2(s,.3),vec2(-s,.3),.03)*.97;else pr=length(a-vec3(0,.9,0))-1.0;put(d,id,pr,10.);
  return d;}
float map(vec3 p){float i;return map(p,i);}
vec3 nor(vec3 p){vec2 e=vec2(.002,0);return normalize(vec3(map(p+e.xyy)-map(p-e.xyy),map(p+e.yxy)-map(p-e.yxy),map(p+e.yyx)-map(p-e.yyx)));}
float march(vec3 o,vec3 d,float far){float t=.02;for(int i=0;i<120;i++){float s=map(o+d*t);if(s<.0010*(1.+t*.1))return t;t+=s*.86;if(t>far)break;}return -1.;}
// how warm a point of the picture is, 0 to 1
float heat(vec2 p){vec3 o=vec3(.35,1.55,-7.2),to=vec3(.32,1.30,0),f=normalize(to-o),r=normalize(cross(vec3(0,1,0),f)),u=cross(f,r);vec3 d=normalize(r*p.x+u*(p.y+.015)+f*1.42);float t=march(o,d,60.);
  if(t<0.)return .10+.07*exp(-abs(p.y-.02)*7.);vec3 q=o+d*t;float id;map(q,id);vec3 n=nor(q);float fr=max(-n.z,0.),up=max(n.y,0.),far=smoothstep(4.,42.,t);
  float h;if(id==1.){h=.60-.26*smoothstep(4.,26.,t);float ex=min(min(length((q.xz-vec2(-.75,.6))*vec2(1.,.45)),length((q.xz-vec2(-3.05,6.6))*vec2(1.,.45))),length((q.xz-vec2(-2.6,13.6))*vec2(1.,.45)));h+=.20*smoothstep(1.5,.3,ex);h+=.05*(f2(q.xz*vec2(2.2,.5))-.5);}
  else if(id==6.)h=.33+.06*(f2(q.xz)-.5)-.10*far;else if(id==7.){vec2 w=fract(vec2(n.x*n.x>.5?q.z*.42:q.x*.6,q.y*.62))-.5;h=.21+.16*step(max(abs(w.x)-.02,abs(w.y)),.24)*step(.45,h1(floor(vec2(q.z*.42,q.y*.62))+3.));}
  else if(id==2.){vec3 z=q;h=.55+.16*fr-.10*up;bool gl=q.y>(1.02)&&abs(n.y)<.72;if(gl)h=.13+.05*up;h+=.10*smoothstep(1.,.3,q.y)*fr;}
  else if(id==3.)h=.90;else if(id==4.)h=.93;else if(id==5.)h=.99;else if(id==9.)h=.74;else if(id==8.)h=.24;else h=.80+.14*fr+.05*up;
  return h;}
vec3 print_(float h,float g){float w=step(.40,h);return ink(w>.5?.18+.80*(h-.40)/.60:.04+.95*h,w,.34);}
vec3 scene(vec2 p){
  float x=-.29+.40*sin(6.2832*T);
  if(abs(p.x-x)<.0034)return OL[8];
  if(p.x<x){float c=.034;vec2 k=(floor(p/c)+.5)*c;return print_(heat(k)*.92+.03*(h1(floor(p/c))-.5)+.02,0.);}
  return print_(heat(p),0.);}
