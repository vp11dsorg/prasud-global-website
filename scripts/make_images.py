from PIL import Image, ImageDraw
import math, os
OUT = os.path.expanduser("~/workspace/iv8-workstream1/prasud-website/public/images")
def draw_logo(d, cx, cy, r, lw):
    # stem + bowl (P) in emerald/teal
    d.line([(cx-r*0.55, cy+r*0.85),(cx-r*0.55, cy-r*0.75)], fill=(0,168,107), width=lw)
    d.arc([cx-r*0.55, cy-r*0.75, cx+r*0.75, cy+r*0.15], 270, 90, fill=(14,124,123), width=lw)
    d.arc([cx-r*0.55, cy-r*0.75, cx+r*0.75, cy+r*0.15], 90, 270, fill=(0,168,107), width=lw)
    d.ellipse([cx-r*0.1, cy-r*0.55, cx+r*0.55, cy-r*0.05], outline=(12,59,46), width=max(2,lw//3))
    d.ellipse([cx-r*0.55, cy+r*0.85-6, cx-r*0.55+12, cy+r*0.85+6], fill=(198,242,78))
    d.ellipse([cx+r*0.55, cy-r*0.75-5, cx+r*0.55+10, cy-r*0.75+5], fill=(198,242,78))
im = Image.new("RGBA", (512,512), (12,59,46,255))
d = ImageDraw.Draw(im); draw_logo(d, 256, 256, 150, 34)
im.save(f"{OUT}/favicon.png")
og = Image.new("RGB", (1200,630), (12,59,46))
d = ImageDraw.Draw(og); draw_logo(d, 220, 315, 130, 30)
d.text((400,250), "PRASUD", fill=(255,255,255))
d.text((400,330), "Global Technology & Consulting", fill=(198,242,78))
d.text((400,400), "Software  ·  Cloud  ·  Data & AI  ·  India", fill=(180,220,200))
og.save(f"{OUT}/og.png")
print("images done")
