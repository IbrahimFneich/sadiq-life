# Cuts partial-ayah clips from per-ayah recitations by word timings, snapping each cut into the nearest pause.
# cut.py OUT [CLIP ...] — with clip names, cuts only those (the others keep their files).
import json, subprocess, sys, numpy as np, pathlib
OUT = pathlib.Path(sys.argv[1]); SR = 44100; FR = 0.01
TMP = pathlib.Path('tmp'); TMP.mkdir(exist_ok=True)  # cuts that only feed a COMBO clip
REC = {'basit': (2, 'b'), 'minshawi': (9, 'm')}
SPANS = {  # clip: ((sura, ayah, first word), (sura, ayah, last word)); verses.py prints the spans (uthmani word numbers = quran-align's)
    '2-132a': ((2, 132, 6), (2, 132, 16))}  # wasiyya: «يا بنيّ إنّ الله اصطفى لكم الدين … مسلمون»
COMBO = {}  # clip: (head file, cut part) joined into one clip (Hussein: 3-178_179a); none here
SHIFT = {}  # (clip, reciter): s added to the span's start/end where the timings run early
# Every clip is cut from the per-ayah file ea/<reciter>-SSSAAA.mp3 by the quran-align word timings qa-S-A.json (dl_ea.sh): quran.com's
# chapter files and segments are blocked here, so the sisters' qdc/STALE/QC branches are gone.
def nwords(k): return sum(w['char_type_name'] == 'word' for w in json.load(open(f"w-{k.replace(':', '-')}.json"))['verse']['words'])
def word_t(r, su, ay, w, edge):
    """start (edge=0) or end (edge=1) of word w (1-based) in ms; (t, estimated?) — a segment holding several words is split evenly"""
    for a, b, t0, t1 in json.load(open(f'qa-{su}-{ay}.json'))[r]:
        if a <= w - 1 < b:
            if (edge == 0 and a == w - 1) or (edge == 1 and b == w): return (t0 if edge == 0 else t1), False
            return t0 + (t1 - t0) * (w - 1 - a + edge) / (b - a), True
    raise KeyError((r, su, ay, w))
def load(r, su, t0, t1, ay):
    a = ['ffmpeg', '-v', 'error', '-ss', f'{t0:.3f}', '-i', f'ea/{r}-{su:03d}{ay:03d}.mp3', '-t', f'{t1 - t0:.3f}', '-ac', '1', '-ar', str(SR), '-f', 's16le', '-']
    return np.frombuffer(subprocess.run(a, capture_output=True, check=True).stdout, np.int16).astype(np.float32) / 32768
def env(x):
    n = int(SR * FR); m = len(x) // n
    return 20 * np.log10(np.sqrt((x[:m * n].reshape(m, n) ** 2).mean(1)) + 1e-6)
def quiet_runs(e, thr, minlen):
    q = e < thr; runs, i = [], 0
    while i < len(q):
        if q[i]:
            j = i
            while j < len(q) and q[j]: j += 1
            if j - i >= minlen: runs.append((i, j))
            i = j
        else: i += 1
    return runs
