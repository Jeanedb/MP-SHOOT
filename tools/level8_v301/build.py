from pathlib import Path

p = Path(__file__).resolve().parent
root = p.parents[1]
s = (root / 'MP_SHOOT_V14_6B_300_SERGEANT_MAJOR.html').read_text()
old = 'for(const d of doors)d.open+=(d.target-d.open)*Math.min(1,dt*6);'
new = 'for(const d of doors){if(activeLevel===8&&d.f8Heavy301)d.open=f8HeavyStep301(d,d.open,dt);else d.open+=(d.target-d.open)*Math.min(1,dt*6);}'
assert s.count(old) == 1
s = s.replace(old, new)
old = " B(0,.45,2,11,.9,8,m.steel,[.3,.32,.3,1],true);B(0,1.1,3,8,1.25,3,g.floor,[.41,.3,.22,1],true);B(0,4.3,5,1.1,6.5,1.1,g.brass,[.62,.46,.22,1],true);S(0,7.2,5.6,'MP / ADJUDICATION|MOVEMENT IS A PRIVILEGE','h',12,4.6);"
assert s.count(old) == 1
s = s.replace(old, ' f8Statue301();')
old = ' for(const [x,z]of [[-31,-64],[-20,-64],[-19,-46]]){B(x,.45,z,6,.6,2.4,m.steel,[.28,.32,.31,1],true);B(x,.8,z,5.7,.12,2.2,cloth,[.8,.9,.8,1]);}'
assert s.count(old) == 1
s = s.replace(old, ' // V301: fitted cell furniture is installed with the brass interiors.')
old = ' f8Dress296();f8Dress297();f8Dress298();'
assert s.count(old) == 1
s = s.replace(old, old + 'f8Dress301();')
old = "S(-25,3.2,-67.7,'CORRECTIVE HOLDING|UNAUTHORIZED RESURRECTION PROHIBITED','h',23,1.3);"
assert s.count(old) == 1
s = s.replace(old, '')
i = s.rindex('})();')
addon = '\n// V301 — Standards and Statuary: weighted blast doors and institutional detail.\n'
for name in ['geometry.js', 'statue.js', 'cells.js', 'dressing.js', 'doors.js']:
    addon += (p / name).read_text() + '\n'
s = s[:i] + addon + s[i:]
s = s.replace('V14.6B.300', 'V14.6B.301').replace('V14.6B.301 Sergeant Major', 'V14.6B.301 Standards and Statuary')
target = root / 'MP_SHOOT_V14_6B_301_STANDARDS_AND_STATUARY.html'
target.write_text('\n'.join(line.rstrip() for line in s.split('\n')))
print(target.name, target.stat().st_size, 'bytes')
