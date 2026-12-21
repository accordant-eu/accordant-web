# Draws og-image.png, the 1200x630 card shown when a page of accordant.eu is shared.
# Run: uv run --with pillow python scripts/og_image.py   (macOS system fonts)
from PIL import Image, ImageDraw, ImageFont

W, H = 1200, 630
NAVY, NAVY_DARK, ACCENT, WHITE, MUTED = "#1e2d4e", "#14203a", "#c8a96a", "#ffffff", "#b8c0d4"
SERIF = "/System/Library/Fonts/Supplemental/Georgia Bold.ttf"
SANS = "/System/Library/Fonts/Supplemental/Arial.ttf"

img = Image.new("RGB", (W, H), NAVY)
d = ImageDraw.Draw(img)
d.rectangle([0, H - 90, W, H], fill=NAVY_DARK)
d.rectangle([80, 150, 200, 156], fill=ACCENT)
d.text((80, 180), "Accordant", font=ImageFont.truetype(SERIF, 96), fill=WHITE)
sub = ImageFont.truetype(SANS, 40)
d.text((80, 320), "Lab notes on organising, governing", font=sub, fill=MUTED)
d.text((80, 372), "and running a team of AI agents", font=sub, fill=MUTED)
d.text((80, H - 62), "accordant.eu/insights", font=ImageFont.truetype(SANS, 30), fill=ACCENT)
img.save("og-image.png", optimize=True)
