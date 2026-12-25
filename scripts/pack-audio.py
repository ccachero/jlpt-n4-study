"""Bundle new recordings as static JS audio maps (old standalone files stay unchanged)."""
import base64, json
from pathlib import Path
root = Path(__file__).resolve().parents[1]
audio = root / 'audio'
legacy = {'g':48,'v':120,'k':80,'l':4}
entries = json.loads((audio/'manifest.json').read_text())
for p in audio.glob('pack-*.js'):
    p.unlink()
packs, current, size = [], {}, 0
for item in entries:
    i = item['id']
    if int(i[1:]) < legacy[i[0]]:
        continue
    value = 'data:audio/mpeg;base64,' + base64.b64encode((audio/(i+'.mp3')).read_bytes()).decode('ascii')
    if current and size + len(value) > 110000:
        packs.append(current)
        current, size = {}, 0
    current[i] = value
    size += len(value)
if current:
    packs.append(current)
for n, pack in enumerate(packs,1):
    (audio/f'pack-{n:02}.js').write_text('window.N4AudioClips=Object.assign(window.N4AudioClips||{},'+json.dumps(pack,separators=(',',':'))+');\n')
print(len(packs), 'packs')
