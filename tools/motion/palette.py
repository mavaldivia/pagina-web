import sys, cv2, numpy as np
k = int(sys.argv[1]); files = sys.argv[2:]
px = []
for f in files:
    img = cv2.resize(cv2.imread(f), (320, 180))
    px.append(img.reshape(-1, 3))
px = np.vstack(px).astype(np.float32)
hsv = cv2.cvtColor(px.reshape(-1, 1, 3).astype(np.uint8), cv2.COLOR_BGR2HSV).reshape(-1, 3)
total = len(px)
keep = (hsv[:, 1] > 70) & (hsv[:, 2] > 90)
data = px[keep]
print(f'pixeles con color (saturacion > 70 y brillo > 90): {100*keep.mean():.1f} % del total')
crit = (cv2.TERM_CRITERIA_EPS + cv2.TERM_CRITERIA_MAX_ITER, 30, 1.0)
_, lab, cen = cv2.kmeans(data, k, None, crit, 3, cv2.KMEANS_PP_CENTERS)
counts = np.bincount(lab.ravel(), minlength=k)
for i in np.argsort(-counts):
    b, g, r = cen[i].astype(int)
    h = cv2.cvtColor(np.uint8([[cen[i]]]), cv2.COLOR_BGR2HSV)[0, 0]
    h = [int(x) for x in h]
    print(f'#{r:02x}{g:02x}{b:02x}  {100*counts[i]/len(data):4.1f} %  (tono {h[0]*2:3d} grados, sat {h[1]*100//255} %, brillo {h[2]*100//255} %)')
