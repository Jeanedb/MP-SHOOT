"""Run the existing native campaign checks against V307 without editing archived tests."""
import os
from pathlib import Path
import subprocess
import sys
import tempfile

here = Path(__file__).resolve().parent
root = here.parents[2]
prior = here.parents[1] / 'level8_v306/tests'
candidate = 'MP_SHOOT_V14_6B_307_FINAL_INSPECTION.html'
baseline = 'MP_SHOOT_V14_6B_306_ENCLOSED_COURT.html'
tests = ['polish', 'checks', 'access', 'court', 'mechanics', 'ending', 'live', 'hard', 'offline', 'profile', 'tour']
out = Path(os.environ.get('MP_SHOOT_TEST_OUTPUT', root / 'docs/level8-v307')).resolve()
out.mkdir(parents=True, exist_ok=True)
with tempfile.TemporaryDirectory() as tmp:
    folder = Path(tmp)
    for source in [prior/'driver.js', prior/'harness.cjs', *[prior/(name+'.cjs') for name in tests if name not in ('hard','polish','tour')], *here.glob('*.cjs')]:
        # Resolve relative game paths from the repo, leaving the V305 comparison in court.cjs intact.
        text = source.read_text().replace("path.resolve(__dirname,'../../..')", "process.cwd()")
        text = text.replace("resolve(__dirname,'../../../MP_SHOOT", "resolve(process.cwd(),'MP_SHOOT")
        text = text.replace(baseline, candidate).replace('V14.6B.306 Enclosed Court', 'V14.6B.307 Final Inspection')
        text = text.replace("out=path.join(repo,'docs/level8-v306')", "out=process.env.MP_SHOOT_TEST_OUTPUT")
        if source.name == 'profile.cjs':
            text = text.replace('MP_SHOOT_V14_6B_305_DOWNWARD_REASSIGNMENT.html', baseline).replace('V305','V306')
        if source.name == 'live.cjs':
            text = text.replace('[8,-70]', '[8,-65]')  # approach the front of the rotated console
        (folder/source.name).write_text(text)
    for name in sys.argv[1:] or tests:
        assert name in tests
        env = dict(os.environ, MP_SHOOT_TEST_OUTPUT=str(out/name), MP_SHOOT_DIFFICULTY='hard' if name=='hard' else 'standard')
        env['NODE_PATH'] = os.pathsep.join(filter(None, (str(root / 'node_modules'), env.get('NODE_PATH'))))
        (out/name).mkdir(exist_ok=True)
        print('Running', name, flush=True)
        subprocess.run(['node', folder/('live.cjs' if name=='hard' else name+'.cjs')], cwd=root, env=env, check=True)
