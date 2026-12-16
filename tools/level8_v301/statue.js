function f8Statue301(){
 const a=f8Art301(),cx=X297(0),cz=Z297(2),rot=Math.PI/2;
 // Same footprint as the former court podium; the surrounding circulation stays clear.
 for(const [y,w,h,d,c]of [[.17,8.8,.34,6.4,[.20,.24,.24,1]],[.62,8.2,.56,5.8,[.27,.29,.27,1]],[1.12,7.8,.44,5.4,[.32,.30,.25,1]],[1.43,8.1,.18,5.65,F8_FINISH301.bronze]])f8Box301(cx,y,cz,w,h,d,a.plain,c,true,.12,'statue-plinth');
 const metal=f8Group301('statue-bronze',a.bronze,F8_FINISH301.bronze,.23),bright=f8Group301('statue-polish',a.bronze,F8_FINISH301.gold,.26),dark=f8Group301('statue-recess',a.plain,F8_FINISH301.dark,.15);
 const E=(g,x,y,z,rx,ry,rz,n=14,b=8)=>f8Ellipsoid301(g.data,x,y,z,rx,ry,rz,n,b),B=(g,...v)=>f8BoxData301(g.data,...v),T=(g,p,r)=>f8Tube301(g.data,p,r);
 // Enormous belly, squared shoulders, rigid stance and highly polished parade boots.
 for(const side of [-1,1]){E(bright,side*.74,.50,-.33,.55,.32,.99);B(bright,side*.74,.24,-.30,1.05,.18,1.78);E(metal,side*.74,1.20,.04,.48,.84,.53);E(metal,side*.74,2.16,.05,.61,.76,.64);T(bright,[[side*.74,.62,-.72],[side*.74,1.49,-.47]],.045);}
 E(metal,0,3.13,0,1.72,1.30,1.10,16,10);E(metal,0,4.12,.06,1.52,1.07,.88,16,10);E(metal,0,4.68,.10,1.75,.52,.84,20,10);
 // Tunic skirt, central seam and belt. The sculpted relief remains solid bronze.
 for(const side of [-1,1]){B(metal,side*.72,2.30,-.62,1.35,.70,.37);T(bright,[[side*1.40,2.14,-.73],[side*.72,2.00,-.97],[side*.05,2.10,-1.03]],.035);}
 B(dark,0,2.98,-1.055,2.75,.29,.10);B(bright,0,2.98,-1.14,.54,.39,.13);B(dark,0,2.98,-1.22,.32,.21,.025);
 T(bright,[[0,3.22,-1.10],[0,3.85,-.97],[0,4.65,-.78]],.032);
 for(const y of [3.43,3.83,4.23,4.61])E(bright,0,y,y>4?-.83:-1.06,.074,.074,.065,8,6);
 // Gold-braided epaulettes and stiff sleeves; his right hand grips the pace stick.
 for(const side of [-1,1]){E(bright,side*1.69,4.76,.02,.62,.18,.63,14,6);for(let k=0;k<7;k++)T(bright,[[side*(1.36+k*.10),4.75,-.46],[side*(1.36+k*.10),4.43,-.44]],.032);
  E(metal,side*1.80,4.02,.04,.49,.72,.51);E(metal,side*1.89,3.30,-.14,.43,.58,.46);E(bright,side*1.91,2.87,-.31,.44,.16,.47);E(metal,side*1.91,2.62,-.37,.40,.36,.44);for(let k=0;k<3;k++)T(bright,[[side*1.62,2.60+k*.10,-.71],[side*2.13,2.59+k*.10,-.65]],.022);}
 // Braided cords and medals in raised relief, following the convex chest.
 for(const k of [0,.12,.24])T(bright,[[1.46,4.70,-.48],[1.14,4.31,-.78],[.74,4.14-k,-.97],[.40,4.28-k,-.98]],.045);
 B(bright,-.72,4.36,-.87,.98,.12,.075);for(let i=0;i<4;i++){B(bright,-1.10+i*.24,4.17,-.94,.15,.24,.055);E(bright,-1.10+i*.24,3.98,-1.02,.12,.15,.06,8,6);}
 // Thick neck and grotesque ceremonial face. Mouth and eyes are inset bronze recesses.
 E(metal,0,5.12,.02,.63,.48,.53);E(metal,0,5.77,.04,1.00,.93,.79,16,10);E(metal,0,5.17,-.40,.80,.40,.60,16,8);
 for(const side of [-1,1]){E(metal,side*1.00,5.72,-.02,.23,.36,.20,10,8);E(metal,side*.57,5.64,-.60,.43,.39,.34,12,8);E(dark,side*.38,5.99,-.73,.29,.17,.075,12,6);E(bright,side*.38,6.00,-.79,.12,.10,.045,10,6);T(metal,[[side*.12,6.18,-.71],[side*.64,6.18,-.64]],.12);}
 E(metal,0,5.79,-.83,.24,.31,.30,12,8);E(dark,0,5.38,-.90,.44,.31,.09,14,8);
 for(const side of [-1,1])for(const dx of [.17,.33])T(bright,[[side*dx,5.57,-1.005],[side*dx,5.32,-1.025]],.053);
 T(metal,[[-.55,5.45,-.87],[0,5.12,-1.00],[.55,5.45,-.87]],.105);
 // Pristine tilted MP beret; badge belongs to the actual sculpted cap, not a billboard.
 E(metal,-.16,6.58,.02,1.10,.33,.82,16,8);T(bright,[[-.84,6.38,-.46],[0,6.43,-.77],[.76,6.38,-.48]],.065);B(bright,.30,6.59,-.72,.51,.45,.11);
 const badge=[];f5Tri207(badge,[.08,6.78,-.79],[.52,6.78,-.79],[.52,6.39,-.79],[0,0,-1],[[1,1],[0,1],[0,0]]);f5Tri207(badge,[.08,6.78,-.79],[.52,6.39,-.79],[.08,6.39,-.79],[0,0,-1],[[1,1],[0,0],[1,0]]);const badgeGroup={data:badge,tag:'statue-cap-badge',t:f8LabelTex301(['MP'],'dark'),c:[1,.88,.62,1],em:.3};
 T(bright,[[2.02,.30,-.47],[2.02,2.76,-.47]],.070);E(bright,2.02,2.90,-.47,.16,.18,.16,12,8);
 // 1.25 scale gives a monumental 8.6-metre figure on the raised bronze plinth.
 for(const g of [metal,bright,dark,badgeGroup])f8Commit301(g,cx,1.53,cz,rot,1.25);
 // Coarse metal cover follows the sculpt, wholly within the old podium's blocked footprint.
 for(const [x,y,z,w,h,d]of [[0,3.75,0,3.45,3.0,2.15],[0,5.84,-.18,2.0,2.05,1.8],[-.74,1.39,-.18,1.12,2.50,1.50],[.74,1.39,-.18,1.12,2.50,1.50]]){const o=f8Box301(cx+z*1.25,1.53+y*1.25,cz-x*1.25,d*1.25,h*1.25,w*1.25,a.plain,F8_FINISH301.bronze,true,0,'statue-cover');o.fpInvisiblePortal=true;o.f5Moving=true;o.statueSolid301=true;}
 const quote=['THE SERGEANT MAJOR','PERFECTION IS NO EXCUSE','FOR A LACK OF IMPROVEMENT.'];
 f8Plaque301(cx-4.12,.83,cz,4.85,.92,quote,'v');f8Plaque301(cx,.83,cz+2.93,6.35,.92,quote,'h');
 f8Box301(cx-4.18,.20,cz, .10,.12,5.0,a.brass,F8_FINISH301.gold,false,.35,'plinth-trim');
 f6Lamp256(cx-3.65,cz-1.8,1.62,1.0);f6Lamp256(cx-3.65,cz+1.8,1.62,1.0);
}
