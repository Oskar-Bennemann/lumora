"""Nimmt die Tonspuren mit dem offenen KI-Sprachmodell VoxCPM2 auf und lässt jeden Absatz von Whisper gegenhören.

  erklaert:  src/content/erklaert/<lektion>.txt  ->  public/media/erklaert/<lektion>.mp3 + .json neben dem Text
  vorlesen:  src/content/vorlesen/<lektion>.txt  ->  public/media/vorlesen/<lektion>.mp3 + .json neben dem Text

Aufruf:  python scripts/sprache.py erklaert [lektion …]      (ohne Angabe: alles, was neu oder geändert ist)
         python scripts/sprache.py erklaert --teil 3/20      (dritter von zwanzig etwa gleich großen Teilen)
Läuft üblicherweise in .github/workflows/aufnahmen.yml. Benötigt einen laufenden llama-server mit VoxCPM2 (TTS_URL),
faster-whisper, num2words, numpy, soundfile und ffmpeg. Regeln für die Texte: docs/ERKLAERTEXTE.md
"""
import base64
import difflib
import hashlib
import io
import json
import os
import re
import subprocess
import sys
import tempfile
import time
import urllib.request
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
STIMME = ROOT / 'scripts/stimmen/stimme-6.flac'
URL = os.environ.get('TTS_URL', 'http://127.0.0.1:8091') + '/tts'
ENDE = time.time() + float(os.environ.get('MINUTEN', 1e6)) * 60
RATE = 48000
SEEDS = [7, 21, 42, 84, 168]
MEHR = [5, 11, 99, 123, 256, 333, 512, 777]  # für Absätze, die mit SEEDS undeutlich blieben
GAP = {'kapitel': 1.0, 'pause': 2.6, 'text': 0.6, 'h2': 0.7, 'h3': 0.55, 'li': 0.4, 'p': 0.55}  # Sekunden nach dem Stück
FORMAT = {'erklaert': '64k', 'vorlesen': '48k'}
SETUP = {'erklaert': 'voxcpm2-q8/stimme-6/1/', 'vorlesen': 'voxcpm2-q8/stimme-6/2/'}
ALT = {'vorlesen': 'voxcpm2-q8/stimme-6/1/'}  # Stand vor aussprache(): nur betroffene Absätze neu aufnehmen


def bloecke(src):
    """Erklärtext als Liste aus ('kapitel', Titel), ('pause', ''), ('text', Absatz)."""
    out = []
    for b in re.split(r'\n\s*\n', src.strip()):
        buf = []
        for x in [x.strip() for x in b.strip().split('\n')] + ['']:
            if x.startswith('## ') or x == '[pause]' or not x:
                if buf:
                    out.append(('text', re.sub(r'\[/?en\]', '', ' '.join(buf))))
                    buf = []
                if x:
                    out.append(('kapitel', x[3:]) if x.startswith('## ') else ('pause', ''))
            else:
                buf.append(x)
    return out


def stuecke(par, ziel=330):
    """Ganze Absätze klingen am natürlichsten. Nur sehr lange werden an Satzgrenzen geteilt."""
    if len(par) <= 420:
        return [par]
    out = ['']
    for s in re.split(r'(?<=[.!?…])\s+(?=[A-ZÄÖÜ„])', par):
        if out[-1] and len(out[-1]) + len(s) > ziel:
            out.append('')
        out[-1] = (out[-1] + ' ' + s).strip()
    if len(out) > 1 and len(out[-1]) < 60:
        letzter = out.pop()
        out[-1] += ' ' + letzter
    return out


RECHNEN = r'(?:Sinus|Kosinus|Tangens|Logarithmus|mal|durch|gleich|minus|plus|hoch|Quadrat|ungefähr|Wurzel aus|aus|Zähler)'


