# The part of the hero photo that stands behind the emblem at 1440x900, as raw RGB for glass.c.
from PIL import Image
im=Image.open('../../public/img/hero-home.webp').convert('RGB'); w=int(im.width*860/im.height); im=im.resize((w,860)); o=int((w-694)*.82)
open('photo.rgb','wb').write(im.crop((o,0,o+694,860)).tobytes())
