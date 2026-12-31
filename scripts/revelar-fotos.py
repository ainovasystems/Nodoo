# Uso: python3 scripts/revelar-fotos.py (desde la raíz; necesita pillow y numpy)
# Revelado de las fotos originales: recupera sombras, neutraliza la dominante y enfoca.
# Solo ajuste de luz y color; no se añade ni se quita nada de la escena.
import numpy as np
from PIL import Image, ImageOps, ImageFilter
SRC='material-original/fotos/'
P={ # nombre: (archivo, levantar sombras, equilibrio de blancos)
 'sala':('atlantic1.jpg',.42,.5),'ventanales':('atlantic2.jpg',.5,.5),
 'puerto':('atlantic4.jpg',.75,.25),'puerto-alto':('IMG_6752.jpg',.45,.2),
 'vistas':('theoffice2.jpg',.75,.25),'despacho':('theoffice1.jpeg',.55,.5),
 'hive':('drive/IMG_6699.jpg',.4,.55),'hive-alfombra':('nose.jpg',.48,.55),
 'hive-luz':('drive/IMG_6738.jpg',.45,.7),'reunion':('IMG_8383.JPG.jpeg',.18,.3),
 'chatroom':('chatroom.jpg',.2,.4),'comunes':('IMG_8378.JPG.jpeg',.15,.2),
}
for name,(f,lift,wb) in P.items():
    im=ImageOps.exif_transpose(Image.open(SRC+f)).convert('RGB')
    im.thumbnail((2560,2560),Image.LANCZOS)
    a=np.asarray(im,dtype=np.float32)/255
    m=a.reshape(-1,3).mean(0); a=np.clip(a*(1+wb*(m.mean()/m-1)),0,1)
    L=(a@np.array([.299,.587,.114],np.float32))[...,None]
    # curva de sombras sobre la luminancia, conservando el color
    g=1-lift*.5
    L2=np.power(np.clip(L,1e-4,1),g)
    hi=np.percentile(L2,99.3); L2=np.clip(L2/max(hi,.75),0,1)
    L3=L2-.045*np.sin(2*np.pi*L2)   # contraste suave
    a=np.clip(a*(L3/np.clip(L,1e-4,1))**1.0,0,1)
    grey=(a@np.array([.299,.587,.114],np.float32))[...,None]
    a=np.clip(grey+(a-grey)*1.06,0,1)
    out=Image.fromarray((a*255+.5).astype(np.uint8)).filter(ImageFilter.UnsharpMask(1.4,55,2))
    for w in (800,1600,2560):
        v=out
        if out.width>w: v=out.resize((w,round(out.height*w/out.width)),Image.LANCZOS)
        v.save(f'public/img/v/{name}-{w}.webp',quality=80,method=5)
    print(name,out.size)
