# mm.py naam foto x0 y0 x1 y1  B H  mx0 my0 mx1 my1  schaal : millimeterraster over een foto (vak in pixels = B x H mm); maakt mm/<naam>-g.png
import os,sys; os.makedirs('mm',exist_ok=True)
from PIL import Image,ImageDraw
n,f=sys.argv[1:3]; x0,y0,x1,y1,W,H,a,b,c,d,k=map(float,sys.argv[3:14])
im=Image.open(f'{f if '/' in f else 'im/'+f+'.png'}').convert('RGB')
sx,sy=(x1-x0)/W,(y1-y0)/H
im=im.crop((x0+a*sx,y0+b*sy,x0+c*sx,y0+d*sy)).resize((round((c-a)*k),round((d-b)*k)),Image.LANCZOS)
im.save(f'mm/{n}.png')
o=Image.new('RGB',(im.width+26,im.height+18),'white'); o.paste(im,(26,18)); q=ImageDraw.Draw(o)
for i in range(0,int(c-a)+1,5):
    x=26+i*k; q.line((x,18,x,o.height),fill=(255,60,60) if i%10==0 else (255,170,60)); q.text((x-5,3),str(i),fill='red')
for i in range(0,int(d-b)+1,5):
    y=18+i*k; q.line((26,y,o.width,y),fill=(255,60,60) if i%10==0 else (255,170,60)); q.text((2,y-5),str(i),fill='red')
o.save(f'mm/{n}-g.png')
