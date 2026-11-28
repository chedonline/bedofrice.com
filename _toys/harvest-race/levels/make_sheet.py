"""Printable level sheet for Bed of Rice Adventure (letter, landscape).

    python make_sheet.py        -> level-sheet.pdf next to this file

Page 1: a blank 30 x 14 grid (one square = one 40 px tile = a couple of rice plants) with the legend.
Page 2: the same grid with World 1, Level 2 ("Two banks") filled in, as an example.
Draw a level, take a photo, and Claude turns it into a map string for ADV_LEVELS in index.html.
"""
import os
from reportlab.lib.pagesizes import letter, landscape
from reportlab.pdfgen import canvas
from reportlab.lib.colors import HexColor, black, white

COLS, ROWS = 30, 14
PW, PH = landscape(letter)
SQ = 23.0                                  # points per square (about 8 mm)
GX = (PW - COLS*SQ)/2
GY = PH - 70 - ROWS*SQ                     # grid bottom
RICE, PATH, WATER, INK = HexColor('#f3df9a'), HexColor('#d9c79a'), HexColor('#dcecf5'), HexColor('#3a2b24')

EXAMPLE = [
    '#######...#######',
    '#RRRRR#...#RRRRR#',
    '#RRwRR#####RRmRR#',
    '#RRRRR#...#RRRRR#',
    '#RRRRR#...#RRwRR#',
    '#RRwRR#...#RRRRR#',
    '#RRRRR#####RRRRR#',
    '#RRRRR#...#RRRRR#',
    '###P###...###P###',
]


def header(c, title, sub):
    c.setFillColor(INK); c.setFont('Helvetica-Bold', 20); c.drawString(36, PH - 40, title)
    c.setFont('Helvetica', 10); c.drawString(36, PH - 56, sub)
    c.setFont('Helvetica', 10)
    c.drawRightString(PW - 36, PH - 40, 'Level name: ______________________')
    c.drawRightString(PW - 36, PH - 56, 'World ____  Level ____   Made by ______________')


def grid(c, fill=None):
    if fill:
        h, w = len(fill), max(len(r) for r in fill)
        c0, r0 = (COLS - w)//2, (ROWS - h)//2
        for r, row in enumerate(fill):
            for col, ch in enumerate(row):
                x, y = GX + (c0 + col)*SQ, GY + (ROWS - 1 - (r0 + r))*SQ
                if ch in 'Rwmsb': c.setFillColor(RICE); c.rect(x, y, SQ, SQ, stroke=0, fill=1)
                elif ch in '#P': c.setFillColor(PATH); c.rect(x, y, SQ, SQ, stroke=0, fill=1)
                if ch in 'wmsbHTP':
                    c.setFillColor(INK); c.setFont('Helvetica-Bold', 12); c.drawCentredString(x + SQ/2, y + SQ/2 - 4, ch)
    c.setStrokeColor(HexColor('#9aa7b0')); c.setLineWidth(.6)
    for i in range(COLS + 1): c.line(GX + i*SQ, GY, GX + i*SQ, GY + ROWS*SQ)
    for j in range(ROWS + 1): c.line(GX, GY + j*SQ, GX + COLS*SQ, GY + j*SQ)
    c.setStrokeColor(INK); c.setLineWidth(1.6); c.rect(GX, GY, COLS*SQ, ROWS*SQ)
    c.setFillColor(HexColor('#7a8a94')); c.setFont('Helvetica', 6.5)
    for i in range(COLS): c.drawCentredString(GX + i*SQ + SQ/2, GY + ROWS*SQ + 3, str(i + 1))
    for j in range(ROWS): c.drawRightString(GX - 3, GY + (ROWS - 1 - j)*SQ + SQ/2 - 2, str(j + 1))


def legend(c):
    y0 = GY - 30
    items = [(WATER, '', 'Leave it blank', 'water (nothing)'), (RICE, 'R', 'Colour it yellow or write R', 'rice paddy'),
             (PATH, '#', 'Shade it or write #', 'path, bund or bridge'), (white, 'H', 'H', 'house (a wall)'), (white, 'T', 'T', 'tree (a wall)'),
             (white, 'P', 'P on a path', 'where players start'), (HexColor('#b59a74'), 'M', 'M', 'mud (slow, no rice)')]
    x = 36
    c.setFont('Helvetica-Bold', 11); c.setFillColor(INK); c.drawString(36, y0 + 8, 'Squares')
    for i, (col, ch, how, what) in enumerate(items):
        cx, cy = x + (i % 4)*180, y0 - 18 - (i//4)*24
        c.setFillColor(col); c.setStrokeColor(INK); c.setLineWidth(.8); c.rect(cx, cy, 18, 18, fill=1)
        if ch: c.setFillColor(INK); c.setFont('Helvetica-Bold', 11); c.drawCentredString(cx + 9, cy + 5, ch)
        c.setFillColor(INK); c.setFont('Helvetica-Bold', 9.5); c.drawString(cx + 26, cy + 9, what)
        c.setFont('Helvetica', 8); c.drawString(cx + 26, cy, how)
    y1 = y0 - 72
    c.setFont('Helvetica-Bold', 11); c.drawString(36, y1, 'Pests (write the letter on a rice square; a CAPITAL letter is a big boss one)')
    pests = [('w', 'weevil', 'wanders, runs from you'), ('m', 'mouse', 'darts, steals sheaves'),
             ('s', 'sparrow', 'flies, lands to eat'), ('b', 'boar', 'charges in a line (boss)'),
             ('c', 'crab', 'sideways; hit from above/below'), ('f', 'frog', 'hops, even over water'),
             ('n', 'snail', 'hit from behind; slime'), ('k', 'crow', 'circles, swoops, rests')]
    for i, (ch, name, what) in enumerate(pests):
        cx, yy = 36 + (i % 4)*180, y1 - 26 - (i//4)*24
        c.setFillColor(RICE); c.rect(cx, yy, 18, 18, fill=1)
        c.setFillColor(INK); c.setFont('Helvetica-Bold', 12); c.drawCentredString(cx + 9, yy + 5, ch)
        c.setFont('Helvetica-Bold', 9.5); c.drawString(cx + 26, yy + 12, name); c.setFont('Helvetica', 8); c.drawString(cx + 26, yy + 3, what)
    c.setFont('Helvetica-Oblique', 8.5); c.setFillColor(HexColor('#5d4426'))
    c.drawString(36, 18, 'Tips: you can only walk on rice and paths. A path round the edge helps. Water between fields makes bridges matter. '
                         'Start small; one new idea per level.')


def main():
    out = os.path.join(os.path.dirname(os.path.abspath(__file__)), 'level-sheet.pdf')
    c = canvas.Canvas(out, pagesize=landscape(letter))
    header(c, 'Bed of Rice: draw a level', 'One square = a patch of rice you can stand on. Fill as much or as little of the grid as you like.')
    grid(c); legend(c); c.showPage()
    header(c, 'Example: World 1, Level 2 "Two banks"', 'Two paddies, a water channel between them, two bridges, 3 weevils and a mouse.')
    grid(c, EXAMPLE); legend(c); c.showPage()
    c.save(); print(out)


if __name__ == '__main__':
    main()
