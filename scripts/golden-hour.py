# Golden-hour color grade for site photos.
# Usage: python3 scripts/golden-hour.py original.jpg public/images/out.jpg preview.jpg
import sys
from PIL import Image, ImageEnhance, ImageChops
src, out, prev = sys.argv[1:4]
im = Image.open(src).convert("RGB")
im.thumbnail((2400, 2400))
w, h = im.size
# Lift brightness and saturation a touch.
im = ImageEnhance.Brightness(im).enhance(1.08)
im = ImageEnhance.Color(im).enhance(1.18)
# Warm white balance: boost red, trim blue.
r, g, b = im.split()
r = r.point(lambda v: min(255, int(v * 1.10 + 6)))
g = g.point(lambda v: min(255, int(v * 1.03 + 2)))
b = b.point(lambda v: int(v * 0.82))
im = Image.merge("RGB", (r, g, b))
# Golden light from the upper right: a soft radial glow, screened over.
glow = Image.new("RGB", (w, h), (0, 0, 0))
mask = Image.radial_gradient("L").resize((int(w * 1.6), int(h * 1.6)))
mask = mask.point(lambda v: 255 - v)
mask = mask.point(lambda v: int(v * 0.75))
layer = Image.new("RGB", mask.size, (255, 178, 80))
glow_full = Image.new("RGB", mask.size, (0, 0, 0))
glow_full.paste(layer, (0, 0), mask)
cx, cy = int(w * 0.78), int(h * 0.12)
glow = glow_full.crop((mask.size[0] // 2 - cx, mask.size[1] // 2 - cy, mask.size[0] // 2 - cx + w, mask.size[1] // 2 - cy + h))
im = ImageChops.screen(im, glow)
# Amber wash over the sky, fading out by mid-frame.
wash = Image.new("RGB", (w, h), (255, 190, 110))
grad = Image.linear_gradient("L").resize((w, h)).point(lambda v: max(0, int((255 - v * 2) * 0.28)))
im = Image.composite(wash, im, grad)
im.save(out, quality=82, optimize=True, progressive=True)
im.resize((800, int(800 * h / w))).save(prev, quality=72)
