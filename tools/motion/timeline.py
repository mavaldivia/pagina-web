import sys, glob, cv2, numpy as np
d = sys.argv[1]; t0 = float(sys.argv[2]); step = int(sys.argv[3])
classes = {
 'rojo':   [((0,120,90),(6,255,255)), ((170,120,90),(179,255,255))],
 'rosa':   [((160,60,110),(169,200,255))],
 'cafe':   [((8,60,40),(18,255,200))],
 'amar':   [((20,120,150),(32,255,255))],
 'azul':   [((100,80,90),(125,255,255))],
 'verde':  [((35,60,100),(50,255,255))],
}
files = sorted(glob.glob(d + '/f_*.png'))
print('t(s)   ' + ' '.join(f'{k:>6}' for k in classes) + '  (raiz del area, px a 960x540)')
prev = None
for i, f in enumerate(files):
    if i % step: continue
    hsv = cv2.cvtColor(cv2.imread(f), cv2.COLOR_BGR2HSV)
    row = []
    for k, rngs in classes.items():
        m = np.zeros(hsv.shape[:2], np.uint8)
        for lo, hi in rngs:
            m |= cv2.inRange(hsv, lo, hi)
        row.append(int(np.sqrt(m.sum()/255)))
    print(f'{t0 + i/30:6.2f} ' + ' '.join(f'{v:6d}' for v in row))
