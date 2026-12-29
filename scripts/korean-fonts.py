"""Run after npm run build with fonttools and brotli. Pass the OFL Noto Serif KR
variable TTF from https://github.com/google/fonts/tree/main/ofl/notoserifkr.
This is an optimization only. New glyphs use the original dynamic fonts.
"""
import sys
from pathlib import Path
from html.parser import HTMLParser
from fontTools import subset
from fontTools.ttLib import TTFont

class Letters(HTMLParser):
    def __init__(self):
        super().__init__()
        self.chars = set()

    def handle_data(self, text):
        self.chars.update(c for c in text if '가' <= c <= '힣')

def characters(pages):
    reader = Letters()
    for page in pages:
        reader.feed(page.read_text())
    return reader.chars

def write_subset(source, letters, name):
    font = TTFont(source)
    glyphs = subset.Subsetter()
    glyphs.populate(text=''.join(sorted(letters)))
    glyphs.subset(font)
    for record in font['name'].names:
        if record.nameID in (1, 3, 4, 6, 16, 25):
            record.string = name.encode(record.getEncoding())
    font.flavor = 'woff2'
    font.save('public/fonts/' + name + '.woff2')

root = Path('dist/ko')
common = characters([Path('dist/ko.html'), *root.glob('*.html')])
articles = characters(root.joinpath('essays').glob('*.html'))
assert len(common) > 100 and len(articles) > 500
write_subset(sys.argv[1], common, 'StoriansSerifKR')
write_subset(sys.argv[1], articles - common, 'StoriansTextKR')
write_subset('node_modules/pretendard/dist/web/variable/woff2/PretendardVariable.woff2',
             common | set('목차이글의분읽기핵심개념자주묻는질문'), 'StoriansSansKR')
