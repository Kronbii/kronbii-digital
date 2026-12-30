import { SIGNATURE } from '../signature-strokes'

/** One picture over the whole screen, drawn by a fragment shader that knows my signature. */
export interface Screen {
  /** seconds, pointer in pixels, whether it may move */
  draw: (t: number, x: number, y: number, k?: [number, number]) => void
  size: () => void
  end: () => void
}

/**
 * The signature on a sheet: crisp in red, a little soft in green, very soft in
 * blue. It is as I wrote it; only its place and size change.
 */
function sheet() {
  const [w, h] = [2048, 640]
  const pad = 96
  const k = (w - 2 * pad) / SIGNATURE.wide
  const shape = (blur: number) => {
    const c = document.createElement('canvas')
    c.width = w
    c.height = h
    const g = c.getContext('2d', { willReadFrequently: true })!
    g.filter = blur ? `blur(${blur}px)` : 'none'
    g.translate(pad, (h - SIGNATURE.high * k) / 2)
    g.scale(k, k)
    g.fillStyle = '#fff'
    for (const s of SIGNATURE.strokes) g.fill(new Path2D(s.d))
    return g.getImageData(0, 0, w, h).data
  }
  const [a, b, c] = [shape(0), shape(5), shape(26)]
  const out = new Uint8Array(w * h * 4)
  for (let i = 0; i < w * h; i++) {
    out[i * 4] = a[i * 4 + 3]
    out[i * 4 + 1] = b[i * 4 + 3]
    out[i * 4 + 2] = c[i * 4 + 3]
    out[i * 4 + 3] = 255
  }
  return { data: out, w, h, ratio: h / w, inset: pad / w }
}

const VERT = `#version 300 es
in vec2 a;out vec2 p;void main(){p=vec2(a.x*.5+.5,.5-a.y*.5);gl_Position=vec4(a,0,1);}`
/** q: the pixel; s(): the signature there */
const HEAD = `#version 300 es
precision highp float;in vec2 p;out vec4 O;uniform sampler2D tex;uniform vec2 r,m;uniform vec4 box;uniform float t,port;uniform vec3 bg,sage,ink,leaf,amber;
float h(vec2 q){q=fract(q*vec2(123.34,456.21));q+=dot(q,q+45.32);return fract(q.x*q.y);}
float ns(vec2 q){vec2 i=floor(q),f=fract(q);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y);}
vec3 s(vec2 q){vec2 u=(q-box.xy)/box.zw;return u.x<0.||u.y<0.||u.x>1.||u.y>1.?vec3(0.):texture(tex,u).rgb;}
`
const colour = (v: string) => {
  const m = v.trim().match(/^#(..)(..)(..)$/)
  return m ? m.slice(1).map((x) => parseInt(x, 16) / 255) : [0, 0, 0]
}

export function screen(
  cv: HTMLCanvasElement,
  main: string,
  place: (w: number, h: number) => [x: number, y: number, width: number],
  sharp = 2
): Screen | null {
  const gl = cv.getContext('webgl2', {
    antialias: false,
    powerPreference: 'low-power',
  })
  if (!gl) return null
  const make = (type: number, src: string) => {
    const q = gl.createShader(type)!
    gl.shaderSource(q, src)
    gl.compileShader(q)
    if (!gl.getShaderParameter(q, gl.COMPILE_STATUS))
      console.error(gl.getShaderInfoLog(q))
    return q
  }
  const pr = gl.createProgram()!
  gl.attachShader(pr, make(gl.VERTEX_SHADER, VERT))
  gl.attachShader(pr, make(gl.FRAGMENT_SHADER, HEAD + main))
  gl.linkProgram(pr)
  gl.useProgram(pr)
  gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer())
  gl.bufferData(
    gl.ARRAY_BUFFER,
    new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]),
    gl.STATIC_DRAW
  )
  const at = gl.getAttribLocation(pr, 'a')
  gl.enableVertexAttribArray(at)
  gl.vertexAttribPointer(at, 2, gl.FLOAT, false, 0, 0)
  const un = (n: string) => gl.getUniformLocation(pr, n)
  const q = sheet()
  gl.bindTexture(gl.TEXTURE_2D, gl.createTexture())
  gl.texImage2D(
    gl.TEXTURE_2D,
    0,
    gl.RGBA,
    q.w,
    q.h,
    0,
    gl.RGBA,
    gl.UNSIGNED_BYTE,
    q.data
  )
  gl.generateMipmap(gl.TEXTURE_2D)
  gl.texParameteri(
    gl.TEXTURE_2D,
    gl.TEXTURE_MIN_FILTER,
    gl.LINEAR_MIPMAP_LINEAR
  )
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE)
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE)
  let [W, H] = [0, 0]
  const paint = () => {
    const c = getComputedStyle(cv)
    for (const [n, v] of [
      ['bg', '--bg'],
      ['sage', '--sage'],
      ['ink', '--ink'],
      ['leaf', '--leaf'],
      ['amber', '--amber'],
    ]) {
      const [x, y, z] = colour(c.getPropertyValue(v))
      gl.uniform3f(un(n), x, y, z)
    }
  }
  const mo = new MutationObserver(paint)
  mo.observe(document.documentElement, {
    attributes: true,
    attributeFilter: ['data-theme'],
  })
  return {
    size() {
      W = cv.clientWidth
      H = cv.clientHeight
      const d = Math.min(sharp, devicePixelRatio)
      cv.width = W * d
      cv.height = H * d
      gl.viewport(0, 0, cv.width, cv.height)
      const [x, y, w] = place(W, H)
      // the sheet has room around the strokes for the soft copies
      const full = w / (1 - 2 * q.inset)
      const high = full * q.ratio
      gl.uniform4f(un('box'), x - full * q.inset, y - high / 2, full, high)
      gl.uniform2f(un('r'), W, H)
      gl.uniform1f(un('port'), W / H < 0.9 ? 1 : 0)
      paint()
    },
    draw(t, x, y, k) {
      gl.uniform1f(un('t'), t)
      if (k) gl.uniform2f(un('k'), k[0], k[1])
      gl.uniform2f(un('m'), x, y)
      gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4)
    },
    end() {
      mo.disconnect()
      setTimeout(() => {
        if (!cv.isConnected)
          gl.getExtension('WEBGL_lose_context')?.loseContext()
      }, 500)
    },
  }
}

