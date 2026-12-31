export const F=16,VYD={sprait:0,syaivo:1,tin:2,tuman:3,zemlya:4,kolir:5,romb:6} as const;
const VS=`#version 300 es
layout(location=0) in vec4 aP;layout(location=1) in vec4 aU;layout(location=2) in vec4 aD;layout(location=3) in vec4 aC;
uniform vec4 uK;uniform vec2 uE;out vec2 vQ;flat out vec4 vU;flat out vec4 vD;flat out vec4 vC;
void main(){vec2 q=vec2(gl_VertexID&1,gl_VertexID>>1);vQ=q*aU.zw;vec2 p=((aP.xy+q*aP.zw)-uK.xy)*uK.z+uE*.5;gl_Position=vec4(p.x/uE.x*2.-1.,1.-p.y/uE.y*2.,0.,1.);vU=aU;vD=aD;vC=aC;}`;
const FS=`#version 300 es
precision highp float;precision highp int;precision highp sampler2DArray;
uniform sampler2DArray uA;uniform sampler2DArray uG;uniform float uDen;uniform int uL;
in vec2 vQ;flat in vec4 vU;flat in vec4 vD;flat in vec4 vC;out vec4 o;
const float BY[16]=float[16](0.,8.,2.,10.,12.,4.,14.,6.,3.,11.,1.,9.,15.,7.,13.,5.);
vec3 den(vec3 c){return min(c*vec3(1.5,1.55,1.2)+vec3(26.,32.,20.)/255.,1.);}
void main(){int v=int(vD.x);
if(v==0){vec2 q=floor(vQ);if(vC.x!=0.){float h=max(0.,vC.y-q.y)/vC.y;q.x-=floor(vC.x*h*sqrt(h)+.5);}if(q.x<vC.z||q.x>=vU.z-vC.z||q.y>=vC.w)discard;if(mod(vD.w,2.)>.5)q.x=vU.z-1.-q.x;
vec4 t=texelFetch(uA,ivec3(ivec2(vU.xy+q)>>uL,int(vD.y)&63),uL);if(t.a<.25)discard;vec3 c=t.a<.75?t.rgb:mix(t.rgb,den(t.rgb),uDen);float pv=floor(vD.w*.5)/16.;c=mix(c,vec3(.72,1.,.86),pv);if(vD.y>=64.)c=mix(c,vec3(.95,.25,.2),.45);o=vec4(c*vD.z,vD.z);return;}
if(v==4){vec4 t=texelFetch(uG,ivec3(ivec2(vU.xy+vQ)>>uL,int(vD.y)),uL);vec3 d=t.a<.75?den(t.rgb*vec3(1.2,1.5,.9)+vec3(20.,12.,0.)/255.):den(t.rgb);o=vec4(mix(t.rgb,d,uDen),1.);return;}
if(v==5){o=vec4(vC.rgb*vD.z,vC.w>.5?0.:vD.z);return;}if(v==6){float e=abs(vQ.x-1.)+abs(vQ.y-1.);if(e>.96)discard;float a=vD.z*(e>.8?1.:.45);o=vec4(vC.rgb*a,a);return;}
float r=length(vQ-1.);if(r>1.)discard;
if(v==1){ivec2 b=ivec2(floor(vQ*vC.w))&3;float a=floor((1.-r)*(1.-r)*8.+(BY[b.y*4+b.x]+.5)/16.)/8.;o=vec4(vC.rgb*a*vD.z,0.);return;}
if(v==2){o=vec4(vec3(.016,.03,.047)*vD.z,vD.z);return;}
float a=smoothstep(1.,.2,r)*vD.z;o=vec4(mix(vec3(.2,.36,.41),vec3(.75,.83,.78),uDen)*a,a);}`;
export type Kamera={x:number;y:number;z:number};
export class Malyar{
 gl:WebGL2RenderingContext;cv:HTMLCanvasElement;d=new Float32Array(F*4096);n=0;u:Record<string,WebGLUniformLocation|null>={};b:WebGLBuffer;reshta:Promise<void>[]=[];
 constructor(cv:HTMLCanvasElement){this.cv=cv;const gl=cv.getContext('webgl2',{antialias:false,alpha:false,powerPreference:'high-performance'});if(!gl)throw Error('Немає WebGL2');this.gl=gl;const p=gl.createProgram();for(const[t,s]of[[gl.VERTEX_SHADER,VS],[gl.FRAGMENT_SHADER,FS]] as const){const h=gl.createShader(t)!;gl.shaderSource(h,s);gl.compileShader(h);if(!gl.getShaderParameter(h,gl.COMPILE_STATUS))throw Error(gl.getShaderInfoLog(h)||'');gl.attachShader(p,h)}gl.linkProgram(p);gl.useProgram(p);for(const n of['uK','uE','uDen','uL','uA','uG'])this.u[n]=gl.getUniformLocation(p,n);
  this.b=gl.createBuffer();gl.bindBuffer(gl.ARRAY_BUFFER,this.b);for(let i=0;i<4;i++){gl.enableVertexAttribArray(i);gl.vertexAttribPointer(i,4,gl.FLOAT,false,F*4,i*16);gl.vertexAttribDivisor(i,1)}gl.enable(gl.BLEND);gl.blendFunc(gl.ONE,gl.ONE_MINUS_SRC_ALPHA);gl.uniform1i(this.u.uA,0);gl.uniform1i(this.u.uG,1)}
 async tekstury(misce:number,imena:string[],spersh=imena.length,r=2048){const gl=this.gl,ber=(n:string)=>Promise.all([0,1,2].map(async m=>createImageBitmap(await(await fetch(`./dani/${n}_${m}.png`)).blob(),{premultiplyAlpha:'none',colorSpaceConversion:'none'})));gl.activeTexture(gl.TEXTURE0+misce);gl.bindTexture(gl.TEXTURE_2D_ARRAY,gl.createTexture());gl.texStorage3D(gl.TEXTURE_2D_ARRAY,3,gl.RGBA8,r,r,imena.length);gl.texParameteri(gl.TEXTURE_2D_ARRAY,gl.TEXTURE_MIN_FILTER,gl.NEAREST_MIPMAP_NEAREST);gl.texParameteri(gl.TEXTURE_2D_ARRAY,gl.TEXTURE_MAG_FILTER,gl.NEAREST);const T=gl.getParameter(gl.TEXTURE_BINDING_2D_ARRAY),klady=(b:ImageBitmap[],l:number)=>{gl.activeTexture(gl.TEXTURE0+misce);gl.bindTexture(gl.TEXTURE_2D_ARRAY,T);b.forEach((q,m)=>{gl.texSubImage3D(gl.TEXTURE_2D_ARRAY,m,0,0,l,q.width,q.height,1,gl.RGBA,gl.UNSIGNED_BYTE,q);q.close()})};await Promise.all(imena.slice(0,spersh).map(async(n,i)=>klady(await ber(n),i)));this.reshta.push((async()=>{for(let i=spersh;i<imena.length;i++)klady(await ber(imena[i]),i)})())}
 dodai(x:number,y:number,w:number,h:number,ux:number,uy:number,uw:number,uh:number,vyd:number,st:number,a:number,fl:number,c0=0,c1=0,c2=0,c3=0){if((this.n+1)*F>this.d.length){const e=new Float32Array(this.d.length*2);e.set(this.d);this.d=e}const d=this.d;let i=this.n++*F;d[i++]=x;d[i++]=y;d[i++]=w;d[i++]=h;d[i++]=ux;d[i++]=uy;d[i++]=uw;d[i++]=uh;d[i++]=vyd;d[i++]=st;d[i++]=a;d[i++]=fl;d[i++]=c0;d[i++]=c1;d[i++]=c2;d[i]=c3}
 kadr(k:Kamera,den:number){const gl=this.gl,W=this.cv.width,H=this.cv.height;gl.viewport(0,0,W,H);gl.clearColor(.027,.047,.075,1);gl.clear(gl.COLOR_BUFFER_BIT);gl.uniform4f(this.u.uK,k.x,k.y,k.z,0);gl.uniform2f(this.u.uE,W,H);gl.uniform1f(this.u.uDen,den);gl.uniform1i(this.u.uL,k.z<.7?2:k.z<1.4?1:0);gl.bufferData(gl.ARRAY_BUFFER,this.d.subarray(0,this.n*F),gl.DYNAMIC_DRAW);gl.drawArraysInstanced(gl.TRIANGLE_STRIP,0,4,this.n);const n=this.n;this.n=0;return n}
}
