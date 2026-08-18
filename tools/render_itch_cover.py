from pathlib import Path

from PIL import Image, ImageDraw, ImageEnhance, ImageFilter, ImageFont, ImageOps


ROOT = Path(r"E:\123")
SOURCE = Path(
    r"C:\Users\qian\.codex\generated_images\019f7633-553c-7ab1-a002-5057bf53c031"
    r"\exec-23642c6f-2a08-40b7-aee1-e68c6a45bb86.png"
)
OUT_DIR = ROOT / "release" / "itch"
OUT_DIR.mkdir(parents=True, exist_ok=True)


def font(path: str, size: int) -> ImageFont.FreeTypeFont:
    return ImageFont.truetype(path, size=size)


background = Image.open(SOURCE).convert("RGB")
background.save(OUT_DIR / "cover-background-final.png", quality=96)

# itch.io recommends a 630 x 500 cover. Fit from the high-resolution master while
# keeping both the left title-safe mist and the right-hand card placement visible.
cover = ImageOps.fit(
    background,
    (630, 500),
    method=Image.Resampling.LANCZOS,
    centering=(0.51, 0.5),
)
cover = ImageEnhance.Contrast(cover).enhance(1.04)

# Subtle vignette behind the title keeps the calligraphy readable in tiny cards.
shade = Image.new("L", cover.size, 0)
shade_draw = ImageDraw.Draw(shade)
shade_draw.ellipse((-130, 45, 360, 525), fill=185)
shade = shade.filter(ImageFilter.GaussianBlur(70))
dark = Image.new("RGB", cover.size, (3, 12, 21))
cover = Image.composite(dark, cover, shade.point(lambda value: int(value * 0.35)))

layer = Image.new("RGBA", cover.size, (0, 0, 0, 0))
draw = ImageDraw.Draw(layer)

title_font = font(r"C:\Windows\Fonts\STXINGKA.TTF", 91)
subtitle_font = font(r"C:\Windows\Fonts\simkai.ttf", 19)
eyebrow_font = font(r"C:\Windows\Fonts\simhei.ttf", 13)

title = "青简\n叠策"
title_x, title_y = 49, 116

# Layered ink shadow plus warm ivory-gold brush lettering.
for ox, oy, alpha in ((6, 7, 205), (3, 4, 170)):
    draw.multiline_text(
        (title_x + ox, title_y + oy),
        title,
        font=title_font,
        fill=(0, 0, 0, alpha),
        spacing=-5,
        align="left",
    )
draw.multiline_text(
    (title_x, title_y),
    title,
    font=title_font,
    fill=(238, 210, 142, 255),
    stroke_width=1,
    stroke_fill=(143, 83, 31, 235),
    spacing=-5,
    align="left",
)

draw.text((54, 91), "三 国 卡 牌 经 营", font=eyebrow_font, fill=(208, 173, 108, 230))
draw.line((52, 108, 241, 108), fill=(154, 86, 42, 190), width=1)
draw.text((55, 361), "叠卡为谋 · 亲历六段英雄史诗", font=subtitle_font, fill=(215, 208, 181, 235))

# A small hand-made seal balances the title block without imitating a real mark.
seal_x, seal_y, seal_size = 228, 303, 43
draw.rounded_rectangle(
    (seal_x, seal_y, seal_x + seal_size, seal_y + seal_size),
    radius=4,
    fill=(135, 38, 30, 235),
    outline=(213, 137, 83, 245),
    width=2,
)
seal_font = font(r"C:\Windows\Fonts\simkai.ttf", 16)
draw.multiline_text(
    (seal_x + 6, seal_y + 4),
    "乱世\n入局",
    font=seal_font,
    fill=(240, 209, 156, 255),
    spacing=-2,
    align="center",
)

cover = Image.alpha_composite(cover.convert("RGBA"), layer).convert("RGB")
cover.save(OUT_DIR / "cover-630x500.png", optimize=True, quality=95)
print(OUT_DIR / "cover-630x500.png")
