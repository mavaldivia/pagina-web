import sys, glob, cv2, numpy as np
d, t0w, cls, ta, tb = sys.argv[1], float(sys.argv[2]), sys.argv[3], float(sys.argv[4]), float(sys.argv[5])
R = {'rojo': [((0,120,90),(6,255,255)), ((170,120,90),(179,255,255))],
     'cafe': [((8,60,40),(18,255,200))], 'amar': [((20,120,150),(32,255,255))],
     'azul': [((100,80,90),(125,255,255))], 'verde': [((35,60,100),(50,255,255))]}[cls]
files = sorted(glob.glob(d + '/f_*.png'))
ts, vs = [], []
for i, f in enumerate(files):
    t = t0w + i/30
    if t < ta or t > tb: continue
    hsv = cv2.cvtColor(cv2.imread(f), cv2.COLOR_BGR2HSV)
    m = np.zeros(hsv.shape[:2], np.uint8)
    for lo, hi in R: m |= cv2.inRange(hsv, lo, hi)
    ts.append(t); vs.append(np.sqrt(m.sum()/255))
ts, vs = np.array(ts), np.array(vs)
v0, v1 = vs[:3].mean(), vs[-3:].mean()
p = (vs - v0) / (v1 - v0)
on = ts[np.argmax(p > 0.03)]
end = ts[np.argmax(p > 0.97)]
t10 = ts[np.argmax(p > 0.10)]; t50 = ts[np.argmax(p > 0.50)]; t90 = ts[np.argmax(p > 0.90)]
print(f'{cls}: tamaño {v0:.0f} -> {v1:.0f} px (x{v1/v0:.2f}) | inicio {on:.2f}s | 10%% {t10-on:.2f}s | 50%% {t50-on:.2f}s | 90%% {t90-on:.2f}s | 97%% {end-on:.2f}s | pico {p.max():.2f}')
E = {
 'ease-out cuad': lambda x: 1-(1-x)**2,
 'ease-out cubic': lambda x: 1-(1-x)**3,
 'ease-out quart': lambda x: 1-(1-x)**4,
 'ease-out quint': lambda x: 1-(1-x)**5,
 'ease-out expo': lambda x: np.where(x>=1, 1, 1-2**(-10*x)),
 'ease-in-out cubic': lambda x: np.where(x<.5, 4*x**3, 1-(-2*x+2)**3/2),
 'ease-out back': lambda x: 1+2.70158*(x-1)**3+1.70158*(x-1)**2,
 'lineal': lambda x: x,
}
res = []
for name, fn in E.items():
    best = (9, 0, 0)
    for s in np.arange(ts[0]-0.2, on+0.2, 1/60):
        for dur in np.arange(0.3, 2.5, 0.02):
            x = np.clip((ts - s)/dur, 0, 1)
            err = np.mean((fn(x) - p)**2)
            if err < best[0]: best = (err, s, dur)
    res.append((best[0], name, best[1], best[2]))
for err, name, s, dur in sorted(res)[:4]:
    print(f'   {name:<18} error {np.sqrt(err):.3f}  duracion {dur:.2f}s')
print('   curva (t desde inicio : progreso):', ' '.join(f'{t-on:.2f}:{x:.2f}' for t, x in list(zip(ts, p))[::2] if -0.1 < t-on < 1.6))