report = []
for clip, ((su, ay, w0), (_, ay1, w1)) in SPANS.items():
    if sys.argv[2:] and clip not in sys.argv[2:]: continue
    for r in REC:
        ts, es = word_t(r, su, ay, w0, 0); te, ee = word_t(r, su, ay1, w1, 1)
        if w1 == nwords(f'{su}:{ay1}'): te = max(te, 1000 * float(subprocess.run(['ffprobe', '-v', 'error', '-show_entries', 'format=duration', '-of', 'csv=p=0', f'ea/{r}-{su:03d}{ay1:03d}.mp3'], capture_output=True, text=True).stdout) - 60)  # the ayah's last word: keep its whole madd, to the file's end
        ts = ts / 1000 + SHIFT.get((clip, r), (0, 0))[0]; te = te / 1000 + SHIFT.get((clip, r), (0, 0))[1]
        base = max(0, ts - 3); x = load(r, su, base, te + 3, ay); e = env(x); peak = np.percentile(e[int((ts - base) / FR):int((te - base) / FR)], 95)
        thr = peak - 25; runs = quiet_runs(e, thr, 8)  # a pause = >=80 ms at least 25 dB under the voice
        fs, fe = (ts - base) / FR, (te - base) / FR
        W = (2.5 if (es or ee) else 0.8) / FR
        cand = [(a, b) for a, b in runs if fs - W <= b <= fs + W and a <= fs + 0.1 / FR]  # a pause straddling/preceding the first word
        s_snap = bool(cand)
        if cand: a, b = min(cand, key=lambda p: abs(p[1] - fs)); s = max(a, b - 0.05 / FR)
        else: lo = max(0, int(fs - 0.05 / FR)); s = lo + int(np.argmin(e[lo:int(fs + 0.05 / FR) + 1]))  # no pause: the quietest point within 50 ms of the word boundary
        cand = [(a, b) for a, b in runs if fe - W <= a <= fe + W and b >= fe - 0.1 / FR]  # a pause straddling/following the last word
        e_snap = bool(cand)
        if cand: a, b = min(cand, key=lambda p: abs(p[0] - fe)); en = a + min(0.3 / FR, (b - a) * 0.6)
        else: lo = int(fe - 0.05 / FR); en = lo + int(np.argmin(e[lo:int(fe + 0.05 / FR) + 1]))
        s, en = max(0, int(s)), min(len(e) - 1, int(en))
        on = s + int(np.argmax(e[s:en] > peak - 30)); s = max(s, on - int(0.4 / FR))  # at most 0.4 s of silence before the voice
        y = x[int(s * FR * SR):int(en * FR * SR)].copy()
        fi, fo = int((.015 if s_snap else .06) * SR), int((.06 if e_snap else .15) * SR)  # no pause at a cut: a longer fade
        y[:fi] *= np.linspace(0, 1, fi); y[-fo:] *= np.linspace(1, 0, fo)  # (the sisters' copies had these inside the comment, so no fade ran)
        out = (TMP if clip in {c for _, c in COMBO.values()} else OUT) / f'{clip}-{r}.mp3'
        subprocess.run(['ffmpeg', '-v', 'error', '-y', '-f', 'f32le', '-ar', str(SR), '-ac', '1', '-i', '-', '-b:a', '64k', str(out)], input=y.tobytes(), check=True)
        edge_in, edge_out = e[s:s + 5].max() - peak, e[en - 5:en].max() - peak
        report.append(dict(clip=clip, r=r, words=f'{w0}..{w1}', want=round(te - ts, 2), got=round(len(y) / SR, 2), start=round(base + s * FR, 2),
                           snap=f"{'S' if s_snap else 's'}{'E' if e_snap else 'e'}", ds=round(base + s * FR - ts, 2), de=round(base + en * FR - te, 2), est='EST' if es or ee else '', head_db=round(float(edge_in)), tail_db=round(float(edge_out))))
for combo, (head, part) in COMBO.items():
    if sys.argv[2:] and combo not in sys.argv[2:] and part not in sys.argv[2:]: continue
    for r in REC:
        fc = '[0:a]aresample=44100,pan=mono|c0=c0[a0];[1:a]aresample=44100,pan=mono|c0=c0[a1];[a0][a1]concat=n=2:v=0:a=1[o]'
        subprocess.run(['ffmpeg', '-v', 'error', '-y', '-i', head.format(r=r), '-i', str(TMP / f'{part}-{r}.mp3'), '-filter_complex', fc, '-map', '[o]', '-ac', '1', '-ar', str(SR), '-b:a', '64k', str(OUT / f'{combo}-{r}.mp3')], check=True)
        print('combo', combo, r)
for d in report: print(d)
print('NO-PAUSE boundaries:'); [print(' ', d['clip'], d['r'], 'start' if d['snap'][0] == 's' else '', 'end' if d['snap'][1] == 'e' else '', d['ds'], d['de'], d['est']) for d in report if d['snap'] != 'SE']
json.dump(report, open('cut-report.json' if not sys.argv[2:] else 'cut-report-' + '-'.join(sys.argv[2:]) + '.json', 'w'), indent=0)
