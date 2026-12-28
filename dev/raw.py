# usage: python3 raw.py BOOK/VOL/PAGE ... -> full body text incl. poems (no cut at first </td>), footnotes kept
import re, html, pathlib, sys, subprocess
D = pathlib.Path(__file__).resolve().parent / 'pages'
for u in sys.argv[1:]:
    f = D / (u.replace('/','_') + '.html')
    if not f.exists() or f.stat().st_size < 3000:
        subprocess.run(['python3', str(D.parent/'pfetch.py'), u.rsplit('/',1)[0]+'/'+u.rsplit('/',1)[1]], capture_output=True)
    s = f.read_text(encoding='utf-8', errors='ignore')
    i = s.find('id="book-page-content"'); s = s[i:] if i >= 0 else s
    k = s.find("نام کتاب"); s = s[:k] if k > 0 else s
    s = re.sub(r'<div class="sticky-menue">.*?</div>', ' ', s, flags=re.S)
    s = re.sub(r'<script.*?</script>|<style.*?</style>', ' ', s, flags=re.S)
    s = re.sub(r'<br\s*/?>|</p>|</tr>', '\n', s); s = re.sub(r'</td>', ' ⁞ ', s)
    t = html.unescape(re.sub(r'<[^>]+>', ' ', s)); t = re.sub(r'[ \t\r]+', ' ', t)
    print('=====', u); print('\n'.join(l.strip() for l in t.split('\n') if l.strip()))
