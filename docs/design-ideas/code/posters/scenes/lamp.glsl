// one round of light on a plain wall, behind a hand
//#include kit
vec3 scene(vec2 p){float w=.008*(n2(p*7.)-.5);float r=length((p-vec2(.30,.02))*vec2(1.,1.015))+w;float a=1.-smoothstep(.395,.405,r+.009*(GR-.5));float g=step(.994,h1(floor(GP*.9)));return mix(OL[2],OL[3]+vec3(.045,.05,.03),a)*(1.-.10*g);}
