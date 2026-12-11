import sys, glob, cv2, numpy as np
d, t0, ta, tb = sys.argv[1], float(sys.argv[2]), float(sys.argv[3]), float(sys.argv[4])
files = sorted(glob.glob(d + '/f_*.png'))
prev = None; out = []
for i, f in enumerate(files):
    t = t0 + i/30
    if t < ta - 0.04 or t > tb: prev = None; continue
    g = cv2.cvtColor(cv2.imread(f), cv2.COLOR_BGR2GRAY).astype(np.float32)
    # el diagrama es sobre blanco: invertir para que lo dibujado pese
    g = 255 - g
    if prev is not None:
        (dx, dy), resp = cv2.phaseCorrelate(prev, g)
        out.append((t, dx, dy, resp))
    prev = g
ts = np.array([o[0] for o in out]); dx = np.array([o[1] for o in out]); dy = np.array([o[2] for o in out]); r = np.array([o[3] for o in out])
cum = np.cumsum(dx)
print(f'{"t":>7} {"dx/frame":>9} {"acum":>8} {"resp":>5}')
for k in range(0, len(ts), 3):
    print(f'{ts[k]:7.2f} {dx[k]:9.2f} {cum[k]:8.1f} {r[k]:5.2f}')
