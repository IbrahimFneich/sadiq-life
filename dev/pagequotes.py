# usage: python3 dev/pagequotes.py PAGE.html QUOTES.txt -> every «…» on the page that is not inside a checked quote segment
import re, sys, importlib.util
spec = importlib.util.spec_from_file_location('cs', __file__.rsplit('/',1)[0] + '/check_sources.py')
src = open(spec.origin, encoding='utf-8').read().split('Q = [')[0]   # reuse norm() without running the checker
ns = {}; exec(src, ns); norm = ns['norm']
page = open(sys.argv[1], encoding='utf-8').read(); page = re.sub(r'<script.*?</script>|<style.*?</style>', ' ', page, flags=re.S)
page = re.sub(r'<[^>]+>', '', page)
segs = []
for l in open(sys.argv[2], encoding='utf-8').read().strip().split('\n'):
    if ' || ' in l: segs += [norm(x) for x in l.split(' || ')[1].split('…') if x.strip()]
bad = 0
for q in re.findall(r'«([^«»]+)»', page):
    for part in [x for x in q.split('…') if x.strip()]:
        n = norm(part)
        if len(n) < 6 or any(n in sg for sg in segs): continue
        bad += 1; print('NOT IN QUOTES:', part.strip()[:90])
print('unchecked:', bad)
