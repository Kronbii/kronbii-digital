// a crack in concrete, and its measure: a line along it, a point at every fork, a stroke for its width
//#include kit
float pr(){return T<.16?1.-smoothstep(0.,.16,T):smoothstep(.20,.86,T);}
/* the branches: where each starts and ends, how far it wanders; s runs along it, the whole tree from 0 to 1 */
const int NB=6;const vec4 BR[6]=vec4[](vec4(.30,.62,.115,.215),vec4(.115,.215,-.33,-.64),vec4(.115,.215,.50,-.16),vec4(.50,-.16,.94,-.10),vec4(.50,-.16,.62,-.62),vec4(-.10,-.225,-.56,-.10));
const vec4 BI[6]=vec4[](vec4(0,.16,.017,3.),vec4(.16,.86,.021,11.),vec4(.18,.56,.013,23.),vec4(.56,.90,.007,37.),vec4(.56,.92,.009,51.),vec4(.42,.78,.006,67.));
vec2 at(int b,float s){vec2 a=BR[b].xy,e=BR[b].zw;vec2 d=e-a,n=normalize(vec2(-d.y,d.x));float w=length(d);float k=BI[b].w;float o=(n2(vec2(s*5.*w+k,k))-.5)*.20+(n2(vec2(s*15.*w+k*3.,k+4.))-.5)*.075+(n2(vec2(s*44.*w+k*7.,k+8.))-.5)*.024;return a+d*s+n*o*smoothstep(0.,.10,s)*smoothstep(1.,.88,s)*min(1.,w*1.4);}
float wide(int b,float s){return BI[b].z*(.45+.9*n2(vec2(s*9.+BI[b].w,2.)))*mix(1.,.35,s*step(2.,float(b)))*(b==1?1.-.45*s:1.);}
/* nearest place on the cracks: how far, on which, where along it */
vec3 near(vec2 p){vec3 r=vec3(1e3,0,0);for(int b=0;b<NB;b++){vec2 q=at(b,0.);for(int i=1;i<=46;i++){float s=float(i)/46.;vec2 e=at(b,s);vec2 pa=p-q,ba=e-q;float h=clamp(dot(pa,ba)/dot(ba,ba),0.,1.);float d=length(pa-ba*h);if(d<r.x)r=vec3(d,float(b),(float(i)-1.+h)/46.);q=e;}}return r;}
float hgt(vec2 p){float h=.018*f2(p*3.)+.010*f2(p*11.);vec2 c=floor(p*13.),f=fract(p*13.);for(int i=0;i<9;i++){vec2 g=vec2(i%3-1,i/3-1);float k=h1(c+g+3.);if(k>.80){vec2 a=vec2(h1(c+g+7.),h1(c+g+9.));float r=.05+.16*pow(h1(c+g+1.),3.);h-=.010*smoothstep(r,r*.45,length(f-g-a));}}return h;}
vec3 scene(vec2 p){vec3 r=near(p);int b=int(r.y);float w=wide(b,r.z);float e=.0016;vec2 g=vec2(hgt(p+vec2(e,0))-hgt(p-vec2(e,0)),hgt(p+vec2(0,e))-hgt(p-vec2(0,e)))/(2.*e);
  // the lips of the crack take the light too
  float ed=smoothstep(w*2.6,w*.8,r.x);vec2 q=p+vec2(.004,0);float gx=(near(q).x-r.x)/.004,gy=(near(p+vec2(0,.004)).x-r.x)/.004;g+=vec2(gx,gy)*ed*.9*step(w*.7,r.x);
  float l=dot(normalize(vec3(-g*1.5,1.)),normalize(vec3(-.55,.55,.62)));float v=.60*l+.07-.10*length(p-vec2(-.4,.3))*.6;float along=mix(BI[b].x,BI[b].y,r.z);float P=pr()*1.02;
  if(r.x<w*.72){v=.03+.05*(r.x/w);}
  // the measure
  if(along<P){float ln=.0034;if(r.x<ln)return AM[6];float st=.0;float N=b<2?17.:13.;float k=fract(r.z*N);vec2 a=at(b,(floor(r.z*N)+.5)/N),dv=normalize(at(b,(floor(r.z*N)+.62)/N)-at(b,(floor(r.z*N)+.38)/N));vec2 m=p-a;float al=dot(m,dv),ac=dot(m,vec2(-dv.y,dv.x));float hw=wide(b,(floor(r.z*N)+.5)/N)*.72+.016;if(abs(al)<.0020&&abs(ac)<hw)return AM[7];}
  vec2 F[6]=vec2[](BR[0].xy,BR[1].xy,BR[2].zw,BR[3].zw,BR[4].zw,BR[5].xy);float fa[6]=float[](0.,.16,.56,.90,.92,.42);for(int i=1;i<6;i++){vec2 c=i==5?at(1,.475):F[i];float z=length(p-c);if(fa[i]<P){if(z<.0165&&z>.0105)return OL[8];if(z<=.0105)return AM[5];}}
  return ink(clamp(v,.02,.93),0.,.44);}