/** The signature woven out of fine lines: they rise and thicken where the pen went. */
export const LINES = `void main(){vec2 q=p*r;float sp=clamp(r.y/50.,11.,19.);
 float go=smoothstep(0.,1.,clamp((t-.3)/2.6,0.,1.));float x=(q.x-box.x)/box.z;float on=smoothstep(1.02-go*1.25,1.02-go*1.25+.2,x);
 vec3 g=s(q);vec2 dm=q-m;float bump=exp(-dot(dm,dm)/(2.*110.*110.));
 float y=q.y+(g.b*2.1+g.g*.35)*sp*1.7*on+bump*sp*1.7+3.2*sin(q.x*.0043+t*.22+q.y*.004)+2.*sin(q.x*.0102-t*.16+q.y*.011);
 float ph=y/sp,d=abs(fract(ph)-.5)*sp;float k=s(q+vec2(0.,(fract(ph)-.5)*0.)).r*on;
 float w=mix(.6+.5*bump+.5*g.b*on,sp*.355,smoothstep(.15,.85,k));float a=1.-smoothstep(w-.7,w+.7,d);
 float far=.42+.34*smoothstep(.0,.6,g.b*on)+.4*bump;far*=mix(1.,.45,smoothstep(.62,.95,p.y));
 vec3 line=mix(mix(bg,sage,far),ink,smoothstep(.2,.8,k));
 float kl=s(q-vec2(3.,0.)).r*on,kr=s(q+vec2(3.,0.)).r*on;line=mix(line,amber,clamp(kl-k,0.,1.)*.9);line=mix(line,leaf,clamp(kr-k,0.,1.)*.9);float side=max(clamp(kl-k,0.,1.),clamp(kr-k,0.,1.));
 vec3 c=mix(bg,line,max(a,side*.8));O=vec4(c,1.);}`

