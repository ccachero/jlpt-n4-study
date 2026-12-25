"""Generate individual, static MP3 clips for the study site. No runtime TTS.

Install: python -m pip install pyopenjtalk-plus==0.4.1.post11
Requires Node.js and ffmpeg. Run from any directory.
"""
import json, re, subprocess, pathlib, unicodedata, wave, io
import numpy as np
import pyopenjtalk
ROOT = pathlib.Path(__file__).resolve().parents[1]
OUT = ROOT / 'audio'
OUT.mkdir(exist_ok=True)
entries = json.loads(subprocess.check_output(['node', str(ROOT/'scripts/audio-text.cjs')], text=True))

def normalize(s):
    return ''.join(chr(ord(c)-0x60) if 'ァ'<=c<='ヶ' else c for c in unicodedata.normalize('NFKC',s))

def render(text, speed=0.86, tone=0):
    samples, sr = pyopenjtalk.tts(text, speed=speed, half_tone=tone)
    # Trim excess silence while keeping 90ms of margin at both ends.
    nonquiet = np.flatnonzero(np.abs(samples) > max(100, np.max(np.abs(samples))*0.008))
    if nonquiet.size == 0: raise ValueError(f'No speech: {text}')
    margin = int(sr*.09)
    samples = samples[max(0,nonquiet[0]-margin):min(len(samples),nonquiet[-1]+margin)]
    # Normalize peak to prevent clipping; fade boundaries.
    samples = samples / max(1,np.max(np.abs(samples))) * 26000
    fade = min(int(sr*.008),len(samples)//2)
    samples[:fade] *= np.linspace(0,1,fade)
    samples[-fade:] *= np.linspace(1,0,fade)
    return samples,sr

def sentence(entry):
    if 'reading' not in entry: return entry['text']
    # Use the word spelling when dictionary pronunciation agrees; otherwise
    # use the curated reading, e.g. homographs and unusual readings.
    kana = pyopenjtalk.g2p(entry['text'], kana=True)
    return entry['text'] if normalize(kana)==normalize(entry['reading']) else entry['reading']

def build(entry):
    text = sentence(entry)
    if entry['kind']=='listening':
        chunks = re.split(r'(店員|客|女|男)：',text)
        segments = []
        if len(chunks)>1:
            for speaker, speech in zip(chunks[1::2],chunks[2::2]):
                if not speech.strip(): continue
                voice = {'店員':(0.90,2.0),'客':(0.86,-1.8),'女':(0.88,2.5),'男':(0.91,-2.5)}[speaker]
                audio,sr=render(speech,*voice)
                segments += [audio,np.zeros(int(sr*.25))]
        else:
            audio,sr=render(text,0.87);segments=[audio]
        samples=np.concatenate(segments)
    else:
        samples,sr=render(text)
    with io.BytesIO() as buf:
        with wave.open(buf,'wb') as wav:
            wav.setnchannels(1);wav.setsampwidth(2);wav.setframerate(sr)
            wav.writeframes(np.asarray(samples,dtype='<i2').tobytes())
        data=buf.getvalue()
    out=OUT/(entry['id']+'.mp3')
    subprocess.run(['ffmpeg','-hide_banner','-loglevel','error','-y','-f','wav','-i','pipe:0','-ac','1','-ar','24000','-codec:a','libmp3lame','-b:a','48k',str(out)],input=data,check=True)
    return {'id':entry['id'],'source':text,'kind':entry['kind'],'length':round(len(samples)/sr,2),'bytes':out.stat().st_size}

manifest=[]
old={}
if (OUT/'manifest.json').exists():
    old={x['id']:x for x in json.loads((OUT/'manifest.json').read_text())}
for i,entry in enumerate(entries,1):
    clip=OUT/(entry['id']+'.mp3')
    prior=old.get(entry['id'])
    if prior and clip.exists() and clip.stat().st_size==prior['bytes'] and prior['source']==sentence(entry):
        manifest.append(prior)
    else:
        manifest.append(build(entry))
    if i%25==0 or i==len(entries): print(f'{i}/{len(entries)} clips',flush=True)
(OUT/'manifest.json').write_text(json.dumps(manifest,ensure_ascii=False,indent=2)+'\n')
