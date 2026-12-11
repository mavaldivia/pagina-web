import re, sys
src, dst, chunk = sys.argv[1], sys.argv[2], float(sys.argv[3])
txt = open(src, encoding='utf-8').read()
rows, last = [], ''
for b in re.split(r'\n\n+', txt.strip()):
    ln = b.split('\n')
    if len(ln) < 3: continue
    m = re.match(r'(\d+):(\d+):(\d+),(\d+) --> ', ln[1])
    if not m: continue
    h, mi, s, ms = map(int, m.groups())
    t = h*3600 + mi*60 + s + ms/1000
    new = ln[-1].strip()
    if not new or new == last: continue
    last = new
    rows.append((t, new))
out, cur_t, cur = [], None, []
for t, w in rows:
    if cur_t is None: cur_t = t
    if t - cur_t >= chunk:
        out.append((cur_t, ' '.join(cur))); cur_t, cur = t, []
    cur.append(w)
if cur: out.append((cur_t, ' '.join(cur)))
with open(dst, 'w', encoding='utf-8') as f:
    for t, s in out:
        f.write(f'{int(t//60)}:{t%60:04.1f}  {s}\n')
print(len(out), 'lineas;', sum(len(s.split()) for _, s in out), 'palabras')
