// Rising iron leaves retract into a slot in the rock. Each moving mesh
// carries the slot height in the first tint component.
if(uMaterial112>17.5&&uMaterial112<18.5){
 if(vWorld.y>uTint.r)discard;
 vec3 c=texture2D(uTex,vUV).rgb;
 float row=floor(vUV.y*8.);
 float heat=.92+.08*sin(3.65*uLavaTime235+vWorld.y*1.25);
 if(row==5.)c=vec3(1.,.14,.012)*heat;
 if(row==7.)c=vec3(1.,.62,.16)*heat;
 if(row==3.)c+=.053+.028*sin(18.*vWorld.y);
 gl_FragColor=vec4(c,1.);
 return;
}
// Bore the rectangular transfer shaft through the cavern roof.
if(uMaterial112>11.5&&uMaterial112<14.5&&vWorld.y>3.55&&abs(vWorld.x+94.)<2.56&&abs(vWorld.z)<1.86)discard;
// Deep oxblood velvet in the chair, with a furnace-hot crown.
if(uMaterial112>18.5&&uMaterial112<19.5){
 vec3 c=texture2D(uTex,vUV).rgb;
 float row=floor(vUV.y*8.);
 if(row==5.)c=vec3(.74,.039,.045)*(.27+.48*c.r+.37*abs(vNormal.y));
 if(row==7.)c=vec3(1.,.28,.017)*(.92+.08*sin(3.*uLavaTime235));
 if(row==3.)c+=vec3(.084,.05,.042);
 gl_FragColor=vec4(c,1.);
 return;
}
