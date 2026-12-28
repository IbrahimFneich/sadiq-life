# usage: python3 ctx.py BOOK/VOL/PAGE "regex" [width] -> matches with context on the raw page (harakat stripped for matching)
import re, sys, subprocess
H = re.compile('[ً-ْٰـ]')
u, pat = sys.argv[1], sys.argv[2]; w = int(sys.argv[3]) if len(sys.argv) > 3 else 250
t = subprocess.run(['python3', __file__.rsplit('/',1)[0] + '/raw.py', u], capture_output=True, text=True).stdout
t = H.sub('', re.sub(r'\s+', ' ', t)).replace('أ','ا').replace('إ','ا').replace('آ','ا').replace('ى','ي').replace('ة','ه')
p = H.sub('', pat).replace('أ','ا').replace('إ','ا').replace('آ','ا').replace('ى','ي').replace('ة','ه')
for m in re.finditer(p, t): print('>>', u, '::', t[max(0, m.start()-w):m.end()+w])
