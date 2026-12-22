// Dedicated Floor 9 materials. Index 15 is the repeating iron gallery.
if(uMaterial112>14.5&&uMaterial112<15.5){
 if(vWorld.x<101.999)discard;
 float part=vUV.x, x=vUV.y, h=vWorld.y-3., z=vWorld.z+5.;
 vec3 n=normalize(vNormal);
 vec2 p=abs(n.y)>.5?vec2(x,z):abs(n.z)>.5?vec2(x,h):vec2(z,h);
 float grit=texture2D(uTex,p*.20).r;
 vec3 dust=texture2D(uTex,p*.4).rgb;
 float bay=abs(mod(x+.95,5.)-2.5);
 float falloff=exp(-1.27*bay);
 float pool=falloff*(.41+.59*exp(-abs(z)));
 float side=1.-smoothstep(.0,.85,abs(abs(z)-1.9));
 float flare=falloff*side*(.84+.16*sin(4.*uLavaTime235));
 vec3 col=(vec3(.19,.128,.115)+vec3(.73,.28,.095)*falloff+pool*vec3(.68,.61,.51))*grit;
 col+=(vec3(.93,.136,.015)*dust.g+.53*vec3(1.,.26,.034)*flare);
 if(part<.5){
  vec2 slab=fract(vec2(x*.8,(z+2.)*1.25));
  float seam=min(slab.x,slab.y);
  col*=.44+.56*smoothstep(.0,.022,seam);
  col+=vec3(.33,.17,.05)*side*falloff;
 }else if(part>1.5){
  col=vec3(.117,.077,.069)*(.45+grit+.42*dust.b)*(.85+.65*abs(n.x));
  if(part>2.5)col=vec3(.79,.43,.14)*(.37+.75*grit);
  if(part>3.5)col=vec3(1.,.26,.043)*(.92+.08*sin(3.*uLavaTime235));
  if(part>4.5)col=vec3(1.,.935,.69);
 }
 float fog=smoothstep(6.,70.,vWorld.x-uEye277.x);
 vec3 fire=vec3(.49,.08,.022)+vec3(.45,.22,.061)*smoothstep(.45,1.,fog);
 gl_FragColor=vec4(mix(col,fire,part>5.5?1.:fog),1.);
 return;
}
// Shelves, balconies, support chains and the lamps in the shaft use the
// same depth falloff. The distant tiers blend fully into the haze.
if(uMaterial112>15.5&&uMaterial112<16.5){
 vec3 p=vWorld, n=normalize(vNormal);
 float level=abs(p.y-1.), band=mod(p.y+2.,8.);
 float kind=vUV.x;
 float depth=smoothstep(7.,126.,level);
 float high=smoothstep(-8.,14.,p.y);
 vec3 fog=mix(vec3(.395,.062,.018),vec3(.020,.023,.048),high);
 vec2 uv=vec2(abs(n.x)>.5?p.z:p.x,p.y)/vec2(3.2,3.2);
 vec3 face=texture2D(uTex,uv).rgb;
 float lamp=exp(-abs(band-4.82)*.91);
 float spot=pow(.5+.5*cos(uv.x*2.51327),3.);
 vec3 lit=vec3(.59,.47,.37)+vec3(.82,.66,.41)*lamp*(.23+spot);
 lit*=.67+.33*abs(n.z);
 lit+=mix(vec3(.61,.088,.034),vec3(.02,.13,.2),high)*(.42+lamp);
 vec3 col=face*lit;
 if(kind>.5)col=vec3(.087,.067,.065)*lit;
 if(kind>1.5)col=vec3(.56,.294,.098)*lit;
 if(kind>2.5)col=vec3(1.,.83,.49);
 if(kind>3.5)col=vec3(.98,.17,.041);
 if(kind>4.5)col=vec3(.5,.96,1.);
 if(kind>5.5)col=fog;
 float haze=pow(depth,.65);
 gl_FragColor=vec4(mix(col,fog,haze),1.);
 return;
}
// A reinforced observation pane on the lower gallery. A few streaks of
// reflected light and the brass frame leave a direct view down the shaft.
if(uMaterial112>16.5&&uMaterial112<17.5){
 vec2 q=vWorld.xz-vec2(77.,36.5), edge=vec2(3.,2.5)-abs(q);
 float d=min(edge.x,edge.y);
 vec3 col=vec3(.065,.066,.08);
 if(d>.24){
  float seam=min(abs(edge.x-.88),abs(edge.y-.88));
  float glint=fract((q.x+.62*q.y)*.45);
  if(seam<.023)col=vec3(.42,.28,.13);
  else if((glint<.022||abs(glint-.056)<.005)&&mod(gl_FragCoord.y,3.)<1.)col=vec3(.58,.65,.73);
  else discard;
 }else if(abs(d-.177)<.024)col=vec3(1.,.55,.17);
 else if(d<.047)col=vec3(.39,.23,.12);
 else if(d<.134&&fract((q.x+q.y)*2.5)<.43)col=vec3(.74,.49,.18);
 gl_FragColor=vec4(col,1.);
 return;
}
