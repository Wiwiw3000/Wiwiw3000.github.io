import re
g=open('js/gra.js').read(); f=open('film.js').read()
k="window.claude?.hot?.ready ?"
assert g.count(k)==1
assert 'k < oltarz().poz + 1' in g
g=g.replace('k < oltarz().poz + 1','k < 0')
open('js/gra2.js','w').write(g.replace(k,"\n"+f+"\n"+k))
h=open('index.html').read()
h=h.replace('<script src="js/gra.js"></script>','<script src="js/gra2.js"></script>').replace('<script src="film.js"></script>','')
open('index.html','w').write(h)
