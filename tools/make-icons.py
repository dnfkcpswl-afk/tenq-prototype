#!/usr/bin/env python3
"""Render the tenq. PWA icons from the same geometry as icon.svg.

Run from work/tenq/web/:  python3 tools/make-icons.py
Outputs icon-512.png, icon-192.png, apple-touch-icon-180.png.
Drawn at 4x and downsampled (LANCZOS) so edges are smooth without a
cairo/RenderPM backend.
"""
from PIL import Image, ImageDraw

IVORY = (248, 242, 230, 255)
INK = (56, 51, 44, 255)
LIGHT = (235, 196, 124, 255)
SWITCH = (242, 193, 78, 255)
SS = 4  # supersampling

# geometry in the 512-unit viewBox of icon.svg
STEM = [(256, 96), (256, 136)]
CAP = [(232, 136), (280, 136), (296, 176), (216, 176)]
SHADE = [(196, 176), (316, 176), (364, 300), (148, 300)]
GLOW = [(148, 300), (364, 300), (404, 384), (108, 384)]
DASH = (300, 300, 300, 346)
BULB = (256, 344, 21)


def s(pts):
    return [(x * SS, y * SS) for x, y in pts]


def draw_icon(size):
    n = 512 * SS  # draw in the 512-unit viewBox, then downscale to `size`
    img = Image.new("RGBA", (n, n), IVORY)
    d = ImageDraw.Draw(img)

    # glow plane first, so the shade sits on top of it
    d.polygon(s(GLOW), fill=(235, 196, 124, 107))  # 0.42 alpha

    # stem
    d.line(s(STEM), fill=INK, width=round(12 * SS))
    d.ellipse([(256 - 6) * SS, (96 - 6) * SS, (256 + 6) * SS, (96 + 6) * SS], fill=INK)

    # cap + shade
    d.polygon(s(CAP), fill=INK)
    d.polygon(s(SHADE), fill=INK)

    # dashed drop line from the shade to the bulb
    x0, y0, x1, y1 = DASH
    y = y0
    while y < y1:
        end = min(y + 9, y1)
        d.line([(x0 * SS, y * SS), (x1 * SS, end * SS)], fill=INK, width=round(9 * SS))
        y += 9 + 17

    # bulb: yellow fill with a dark ring (stroke is centred in the SVG)
    cx, cy, r = BULB
    d.ellipse([(cx - r) * SS, (cy - r) * SS, (cx + r) * SS, (cy + r) * SS], fill=SWITCH)
    d.ellipse([(cx - r - 4) * SS, (cy - r - 4) * SS, (cx + r + 4) * SS, (cy + r + 4) * SS],
              outline=INK, width=round(8 * SS))

    return img.resize((size, size), Image.LANCZOS).convert("RGB")


if __name__ == "__main__":
    for size, name in ((512, "icon-512.png"), (192, "icon-192.png"), (180, "apple-touch-icon-180.png")):
        draw_icon(size).save(name, "PNG", optimize=True)
        print("wrote", name, size)
