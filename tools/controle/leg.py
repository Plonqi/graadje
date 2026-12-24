# leg.py uit.png foto basisfoto bx0 by0 bx1 by1 B H  mx0 my0 mx1 my1 schaal : legt een schuine foto of close-up vanzelf op een rechte basisfoto
# (bx0..by1 = de randen van het toestel daarin, B x H = de maat in mm) en maakt een uitsnede met een millimeterraster. Nodig: pip install opencv-python-headless.
import sys, math, numpy as np, cv2
uit,foto,basis=sys.argv[1:4]; bx0,by0,bx1,by1,B,H,a,b,c,d,s=map(float,sys.argv[4:15])
F=cv2.imread(foto); G=cv2.imread(basis); kf=1600/max(F.shape); kg=2400/max(G.shape)
f=cv2.cvtColor(cv2.resize(F,None,fx=kf,fy=kf,interpolation=cv2.INTER_AREA),cv2.COLOR_BGR2GRAY); g=cv2.cvtColor(cv2.resize(G,None,fx=kg,fy=kg,interpolation=cv2.INTER_AREA),cv2.COLOR_BGR2GRAY)
S=cv2.SIFT_create(12000,contrastThreshold=0.01); k1,d1=S.detectAndCompute(f,None); k2,d2=S.detectAndCompute(g,None)
m=[p for p,q in cv2.BFMatcher().knnMatch(d1,d2,k=2) if p.distance<0.72*q.distance]
P=np.float32([k1[x.queryIdx].pt for x in m])/kf; Q=np.float32([k2[x.trainIdx].pt for x in m])/kg
Q=(Q-[bx0,by0])*[B/(bx1-bx0),H/(by1-by0)]; Q=np.float32((Q-[a,b])*s)
M,ok=cv2.findHomography(P,Q,cv2.RANSAC,8); print(len(m),'paren,',int(ok.sum()),'goed')
o=cv2.warpPerspective(F,M,(round((c-a)*s),round((d-b)*s)),flags=cv2.INTER_AREA); h,w=o.shape[:2]; st=1 if s>=15 else 5
for i in range(math.ceil(a),int(c)+1):
    x=round((i-a)*s)
    if i%st==0: cv2.line(o,(x,0),(x,h),(0,0,255) if i%5==0 else (60,150,150),1)
    if i%5==0: cv2.putText(o,str(i),(x+2,11),0,.4,(255,0,0),1)
for i in range(math.ceil(b),int(d)+1):
    y=round((i-b)*s)
    if i%st==0: cv2.line(o,(0,y),(w,y),(0,0,255) if i%5==0 else (60,150,150),1)
    if i%5==0: cv2.putText(o,str(i),(1,y+12),0,.4,(255,0,0),1)
cv2.imwrite(uit,o)
