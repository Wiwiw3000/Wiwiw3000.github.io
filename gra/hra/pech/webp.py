import glob,os,sys
from multiprocessing import Pool
from PIL import Image

def f(p):
    i = Image.open(p)
    o = p[:-3] + 'webp'
    i.save(o, lossless=True, quality=100, method=6, exact=True)
    if i.convert('RGBA').tobytes() != Image.open(o).convert('RGBA').tobytes():
        sys.exit('різниця ' + p)
    a, b = os.path.getsize(p), os.path.getsize(o)
    os.remove(p)
    return a, b

if __name__ == '__main__':
    L = sorted(glob.glob('public/dani/*.png'), key=os.path.getsize, reverse=True)
    with Pool(4) as q:
        R = q.map(f, L, 1)
    print(len(R), sum(a for a, _ in R), sum(b for _, b in R))
