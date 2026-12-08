"""Regenerate src/app/icon.png from the flame-and-logs mark in public/images/logo.png.

Run after replacing the logo:  python3 scripts/make-icon.py
Assumes the supplied stacked logo (mark centred above the wordmark, ~2:1).
"""
from PIL import Image

im = Image.open("public/images/logo.png").convert("RGBA")
w, h = im.size
box = (int(w / 2 - h * 0.36), int(h * 0.0), int(w / 2 + h * 0.36), int(h * 0.68))
mark = im.crop(box)
side = max(mark.size)
canvas = Image.new("RGBA", (side, side), (255, 255, 255, 0))
canvas.paste(mark, ((side - mark.width) // 2, (side - mark.height) // 2))
canvas.resize((512, 512), Image.LANCZOS).save("src/app/icon.png")
print("Wrote src/app/icon.png")
