from pathlib import Path
from hashlib import sha256
from zipfile import ZIP_DEFLATED, ZipFile, ZipInfo

here = Path(__file__).resolve().parent
root = here.parents[1]
base = (root / 'MP_SHOOT_V14_6B_309_EMAIL_ALPHA.html').read_bytes()
assert sha256(base).hexdigest() == '597d311eca4df3c32d2e0ecaa1b13b6adfd92400d56d6c31c0c4c647fafbeeb0'
text = base.decode()
assert text.count('</style>') == 1
text = text.replace('</style>', (here / 'loadout.css').read_text() + '\n</style>')
i = text.rindex('})();')
text = text[:i] + '\n// V310 — Alpha starting equipment\n' + (here / 'loadout.js').read_text() + '\n' + text[i:]
text = text.replace('V14.6B.309', 'V14.6B.310').replace('Alpha V309', 'Alpha V310')
text = text.replace('ALPHA V309', 'ALPHA V310').replace('Alpha_V309', 'Alpha_V310')
output = root / 'MP_SHOOT_V14_6B_310_ALPHA_LOADOUT.html'
output.write_text(text)
with ZipFile(root / 'dist/MP_SHOOT_ALPHA_V309.zip') as prior:
    guide = prior.read('MP_SHOOT_ALPHA_V309/START_HERE.txt').decode().replace('V309', 'V310')
    feedback = prior.read('MP_SHOOT_ALPHA_V309/FEEDBACK.txt').decode().replace('V309', 'V310')
guide = guide.replace('Practice uses issued equipment and leaves your campaign save alone.',
    'Practice leaves your campaign save alone. Enable START WITH ALL WEAPONS\n   on the main menu or Choose a Floor to test all nine weapons with finite ammo.\n   For campaigns, this option applies to a new campaign and progress still saves.')
archive = root / 'dist/MP_SHOOT_ALPHA_V310.zip'
with ZipFile(archive, 'w', ZIP_DEFLATED, compresslevel=9) as bundle:
    for name, content in [('PLAY_MP_SHOOT.html', output.read_bytes()),
                          ('START_HERE.txt', guide.encode()), ('FEEDBACK.txt', feedback.encode())]:
        info = ZipInfo('MP_SHOOT_ALPHA_V310/' + name, date_time=(2025, 1, 1, 0, 0, 0))
        info.compress_type = ZIP_DEFLATED
        info.external_attr = 0o100644 << 16
        bundle.writestr(info, content, compresslevel=9)
for file in [output, archive]:
    print(file.relative_to(root), file.stat().st_size, sha256(file.read_bytes()).hexdigest())
