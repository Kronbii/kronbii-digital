float seg(vec2 p,vec2 a,vec2 b,float r){vec2 pa=p-a,ba=b-a;return length(pa-ba*clamp(dot(pa,ba)/dot(ba,ba),0.,1.))-r;}
// the belt: four wheels' centres, and how far along it we are
float loop_(vec2 p,out float s){vec2 v[4]=vec2[](vec2(-1.18,.52),vec2(1.18,.52),vec2(.86,.215),vec2(-.86,.215));float d=dot(p-v[0],p-v[0]),sg=1.,acc=0.;s=0.;
  for(int i=0,j=3;i<4;j=i,i++){vec2 e=v[j]-v[i],w=p-v[i];float t=clamp(dot(w,e)/dot(e,e),0.,1.);vec2 b=w-e*t;float q=dot(b,b);if(q<d||i==0){d=q;s=float(i)*3.1+t*length(e);}bvec3 c=bvec3(p.y>=v[i].y,p.y<v[j].y,e.x*w.y>e.y*w.x);if(all(c)||all(not(c)))sg*=-1.;}
  return sg*sqrt(d);}
float slab(vec3 p,float z,float th,float d2){return max(d2,abs(abs(p.z)-z)-th);}
float bone(vec2 p,vec2 a,vec2 b,float r0,float r1){float d=cap2(p,a,b,r0,r1);vec2 e=b-a;for(int i=1;i<4;i++){float t=float(i)/4.;d=max(d,-(length(p-a-e*t)-mix(r0,r1,t)*.48));}return d;}
void put(inout float d,inout float id,float e,float k){if(e<d){d=e;id=k;}}
/* the landmine rover: how far its belts have run, how far its arm is turned */
void rover(vec3 p,inout float d,inout float id,float run,float turn){
  vec3 q=vec3(p.xy,abs(p.z)-.60);float s;float lo=loop_(q.xy,s);
  float tread=.022*smoothstep(-.2,.2,sin(s*34.+run));float belt=max(max(lo-.200-tread,-(lo-.150)),abs(q.z)-.17);put(d,id,belt*.8,2.); // 2 rubber
  float cleat=max(max(lo-.215-tread,-(lo-.19)),abs(abs(q.z)-.10)-.045);put(d,id,cleat*.8,2.);
  float wh=1e3;for(int i=0;i<6;i++){vec2 c=i<4?vec2(-.72+.48*float(i),.215):vec2(i==4?-1.18:1.18,.52);float r=i<4?.128:.142;vec2 w=q.xy-c;float a=atan(w.y,w.x),l=length(w);float g=l-r-(i>3?.010*sign(sin(a*14.)):0.);
    float hs=length(vec2(l-r*.60,(fract(a/6.2832*6.+.3)-.5)*6.2832*r*.60/6.))-r*.20;g=max(g,-hs);wh=min(wh,max(g,abs(q.z)-.150));wh=min(wh,max(l-r*.20,abs(q.z)-.162));}put(d,id,wh*.8,3.);        // 3 metal
  put(d,id,box(q-vec3(0,.40,.02),vec3(.98,.085,.02),.01),3.);
  put(d,id,box(p-vec3(0,.52,0),vec3(1.02,.105,.42),.02),4.);              // 4 dark boxes
  put(d,id,box(p-vec3(.02,.785,0),vec3(.98,.016,.46),.006),3.);           // the upper deck, on posts
  vec3 k=vec3(abs(p.x-.02)-.88,p.y-.70,abs(p.z)-.38);put(d,id,cyl(k,.022,.085,.003),3.);
  float fin=box(p-vec3(.60,.935,-.06),vec3(.27,.125,.24),.012);fin=max(fin,-max(p.y>.0?-(p.y-.98):1.,abs(fract((p.x-.6)*17.)-.5)/17.-.012));put(d,id,fin,4.);
  put(d,id,box(p-vec3(.60,.86,.31),vec3(.22,.05,.10),.01),3.);put(d,id,box(p-vec3(.20,.86,-.24),vec3(.09,.055,.13),.008),4.);
  p.xz-=vec2(-.38,0);p.xz=rot(turn)*p.xz;p.xz+=vec2(-.38,0);
  // the arm: turntable, shoulder, two pairs of plates cut from plywood, a gripper
  put(d,id,cyl(p-vec3(-.38,.835,0),.27,.035,.006),5.);put(d,id,cyl(p-vec3(-.38,.885,0),.19,.03,.006),3.);
  vec2 S=vec2(-.36,1.09),E=vec2(-.60,1.79),W=vec2(-1.40,1.735);
  put(d,id,slab(p,.155,.013,min(box2(p.xy-vec2(-.36,1.00),vec2(.115,.12),.02),length(p.xy-S)-.135)),5.);           // 5 plywood
  put(d,id,slab(p,.115,.013,bone(p.xy,S,E,.125,.115)),5.);
  put(d,id,slab(p,.080,.013,bone(p.xy,E,W,.110,.075)),5.);
  put(d,id,box(p-vec3(-.36,1.09,0),vec3(.085,.075,.095),.01),4.);put(d,id,box(p-vec3(E,0),vec3(.075,.085,.066),.01),4.);
  put(d,id,box(p-vec3(-.25,1.16,.24),vec3(.12,.075,.07),.01),4.);
  vec3 c=vec3(p.x,p.y,abs(p.z));put(d,id,max(length(p.xy-S)-.045,abs(p.z)-.185),3.);put(d,id,max(length(p.xy-E)-.04,abs(p.z)-.145),3.);put(d,id,max(length(p.xy-W)-.03,abs(p.z)-.11),3.);
  put(d,id,box(p-vec3(-1.46,1.72,0),vec3(.085,.10,.062),.01),4.);put(d,id,box(p-vec3(-1.50,1.56,0),vec3(.05,.07,.10),.01),5.);
  vec3 g=vec3(abs(p.x+1.50),p.y,p.z);put(d,id,max(min(cap2(g.xy,vec2(.04,1.54),vec2(.155,1.40),.026,.022),cap2(g.xy,vec2(.155,1.40),vec2(.150,1.17),.022,.016)),abs(p.z)-.035),5.);
  // its cables
  float w=1e3;vec3 a0=vec3(.42,1.02,-.05),a1=vec3(.25,1.75,.05),a2=vec3(-.45,2.02,.02),a3=vec3(-.62,1.90,-.02),pr=a0;for(int i=1;i<=12;i++){float t=float(i)/12.,u=1.-t;vec3 z=u*u*u*a0+3.*u*u*t*a1+3.*u*t*t*a2+t*t*t*a3;w=min(w,cap(p,pr,z,.0135));pr=z;}
  a0=vec3(.50,1.03,.10);a1=vec3(.30,1.45,.18);a2=vec3(-.05,1.55,.20);a3=vec3(-.24,1.20,.24);pr=a0;for(int i=1;i<=10;i++){float t=float(i)/10.,u=1.-t;vec3 z=u*u*u*a0+3.*u*u*t*a1+3.*u*t*t*a2+t*t*t*a3;w=min(w,cap(p,pr,z,.0135));pr=z;}
  put(d,id,w,6.);
}
