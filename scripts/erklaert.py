"""Erzeugt die gesprochenen Erklärungen public/media/erklaert/<lektion>.mp3 aus src/content/erklaert/<lektion>.txt.

Aufruf:  SUPERTONIC_DIR=/pfad python3 scripts/erklaert.py [lektion …]     (ohne Angabe: alles, was neu oder geändert ist)
SUPERTONIC_DIR enthält das sherpa-onnx-Paket „sherpa-onnx-supertonic-3-tts-int8-2026-05-11“ (Modell unter OpenRAIL-M, Beispielcode unter MIT).
Benötigt: sherpa-onnx, numpy, soundfile und ffmpeg. Regeln für die Texte: docs/ERKLAERTEXTE.md
Zeitmarken je Absatz stehen in src/content/erklaert/<lektion>.json.
"""
import hashlib
import json
import os
import re
import subprocess
import sys
import tempfile
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
TXT, OUT = ROOT / 'src/content/erklaert', ROOT / 'public/media/erklaert'
VOICE, SPEED, STEPS = int(os.environ.get('VOICE', 2)), 1.0, 8
GAP_SENT, GAP_PARA, GAP_CHAPTER, GAP_THINK = 0.22, 0.55, 1.0, 2.6  # Sekunden
SETUP = f'{VOICE}/{SPEED}/{STEPS}/{GAP_SENT}/{GAP_PARA}/{GAP_CHAPTER}/{GAP_THINK}/1'


def blocks(src):
    """Liste aus ('kapitel', Titel), ('pause', ''), ('text', Absatz)."""
    out = []
    for b in re.split(r'\n\s*\n', src.strip()):
        lines = [x.strip() for x in b.strip().split('\n')]
        buf = []
        for x in lines + ['']:
            if x.startswith('## ') or x == '[pause]' or not x:
                if buf:
                    out.append(('text', ' '.join(buf)))
                    buf = []
                if x:
                    out.append(('kapitel', x[3:]) if x.startswith('## ') else ('pause', ''))
            else:
                buf.append(x)
    return out


def chunks(par):
    """(Sprache, Text): englische Teile getrennt, sonst nach Sätzen, kurze Sätze zusammen."""
    for i, seg in enumerate(re.split(r'\[en\](.*?)\[/en\]', par)):
        lang = 'en' if i % 2 else 'de'
        cur = ''
        for s in re.split(r'(?<=[.!?…])\s+', seg.strip()):
            if not re.search(r'\w', s):
                continue
            if cur and len(cur) + len(s) > 170:
                yield lang, cur
                cur = s
            else:
                cur = (cur + ' ' + s).strip()
        if cur:
            yield lang, cur


def main():
    import numpy as np
    import sherpa_onnx as so
    import soundfile as sf
    d = Path(os.environ['SUPERTONIC_DIR'])
    m = so.OfflineTtsSupertonicModelConfig(*[str(d / f) for f in ('duration_predictor.int8.onnx', 'text_encoder.int8.onnx', 'vector_estimator.int8.onnx', 'vocoder.int8.onnx', 'tts.json', 'unicode_indexer.bin', 'voice.bin')])
    tts = so.OfflineTts(so.OfflineTtsConfig(model=so.OfflineTtsModelConfig(supertonic=m, num_threads=int(os.environ.get('THREADS', 2)))))
    rate = tts.sample_rate

    def say(lang, text):
        c = so.GenerationConfig()
        c.sid, c.speed, c.num_steps, c.extra = VOICE, SPEED, STEPS, {'lang': lang}
        a = np.array(tts.generate(text if text[-1] in '.!?…,;:' else text + '.', c).samples, dtype=np.float32)
        loud = np.flatnonzero(np.abs(a) > 0.01)  # Stille am Rand entfernen, Pausen setzt das Skript
        return a[max(0, loud[0] - rate // 50):loud[-1] + rate // 25] if len(loud) else a

    OUT.mkdir(parents=True, exist_ok=True)
    for f in [TXT / f'{n}.txt' for n in sys.argv[1:]] or sorted(TXT.glob('*.txt')):
        src, js, mp3 = f.read_text(), f.with_suffix('.json'), OUT / f'{f.stem}.mp3'
        v = hashlib.sha256((SETUP + src).encode()).hexdigest()[:10]
        if js.exists() and mp3.exists() and json.loads(js.read_text())['v'] == v:
            continue
        parts, t, at, n = [], 0.0, [], 0

        def put(a):
            nonlocal t
            parts.append(a)
            t += len(a) / rate
        quiet = lambda s: put(np.zeros(int(rate * s), dtype=np.float32))  # noqa: E731
        for kind, x in blocks(src):
            if kind == 'kapitel':
                quiet(GAP_CHAPTER if n else 0.3)
            elif kind == 'pause':
                quiet(GAP_THINK)
            else:
                at.append(round(t, 1))
                for k, (lang, s) in enumerate(chunks(x)):
                    if k:
                        quiet(GAP_SENT if lang == 'de' else 0.12)
                    put(say(lang, s))
                quiet(GAP_PARA)
                n += 1
        with tempfile.TemporaryDirectory() as tmp:
            sf.write(tmp + '/a.wav', np.concatenate(parts), rate)
            subprocess.run(['ffmpeg', '-y', '-loglevel', 'error', '-i', tmp + '/a.wav', '-af', 'loudnorm=I=-18:TP=-2:LRA=9', '-ar', '24000', '-ac', '1', '-b:a', '48k', str(mp3)], check=True)
        js.write_text(json.dumps({'v': v, 'sec': round(t), 'at': at}) + '\n')
        print(f.stem, f'{t / 60:.1f} min', flush=True)


if __name__ == '__main__':
    main()
