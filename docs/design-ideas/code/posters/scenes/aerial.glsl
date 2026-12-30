// a town from above: coarse as it was taken, and sharp under the glass
float rd(vec2 q){float a=abs(fract(q.x/5.2+.05*sin(q.y*.35))-.5)*5.2,b=abs(fract(q.y/3.9+.04*sin(q.x*.3))-.5)*3.9;float av=abs(q.y*.86+q.x*.50-1.0-.5*sin(q.x*.22))-.62;return min(min(a-.30,b-.24),av);}
/* what stands at a place: its height, and which one it is; 0 is the ground */
vec2 bld(vec2 q){if(rd(q)<.16)return vec2(0);vec2 g=vec2(1.30,.975);vec2 c=floor(q/g),f=fract(q/g)-.5;float r=h1(c+11.);vec2 s=vec2(.36+.09*h1(c+3.),.35+.09*h1(c+5.));if(r<.16)return vec2(0);vec2 e=abs(f)-s;if(max(e.x,e.y)>0.)return vec2(0);if(r>.86&&f.x*f.y>0.)return vec2(0);
  vec2 cor=(c+.5)*g;if(rd(cor)<.10)return vec2(0);return vec2(.28+.95*pow(h1(c+7.),2.),h1(c+13.)+.001);}
float tree(vec2 q){vec2 g=q*1.75;vec2 c=floor(g);float d=1.;for(int i=0;i<9;i++){vec2 o=c+vec2(i%3-1,i/3-1);if(h1(o+21.)>.44)continue;vec2 a=o+.5+.4*(vec2(h1(o+2.),h1(o+4.))-.5);d=min(d,length(g-a)-(.20+.22*h1(o+6.)));}return d/1.75;}
vec3 town(vec2 p,out float w){ // straight down, leaning a little so that walls show
  vec2 q0=p*11.5;q0=rot(.24)*q0;vec2 lean=vec2(-.10,.34),sun=normalize(vec2(-.75,.62));float H=0.;vec2 hit=q0;vec2 b=vec2(0);
  for(int i=0;i<44;i++){float h=1.30*(1.-float(i)/44.);vec2 q=q0-lean*h;vec2 k=bld(q);if(k.x>=h){H=h;hit=q;b=k;break;}}
  float sh=1.;for(int i=1;i<26;i++){float h=H+float(i)*.052;vec2 k=bld(hit+sun*(h-H)*1.05);if(k.x>h){sh=0.;break;}}
  w=0.;if(H>0.){bool roof=H>b.x-.034;if(roof){vec2 g=vec2(1.30,.975);vec2 f=abs(fract(hit/g)-.5);float tile=step(.40,b.y);w=tile;float pz=tile>.5?step(0.,fract(hit.y/.975)-.5)*.13:0.;float bx=step(max(abs(fract(hit.x/.36)-.5),abs(fract(hit.y/.36)-.5)),.13)*step(.6,h1(floor(hit/.36)+3.));return vec3((tile>.5?.46+pz:.56+.12*b.y)*(sh*.55+.45)+.12*sh-.16*bx,0,0);}
    return vec3(.22+.05*step(.5,fract(H*7.)),0,0);}
  float r=rd(hit);if(r<0.){float av=abs(hit.y*.86+hit.x*.50-1.0-.5*sin(hit.x*.22));float ln=step(abs(av),.018)*step(fract((hit.x-hit.y*.5)*1.1),.5);return vec3((.30+.10*sh)+.42*ln*sh,0,0);}
  float t=tree(hit),ts=tree(hit+sun*.16);if(t<0.)return vec3(.15+.24*sh*smoothstep(-.02,-.16,t+.10*dot(normalize(hit+.001),sun)*0.)+.08*n2(hit*9.),0,0);if(ts<0.)sh=0.;return vec3(.34+.17*sh+.05*(f2(hit*2.4)-.5),0,0);}
vec3 scene(vec2 p){vec2 c=vec2(.02+.20*sin(6.2832*T),-.01+.085*sin(12.5664*T));float R=.285;float r=length(p-c);float w;
  if(r<R){vec3 v=town(p,w);return ink(v.x,w,.32);}if(r<R+.011)return OL[8];
  float k=.0305;vec2 q=(floor(p/k)+.5)*k;float sm=smoothstep(R+.075,R+.011,length(p-c-vec2(.016,-.022)));float a=0.,m=0.;for(int i=0;i<5;i++){vec2 o=i==0?vec2(0):i==1?vec2(1,1):i==2?vec2(-1,1):i==3?vec2(1,-1):vec2(-1,-1);float z;a+=town(q+o*k*.27,z).x*.2;m+=z*.2;}
  return ink(a*.92+.02-.13*sm,step(.78,m),.26);}