/** The signature let into a plate of dark metal; the light is where the mouse is. */
export const PLATE = `float hgt(vec2 q){vec3 g=s(q);return g.g;}
void main(){vec2 q=p*r;float lt=smoothstep(0.,1.6,t);vec2 l=m;
 vec2 e=vec2(1.2,0.);vec2 gr=vec2(hgt(q+e)-hgt(q-e),hgt(q+e.yx)-hgt(q-e.yx));float in_=smoothstep(.35,.65,s(q).r);
 float st=ns(vec2(q.x*.012,q.y*1.35))*.6+ns(vec2(q.x*.05+9.,q.y*2.7))*.4;float grain=h(floor(q*1.5));
 vec3 n=normalize(vec3(gr*vec2(5.5,5.5)+vec2((ns(q*.006)-.5)*.12,(st-.5)*.34),1.));
 vec3 L=normalize(vec3(l-q,r.y*.34)),L2=normalize(vec3(vec2(r.x*.05,-r.y*.1)-q,r.y*.9));vec3 V=vec3(0.,0.,1.);
 float fall=1./(1.+dot(l-q,l-q)/(r.y*r.y*.62));float df=max(dot(n,L),0.)*fall,d2=max(dot(n,L2),0.);
 vec3 H1=normalize(L+V),H2=normalize(L2+V);float sp1=pow(max(dot(n,H1),0.),in_>.5?34.:22.)*fall,sp2=pow(max(dot(n,H2),0.),30.);
 float day=step(.4,bg.g);vec3 plate=mix(bg*1.35+vec3(.03,.03,.022),bg*.66,day),inlay=mix(sage,vec3(1.,.96,.84),.18);
 vec3 a=plate*(.62+mix(1.75,.72,day)*df+.30*d2)*(.86+.28*st)+vec3(.95,.93,.78)*sp1*mix(.20,.03,day)+leaf*sp2*.03;
 vec3 b=inlay*(.46+.78*df+.32*d2)*(.86+.24*st)+vec3(1.,.95,.82)*sp1*.62+amber*sp2*.10;
 vec3 c=mix(a,b,in_);float rim=length(gr);float lit=dot(normalize(gr+1e-5),normalize(l-q+1e-4));c*=1.-.62*smoothstep(.04,.5,rim)*smoothstep(.2,-.6,lit);c+=mix(amber,vec3(1.,.97,.86),.5)*smoothstep(.05,.45,rim)*smoothstep(.1,.9,lit)*fall*.55;
 c+=(grain-.5)*.014;c*=mix(.0,1.,lt);O=vec4(c,1.);}`

/** What paper is made of: cotton, up close; n leans with it. day: 1 on the light ground, 0 on the dark. */
const STOCK = `float fbm(vec2 q){return ns(q*.33)*.2+ns(q*.74+3.)*.32+ns(q*1.4+11.)*.3+ns(vec2(q.x*.16+q.y*.05,q.y*.62-q.x*.05)+5.)*.26;}
vec2 lay(vec2 q){return vec2(fbm(q+vec2(.8,0.))-fbm(q-vec2(.8,0.)),fbm(q+vec2(0.,.8))-fbm(q-vec2(0.,.8)));}
`

/**
 * The signature pressed into heavy paper, inside the mark the plate leaves. At
 * first the light falls straight on it and the page is blank; then it sinks to
 * the side, and what was there all along can be seen. m: where it leans to.
 */
