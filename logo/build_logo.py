import sys
# Rebuilds the outlined logo SVGs: python3 logo/build_logo.py logo/font/Archivo.ttf logo/final   (needs: pip install fonttools)
from fontTools.ttLib import TTFont
from fontTools.varLib import instancer
from fontTools.pens.svgPathPen import SVGPathPen
from fontTools.pens.transformPen import TransformPen
from fontTools.pens.boundsPen import BoundsPen
FONT, OUT = sys.argv[1], sys.argv[2]
INK, COB, WHITE = '#111216', '#2F3BFF', '#FFFFFF'
MARK = 'M10 10H92L84.35 28H30V41H79.9L72.2 59H30V72H65.6L58 90H10Z'  # 82 x 80 box at (10,10)

def inst(w, wt):
    f = TTFont(FONT)
    return instancer.instantiateVariableFont(f, {'wdth': w, 'wght': wt})
big, small = inst(125, 800), inst(100, 600)

def text_path(font, s, cap_px, x0, baseline, track=0.0):
    """Outline s so its cap height is cap_px; returns (path d, width)."""
    upm = font['head'].unitsPerEm
    cap = font['OS/2'].sCapHeight
    k = cap_px / cap
    gs, cmap, hmtx = font.getGlyphSet(), font.getBestCmap(), font['hmtx']
    d, x = [], x0
    names = [cmap[ord(ch)] for ch in s]
    for i, n in enumerate(names):
        pen = SVGPathPen(gs)
        gs[n].draw(TransformPen(pen, (k, 0, 0, -k, x, baseline)))
        d.append(pen.getCommands())
        x += hmtx[n][0] * k + (track if i < len(names) - 1 else 0)
    return ' '.join(d), x - x0

def ink_width(font, s, cap_px):
    _, w = text_path(font, s, cap_px, 0, 0)
    return w

def lockup_h(mark_fill, text_fill):
    H = 100.0                      # mark height
    sc = H / 80
    mw = 82 * sc
    gap = 0.34 * H
    tx = mw + gap
    cap1 = 0.50 * H
    d1, w1 = text_path(big, 'EMINENT', cap1, tx, cap1)
    cap2 = 0.13 * H
    s2 = 'GLOBAL ENTERPRISES LLP'
    raw = ink_width(small, s2, cap2)
    track = (w1 - raw) / (len(s2) - 1)
    d2, w2 = text_path(small, s2, cap2, tx, H, track)
    W = tx + max(w1, w2)
    mark = f'<path fill="{mark_fill}" transform="translate({-10*sc:.2f} {-10*sc:.2f}) scale({sc})" d="{MARK}"/>'
    return W, H, mark + f'<path fill="{text_fill}" d="{d1}"/><path fill="{text_fill}" d="{d2}"/>'

def lockup_v(mark_fill, text_fill):
    cap1 = 50.0
    _, w1 = text_path(big, 'EMINENT', cap1, 0, 0)
    W = w1
    mh = 1.5 * cap1 * 1.6
    sc = mh / 80
    mw = 82 * sc
    mx = (W - mw) / 2
    y1 = mh + 0.45 * cap1 + cap1
    d1, _ = text_path(big, 'EMINENT', cap1, 0, y1)
    cap2 = 0.26 * cap1
    s2 = 'GLOBAL ENTERPRISES LLP'
    raw = ink_width(small, s2, cap2)
    track = (W - raw) / (len(s2) - 1)
    y2 = y1 + 0.55 * cap1 + cap2
    d2, _ = text_path(small, s2, cap2, 0, y2, track)
    mark = f'<path fill="{mark_fill}" transform="translate({mx - 10*sc:.2f} {-10*sc:.2f}) scale({sc})" d="{MARK}"/>'
    return W, y2, mark + f'<path fill="{text_fill}" d="{d1}"/><path fill="{text_fill}" d="{d2}"/>'

def svg(W, H, body, pad, title):
    return (f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="{-pad:.2f} {-pad:.2f} {W+2*pad:.2f} {H+2*pad:.2f}" '
            f'width="{W+2*pad:.0f}" height="{H+2*pad:.0f}" role="img" aria-label="{title}"><title>{title}</title>{body}</svg>\n')

files = {}
for name, fill in [('ink', INK), ('cobalt', COB), ('white', WHITE)]:
    files[f'eminent-mark-{name}.svg'] = svg(82, 80, f'<path fill="{fill}" transform="translate(-10 -10)" d="{MARK}"/>', 4, 'Eminent mark')
for name, mf, tf in [('color', COB, INK), ('ink', INK, INK), ('white', WHITE, WHITE)]:
    W, H, b = lockup_h(mf, tf); files[f'eminent-logo-horizontal-{name}.svg'] = svg(W, H, b, 12, 'Eminent Global Enterprises LLP')
    W, H, b = lockup_v(mf, tf); files[f'eminent-logo-stacked-{name}.svg'] = svg(W, H, b, 12, 'Eminent Global Enterprises LLP')
files['eminent-app-icon.svg'] = ('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512" width="512" height="512" role="img" aria-label="Eminent">'
    f'<title>Eminent</title><rect width="512" height="512" rx="112" fill="{COB}"/>'
    f'<path fill="{WHITE}" transform="translate(256 256) scale(3.3) translate(-51 -50)" d="{MARK}"/></svg>\n')
for n, s in files.items():
    open(f'{OUT}/{n}', 'w').write(s)
print('\n'.join(sorted(files)))
