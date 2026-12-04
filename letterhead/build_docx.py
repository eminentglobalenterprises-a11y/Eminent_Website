import sys, copy
from docx import Document
from docx.shared import Mm, Pt, RGBColor
from docx.oxml.ns import qn
from lxml import etree
BG, OUT = sys.argv[1], sys.argv[2]
doc = Document()
sec = doc.sections[0]
sec.page_width, sec.page_height = Mm(210), Mm(297)
sec.top_margin, sec.bottom_margin = Mm(58), Mm(42)   # body sits between the Ref/Date line and the footer band
sec.left_margin = sec.right_margin = Mm(18)
sec.header_distance = sec.footer_distance = Mm(0)

# letterhead art: one full-page picture in the header, behind text, so it repeats on every page
hp = sec.header.paragraphs[0]
run = hp.add_run()
run.add_picture(BG, width=Mm(210), height=Mm(297))
inline = run._r.find('.//' + qn('wp:inline'))
WP = 'http://schemas.openxmlformats.org/drawingml/2006/wordprocessingDrawing'
anchor = etree.SubElement(inline.getparent(), qn('wp:anchor'), {
    'distT': '0', 'distB': '0', 'distL': '0', 'distR': '0', 'simplePos': '0',
    'relativeHeight': '0', 'behindDoc': '1', 'locked': '1', 'layoutInCell': '1', 'allowOverlap': '1'})
etree.SubElement(anchor, qn('wp:simplePos'), {'x': '0', 'y': '0'})
for axis, rel in (('positionH', 'page'), ('positionV', 'page')):
    p = etree.SubElement(anchor, qn('wp:' + axis), {'relativeFrom': rel})
    etree.SubElement(p, qn('wp:posOffset')).text = '0'
anchor.append(copy.deepcopy(inline.find(qn('wp:extent'))))
etree.SubElement(anchor, qn('wp:effectExtent'), {'l': '0', 't': '0', 'r': '0', 'b': '0'})
etree.SubElement(anchor, qn('wp:wrapNone'))
for tag in ('docPr', 'cNvGraphicFramePr'):
    el = inline.find(qn('wp:' + tag))
    if el is not None: anchor.append(copy.deepcopy(el))
anchor.append(copy.deepcopy(inline.find(qn('a:graphic'))))
inline.getparent().remove(inline)
hp.paragraph_format.space_after = Pt(0)

# body: Archivo if installed, Arial otherwise, ink colour
st = doc.styles['Normal']
st.font.name = 'Arial'
st.element.rPr.rFonts.set(qn('w:ascii'), 'Arial'); st.element.rPr.rFonts.set(qn('w:hAnsi'), 'Arial')
st.font.size = Pt(10.5)
st.font.color.rgb = RGBColor(0x11, 0x12, 0x16)
st.paragraph_format.space_after = Pt(8)
st.paragraph_format.line_spacing = 1.35

body = doc.paragraphs[0] if doc.paragraphs else doc.add_paragraph()
body.text = ''
doc.core_properties.title = 'Eminent Global Enterprises LLP letterhead'
doc.core_properties.author = 'Eminent Global Enterprises LLP'
doc.save(OUT)

# self-check: one anchored, behind-text picture at page origin, A4 page
d = Document(OUT)
xml = etree.tostring(d.sections[0].header._element).decode()
assert xml.count('<wp:anchor') == 1 and 'behindDoc="1"' in xml and '<wp:inline' not in xml
assert abs(d.sections[0].page_width - Mm(210)) < Mm(0.1) and abs(d.sections[0].page_height - Mm(297)) < Mm(0.1)
print('ok', OUT)
