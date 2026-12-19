"""Generează imaginile site-ului din fotografiile clinicii (photos/) -> public/images/*.jpg.
Rulare: python3 scripts/photos.py   (necesită Pillow)
Fiecare intrare: slot, sursă, lățime finală, raport (l/h) și centrul decupajului (0–1; cy opțional pe verticală)."""
from pathlib import Path
from PIL import Image

ROOT = Path(__file__).resolve().parent.parent
SLOTS = [
    # slot                             sursă                    lățime  raport  centru-x
    ('hero/home-marquee/01',          'cabinet',               900,  6/5,   0.50),
    ('hero/home-marquee/02',          'unit-piese-mana',       900,  6/5,   0.45),
    ('hero/home-marquee/03',          'model-dentar',          900,  6/5,   0.45),
    ('hero/home-marquee/04',          'tava-instrumente',      900,  6/5,   0.50),
    ('clinic/white-tablet-computer',  'radiografie',          1200,  4/3,   0.50),
    ('clinic/checking-woman-teeth',   'carucior-instrumente', 1200,  4/3,   0.50),
    ('clinic/dental-tool',            'kit-igiena',            900,  2/3,   0.72),
    ('clinic/video-thumbnail',        'receptie',             1920, 16/9,   0.50, 0.68),  # sigla mai sus, departe de titlu
    ('clinic/dentist-checking',       'cabinet',              1000,  4/5,   0.45),
    ('clinic/faq-image',              'unit-piese-mana',      1000,  4/5,   0.55),
    ('blog/healthy-teeth',            'kit-igiena',           1000, 16/10,  0.50),
    ('blog/dental-implants',          'radiografie',          1000, 16/10,  0.45),
    ('blog/pediatric-dentistry',      'model-dentar',         1000, 16/10,  0.45),
]

for slot, src, width, ratio, cx, *rest in SLOTS:
    cy = rest[0] if rest else 0.5
    im = Image.open(ROOT / 'photos' / f'{src}.jpg').convert('RGB')
    w, h = im.size
    if w / h > ratio:   # decupaj pe orizontală
        cw = round(h * ratio); x0 = min(max(round(cx * w - cw / 2), 0), w - cw)
        box = (x0, 0, x0 + cw, h)
    else:               # decupaj pe verticală
        ch = round(w / ratio); y0 = min(max(round(cy * h - ch / 2), 0), h - ch)
        box = (0, y0, w, y0 + ch)
    out = im.crop(box)
    if out.width > width:
        out = out.resize((width, round(width / ratio)), Image.LANCZOS)
    dst = ROOT / 'public' / 'images' / f'{slot}.jpg'
    dst.parent.mkdir(parents=True, exist_ok=True)
    out.save(dst, 'JPEG', quality=80, optimize=True, progressive=True)
    (ROOT / 'public' / 'images' / f'{slot}.svg').unlink(missing_ok=True)
    print(f'{slot}.jpg  {out.size[0]}x{out.size[1]}  {dst.stat().st_size // 1024} KB')

# ---- Slider înainte/după: aceeași fotografie; „înainte” are doar dinții îngălbeniți (simulare) ----
from PIL import ImageChops, ImageDraw, ImageFilter

smile = Image.open(ROOT / 'photos' / 'zambet.jpg').convert('RGB')
_, S, V = smile.convert('HSV').split()
teeth = ImageChops.multiply(Image.eval(S, lambda s: 255 if s < 95 else 0),   # puțin saturat
                            Image.eval(V, lambda v: 255 if v > 105 else 0))  # luminos
mouth = Image.new('L', smile.size, 0)  # conturul gurii deschise (coordonate în zambet.jpg, 827x429)
ImageDraw.Draw(mouth).polygon([(282, 170), (330, 152), (430, 149), (530, 151), (562, 160), (545, 188),
                               (505, 212), (430, 226), (352, 220), (306, 200)], fill=255)
teeth = ImageChops.multiply(teeth, mouth).filter(ImageFilter.MaxFilter(3)).filter(ImageFilter.GaussianBlur(1.6))
yellowed = Image.composite(ImageChops.multiply(smile, Image.new('RGB', smile.size, (240, 220, 168))), smile, teeth)

w, h = smile.size
cw = round(h * 16 / 9); x0 = (w - cw) // 2
for name, img in (('compare-after', smile), ('compare-before', yellowed)):
    dst = ROOT / 'public' / 'images' / 'comparisons' / f'{name}.jpg'
    img.crop((x0, 0, x0 + cw, h)).save(dst, 'JPEG', quality=88, optimize=True, progressive=True)
    (ROOT / 'public' / 'images' / 'comparisons' / f'{name}.svg').unlink(missing_ok=True)
    print(f'comparisons/{name}.jpg  {cw}x{h}  {dst.stat().st_size // 1024} KB')
