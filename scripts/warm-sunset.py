# Shift pink/purple dusk tones toward golden amber (used on the Finger Lakes hero).
# Usage: python3 scripts/warm-sunset.py original.jpg out.jpg
import sys, numpy as np
from PIL import Image, ImageOps
src, out = sys.argv[1:3]
im = ImageOps.exif_transpose(Image.open(src)).convert("RGB"); im.thumbnail((2400,2400))
hsv = np.asarray(im.convert("HSV")).astype(np.float32)
h, s, v = hsv[...,0]*360/255, hsv[...,1], hsv[...,2]
# Rotate pinks/magentas/purples (250..360 and 0..20 deg) toward golden amber (~32 deg)
hh = np.where(h < 60, h + 360, h)  # unwrap so 0..60 sits above 360
mask = np.clip(1 - np.abs(hh - 330) / 90, 0, 1)  # strongest at 330 (pink), fades by 240 / 420
target = 36 + 360
newh = hh + (target - hh) * mask * 0.85
newh = np.mod(newh, 360)
s2 = np.clip(s * (1 + 0.7*mask) + 18*mask, 0, 255)
hsv2 = np.stack([newh*255/360, s2, v], -1).astype(np.uint8)
im2 = Image.fromarray(hsv2, "HSV").convert("RGB")
a = np.asarray(im2).astype(np.float32)
# gentle warm white balance
a[...,0] *= 1.05; a[...,1] *= 1.01; a[...,2] *= 0.88
Image.fromarray(np.clip(a,0,255).astype(np.uint8)).save(out, quality=80, optimize=True, progressive=True)
from PIL import ImageEnhance
im3 = Image.open(out); im3 = ImageEnhance.Contrast(im3).enhance(1.08); im3 = ImageEnhance.Color(im3).enhance(1.12)
im3.save(out, quality=80, optimize=True, progressive=True)
