from pathlib import Path
import base64,json,re
p=Path(__file__).resolve().parent;root=p.parents[1]
s=(root/'MP_SHOOT_V14_6B_299_RELAY_BULKHEAD.html').read_text();i=s.index('// V299 — Floor 8');j=s.rindex('})();');m=s[i:j]
# Remove the obsolete eight-pose image/loader; keep its procedural fallback and compatibility name.
a=m.index('const chiefSheet296=');b=m.index('// V296 local encounter controller.',a)
m=m[:a]+'const chiefSheet296={ready:false,frames:[]};\n'+m[b:]
# The new effects replace the old rectangular boss warning only; all native effects/steam remain.
a=m.index('const effectsBefore296=');b=m.index('// V297:',a)
m=m[:a]+'const effectsBefore296=renderBlastEffects;renderBlastEffects=vp=>effectsBefore296(vp);\n\n'+m[b:]
m=m.replace("F8_PHASES296=['AUTHORITY','ENFORCEMENT','LOSS OF CONTROL']","F8_PHASES296=['DRESS STANDARDS','EXTREMELY PATIENT']")
m=m.replace("({zone:'CORRECTIVE SECTOR / MOVE OFF THE AMBER PANEL',volley:'AIMED VOLLEY / STRAFE',charge:'CORRECTIVE CHARGE / STEP ASIDE'})", "({pace:'PACE STICK / STEP OUT OF THE AMBER ARC',stomp:'MARK TIME / SPACE TO JUMP THE RING',lava:'MOLTEN REPRIMAND / MOVE FROM THE MARKED SPOT',tentacle:'TENTACLE SWEEP / CLEAR THE AMBER ARC',transition:'TENTACLES UNFURL / KEEP YOUR DISTANCE'})")
m=m.replace('// V299 — Floor 8 / Relay Bulkhead: clear catwalk, enclosed threshold, visible rewards preserved.','// V300 — Floor 8 / Sergeant Major: supplied directional atlas and two-phase encounter.')
manifest=json.loads((root/'assets/bosses/sergeant_major/manifest.json').read_text())
keys=list(manifest['animations']);assert len(keys)==16 and manifest['frame_size']=={'width':320,'height':480}
compact={'keys':keys,'directions':[d['name'] for d in manifest['directions']],'anchor':manifest['recommended_anchor'],'size':manifest['frame_size'],'rects':[[[f['atlas_rect'][k] for k in ['x','y','w','h']] for f in a['frames']] for a in manifest['animations'].values()]}
for row,rs in enumerate(compact['rects']):
 assert len(rs)==8
 for d,r in enumerate(rs):assert r==[d*320,row*480,320,480]
atlas='data:image/webp;base64,'+base64.b64encode((root/'assets/bosses/sergeant_major/sgt_major_full_atlas.webp').read_bytes()).decode()
addon='\nconst SGT_ATLAS300='+json.dumps(compact,separators=(',',':'))+';\nconst SGT_IMAGE300='+json.dumps(atlas)+';\n'
for f in ['sprites.js','effects.js','boss.js','integration.js']:addon+=(p/f).read_text()+'\n'
out=s[:i]+m+'\n'+addon+s[j:];out=out.replace('V14.6B.299','V14.6B.300').replace('V14.6B.300 Relay Bulkhead','V14.6B.300 Sergeant Major')
out='\n'.join(l.rstrip() for l in out.split('\n'))
target=root/'MP_SHOOT_V14_6B_300_SERGEANT_MAJOR.html';target.write_text(out);print(target.name,target.stat().st_size,'bytes')
