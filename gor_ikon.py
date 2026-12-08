#!/usr/bin/env python3
"""gor_ikon.py – ikoner och og-bild för Tidsstegen.
Motivet är en tidslinje med tre steg, ur spelet – ingen bokstav."""
import os
from PIL import Image, ImageDraw, ImageFont

TRA = (138, 90, 43, 255)
MORK = (93, 58, 26, 255)
CREME = (253, 248, 236, 255)
GULD = (232, 181, 58, 255)
HÄR = os.path.dirname(os.path.abspath(__file__))
UT = os.path.join(HÄR, "public")


def icon(size, full_bleed=False, safe=1.0):
    S = size * 4
    im = Image.new("RGBA", (S, S), (0, 0, 0, 0))
    d = ImageDraw.Draw(im)
    if full_bleed:
        d.rectangle([0, 0, S, S], fill=TRA)
    else:
        d.rounded_rectangle([0, 0, S - 1, S - 1], radius=int(S * 0.22), fill=TRA)
    k = S * safe
    m = (S - k) / 2
    y = m + k * 0.52
    d.rounded_rectangle([m + k * 0.14, y - k * 0.035, m + k * 0.80, y + k * 0.035],
                        radius=int(k * 0.035), fill=CREME)
    for cx, r, f in ((0.24, 0.105, CREME), (0.50, 0.105, CREME), (0.76, 0.165, GULD)):
        d.ellipse([m + k * cx - k * r, y - k * r, m + k * cx + k * r, y + k * r], fill=f,
                  outline=MORK, width=max(1, int(k * 0.018)))
    d.polygon([(m + k * 0.94, y), (m + k * 0.82, y - k * 0.075), (m + k * 0.82, y + k * 0.075)], fill=GULD)
    return im.resize((size, size), Image.LANCZOS)


def og():
    W, H = 1200, 630
    im = Image.new("RGB", (W, H), (247, 242, 230))
    d = ImageDraw.Draw(im)
    d.rectangle([0, 0, W, 14], fill=TRA)
    y = 300
    d.rounded_rectangle([180, y - 8, 1010, y + 8], radius=8, fill=(217, 201, 171))
    for cx, r, f in ((300, 44, (138, 90, 43)), (600, 44, (138, 90, 43)), (900, 60, (232, 181, 58))):
        d.ellipse([cx - r, y - r, cx + r, y + r], fill=f, outline=(47, 42, 36), width=3)
    d.polygon([(1070, y), (1015, y - 32), (1015, y + 32)], fill=(232, 181, 58))
    try:
        fb = ImageFont.truetype("/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf", 88)
        fs = ImageFont.truetype("/usr/share/fonts/truetype/dejavu/DejaVuSans.ttf", 38)
        fv = ImageFont.truetype("/usr/share/fonts/truetype/dejavu/DejaVuSans.ttf", 26)
    except OSError:
        fb = fs = fv = ImageFont.load_default()
    d.text((600, 150), "Tidsstegen", font=fb, fill=MORK, anchor="mm")
    d.text((600, 460), "Förr, nu och sedan", font=fs, fill=(74, 68, 60), anchor="mm")
    d.text((600, 515), "Historia åk 1–3 · tolv uppgifter", font=fs, fill=(107, 100, 85), anchor="mm")
    d.text((600, 575), "skolappar.org", font=fv, fill=(138, 122, 95), anchor="mm")
    im.save(os.path.join(UT, "og.png"))


def main():
    icon(512).save(os.path.join(UT, "icon-512.png"))
    icon(192).save(os.path.join(UT, "icon-192.png"))
    icon(512, full_bleed=True, safe=0.80).save(os.path.join(UT, "icon-maskable-512.png"))
    icon(192, full_bleed=True, safe=0.80).save(os.path.join(UT, "icon-maskable-192.png"))
    icon(180, full_bleed=True, safe=0.88).save(os.path.join(UT, "apple-touch-icon.png"))
    icon(48).save(os.path.join(UT, "favicon-48.png"))
    icon(512).save(os.path.join(UT, "favicon.png"))
    og()
    print("ikoner och og.png skrivna")


if __name__ == "__main__":
    main()
