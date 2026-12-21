// Floor 9 natural surfaces. The original materials never enter this branch.
if(uMaterial112>11.5){
 vec3 p=vWorld, n=normalize(vNormal);
 vec3 ray=p-uEye277;
 float dist=length(ray), time=uLavaTime235;
 float trail=1.-smoothstep(-54.,-38.,p.x);
 float tunnel=smoothstep(102.,110.,p.x)*(1.-smoothstep(141.,151.,p.x));
 float depth=max(trail,tunnel), ground=3.*step(25.,p.x);
 vec3 axis=abs(n);
 axis*=axis;
 axis*=axis;
 axis/=max(.001,axis.x+axis.y+axis.z);
 vec3 q=p*.195;
 if(uMaterial112>12.5)q*=3.7;
 vec3 t=texture2D(uTex,q.zy).rgb*axis.x+texture2D(uTex,q.xz).rgb*axis.y+texture2D(uTex,q.xy).rgb*axis.z;
 float grit=texture2D(uTex,q.xy*3.51+q.z*2.6).b;
 float stone=t.r*(.51+.69*grit);
 float spark=t.g;
 float heat=.89+.09*sin(time*3.2+p.x*.51+p.z*.27)+.07*sin(time*6.2-p.z*.62);
 float rim=max(dot(n,vec3(.74,.46,-.45)),0.);
 float fill=max(dot(n,vec3(-.64,.72,.25)),0.);
 float under=clamp(.6-n.y*.65,0.,1.);
 float nearEdge=abs(p.z+5.*tunnel);
 float fire=(.25+.75*depth)*(.5+.5*sin(.86*p.x+.64*p.z+t.b*2.))*heat;
 float low=1.-smoothstep(0.,8.,p.y-ground);
 vec4 map314=texture2D(uLightMap115,(p.xz-uLightBounds115.xy)/uLightBounds115.zw);
 vec3 pools=map314.rgb;
 vec3 ambient=(vec3(.117,.089,.104)+vec3(.8,.51,.37)*rim+vec3(.35,.29,.28)*fill);
 vec3 bounce=vec3(1.,.21,.054)*under*low*(.24+.93*fire);
 float shade=.75+.35*t.b;
 vec3 col=stone*(ambient*shade+bounce+max(vec3(0.),pools-vec3(.51,.37,.33))*.66);
 col+=vec3(1.,.29,.035)*spark*(.45+1.4*fire)*heat;
 if(n.y>.98)col*=map314.a;
 if(uMaterial112>13.5){
  float flicker=.5+.5*sin(time*3.+p.x*1.77+p.z*2.9);
  gl_FragColor=vec4(vec3(1.,.38,.076)*(.34+.78*flicker),1.);
  return;
 }
 if(uMaterial112>12.5){
  // Skin. Low ochre bounce, mottled ash and a hot edge on the far side.
  float relief=clamp(.50+t.r*.93+.25*grit-.51*t.g,.3,1.3);
  float edge=1.-abs(dot(n,normalize(ray)));
  col=relief*(vec3(.101,.057,.047)+vec3(.77,.47,.31)*rim+vec3(.36,.238,.17)*fill+bounce*.39);
  col+=vec3(.49,.18,.075)*edge*edge*rim;
  col*=uTint.rgb*(.80+.19*sin(p.x*4.+t.b)+.18*t.b);
 }

 float mist=smoothstep(1.,38.,dist)*depth;
 float center=1.-smoothstep(1.,14.,nearEdge);
 float glare=(.46+.54*center)*(.58+.42*low);
 vec3 gas=vec3(.76,.195,.097)*glare+vec3(.16,.016,.02);
 col=mix(col,gas,mist*.88);
 col+=vec3(.15,.033,.012)*fire*low*smoothstep(2.,15.,dist);
 gl_FragColor=vec4(col,1.);
 return;
}
