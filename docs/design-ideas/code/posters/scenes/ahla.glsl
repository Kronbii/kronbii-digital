// the word sails, at the last of the sun
const float HZ=-.085;
float sun(vec2 p){return length(p-vec2(0.,HZ+.020))-.285;}
// the word as it is, never redrawn: its lowest line lies on the water
float say(vec2 p){vec2 u=vec2(p.x/1.20+.5,(p.y-HZ+.016)/(1.20/3.908));if(u.x<0.||u.x>1.||u.y<0.||u.y>1.)return 0.;return textureLod(word,u,0.).a;}
vec3 scene(vec2 p){
  if(say(p)>.5)return vec3(.984,.980,.941);
  if(p.y>HZ){
    float s=sun(p);if(s<0.)return ink(.955-.10*smoothstep(HZ+.17,HZ,p.y),0.,.42);
    // long thin clouds, and the glow round the sun
    float c=f2(vec2(p.x*1.6+3.,p.y*17.));float bank=smoothstep(.50,.58,c+.10*smoothstep(.05,.30,p.y-HZ)-.03)*smoothstep(.02,.07,p.y-HZ)*smoothstep(.50,.30,p.y-HZ);
    float v=.60+.17*exp(-max(s,0.)*4.2)-.20*smoothstep(.02,.52,p.y-HZ);v-=.105*bank;
    return ink(v,1.,.44);}
  vec3 o=vec3(0,2.7,0),d=normalize(vec3(p.x,p.y-HZ,1.32));float ts=-o.y/d.y;vec3 q=o+d*ts;float far=clamp(ts/90.,0.,1.),dn=HZ-p.y;
  vec2 u=vec2(q.x*.42,q.z*1.25);float a=f2(u*vec2(.8,1.1)),b=f2(u*vec2(2.6,3.4)+4.);
  float half_=.285-.50*dn+.02*(a-.5);half_=max(half_,.060);
  float path=smoothstep(half_+.05,half_-.09,abs(p.x));float gl=smoothstep(.47,.56,b*.62+a*.38+.17*path-.16*smoothstep(.0,.42,dn)-.02);
  // the word lies on the water too, broken by it
  vec2 m=vec2(p.x+.030*(b-.5)*(1.+dn*9.),HZ+dn*1.55-.004+.030*(a-.5));float w=say(m)*step(.44,b*.7+a*.3+.05);
  if(w>.5&&dn>.004)return ink(.80-.6*dn,0.,.35);
  if(gl*path>.5)return ink(.80-.75*dn+.06*path,0.,.32);
  float v=.20+.13*(a-.45)+.13*far+.05*step(.58,b);
  float warm=step(.60,b+.20*exp(-dn*13.)-.05-.10*smoothstep(.35,.95,abs(p.x))-.7*smoothstep(.08,.24,dn+.05*(a-.5)));
  return ink(v+.07*warm,warm,.4);}
