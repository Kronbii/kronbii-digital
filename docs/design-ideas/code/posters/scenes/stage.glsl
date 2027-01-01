// a small hall: somebody signs on a low stage, in one lamp, between two curtains
//#include kit
//#include people
const vec3 AT=vec3(.170,-.056,0);const float Z=.155;
float map(vec3 p,out float id){vec3 q=(p-AT)/Z;q=vec3(q.z,q.y,q.x);/* towards us */q.xz=rot(-.42)*q.xz;float k;float d=person(q,vec2(.06,.05),vec2(-.10,.02),vec2(.62,1.75),vec2(.95,1.35),.03,k);id=k;return d*Z*.7;}
//#include look
vec3 cut(float v,float warm){const vec3 o[6]=vec3[](OL[0],OL[1],OL[2],OL[3],OL[4],OL[5]);const vec3 a[6]=vec3[](AM[0],AM[1],AM[2],AM[4],AM[5],AM[6]);float x=clamp(v,0.,.999)*6.-.5;float i=floor(x),f=x-i;float s=smoothstep(.40,.60,f);int k=clamp(int(i+step(GR,s*1.02-.01)),0,5);return mix(o[k],a[k],step(.5,warm));}
vec3 scene(vec2 p){
  float fl=-.040;/* the edge of the stage */float w=.010*(n2(p*vec2(9.,9.))-.5);
  // the lamp: a round of light on the wall, a flatter one on the boards
  float r=length((p-vec2(.175,.085))*vec2(1.,1.02))+w*.6;float lt=1.-smoothstep(.262,.274,r+.008*(GR-.5));
  float v=.30+.38*lt;
  if(p.y<fl){float rb=length((p-vec2(.175,fl))*vec2(1.,3.5))+w*.6;v=.235+.47*(1.-smoothstep(.226,.238,rb+.008*(GR-.5)));v-=.05*step(.93,fract(p.x*9.+.5*(p.y-fl)*(p.x-.17)*40.));/* boards */
    /* the shadow, from the shoes to the right */vec2 sq=p-AT.xy-vec2(.016,-.0005);sq.y+=.10*sq.x;if(length(sq/vec2(.050,.0085))<1.)v=.22;}
  if(p.y<-.118)v=.10+.05*step(-.126,p.y);/* the front of the stage */
  // curtains, pulled to the sides, never quite the same
  for(int s=0;s<2;s++){float e=s==0?-.47:.655;float dir=s==0?1.:-1.;float u=(p.x-e)*dir;float hang=.030*pow(clamp((p.y+.12)/.62,0.,1.),1.6);u-=hang;if(u<0.&&p.y>-.118){float a=u*46.+1.3*sin(u*17.+float(s)*4.)+.10*sin(p.y*3.+u*9.);v=.20+.13*sin(a)+.05*sin(a*2.3+1.);v=max(v,.05);}}
  vec3 c=cut(v,0.);
  vec3 o=vec3(p,-3.),d=vec3(0,0,1);if(abs(p.x-AT.x)<.16&&p.y>AT.y-.03&&p.y<AT.y+.32){float t=march(o,d,6.);if(t>0.){vec3 q=o+d*t;float id;map(q,id);vec3 n=nor(q);float l=max(dot(n,normalize(vec3(-.45,.75,-.5))),0.);
    c=id==1.?cut(.42+.45*l,1.):id==2.?cut(.05+.2*l,1.):id==3.?cut(.10+.30*l,0.):id==4.?cut(.06+.16*l,1.):cut(.05,0.);}}
  return c;}
