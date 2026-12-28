# Recitation sources for this page; run from anywhere. The office FortiGuard filter blocks quran.com (api + verses) and everyayah.com
# ("Global Religion"), so this page uses mirrors that pass:
#   ea/<reciter>-SSSAAA.mp3  per-ayah files from cdn.islamic.network (= everyayah: Basit 192k and Minshawi 128k decode to the same PCM as
#                            Hussein Life's everyayah files; Parhizgar 48k has the same duration); N = the ayah's number in the whole mushaf.
#   w-S-A.json               the ayah's words from quranapi.pages.dev ("arabic1" = Tanzil uthmani, waqf marks dropped), in quran.com's shape
#                            so verses.py/cut.py read them unchanged. Word n here = word n of the quran-align timings.
#   qa-S-A.json              word timings (ms, per-ayah file) from cpfair/quran-align (CC BY 4.0, release 2016-11-24):
#                            Abdul_Basit_Murattal_64kbps (fits the 192k files within 30 ms) and Minshawy_Murattal_128kbps.
cd "$(dirname "$0")" && mkdir -p ea tmp
python3 - <<'EOF'
import json, os, subprocess, zipfile
C = [7,286,200,176,120,165,206,75,129,109,123,111,43,52,99,128,111,110,98,135,112,78,118,64,77,227,93,88,69,60,34,30,73,54,45,83,182,88,75,85,54,53,
     89,59,37,35,38,29,18,45,60,49,62,55,78,96,29,22,24,13,14,11,11,18,12,12,30,52,52,44,28,28,20,56,40,31,50,40,46,42,29,19,36,25,22,17,19,26,30,20,
     15,21,11,8,8,19,5,8,8,11,11,8,3,9,5,4,7,3,6,3,5,4,5,6]
N = lambda s, a: sum(C[:s - 1]) + a
REC = {'basit': (192, 'ar.abdulbasitmurattal'), 'minshawi': (128, 'ar.minshawi'), 'parhizgar': (48, 'ar.parhizgar')}
FULL = [(28, 5), (13, 21)]                       # khayr (al-Qasas 5), ijmau (al-Ra'd 21): three reciters
PART = [(2, 132)]                                # wasiyya (al-Baqara 132): Basit + Minshawi, cut by cut.py
get = lambda url, f: os.path.getsize(f) if os.path.exists(f) and os.path.getsize(f) else subprocess.run(['curl', '-s', '-f', '-L', '-m', '300', '-o', f, url]).returncode and print('FAIL', url)
for s, a in FULL + PART:
    for r, (br, ed) in REC.items():
        if r == 'parhizgar' and (s, a) not in FULL: continue
        get(f'https://cdn.islamic.network/quran/audio/{br}/{ed}/{N(s, a)}.mp3', f'ea/{r}-{s:03d}{a:03d}.mp3')
    f = f'w-{s}-{a}.json'
    if not os.path.exists(f):
        get(f'https://quranapi.pages.dev/api/{s}/{a}.json', 'tmp/q.json')
        words = [w for w in json.load(open('tmp/q.json'))['arabic1'].split() if w not in 'ۖۗۘۙۚۛۜ۝']
        json.dump({'verse': {'verse_key': f'{s}:{a}', 'words': [{'position': i + 1, 'char_type_name': 'word', 'text_imlaei_simple': w, 'text_uthmani': w} for i, w in enumerate(words)]}},
                  open(f, 'w'), ensure_ascii=False, indent=0); os.remove('tmp/q.json')
if not all(os.path.exists(f'qa-{s}-{a}.json') for s, a in PART):
    z = 'tmp/quran-align.zip'; get('https://github.com/cpfair/quran-align/releases/download/release-2016-11-24/quran-align-data-2016-11-24.zip', z)
    with zipfile.ZipFile(z) as zf:
        qa = {r: {(x['surah'], x['ayah']): x['segments'] for x in json.loads(zf.read(n))} for r, n in (('basit', 'Abdul_Basit_Murattal_64kbps.json'), ('minshawi', 'Minshawy_Murattal_128kbps.json'))}
    for s, a in PART:  # segments: [first word (0-based), last word + 1, start ms, end ms]
        json.dump({'source': 'cpfair/quran-align release-2016-11-24 (CC BY 4.0)', **{r: qa[r][(s, a)] for r in qa}}, open(f'qa-{s}-{a}.json', 'w'))
    os.remove(z)
print('done')
EOF
