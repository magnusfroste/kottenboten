#!/usr/bin/env python3
"""Ikoner för Kottenboten: ett litet robotansikte på skogsgrön botten."""
import os
from PIL import Image, ImageDraw

ACC = (110, 127, 78)
PAPER = (251, 246, 236)
GULD = (232, 185, 74)

HERE = os.path.dirname(os.path.abspath(__file__))
PUB = os.path.join(HERE, "public")


def draw(size, maskable=False):
    S = size * 4
    im = Image.new("RGB", (S, S), ACC)
    d = ImageDraw.Draw(im)
    k = 0.72 if maskable else 0.84
    side = S * 0.52 * k
    x0 = (S - side) / 2
    y0 = (S - side) / 2 + S * 0.02
    r = int(side * 0.22)
    t = max(2, int(S * 0.028))
    d.rounded_rectangle([x0, y0, x0 + side, y0 + side], radius=r, fill=PAPER)
    # antenn
    ax = x0 + side / 2
    d.line([ax, y0, ax, y0 - side * 0.16], fill=PAPER, width=t * 2)
    d.ellipse([ax - side * 0.055, y0 - side * 0.24, ax + side * 0.055, y0 - side * 0.13], fill=GULD)
    # ögon
    er = side * 0.13
    ey = y0 + side * 0.42
    for cx in (x0 + side * 0.32, x0 + side * 0.68):
        d.ellipse([cx - er, ey - er, cx + er, ey + er], fill=ACC)
    # mun
    my = y0 + side * 0.70
    d.arc([x0 + side * 0.32, my - side * 0.10, x0 + side * 0.68, my + side * 0.16],
          10, 170, fill=ACC, width=t * 2)
    return im.resize((size, size), Image.LANCZOS)


def main():
    for size in (512, 192):
        draw(size).save(os.path.join(PUB, f"icon-{size}.png"))
    draw(512, maskable=True).save(os.path.join(PUB, "icon-maskable-512.png"))
    draw(180).save(os.path.join(PUB, "apple-touch-icon.png"))
    draw(48).save(os.path.join(PUB, "favicon-48.png"))
    print("ikoner skrivna")


if __name__ == "__main__":
    main()
