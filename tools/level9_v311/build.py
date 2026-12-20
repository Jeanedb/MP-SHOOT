"""Stage 1 is a separate, reproducible review copy. Do not overwrite the alpha."""
from pathlib import Path
from hashlib import sha256
from zipfile import ZipFile, ZipInfo, ZIP_DEFLATED

here = Path(__file__).resolve().parent
root = here.parents[1]
src = (root / 'MP_SHOOT_V14_6B_310_ALPHA_LOADOUT.html').read_bytes()
assert sha256(src).hexdigest() == '1af36f9ffd588c93fa19b309080ff441327a41db64d5e2cbb24e2b59d6f160be'
doc = src.decode()

def change(old, new):
    global doc
    assert doc.count(old) == 1, old
    doc = doc.replace(old, new)

# Make the horizon visible only on the review floor.
change('activeLevel===6?220:160', 'activeLevel===9?420:activeLevel===6?220:160')
change("['Disciplinary Complex','Face the Sergeant Major and his standards.']",
       "['Disciplinary Complex','Face the Sergeant Major and his standards.'],\n ['Beyond Jurisdiction','Architecture preview · Explore the HQ in Hell. No enemies or collectibles yet.']")
change('!Number.isInteger(floor)||floor<1||floor>8', '!Number.isInteger(floor)||floor<1||floor>9')
change('startLevel7,startLevel8][floor]', 'startLevel7,startLevel8,startLevel9][floor]')
change('ALPHA PLAYTEST · 8 FLOORS AVAILABLE','DEVELOPMENT BUILD · 8 FLOORS + 1 PREVIEW')
change('Eight floors are playable. Floors 9 and 10 are still in development.', 'Floor 9 is a walkthrough. Use E at terminals and M for the plan.')
change('Eight playable floors. Start a campaign or try any floor.', 'Choose a Floor to explore the Floor 9 preview.')
change('8 OF 10 FLOORS','8 FLOORS + 09 PREVIEW')
change('You have reached the end of this alpha. Floors 9 and 10 are still in development. Thank you for testing.', 'The chute leads to Floor 9. The architecture preview leaves your completed Floor 8 save intact.')
change('</style>', (here/'preview.css').read_text()+'\n</style>')
for old,new in [('V14.6B.310','V14.6B.311'),('ALPHA V310','DEV V311'),('Alpha V310','Dev V311'),('Alpha_V310','Dev_V311')]:
    doc=doc.replace(old,new)
i=doc.rindex('})();')
scripts=['layout','shell','horizon','landmarks','runtime']
doc=doc[:i]+'\n// Beyond Jurisdiction / architectural review\n'+'\n'.join((here/(name+'.js')).read_text() for name in scripts)+doc[i:]
out=root/'MP_SHOOT_V14_6B_311_BEYOND_JURISDICTION.html'
out.write_bytes(doc.encode())
print(out.name, out.stat().st_size, 'delta',out.stat().st_size-len(src), sha256(out.read_bytes()).hexdigest())


folder = 'MP_SHOOT_V311_BEYOND_JURISDICTION'
package = root / 'dist' / (folder + '.zip')
package.parent.mkdir(exist_ok=True)
with ZipFile(package, 'w') as bundle:
    for name, data in [('PLAY_MP_SHOOT.html', out.read_bytes()),
                       ('START_HERE.txt', (here/'START_HERE.txt').read_bytes())]:
        entry = ZipInfo(folder + '/' + name, (2026, 1, 1, 0, 0, 0))
        entry.external_attr = 0o100644 << 16
        bundle.writestr(entry, data, compress_type=ZIP_DEFLATED, compresslevel=6)
print(package.name, package.stat().st_size, sha256(package.read_bytes()).hexdigest())
