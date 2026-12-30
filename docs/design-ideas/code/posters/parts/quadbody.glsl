/* the 5-inch quad without its propellers, its nose to -x */
#define AR 1.42
void quadbody(vec3 p,inout float d,inout float id){float e;
  e=box(p,vec3(.36,.022,.13),.02);if(e<d){d=e;id=1.;}e=box(p-vec3(0,.20,0),vec3(.38,.016,.12),.02);if(e<d){d=e;id=1.;}
  vec3 k=vec3(abs(p.x)-.30,p.y-.10,abs(p.z)-.09);e=cyl(k,.014,.10,.002);if(e<d){d=e;id=2.;}
  e=box(p-vec3(-.02,.10,0),vec3(.17,.055,.10),.01);if(e<d){d=e;id=3.;}
  e=box(p-vec3(.0,.315,0),vec3(.30,.095,.125),.03);if(e<d){d=e;id=4.;}e=box(p-vec3(-.02,.315,0),vec3(.075,.105,.135),.02);if(e<d){d=e;id=1.;}
  vec3 c=p-vec3(-.43,.13,0);c.xy=rot(-.4)*c.xy;e=box(c,vec3(.055,.065,.065),.012);if(e<d){d=e;id=1.;}e=length(c-vec3(-.075,0,0))-.040;if(e<d){d=e;id=5.;}
  e=min(cap(p,vec3(.36,.22,.05),vec3(.56,.52,.16),.011),cap(p,vec3(.36,.22,-.05),vec3(.56,.52,-.16),.011));if(e<d){d=e;id=1.;}
  // four arms, four motors, three propellers
  for(int i=0;i<4;i++){float a=.7854+1.5708*float(i);vec3 m=vec3(cos(a),0,sin(a))*AR*.80;vec3 q=p;vec2 dir=vec2(cos(a),sin(a));float al=dot(q.xz,dir),ac=dot(q.xz,vec2(-dir.y,dir.x));e=box(vec3(al-.56,q.y,ac),vec3(.60,.026,mix(.075,.055,clamp(al,0.,1.))),.012);if(e<d){d=e;id=1.;}
    e=cyl(q-m-vec3(0,.085,0),.105,.075,.012);if(e<d){d=e;id=2.;}}
}
