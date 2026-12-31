import math, random
from PIL import Image, ImageFilter

N = 64
random.seed(7)

def namaluy(zapas):
    i = Image.new('RGB', (N, N))
    p = i.load()
    for y in range(N):
        for x in range(N):
            k = min(1, math.hypot(x - 32, (y - 34) * 1.05) / 36)
            q = (1 - k) ** 1.3
            d = ((x + y) % 2 - .5) * 5
            p[x, y] = (int(9 + 26 * q + d), int(22 + 96 * q + d), int(34 + 92 * q + d))
    for _ in range(26):
        x, y = random.randrange(N), random.randrange(24)
        p[x, y] = (150, 176, 186)
    for x in range(N):
        for y in range(N):
            if (x - 47) ** 2 + (y - 14) ** 2 < 26:
                p[x, y] = (238, 238, 214) if (x - 45) ** 2 + (y - 12) ** 2 < 24 else (190, 196, 184)
    def yalyna(cx, niz, h, c, s):
        for j in range(h):
            w = (j % 6) * .55 + j * .26
            for x in range(int(cx - w), int(cx + w) + 1):
                if 0 <= x < N and 0 <= niz - h + j < N:
                    p[x, niz - h + j] = s if x < cx - w * .2 and j % 6 > 3 else c
    for cx, h in ((4, 30), (14, 24), (23, 18), (42, 18), (51, 25), (61, 31)):
        yalyna(cx, 52, h, (13, 48, 50), (20, 66, 62))
    for cx, h in ((-1, 40), (9, 30), (56, 30), (65, 41)):
        yalyna(cx, 60, h, (8, 28, 32), (14, 44, 44))
    for x in range(N):
        v = 53 + int(2 * math.sin(x * .3) + 1.4 * math.sin(x * .83))
        for y in range(v, N):
            p[x, y] = (62, 120, 66) if y == v else (30, 70, 48) if y < v + 3 else (20, 44, 36)
    def krystal(cx, niz, w, h, nah):
        for j in range(h):
            q = j / h
            a = w * min(1, q / .3) if q < .3 else w * (1 - (q - .3) * .35)
            ox = cx + nah * (1 - q) * h
            for x in range(round(ox - a) - 1, round(ox + a) + 2):
                y = niz - h + j
                if not (0 <= x < N and 0 <= y < N):
                    continue
                if abs(x - ox) > a - .2:
                    p[x, y] = (10, 40, 56)
                else:
                    u = (x - ox) / max(a, 1)
                    p[x, y] = (236, 255, 250) if -.42 < u < -.12 else (150, 246, 226) if u < .2 else (70, 190, 196) if u < .62 else (38, 128, 152)
    krystal(24, 57, 4, 20, -.28)
    krystal(41, 57, 4.4, 22, .26)
    krystal(32, 59, 7, 40, 0)
    if zapas:
        return i
    return i

def zroby(r, f, z=1.0):
    b = namaluy(False)
    q = b.resize((512, 512), Image.NEAREST)
    s = q.filter(ImageFilter.GaussianBlur(26))
    q = Image.blend(q, Image.eval(Image.composite(s, q, Image.new('L', q.size, 255)), lambda v: min(255, int(v * 1.5))), .22)
    if z < 1:
        o = q.resize((512, 512), Image.NEAREST).filter(ImageFilter.GaussianBlur(30))
        n = int(512 * z)
        o.paste(q.resize((n, n), Image.LANCZOS), ((512 - n) // 2,) * 2)
        q = o
    q.resize((r, r), Image.LANCZOS if r < 512 else Image.NEAREST).save('public/ikona/' + f)

import os
os.makedirs('public/ikona', exist_ok=True)
zroby(512, 'i512.png'); zroby(192, 'i192.png'); zroby(180, 'i180.png'); zroby(32, 'i32.png')
