# puts the two hands on the one who signs, on the stage
from PIL import Image
import sys
S=Image.open('stage0.png').convert('RGBA'); K=int(sys.argv[1]) if len(sys.argv)>1 else 41  # one unit of the hand, in the stage's pixels
def put(f,wrist,tilt,mirror=False,low=-.06,K=K):
    im=Image.open(f).convert('RGBA'); u=480/2.6; cy=240+.55*u  # the wrist in the small picture
    im.paste((0,0,0,0),(0,int(cy-low*u),480,480))
    if mirror: im=im.transpose(Image.FLIP_LEFT_RIGHT)
    big=Image.new('RGBA',(960,960)); big.paste(im,(240,int(480-cy)))
    big=big.rotate(-tilt,Image.BICUBIC); k=K/u; w=int(960*k); big=big.resize((w,w),Image.LANCZOS); S.alpha_composite(big,(round(wrist[0]-w/2),round(wrist[1]-w/2)))
dy=.020*1440
put('sg-r.png',(1436,491+dy),20,True,K=34); put('sg-l.png',(1511,499+dy),17)
S.convert('RGB').save('stage.png')