def aussprache(t):
    """VoxCPM2 versteht Klammern als Regieanweisung und verschluckt sie. Deshalb werden sie zu Einschüben oder ausgesprochen."""
    t = re.sub(r'\bMy\b', 'Mü', t).replace('rightleftharpoons', 'steht im Gleichgewicht mit').replace('SALT I,', 'Salt eins,')
    t = re.sub(r' (durch )?(\w) odot\b', lambda m: f" {m[1] or ''}{m[2]} der Sonne", t)
    t = re.sub(r'\bodot\b', 'der Sonne', t)
    t = re.sub(r'\b([1-5])\. (?=Mendel|Newton)', lambda m: ['Erste', 'Zweite', 'Dritte', 'Vierte', 'Fünfte'][int(m[1]) - 1] + ' ', t)
    t = re.sub(r'\b[LlWw]{4}\b', lambda m: ' '.join(m[0]), t)
    if re.search(r'Bindung|reagiert zu|\bCH \d', t):
        t = re.sub(r'\b(?:[CHON]|Na){2,}\b', lambda m: ' '.join(re.findall(r'Na|[CHON]', m[0])), t)
    klammer = re.compile(r'\(([^()]*)\)')
    while m := klammer.search(t):
        x, vor, nach = m[1].strip().rstrip(','), t[:m.start()], t[m.end():]
        name = re.search(r'(\w+)$', vor)
        if not x:
            neu = ' '
        elif name and x in ('I', 'II', 'III', 'IV'):
            neu = '-' + {'I': 'eins', 'II': 'zwei', 'III': 'drei', 'IV': 'vier'}[x] + ('' if nach.startswith('-') else ' ')
        elif name and re.fullmatch(r'[A-Z]', name[1]) and re.search(r';| mid ', x):
            neu = ' ' + re.sub(r' ?;| mid', ',', x) + ' '
        elif name and re.fullmatch(r'[A-Za-z]', name[1]):
            neu = f' von {x} '
        elif name and not re.fullmatch(r'\d+', name[1]):
            neu = f' {x} '
        elif name or vor.endswith(')') or vor.rstrip().endswith('Klammer zu') or re.search(RECHNEN + r' $', vor) or re.match(r' (?:hoch|Quadrat|mal|durch|gleich|minus|plus)\b', nach):
            neu = f' Klammer auf, {x}, Klammer zu '
        elif x[-1] in '.!?…':
            neu, nach = ', ' + (x.rstrip('.…') if re.match(r'\s*[.,;:!?]', nach) or x[-1] in '.…' else x) + (', ' if x[-1] in '.…' and nach.strip() else ' '), nach
        else:
            neu = f', {x}, '
        t = vor + neu + nach
    t = t.replace('(', ' ').replace(')', ' ')
    t = re.sub(r' mid ', ', für die gilt, ', t)
    t = re.sub(r'\s+', ' ', t)
    t = re.sub(r' (?=[.,;:!?])', '', t)
    t = re.sub(r',+(?=[.;:!?])', '', t)
    t = re.sub(r'([.;:!?]),', r'\1', t)
    t = re.sub(r',(?:\s*,)+', ',', t)
    return re.sub(r'^[\s,.;:]+', '', t).strip()


def norm(t, jahr=True):
    """Vergleichsform: Ziffern als Wörter, nur Buchstaben."""
    from num2words import num2words
    w = lambda n, **k: num2words(n, lang='de', **k)  # noqa: E731
    t = t.lower().replace('%', ' prozent ').replace('°', ' grad ').replace('=', ' gleich ').replace('+', ' plus ').replace('€', ' euro ').replace('²', ' quadrat ').replace('&', ' und ')
    t = re.sub(r'(?<=\d)[. ](?=\d{3}\b)', '', t)
    if jahr:
        t = re.sub(r'\b(1[1-9]\d\d)(er)?\b', lambda m: w(int(m[1]), to='year') + (m[2] or ''), t)
    t = re.sub(r'\b(\d+),(\d+)', lambda m: w(int(m[1])) + ' komma ' + ' '.join(w(int(c)) for c in m[2]), t)
    t = re.sub(r'\b(\d{1,2})\.(?= [a-zäöü])', lambda m: w(int(m[1]), to='ordinal'), t)
    t = re.sub(r'\d+', lambda m: ' ' + w(int(m[0])) + ' ', t)
    for a, b in (('ß', 'ss'), ('ph', 'f'), ('kilometer', 'km'), ('zentimeter', 'cm'), ('millimeter', 'mm'), ('kilogramm', 'kg'), ('milliliter', 'ml'), ('eins', 'ein')):
        t = t.replace(a, b)
    return re.sub(r'[^a-zäöü]', '', t)


