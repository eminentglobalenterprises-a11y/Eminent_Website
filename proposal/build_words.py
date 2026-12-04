# Prints the JS glyph table for the hero word collage (Archivo Expanded ExtraBold outlines).
# Run: python3 proposal/build_words.py logo/font/Archivo.ttf   (needs: pip install fonttools), paste output over `const GL=...` in proposal/index.html
import sys, json
from fontTools.ttLib import TTFont
from fontTools.varLib import instancer
from fontTools.pens.svgPathPen import SVGPathPen
f = instancer.instantiateVariableFont(TTFont(sys.argv[1]), {'wdth': 125, 'wght': 800})
cap = f['OS/2'].sCapHeight
gs, cmap, hmtx = f.getGlyphSet(), f.getBestCmap(), f['hmtx']
out = {}
for ch in sorted(set('HAPPENSTANCEBUSINESSSTUDIOEUFORASILVERPERFUMETRADE')):
    n = cmap[ord(ch)]
    pen = SVGPathPen(gs, lambda v: f'{v / cap:.3f}'.rstrip('0').rstrip('.'))  # unit = cap height
    gs[n].draw(pen)
    out[ch] = [pen.getCommands(), round(hmtx[n][0] / cap, 3)]
    assert out[ch][0], ch
print('const GL=' + json.dumps(out, separators=(',', ':')) + ';')
