"""Cleans label areas (garbled text, unapproved claims/seals) and writes web images.
Usage: python scripts/photos.py <folder with the original PNGs>"""
import sys, pathlib
from PIL import Image, ImageFilter, ImageDraw, ImageStat
files = sorted(pathlib.Path(sys.argv[1]).glob("1797914[56]*.png"))
# "t" = text rectangles, "s" = round seals (label coordinates in each original photo)
files += sorted(pathlib.Path(sys.argv[1]).glob("1797915[69]*.png"))
BOXES = {
 "glass": {"t": [(284,655,381,687)], "s": [(291,692,347,746)]},
 "toilet": {"t": [(291,633,382,667),(320,733,364,753)], "s": [(313,670,370,727)]},
 "floor": {"t": [(246,576,383,606),(243,668,388,699)], "s": [(289,612,345,666)]},
 "dish": {"t": [(362,774,501,808),(355,933,505,969)], "s": []},
 "hand": {"t": [(316,793,582,937),(370,952,480,976)], "s": []},
 "range": {"t": [(332,554,442,591),(530,546,632,580),(557,630,596,647),(735,515,840,545),
                 (733,616,842,648),(903,514,1028,542),(898,594,1030,622)],
           "s": [(365,589,406,628),(556,582,598,624),(942,544,984,584)]},
 "family": {"t": [(98,983,205,1047),(248,983,343,1001),(398,964,488,986),(424,1023,462,1038),
                  (547,948,646,973),(546,1006,644,1029),(682,915,776,941),(680,1011,776,1031)],
            "s": [(281,1001,315,1035),(425,985,459,1019),(573,977,607,1011)]},
 "grandfather": {"t": [(458,699,572,731),(452,774,570,803)], "s": [(484,733,526,775)]},
 "window": {"t": [(188,957,272,979)], "s": [(207,980,237,1010)]},
}
for name, src in zip(BOXES, files):
    im = Image.open(src).convert("RGB")
    paper = None
    for kind in ("t", "s"):
        for box in BOXES[name][kind]:
            if kind == "t":  # the median of a text box is the bare label colour
                paper = tuple(ImageStat.Stat(im.crop(box)).median)
            mask = Image.new("L", im.size)
            shape = ImageDraw.Draw(mask).rounded_rectangle if kind == "t" else ImageDraw.Draw(mask).ellipse
            shape(box, **({"radius": 10} if kind == "t" else {}), fill=255)
            colour = paper if kind == "t" else tuple(ImageStat.Stat(im.crop((box[0]-6,box[1],box[2]+6,box[3]))).median)
            im.paste(colour, (0, 0), mask.filter(ImageFilter.GaussianBlur(3)))
    im.save(f"public/products/{name}.webp", quality=88)
