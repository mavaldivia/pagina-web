import sys, glob, cv2, numpy as np
d, t0, fps, thr = sys.argv[1], float(sys.argv[2]), float(sys.argv[3]), float(sys.argv[4])
C = {
 'cian':    [((84, 120, 120), (98, 255, 255))],
 'azul':    [((100, 100, 90), (125, 255, 255))],
 'naranja': [((5, 150, 120), (20, 255, 255))],
 'verde':   [((45, 100, 80), (80, 255, 255))],
 'blanco':  [((0, 0, 200), (179, 40, 255))],
}
files = sorted(glob.glob(d + '/f_*.png'))
print('t(s)    ' + ' '.join(f'{k:>7}' for k in C) + '   dif   (raiz del area en px, cuadro de 640x360; dif = cambio medio entre cuadros)')
prev_row, prev_g = None, None
for i, f in enumerate(files):
    img = cv2.imread(f)
    hsv = cv2.cvtColor(img, cv2.COLOR_BGR2HSV)
    row = []
    for k, rngs in C.items():
        m = np.zeros(hsv.shape[:2], np.uint8)
        for lo, hi in rngs: m |= cv2.inRange(hsv, lo, hi)
        row.append(int(np.sqrt(m.sum() / 255)))
    g = cv2.cvtColor(img, cv2.COLOR_BGR2GRAY).astype(np.float32)
    dif = 0.0 if prev_g is None else float(np.abs(g - prev_g).mean())
    prev_g = g
    if prev_row is None or max(abs(a - b) for a, b in zip(row, prev_row)) >= thr:
        print(f'{t0 + i / fps:7.2f} ' + ' '.join(f'{v:7d}' for v in row) + f'  {dif:5.1f}')
        prev_row = row
