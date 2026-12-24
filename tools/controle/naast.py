# naast.py uit.png hoogte foto[:x0,y0,x1,y1]=render.webp ... : zet foto en render naast elkaar op gelijke hoogte
import sys; from PIL import Image
out,h=sys.argv[1],int(sys.argv[2]); L=[]
def trim(i):
    b=i.getchannel('A').point(lambda v:255 if v>20 else 0).getbbox(); return i.crop(b)
for q in sys.argv[3:]:
    f,r=q.split('='); f,_,box=f.partition(':'); i=Image.open(f).convert('RGBA')
    if box: i=i.crop(tuple(int(v) for v in box.split(',')))
    j=trim(Image.open(r).convert('RGBA'))
    for k in (i,j): L.append(k.resize((round(k.width*h/k.height),h),Image.LANCZOS))
o=Image.new('RGBA',(sum(i.width+8 for i in L),h),'white'); x=0
for i in L: o.alpha_composite(i,(x,0)); x+=i.width+8
o.convert('RGB').save(out); print(o.size)
