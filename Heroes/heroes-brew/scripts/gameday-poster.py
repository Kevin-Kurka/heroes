"""Typographic game-of-the-week poster (feed 4:5 + story 9:16), no third-party art.
usage: python3 scripts/gameday-poster.py FONT.woff week away home "when" "tagline" """
import sys
from PIL import Image, ImageDraw, ImageFont, ImageOps

font, week, away, home, when, tag = sys.argv[1:7]
RED, WHITE, GREY = (232, 36, 64), (255, 255, 255), (200, 205, 215)
out = f'public/gameday/week{week}'
import os; os.makedirs(out, exist_ok=True)

for name, (w, h) in {'feed-45': (1080, 1350), 'story-916': (1080, 1920)}.items():
    img = ImageOps.fit(Image.open('public/promos/field-bg-9x16.jpg').convert('RGB'), (w, h))
    img = Image.blend(img, Image.new('RGB', (w, h), (10, 14, 26)), 0.45)
    d = ImageDraw.Draw(img)
    top = (h - 1350) // 2
    logo = Image.open('public/logo.png').convert('RGBA')
    logo.thumbnail((230, 230))
    img.paste(logo, ((w - logo.width) // 2, top + 40), logo)

    def text(y, s, size, fill):
        f = ImageFont.truetype(font, size)
        while d.textlength(s, font=f) > w - 80:
            size -= 4
            f = ImageFont.truetype(font, size)
        d.text((w / 2, top + y), s, font=f, fill=fill, anchor='mm', stroke_width=3, stroke_fill=(0, 0, 0))

    text(340, 'GAME OF THE WEEK', 90, RED)
    text(520, away.upper(), 250, WHITE)
    text(675, 'AT', 90, GREY)
    text(835, home.upper(), 250, WHITE)
    text(1010, tag.upper(), 66, WHITE)
    text(1090, when.upper(), 62, GREY)
    text(1180, 'WATCH IT AT AMERICAN HEROES & BREW', 66, RED)
    text(1250, '16 TVs · 300 Carlsbad Village Dr', 46, WHITE)
    text(1315, 'Fan watch-party graphic · Not an official NFL or team partnership', 30, GREY)
    img.save(f'{out}/{away.lower()}-at-{home.lower()}-{name}.jpg', quality=90)
