"""Regenerate src/app/icon.png from the flame-and-logs mark in public/images/logo-gippsland.png.

Run after replacing the logo:  python3 scripts/make-icon.py
Assumes the stacked Gippsland Firewood logo (mark centred above the wordmark, ~1.64:1, transparent).
"""
from PIL import Image

c = Image.open("public/images/logo-gippsland.png").convert("RGBA")
W, H = c.size
mark = c.crop((int(W * 0.24), 0, int(W * 0.76), int(H * 0.585)))
mark = mark.crop(mark.getchannel("A").point(lambda v: 255 if v > 120 else 0).getbbox())
side = int(max(mark.size) * 1.04)
canvas = Image.new("RGBA", (side, side), (0, 0, 0, 0))
canvas.paste(mark, ((side - mark.width) // 2, (side - mark.height) // 2))
canvas.resize((512, 512), Image.LANCZOS).save("src/app/icon.png")
print("Wrote src/app/icon.png")
