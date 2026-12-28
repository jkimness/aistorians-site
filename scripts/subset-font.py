"""Run with fonttools and brotli after upgrading Pretendard."""
from fontTools import subset
from fontTools.ttLib import TTFont

font = TTFont('node_modules/pretendard/dist/web/variable/woff2/PretendardVariable.woff2')
sub = subset.Subsetter()
sub.populate(unicodes=[*range(256), *range(0x2000, 0x2070), *range(0x2190, 0x2200),
                       *map(ord, '사이드챗제이킴모건에이스토리언즈')])
sub.subset(font)
for record in font['name'].names:
    if record.nameID in (1, 3, 4, 6, 16, 25):
        record.string = 'StoriansSans'.encode(record.getEncoding())
font.save('public/fonts/storians-sans.woff2')
