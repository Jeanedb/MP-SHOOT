"""Build the offline alpha and a reproducible ZIP for testers from retained V307."""
from hashlib import sha256
from pathlib import Path
from zipfile import ZIP_DEFLATED, ZipFile, ZipInfo

here = Path(__file__).resolve().parent
root = here.parents[1]
source = (root / 'MP_SHOOT_V14_6B_307_FINAL_INSPECTION.html').read_bytes()
assert sha256(source).hexdigest() == '0ad6b6eb05e05785709b4aa844a48a4eb24d23d8b6d21261e28f1f0b4e74c4be'
text = source.decode()


def replace(old, new):
    global text
    assert text.count(old) == 1, (text.count(old), old[:100])
    text = text.replace(old, new)


replace("if(!gl){alert('WebGL unavailable');throw new Error('WebGL unavailable')}",
        'if(!gl){window.mpsAlpha308.showGraphicsError();return;}')
replace("e.target.matches('input[type=range],input[type=file],select')",
        "e.target.matches('input,textarea,select')")
replace("button,input:not([type=hidden]):not([type=file]),select,summary,a[href]",
        "button,input:not([type=hidden]):not([type=file]),textarea,select,summary,a[href]")
replace('CURRENTLY FIELDED // V13.6 NIGHT SHIFT WEAPONS BUILD',
        'WEAPON GUIDE / FIND EQUIPMENT AS YOU PLAY')
replace('MAG 12 / RESERVE 240', 'MAG 12')
replace('</style>', '\n' + (here / 'menus.css').read_text() + '\n</style>')
replace('<script>', (here / 'startup.html').read_text() + '\n<script>')
i = text.rindex('})();')
text = text[:i] + '\n// V308 — Holiday Alpha\n' + (here / 'menus.js').read_text() + '\n' + text[i:]
text = text.replace('V14.6B.307', 'V14.6B.308').replace('V14.6B.308 Final Inspection', 'Alpha V308 — Holiday Playtest')
out = root / 'MP_SHOOT_V14_6B_308_HOLIDAY_ALPHA.html'
out.write_text(text)
dist = root / 'dist'
dist.mkdir(exist_ok=True)
archive = dist / 'MP_SHOOT_ALPHA_V308.zip'
with ZipFile(archive, 'w', ZIP_DEFLATED, compresslevel=9) as bundle:
    for name, data in [('PLAY_MP_SHOOT.html', out.read_bytes()),
                       ('START_HERE.txt', (here / 'START_HERE.txt').read_bytes()),
                       ('FEEDBACK.txt', (here / 'FEEDBACK.txt').read_bytes())]:
        info = ZipInfo('MP_SHOOT_ALPHA_V308/' + name, date_time=(2025, 1, 1, 0, 0, 0))
        info.compress_type = ZIP_DEFLATED
        info.external_attr = 0o100644 << 16
        bundle.writestr(info, data, compresslevel=9)
for file in [out, archive]:
    print(file.relative_to(root), file.stat().st_size, sha256(file.read_bytes()).hexdigest())
