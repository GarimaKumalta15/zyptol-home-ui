"""Builds logo assets. Run: python scripts/assets.py"""
from PIL import Image, ImageChops
import pathlib, sys
pub = pathlib.Path("public")
if len(sys.argv) > 1:
    im = Image.open(sys.argv[1]).convert("RGB")
    diff = ImageChops.difference(im, Image.new("RGB", im.size, "white")).convert("L").point(lambda p: 255 if p > 25 else 0)
    im = im.crop(diff.getbbox())
    im.thumbnail((640, 640)); im.save(pub / "logo.webp", quality=90)
    for name, size in (("favicon.png", (64, 64)), ("og.png", (1200, 630))):
        canvas = Image.new("RGB", size, "white"); c = im.copy()
        c.thumbnail((int(size[0]*.9), int(size[1]*.9)))
        canvas.paste(c, ((size[0]-c.width)//2, (size[1]-c.height)//2)); canvas.save(pub / name)
