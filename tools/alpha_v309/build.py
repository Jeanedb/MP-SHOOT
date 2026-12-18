from pathlib import Path
from hashlib import sha256
from zipfile import ZIP_DEFLATED, ZipFile, ZipInfo

here = Path(__file__).resolve().parent
root = here.parents[1]
base = (root / 'MP_SHOOT_V14_6B_308_HOLIDAY_ALPHA.html').read_bytes()
assert sha256(base).hexdigest() == '2d64538a9341164a39cfa160aca98b3695cf374e061b2154b162eaa514739fa4'
text = base.decode()
i = text.rindex('})();')
text = text[:i] + '\n// V309 — Email feedback\n' + (here / 'email.js').read_text() + '\n' + text[i:]
text = text.replace('V14.6B.308', 'V14.6B.309').replace('Alpha V308', 'Alpha V309').replace('ALPHA V308', 'ALPHA V309')
text = text.replace('Alpha_V308', 'Alpha_V309')
output = root / 'MP_SHOOT_V14_6B_309_EMAIL_ALPHA.html'
output.write_text(text)
guide = (root / 'tools/alpha_v308/START_HERE.txt').read_text().replace('V308', 'V309')
guide = guide.replace('and download the report. Send it and any screenshots to the person who gave\nyou the game. The report includes your floor, position, objective and browser.\nNothing is sent automatically. FEEDBACK.txt is a simple alternative.',
    'and choose SEND REPORT to email it to jeanedbourque@gmail.com through\nFormSubmit. Sending requires internet. The report includes your floor, position,\nobjective and browser. DOWNLOAD REPORT saves a local backup to email later.\nFEEDBACK.txt is a simple alternative. Send any screenshots by email.')
feedback = (root / 'tools/alpha_v308/FEEDBACK.txt').read_text().replace('V308', 'V309')
feedback = feedback.replace('Send this completed file to the person who gave you the game.', 'Email this completed file to jeanedbourque@gmail.com.')
archive = root / 'dist/MP_SHOOT_ALPHA_V309.zip'
with ZipFile(archive, 'w', ZIP_DEFLATED, compresslevel=9) as bundle:
    for name, content in [('PLAY_MP_SHOOT.html', output.read_bytes()),
                          ('START_HERE.txt', guide.encode()), ('FEEDBACK.txt', feedback.encode())]:
        info = ZipInfo('MP_SHOOT_ALPHA_V309/' + name, date_time=(2025, 1, 1, 0, 0, 0))
        info.compress_type = ZIP_DEFLATED
        info.external_attr = 0o100644 << 16
        bundle.writestr(info, content, compresslevel=9)
for file in [output, archive]:
    print(file.relative_to(root), file.stat().st_size, sha256(file.read_bytes()).hexdigest())