export const PAPER =
  STOCK +
  `float hg(vec2 q){vec3 g=s(q);return smoothstep(.06,.94,g.g)*.9+g.b*.42;}
float rr(vec2 q,vec2 b,float c){vec2 d=abs(q)-b+c;return length(max(d,0.))+min(max(d.x,d.y),0.)-c;}
float plate(vec2 q){vec2 i=port>.5?vec2(18.,88.):vec2(max(28.,r.x*.05),max(84.,r.y*.105));vec2 c=vec2(r.x*.5,(r.y+i.y*.28)*.5),b=vec2(r.x*.5-i.x,r.y*.5-i.y*.86);return smoothstep(3.2,-3.2,rr(q-c,b,7.));}
void main(){vec2 q=p*r;vec2 e=vec2(1.,0.);float low=1.-pow(1.-clamp((t-.5)/3.4,0.,1.),3.);
 vec2 g=vec2(hg(q+e)-hg(q-e),hg(q+e.yx)-hg(q-e.yx))*4.4-vec2(plate(q+e)-plate(q-e),plate(q+e.yx)-plate(q-e.yx))*.8;
 float day=step(.4,bg.g);float a=-2.18+m.x*.75;vec2 dir=vec2(cos(a),sin(a));
 // from overhead to a low light at the side
 vec3 L=normalize(vec3(dir*mix(.02,1.,low),mix(1.2,.72-m.y*.12,low)));vec3 n=normalize(vec3(-g-lay(q)*mix(.02,.36,low)*mix(.8,1.,day),1.));float d=dot(n,L)/max(L.z,.1)-1.;d*=low;
 vec3 g0=s(q);float up=smoothstep(.06,.94,g0.g);
 // the shadow it throws on the sheet, and the dimness close to its foot
 float thrown=0.;for(int i=1;i<=6;i++){thrown=max(thrown,smoothstep(.2,.8,s(q+dir*float(i)*1.5).g)*(1.-float(i)/9.));}thrown*=(1.-up)*low;float foot=max(0.,g0.b-.1)*(1.-up)*low;
 vec3 stock=mix(bg+vec3(.046,.046,.033),bg*1.012,day);stock*=mix(1.,mix(1.09,1.02,day),plate(q));
 vec3 c=stock*(1.+clamp(d,-.8,.9)*mix(d>0.?2.5:.78,d>0.?.17:.30,day));c+=max(d,0.)*mix(vec3(.17,.17,.122),vec3(.0),day);
 c*=1.-thrown*mix(.46,.27,day)-foot*mix(.26,.13,day);
 // light falls off across the sheet, a little warmer where it comes from
 float far=dot((p-.5)*vec2(1.,r.y/r.x),dir);c*=1.+far*mix(.30,.085,day)*low;c+=vec3(.012,.008,-.004)*far*low;
 c=mix(c,bg,smoothstep(.955,1.,p.y));c+=(h(q)-.5)/255.;O=vec4(c,1.);}`

/**
 * The signature, cut from sheet metal and standing on paper, and the shadow the
 * sun throws from it. m: the shadow's way and length in pixels; k: how strong
 * the sun is, and how low.
 */
export const SUN =
  STOCK +
  `uniform vec2 k;
void main(){vec2 q=p*r;float day=step(.4,bg.g);float ed0=s(q).r,aa=clamp(fwidth(ed0)*.75,.04,.5),in0=smoothstep(.5-aa,.5+aa,ed0);
 float sh=0.;float gr=h(gl_FragCoord.xy);for(int i=0;i<42;i++){float f=(float(i)+gr)/42.;vec3 g=s(q-m*f);float w=mix(g.r,mix(g.g,g.b*1.25,clamp(f*1.5-.5,0.,1.)),clamp(f*2.6,0.,1.));sh=max(sh,smoothstep(.12,.88,w)*(1.-f*.34));}
 float near=s(q).b*(1.-in0);
 vec2 dir=normalize(-m+1e-4);vec3 n=normalize(vec3(-lay(q)*mix(.24,.30,day),1.));vec3 L=normalize(vec3(dir,mix(1.6,.62,k.y)));float d=dot(n,L)/L.z-1.;
 vec3 stock=mix(bg+vec3(.058,.057,.040),bg*1.015,day);vec3 warm=mix(vec3(1.),vec3(1.012,1.,.972),k.y*k.x);
 vec3 c=stock*mix(vec3(1.),warm,1.)*(1.+d*mix(.62,.20,day));float far=dot((p-.5)*vec2(1.,r.y/r.x),dir);c*=1.+far*mix(.30,.09,day)*k.x;
 vec3 shade=mix(vec3(.30,.30,.34),vec3(.55,.56,.60),day);c*=mix(vec3(1.),shade,sh*(1.-in0)*mix(.42,1.,k.x));c*=1.-near*.10;
 // the metal's face, and the thin bright edge toward the sun
 float st=ns(vec2(q.x*.02,q.y*1.4));vec3 face=mix(mix(sage,vec3(1.,.99,.93),.42),mix(sage,vec3(0.),.34),day)*(.93+.12*st);float ed=clamp(s(q).g-s(q+dir*2.2).g,-1.,1.);face*=1.+far*.22;face+=max(ed,0.)*mix(.30,.42,day);face*=1.-max(-ed,0.)*.42;
 c=mix(c,face,in0);c=mix(c,bg,smoothstep(.955,1.,p.y));c+=(gr-.5)/255.;O=vec4(c,1.);}`
