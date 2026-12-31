import sys
from fontTools import subset
from fontTools.ttLib import TTFont
from fontTools.varLib import instancer
names = sys.argv[1].split()
f = TTFont('node_modules/material-symbols/material-symbols-rounded.woff2')
f = instancer.instantiateVariableFont(f, {a.axisTag: a.defaultValue for a in f['fvar'].axes})
cmap = f.getBestCmap()
letters = [cmap[ord(c)] for c in 'abcdefghijklmnopqrstuvwxyz_0123456789' if ord(c) in cmap]
order = set(f.getGlyphOrder())
miss = [n for n in names if n not in order]
if miss: print('fora da fonte:', miss)
keep = set(letters) | {n for n in names if n in order}
for lk in f['GSUB'].table.LookupList.Lookup:
    for st in lk.SubTable:
        st = getattr(st, 'ExtSubTable', st)
        if hasattr(st, 'ligatures'):
            for k in list(st.ligatures):
                st.ligatures[k] = [l for l in st.ligatures[k] if l.LigGlyph in keep]
                if not st.ligatures[k]: del st.ligatures[k]
o = subset.Options(); o.layout_features = ['*']; o.flavor = 'woff2'; o.glyph_names = False
s = subset.Subsetter(o); s.populate(glyphs=list(keep)); s.subset(f)
f.flavor = 'woff2'; f.save('fonts/icons.woff2')
