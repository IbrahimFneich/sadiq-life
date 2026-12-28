# Builds ../narr-verses.json from the page's ﴿…﴾ blocks (../narr-src.json) + the uthmani word lists (w-S-A.json, see dl_ea.sh); prints the word spans
# cut.py needs. Run from dev/quran. KEYS: the block (section + the words its verse starts with) → ayah keys (checked word by word).
import json, re
src = json.load(open('../narr-src.json'))
KEYS = [('khayr', 'وَنُرِيدُ', ['28:5']), ('wasiyya', 'يَا بَنِيَّ', ['2:132']), ('ijmau', 'وَالَّذِينَ', ['13:21'])]  # (section, words the block's verse starts with, ayah keys)
# Mid-block verses are read by the TTS, so they get no entry: umm (3:134 «والله يحبّ المحسنين»), awja (50:16 «أقرب من حبل الوريد»),
# wasiyya (2:132 lead-in «هذا ما أوصى به يعقوب بنيه»), khamsa (2:156), kalimat (7:99), ashab (22:34 «بشّر المخبتين»), ziyara (24:36).
# All three recited verses stand alone in their block (khayr 28:5, wasiyya 2:132, ijmau 13:21): the lead-in block is spoken first.
FA = set()  # ayahs whose page quote drops a leading fa (Hussein: 33:23); none here
st = lambda t: re.sub(r'[ئً-ٰۖ-ۭـاٱأإآىيء\s]', '', t.replace('ؤ', 'و')).replace('ة', 'ه')
words = lambda k: [w['text_imlaei_simple'] for w in json.load(open(f"w-{k.replace(':', '-')}.json"))['verse']['words'] if w['char_type_name'] == 'word']
out = []
for sec, start, keys in KEYS:
    hits = [j for j, b in enumerate(src) if b[2] == sec and '﴿' + start in b[1]]; assert len(hits) == 1, (sec, start, hits); i = hits[0]
    raw = src[i][1]; frag = raw[raw.index('﴿') + 1:raw.rindex('﴾')]  # first ﴿ to last ﴾ 
    fw = [st(w) for w in re.sub('[﴿﴾]', ' ', frag).split() if st(w)]
    aw = [(k, j + 1, st(w)) for k in keys for j, w in enumerate(words(k))]
    nf, na = len(fw), len(aw)
    if keys[0] in FA: fw[0] = 'ف' + fw[0]
    span = next(((aw[s][:2], aw[s + nf - 1][:2]) for s in range(na - nf + 1) if [a[2] for a in aw[s:s + nf]] == fw), None)
    assert span, (i, keys, fw, [a[2] for a in aw])
    out.append({'keys': keys, 'frag': frag, 'nf': nf, 'na': na, 'pos': [span[0][1] - 1]})
    print(i, keys, f'words {nf}/{na}', 'span', span)
open('../narr-verses.json', 'w').write('[\n' + ',\n'.join(json.dumps(v, ensure_ascii=False) for v in out) + '\n]\n')
