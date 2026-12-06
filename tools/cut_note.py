# cut a note photographed on a plain warm background: the background is modelled per pixel (it can shade slightly),
# alpha comes from colour distance to it, and the background is taken back out of the soft edges, so what is left at an edge is warm and pale
import cv2, numpy as np, os, sys
from PIL import Image
src, slug, out = sys.argv[1], sys.argv[2], sys.argv[3]
a=np.asarray(Image.open(src).convert("RGB")).astype(np.float32)/255
lab=cv2.cvtColor(a,cv2.COLOR_RGB2LAB)
h,w=a.shape[:2]
border=np.concatenate([lab[:20].reshape(-1,3),lab[:, :20].reshape(-1,3),lab[:, -20:].reshape(-1,3)])
bg0=np.median(border,0)
d0=np.linalg.norm(lab-bg0,axis=2)
rough=(cv2.GaussianBlur(d0,(0,0),2)>12).astype(np.uint8)
rough=cv2.dilate(rough,np.ones((25,25),np.uint8))
# background model: fill the subject area from the surrounding background, smooth
sm=cv2.resize(a,(w//8,h//8),interpolation=cv2.INTER_AREA); rm=cv2.resize(rough,(w//8,h//8),interpolation=cv2.INTER_NEAREST)
bgs=cv2.inpaint((sm*255).astype(np.uint8),rm,15,cv2.INPAINT_TELEA).astype(np.float32)/255
bgs=cv2.GaussianBlur(bgs,(0,0),6); bg=cv2.resize(bgs,(w,h),interpolation=cv2.INTER_CUBIC)
blab=cv2.cvtColor(bg,cv2.COLOR_RGB2LAB)
# (6 Dec) the subject's shape comes from the rembg cut-out model (isnet-general-use), because pale subjects (apple flesh,
# almonds, ginger, white petals) sit too close to the beige to be told apart by colour; the background model above is still
# used to take the beige back out of the soft edges, and soft cast shadows are left out by the model
from rembg import remove, new_session
m=np.asarray(remove(Image.open(src).convert("RGB"),session=new_session("isnet-general-use"),only_mask=True)).astype(np.float32)/255
al=np.clip((m-0.08)/0.84,0,1)
if len(sys.argv)>4 and sys.argv[4]=="pale":   # a pale part the model drops (a heap of vanilla powder): add back what differs from the background by colour
    d=np.linalg.norm(lab-blab,axis=2); dl=lab[...,0]-blab[...,0]; dc=np.linalg.norm(lab[...,1:]-blab[...,1:],axis=2)
    d=np.where((dl<-7)&(dc<9),0,d)   # leave the soft cast shadow (the beige, only darker) out of the heap
    pm=(cv2.GaussianBlur(d,(0,0),4)>4).astype(np.uint8)
    pm=cv2.morphologyEx(pm,cv2.MORPH_CLOSE,np.ones((15,15),np.uint8)); pm=cv2.morphologyEx(pm,cv2.MORPH_OPEN,np.ones((9,9),np.uint8))
    n3,l3,s3,_=cv2.connectedComponentsWithStats(pm,8); pk=np.zeros_like(pm)
    for i in range(1,n3):
        if s3[i,4]>20000: pk[l3==i]=1   # the heap as one solid shape, so a pale heap is not half see-through (grey)
    al=np.maximum(al,cv2.GaussianBlur(pk.astype(np.float32),(0,0),1.5))
fg=np.clip((a-(1-al[...,None])*bg)/np.maximum(al[...,None],0.05),0,1)
# (6 Dec) inside the subject keep the photo's own colour: taking beige out of a white that the model holds at partial opacity turned sugar cubes blue grey
wk=np.clip((al-0.45)/0.3,0,1)[...,None]; fg=fg*(1-wk)+a*wk
fg=np.where(al[...,None]>0.02,fg,bg)
ys,xs=np.where(al>0.05); y0,y1,x0,x1=max(0,ys.min()-12),min(h,ys.max()+1),max(0,xs.min()-12),min(w,xs.max()+13)
im=Image.fromarray((np.dstack([fg,al])[y0:y1,x0:x1]*255).astype(np.uint8),"RGBA")
H=1100; im=im.resize((round(im.width*H/im.height),H),Image.LANCZOS)
os.makedirs(out,exist_ok=True); im.save(os.path.join(out,slug+".webp"),"WEBP",quality=90,alpha_quality=95,method=6)
A=np.asarray(im)[...,3].astype(np.float32)/255; L=np.asarray(im.convert("L")).astype(np.float32)/255
g=cv2.GaussianBlur(A,(0,0),25); dd=0.55*g/max(1e-3,g.max())+0.45*cv2.GaussianBlur(L*A,(0,0),8); dd=(dd-dd.min())/(dd.max()-dd.min())
Image.fromarray((dd*255).astype(np.uint8)).resize((im.width//2,im.height//2),Image.LANCZOS).save(os.path.join(out,slug+"-depth.webp"),"WEBP",quality=90)
print(slug, im.size, "bg", np.round(bg0,1), "bottom cover", round(float((np.asarray(im)[-3:,:,3]>128).mean()),3))
