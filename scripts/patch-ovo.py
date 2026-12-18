import math, sys
from fontTools.ttLib import TTFont
from fontTools.pens.ttGlyphPen import TTGlyphPen
from fontTools.pens.transformPen import TransformPen
from fontTools.pens.boundsPen import BoundsPen

f = TTFont(sys.argv[1]); out = sys.argv[2]
gs = f.getGlyphSet(); glyf = f['glyf']; hmtx = f['hmtx']

def bounds(name, t=(1,0,0,1,0,0)):
    bp = BoundsPen(gs); gs[name].draw(TransformPen(bp, t)); return bp.bounds

def make(newname, base, mark, t_fn):
    pen = TTGlyphPen(gs)
    gs[base].draw(pen)
    t = t_fn()
    gs[mark].draw(TransformPen(pen, t))
    glyf[newname] = pen.glyph()
    hmtx[newname] = hmtx[base]
    f.getGlyphOrder().append(newname) if newname not in f.getGlyphOrder() else None

# --- breve: paranteză rotită -90° (deschiderea în sus), scalată la lățimea circumflexului
pb = bounds('parenleft')  # (xMin,yMin,xMax,yMax)
cb = bounds('circumflex')
def breve_t(base, ytop):
    bb = bounds(base)
    # rotire: (x,y) -> (y, -x) face ca partea stângă (convexă) să fie jos
    ph = pb[3]-pb[1]; pw = pb[2]-pb[0]
    target_w = (cb[2]-cb[0]) * 0.95
    target_h = (cb[3]-cb[1]) * 0.72
    sx = target_w / ph; sy = target_h / pw
    cx = (bb[0]+bb[2])/2
    # după rotire, x' = y (interval pb[1]..pb[3]); y' = -x (interval -pb[2]..-pb[0])
    # scalare și translatare: x'' = sx*y + tx ; y'' = -sy*x + ty
    tx = cx - sx*(pb[1]+pb[3])/2
    # partea convexă a parantezei (x mic) ajunge jos: y'' = sy*x + ty ; vârful = sy*pb[2] + ty = ytop
    ty = ytop - sy*pb[2]
    return (0, sy, sx, 0, tx, ty)
# fontTools transform (xx, xy, yx, yy, dx, dy): x' = xx*x + yx*y + dx ; y' = xy*x + yy*y + dy

order = f.getGlyphOrder()
def add(name):
    if name not in order: order.append(name)

lower_top = cb[3]
upper_top = bounds('Acircumflex')[3]
cm = bounds('comma')
def comma_t(base, scale=0.78, gap=40):
    bb = bounds(base)
    cx = (bb[0]+bb[2])/2
    w = (cm[2]-cm[0])*scale
    top = -gap
    return (scale, 0, 0, scale, cx - (cm[0]*scale + w/2), top - cm[3]*scale)

jobs = [
  ('abreve','a','parenleft', lambda: breve_t('a', lower_top), 0x103),
  ('Abreve','A','parenleft', lambda: breve_t('A', upper_top), 0x102),
  ('scommaaccent','s','comma', lambda: comma_t('s'), 0x219),
  ('Scommaaccent','S','comma', lambda: comma_t('S'), 0x218),
  ('tcommaaccent','t','comma', lambda: comma_t('t'), 0x21B),
  ('Tcommaaccent','T','comma', lambda: comma_t('T'), 0x21A),
]
for name, base, mark, tf, cp in jobs:
    add(name)
    make(name, base, mark, tf)
    for table in f['cmap'].tables:
        if table.isUnicode(): table.cmap[cp] = name
# variantele cu sedilă -> aceleași glife cu virgulă
for cp, name in [(0x15F,'scommaaccent'),(0x15E,'Scommaaccent'),(0x163,'tcommaaccent'),(0x162,'Tcommaaccent')]:
    for table in f['cmap'].tables:
        if table.isUnicode(): table.cmap[cp] = name
f.setGlyphOrder(order)
f['maxp'].numGlyphs = len(order)
if 'post' in f: f['post'].formatType = 3.0
# redenumire (OFL: Reserved Font Name "Ovo")
for n in f['name'].names:
    if n.nameID in (1,4,16): n.string = 'DDent Serif'
    elif n.nameID == 6: n.string = 'DDentSerif-Regular'
    elif n.nameID == 3: n.string = 'DDentSerif-Regular; derived from Ovo (SIL OFL 1.1)'
f.flavor = 'woff2'
f.save(out)
print('ok', out)