def englisch(t):
    w = re.findall(r'[a-zäöüß]+', t.lower())
    en = sum(x in 'the and is not a with of to on for as are you your how what from or if but we i he she it no at have has had would will be been by that this they their there my his her'.split() for x in w)
    de = sum(x in 'der die das und ist nicht ein eine einen mit von zu den dem des im auf sich als auch wird sind man du wie was aus bei oder wenn aber nur noch wir ich er es kein am zum an einem alles so'.split() for x in w)
    return en > 1 and en > de and en / len(w) >= 0.2


def aehnlich(soll, ist):
    return max(difflib.SequenceMatcher(None, norm(soll, i), norm(ist, j), autojunk=False).ratio() for i in (True, False) for j in (True, False))


class Studio:
    def __init__(self):
        import numpy as np
        from faster_whisper import WhisperModel
        self.np = np
        self.ohr = WhisperModel(os.environ.get('WHISPER', 'large-v3-turbo'), device='cpu', compute_type='int8', cpu_threads=os.cpu_count())
        with tempfile.TemporaryDirectory() as tmp:
            subprocess.run(['ffmpeg', '-loglevel', 'error', '-i', str(STIMME), tmp + '/r.wav'], check=True)
            self.ref = base64.b64encode(Path(tmp + '/r.wav').read_bytes()).decode()
        self.bericht = []

    def hole(self, text, seed):
        import soundfile as sf
        r = urllib.request.Request(URL, json.dumps({'input': text, 'speaker_ref_b64': self.ref, 'seed': seed}).encode(), {'Content-Type': 'application/json'})
        a, rate = sf.read(io.BytesIO(urllib.request.urlopen(r, timeout=900).read()), dtype='float32')
        assert rate == RATE
        np = self.np
        n = RATE // 100
        rms = np.sqrt((a[:len(a) // n * n].reshape(-1, n) ** 2).mean(1) + 1e-12)
        laut = np.flatnonzero(rms > max(0.004, rms.max() * 0.02))
        if not len(laut):
            return a
        a = a[max(0, laut[0] - 4) * n:(laut[-1] + 10) * n].copy()
        k = min(len(a) // 2, RATE // 125)
        a[:k] *= np.linspace(0, 1, k)
        a[-k:] *= np.linspace(1, 0, k)
        aktiv = float(np.sqrt((rms[rms > rms.max() * 0.1] ** 2).mean()))
        return np.clip(a * min(2.2, max(0.45, 0.09 / aktiv)), -0.98, 0.98)

    def hoere(self, a, lang='de'):
        x = self.np.interp(self.np.arange(0, len(a), 3), self.np.arange(len(a)), self.np.convolve(a, self.np.ones(3) / 3, 'same')).astype('float32')
        g, _ = self.ohr.transcribe(x, language=lang, beam_size=1, condition_on_previous_text=False)
        return ' '.join(s.text.strip() for s in g)

    def sprich(self, text, wo, seeds=SEEDS):
        """Nimmt auf, hört gegen und wiederholt mit anderem Startwert, bis der Text stimmt."""
        text = aussprache(text)
        zeichen, best = max(1, len(norm(text))), None
        genug = 0.95 if zeichen > 60 else 0.9 if zeichen > 25 else 0.8
        for seed in seeds:
            a = self.hole(text, seed)
            ist = self.hoere(a, 'en' if englisch(text) else 'de')
            q = aehnlich(text, ist)
            tempo = zeichen / (len(a) / RATE)  # Buchstaben je Sekunde, außerhalb des Üblichen stimmt etwas nicht
            if zeichen > 25 and not 8 < tempo < 22:
                q -= 0.15
            if best is None or q > best[0]:
                best = (q, a, ist, seed)
            if q >= genug:
                break
        if best[0] < genug or best[3] != seeds[0]:
            self.bericht.append({'wo': wo, 'q': round(best[0], 2), 'seed': best[3], 'soll': text, 'ist': best[2]})
        return best[1]


RAHMEN, TAKT, VORLAUF = 216, 0.036, 0.16  # Bytes und Sekunden je MP3-Rahmen bei 48 kbit/s und 32 kHz


def rahmen(b):
    """MP3-Rahmen ohne Kopfdaten."""
    i = 10 + (b[6] << 21 | b[7] << 14 | b[8] << 7 | b[9]) if b[:3] == b'ID3' else 0
    r = [b[k:k + RAHMEN] for k in range(i, len(b) - RAHMEN + 1, RAHMEN)]
    assert all(x[0] == 0xFF and x[1] & 0xE0 == 0xE0 for x in r), 'unerwartetes MP3-Format'
    return r[1:] if b'Info' in r[0][:60] or b'Xing' in r[0][:60] else r


def bessere_nach(s, f, js, mp3, v, zeilen, nochmal, nur=None):
    """Ersetzt einzelne Absätze einer fertigen Aufnahme. Alle anderen bleiben Bit für Bit gleich, geschnitten wird in den Pausen."""
    import numpy as np
    import soundfile as sf
    alt, at = rahmen(mp3.read_bytes()), json.loads(js.read_text())['at']
    x = np.frombuffer(subprocess.run(['ffmpeg', '-loglevel', 'error', '-i', str(mp3), '-f', 'f32le', '-ac', '1', '-ar', '16000', '-'], capture_output=True, check=True).stdout, np.float32)
    rms = np.sqrt((x[:len(x) // 160 * 160].reshape(-1, 160) ** 2).mean(1))
    pegel = float(np.sqrt((rms[rms > rms.max() * 0.1] ** 2).mean())) / 0.09
    schnitt = [0] + [round((a - VORLAUF) / TAKT) for a in at[1:]] + [len(alt)]
    neu, zeit, n = [], [], 0
    for i, (tag, text) in enumerate(zeilen):
        zeit.append(round(len(neu) * TAKT + (at[0] if i == 0 else VORLAUF), 1))
        if (i not in nur) if nur else aussprache(text) == text and i not in nochmal:
            neu += alt[schnitt[i]:schnitt[i + 1]]
            continue
        if time.time() > ENDE:
            return None
        n += 1
        stille = lambda sek: np.zeros(int(RATE * sek), dtype=np.float32)  # noqa: E731
        teile = [stille(at[0] if i == 0 else VORLAUF)]
        for k, y in enumerate(stuecke(aussprache(text))):
            teile += [stille(0.35)] * (k > 0) + [s.sprich(y, f'{f.stem}/{i}', MEHR if i in nochmal else SEEDS)]
        teile.append(stille(GAP.get(tag, 0.5) - VORLAUF))
        with tempfile.TemporaryDirectory() as tmp:
            sf.write(tmp + '/a.wav', np.clip(np.concatenate(teile) * pegel, -0.9, 0.9), RATE)
            subprocess.run(['ffmpeg', '-loglevel', 'error', '-i', tmp + '/a.wav', '-ar', '32000', '-ac', '1', '-b:a', '48k', '-reservoir', '0', '-write_xing', '0', '-id3v2_version', '0', tmp + '/a.mp3'], check=True)
            neu += rahmen(Path(tmp + '/a.mp3').read_bytes())
    mp3.write_bytes(b''.join(neu))
    js.write_text(json.dumps({'v': v, 'sec': round(len(neu) * TAKT), 'at': zeit}) + '\n')
    return n


def quellen(art):
    return sorted((ROOT / 'src/content' / art).glob('*.txt'))


def fertig(art, f):
    v = hashlib.sha256((SETUP[art] + f.read_text()).encode()).hexdigest()[:10]
    js, mp3 = f.with_suffix('.json'), ROOT / f'public/media/{art}/{f.stem}.mp3'
    return v, js, mp3, js.exists() and mp3.exists() and json.loads(js.read_text())['v'] == v


def main():
    art, rest = sys.argv[1], sys.argv[2:]
    dateien = quellen(art)
    if rest[:1] == ['--teil']:
        i, n = map(int, rest[1].split('/'))
        offen, toepfe = [f for f in dateien if not fertig(art, f)[3]], [[0, []] for _ in range(n)]
        for f in sorted(offen, key=lambda f: -f.stat().st_size):
            t = min(toepfe, key=lambda x: x[0])
            t[0] += f.stat().st_size
            t[1].append(f)
        dateien = toepfe[i - 1][1]
    elif rest:
        dateien = [f for f in dateien if f.stem in rest]
    if not dateien:
        return
    import numpy as np
    import soundfile as sf
    s = Studio()
    undeutlich = ROOT / 'scripts/nochmal.json'
    nochmal = json.loads(undeutlich.read_text()) if undeutlich.exists() else {}
    for f in dateien:
        v, js, mp3, ok = fertig(art, f)
        if ok:
            continue
        if art in ALT and js.exists() and mp3.exists() and json.loads(js.read_text())['v'] == hashlib.sha256((ALT[art] + f.read_text()).encode()).hexdigest()[:10]:
            n = bessere_nach(s, f, js, mp3, v, [tuple(x.split('\t', 1)) for x in f.read_text().splitlines() if x], nochmal.get(f.stem, []))
            print(f.stem, f'{n} Absätze nachgebessert' if n is not None else 'Zeit abgelaufen, der Rest folgt im nächsten Lauf', flush=True)
            schreibe_bericht(art, s, None)
            continue
        roh = bloecke(f.read_text()) if art == 'erklaert' else [tuple(x.split('\t', 1)) for x in f.read_text().splitlines() if x]
        teile, t, at, neu = [], 0.0, [], len(s.bericht)

        def put(a):
            nonlocal t
            teile.append(a)
            t += len(a) / RATE
        still = lambda x: put(np.zeros(int(RATE * x), dtype=np.float32))  # noqa: E731
        still(0.25)
        for nr, (art_, x) in enumerate(roh):
            if time.time() > ENDE:
                print(f'{f.stem}: Zeit abgelaufen, der Rest folgt im nächsten Lauf', flush=True)
                schreibe_bericht(art, s, f.stem)
                return
            if art_ == 'kapitel':
                if nr:
                    still(GAP['kapitel'])
            elif art_ == 'pause':
                still(GAP['pause'])
            else:
                at.append(round(t, 1))
                for k, y in enumerate(stuecke(x)):
                    if k:
                        still(0.35)
                    put(s.sprich(y, f'{f.stem}/{len(at) - 1}'))
                still(GAP.get(art_, 0.5))
        mp3.parent.mkdir(parents=True, exist_ok=True)
        with tempfile.TemporaryDirectory() as tmp:
            sf.write(tmp + '/a.wav', np.concatenate(teile), RATE)
            subprocess.run(['ffmpeg', '-y', '-loglevel', 'error', '-i', tmp + '/a.wav', '-af', 'loudnorm=I=-18:TP=-2:LRA=9', '-ar', '32000', '-ac', '1', '-b:a', FORMAT[art], str(mp3)], check=True)
        js.write_text(json.dumps({'v': v, 'sec': round(t), 'at': at}) + '\n')
        print(f.stem, f'{t / 60:.1f} min, {len(s.bericht) - neu} Wiederholungen', flush=True)
        schreibe_bericht(art, s, None)


def schreibe_bericht(art, s, ohne):
    d = ROOT / 'bericht'
    d.mkdir(exist_ok=True)
    zeilen = [b for b in s.bericht if b['wo'].split('/')[0] != ohne]
    (d / f"{art}-{os.environ.get('TEIL', 'lokal')}.json").write_text(json.dumps(zeilen, ensure_ascii=False, indent=1))


if __name__ == '__main__':
    main()
