// one, two, three fingers: letters, read by the phone in front of them
//#include kit
float up(int k){float s=sin(6.2832*T);return k==0?1.:k==1?smoothstep(-.35,.15,s):k==2?smoothstep(.45,.85,s):0.;}
const float BX[4]=float[](-.215,-.072,.070,.200);const float LN[4]=float[](.74,.82,.76,.60);
/* a joint of a finger: 0 the knuckle, 3 the tip; straight up, or folded onto the palm */
vec3 joint(int f,int j){float x=BX[f],u=f==3?0.:up(f);float L=LN[f];vec3 a=vec3(x,.46-.05*abs(float(f)-1.2),0);if(j==0)return a;float t1=mix(1.35,.04,u),t2=mix(3.05,.10,u),t3=mix(4.35,.14,u);float sp=(float(f)-1.3)*.055*u;vec3 b=a+L*.46*vec3(sin(sp),cos(t1),-sin(t1));if(j==1)return b;vec3 c=b+L*.31*vec3(sin(sp),cos(t2),-sin(t2));if(j==2)return c;return c+L*.23*vec3(sin(sp),cos(t3),-sin(t3));}
vec3 thumb(int j){return j==0?vec3(-.26,-.12,-.05):j==1?vec3(-.36,.12,-.16):j==2?vec3(-.18,.29,-.33):vec3(.02,.31,-.36);}
const vec3 HO=vec3(.56,1.04,.25);
vec3 hl(vec3 p){p-=HO;p.xz=rot(-.28)*p.xz;return p;}
float hand(vec3 p){float d=box(p-vec3(-.005,.13,.01),vec3(.285,.36,.115),.11);d=smin(d,cone(p,vec3(-.01,-.18,.02),vec3(.05,-.95,.08),.165,.185),.12);d=smin(d,cone(p,vec3(-.16,-.10,-.05),vec3(-.24,.02,-.09),.12,.10),.08);
  for(int f=0;f<4;f++){vec3 a=joint(f,0),b=joint(f,1),c=joint(f,2),e=joint(f,3);float g=cone(p,a,b,.080,.070);g=smin(g,cone(p,b,c,.070,.062),.012);g=smin(g,cone(p,c,e,.062,.050),.010);d=smin(d,g,.030);}
  float g=cone(p,thumb(0),thumb(1),.095,.082);g=smin(g,cone(p,thumb(1),thumb(2),.080,.070),.015);g=smin(g,cone(p,thumb(2),thumb(3),.070,.056),.012);return smin(d,g,.045);}
const vec3 PO=vec3(-.82,.98,-.55);
vec3 pl(vec3 p){p-=PO;p.xz=rot(-.46)*p.xz;p.yz=rot(-.16)*p.yz;return p;}
float map(vec3 p,out float id){float d=1e3;id=0.;put(d,id,p.y,1.);put(d,id,2.6-p.z,9.);vec3 h=hl(p);float b=box(h-vec3(0,.2,-.05),vec3(.62,1.35,.62),0.);if(b<.2){float e=hand(h);put(d,id,e*.92,2.);put(d,id,max(e-.045,h.y+.62)*.9,3.);}else put(d,id,b+.1,0.);
  vec3 q=pl(p);put(d,id,box(q,vec3(.43,.88,.045),.045),4.);put(d,id,box(q-vec3(0,.0,-.046),vec3(.395,.835,.004),.002),5.);put(d,id,box(p-vec3(-.80,.06,-.46),vec3(.30,.06,.22),.03),6.);return d;}
//#include look
float sg(vec2 p,vec2 a,vec2 b){vec2 pa=p-a,ba=b-a;return length(pa-ba*clamp(dot(pa,ba)/dot(ba,ba),0.,1.));}
vec3 scene(vec2 p){vec3 o=vec3(-.15,1.48,-5.2);vec3 d=ray(p,o,vec3(-.10,1.18,0),1.86);vec3 L=normalize(vec3(-.62,.55,-.55));float t=march(o,d,12.);if(t<0.)return OL[1];vec3 q=o+d*t;float id;map(q,id);vec3 n=nor(q);float l=lit(q,n,L,5.),a=occ(q,n,.12),s=max(dot(n,normalize(vec3(.8,.1,-.45))),0.);
  if(id==9.)return ink(.56-.26*smoothstep(.05,1.05,length(p-vec2(.10,.20)))-.10*(1.-step(.02,l)),0.,.45);if(id==1.)return ink(.22+.34*l,0.,.42);
  if(id==2.)return ink(.32+.44*l+.16*s*a+.06*a,1.,.36);if(id==3.)return ink(.12+.34*l+.10*s*a,0.,.32);if(id==6.)return ink(.22+.4*l,1.,.3);
  if(id==5.){// what the phone sees, and what it makes of it: 21 points
    vec3 u=pl(q);vec2 v=u.xy/.70-vec2(0,-.20);vec3 e=vec3(v.x,v.y,-1.9);float tt=0.;bool hit=false;vec3 z;for(int i=0;i<70;i++){z=e+vec3(0,0,1)*tt;float k=hand(z);if(k<.004){hit=true;break;}tt+=k*.9;if(tt>3.)break;}
    vec3 c=ink(.10+.05*step(.5,fract(u.y*2.)),0.,.3);if(hit)c=ink(.26,0.,.3);float ln=1e3,dt=1e3;vec2 w=vec2(-.01,-.20);dt=min(dt,length(v-w));
    for(int f=0;f<4;f++){vec2 pr=w;for(int j=0;j<4;j++){vec2 k=joint(f,j).xy;ln=min(ln,sg(v,pr,k));dt=min(dt,length(v-k));pr=k;}}vec2 pr=w;for(int j=0;j<4;j++){vec2 k=thumb(j).xy;ln=min(ln,sg(v,pr,k));dt=min(dt,length(v-k));pr=k;}
    if(ln<.012)c=OL[6];if(dt<.030)c=AM[6];vec2 bx=abs(v-vec2(-.04,.42))-vec2(.42,.80);float eg=max(bx.x,bx.y);if(abs(eg)<.010&&min(-bx.x,-bx.y)<.5&&(abs(bx.x)<.16||abs(bx.y)<.16)&&max(-bx.x,-bx.y)<.16+.0)c=OL[7];return c;}
  return ink(.05+.30*l+.16*s*a,0.,.28);}
