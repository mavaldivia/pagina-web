import sys, glob, cv2, numpy as np
d = sys.argv[1]
rows = []
for i, f in enumerate(sorted(glob.glob(d + '/*.png'))):
    hsv = cv2.cvtColor(cv2.imread(f), cv2.COLOR_BGR2HSV)
    h, s, v = hsv[..., 0], hsv[..., 1], hsv[..., 2]
    blue = ((h >= 85) & (h <= 125) & (s > 120) & (v > 80)).mean()
    rows.append((i, v.mean(), blue))
def label(v, blue):
    if blue > 0.12 and v > 60: return 'presentador'
    if v < 70: return 'oscuro'
    if v > 170: return 'claro'
    return 'video/otro'
labs = [label(v, b) for _, v, b in rows]
segs, start = [], 0
for i in range(1, len(labs) + 1):
    if i == len(labs) or labs[i] != labs[start]:
        segs.append((start, i, labs[start])); start = i
# unir segmentos cortos (<3 s) con el anterior
clean = []
for a, b, l in segs:
    if clean and (b - a) < 3: clean[-1] = (clean[-1][0], b, clean[-1][2])
    elif clean and clean[-1][2] == l: clean[-1] = (clean[-1][0], b, l)
    else: clean.append((a, b, l))
tot = {}
for a, b, l in clean: tot[l] = tot.get(l, 0) + (b - a)
n = len(rows)
print('total por tipo:', {k: f'{v} s ({100*v/n:.0f} %)' for k, v in sorted(tot.items(), key=lambda x: -x[1])})
for a, b, l in clean:
    print(f'{a//60}:{a%60:02d}-{b//60}:{b%60:02d} ({b-a:>3} s) {l}')
